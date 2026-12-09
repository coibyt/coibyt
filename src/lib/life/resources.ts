/**
 * VaraaAi Life courts and rooms (docs/LIFE-PLAN.md, phase 3).
 *
 * A service with bookingMode RESOURCE is booked on one Resource (a court, a
 * room) linked to it through ResourceService. Service.durationMin is one
 * unit (an hour, say); customers book 1 to MAX_UNITS units in a row, priced
 * per unit. Start times run every 30 minutes within the opening hours.
 * A resource holds one booking at a time. Never touches the beauty path.
 */
import { addMinutes } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { prisma } from "@/lib/prisma";

const ACTIVE = ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] as const;
const STEP_MIN = 30;
export const MAX_UNITS = 4;
export const RESOURCE_KINDS = ["COURT", "ROOM", "TABLE", "KENNEL", "OTHER"] as const;

export class ResourceTakenError extends Error {
  constructor() {
    super("TAKEN");
  }
}

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

async function loadService(serviceId: string) {
  const s = await prisma.service.findUnique({
    where: { id: serviceId },
    select: {
      id: true,
      businessId: true,
      durationMin: true,
      priceCents: true,
      depositCents: true,
      currency: true,
      bookingMode: true,
      active: true,
      business: { select: { timezone: true, status: true, isDemo: true } },
      resources: {
        where: { resource: { active: true } },
        select: { resource: { select: { id: true, name: true, sortOrder: true } } },
      },
    },
  });
  if (!s || !s.active || s.bookingMode !== "RESOURCE") return null;
  const resources = s.resources.map((r) => r.resource).sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
  return { ...s, resources };
}

export type ResourceSlot = { startsAt: Date; endsAt: Date; free: { id: string; name: string }[] };

/** Start times of one salon-local day for `units` units, each with the resources free for the whole time. */
export async function getResourceSlots(serviceId: string, dateStr: string, units: number): Promise<ResourceSlot[]> {
  const service = await loadService(serviceId);
  if (!service || service.resources.length === 0) return [];
  const n = Math.min(MAX_UNITS, Math.max(1, Math.floor(units)));
  const length = service.durationMin * n;
  const tz = service.business.timezone;
  const weekday = new Date(`${dateStr}T12:00:00Z`).getUTCDay();
  const [hours, closure] = await Promise.all([
    prisma.businessHours.findMany({ where: { businessId: service.businessId, weekday }, orderBy: { openMinute: "asc" } }),
    prisma.businessClosure.findFirst({ where: { businessId: service.businessId, date: new Date(`${dateStr}T00:00:00Z`) } }),
  ]);
  if (closure || hours.length === 0) return [];
  const starts: Date[] = [];
  for (const h of hours) {
    for (let m = h.openMinute; m + length <= h.closeMinute; m += STEP_MIN) starts.push(fromZonedTime(`${dateStr} ${hhmm(m)}`, tz));
  }
  if (starts.length === 0) return [];
  const busy = await prisma.booking.findMany({
    where: {
      resourceId: { in: service.resources.map((r) => r.id) },
      status: { in: [...ACTIVE] },
      startsAt: { lt: addMinutes(starts[starts.length - 1], length) },
      endsAt: { gt: starts[0] },
    },
    select: { resourceId: true, startsAt: true, endsAt: true },
  });
  const now = Date.now();
  return starts
    .filter((s) => s.getTime() > now)
    .map((startsAt) => {
      const endsAt = addMinutes(startsAt, length);
      const free = service.resources.filter((r) => !busy.some((b) => b.resourceId === r.id && b.startsAt < endsAt && b.endsAt > startsAt));
      return { startsAt, endsAt, free: free.map(({ id, name }) => ({ id, name })) };
    })
    .filter((s) => s.free.length > 0);
}

/**
 * Books `units` units from `startsAt` on `resourceId` (or the first free
 * resource when null). Locks the resource row, so it is never booked twice.
 */
export async function bookResource(params: {
  serviceId: string;
  startsAt: Date;
  units: number;
  resourceId: string | null;
  customerId: string;
  customerNote?: string;
}) {
  const service = await loadService(params.serviceId);
  if (!service) throw new Error("SERVICE_NOT_FOUND");
  if (service.business.status === "SUSPENDED") throw new Error("BUSINESS_SUSPENDED");
  if (service.business.isDemo) throw new Error("DEMO_SALON");
  const units = Math.floor(params.units);
  if (units < 1 || units > MAX_UNITS) throw new Error("INVALID_UNITS");

  const day = formatInTimeZone(params.startsAt, service.business.timezone, "yyyy-MM-dd");
  const slot = (await getResourceSlots(service.id, day, units)).find((s) => s.startsAt.getTime() === params.startsAt.getTime());
  if (!slot) throw new Error("SLOT_NOT_FOUND");
  const candidates = params.resourceId ? slot.free.filter((r) => r.id === params.resourceId) : slot.free;
  if (candidates.length === 0) throw new ResourceTakenError();

  for (const resource of candidates) {
    try {
      return await prisma.$transaction(async (tx) => {
        await tx.$queryRaw`SELECT id FROM Resource WHERE id = ${resource.id} FOR UPDATE`;
        const clash = await tx.booking.findFirst({
          where: { resourceId: resource.id, status: { in: [...ACTIVE] }, startsAt: { lt: slot.endsAt }, endsAt: { gt: slot.startsAt } },
          select: { id: true },
        });
        if (clash) throw new ResourceTakenError();
        return tx.booking.create({
          data: {
            businessId: service.businessId,
            serviceId: service.id,
            staffId: null,
            resourceId: resource.id,
            customerId: params.customerId,
            startsAt: slot.startsAt,
            endsAt: slot.endsAt,
            priceCents: service.priceCents * units,
            depositCents: service.depositCents,
            currency: service.currency,
            customerNote: params.customerNote,
            status: "CONFIRMED",
            source: "WEBSITE",
          },
        });
      });
    } catch (err) {
      // Taken a moment ago: try the next free one when the customer chose "any".
      if (!(err instanceof ResourceTakenError)) throw err;
    }
  }
  throw new ResourceTakenError();
}
