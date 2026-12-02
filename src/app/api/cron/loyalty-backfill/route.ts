import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isRealCustomerEmail, issueLoyaltyCard } from "@/lib/loyalty-issue";

// Same guard as /api/cron/reminders: APP_SECRET as a Bearer token or ?secret=.
function isAuthorized(req: Request): boolean {
  const secret = process.env.APP_SECRET;
  if (!secret) return false;
  if (req.headers.get("authorization") === `Bearer ${secret}`) return true;
  return new URL(req.url).searchParams.get("secret") === secret;
}

/**
 * Gives loyalty cards (with the welcome email) to a salon's earlier customers
 * who don't have one yet, a few per call so the emails go out slowly: the
 * caller repeats it with pauses. Only customers who booked at the salon, have
 * a real email and haven't opted out of marketing email; one card per owner,
 * at the branch of their latest booking. Run by the platform admin for a salon
 * that asked for it (Moja Beauty, 2026-12-02).
 *
 * POST /api/cron/loyalty-backfill?secret=…&owner=<ownerId>&limit=10[&dry=1]
 */
export async function POST(req: Request) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const url = new URL(req.url);
  const ownerId = url.searchParams.get("owner");
  const limit = Math.min(20, Math.max(1, Number(url.searchParams.get("limit") ?? 10)));
  const dry = url.searchParams.get("dry") === "1";
  if (!ownerId) return NextResponse.json({ error: "OWNER_REQUIRED" }, { status: 400 });

  const branches = await prisma.business.findMany({
    where: { ownerId, loyaltyProgram: { isNot: null } },
    select: { id: true },
  });
  const ids = branches.map((b) => b.id);
  const bookings = await prisma.booking.findMany({
    where: { businessId: { in: ids }, customer: { marketingOptOut: false } },
    orderBy: { startsAt: "desc" },
    select: { businessId: true, customer: { select: { name: true, email: true, phone: true } } },
  });

  // Emails that already hold a card at any of the owner's branches.
  const [cards, linked] = await Promise.all([
    prisma.loyaltyCard.findMany({ where: { businessId: { in: ids } }, select: { customerEmail: true } }),
    prisma.loyaltyCardEmail.findMany({ where: { businessId: { in: ids } }, select: { email: true } }),
  ]);
  const seen = new Set<string>([...cards.map((c) => c.customerEmail.toLowerCase()), ...linked.map((l) => l.email.toLowerCase())]);
  let remaining = 0;
  let sent = 0;
  const failed: string[] = [];
  for (const b of bookings) {
    const email = b.customer.email.toLowerCase();
    if (seen.has(email) || !isRealCustomerEmail(email)) continue;
    seen.add(email);
    remaining++;
    if (dry || sent >= limit) continue;
    try {
      const r = await issueLoyaltyCard(b.businessId, { name: b.customer.name, email, phone: b.customer.phone });
      if (r.ok) {
        sent++;
        await new Promise((res) => setTimeout(res, 3000));
      }
    } catch (err) {
      console.error("[loyalty-backfill]", err);
      // The email didn't go: drop the unused card so a later call retries.
      await prisma.loyaltyCard.deleteMany({ where: { businessId: b.businessId, customerEmail: email, totalScans: 0 } }).catch(() => {});
      failed.push(email.replace(/^(.).*@/, "$1***@"));
      if (failed.length >= 3) break; // mail is down: stop, don't burn the list
    }
  }
  return NextResponse.json({ sent, failed, remaining: remaining - sent });
}
