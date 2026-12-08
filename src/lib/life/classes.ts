/**
 * VaraaAi Life group classes (docs/LIFE-PLAN.md, phase 3).
 *
 * A service with bookingMode CLASS runs on the weekly times in ClassSchedule.
 * Each run is a session with Service.capacity places; a booking takes
 * partySize places of it. This file never touches the beauty availability
 * path (src/lib/availability.ts) and is only reached for CLASS services.
 */
import { addDays, addMinutes, format } from "date-fns";
import { fromZonedTime, toZonedTime } from "date-fns-tz";
import { prisma } from "@/lib/prisma";

const ACTIVE = ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] as const;

/** Most places one customer can take in one booking. */
export const MAX_PLACES_PER_BOOKING = 6;

export class ClassFullError extends Error {
  constructor(public left: number) {
    super("CLASS_FULL");
  }
}

export type ClassSession = {
  startsAt: Date;
  endsAt: Date;
  staffId: string | null;
  staffName: string | null;
  capacity: number;
  taken: number;
  left: number;
};

type ClassService = {
  id: string;
  businessId: string;
  durationMin: number;
  capacity: number | null;
  business: { timezone: string };
};

function hhmm(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

/** Places already taken per session start (ms), for one service in a window. */
export async function takenByStart(serviceId: string, from: Date, to: Date, db: Pick<typeof prisma, "booking"> = prisma) {
  const rows = await db.booking.findMany({
    where: { serviceId, status: { in: [...ACTIVE] }, startsAt: { gte: from, lt: to } },
    select: { startsAt: true, partySize: true },
  });
  const map = new Map<number, number>();
  for (const r of rows) map.set(r.startsAt.getTime(), (map.get(r.startsAt.getTime()) ?? 0) + (r.partySize ?? 1));
  return map;
}

/**
 * The sessions of a CLASS service from `fromDateStr` (salon-local
 * YYYY-MM-DD) for `days` days, past ones and closed days left out.
 */
export async function getClassSessions(serviceId: string, fromDateStr: string, days = 14): Promise<ClassSession[]> {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    select: {
      id: true,
      businessId: true,
      durationMin: true,
      capacity: true,
      bookingMode: true,
      active: true,
      business: { select: { timezone: true } },
    },
  });
  if (!service || service.bookingMode !== "CLASS" || !service.active) return [];
  return sessionsFor(service, fromDateStr, days);
}

async function sessionsFor(service: ClassService, fromDateStr: string, days: number): Promise<ClassSession[]> {
  const tz = service.business.timezone;
  const capacity = Math.max(1, service.capacity ?? 1);
  const schedules = await prisma.classSchedule.findMany({
    where: { serviceId: service.id, active: true },
    select: { weekday: true, startMinute: true, staffId: true, staff: { select: { name: true, active: true } } },
    orderBy: [{ startMinute: "asc" }],
  });
  if (schedules.length === 0) return [];

  const firstDay = fromZonedTime(fromDateStr, tz);
  const lastDay = fromZonedTime(format(addDays(new Date(`${fromDateStr}T12:00:00Z`), days), "yyyy-MM-dd"), tz);
  const [closures, taken] = await Promise.all([
    prisma.businessClosure.findMany({
      where: { businessId: service.businessId, date: { gte: addDays(firstDay, -1), lte: lastDay } },
      select: { date: true },
    }),
    takenByStart(service.id, firstDay, lastDay),
  ]);
  const closed = new Set(closures.map((c) => c.date.toISOString().slice(0, 10)));
  const now = Date.now();
  const out: ClassSession[] = [];

  for (let i = 0; i < days; i++) {
    const dateStr = format(addDays(new Date(`${fromDateStr}T12:00:00Z`), i), "yyyy-MM-dd");
    if (closed.has(dateStr)) continue;
    const weekday = new Date(`${dateStr}T12:00:00Z`).getUTCDay();
    for (const sc of schedules) {
      if (sc.weekday !== weekday) continue;
      const startsAt = fromZonedTime(`${dateStr} ${hhmm(sc.startMinute)}`, tz);
      if (startsAt.getTime() <= now) continue;
      const t = taken.get(startsAt.getTime()) ?? 0;
      out.push({
        startsAt,
        endsAt: addMinutes(startsAt, service.durationMin),
        staffId: sc.staffId,
        staffName: sc.staff?.active ? sc.staff.name : null,
        capacity,
        taken: t,
        left: Math.max(0, capacity - t),
      });
    }
  }
  return out.sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
}

/** One session of a CLASS service by its start, or null if there is none. */
export async function findClassSession(serviceId: string, startsAt: Date) {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    select: {
      id: true,
      name: true,
      businessId: true,
      durationMin: true,
      capacity: true,
      bookingMode: true,
      active: true,
      business: { select: { slug: true, name: true, timezone: true, status: true, isDemo: true } },
    },
  });
  if (!service || !service.active || service.bookingMode !== "CLASS") return null;
  const day = localDate(startsAt, service.business.timezone);
  const session = (await sessionsFor(service, day, 1)).find((s) => s.startsAt.getTime() === startsAt.getTime());
  return session ? { service, session } : null;
}

/** The salon-local date of an instant, as YYYY-MM-DD. */
export function localDate(at: Date, tz: string) {
  return format(toZonedTime(at, tz), "yyyy-MM-dd");
}

/**
 * Books `places` places in the session of `serviceId` starting at `startsAt`.
 * The session must exist in the schedule and still have room; the check and
 * the insert run in one transaction that locks the service row, so two
 * customers can never take the last place at once. Pay at the venue: the
 * booking is confirmed right away.
 */
export async function bookClassPlaces(params: {
  serviceId: string;
  startsAt: Date;
  places: number;
  customerId: string;
  customerNote?: string;
}) {
  const places = Math.floor(params.places);
  if (places < 1 || places > MAX_PLACES_PER_BOOKING) throw new Error("INVALID_PLACES");

  const service = await prisma.service.findUnique({
    where: { id: params.serviceId },
    select: {
      id: true,
      businessId: true,
      durationMin: true,
      capacity: true,
      priceCents: true,
      depositCents: true,
      currency: true,
      bookingMode: true,
      active: true,
      business: { select: { timezone: true, status: true, isDemo: true } },
    },
  });
  if (!service || !service.active || service.bookingMode !== "CLASS") throw new Error("SERVICE_NOT_FOUND");
  if (service.business.status === "SUSPENDED") throw new Error("BUSINESS_SUSPENDED");
  if (service.business.isDemo) throw new Error("DEMO_SALON");

  const day = localDate(params.startsAt, service.business.timezone);
  const session = (await sessionsFor(service, day, 1)).find((s) => s.startsAt.getTime() === params.startsAt.getTime());
  if (!session) throw new Error("SESSION_NOT_FOUND");

  return prisma.$transaction(async (tx) => {
    // Serialise bookings of this service so the count below stays true.
    await tx.$queryRaw`SELECT id FROM Service WHERE id = ${service.id} FOR UPDATE`;
    const taken =
      (await takenByStart(service.id, session.startsAt, addMinutes(session.startsAt, 1), tx)).get(session.startsAt.getTime()) ?? 0;
    const left = session.capacity - taken;
    if (left < places) throw new ClassFullError(Math.max(0, left));

    return tx.booking.create({
      data: {
        businessId: service.businessId,
        serviceId: service.id,
        staffId: session.staffId,
        customerId: params.customerId,
        startsAt: session.startsAt,
        endsAt: session.endsAt,
        partySize: places,
        priceCents: service.priceCents * places,
        depositCents: service.depositCents,
        currency: service.currency,
        customerNote: params.customerNote,
        status: "CONFIRMED",
        source: "WEBSITE",
      },
    });
  });
}

/** The roster of one session: who booked and how many places. */
export async function classRoster(serviceId: string, startsAt: Date) {
  return prisma.booking.findMany({
    where: { serviceId, startsAt, status: { in: [...ACTIVE] } },
    select: { id: true, partySize: true, customerNote: true, customer: { select: { name: true, email: true, phone: true } } },
    orderBy: { createdAt: "asc" },
  });
}
