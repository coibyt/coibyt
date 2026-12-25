import { prisma } from "@/lib/prisma";
import type { ChecklistId } from "@/lib/settings-strings";

/** Loyalty cards and marketing switch on once the salon profile is at least
 * this complete — the same % the owner sees on the settings page. */
export const PROFILE_UNLOCK_PCT = 85;

/** The settings page's "how complete is the profile" checklist, for several
 * salons at once (the admin's list). */
export async function profileChecklists(businessIds: string[]) {
  const businesses = await prisma.business.findMany({
    where: { id: { in: businessIds } },
    select: {
      id: true,
      logoUrl: true,
      coverUrl: true,
      description: true,
      addressLine: true,
      lat: true,
      lng: true,
      phone: true,
      website: true,
      facebookUrl: true,
      instagramUrl: true,
      tiktokUrl: true,
      cancellationPolicy: true,
      bankAccountNumber: true,
      bankAccountName: true,
      invoiceCompanyName: true,
      invoiceTaxId: true,
      _count: { select: { categories: true, hours: true, services: { where: { active: true } }, staff: { where: { active: true } } } },
    },
  });
  return new Map(
    businesses.map((b) => {
      const checks: [ChecklistId, boolean][] = [
        ["logo", !!b.logoUrl],
        ["cover", !!b.coverUrl],
        ["description", (b.description?.trim().length ?? 0) >= 80],
        ["location", !!b.addressLine && b.lat !== null && b.lng !== null],
        ["categories", b._count.categories > 0],
        ["phone", !!b.phone],
        ["social", !!(b.website || b.facebookUrl || b.instagramUrl || b.tiktokUrl)],
        ["policy", !!b.cancellationPolicy?.trim()],
        ["bank", !!(b.bankAccountNumber && b.bankAccountName)],
        ["invoice", !!(b.invoiceCompanyName && b.invoiceTaxId)],
        ["hours", b._count.hours > 0],
        ["services", b._count.services > 0],
        ["staff", b._count.staff > 0],
      ];
      const checklist = checks.map(([id, done]) => ({ id, done }));
      const pct = Math.round((checklist.filter((c) => c.done).length / checklist.length) * 100);
      return [b.id, { checklist, pct, unlocked: pct >= PROFILE_UNLOCK_PCT }] as const;
    }),
  );
}

export async function profileChecklist(businessId: string) {
  const found = (await profileChecklists([businessId])).get(businessId);
  if (!found) throw new Error(`No salon ${businessId}`);
  return found;
}

/** For the loyalty and marketing APIs: a 403 body when still locked. */
export async function profileLockedError(businessId: string) {
  const { pct, unlocked } = await profileChecklist(businessId);
  return unlocked ? null : { error: "PROFILE_INCOMPLETE", pct, required: PROFILE_UNLOCK_PCT };
}
