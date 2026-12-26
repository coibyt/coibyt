import { prisma } from "@/lib/prisma";

/** What visitEnd() needs to know about a booking. */
export interface VisitSource {
  startsAt: Date;
  endsAt: Date;
  service: { durationMin: number; bufferMin: number };
  /** The booked staff member's own duration for the main service, if any. */
  staffDurationMin?: number | null;
  addOns: { durationMin: number }[];
  extraServices: {
    durationMin: number;
    startsAt: Date | null;
    endsAt: Date | null;
    service: { bufferMin: number } | null;
  }[];
}

/** One block's end without the salon's clean-up time. The clean-up only comes
 * off when the block is exactly as long as the booking flow makes it
 * (work + clean-up): an end time the salon set by hand is kept as it is. */
function withoutBuffer(start: Date, end: Date, workMin: number[], bufferMin: number): number {
  const span = Math.round((end.getTime() - start.getTime()) / 60_000);
  return bufferMin > 0 && workMin.some((m) => m + bufferMin === span) ? end.getTime() - bufferMin * 60_000 : end.getTime();
}

/** When the customer is done, for emails and their calendar. Booking.endsAt is
 * the time the main service's staff member is busy: it holds the clean-up
 * after the visit, and in a visit split between staff it leaves out the
 * services the others do. */
export function visitEnd(b: VisitSource): Date {
  const placed = b.extraServices.filter((e) => e.startsAt && e.endsAt);
  const alongMin =
    b.addOns.reduce((sum, a) => sum + a.durationMin, 0) +
    b.extraServices.reduce((sum, e) => sum + (e.startsAt && e.endsAt ? 0 : e.durationMin), 0);
  const base = [b.service.durationMin, ...(b.staffDurationMin ? [b.staffDurationMin] : [])];
  return new Date(
    Math.max(
      withoutBuffer(b.startsAt, b.endsAt, base.map((m) => m + alongMin), b.service.bufferMin),
      ...placed.map((e) => withoutBuffer(e.startsAt!, e.endsAt!, [e.durationMin], e.service?.bufferMin ?? 0))
    )
  );
}

/** visitEnd() for a saved booking. An email must never fail over its end
 * time, so any problem falls back to the booking's own endsAt. */
export async function visitEndsAt(booking: { id: string; endsAt: Date }): Promise<Date> {
  try {
    const b = await prisma.booking.findUnique({
      where: { id: booking.id },
      select: {
        startsAt: true,
        endsAt: true,
        staffId: true,
        serviceId: true,
        service: { select: { durationMin: true, bufferMin: true } },
        addOns: { select: { durationMin: true } },
        extraServices: { select: { durationMin: true, startsAt: true, endsAt: true, service: { select: { bufferMin: true } } } },
      },
    });
    if (!b) return booking.endsAt;
    const own = b.staffId
      ? await prisma.staffService.findUnique({
          where: { staffId_serviceId: { staffId: b.staffId, serviceId: b.serviceId } },
          select: { durationMinOverride: true },
        })
      : null;
    return visitEnd({ ...b, staffDurationMin: own?.durationMinOverride });
  } catch (err) {
    console.error("[visitEndsAt]", booking.id, err);
    return booking.endsAt;
  }
}
