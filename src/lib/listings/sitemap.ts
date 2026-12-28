// The salon directory's addresses for search engines. Lists and price pages are in /sitemap.xml; the salons'
// own pages are in one file per country, /sitemaps/salons/<country>.xml: a file may hold 50,000 addresses.
import type { MetadataRoute } from "next";
import { claimedListings } from "@/lib/claims/public";
import { SEO_LOCALES, SITE, absoluteUrl, localizedUrl } from "@/lib/seo";
import { MARKETS, OWN_LANGUAGE, countryOf, profilePath, type Country, type Market } from "./index";
import { COUNTRY_NAME } from "./regions";

export type Entry = MetadataRoute.Sitemap[number];
export type Freq = Entry["changeFrequency"];

// The day the directory pages last changed for every salon at once (20.12.2026:
// photos on the cards, an introduction and FAQ on each salon's page). Move it
// when the pages change again, so Google sees they are newer than the data.
export const DIRECTORY_PAGES_AT = "2026-12-20";

/** The newest "checked on" date of a directory page's salons (code changes
 * like the map are not tracked here). */
export function latestCheck(dates: string[]) {
  const d = [...dates, DIRECTORY_PAGES_AT].sort().at(-1);
  return d ? new Date(`${d}T12:00:00Z`) : undefined;
}

export function baseEntry(path: string, priority: number, changeFrequency: Freq, lastModified?: Date, images?: (string | null)[]): Entry {
  // Next writes these into the XML verbatim, so a bare "&" between query
  // params would make the whole sitemap invalid XML.
  const url = (locale: string) => localizedUrl(locale, path).replace(/&/g, "&amp;");
  const imgs = (images ?? []).map(absoluteUrl).filter((u): u is string => !!u).slice(0, 20);
  return {
    url: url("vi"),
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
    alternates: { languages: Object.fromEntries(SEO_LOCALES.map((l) => [l, url(l)])) },
    ...(imgs.length ? { images: imgs } : {}),
  };
}

/** A directory page. A city's list is listed in the country's own language, English and Vietnamese. A single salon's page
 * only in the country's own language: thousands of short translations would crowd out the pages people search for
 * (the other languages still work and are linked as hreflang alternates). */
export function directoryEntries(m: Market, path: string, priority: number, freq: Freq, at?: Date, ownOnly = false): Entry[] {
  const e = baseEntry(path, priority, freq, at);
  const country = countryOf(m);
  const extra = OWN_LANGUAGE[country];
  const own = extra ?? (country === "FI" ? "fi" : country === "GB" || country === "AU" ? "en" : "vi");
  const alternates = extra
    ? { languages: { ...e.alternates?.languages, [extra]: localizedUrl(extra, path) } }
    : country === "GB"
      ? { languages: { ...e.alternates?.languages, "en-GB": localizedUrl("en", path) } }
      : country === "AU"
        ? { languages: { ...e.alternates?.languages, "en-AU": localizedUrl("en", path) } }
        : e.alternates;
  const locales = ownOnly ? [own] : [...new Set([own, "en", "vi"])];
  return locales.map((l) => ({ ...e, url: localizedUrl(l, path), alternates }));
}

const markets = () => Object.values(MARKETS);
const fileOf = (c: Country) => COUNTRY_NAME[c].en.toLowerCase().replace(/[^a-z]+/g, "-");
const countries = () => [...new Set(markets().filter((m) => m.listings.length > 0).map(countryOf))];

/** The files named in robots.txt. */
export const salonSitemaps = () => countries().map((c) => `${SITE}/sitemaps/salons/${fileOf(c)}.xml`);

/** One page per directory salon (/salonki/…, /tiem/…); without a country, all of them. */
export async function salonPageEntries(only?: Country): Promise<Entry[]> {
  // Directory salons whose owner linked a VaraaAi salon: /b/… is listed for them instead.
  const { linked } = await claimedListings();
  return markets()
    .filter((m) => !only || countryOf(m) === only)
    .flatMap((m) => m.listings.filter((l) => !linked.has(l.id)).flatMap((l) => directoryEntries(m, profilePath(m, l.id), 0.5, "monthly", latestCheck([l.checkedAt]), true)));
}

export async function salonSitemapXml(file: string) {
  const country = countries().find((c) => `${fileOf(c)}.xml` === file);
  if (!country) return null;
  const esc = (s: string) => s.replace(/&(?!amp;)/g, "&amp;");
  const urls = (await salonPageEntries(country)).map((e) => {
    const alternates = Object.entries(e.alternates?.languages ?? {})
      .map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(String(u))}"/>`)
      .join("");
    return `<url><loc>${esc(e.url)}</loc>${alternates}${e.lastModified ? `<lastmod>${new Date(e.lastModified).toISOString()}</lastmod>` : ""}<changefreq>${e.changeFrequency}</changefreq><priority>${e.priority}</priority></url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
