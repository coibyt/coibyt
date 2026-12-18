import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/** Someone opened a sharer's link: { key }. The browser sends it once a day. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { key?: unknown };
  const key = typeof body.key === "string" ? body.key.slice(0, 16) : "";
  if (!key || !rateLimit(`share-click:${await clientIp()}`, 30, 3_600_000)) return NextResponse.json({ ok: false });
  await prisma.shareCode.updateMany({ where: { linkKey: key }, data: { clicks: { increment: 1 } } });
  return NextResponse.json({ ok: true });
}
