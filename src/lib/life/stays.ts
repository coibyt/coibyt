/**
 * VaraaAi Life pet hotel stays (docs/LIFE-PLAN.md).
 *
 * A service with bookingMode STAY is a stay of one or more nights:
 * Service.capacity = pets the hotel takes per night, priceCents = price per
 * pet per night. A stay runs from the drop-off day at CHECK_HOUR to the
 * pick-up day at CHECK_HOUR (salon time); Booking.partySize = pets. A night
 * is free for a stay when the pets already in that night plus the new ones
 * fit. Never touches the beauty availability path.
 */
import { addDays, differenceInCalendarDays } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { prisma } from "@/lib/prisma";

const ACTIVE = ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL", "COMPLETED"] as const;
export const CHECK_HOUR = 12;
export const MAX_NIGHTS = 30;
export const MAX_PETS = 3;
export const CALENDAR_DAYS = 60;

export class StayFullError extends Error {
  constructor() {
    super("NO_ROOM");
  }
}

const ymd = (d: Date) => d.toISOString().slice(0, 10);
const nextDay = (date: string, n = 1) => ymd(addDays(new Date(`${date}T12:00:00Z`), n));

async function loadService(serviceId: string) {
  const s = await prisma.service.findUnique({
    where: { id: serviceId },
    select: {
      id: true,
      businessId: true,
      priceCents: true,
      depositCents: true,
      currency: true,
      capacity: true,
      bookingMode: true,
      active: true,
      business: { select: { timezone: true, status: true, isDemo: true } },
    },
  });
  if (!s || !s.active || s.bookingMode !== "STAY") return null;
  return s;
}

/** The salon-local date "today" in its timezone. */
export function todayIn(tz: string) {
  return formatInTimeZone(new Date(), tz, "yyyy-MM-dd");
}

export function stayStart(date: string, tz: string) {
  return fromZonedTime(`${date} ${String(CHECK_HOUR).padStart(2, "0")}:00`, tz);
}

/** Pets in for each night from `from` for `days` nights: date -> pets. */
async function petsPerNight(serviceId: string, tz: string, from: string, days: number, db: Pick<typeof prisma, "booking"> = prisma) {
  const start = stayStart(from, tz);
  const end = stayStart(nextDay(from, days), tz);
  const rows = await db.booking.findMany({
    where: { serviceId, status: { in: [...ACTIVE] }, startsAt: { lt: end }, endsAt: { gt: start } },
    select: { startsAt: true, endsAt: true, partySize: true },
  });
  const out = new Map<string, number>();
  for (let i = 0; i < days; i++) {
    const night = nextDay(from, i);
    const at = stayStart(night, tz);
    out.set(night, rows.filter((r) => r.startsAt <= at && r.endsAt > at).reduce((n, r) => n + (r.partySize ?? 1), 0));
  }
  return out;
}

export type StayNight = { date: string; left: number };

/** Free places for each night of the next CALENDAR_DAYS days. */
export async function getStayCalendar(serviceId: string): Promise<{ nights: StayNight[]; capacity: number } | null> {
  const service = await loadService(serviceId);
  if (!service) return null;
  const tz = service.business.timezone;
  const capacity = service.capacity ?? 1;
  const from = todayIn(tz);
  const taken = await petsPerNight(service.id, tz, from, CALENDAR_DAYS);
  return { capacity, nights: [...taken].map(([date, n]) => ({ date, left: Math.max(0, capacity - n) })) };
}

/** Books a stay from `checkIn` to `checkOut` (salon-local dates) for `pets` pets. */
export async function bookStay(params: { serviceId: string; checkIn: string; checkOut: string; pets: number; customerId: string; customerNote?: string }) {
  const service = await loadService(params.serviceId);
  if (!service) throw new Error("SERVICE_NOT_FOUND");
  if (service.business.status === "SUSPENDED") throw new Error("BUSINESS_SUSPENDED");
  if (service.business.isDemo) throw new Error("DEMO_SALON");
  const tz = service.business.timezone;
  const nights = differenceInCalendarDays(new Date(`${params.checkOut}T12:00:00Z`), new Date(`${params.checkIn}T12:00:00Z`));
  if (nights < 1 || nights > MAX_NIGHTS) throw new Error("INVALID_DATES");
  if (params.checkIn < todayIn(tz) || differenceInCalendarDays(new Date(`${params.checkIn}T12:00:00Z`), new Date(`${todayIn(tz)}T12:00:00Z`)) >= CALENDAR_DAYS) {
    throw new Error("INVALID_DATES");
  }
  const pets = Math.floor(params.pets);
  if (pets < 1 || pets > MAX_PETS) throw new Error("INVALID_PETS");
  const capacity = service.capacity ?? 1;

  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM Service WHERE id = ${service.id} FOR UPDATE`;
    const taken = await petsPerNight(service.id, tz, params.checkIn, nights, tx);
    if ([...taken.values()].some((n) => n + pets > capacity)) throw new StayFullError();
    return tx.booking.create({
      data: {
        businessId: service.businessId,
        serviceId: service.id,
        staffId: null,
        customerId: params.customerId,
        startsAt: stayStart(params.checkIn, tz),
        endsAt: stayStart(params.checkOut, tz),
        partySize: pets,
        priceCents: service.priceCents * nights * pets,
        depositCents: service.depositCents,
        currency: service.currency,
        customerNote: params.customerNote,
        status: "CONFIRMED",
        source: "WEBSITE",
      },
    });
  });
}
