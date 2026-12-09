import type { BusinessVertical } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { LifeLocale, LifeSectorKey } from "./strings";

export const SECTOR_VERTICAL: Record<LifeSectorKey, BusinessVertical> = {
  dining: "DINING",
  courts: "COURTS",
  petHotel: "PET_HOTEL",
  classes: "CLASSES",
  atHome: "AT_HOME",
};

export type LifePlace = {
  slug: string;
  name: string;
  city: string | null;
  country: string;
  vertical: BusinessVertical;
  image: string | null;
  hasWebsite: boolean;
  isDemo: boolean;
  services: string[];
};

/** Bookable VaraaAi Life businesses (not beauty), for the life.varaaai.com
 * directory: the visitor's own country first, real places before samples. */
export async function lifePlaces(locale: LifeLocale, vertical?: BusinessVertical, take = 60): Promise<LifePlace[]> {
  const rows = await prisma.business.findMany({
    where: { status: "APPROVED", vertical: vertical ?? { not: "BEAUTY" }, services: { some: { active: true } } },
    select: {
      slug: true,
      name: true,
      city: true,
      country: true,
      vertical: true,
      isDemo: true,
      createdAt: true,
      landingPage: { select: { id: true, published: true, images: { where: { slot: { in: ["hero-slide-0", "hero", "intro"] } }, select: { slot: true, updatedAt: true } } } },
      services: { where: { active: true }, orderBy: { sortOrder: "asc" }, take: 3, select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 300,
  });
  const home = locale === "vi" ? "VN" : "FI";
  return rows
    .map((r) => {
      const lp = r.landingPage;
      const img = lp?.images.find((i) => i.slot === "hero-slide-0") ?? lp?.images.find((i) => i.slot === "hero") ?? lp?.images[0];
      return {
        slug: r.slug,
        name: r.name,
        city: r.city,
        country: r.country,
        vertical: r.vertical,
        image: lp && img ? `https://varaaai.com/api/landing-image/${lp.id}/${img.slot}?v=${img.updatedAt.getTime()}` : null,
        hasWebsite: !!lp?.published,
        isDemo: r.isDemo,
        services: r.services.map((s) => s.name),
      };
    })
    .sort((a, b) => Number(a.country !== home) - Number(b.country !== home) || Number(a.isDemo) - Number(b.isDemo))
    .slice(0, take);
}
