import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { MAX_REVIEW_VIDEO } from "@/lib/listings/review-stickers";
import { MEDIA_CHUNK_BYTES } from "@/lib/team-media";

/** All review videos together: the database also holds the salons' bookings. */
const MAX_TOTAL = 1024 * 1024 * 1024;

const schema = z.object({
  mimeType: z.enum(["video/mp4", "video/webm", "video/quicktime"]),
  size: z.number().int().positive().max(MAX_REVIEW_VIDEO),
});

/** Public — starts a review video: the browser then sends the pieces
 * (PUT …/video/[id]?idx=n) and names the id when it sends the review. */
export async function POST(req: Request) {
  if (!rateLimit(`listing-video:${await clientIp()}`, 6, 60 * 60_000)) return NextResponse.json({ error: "LATER" }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "VIDEO" }, { status: 400 });
  // Videos whose review was never sent.
  await prisma.listingReviewVideo.deleteMany({ where: { reviewId: null, createdAt: { lt: new Date(Date.now() - 24 * 3600e3) } } });
  const total = (await prisma.listingReviewVideo.aggregate({ _sum: { size: true } }))._sum.size ?? 0;
  if (total + parsed.data.size > MAX_TOTAL) return NextResponse.json({ error: "VIDEO_FULL" }, { status: 507 });
  return NextResponse.json(await prisma.listingReviewVideo.create({ data: { ...parsed.data, chunkSize: MEDIA_CHUNK_BYTES }, select: { id: true, chunkSize: true } }));
}
