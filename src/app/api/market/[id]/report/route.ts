import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { liveWhere, tellAdmins } from "@/lib/market/server";

/** A visitor says something is wrong with an ad; it stays up until an admin decides. */
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!rateLimit(`market-report:${await clientIp()}`, 10, 60 * 60_000)) return NextResponse.json({ error: "many" }, { status: 429 });
  const ad = await prisma.marketAd.findFirst({ where: { id: (await params).id, ...liveWhere() }, select: { id: true, flaggedAt: true, title: true, city: true, country: true } });
  if (!ad) return NextResponse.json({ error: "gone" }, { status: 404 });
  if (!ad.flaggedAt) {
    await prisma.marketAd.update({ where: { id: ad.id }, data: { flaggedAt: new Date() } });
    await tellAdmins(ad, "Có người báo tin sai").catch(() => {});
  }
  return NextResponse.json({ ok: true });
}
