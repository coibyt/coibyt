import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { liveUntil, mailPoster } from "@/lib/market/server";

type Ctx = { params: Promise<{ id: string }> };

/** approve: shows for 45 days. reject: hidden. keep: a reported ad that is fine. */
export async function PATCH(req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const id = (await params).id;
  const { action, seen } = (await req.json().catch(() => ({}))) as { action?: string; seen?: string };
  const ad = await prisma.marketAd.findUnique({ where: { id }, select: { id: true, email: true, lang: true, title: true, publishedAt: true, updatedAt: true } });
  if (!ad) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  // The poster may have edited it since the admin opened the page.
  if (seen !== ad.updatedAt.toISOString()) return NextResponse.json({ error: "CHANGED" }, { status: 409 });
  if (action === "approve") {
    await prisma.marketAd.update({ where: { id }, data: { status: "LIVE", publishedAt: ad.publishedAt ?? new Date(), expiresAt: liveUntil(), flaggedAt: null } });
    await mailPoster(ad, "approved").catch((e) => console.error("[market] mail", e));
  } else if (action === "reject") {
    await prisma.marketAd.update({ where: { id }, data: { status: "REJECTED", flaggedAt: null } });
    await mailPoster(ad, "rejected").catch((e) => console.error("[market] mail", e));
  } else if (action === "keep") {
    await prisma.marketAd.update({ where: { id }, data: { flaggedAt: null } });
  } else return NextResponse.json({ error: "INVALID" }, { status: 400 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  await prisma.marketAd.deleteMany({ where: { id: (await params).id } });
  return NextResponse.json({ ok: true });
}
