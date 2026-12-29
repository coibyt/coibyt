import { prisma } from "@/lib/prisma";
import { ownerBranchIds } from "@/lib/loyalty";
import { salonDay } from "@/lib/campaign-offer";

/** Where a customer's loyalty card stands, for the owner's bookings calendar. */
export interface LoyaltyGlance {
  /** Null: the salon has a programme but this customer holds no card. */
  card: { token: string; points: number; pointsRequired: number; discountPercent: number } | null;
  /** Reward codes not used yet, soonest to expire first ("yyyy-MM-dd"). */
  vouchers: { code: string; percent: number; until: string }[];
  /** The card is full, or a reward code is waiting: the red notice. */
  ready: boolean;
}

/** The loyalty cards of several customers at once, by customer id, in a fixed
 * number of queries however many customers there are. Cards are matched the way
 * findOwnerCard does it (src/lib/loyalty.ts): by the account's email or an
 * email linked to a card, at any of the owner's branches, this branch first.
 * Customers who never booked with this owner are left out, and so is everyone
 * without a card when this branch has no programme. */
export async function loyaltyGlances(businessId: string, customerIds: string[]): Promise<Record<string, LoyaltyGlance>> {
  const branches = await ownerBranchIds(businessId);
  const [programs, customers] = await Promise.all([
    prisma.loyaltyProgram.findMany({
      where: { businessId: { in: branches } },
      select: { businessId: true, pointsRequired: true, discountPercent: true, business: { select: { timezone: true } } },
    }),
    prisma.user.findMany({
      where: { id: { in: customerIds }, bookings: { some: { businessId: { in: branches } } } },
      select: { id: true, email: true },
    }),
  ]);
  if (programs.length === 0 || customers.length === 0) return {};
  const programOf = new Map(programs.map((p) => [p.businessId, p]));

  const now = new Date();
  const emails = Array.from(new Set(customers.map((c) => c.email.trim().toLowerCase())));
  const cardSelect = {
    businessId: true,
    token: true,
    points: true,
    rewardReady: true,
    customerEmail: true,
    vouchers: {
      where: { expiresAt: { gt: now } },
      select: { code: true, percent: true, expiresAt: true, bookingId: true, giftedToEmail: true },
      orderBy: { expiresAt: "asc" as const },
    },
  };
  const [own, linked] = await Promise.all([
    prisma.loyaltyCard.findMany({ where: { businessId: { in: branches }, customerEmail: { in: emails } }, select: cardSelect }),
    prisma.loyaltyCardEmail.findMany({
      where: { businessId: { in: branches }, email: { in: emails } },
      select: { email: true, card: { select: cardSelect } },
    }),
  ]);
  const cardOf = new Map<string, (typeof own)[number]>();
  for (const [email, card] of [
    ...own.map((c) => [c.customerEmail.toLowerCase(), c] as const),
    ...linked.map((l) => [l.email.toLowerCase(), l.card] as const),
  ]) {
    const held = cardOf.get(email);
    if (!held || (held.businessId !== businessId && card.businessId === businessId)) cardOf.set(email, card);
  }

  // A code is spent only while the booking that took it still stands.
  const holding = Array.from(cardOf.values()).flatMap((c) => c.vouchers.map((v) => v.bookingId).filter((id): id is string => !!id));
  const standing = new Set(
    holding.length
      ? (
          await prisma.booking.findMany({
            where: { id: { in: holding }, status: { notIn: ["CANCELLED", "NO_SHOW"] } },
            select: { id: true },
          })
        ).map((b) => b.id)
      : [],
  );

  const out: Record<string, LoyaltyGlance> = {};
  for (const c of customers) {
    const card = cardOf.get(c.email.trim().toLowerCase());
    if (!card) {
      if (programOf.has(businessId)) out[c.id] = { card: null, vouchers: [], ready: false };
      continue;
    }
    // A card follows the programme of the branch that issued it.
    const program = programOf.get(card.businessId);
    if (!program) continue;
    // A code given to someone else is no longer this customer's to use.
    const vouchers = card.vouchers
      .filter((v) => !v.giftedToEmail && !(v.bookingId && standing.has(v.bookingId)))
      .map((v) => ({ code: v.code, percent: v.percent, until: salonDay(v.expiresAt, program.business.timezone) }));
    out[c.id] = {
      card: { token: card.token, points: card.points, pointsRequired: program.pointsRequired, discountPercent: program.discountPercent },
      vouchers,
      ready: card.rewardReady || card.points >= program.pointsRequired || vouchers.length > 0,
    };
  }
  return out;
}
