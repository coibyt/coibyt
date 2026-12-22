import { prisma } from "@/lib/prisma";
import { findCampaignOffer } from "@/lib/campaign-offer";
import { ownerBranchIds } from "@/lib/loyalty";
import { findUsableVoucher } from "@/lib/loyalty-voucher";
import { codeFromLink, pointsBranchIds, resolveShareDiscount } from "@/lib/share/server";
import { shareStrings } from "@/lib/share/strings";

/** Everything a customer can take off a booking, for the "choose an offer" list: what their links
 * left in this browser, and what is in their account. Only a list: choosing one goes through
 * validate-discount, and the booking checks it once more. One offer per booking. */

export type BookingOffer = {
  kind: "friend" | "gift" | "voucher" | "card" | "email";
  /** Null for the email offer, which comes off by itself. */
  code: string | null;
  name: string;
  percent: number;
  amountCents: number | null;
  /** Last appointment day, "yyyy-MM-dd". */
  until: string | null;
  /** Taken off the service only, not off extras. */
  serviceOnly: boolean;
  /** Why it can't be used for this booking. */
  blocked: string | null;
};

const NAMES = {
  vi: { voucher: "Ưu đãi thẻ thành viên", only: (s: string) => `Chỉ dùng cho dịch vụ ${s}.` },
  en: { voucher: "Loyalty reward", only: (s: string) => `Only for ${s}.` },
  fi: { voucher: "Kanta-asiakasetu", only: (s: string) => `Vain palveluun ${s}.` },
};

export async function listBookingOffers(p: {
  serviceId: string;
  locale: string;
  user: { id: string; email: string; verified: boolean } | null;
  /** Codes and campaign left by links, by salon id. */
  cookie: (kind: "share" | "gift" | "voucher" | "offer", businessId: string) => string | undefined;
  /** A code the page was opened with. */
  code?: string;
}): Promise<BookingOffer[]> {
  const service = await prisma.service.findUnique({ where: { id: p.serviceId }, select: { businessId: true } });
  if (!service) return [];
  const businessId = service.businessId;
  const n = NAMES[p.locale as keyof typeof NAMES] ?? NAMES.en;
  const s = shareStrings(p.locale);
  // An email address only counts as theirs once they have confirmed it.
  const email = p.user?.verified ? p.user.email.toLowerCase() : null;
  const now = new Date();
  const [branches, cardBranches] = await Promise.all([pointsBranchIds(businessId), ownerBranchIds(businessId)]);

  const [friendCode, giftCode, myGifts, myVouchers, myCards, campaign] = await Promise.all([
    codeFromLink(businessId, p.cookie("share", businessId)),
    codeFromLink(businessId, p.cookie("gift", businessId)),
    email ? prisma.shareGift.findMany({ where: { sentTo: email, cancelledAt: null, businessId: { in: branches } }, select: { code: true }, orderBy: { createdAt: "desc" }, take: 10 }) : [],
    email
      ? prisma.loyaltyVoucher.findMany({
          where: { businessId: { in: cardBranches }, expiresAt: { gt: now }, OR: [{ giftedToEmail: email }, { giftedToEmail: null, card: { customerEmail: email } }] },
          select: { code: true },
          orderBy: { expiresAt: "asc" },
          take: 10,
        })
      : [],
    email
      ? prisma.giftCardPurchase.findMany({
          where: { businessId, buyerEmail: email, status: "ACTIVE", usesLeft: { gt: 0 }, OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
          select: { code: true, expiresAt: true, giftCard: { select: { name: true, serviceId: true, discountPercent: true, service: { select: { name: true } } } } },
          orderBy: { createdAt: "desc" },
          take: 10,
        })
      : [],
    p.cookie("offer", businessId) ? findCampaignOffer(businessId, { campaignId: p.cookie("offer", businessId) }) : null,
  ]);

  const offers: BookingOffer[] = [];
  const codes = (list: (string | null | undefined)[]) => [...new Set(list.flatMap((c) => (c ? [c.trim().toUpperCase()] : [])))];

  for (const code of codes([p.code, friendCode, giftCode, ...myGifts.map((g) => g.code)])) {
    const share = await resolveShareDiscount({ businessId, code, userId: p.user?.id ?? null, email: p.user?.email ?? null });
    if (!share) continue;
    if ("error" in share) {
      // Their own code is no offer to them, and nobody is told about a closed programme.
      if (share.error === "NOT_NEW" || share.error === "TRIAL") offers.push({ kind: "friend", code, name: code, percent: 0, amountCents: null, until: null, serviceOnly: false, blocked: share.error === "NOT_NEW" ? s.notNew : s.trialOnly });
    } else if (share.kind === "friend") offers.push({ kind: "friend", code, name: s.friendCode(share.sharerName), percent: share.percent, amountCents: null, until: null, serviceOnly: false, blocked: null });
    else offers.push({ kind: "gift", code, name: s.giftCode, percent: 0, amountCents: share.amountCents, until: null, serviceOnly: false, blocked: null });
  }
  for (const code of codes([p.code, p.cookie("voucher", businessId), ...myVouchers.map((v) => v.code)])) {
    const v = await findUsableVoucher(businessId, code);
    if (v) offers.push({ kind: "voucher", code, name: n.voucher, percent: v.percent, amountCents: null, until: v.until, serviceOnly: false, blocked: null });
  }
  for (const c of myCards) {
    const fits = c.giftCard.serviceId === p.serviceId;
    offers.push({ kind: "card", code: c.code, name: c.giftCard.name, percent: c.giftCard.discountPercent, amountCents: null, until: null, serviceOnly: true, blocked: fits ? null : n.only(c.giftCard.service.name) });
  }
  if (campaign && !campaign.expired) offers.push({ kind: "email", code: null, name: campaign.name, percent: campaign.percent, amountCents: null, until: campaign.until, serviceOnly: false, blocked: null });
  return offers;
}
