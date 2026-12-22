import { prisma } from "@/lib/prisma";
import { busyAtOtherBranch } from "@/lib/staff-branches";
import { serviceSlots } from "@/lib/booking-slots";
import { repriceBooking, saveSpentPoints } from "@/lib/discount-edit";

const LIVE = ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] as const;

export interface SlotEdit {
  serviceId?: string;
  staffId?: string;
  startsAt?: Date;
  endsAt?: Date;
  /** This service's own price (the main service's with its add-ons), never the visit's total. */
  priceCents?: number;
  /** The same before the booking's discount, which is then worked out again. */
  listPriceCents?: number;
  note?: string;
  addOnIds?: string[];
}

type Result = { error: string; status: number } | { scheduleChanged: boolean };

/** Edits one service of a booking that holds several. The others keep their
 * time, staff and price, and the booking's total is the sum of them all. */
export async function editBookingSlot(p: {
  bookingId: string;
  businessId: string;
  key: string;
  edit: SlotEdit;
  isOwner: boolean;
  /** Set for staff: they may only edit their own services and keep them. */
  scopeStaffId: string | null;
}): Promise<Result> {
  const { edit, key, businessId } = p;
  const booking = await prisma.booking.findFirst({
    where: { id: p.bookingId, businessId },
    include: {
      addOns: true,
      extraServices: { include: { staff: { select: { name: true } } }, orderBy: { id: "asc" } },
      service: { select: { name: true } },
      staff: { select: { name: true } },
    },
  });
  if (!booking) return { error: "NOT_FOUND", status: 404 };
  const slots = serviceSlots(booking);
  const slot = slots.find((s) => s.key === key);
  if (!slot) return { error: "SERVICE_NOT_FOUND", status: 404 };
  if (p.scopeStaffId && slot.staffId !== p.scopeStaffId) return { error: "FORBIDDEN", status: 403 };

  const startsAt = edit.startsAt ?? slot.startsAt;
  const endsAt = edit.endsAt ?? slot.endsAt;
  if (endsAt <= startsAt) return { error: "INVALID_TIME_RANGE", status: 400 };
  const staffId = edit.staffId ?? slot.staffId;
  if (staffId && staffId !== slot.staffId) {
    const staff = await prisma.staff.findFirst({ where: { id: staffId, businessId, active: true }, select: { id: true } });
    if (!staff) return { error: "STAFF_NOT_FOUND", status: 404 };
  }

  const oldServiceId = slot.kind === "primary" ? booking.serviceId : booking.extraServices.find((e) => e.id === key)?.serviceId;
  let newService: { id: string; name: string } | null = null;
  if (edit.serviceId && edit.serviceId !== oldServiceId) {
    newService = await prisma.service.findFirst({ where: { id: edit.serviceId, businessId, active: true }, select: { id: true, name: true } });
    if (!newService) return { error: "SERVICE_NOT_FOUND", status: 404 };
  }

  const moved = staffId !== slot.staffId || startsAt.getTime() !== slot.startsAt.getTime() || endsAt.getTime() !== slot.endsAt.getTime();
  // The owner may double-book; staff may not.
  if (moved && staffId && !p.isOwner) {
    const overlaps = { startsAt: { lt: endsAt }, endsAt: { gt: startsAt } };
    const [other, extra, off, elsewhere] = await Promise.all([
      prisma.booking.findFirst({ where: { id: { not: booking.id }, staffId, status: { in: [...LIVE] }, ...overlaps }, select: { id: true } }),
      prisma.bookingExtraService.findFirst({ where: { staffId, bookingId: { not: booking.id }, booking: { status: { in: [...LIVE] } }, ...overlaps }, select: { id: true } }),
      prisma.staffTimeOff.findFirst({ where: { staffId, ...overlaps }, select: { id: true } }),
      busyAtOtherBranch(staffId, startsAt, endsAt),
    ]);
    const own = slots.some((s) => s.key !== key && s.staffId === staffId && s.startsAt < endsAt && s.endsAt > startsAt);
    if (other || extra || off || elsewhere || own) return { error: "SLOT_UNAVAILABLE", status: 409 };
  }

  const newAddOns =
    slot.kind === "primary" && edit.addOnIds
      ? await prisma.serviceAddOn.findMany({ where: { id: { in: edit.addOnIds }, businessId, active: true } })
      : null;
  const addOnSum = booking.addOns.reduce((sum, a) => sum + a.priceCents, 0);
  // Only this service's change goes on the visit's price. Adding the lines up again would charge
  // the customer what points or a gift paid, when that was more than the main service's price.
  const before = slot.priceCents + (slot.kind === "primary" ? addOnSum : 0);
  const fresh = edit.listPriceCents === undefined ? null : await repriceBooking(booking.id, key, edit.listPriceCents, (newAddOns ?? booking.addOns).reduce((sum, a) => sum + a.priceCents, 0));
  const slotPrice = fresh ? fresh.slotNet : (edit.listPriceCents ?? edit.priceCents);
  const total = fresh ? fresh.priceCents : Math.max(0, booking.priceCents + (slotPrice ?? before) - before);
  const primary = slots.find((s) => s.kind === "primary")!;
  const isPrimary = slot.kind === "primary";
  const timeChanged = isPrimary && startsAt.getTime() !== slot.startsAt.getTime();

  await prisma.$transaction(async (tx) => {
    // Every service gets its own explicit time, so editing one never shifts the others.
    for (const s of slots) {
      if (s.kind !== "extra") continue;
      const mine = s.key === key;
      await tx.bookingExtraService.update({
        where: { id: s.key },
        data: mine
          ? {
              startsAt,
              endsAt,
              staffId,
              durationMin: Math.round((endsAt.getTime() - startsAt.getTime()) / 60_000),
              ...(newService ? { serviceId: newService.id, name: newService.name } : {}),
              ...(slotPrice !== undefined ? { priceCents: slotPrice } : {}),
              ...(edit.note !== undefined ? { note: edit.note.trim() || null } : {}),
            }
          : { startsAt: s.startsAt, endsAt: s.endsAt, staffId: s.staffId },
      });
    }
    if (newAddOns) {
      await tx.bookingAddOn.deleteMany({ where: { bookingId: booking.id } });
      if (newAddOns.length > 0) {
        await tx.bookingAddOn.createMany({
          data: newAddOns.map((a) => ({ bookingId: booking.id, addOnId: a.id, name: a.name, priceCents: a.priceCents, durationMin: a.durationMin })),
        });
      }
    }
    if (fresh) await saveSpentPoints(tx, booking.id, fresh.points);
    await tx.booking.update({
      where: { id: booking.id },
      data: {
        ...(fresh?.data ?? {}),
        priceCents: total,
        startsAt: isPrimary ? startsAt : primary.startsAt,
        endsAt: isPrimary ? endsAt : primary.endsAt,
        ...(isPrimary
          ? {
              staffId,
              ...(newService ? { serviceId: newService.id } : {}),
              ...(edit.note !== undefined ? { customerNote: edit.note } : {}),
            }
          : {}),
        ...(timeChanged ? { reminder24hSentAt: null, reminder2hSentAt: null, reminder15minSentAt: null } : {}),
      },
    });
  });
  return { scheduleChanged: timeChanged };
}
