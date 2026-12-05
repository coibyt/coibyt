import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { MAX_COUNT, retimeQueue, setAreaSchedule } from "@/lib/wiki-areas/schedule";

/** Admin › Bài viết theo khu vực: the publishing schedule and the queue (src/lib/wiki-areas). */
const scheduleSchema = z
  .object({ paused: z.boolean(), mode: z.enum(["week", "day"]), count: z.number().int().min(1) })
  .refine((s) => s.count <= MAX_COUNT[s.mode]);

export async function PUT(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = scheduleSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  await setAreaSchedule(parsed.data);
  return NextResponse.json({ ok: true });
}

/** `{ id, action: "now" }`: publish a queued post right away; the rest move up. */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = z.object({ id: z.string().min(1), action: z.literal("now") }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const post = await prisma.wikiAreaPost.findUnique({ where: { id: parsed.data.id }, select: { publishAt: true } });
  if (!post) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (!post.publishAt || post.publishAt > new Date()) {
    await prisma.wikiAreaPost.update({ where: { id: parsed.data.id }, data: { publishAt: new Date() } });
    await retimeQueue();
  }
  return NextResponse.json({ ok: true });
}

/** `?id=`: take a post that has not been published out of the queue. */
export async function DELETE(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const post = await prisma.wikiAreaPost.findUnique({ where: { id }, select: { publishAt: true } });
  if (!post) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (post.publishAt && post.publishAt <= new Date()) return NextResponse.json({ error: "PUBLISHED" }, { status: 409 });
  await prisma.wikiAreaPost.delete({ where: { id } });
  await retimeQueue();
  return NextResponse.json({ ok: true });
}
