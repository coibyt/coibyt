import { toZonedTime } from "date-fns-tz";
import { format } from "date-fns";
import { prisma } from "@/lib/prisma";

/** The offer of a campaign email (EmailCampaign.offerPercent) that comes off
 * by itself when a recipient books: the email's tracked link leaves a cookie
 * with the campaign's id for the salon, and the booking form and
 * createBookingAndPayment both look the offer up here. Typing the email's
 * code works too. As many bookings as the customer likes, as long as the
 * appointment is no later than the offer's last day (salon's calendar). */

export const campaignOfferCookie = (businessId: string) => `varaaai_offer_${businessId}`;

export interface CampaignOffer {
  campaignId: string;
  percent: number;
  name: string;
  /** Last appointment day, "yyyy-MM-dd" in the salon's timezone. */
  until: string;
  expired: boolean;
}

/** The salon's running (or just ended) offer, by campaign id or typed code.
 * Null for drafts, cancelled or unsent campaigns and other salons'. A
 * campaign sent as the owner's whole brand counts at every branch. */
export async function findCampaignOffer(businessId: string, by: { campaignId?: string; code?: string }): Promise<CampaignOffer | null> {
  const code = by.code?.trim().toUpperCase();
  if (!by.campaignId && !code) return null;
  const business = await prisma.business.findUnique({ where: { id: businessId }, select: { ownerId: true, timezone: true } });
  if (!business) return null;
  const c = await prisma.emailCampaign.findFirst({
    where: {
      ...(by.campaignId ? { id: by.campaignId } : { offerCode: code }),
      offerPercent: { gt: 0 },
      offerExpires: { not: null },
      status: { in: ["SENT", "SENDING", "SCHEDULED"] },
      AND: [
        { OR: [{ status: { in: ["SENT", "SENDING"] } }, { sentCount: { gt: 0 } }] },
        { OR: [{ businessId }, { senderMode: "SYSTEM", business: { ownerId: business.ownerId } }] },
      ],
    },
    // The same code used again later: the one that lasts longest.
    orderBy: { offerExpires: "desc" },
    select: { id: true, offerPercent: true, offerTitle: true, offerExpires: true },
  });
  if (!c) return null;
  // Stored as the end of that day in UTC, so the UTC date is the day meant.
  const until = c.offerExpires!.toISOString().slice(0, 10);
  return {
    campaignId: c.id,
    percent: c.offerPercent,
    name: c.offerTitle || `−${c.offerPercent} %`,
    until,
    expired: salonDay(new Date(), business.timezone) > until,
  };
}

export function salonDay(d: Date, timezone: string) {
  return format(toZonedTime(d, timezone), "yyyy-MM-dd");
}
