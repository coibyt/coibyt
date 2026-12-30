import { NextResponse } from "next/server";
import { bookingDiscounts, DISCOUNT_FIELDS } from "@/lib/booking-discounts";
import { repriceBooking, saveSpentPoints } from "@/lib/discount-edit";
import { busyAtOtherBranch } from "@/lib/staff-branches";
import {
  bookingActionScope,
  bookingStaffScope,
  customerScopeBusinessIds,
  getBusinessAccess,
  requireSectionBusinessId,
} from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { addMinutes } from "date-fns";
import { z } from "zod";
import { sendBookingRescheduledEmail } from "@/lib/booking-service";
import { seesBookingContact } from "@/lib/contact-visibility";
import { emailStaffAboutBooking } from "@/lib/staff-booking-email";
import { serviceSlots } from "@/lib/booking-slots";
import { editBookingSlot } from "@/lib/booking-slot-edit";
import { approveBooking, awardOnTimePoints, customerReliability, declineBooking } from "@/lib/booking-protect";
import { countMatchingForBooking } from "@/lib/waitlist";

/** One booking by id, for jumping straight from a customer's visit history
 * (on the customers page, or the "Chi tiết khách hàng" panel on this page)
 * into that exact booking's edit form. An owner can reach a booking at any
 * of their branches this way, even one that isn't the active branch. */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.bookings)) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const scopeIds = await customerScopeBusinessIds(access);
  const scopeStaffId = bookingStaffScope(access);

  const booking = await prisma.booking.findFirst({
    where: {
      id,
      businessId: { in: scopeIds },
      ...(scopeStaffId
        ? { OR: [{ staffId: scopeStaffId }, { extraServices: { some: { staffId: scopeStaffId } } }] }
        : {}),
    },
    select: {
      id: true,
      businessId: true,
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
      business: { select: { name: true, timezone: true, cancellationWindowHours: true } },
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
  });
  if (!booking) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  // Staff who can see everyone's calendar only see their own customers'
  // contact details — and, when the owner says so, only on the day.
  const canViewContact = seesBookingContact(
    access,
    { startsAt: booking.startsAt, staffId: booking.staffId, extraStaffIds: booking.extraServices.map((x) => x.staffId) },
    booking.business.timezone,
  );
  return NextResponse.json({
    id: booking.id,
    businessId: booking.businessId,
    branchName: booking.business.name,
    startsAt: booking.startsAt.toISOString(),
    endsAt: booking.endsAt.toISOString(),
    status: booking.status,
    priceCents: booking.priceCents,
    price: (await bookingDiscounts([booking])).get(booking.id) ?? null,
    currency: booking.currency,
    staffId: booking.staffId,
    serviceId: booking.serviceId,
    staffName: booking.staff?.name ?? null,
    customerId: booking.customerId,
    customerNote: booking.customerNote,
    serviceName: booking.service.name,
    customerName: booking.customer.name,
    customerPhone: canViewContact ? booking.customer.phone : null,
    customerEmail: canViewContact ? booking.customer.email : null,
    customerReviewRating: booking.customerReview?.rating ?? null,
    customerReviewNote: booking.customerReview?.note ?? null,
    customerReviewId: booking.customerReview?.id ?? null,
    customerReviewStatus: booking.customerReview?.status ?? null,
    source: booking.source,
    createdAt: booking.createdAt.toISOString(),
    confirmedAt: booking.confirmedAt?.toISOString() ?? null,
    confirmRequestedAt: booking.confirmRequestedAt?.toISOString() ?? null,
    recurringEveryWeeks: booking.recurringRoot?.everyWeeks ?? booking.recurringRule?.everyWeeks ?? null,
    rebookReminderAt: booking.rebookReminderAt?.toISOString() ?? null,
    rebookReminderSentAt: booking.rebookReminderSentAt?.toISOString() ?? null,
    ...(await customerReliability(booking.businessId, booking.customerId, booking.business.cancellationWindowHours)),
    slots: serviceSlots(booking).map((sl) => ({
      ...sl,
      startsAt: sl.startsAt.toISOString(),
      endsAt: sl.endsAt.toISOString(),
    })),
    addOnNames: booking.addOns.map((a) => a.name),
    addOns: booking.addOns.map((a) => ({ name: a.name, priceCents: a.priceCents })),
    addOnIds: booking.addOns.map((a) => a.addOnId).filter((x): x is string => x !== null),
  });
}

const patchSchema = z.object({
  // A booking with several services: which one is edited ("primary" or the
  // extra's id). priceCents is then that service's price, not the total.
  slotKey: z.string().max(40).optional(),
  status: z.enum(["CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"]).optional(),
  cancelReason: z.enum(["CANCELLED_BY_CUSTOMER", "CANCELLED_BY_SALON"]).optional(),
  // No-show protection (src/lib/booking-protect.ts): the salon approves or
  // declines a booking awaiting approval, or notes that the customer
  // confirmed by phone.
  approval: z.enum(["approve", "decline"]).optional(),
  customerConfirmed: z.literal(true).optional(),
  // Editable booking details — all optional, and independent of a status
  // change, so the dashboard's "edit booking" form can send only what the
  // salon actually changed.
  serviceId: z.string().cuid().optional(),
  staffId: z.string().cuid().optional(),
  startsAt: z.string().datetime().optional(),
  // false: the calendar asks the owner first whether to email the customer
  // about the new time (POST …/notify-reschedule).
  notify: z.boolean().optional(),
  // Lets the salon shorten/extend this one booking beyond the service's own
  // duration — when omitted, endsAt is still derived from the service as before.
  endsAt: z.string().datetime().optional(),
  // Full replacement of this booking's add-ons (not a delta) — when given,
  // the booking's existing BookingAddOn rows are replaced with a fresh
  // snapshot of these catalog items' current name/price/duration.
  addOnIds: z.array(z.string().cuid()).optional(),
  priceCents: z.number().int().min(0).optional(),
  // Instead of priceCents on a booking with a discount: the price before it.
  // The discount is then worked out again (src/lib/discount-math.ts).
  listPriceCents: z.number().int().min(0).max(100_000_000).optional(),
  customerNote: z.string().max(1000).optional(),
  customerName: z.string().min(1).max(120).optional(),
  customerPhone: z.string().min(1).max(30).optional(),
  customerEmail: z.string().email().optional(),
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.bookings)) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const businessId = access.business.id;
  const scopeStaffId = bookingActionScope(access);

  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const data = parsed.data;

  // Editing one service of a visit is open to whoever does that service.
  const scope = !scopeStaffId
    ? {}
    : data.slotKey && !data.status && !data.approval && !data.customerConfirmed
      ? { OR: [{ staffId: scopeStaffId }, { extraServices: { some: { staffId: scopeStaffId } } }] }
      : { staffId: scopeStaffId };
  const booking = await prisma.booking.findFirst({
    where: { id, businessId, ...scope },
    include: { service: true, customer: true, _count: { select: { extraServices: true } } },
  });
  if (!booking) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (scopeStaffId && data.staffId !== undefined && data.staffId !== scopeStaffId) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }

  if (data.approval) {
    if (booking.status !== "PENDING_APPROVAL") return NextResponse.json({ error: "NOT_PENDING" }, { status: 409 });
    if (data.approval === "approve") await approveBooking(id);
    else await declineBooking(id);
    return NextResponse.json({ booking: await prisma.booking.findUnique({ where: { id } }) });
  }

  if (data.customerConfirmed) {
    const updated = await prisma.booking.update({ where: { id }, data: { confirmedAt: new Date() } });
    return NextResponse.json({ booking: updated });
  }

  if (data.status) {
    const now = new Date();
    // Marked completed by mistake, the customer never came: only the owner takes
    // it off the calendar, and not while money is on record for it.
    const undoesVisit = booking.status === "COMPLETED" && (data.status === "CANCELLED" || data.status === "NO_SHOW");
    if (undoesVisit) {
      if (!access.isOwner) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
      const [invoice, report] = await Promise.all([
        prisma.invoice.findFirst({ where: { bookingId: id }, select: { id: true } }),
        prisma.staffIncomeReport.findFirst({
          where: { status: "APPROVED", OR: [{ bookingId: id }, { extraServiceId: { in: (await prisma.bookingExtraService.findMany({ where: { bookingId: id }, select: { id: true } })).map((x) => x.id) } }] },
          select: { id: true },
        }),
      ]);
      if (invoice) return NextResponse.json({ error: "INVOICED" }, { status: 409 });
      if (report) return NextResponse.json({ error: "INCOME_APPROVED" }, { status: 409 });
    }
    const updated = await prisma.booking.update({
      where: { id },
      data: {
        status: data.status,
        cancelReason: data.cancelReason,
        ...(data.status === "NO_SHOW" ? { noShowAt: now } : {}),
        ...(data.status === "CANCELLED" ? { cancelledAt: now } : {}),
      },
    });
    if (data.status === "CANCELLED" && booking.status !== "CANCELLED" && !undoesVisit) {
      await emailStaffAboutBooking(id, "cancelled", { actorStaffId: access.staffId });
    }
    // The salon's own reward for turning up (Settings → Booking), once.
    if (data.status === "COMPLETED") await awardOnTimePoints(id).catch((err) => console.error("[on-time points]", err));
    // A freed slot: how many on the wait list it would suit (the calendar
    // then offers to tell them — src/lib/waitlist.ts).
    const waitlistMatches =
      data.status === "CANCELLED" && booking.startsAt > now ? await countMatchingForBooking(id).catch(() => 0) : 0;
    return NextResponse.json({ booking: updated, waitlistMatches });
  }

  const editsContact = data.customerName !== undefined || data.customerPhone !== undefined || data.customerEmail !== undefined;

  if (
    data.serviceId === undefined &&
    data.staffId === undefined &&
    data.startsAt === undefined &&
    data.endsAt === undefined &&
    data.addOnIds === undefined &&
    !editsContact &&
    data.priceCents === undefined &&
    data.listPriceCents === undefined &&
    data.customerNote === undefined
  ) {
    return NextResponse.json({ error: "NO_CHANGES" }, { status: 400 });
  }

  // A calendar page opened before services had their own tab sends one
  // service's price as the whole visit's, which left another service at 0.
  if (!data.slotKey && (data.priceCents !== undefined || data.listPriceCents !== undefined) && booking._count.extraServices > 0) {
    return NextResponse.json({ error: "RELOAD" }, { status: 409 });
  }

  try {
    // Re-read from the catalog rather than trusting whatever name/price the
    // client might send — same "never trust the client" rule as creating a
    // booking, and it snapshots the current catalog values onto the booking.
    const newAddOns = data.addOnIds?.length
      ? await prisma.serviceAddOn.findMany({
          where: { id: { in: data.addOnIds }, businessId, active: true },
        })
      : [];

    if (editsContact) {
      if (data.customerEmail && data.customerEmail !== booking.customer.email) {
        const conflict = await prisma.user.findUnique({ where: { email: data.customerEmail } });
        if (conflict && conflict.id !== booking.customerId) {
          return NextResponse.json({ error: "EMAIL_IN_USE" }, { status: 409 });
        }
      }
      await prisma.user.update({
        where: { id: booking.customerId },
        data: {
          name: data.customerName,
          phone: data.customerPhone,
          email: data.customerEmail,
        },
      });
    }

    if (data.slotKey) {
      const result = await editBookingSlot({
        bookingId: id,
        businessId,
        key: data.slotKey,
        isOwner: access.isOwner,
        scopeStaffId,
        edit: {
          serviceId: data.serviceId,
          staffId: data.staffId,
          startsAt: data.startsAt ? new Date(data.startsAt) : undefined,
          endsAt: data.endsAt ? new Date(data.endsAt) : undefined,
          priceCents: data.priceCents,
          listPriceCents: data.listPriceCents,
          note: data.customerNote,
          addOnIds: data.addOnIds,
        },
      });
      if ("error" in result) return NextResponse.json({ error: result.error }, { status: result.status });
      if (data.slotKey === "primary" && (result.scheduleChanged || (data.staffId && data.staffId !== booking.staffId))) {
        await emailStaffAboutBooking(id, "moved", { actorStaffId: access.staffId, previousStaffId: booking.staffId, previousStartsAt: booking.startsAt });
      }
      return NextResponse.json({ scheduleChanged: result.scheduleChanged });
    }

    let service = booking.service;
    if (data.serviceId && data.serviceId !== booking.serviceId) {
      const newService = await prisma.service.findFirst({
        where: { id: data.serviceId, businessId, active: true },
      });
      if (!newService) return NextResponse.json({ error: "SERVICE_NOT_FOUND" }, { status: 404 });
      service = newService;
    }

    const staffId = data.staffId ?? booking.staffId;
    if (data.staffId && data.staffId !== booking.staffId) {
      const staff = await prisma.staff.findFirst({
        where: { id: data.staffId, businessId, active: true },
      });
      if (!staff) return NextResponse.json({ error: "STAFF_NOT_FOUND" }, { status: 404 });
    }

    const startsAt = data.startsAt ? new Date(data.startsAt) : booking.startsAt;
    // An explicit endsAt (the salon dragging/typing a shorter or longer
    // duration for this one booking) always wins over the service's own
    // fixed duration.
    const endsAt = data.endsAt
      ? new Date(data.endsAt)
      : addMinutes(startsAt, service.durationMin + service.bufferMin);

    if (endsAt <= startsAt) {
      return NextResponse.json({ error: "INVALID_TIME_RANGE" }, { status: 400 });
    }

    // Only treat this as an actual schedule change (re-check overlap, reset
    // reminders, email the customer) when the service, staff, start or end
    // time genuinely differ from what's already saved — the edit form always
    // resubmits all of these, even when the salon only fixed a phone number
    // or price.
    const scheduleChanged =
      service.id !== booking.serviceId ||
      staffId !== booking.staffId ||
      startsAt.getTime() !== booking.startsAt.getTime() ||
      endsAt.getTime() !== booking.endsAt.getTime();

    // The same person at the owner's other branches (plus travel) counts too.
    const elsewhere = scheduleChanged && staffId && !access.isOwner ? await busyAtOtherBranch(staffId, startsAt, endsAt) : false;
    const addOnSum = async () => (data.addOnIds !== undefined ? newAddOns : await prisma.bookingAddOn.findMany({ where: { bookingId: id }, select: { priceCents: true } })).reduce((sum, a) => sum + a.priceCents, 0);
    const fresh = data.listPriceCents === undefined ? null : await repriceBooking(id, "primary", data.listPriceCents, await addOnSum());
    const priceCents = fresh ? fresh.priceCents : (data.listPriceCents ?? data.priceCents);
    const updated = await prisma.$transaction(async (tx) => {
      if (elsewhere) throw new Error("SLOT_UNAVAILABLE");
      if (scheduleChanged && staffId) {
        const conflict = await tx.booking.findFirst({
          where: {
            id: { not: id },
            staffId,
            status: { in: ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] },
            startsAt: { lt: endsAt },
            endsAt: { gt: startsAt },
          },
          select: { id: true },
        });
        if (conflict && !access.isOwner) throw new Error("SLOT_UNAVAILABLE");
      }

      if (data.addOnIds !== undefined) {
        await tx.bookingAddOn.deleteMany({ where: { bookingId: id } });
        if (newAddOns.length > 0) {
          await tx.bookingAddOn.createMany({
            data: newAddOns.map((a) => ({
              bookingId: id,
              addOnId: a.id,
              name: a.name,
              priceCents: a.priceCents,
              durationMin: a.durationMin,
            })),
          });
        }
      }

      if (fresh) await saveSpentPoints(tx, id, fresh.points);
      return tx.booking.update({
        where: { id },
        data: {
          ...(fresh?.data ?? {}),
          serviceId: service.id,
          staffId,
          ...(scheduleChanged ? { startsAt, endsAt } : {}),
          ...(priceCents !== undefined ? { priceCents } : {}),
          ...(data.customerNote !== undefined ? { customerNote: data.customerNote } : {}),
          ...(scheduleChanged
            ? { reminder24hSentAt: null, reminder2hSentAt: null, reminder15minSentAt: null }
            : {}),
        },
      });
    });

    if (scheduleChanged && data.notify !== false) {
      await sendBookingRescheduledEmail(id);
    }
    if (scheduleChanged || staffId !== booking.staffId) {
      await emailStaffAboutBooking(id, "moved", { actorStaffId: access.staffId, previousStaffId: booking.staffId, previousStartsAt: booking.startsAt });
    }

    return NextResponse.json({ booking: updated, scheduleChanged });
  } catch (err) {
    if (err instanceof Error && err.message === "SLOT_UNAVAILABLE") {
      return NextResponse.json({ error: "SLOT_UNAVAILABLE" }, { status: 409 });
    }
    console.error("[PATCH /api/business/bookings/[id]]", err);
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
