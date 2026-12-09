import type { BusinessVertical } from "@prisma/client";
import { prisma } from "@/lib/prisma";

/** VaraaAi Life booking features that each have their own dashboard page. */
export const LIFE_FEATURES = ["TABLES", "COURTS", "STAYS", "CLASSES", "AT_HOME"] as const;
export type LifeFeature = (typeof LIFE_FEATURES)[number];

export const FEATURE_HREF: Record<LifeFeature, string> = {
  TABLES: "/business/dashboard/tables",
  COURTS: "/business/dashboard/courts",
  STAYS: "/business/dashboard/stays",
  CLASSES: "/business/dashboard/classes",
  AT_HOME: "/business/dashboard/at-home",
};

const BY_VERTICAL: Partial<Record<BusinessVertical, LifeFeature>> = {
  DINING: "TABLES",
  COURTS: "COURTS",
  PET_HOTEL: "STAYS",
  CLASSES: "CLASSES",
  AT_HOME: "AT_HOME",
};

export function parseLifeFeatures(v: string | null | undefined): LifeFeature[] {
  return (v ?? "").split(",").filter((f): f is LifeFeature => (LIFE_FEATURES as readonly string[]).includes(f));
}

/** The feature that comes with the business's sector anyway (none for beauty). */
export function sectorFeature(vertical: BusinessVertical): LifeFeature | null {
  return BY_VERTICAL[vertical] ?? null;
}

/**
 * Which Life pages a business sees in its dashboard menu: the one of its
 * sector, the ones it turned on in Settings, and any it already uses (a
 * service in that booking mode), so nothing in use ever disappears.
 */
export async function visibleLifeFeatures(businessId: string): Promise<Set<LifeFeature>> {
  const [b, modes, atHome] = await Promise.all([
    prisma.business.findUnique({ where: { id: businessId }, select: { vertical: true, lifeFeatures: true } }),
    prisma.service.groupBy({ by: ["bookingMode"], where: { businessId, bookingMode: { not: "STAFF" } } }),
    prisma.service.count({ where: { businessId, atCustomerAddress: true } }),
  ]);
  const out = new Set<LifeFeature>(parseLifeFeatures(b?.lifeFeatures));
  const own = b ? sectorFeature(b.vertical) : null;
  if (own) out.add(own);
  for (const m of modes) {
    if (m.bookingMode === "PARTY") out.add("TABLES");
    if (m.bookingMode === "RESOURCE") out.add("COURTS");
    if (m.bookingMode === "STAY") out.add("STAYS");
    if (m.bookingMode === "CLASS") out.add("CLASSES");
  }
  if (atHome > 0) out.add("AT_HOME");
  return out;
}
