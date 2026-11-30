import type { Prisma } from "@prisma/client";
import { z } from "zod";
import { bookingActionScope, bookingStaffScope, customerScopeBusinessIds, getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { PERSONAL_TIME_KINDS } from "@/lib/personal-time";

// Up to a month in one block (a long vacation or sick leave).
const MAX_MS = 31 * 24 * 60 * 60 * 1000;

export const timeOffSchema = z
  .object({
    staffId: z.string().cuid(),
    kind: z.enum(PERSONAL_TIME_KINDS),
    startsAt: z.string().datetime(),
    endsAt: z.string().datetime(),
    note: z.string().max(500).optional(),
    // WARRANTY only: who the fix is for (see warrantyCustomerData).
    customerId: z.string().max(191).optional(),
    customerName: z.string().max(191).optional(),
    customerPhone: z.string().max(40).optional(),
    customerEmail: z.string().max(191).optional(),
  })
  .refine((d) => new Date(d.endsAt) > new Date(d.startsAt), { message: "INVALID_TIME_RANGE" })
  .refine((d) => new Date(d.endsAt).getTime() - new Date(d.startsAt).getTime() <= MAX_MS, { message: "TOO_LONG" });

/** Who may block personal time: the owner, or staff with the bookings
 * section — and staff limited to their own calendar only for themselves. */
export async function timeOffAccess() {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.bookings)) return null;
  return {
    businessId: access.business.id,
    // Whose blocks may be seen…
    scopeStaffId: bookingStaffScope(access),
    // …and whose may be added, moved or removed (staff: only their own).
    actionStaffId: bookingActionScope(access),
    timezone: access.business.timezone,
    access,
  };
}

type TimeOffInput = z.infer<typeof timeOffSchema>;
type TimeOffAccess = NonNullable<Awaited<ReturnType<typeof timeOffAccess>>>;

/** The customer columns of a block: empty for every kind but WARRANTY. The
 * typed name, phone and email are kept; the block is tied to a customer of
 * the salon (picked from the suggestions, or found by email or phone) so the
 * customer's history can count it. `keep` is the block's current contact
 * details, kept when this viewer saw them hidden and so sent none. */
export async function warrantyCustomerData(
  t: TimeOffAccess,
  d: TimeOffInput,
  keep?: { customerPhone: string | null; customerEmail: string | null }
) {
  const none = { customerId: null, customerName: null, customerPhone: null, customerEmail: null };
  if (d.kind !== "WARRANTY") return none;
  const name = d.customerName?.trim() || null;
  const sees = t.access.canViewCustomerContactInfo;
  const phone = (sees ? d.customerPhone?.trim() : null) || keep?.customerPhone || null;
  const typedEmail = sees ? d.customerEmail?.trim().toLowerCase() : null;
  // Walk-ins' made-up emails (…@walkin.varaaai.com) are not kept.
  const email = (typedEmail && !typedEmail.includes("@walkin.") ? typedEmail : null) || keep?.customerEmail || null;
  if (!name && !phone && !email && !d.customerId) return none;

  const scope = await customerScopeBusinessIds(t.access);
  const visit = (customer: Prisma.UserWhereInput) =>
    prisma.booking.findFirst({ where: { businessId: { in: scope }, customer }, select: { customerId: true } });
  const found =
    (d.customerId ? await visit({ id: d.customerId }) : null) ??
    (email ? await visit({ email }) : null) ??
    (phone ? await customerByPhone(scope, phone) : null);
  return { customerId: found?.customerId ?? null, customerName: name, customerPhone: phone, customerEmail: email };
}

/** The salon's one customer with this phone number, however it is written
 * ("+358 44 1234567", "0441234567"): the last 8 digits must match. Null when
 * none or several match. */
async function customerByPhone(scope: string[], phone: string) {
  const tail = phone.replace(/\D/g, "").slice(-8);
  if (tail.length < 7) return null;
  const rows = await prisma.booking.findMany({
    where: { businessId: { in: scope }, customer: { phone: { contains: tail.slice(-4) } } },
    select: { customerId: true, customer: { select: { phone: true } } },
    distinct: ["customerId"],
    take: 50,
  });
  const hits = rows.filter((r) => (r.customer.phone ?? "").replace(/\D/g, "").slice(-8) === tail);
  return hits.length === 1 ? hits[0] : null;
}
