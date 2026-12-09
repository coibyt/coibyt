import { prisma } from "@/lib/prisma";
import { listLibraryWebsites, type LibraryWebsite } from "@/lib/website-library";

/** A demo website with what its detail page shows: the demo's own texts,
 * its first services and products with prices. */
export async function templateDetail(slug: string) {
  const all = await listLibraryWebsites();
  const tpl = all.find((t) => t.slug === slug);
  if (!tpl) return null;
  const b = await prisma.business.findFirst({
    where: { slug, isDemo: true },
    select: {
      landingPage: { select: { theme: true, heroTitle: true, heroText: true, introTitle: true, introText: true, updatedAt: true } },
      services: { where: { active: true }, orderBy: { sortOrder: "asc" }, take: 8, select: { name: true, priceCents: true, durationMin: true, currency: true } },
      products: { where: { active: true }, orderBy: [{ featured: "desc" }, { sortOrder: "asc" }], take: 6, select: { name: true, priceCents: true, currency: true } },
    },
  });
  if (!b) return null;
  return { tpl, all, landing: b.landingPage, services: b.services, products: b.products };
}

/** Templates to show under a detail page: same industry first (same market),
 * then popular ones from other industries. */
export function relatedTemplates(tpl: LibraryWebsite, all: LibraryWebsite[]) {
  const vn = (t: LibraryWebsite) => t.currency === "VND";
  const sameMarket = all.filter((t) => t.slug !== tpl.slug && vn(t) === vn(tpl));
  const similar = sameMarket.filter((t) => t.category === tpl.category).slice(0, 4);
  const taken = new Set([tpl.slug, ...similar.map((t) => t.slug)]);
  // One per other industry, so the list shows the range.
  const seen = new Set<string>([tpl.category]);
  const more: LibraryWebsite[] = [];
  for (const t of sameMarket) {
    if (taken.has(t.slug) || seen.has(t.category)) continue;
    seen.add(t.category);
    more.push(t);
    if (more.length === 4) break;
  }
  return { similar, more };
}

/** Which language a demo's own content is written in: Vietnamese demos are
 * priced in đồng, the European ones are in English/Finnish. */
export function demoLang(t: LibraryWebsite) {
  return t.currency === "VND" ? "vi" : t.locale === "fi" ? "fi" : "en";
}
