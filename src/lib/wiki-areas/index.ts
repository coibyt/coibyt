/** Read side of the "Làm đẹp theo khu vực" posts (types.ts, schedule.ts). */
import { prisma } from "@/lib/prisma";
import { MARKETS, fmtMoney, langOf, listingsFor, pagePath, profilePath, varaaaiSlugsFor, type MarketId } from "@/lib/listings";
import type { AreaLocale, WikiAreaBody } from "@/lib/wiki-areas/types";

export const areaPostPath = (locale: AreaLocale, slug: string, hub: string) => `/wiki/${hub}/${slug}`;

const live = () => ({ publishAt: { lte: new Date() } });

/** Published posts of a language, newest first. A database error shows none rather than breaking the wiki. */
export async function liveAreaPosts(locale: AreaLocale, take?: number) {
  try {
    return await prisma.wikiAreaPost.findMany({
      where: { locale, ...live() },
      orderBy: { publishAt: "desc" },
      take,
      select: { slug: true, title: true, description: true, image: true, marketId: true, service: true, place: true, publishAt: true, updatedAt: true },
    });
  } catch {
    return [];
  }
}

export async function findAreaPost(locale: AreaLocale, slug: string) {
  try {
    const p = await prisma.wikiAreaPost.findFirst({ where: { locale, slug, ...live() } });
    return p ? { ...p, body: p.body as unknown as WikiAreaBody } : null;
  } catch {
    return null;
  }
}

export interface AreaSalon {
  name: string;
  href: string;
  /** Lowest price of the service, formatted. */
  from: string | null;
  area: string;
  varaaai: boolean;
}

/** The salons of the post's area, read live from the directory: VaraaAi salons first, then those with a price. */
export async function areaSalons(marketId: string, service: string, place: string, locale: string, max = 8) {
  const m = MARKETS[marketId as MarketId];
  if (!m || !(service in m.services)) return null;
  const lang = langOf(locale);
  const list = listingsFor(m, service, place);
  const slugs = varaaaiSlugsFor(m, place);
  const own = slugs.length
    ? await prisma.business.findMany({ where: { slug: { in: slugs }, status: "APPROVED" }, select: { slug: true, name: true } }).catch(() => [])
    : [];
  const priced = list
    .map((l) => ({ l, min: Math.min(...l.prices.filter((p) => p.service === service).map((p) => p.amount)) }))
    .sort((a, b) => Number(isFinite(b.min)) - Number(isFinite(a.min)));
  const salons: AreaSalon[] = [
    ...own.map((b) => ({ name: b.name, href: `/b/${b.slug}`, from: null, area: "", varaaai: true })),
    ...priced.slice(0, Math.max(0, max - own.length)).map(({ l, min }) => ({
      name: l.name,
      href: profilePath(m, l.id),
      from: isFinite(min) ? fmtMoney(min, m.currency, lang) : null,
      area: l.address,
      varaaai: false,
    })),
  ];
  return { salons, total: list.length + own.length, listHref: pagePath(m, service, place) };
}
