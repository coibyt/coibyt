import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { voucherCookie } from "@/lib/loyalty-voucher";

/** The "book with this code" link of a loyalty reward code (emails, card
 * page, a link the holder shares): remembers the code for the salon in a
 * cookie, then opens its booking page — the booking form fills the code in
 * and checks it (src/lib/loyalty-voucher.ts). */
export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code: raw } = await params;
  const code = decodeURIComponent(raw).trim().toUpperCase();
  const url = new URL(req.url);
  const l = url.searchParams.get("l");
  const prefix = l === "en" || l === "fi" ? `/${l}` : "";
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? url.origin;

  const v = code ? await prisma.loyaltyVoucher.findUnique({ where: { code }, select: { businessId: true, expiresAt: true } }) : null;
  const business = v ? await prisma.business.findUnique({ where: { id: v.businessId }, select: { slug: true } }) : null;
  if (!v || !business) return NextResponse.redirect(`${site}${prefix || "/"}`);

  const res = NextResponse.redirect(`${site}${prefix}/b/${business.slug}`);
  const maxAge = Math.max(60, Math.floor((v.expiresAt.getTime() - Date.now()) / 1000));
  res.cookies.set(voucherCookie(v.businessId), code, { path: "/", maxAge, sameSite: "lax" });
  return res;
}
