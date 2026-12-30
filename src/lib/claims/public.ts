/** What the directory pages show of approved claims. Never throws: without the
 * database (or the table) a page is simply shown as before. */
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { ensureClaims } from "@/lib/claims/setup";

const SALON = {
  id: true,
  slug: true,
  name: true,
  status: true,
  isDemo: true,
  addressLine: true,
  city: true,
  phone: true,
  coverUrl: true,
  _count: { select: { hours: true } },
  services: {
    where: { active: true },
    select: { id: true, name: true, durationMin: true, priceCents: true, currency: true, _count: { select: { staff: { where: { staff: { active: true } } } } } },
    orderBy: [{ sortOrder: "asc" as const }, { createdAt: "asc" as const }],
  },
};

export type Missing = "address" | "hours" | "services" | "staff";

/** What a salon still needs before it replaces the directory's own booking part. */
export function missingFor(b: { addressLine: string | null; _count: { hours: number }; services: { priceCents: number; _count: { staff: number } }[] }): Missing[] {
  return [
    ...(b.addressLine?.trim() ? [] : ["address" as const]),
    ...(b._count.hours > 0 ? [] : ["hours" as const]),
    ...(b.services.some((s) => s.priceCents > 0) ? [] : ["services" as const]),
    // Free times are the times of the staff who do the service: without one, nothing can be booked.
    ...(b.services.some((s) => s._count.staff > 0) ? [] : ["staff" as const]),
  ];
}

export function salonForClaim(id: string) {
  return prisma.business.findUnique({ where: { id }, select: SALON });
}
export type LinkedSalon = NonNullable<Awaited<ReturnType<typeof salonForClaim>>>;

const live = (b: LinkedSalon | null) => !!b && b.status === "APPROVED" && !b.isDemo && missingFor(b).length === 0;

/** A listing's confirmed owner and, once it is filled in, their VaraaAi salon. */
export const claimOf = cache(async (listingId: string): Promise<{ claimed: boolean; salon: LinkedSalon | null }> => {
  try {
    if (!(await ensureClaims())) return { claimed: false, salon: null };
    const c = await prisma.listingClaim.findUnique({ where: { approvedFor: listingId }, select: { business: { select: SALON } } });
    return { claimed: !!c, salon: live(c?.business ?? null) ? c!.business : null };
  } catch (err) {
    console.error("[claims] reading a claim failed", err);
    return { claimed: false, salon: null };
  }
});

/** Every claimed listing; `linked` ones show a VaraaAi salon, whose own page (/b/…) is the one for Google. */
export async function claimedListings(): Promise<{ claimed: Set<string>; linked: Set<string> }> {
  try {
    if (!(await ensureClaims())) return { claimed: new Set(), linked: new Set() };
    const rows = await prisma.listingClaim.findMany({ where: { approvedFor: { not: null } }, select: { listingId: true, business: { select: SALON } } });
    return { claimed: new Set(rows.map((r) => r.listingId)), linked: new Set(rows.filter((r) => live(r.business)).map((r) => r.listingId)) };
  } catch (err) {
    console.error("[claims] reading the claims failed", err);
    return { claimed: new Set(), linked: new Set() };
  }
}
