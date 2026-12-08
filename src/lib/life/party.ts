/**
 * VaraaAi Life restaurant bookings (docs/LIFE-PLAN.md, phase 3).
 *
 * A service with bookingMode PARTY is "a table": guests pick a time and a
 * party size. Service.capacity is how many guests the restaurant seats at
 * once, durationMin how long a table is held. A time is free for a party when
 * the guests already seated during its whole window plus the party fit. A
 * party larger than Service.maxPartySize is a request the restaurant confirms
 * (PENDING_APPROVAL). Times run every 30 minutes through the opening hours.
 * Never touches the beauty availability path.
 */
import { addMinutes } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { prisma } from "@/lib/prisma";

const ACTIVE = ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] as const;
const STEP_MIN = 30;
/** The biggest party anyone can ask for online. */
export const MAX_PARTY_REQUEST = 30;

export class PartyFullError extends Error {
  constructor() {
    super("NO_ROOM");
  }
}

type PartyService = {
  id: string;
  businessId: string;
  durationMin: number;
  capacity: number | null;
  maxPartySize: number | null;
  business: { timezone: string };
};

export type PartySlot = { startsAt: Date; endsAt: Date; left: number };

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

type Seated = { startsAt: Date; endsAt: Date; partySize: number | null };

/** Most guests seated at once during [from, to). */
function peakGuests(rows: Seated[], from: Date, to: Date) {
  const checkpoints = [from, ...rows.filter((r) => r.startsAt > from && r.startsAt < to).map((r) => r.startsAt)];
  let peak = 0;
  for (const c of checkpoints) {
    const n = rows.filter((r) => r.startsAt <= c && r.endsAt > c).reduce((sum, r) => sum + (r.partySize ?? 1), 0);
    peak = Math.max(peak, n);
  }
  return peak;
}

async function seatedBetween(serviceId: string, from: Date, to: Date, db: Pick<typeof prisma, "booking"> = prisma) {
  return db.booking.findMany({
    where: { serviceId, status: { in: [...ACTIVE] }, startsAt: { lt: to }, endsAt: { gt: from } },
    select: { startsAt: true, endsAt: true, partySize: true },
  });
}

async function loadService(serviceId: string) {
  const s = await prisma.service.findUnique({
    where: { id: serviceId },
    select: {
      id: true,
      businessId: true,
      durationMin: true,
      capacity: true,
      maxPartySize: true,
      priceCents: true,
      depositCents: true,
      currency: true,
      bookingMode: true,
      active: true,
      business: { select: { timezone: true, status: true, isDemo: true } },
    },
  });
  return s && s.active && s.bookingMode === "PARTY" ? s : null;
}

/** The seating times of one salon-local day, with seats left at each. */
async function slotsFor(service: PartyService, dateStr: string): Promise<PartySlot[]> {
  const tz = service.business.timezone;
  const weekday = new Date(`${dateStr}T12:00:00Z`).getUTCDay();
  const [hours, closure] = await Promise.all([
    prisma.businessHours.findMany({ where: { businessId: service.businessId, weekday }, orderBy: { openMinute: "asc" } }),
    prisma.businessClosure.findFirst({ where: { businessId: service.businessId, date: new Date(`${dateStr}T00:00:00Z`) } }),
  ]);
  if (closure || hours.length === 0) return [];
  const capacity = Math.max(1, service.capacity ?? 1);
  // The last table can be booked until an hour (or the table time, if
  // shorter) before closing.
  const lastBefore = Math.min(60, service.durationMin);
  const starts: Date[] = [];
  for (const h of hours) {
    for (let m = h.openMinute; m <= h.closeMinute - lastBefore; m += STEP_MIN) {
      starts.push(fromZonedTime(`${dateStr} ${hhmm(m)}`, tz));
    }
  }
  if (starts.length === 0) return [];
  const rows = await seatedBetween(service.id, starts[0], addMinutes(starts[starts.length - 1], service.durationMin));
  const now = Date.now();
  return starts
    .filter((s) => s.getTime() > now)
    .map((startsAt) => {
      const endsAt = addMinutes(startsAt, service.durationMin);
      return { startsAt, endsAt, left: Math.max(0, capacity - peakGuests(rows, startsAt, endsAt)) };
    });
}

export async function getPartySlots(serviceId: string, dateStr: string) {
  const service = await loadService(serviceId);
  if (!service) return [];
  return slotsFor(service, dateStr);
}

/**
 * Books a table for `partySize` guests at `startsAt`. Locks the service row
 * so two parties can't take the last seats at once. Parties up to
 * maxPartySize are confirmed; bigger ones wait for the restaurant.
 */
export async function bookParty(params: {
  serviceId: string;
  startsAt: Date;
  partySize: number;
  customerId: string;
  customerNote?: string;
}) {
  const party = Math.floor(params.partySize);
  if (party < 1 || party > MAX_PARTY_REQUEST) throw new Error("INVALID_PARTY");
  const service = await loadService(params.serviceId);
  if (!service) throw new Error("SERVICE_NOT_FOUND");
  if (service.business.status === "SUSPENDED") throw new Error("BUSINESS_SUSPENDED");
  if (service.business.isDemo) throw new Error("DEMO_SALON");

  const day = formatInTimeZone(params.startsAt, service.business.timezone, "yyyy-MM-dd");
  const slot = (await slotsFor(service, day)).find((s) => s.startsAt.getTime() === params.startsAt.getTime());
  if (!slot) throw new Error("SLOT_NOT_FOUND");
  const capacity = Math.max(1, service.capacity ?? 1);
  const isRequest = party > (service.maxPartySize ?? capacity);

  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM Service WHERE id = ${service.id} FOR UPDATE`;
    const rows = await seatedBetween(service.id, slot.startsAt, slot.endsAt, tx);
    if (capacity - peakGuests(rows, slot.startsAt, slot.endsAt) < party) throw new PartyFullError();
    return tx.booking.create({
      data: {
        businessId: service.businessId,
        serviceId: service.id,
        staffId: null,
        customerId: params.customerId,
        startsAt: slot.startsAt,
        endsAt: slot.endsAt,
        partySize: party,
        priceCents: service.priceCents * party,
        depositCents: service.depositCents,
        currency: service.currency,
        customerNote: params.customerNote,
        status: isRequest ? "PENDING_APPROVAL" : "CONFIRMED",
        source: "WEBSITE",
      },
    });
  });
}
