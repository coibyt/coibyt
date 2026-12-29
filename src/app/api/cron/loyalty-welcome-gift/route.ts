import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { welcomeTickets } from "@/lib/loyalty-welcome";

// Same guard as /api/cron/reminders: APP_SECRET as a Bearer token.
function isAuthorized(req: Request): boolean {
  const secret = process.env.APP_SECRET;
  return !!secret && req.headers.get("authorization") === `Bearer ${secret}`;
}

/** Cards made from here on start with the welcome ticket by themselves. */
const BEFORE = new Date("2026-12-30T00:00:00Z");

/**
 * Gives the welcome ticket (src/lib/loyalty-welcome.ts) to the cards handed
 * out before it existed (owner, 2026-12-29): only cards that never held a
 * ticket, not ones that started again after a reward. Sends no email. A card
 * that has its ticket no longer matches, so running it twice adds nothing.
 *
 * POST /api/cron/loyalty-welcome-gift[?dry=1]
 */
export async function POST(req: Request) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const dry = new URL(req.url).searchParams.get("dry") === "1";
  const programs = await prisma.loyaltyProgram.findMany({
    select: { businessId: true, pointsRequired: true, business: { select: { name: true } } },
  });
  const salons: { name: string; cards: number }[] = [];
  for (const p of programs) {
    if (welcomeTickets(p.pointsRequired) === 0) continue;
    const where: Prisma.LoyaltyCardWhereInput = {
      businessId: p.businessId,
      createdAt: { lt: BEFORE },
      points: 0,
      totalScans: 0,
      rewardReady: false,
      rewardsEarned: 0,
      scans: { none: {} },
      rewards: { none: {} },
      vouchers: { none: {} },
      referrals: { none: { status: "REWARDED" } },
    };
    const cards = dry
      ? await prisma.loyaltyCard.count({ where })
      : (await prisma.loyaltyCard.updateMany({ where, data: { points: 1 } })).count;
    if (cards) salons.push({ name: p.business.name, cards });
  }
  const [total, atZero] = await Promise.all([prisma.loyaltyCard.count(), prisma.loyaltyCard.count({ where: { points: 0 } })]);
  return NextResponse.json({ dry, cards: salons.reduce((s, x) => s + x.cards, 0), salons, total, atZero });
}
