// The restaurant guide's addresses for search engines. Finland's are in /sitemap.xml; every other
// country has a file of its own, /sitemaps/restaurants-<country>.xml, so that no file grows too big.
import { FALLBACK_LOCALE, SITE, localizedUrl } from "@/lib/seo";
import { MIN_LIST, count, indexable, loadPlaces } from "./data";
import { regionLanguages } from "./meta";
import { REGION_LIST, type Region } from "./regions";
import { listed, scopePath, type Scope } from "./titles";
import { hasBuffet, hasLunch, placePath, type Place } from "./types";

export const regionSitemaps = () => REGION_LIST.filter((r) => r.path).map((r) => `${SITE}/sitemaps/restaurants-${r.path}.xml`);

/** Every list page with enough restaurants, then each restaurant worth listing. */
export async function regionPages(region: Region): Promise<{ path: string; place?: Place }[]> {
  const all = await loadPlaces(region);
  const lists = (scopes: Scope[]) => count(scopes.filter((s) => listed({ ...s, region })).map((s) => scopePath({ ...s, region }))).filter(([, n]) => n >= MIN_LIST).map(([path]) => ({ path }));
  return [
    { path: scopePath({ region }) },
    ...lists(all.flatMap((p) => [{ city: p.city }, ...(p.district ? [{ city: p.city, district: p.district }] : []), ...p.countries.flatMap((country) => [{ country }, { country, city: p.city }])])),
    ...lists(all.filter(hasBuffet).flatMap((p) => [{ buffet: true }, { buffet: true, city: p.city }])),
    ...(region.lunch ? lists(all.filter(hasLunch).flatMap((p) => [{ lunch: true }, { lunch: true, city: p.city }])) : []),
    ...all.filter(indexable).map((place) => ({ path: placePath(place), place })),
  ];
}

/** Lists, and restaurants whose own website was read, in every language written for them; the rest only in the country's own language. */
export async function regionSitemapXml(region: Region) {
  const esc = (s: string) => s.replace(/&/g, "&amp;");
  const urls = (await regionPages(region)).flatMap(({ path, place }) => {
    const alternates = Object.entries({ ...regionLanguages(region, path), "x-default": localizedUrl(FALLBACK_LOCALE, path) })
      .map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(u)}"/>`)
      .join("");
    const langs = !place ? region.langs : place.checked && place.story ? region.langs.filter((l) => place.story![l]) : region.langs.slice(0, 1);
    return langs.map((l) => `<url><loc>${esc(localizedUrl(l, path))}</loc>${alternates}<lastmod>${region.day}</lastmod><changefreq>${place ? "monthly" : "weekly"}</changefreq><priority>${!place ? 0.7 : place.checked ? 0.6 : 0.4}</priority></url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
