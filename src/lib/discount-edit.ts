import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { bookingDiscounts } from "@/lib/booking-discounts";
import { reprice, type DiscountTerms } from "@/lib/discount-math";
import { giftLeft, shareBalance } from "@/lib/share/server";

/** The new amounts of a booking with a discount when one service's price before the discount
 * becomes `listCents`; null when there is no discount to work out (the price is then the price). */
export async function repriceBooking(bookingId: string, key: string, listCents: number, addOnSum: number) {
  const b = await prisma.booking.findUnique({ where: { id: bookingId }, include: { addOns: true, extraServices: true } });
  const edit = b ? (await bookingDiscounts([b])).get(b.id)?.edit : null;
  const slot = edit?.slots[key];
  if (!b || !edit || !slot) return null;
  if (slot.list === listCents) return { priceCents: b.priceCents, slotNet: slot.net, data: {} as Prisma.BookingUncheckedUpdateInput, points: null };

  const nowPoints = b.sharePointsCents ?? 0;
  const terms: DiscountTerms = { ...edit.terms };
  // Going back up: only with what the customer or the card still has.
  if (terms.points > nowPoints) terms.points = Math.min(terms.points, nowPoints + Math.max(0, await shareBalance(b.businessId, b.customerId, b.shareTrial)));
  if (terms.kind === "gift" && terms.gift > edit.main && b.shareGiftId) {
    const gift = await prisma.shareGift.findUnique({ where: { id: b.shareGiftId } });
    terms.gift = Math.min(terms.gift, edit.main + (gift && !gift.cancelledAt ? await giftLeft(gift) : 0));
  }
  const r = reprice({ ...edit, terms }, key, listCents, addOnSum);
  const keep: DiscountTerms = { ...edit.terms, ...(terms.kind === "primary" ? { cut: r.main } : {}) };
  if (terms.kind === "lines") keep.cuts = { ...Object.fromEntries(Object.entries(edit.slots).map(([k, s]) => [k, s.cut])), [key]: listCents - r.slotNet };
  return {
    priceCents: r.total,
    slotNet: r.slotNet,
    data: {
      discountTerms: keep as unknown as Prisma.InputJsonValue,
      ...(terms.kind === "lines" ? { campaignDiscountCents: r.main } : {}),
      ...(terms.kind === "all" || terms.kind === "gift" ? { shareDiscountCents: r.main } : {}),
      ...(edit.terms.points > 0 ? { sharePointsCents: r.points } : {}),
    } as Prisma.BookingUncheckedUpdateInput,
    points: edit.terms.points > 0 ? r.points : null,
  };
}

/** Points not needed any more go back to the customer: the booking's own "spent" entry shrinks. */
export async function saveSpentPoints(tx: Prisma.TransactionClient, bookingId: string, points: number | null) {
  if (points !== null) await tx.sharePoint.updateMany({ where: { bookingId, kind: "SPENT" }, data: { amountCents: -points } });
}
