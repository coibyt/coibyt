// The grocery guide's addresses for search engines. Finland's are in /sitemap.xml; every other
// country has a file of its own, /sitemaps/groceries-<country>.xml, named in robots.txt.
import { FALLBACK_LOCALE, SITE, localizedUrl } from "@/lib/seo";
import { regionLanguages } from "@/lib/restaurants/meta";
import { count } from "@/lib/restaurants/data";
import { MIN_CITY, liveShopRegions, loadStores, storeIndexable, suburbPages } from "./data";
import { marketsOf } from "./markets";
import { shopBase, type ShopRegion } from "./regions";
import { listPath } from "./titles";
import { storePath, type Store } from "./types";

export const shopSitemaps = async () => (await liveShopRegions()).filter((x) => x.region.path).map((x) => `${SITE}/sitemaps/groceries-${x.region.path}.xml`);

/** The front page, towns with enough stores, markets, then each store that says more than a name and an address. */
export async function shopPages(r: ShopRegion): Promise<{ path: string; store?: Store }[]> {
  const all = await loadStores(r);
  if (!all.length) return [];
  return [
    { path: shopBase(r) },
    ...count(all.map((p) => p.city)).filter(([, n]) => n >= MIN_CITY).flatMap(([city]) => [{ path: listPath(r, city) }, ...suburbPages(all, city).map(([slug, name]) => ({ path: listPath(r, city, { slug, name }) }))]),
    ...marketsOf(r.id).map((m) => ({ path: `${shopBase(r)}/${m.slug}` })),
    ...all.filter(storeIndexable).map((store) => ({ path: storePath(store), store })),
  ];
}

/** Lists and confirmed stores in every language, a store not confirmed with its own page only in the country's language. */
export async function shopSitemapXml(r: ShopRegion) {
  const urls = (await shopPages(r)).flatMap(({ path, store }) => {
    const alternates = Object.entries({ ...regionLanguages({ ...r.food, langs: r.langs }, path), "x-default": localizedUrl(FALLBACK_LOCALE, path) })
      .map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`)
      .join("");
    const langs = !store || store.checked ? r.langs : r.langs.slice(0, 1);
    return langs.map((l) => `<url><loc>${localizedUrl(l, path)}</loc>${alternates}<lastmod>${r.day}</lastmod><changefreq>${store ? "monthly" : "weekly"}</changefreq><priority>${!store ? 0.7 : store.checked ? 0.6 : 0.4}</priority></url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
