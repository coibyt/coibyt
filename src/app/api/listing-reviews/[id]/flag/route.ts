import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/** Public — asks the admin to look at a review or comment (/admin/listing-reviews). */
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!rateLimit(`listing-flag:${await clientIp()}`, 20, 60 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  await prisma.listingReview.updateMany({ where: { id: (await params).id, status: "VISIBLE" }, data: { flaggedAt: new Date() } });
  return NextResponse.json({ ok: true });
}
