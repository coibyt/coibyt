import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { issueLoyaltyCard } from "@/lib/loyalty-issue";
import { profileLockedError } from "@/lib/profile-completeness";

export async function GET() {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.bookings)) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const cards = await prisma.loyaltyCard.findMany({
    where: { businessId: access.business.id },
    orderBy: { createdAt: "desc" },
    take: 300,
  });
  return NextResponse.json({
    cards: cards.map((c) => ({
      id: c.id,
      customerName: c.customerName,
      customerEmail: c.customerEmail,
      points: c.points,
      totalScans: c.totalScans,
      rewardReady: c.rewardReady,
      rewardsEarned: c.rewardsEarned,
    })),
  });
}

const createSchema = z.object({
  customerName: z.string().trim().min(1).max(120),
  customerEmail: z.string().trim().email().max(180),
  customerPhone: z.string().trim().max(30).optional(),
});

/** Salon activates a customer's card: creates the QR and emails it with the
 * benefits, in the language the salon chose for its own customers (Settings
 * → "Ngôn ngữ mặc định" / Business.defaultLocale) — not whatever language the
 * owner's own dashboard happens to be browsing in at that moment. Staff who
 * work with bookings can issue cards too, like they scan them. */
export async function POST(req: Request) {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.bookings)) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const locked = await profileLockedError(access.business.id);
  if (locked) return NextResponse.json(locked, { status: 403 });
  const owned = { businessId: access.business.id };

  const parsed = createSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const d = parsed.data;
  const email = d.customerEmail.toLowerCase();

  const r = await issueLoyaltyCard(owned.businessId, { name: d.customerName, email, phone: d.customerPhone });
  if (!r.ok) {
    const status = r.error === "NO_EMAIL" ? 400 : 409;
    return NextResponse.json({ error: r.error === "NO_EMAIL" ? "INVALID" : r.error }, { status });
  }
  return NextResponse.json({ id: r.cardId }, { status: 201 });
}
