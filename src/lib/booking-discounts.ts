import { prisma } from "@/lib/prisma";
import type { DiscountEdit, DiscountTerms } from "@/lib/discount-math";

/** One thing taken off a booking's price, and why. `cents` is null when the amount can no longer
 * be told for sure (the service's price changed since): then only the reason is shown. */
export interface DiscountLine {
  kind: "friend" | "pointsCard" | "points" | "email" | "loyalty" | "salonCard" | "offerPage";
  code: string | null;
  percent: number | null;
  cents: number | null;
}
export interface PriceBreakdown {
  lines: DiscountLine[];
  /** Before anything was taken off; null when one of the amounts is unknown. */
  grossCents: number | null;
  /** The main service before the discounts; null when they were spread over several lines. */
  primaryGrossCents: number | null;
  /** For working it out again when a service or price changes; null when an amount is unknown. */
  edit: DiscountEdit | null;
}

/** What a booking row must have for bookingDiscounts(), to spread into a Prisma select. */
export const DISCOUNT_FIELDS = {
  campaignDiscountCents: true,
  emailCampaignId: true,
  offerPageId: true,
  shareCodeId: true,
  shareDiscountCents: true,
  sharePointsCents: true,
  shareGiftId: true,
  discountTerms: true,
} as const;

export interface DiscountSource {
  id: string;
  priceCents: number;
  staffId: string | null;
  serviceId: string;
  campaignDiscountCents: number | null;
  emailCampaignId: string | null;
  offerPageId: string | null;
  shareCodeId: string | null;
  shareDiscountCents: number | null;
  sharePointsCents: number | null;
  shareGiftId: string | null;
  discountTerms: unknown;
  addOns: { priceCents: number }[];
  extraServices: { id?: string; priceCents: number }[];
}

const ids = (xs: (string | null)[]) => [...new Set(xs.filter((x): x is string => !!x))];
const off = (cents: number, percent: number) => Math.round((cents * percent) / 100);

/** The same discount as numbers to work it out again from. */
function editOf(b: DiscountSource, lines: DiscountLine[], saved: DiscountTerms | null): DiscountEdit {
  const first = lines.find((l) => l.kind !== "points");
  const main = first?.cents ?? 0;
  const points = b.sharePointsCents ?? 0;
  const share = first?.kind === "friend" || first?.kind === "pointsCard" ? main : 0;
  const net = b.priceCents + points + share;
  const extras = b.extraServices.reduce((n, x) => n + x.priceCents, 0);
  const kind: DiscountTerms["kind"] = !first ? "none" : first.kind === "friend" ? "all" : first.kind === "pointsCard" ? "gift" : first.kind === "email" || first.kind === "loyalty" ? "lines" : "primary";
  const base = kind === "all" ? net : net + main;
  const terms = saved ?? { kind, percent: first?.percent ?? (base > 0 ? (main * 100) / base : 0), cap: main, gift: kind === "gift" ? main : 0, points };
  // An email or loyalty offer came off every line alike, so each line's part goes by its price.
  const part = (cents: number) => (kind === "lines" && net > 0 ? Math.round((main * cents) / net) : 0);
  const slots: DiscountEdit["slots"] = {};
  let extraCuts = 0;
  for (const x of b.extraServices) {
    const cut = (x.id ? saved?.cuts?.[x.id] : undefined) ?? part(x.priceCents);
    extraCuts += cut;
    if (x.id) slots[x.id] = { list: x.priceCents + cut, net: x.priceCents, cut };
  }
  const own = kind === "lines" ? main - extraCuts : kind === "primary" ? main : 0;
  slots.primary = { list: net - extras + own, net: net - extras, cut: own };
  return { terms, net, main, points, slots };
}

/** What was taken off each booking and why, for the salon's own screens. The booking's priceCents
 * is already after all of it. Bookings with nothing taken off are left out of the map. */
export async function bookingDiscounts(rows: DiscountSource[]): Promise<Map<string, PriceBreakdown>> {
  const out = new Map<string, PriceBreakdown>();
  if (!rows.length) return out;
  const cut = rows.filter((b) => b.campaignDiscountCents).map((b) => b.id);
  const campaignIds = ids(rows.map((b) => (b.campaignDiscountCents ? b.emailCampaignId : null)));
  const codeIds = ids(rows.map((b) => b.shareCodeId));
  const giftIds = ids(rows.map((b) => b.shareGiftId));
  const pageIds = ids(rows.map((b) => b.offerPageId));
  const [redeemed, vouchers, campaigns, codes, gifts, pages] = await Promise.all([
    prisma.giftCardRedemption.findMany({ where: { bookingId: { in: rows.map((b) => b.id) } }, select: { bookingId: true, purchase: { select: { code: true, giftCard: { select: { discountPercent: true } } } } } }),
    cut.length ? prisma.loyaltyVoucher.findMany({ where: { bookingId: { in: cut } }, select: { bookingId: true, code: true, percent: true } }) : [],
    campaignIds.length ? prisma.emailCampaign.findMany({ where: { id: { in: campaignIds } }, select: { id: true, offerCode: true, offerPercent: true } }) : [],
    codeIds.length ? prisma.shareCode.findMany({ where: { id: { in: codeIds } }, select: { id: true, code: true } }) : [],
    giftIds.length ? prisma.shareGift.findMany({ where: { id: { in: giftIds } }, select: { id: true, code: true } }) : [],
    pageIds.length ? prisma.offerPage.findMany({ where: { id: { in: pageIds } }, select: { id: true, discountPercent: true } }) : [],
  ]);

  // A salon gift card's or an offer page's amount isn't saved: worked out from today's price.
  const priced = rows.filter((b) => b.offerPageId || redeemed.some((r) => r.bookingId === b.id));
  const serviceIds = ids(priced.map((b) => b.serviceId));
  const [services, overrides] = priced.length
    ? await Promise.all([
        prisma.service.findMany({ where: { id: { in: serviceIds } }, select: { id: true, priceCents: true } }),
        prisma.staffService.findMany({ where: { serviceId: { in: serviceIds }, staffId: { in: ids(priced.map((b) => b.staffId)) } }, select: { serviceId: true, staffId: true, priceCentsOverride: true } }),
      ])
    : [[], []];

  for (const b of rows) {
    const lines: DiscountLine[] = [];
    const others = [...b.addOns, ...b.extraServices].reduce((n, x) => n + x.priceCents, 0);
    const points = b.sharePointsCents ?? 0;
    const saved = b.discountTerms as DiscountTerms | null;
    const fromPrice = (percent: number) => {
      if (saved?.cut != null) return saved.cut;
      const net = b.priceCents - others + points;
      const own = overrides.find((o) => o.serviceId === b.serviceId && o.staffId === b.staffId)?.priceCentsOverride;
      const price = [own, services.find((s) => s.id === b.serviceId)?.priceCents].find((p) => p != null && p - off(p, percent) === net);
      return price == null ? null : off(price, percent);
    };

    const card = redeemed.find((r) => r.bookingId === b.id)?.purchase;
    const page = pages.find((p) => p.id === b.offerPageId);
    if (card) lines.push({ kind: "salonCard", code: card.code, percent: card.giftCard.discountPercent, cents: fromPrice(card.giftCard.discountPercent) });
    else if (page && page.discountPercent > 0) lines.push({ kind: "offerPage", code: null, percent: page.discountPercent, cents: fromPrice(page.discountPercent) });
    if (b.campaignDiscountCents) {
      const v = vouchers.find((x) => x.bookingId === b.id);
      const c = campaigns.find((x) => x.id === b.emailCampaignId);
      lines.push(v ? { kind: "loyalty", code: v.code, percent: v.percent, cents: b.campaignDiscountCents } : { kind: "email", code: c?.offerCode ?? null, percent: c?.offerPercent || null, cents: b.campaignDiscountCents });
    }
    if (b.shareDiscountCents) {
      const gift = gifts.find((g) => g.id === b.shareGiftId);
      if (gift) lines.push({ kind: "pointsCard", code: gift.code, percent: null, cents: b.shareDiscountCents });
      else {
        // The percent isn't saved: shown only when it gives exactly what was taken off.
        const base = b.priceCents + points + b.shareDiscountCents;
        const pct = Math.round((b.shareDiscountCents * 100) / base);
        lines.push({ kind: "friend", code: codes.find((c) => c.id === b.shareCodeId)?.code ?? null, percent: off(base, pct) === b.shareDiscountCents ? pct : null, cents: b.shareDiscountCents });
      }
    }
    if (points > 0) lines.push({ kind: "points", code: null, percent: null, cents: points });
    if (!lines.length) continue;

    const known = lines.every((l) => l.cents != null);
    const grossCents = known ? b.priceCents + lines.reduce((n, l) => n + (l.cents ?? 0), 0) : null;
    // An email or loyalty offer comes off every line, so the main service's own price is only
    // known when it is the only one.
    const spread = !!b.campaignDiscountCents && b.addOns.length + b.extraServices.length > 0;
    out.set(b.id, { lines, grossCents, primaryGrossCents: grossCents == null || spread ? null : grossCents - others, edit: known ? editOf(b, lines, saved) : null });
  }
  return out;
}
