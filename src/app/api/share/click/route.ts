import { NextResponse } from "next/server";
import { formatInTimeZone } from "date-fns-tz";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/** Someone opened a sharer's link: { key }. The browser sends it once a day. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { key?: unknown };
  const key = typeof body.key === "string" ? body.key.slice(0, 16) : "";
  if (!key || !rateLimit(`share-click:${await clientIp()}`, 30, 3_600_000)) return NextResponse.json({ ok: false });
  const code = await prisma.shareCode.findUnique({ where: { linkKey: key }, select: { id: true, businessId: true } });
  if (!code) return NextResponse.json({ ok: true });
  const salon = await prisma.business.findUnique({ where: { id: code.businessId }, select: { timezone: true } });
  const day = formatInTimeZone(new Date(), salon?.timezone ?? "UTC", "yyyy-MM-dd");
  // The total, and the same open under its day for the owner's statistics.
  await prisma.$transaction([
    prisma.shareCode.update({ where: { id: code.id }, data: { clicks: { increment: 1 } } }),
    prisma.$executeRaw`INSERT INTO ShareClickDay (shareCodeId, day, opens) VALUES (${code.id}, ${day}, 1) ON DUPLICATE KEY UPDATE opens = opens + 1`,
  ]);
  return NextResponse.json({ ok: true });
}
