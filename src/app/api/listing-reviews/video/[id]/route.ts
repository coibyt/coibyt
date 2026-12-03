import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";

/** Videos are served a few megabytes at a time; the player asks for more. */
const MAX_RANGE_BYTES = 4 * 1024 * 1024;
type Ctx = { params: Promise<{ id: string }> };

/** One piece (?idx=n) of a video whose review hasn't been sent yet. */
export async function PUT(req: Request, { params }: Ctx) {
  const { id } = await params;
  const v = await prisma.listingReviewVideo.findUnique({ where: { id } });
  if (!v || v.reviewId) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if (Number(req.headers.get("content-length") ?? 0) > v.chunkSize) return NextResponse.json({ error: "INVALID" }, { status: 413 });
  const idx = Number(new URL(req.url).searchParams.get("idx"));
  const count = Math.ceil(v.size / v.chunkSize);
  const data = Buffer.from(await req.arrayBuffer());
  const expected = idx === count - 1 ? v.size - idx * v.chunkSize : v.chunkSize;
  if (!Number.isInteger(idx) || idx < 0 || idx >= count || data.length !== expected) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  // MP4 and MOV name their type at byte 4; WebM starts with the EBML mark.
  if (idx === 0 && !/^(ftyp|moov|mdat|wide|free|skip)$/.test(data.toString("latin1", 4, 8)) && data.toString("hex", 0, 4) !== "1a45dfa3")
    return NextResponse.json({ error: "VIDEO" }, { status: 400 });
  await prisma.listingReviewVideoChunk.upsert({ where: { videoId_idx: { videoId: id, idx } }, update: { data }, create: { videoId: id, idx, data } });
  return NextResponse.json({ ok: true });
}

/** Public once its review is shown; a hidden review's video only for the admin. */
export async function GET(req: Request, { params }: Ctx) {
  const { id } = await params;
  const v = await prisma.listingReviewVideo.findUnique({ where: { id }, include: { review: { select: { status: true } } } });
  if (!v?.review || (v.review.status !== "VISIBLE" && !(await requireAdmin()))) return new NextResponse(null, { status: 404 });

  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  const partial = !!range && !!(range[1] || range[2]);
  let start = 0;
  let end = v.size - 1;
  if (partial) {
    if (range[1]) {
      start = Number(range[1]);
      if (range[2]) end = Math.min(end, Number(range[2]));
    } else start = Math.max(0, v.size - Number(range[2]));
    if (start > end) return new NextResponse(null, { status: 416, headers: { "Content-Range": `bytes */${v.size}` } });
    end = Math.min(end, start + MAX_RANGE_BYTES - 1);
  }
  const first = Math.floor(start / v.chunkSize);
  const chunks = await prisma.listingReviewVideoChunk.findMany({
    where: { videoId: id, idx: { gte: first, lte: Math.floor(end / v.chunkSize) } },
    orderBy: { idx: "asc" },
    select: { data: true },
  });
  const body = Buffer.concat(chunks.map((c) => Buffer.from(c.data))).subarray(start - first * v.chunkSize, end - first * v.chunkSize + 1);
  return new NextResponse(new Uint8Array(body), {
    status: partial ? 206 : 200,
    headers: {
      "Content-Type": v.mimeType,
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": "bytes",
      "Cache-Control": "private, max-age=3600",
      "Content-Length": String(body.length),
      ...(partial && { "Content-Range": `bytes ${start}-${end}/${v.size}` }),
    },
  });
}
