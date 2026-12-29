import { NextResponse } from "next/server";
import { contactCustomersToday } from "@/lib/contact-visibility";
import { customerScopeBusinessIds, getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { LOYALTY_BACKDATE_VISITS } from "@/lib/loyalty";
import { formatInTimeZone } from "date-fns-tz";
import { serviceSlots } from "@/lib/booking-slots";
import { invoicePublicUrl } from "@/lib/invoices";

/** A customer's history across the branches this viewer can see. Loyalty
 * points belong to the branch the card was issued by, so only visits at the
 * current branch are matched to scans. */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && ((!access.permissions.bookings && !access.permissions.customers) || !access.canViewCustomerDetails))) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const currentId = access.business.id;
  // Staff without the Customers section only open customers they have served
  // (or are booked to serve) themselves — not their colleagues'.
  if (!access.isOwner && !access.permissions.customers) {
    const mine = await prisma.booking.findFirst({ where: { businessId: currentId, customerId: id, staffId: access.staffId }, select: { id: true } });
    if (!mine) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const scopeIds = await customerScopeBusinessIds(access);

  const business = await prisma.business.findUnique({
    where: { id: currentId },
    select: {
      timezone: true,
      defaultLocale: true,
      loyaltyProgram: { select: { pointsRequired: true, discountPercent: true } },
    },
  });

  const bookings = await prisma.booking.findMany({
    where: { businessId: { in: scopeIds }, customerId: id },
    select: {
      id: true,
      businessId: true,
      startsAt: true,
      endsAt: true,
      createdAt: true,
      source: true,
      staffId: true,
      addOns: { select: { name: true, priceCents: true, durationMin: true } },
      extraServices: {
        select: {
          id: true,
          name: true,
          priceCents: true,
          durationMin: true,
          staffId: true,
          startsAt: true,
          endsAt: true,
          staff: { select: { name: true } },
        },
        orderBy: { id: "asc" },
      },
      customerNote: true,
      status: true,
      priceCents: true,
      currency: true,
      cancelReason: true,
      service: { select: { name: true } },
      staff: { select: { name: true } },
      business: { select: { name: true, timezone: true } },
      customer: { select: { name: true, phone: true, email: true } },
    },
    orderBy: { startsAt: "desc" },
  });

  if (bookings.length === 0) {
    return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  }

  // A booking checked out through "Đến quầy thanh toán" gets its own
  // Invoice row (see src/app/api/business/invoices/route.ts) — surfaced here
  // so the owner can reopen or resend a past visit's invoice without having
  // to remember when it was issued.
  const invoices = await prisma.invoice.findMany({
    where: { bookingId: { in: bookings.map((b) => b.id) } },
    select: { id: true, token: true, bookingId: true },
  });
  const invoiceByBooking = new Map(invoices.map((inv) => [inv.bookingId, inv]));
  const locale = business?.defaultLocale ?? "vi";

  const customer = bookings[0].customer;
  const completed = bookings.filter((b) => b.status === "COMPLETED");

  // A scan only counts while there are more eligible visits than scans (see
  // eligibleVisits in src/lib/loyalty.ts), so the Nth scan belongs to the Nth
  // eligible visit in order: the last few visits from before the card was
  // made, then every visit since. A reward is applied after every Nth scan.
  const timezone = business?.timezone ?? "UTC";
  // Loyalty points are for the owner only: staff get none of it in this answer.
  const card = !access.isOwner ? null : await prisma.loyaltyCard.findUnique({
    where: { businessId_customerEmail: { businessId: currentId, customerEmail: customer.email.toLowerCase() } },
    select: {
      token: true,
      points: true,
      activatedAt: true,
      rewardsEarned: true,
      scans: { select: { createdAt: true }, orderBy: { createdAt: "asc" } },
    },
  });
  const pointsRequired = business?.loyaltyProgram?.pointsRequired ?? 0;
  const now = new Date();
  const eligible = bookings
    .filter(
      (b) => b.businessId === currentId && (b.status === "CONFIRMED" || b.status === "COMPLETED") && b.startsAt <= now
    )
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
  const visitsInOrder = card
    ? [
        ...eligible.filter((b) => b.startsAt < card.activatedAt).slice(-LOYALTY_BACKDATE_VISITS),
        ...eligible.filter((b) => b.startsAt >= card.activatedAt),
      ].map((b) => b.id)
    : [];
  const matched = new Map<string, { time: string; rewardApplied: boolean }>();
  if (card) {
    card.scans.forEach((scan, i) => {
      const visitId = visitsInOrder[i];
      if (!visitId) return;
      const rewardApplied = pointsRequired > 0 && (i + 1) % pointsRequired === 0 && (i + 1) / pointsRequired <= card.rewardsEarned;
      matched.set(visitId, { time: formatInTimeZone(scan.createdAt, timezone, "HH:mm"), rewardApplied });
    });
  }

  // Warranty fixes for this customer (personal time of kind WARRANTY) at the
  // branches this viewer sees: tied to them, or typed with their email or phone.
  const warranties = await prisma.staffTimeOff.findMany({
    where: {
      kind: "WARRANTY",
      staff: { businessId: { in: scopeIds } },
      OR: [
        { customerId: id },
        { customerEmail: customer.email.toLowerCase() },
        ...(customer.phone ? [{ customerPhone: customer.phone }] : []),
      ],
    },
    select: {
      id: true,
      startsAt: true,
      reason: true,
      staff: { select: { name: true, business: { select: { name: true } } } },
    },
    orderBy: { startsAt: "desc" },
  });

  // Staff only see contact details when they're allowed to — and, when the
  // owner says so, only on a day this customer is booked with them.
  const todayOnly = access.canViewCustomerContactInfo ? await contactCustomersToday(access, timezone) : null;
  const seesContact = access.canViewCustomerContactInfo && (!todayOnly || todayOnly.has(id));
  return NextResponse.json({
    customer: seesContact
      ? { name: customer.name, phone: customer.phone, email: customer.email }
      : { name: customer.name, phone: null, email: "" },
    visitCount: completed.length,
    warrantyCount: warranties.length,
    warranties: warranties.map((w) => ({
      id: w.id,
      startsAt: w.startsAt.toISOString(),
      staffName: w.staff.name,
      branchName: w.staff.business.name,
      note: w.reason,
    })),
    totalSpentCents: completed.reduce((sum, b) => sum + b.priceCents, 0),
    currency: bookings[0].currency,
    bookings: bookings.map((b) => ({
      id: b.id,
      businessId: b.businessId,
      branchName: b.business.name,
      startsAt: b.startsAt.toISOString(),
      endsAt: b.endsAt.toISOString(),
      // The branch's own clock: what the appointment's time and day are shown in.
      timezone: b.business.timezone,
      createdAt: b.createdAt.toISOString(),
      online: b.source === "WEBSITE",
      slots: serviceSlots(b).map((sl) => ({
        name: sl.name,
        startsAt: sl.startsAt.toISOString(),
        endsAt: sl.endsAt.toISOString(),
        staffName: sl.staffName,
        priceCents: sl.priceCents,
      })),
      addOns: b.addOns.map((a) => ({ name: a.name, priceCents: a.priceCents })),
      status: b.status,
      staffName: b.staff?.name ?? null,
      cancelReason: b.cancelReason,
      serviceName: b.service.name,
      priceCents: b.priceCents,
      currency: b.currency,
      customerNote: b.customerNote,
      loyaltyScans: matched.has(b.id) ? [matched.get(b.id)!.time] : [],
      rewardApplied: matched.get(b.id)?.rewardApplied ?? false,
      invoiceId: invoiceByBooking.get(b.id)?.id ?? null,
      invoiceUrl: invoiceByBooking.get(b.id)
        ? invoicePublicUrl(invoiceByBooking.get(b.id)!.token, locale)
        : null,
    })),
    // The salon's private note and the customer's member card, if any.
    note: (
      await prisma.customerNote.findUnique({
        where: { businessId_customerId: { businessId: currentId, customerId: id } },
        select: { note: true },
      })
    )?.note ?? "",
    card: card ? { token: card.token, points: card.points } : null,
    loyalty: access.isOwner && business?.loyaltyProgram
      ? {
          pointsRequired: business.loyaltyProgram.pointsRequired,
          discountPercent: business.loyaltyProgram.discountPercent,
        }
      : null,
  });
}
