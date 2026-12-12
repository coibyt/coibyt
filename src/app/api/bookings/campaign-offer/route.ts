import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { campaignOfferCookie, findCampaignOffer } from "@/lib/campaign-offer";

/** The email offer this visitor came with (the cookie left by the campaign's
 * link), for the salon page and the booking form to show. The booking itself
 * checks it again. */
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("business") ?? "";
  const none = NextResponse.json({ offer: null }, { headers: { "Cache-Control": "no-store" } });
  const jar = await cookies();
  // Most visitors have no offer: answer without touching the database.
  if (!slug || !jar.getAll().some((c) => c.name.startsWith(campaignOfferCookie("")))) return none;
  const business = await prisma.business.findUnique({
    where: { slug },
    select: {
      id: true,
      // Tables, courts, classes, stays and home visits have their own booking
      // forms, which take no discounts.
      services: { where: { active: true, bookingMode: "STAFF", atCustomerAddress: false }, select: { id: true }, take: 1 },
    },
  });
  const campaignId = business && jar.get(campaignOfferCookie(business.id))?.value;
  if (!business || !campaignId || business.services.length === 0) return none;
  const o = await findCampaignOffer(business.id, { campaignId });
  if (!o) return none;
  return NextResponse.json(
    { offer: { percent: o.percent, name: o.name, until: o.until, expired: o.expired } },
    { headers: { "Cache-Control": "no-store" } }
  );
}
