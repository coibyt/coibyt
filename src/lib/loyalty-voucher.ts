import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { randomGiftCode } from "@/lib/gift-cards";
import { ownerBranchIds } from "@/lib/loyalty";
import { salonDay } from "@/lib/campaign-offer";
import { sendMail } from "@/lib/mailer";
import { SITE_URL } from "@/lib/email/ui";
import { voucherGiftEmail, voucherUsedEmail } from "@/lib/email/loyalty-voucher-email";

/** Reward codes (owner, 2026-12-21): when a loyalty card is full it turns
 * into a code for the programme's % off one visit, valid 60 days. The card
 * starts again at once. Whoever has the code can book with it — the holder
 * may gift it by email or share its link — and the holder is told when it
 * has been used. A booking that is cancelled or marked no-show frees it. */

export const VOUCHER_DAYS = 60;

/** The cookie the voucher link leaves for the salon, so the booking form fills the code in by itself. */
export const voucherCookie = (businessId: string) => `varaaai_voucher_${businessId}`;

/** The link in the emails and on the card page: sets that cookie and opens the salon's booking page. */
export function voucherLink(code: string, locale?: string | null) {
  return `${SITE_URL}/api/loyalty/use/${encodeURIComponent(code)}${locale && locale !== "vi" ? `?l=${locale}` : ""}`;
}

async function newVoucherCode() {
  for (let i = 0; i < 6; i++) {
    const code = randomGiftCode(8);
    const [v, g] = await Promise.all([
      prisma.loyaltyVoucher.findUnique({ where: { code }, select: { id: true } }),
      prisma.giftCardPurchase.findUnique({ where: { code }, select: { id: true } }),
    ]);
    if (!v && !g) return code;
  }
  throw new Error("COULD_NOT_GENERATE_CODE");
}

/** A full card becomes a code: the card goes back to zero for the next round.
 * Null when the card isn't full (or another request already did it). */
export async function issueVoucherIfReady(cardId: string) {
  const card = await prisma.loyaltyCard.findUnique({ where: { id: cardId }, select: { id: true, businessId: true, rewardReady: true } });
  if (!card?.rewardReady) return null;
  const program = await prisma.loyaltyProgram.findUnique({ where: { businessId: card.businessId }, select: { discountPercent: true } });
  if (!program || program.discountPercent <= 0) return null;
  const code = await newVoucherCode();
  return prisma.$transaction(async (tx) => {
    const reset = await tx.loyaltyCard.updateMany({
      where: { id: cardId, rewardReady: true },
      data: { points: 0, rewardReady: false, rewardsEarned: { increment: 1 } },
    });
    if (reset.count === 0) return null;
    await tx.loyaltyReward.create({ data: { cardId } });
    return tx.loyaltyVoucher.create({
      data: {
        cardId,
        businessId: card.businessId,
        code,
        percent: program.discountPercent,
        expiresAt: new Date(Date.now() + VOUCHER_DAYS * 24 * 60 * 60 * 1000),
      },
    });
  });
}

const FREEING = ["CANCELLED", "NO_SHOW"];

/** Whether the booking that took this code has fallen through, so it can be used again. */
async function takenBy(voucher: { bookingId: string | null }) {
  if (!voucher.bookingId) return null;
  const b = await prisma.booking.findUnique({ where: { id: voucher.bookingId }, select: { id: true, status: true } });
  return b && !FREEING.includes(b.status) ? b : null;
}

export interface UsableVoucher {
  id: string;
  code: string;
  percent: number;
  /** Last appointment day, "yyyy-MM-dd" in the salon's timezone (like a campaign offer's `until`). */
  until: string;
  /** The booking that held it before and fell through, if any. */
  previousBookingId: string | null;
}

/** The code, if it can be used for a booking at `businessId` (any branch of
 * the card's owner): not expired, not taken by a booking that still stands. */
export async function findUsableVoucher(businessId: string, rawCode: string): Promise<UsableVoucher | null> {
  const code = rawCode.trim().toUpperCase();
  if (!code) return null;
  const v = await prisma.loyaltyVoucher.findUnique({ where: { code } });
  if (!v || v.expiresAt <= new Date()) return null;
  if (!(await ownerBranchIds(v.businessId)).includes(businessId)) return null;
  if (await takenBy(v)) return null;
  const tz = (await prisma.business.findUnique({ where: { id: businessId }, select: { timezone: true } }))?.timezone ?? "Europe/Helsinki";
  return { id: v.id, code: v.code, percent: v.percent, until: salonDay(v.expiresAt, tz), previousBookingId: v.bookingId };
}

/** Inside the booking's transaction: the code now belongs to this booking.
 * Throws when someone else took it in the meantime. */
export async function takeVoucher(
  tx: Prisma.TransactionClient,
  v: UsableVoucher,
  booking: { id: string; customerEmail: string; customerName: string; discountCents: number }
) {
  const r = await tx.loyaltyVoucher.updateMany({
    where: { id: v.id, bookingId: v.previousBookingId },
    data: {
      bookingId: booking.id,
      usedAt: new Date(),
      usedByEmail: booking.customerEmail.trim().toLowerCase(),
      usedByName: booking.customerName,
      discountCents: booking.discountCents,
    },
  });
  if (r.count === 0) throw new Error("VOUCHER_TAKEN");
}

function salonLocale(l: string | null | undefined) {
  return l === "en" || l === "fi" ? l : "vi";
}

/** Tells the card holder their code has just been used (by them or by the
 * person they gave it to). Never throws. */
export async function notifyVoucherUsed(voucherId: string) {
  try {
    const v = await prisma.loyaltyVoucher.findUnique({
      where: { id: voucherId },
      include: { card: { include: { business: { select: { name: true, slug: true, logoUrl: true, city: true, defaultLocale: true, timezone: true } } } } },
    });
    if (!v?.bookingId) return;
    const booking = await prisma.booking.findUnique({ where: { id: v.bookingId }, select: { startsAt: true } });
    if (!booking) return;
    const b = v.card.business;
    const self = !!v.usedByEmail && v.usedByEmail === v.card.customerEmail.toLowerCase();
    const mail = voucherUsedEmail({
      locale: salonLocale(b.defaultLocale),
      salon: { name: b.name, logoUrl: b.logoUrl, city: b.city },
      customerName: v.card.customerName,
      code: v.code,
      percent: v.percent,
      usedByName: self ? null : (v.usedByName || v.giftedToName || ""),
      startsAt: booking.startsAt,
      timezone: b.timezone,
      cardUrl: `${SITE_URL}/loyalty/${encodeURIComponent(v.card.token)}`,
    });
    await sendMail({ to: v.card.customerEmail, subject: mail.subject, html: mail.html });
  } catch (err) {
    console.error("[notifyVoucherUsed]", voucherId, err);
  }
}

export type GiftOutcome = { ok: true } | { ok: false; error: "NOT_FOUND" | "USED" | "EXPIRED" | "OWN_EMAIL" | "TOO_SOON" | "SEND_FAILED" };

/** The card holder gives their code to someone: that person gets an email
 * with the code and the booking link. The code stays the same — whoever
 * books with it first uses it. */
export async function giftVoucher(input: { token: string; code: string; email: string; name: string; message: string }): Promise<GiftOutcome> {
  const card = await prisma.loyaltyCard.findUnique({
    where: { token: input.token.trim().toUpperCase() },
    include: { business: { select: { name: true, logoUrl: true, city: true, defaultLocale: true, timezone: true } } },
  });
  if (!card) return { ok: false, error: "NOT_FOUND" };
  const v = await prisma.loyaltyVoucher.findFirst({ where: { cardId: card.id, code: input.code.trim().toUpperCase() } });
  if (!v) return { ok: false, error: "NOT_FOUND" };
  if (v.expiresAt <= new Date()) return { ok: false, error: "EXPIRED" };
  if (await takenBy(v)) return { ok: false, error: "USED" };
  const email = input.email.trim().toLowerCase();
  if (email === card.customerEmail.toLowerCase()) return { ok: false, error: "OWN_EMAIL" };
  // Anyone holding the card's link could send these: one a minute at most.
  if (v.giftedAt && Date.now() - v.giftedAt.getTime() < 60_000) return { ok: false, error: "TOO_SOON" };

  await prisma.loyaltyVoucher.update({
    where: { id: v.id },
    data: { giftedToEmail: email, giftedToName: input.name.trim() || null, giftedAt: new Date() },
  });
  const b = card.business;
  const locale = salonLocale(b.defaultLocale);
  const mail = voucherGiftEmail({
    locale,
    salon: { name: b.name, logoUrl: b.logoUrl, city: b.city },
    fromName: card.customerName,
    toName: input.name.trim(),
    message: input.message.trim(),
    code: v.code,
    percent: v.percent,
    expiresDay: salonDay(v.expiresAt, b.timezone),
    bookUrl: voucherLink(v.code, locale),
  });
  try {
    await sendMail({ to: email, subject: mail.subject, html: mail.html, replyTo: card.customerEmail });
  } catch (err) {
    console.error("[giftVoucher] email", v.id, err);
    // Not sent, so not given: the card page shows it as before.
    await prisma.loyaltyVoucher.update({ where: { id: v.id }, data: { giftedToEmail: v.giftedToEmail, giftedToName: v.giftedToName, giftedAt: v.giftedAt } });
    return { ok: false, error: "SEND_FAILED" };
  }
  return { ok: true };
}
