import { NextResponse } from "next/server";
import { bookingDiscounts, DISCOUNT_FIELDS } from "@/lib/booking-discounts";
import { bookingStaffScope, getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { fromZonedTime } from "date-fns-tz";
import { addDays } from "date-fns";
import { serviceSlots } from "@/lib/booking-slots";
import { isRealCustomerEmail } from "@/lib/booking-service";
import { seesBookingContact } from "@/lib/contact-visibility";
import { isLateCancel } from "@/lib/booking-protect";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Bookings for a business-local date range [from, to] (inclusive both
 * ends), for the dashboard's day/week/month calendar views. */
export async function GET(req: Request) {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.bookings)) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const businessId = access.business.id;
  const scopeStaffId = bookingStaffScope(access);

  const { searchParams } = new URL(req.url);
  const dateParam = searchParams.get("date"); // back-compat: single day
  const fromParam = searchParams.get("from") ?? dateParam;
  const toParam = searchParams.get("to") ?? dateParam;

  if (!fromParam || !toParam || !DATE_RE.test(fromParam) || !DATE_RE.test(toParam)) {
    return NextResponse.json({ error: "INVALID_DATE" }, { status: 400 });
  }

  const business = await prisma.business.findUnique({
    where: { id: businessId },
    select: { timezone: true, cancellationWindowHours: true },
  });
  if (!business) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  // Same "plain date string parses as UTC midnight" trick used elsewhere —
  // keeps day boundaries correct regardless of the server's own timezone.
  const rangeStartUtc = fromZonedTime(fromParam, business.timezone);
  const rangeEndUtc = addDays(fromZonedTime(toParam, business.timezone), 1);

  const bookings = await prisma.booking.findMany({
    where: {
      businessId,
      AND: [
        scopeStaffId
          ? {
              OR: [
                { staffId: scopeStaffId },
                { extraServices: { some: { staffId: scopeStaffId } } },
              ],
            }
          : {},
        {
          OR: [
            { startsAt: { lt: rangeEndUtc }, endsAt: { gt: rangeStartUtc } },
            {
              extraServices: {
                some: { startsAt: { lt: rangeEndUtc }, endsAt: { gt: rangeStartUtc } },
              },
            },
          ],
        },
      ],
      // Neither a cancellation nor a no-show leaves anything left to do for
      // that slot — both free it up for a new booking (see availability.ts),
      // so neither belongs cluttering the live calendar grid either.
      status: { notIn: ["CANCELLED", "NO_SHOW"] },
    },
    select: {
      id: true,
      startsAt: true,
      endsAt: true,
      status: true,
      priceCents: true,
      ...DISCOUNT_FIELDS,
      currency: true,
      staffId: true,
      serviceId: true,
      customerId: true,
      customerNote: true,
      source: true,
      createdAt: true,
      confirmedAt: true,
      confirmRequestedAt: true,
      rebookReminderAt: true,
      rebookReminderSentAt: true,
      recurringRule: { select: { everyWeeks: true } },
      recurringRoot: { select: { everyWeeks: true } },
      service: { select: { name: true } },
      staff: { select: { name: true } },
      customer: { select: { name: true, phone: true, email: true } },
      customerReview: { select: { id: true, rating: true, note: true, status: true } },
      addOns: { select: { name: true, addOnId: true, priceCents: true, durationMin: true } },
      extraServices: {
        select: {
          id: true,
          name: true,
          priceCents: true,
          durationMin: true,
          serviceId: true,
          note: true,
          staffId: true,
          startsAt: true,
          endsAt: true,
          staff: { select: { name: true } },
        },
        orderBy: { id: "asc" },
      },
    },
    orderBy: { startsAt: "asc" },
  });

  // How reliable each customer on this screen has been here (no-shows and
  // late cancellations), for the detail panel and the approval prompt.
  const customerIds = Array.from(new Set(bookings.map((b) => b.customerId)));
  const past = customerIds.length
    ? await prisma.booking.findMany({
        where: { businessId, customerId: { in: customerIds }, status: { in: ["NO_SHOW", "CANCELLED"] } },
        select: { customerId: true, status: true, startsAt: true, cancelReason: true, cancelledAt: true, updatedAt: true },
      })
    : [];
  const reliability = new Map<string, { noShows: number; lateCancels: number }>();
  const windowMs = business.cancellationWindowHours * 3_600_000;
  for (const p of past) {
    const r = reliability.get(p.customerId) ?? { noShows: 0, lateCancels: 0 };
    if (p.status === "NO_SHOW") r.noShows++;
    else if (isLateCancel(p, windowMs)) r.lateCancels++;
    reliability.set(p.customerId, r);
  }

  // Staff who can see everyone's calendar still only see the contact details
  // of their own customers — and, when the owner says so, only on the day.
  const seesContact = (b: (typeof bookings)[number]) =>
    seesBookingContact(access, { startsAt: b.startsAt, staffId: b.staffId, extraStaffIds: b.extraServices.map((x) => x.staffId) }, business.timezone);

  // What was taken off each price and why, so staff can explain the amount due.
  const prices = await bookingDiscounts(bookings);

  return NextResponse.json({
    bookings: bookings.map((b) => ({
      id: b.id,
      startsAt: b.startsAt.toISOString(),
      endsAt: b.endsAt.toISOString(),
      status: b.status,
      priceCents: b.priceCents,
      price: prices.get(b.id) ?? null,
      currency: b.currency,
      staffId: b.staffId,
      serviceId: b.serviceId,
      staffName: b.staff?.name ?? null,
      customerId: b.customerId,
      customerNote: b.customerNote,
      serviceName: b.service.name,
      customerName: b.customer.name,
      customerPhone: seesContact(b) ? b.customer.phone : null,
      customerEmail: seesContact(b) ? b.customer.email : null,
      // Whether there is an inbox to tell about a new time — without the address.
      customerHasEmail: isRealCustomerEmail(b.customer.email),
      customerReviewRating: b.customerReview?.rating ?? null,
      customerReviewNote: b.customerReview?.note ?? null,
      customerReviewId: b.customerReview?.id ?? null,
      customerReviewStatus: b.customerReview?.status ?? null,
      source: b.source,
      createdAt: b.createdAt.toISOString(),
      confirmedAt: b.confirmedAt?.toISOString() ?? null,
      confirmRequestedAt: b.confirmRequestedAt?.toISOString() ?? null,
      noShows: reliability.get(b.customerId)?.noShows ?? 0,
      lateCancels: reliability.get(b.customerId)?.lateCancels ?? 0,
      recurringEveryWeeks: b.recurringRoot?.everyWeeks ?? b.recurringRule?.everyWeeks ?? null,
      rebookReminderAt: b.rebookReminderAt?.toISOString() ?? null,
      rebookReminderSentAt: b.rebookReminderSentAt?.toISOString() ?? null,
      slots: serviceSlots(b).map((sl) => ({
        ...sl,
        startsAt: sl.startsAt.toISOString(),
        endsAt: sl.endsAt.toISOString(),
      })),
      addOnNames: b.addOns.map((a) => a.name),
      addOns: b.addOns.map((a) => ({ name: a.name, priceCents: a.priceCents })),
      addOnIds: b.addOns.map((a) => a.addOnId).filter((x): x is string => x !== null),
    })),
  });
}
