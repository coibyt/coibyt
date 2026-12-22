import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { listBookingOffers } from "@/lib/booking-offers";
import { campaignOfferCookie } from "@/lib/campaign-offer";
import { voucherCookie } from "@/lib/loyalty-voucher";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/** The offers this visitor can choose from when booking a service: ?serviceId=&locale=&code= */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const reply = (offers: unknown[]) => NextResponse.json({ offers }, { headers: { "Cache-Control": "no-store" } });
  const serviceId = q.get("serviceId") ?? "";
  if (!serviceId || !rateLimit(`booking-offers:${await clientIp()}`, 240, 3_600_000)) return reply([]);
  const [session, jar] = await Promise.all([auth(), cookies()]);
  const user = session?.user ? await prisma.user.findUnique({ where: { id: session.user.id }, select: { id: true, email: true, emailVerified: true } }) : null;
  const nameOf = { share: (id: string) => `varaaai_share_${id}`, gift: (id: string) => `varaaai_gift_${id}`, voucher: voucherCookie, offer: campaignOfferCookie };
  return reply(
    await listBookingOffers({
      serviceId,
      locale: q.get("locale") ?? "en",
      user: user && { id: user.id, email: user.email, verified: !!user.emailVerified },
      cookie: (kind, id) => jar.get(nameOf[kind](id))?.value,
      code: q.get("code")?.slice(0, 40) || undefined,
    })
  );
}
