import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { liveWhere } from "@/lib/market/server";

/** The poster's phone and, if they chose to show it, e-mail. Kept out of the page so robots do not collect them. */
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!rateLimit(`market-contact:${await clientIp()}`, 40, 60 * 60_000)) return NextResponse.json({ error: "many" }, { status: 429 });
  const ad = await prisma.marketAd.findFirst({ where: { id: (await params).id, ...liveWhere() }, select: { contactName: true, phone: true, email: true, showEmail: true } });
  if (!ad) return NextResponse.json({ error: "gone" }, { status: 404 });
  return NextResponse.json({ name: ad.contactName, phone: ad.phone, email: ad.showEmail ? ad.email : null });
}
