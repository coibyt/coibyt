// The restaurant guide's addresses for search engines. Finland's are in /sitemap.xml; every other
// country has a file of its own, /sitemaps/restaurants-<country>.xml, so that no file grows too big.
import { FALLBACK_LOCALE, SITE, localizedUrl } from "@/lib/seo";
import { MIN_LIST, indexable, pickPlaces, sumsOf } from "./data";
import { regionLanguages } from "./meta";
import { REGION_LIST, type Region } from "./regions";
import { listed, scopePath, type Scope } from "./titles";
import { placePath, type Place } from "./types";

export const regionSitemaps = () => REGION_LIST.filter((r) => r.path).map((r) => `${SITE}/sitemaps/restaurants-${r.path}.xml`);

/** Every list page with enough restaurants, then each restaurant worth listing. */
export async function regionPages(region: Region): Promise<{ path: string; place?: Place }[]> {
  const s = await sumsOf(region);
  const lists = (items: [Scope, number][]) => items.filter(([scope, n]) => n >= MIN_LIST && listed({ ...scope, region })).map(([scope]) => ({ path: scopePath({ ...scope, region }) }));
  const cities = Object.entries(s.cities);
  return [
    { path: scopePath({ region }) },
    ...lists([
      ...s.kitchens.map(([country, n]): [Scope, number] => [{ country }, n]),
      ...cities.flatMap(([city, c]): [Scope, number][] => [[{ city }, c.n], ...Object.entries(c.districts).map(([district, n]): [Scope, number] => [{ city, district }, n]), ...Object.entries(c.kitchens).map(([country, n]): [Scope, number] => [{ country, city }, n])]),
      [{ buffet: true }, s.buffet],
      ...cities.map(([city, c]): [Scope, number] => [{ buffet: true, city }, c.buffet]),
      ...(region.halal ? [[{ halal: true }, s.halal] as [Scope, number], ...cities.map(([city, c]): [Scope, number] => [{ halal: true, city }, c.halal])] : []),
      ...(region.lunch ? [[{ lunch: true }, s.lunch] as [Scope, number], ...cities.map(([city, c]): [Scope, number] => [{ lunch: true, city }, c.lunch])] : []),
    ]),
    ...(await pickPlaces(region, indexable)).map((place) => ({ path: placePath(place), place })),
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
