import { NextResponse } from "next/server";
import { contactCustomersToday } from "@/lib/contact-visibility";
import { customerScopeBusinessIds, getBusinessAccess } from "@/lib/current-business";
import { looksLikePhone, phoneSimilarity } from "@/lib/phone-match";
import { prisma } from "@/lib/prisma";

/** Looks up customers who've booked with this business before, matching by
 * name or phone (a number that is about 70 % right is enough) — powers the "book for a customer" autocomplete so an owner
 * entering a walk-in doesn't have to retype details for a repeat visitor. */
export async function GET(req: Request) {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.bookings)) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const businessIds = await customerScopeBusinessIds(access);

  const q = new URL(req.url).searchParams.get("q")?.trim() ?? "";
  if (q.length < 2) return NextResponse.json({ customers: [] });

  const bookings = await prisma.booking.findMany({
    where: {
      businessId: { in: businessIds },
      customer: {
        // By email too, for those who may see customers' emails.
        OR: [
          { name: { contains: q } },
          { phone: { contains: q } },
          ...(access.canViewCustomerContactInfo && q.length >= 3 ? [{ email: { contains: q.toLowerCase() } }] : []),
        ],
      },
    },
    select: {
      customer: { select: { id: true, name: true, phone: true, email: true } },
    },
    orderBy: { startsAt: "desc" },
    take: 50,
  });

  const seen = new Map<string, { id: string; name: string; phone: string | null; email: string; similar?: boolean }>();
  if (looksLikePhone(q)) {
    const people = await prisma.user.findMany({
      where: { phone: { not: null }, bookings: { some: { businessId: { in: businessIds } } } },
      select: { id: true, name: true, phone: true, email: true },
    });
    people
      .map((c) => ({ c, score: phoneSimilarity(q, c.phone ?? "") }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .forEach(({ c, score }) => seen.set(c.id, { ...c, similar: score < 1 }));
  }
  for (const b of bookings) {
    if (seen.size >= 8) break;
    if (!seen.has(b.customer.id)) seen.set(b.customer.id, b.customer);
  }

  // Staff find customers by name or phone, but only see contact details
  // when they may (src/lib/contact-visibility.ts).
  const todayOnly = access.canViewCustomerContactInfo ? await contactCustomersToday(access, access.business.timezone) : null;
  const sees = (id: string) => access.canViewCustomerContactInfo && (!todayOnly || todayOnly.has(id));
  return NextResponse.json({
    customers: Array.from(seen.values()).map((c) => (sees(c.id) ? c : { ...c, phone: null, email: "" })),
  });
}
