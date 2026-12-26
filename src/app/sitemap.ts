import { claimedListings } from "@/lib/claims/public";
import { liveWhere } from "@/lib/market/server";
import { FORMS_PAGES } from "@/lib/toolkit/forms";
import { TOOLKIT_PAGES, toolkitLang } from "@/lib/toolkit/paths";
import { pricePages, pricePath } from "@/lib/listings/prices";
import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SEO_LOCALES, SITE, absoluteUrl, localizedUrl } from "@/lib/seo";
import { CHECKED_AT, COMPARE_PATH } from "@/lib/compare-strings";
import { coursePageSlugs, liveLessons } from "@/lib/academy";
import { courseImage } from "@/lib/academy/course-media";
import { MIN_LIST, count, indexable, loadPlaces } from "@/lib/restaurants/data";
import { BASE as FOOD_PATH, BUFFET, hasBuffet, placePath } from "@/lib/restaurants/types";
import { MIN_CITY, loadStores, storeIndexable } from "@/lib/groceries/data";
import { FLEA_MIN_CITY, fleaIndexable, loadFleas } from "@/lib/flea/data";
import { FLEA_BASE, FLEA_DAY, fleaPath } from "@/lib/flea/types";
import { SHOP_BASE, SHOP_DAY, storePath } from "@/lib/groceries/types";
import { videoSitemap } from "@/lib/video/feeds";
import { wikiAreaSitemap, wikiSitemap } from "@/lib/wiki/sitemap";
import { listLibraryWebsites } from "@/lib/website-library";
import { INDUSTRIES } from "@/lib/template-seo";
import { MARKETS, OWN_LANGUAGE, countryOf, directoryTwin, listingsFor, pagePath, places, profilePath, serviceSlugs, varaaaiSlugsFor, type Market } from "@/lib/listings";

// Built from the database on every request, so a new salon, product or
// fanpage post is in the sitemap the moment it goes live — no rebuild.
export const dynamic = "force-dynamic";

type Entry = MetadataRoute.Sitemap[number];
type Freq = Entry["changeFrequency"];

/** The newest "checked on" date of a directory page's salons (code changes
 * like the map are not tracked here). */
// The day the directory pages last changed for every salon at once (20.12.2026:
// photos on the cards, an introduction and FAQ on each salon's page). Move it
// when the pages change again, so Google sees they are newer than the data.
const DIRECTORY_PAGES_AT = "2026-12-20";

function latestCheck(dates: string[]) {
  const d = [...dates, DIRECTORY_PAGES_AT].sort().at(-1);
  return d ? new Date(`${d}T12:00:00Z`) : undefined;
}

function latest(...dates: (Date | null | undefined)[]) {
  const t = Math.max(0, ...dates.map((d) => d?.getTime() ?? 0));
  return t ? new Date(t) : undefined;
}

/** A page that exists in every SEO language: one entry per language (Google wants each
 * language version listed as a URL of its own), each with all the hreflang alternates. */
function entry(path: string, priority: number, changeFrequency: Freq, lastModified?: Date, images?: (string | null)[]): Entry[] {
  const e = baseEntry(path, priority, changeFrequency, lastModified, images);
  return SEO_LOCALES.map((l) => ({ ...e, url: localizedUrl(l, path).replace(/&/g, "&amp;") }));
}

function baseEntry(path: string, priority: number, changeFrequency: Freq, lastModified?: Date, images?: (string | null)[]): Entry {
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
function directoryEntries(m: Market, path: string, priority: number, freq: Freq, at?: Date, ownOnly = false): Entry[] {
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

/** Template detail pages, each in the language its demo is written in, and
 * the industry pages in every language. */
async function templateEntries(): Promise<Entry[]> {
  const all = await listLibraryWebsites().catch(() => []);
  const out: Entry[] = [];
  for (const cat of new Set(all.map((t) => t.category))) {
    const slug = INDUSTRIES[cat]?.slug;
    if (slug) out.push(...entry(`/website/mau/${slug}`, 0.7, "weekly", undefined, all.filter((t) => t.category === cat).map((t) => t.preview)));
  }
  for (const t of all) {
    const path = `/website/mau/${t.slug}`;
    const vi = t.currency === "VND";
    const langs = vi ? { vi: localizedUrl("vi", path) } : { en: localizedUrl("en", path), fi: localizedUrl("fi", path) };
    for (const url of Object.values(langs)) {
      out.push({
        url,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: { languages: langs },
        ...(t.preview ? { images: [absoluteUrl(t.preview)!] } : {}),
      });
    }
  }
  return out;
}

/** The Asian restaurant guide in Finland (other countries: lib/restaurants/sitemap.ts): the front page, every country and city, country-in-city pages with
 * enough restaurants, and each restaurant. A restaurant whose own website was read is listed in
 * every language, one known only from OpenStreetMap in Finnish only. */
async function restaurantEntries(): Promise<Entry[]> {
  const all = await loadPlaces();
  const at = new Date("2026-12-24T12:00:00Z");
  return [
    ...entry(FOOD_PATH, 0.8, "weekly", at),
    ...count(all.flatMap((p) => [...p.countries, p.city])).flatMap(([slug, n]) => (n >= MIN_LIST ? entry(`${FOOD_PATH}/${slug}`, 0.7, "weekly", at) : [])),
    ...count(all.flatMap((p) => p.countries.map((c) => `${c}/${p.city}`))).flatMap(([slug, n]) => (n >= MIN_LIST ? entry(`${FOOD_PATH}/${slug}`, 0.6, "weekly", at) : [])),
    ...entry(BUFFET, 0.8, "weekly", at),
    ...count(all.filter(hasBuffet).map((p) => p.city)).flatMap(([city, n]) => (n >= MIN_LIST ? entry(`${BUFFET}/${city}`, 0.7, "weekly", at) : [])),
    ...all.filter(indexable).flatMap((p) => entry(placePath(p), p.checked ? 0.6 : 0.4, "monthly", at).slice(p.checked ? 0 : -1)),
  ];
}

/** The Asian grocery guide: the front page, towns with enough stores, and each store that says
 * more than a name and an address (one not confirmed with the store in Finnish only). */
async function groceryEntries(): Promise<Entry[]> {
  const all = await loadStores();
  const at = new Date(`${SHOP_DAY}T12:00:00Z`);
  return [
    ...entry(SHOP_BASE, 0.8, "weekly", at),
    ...count(all.map((p) => p.city)).flatMap(([city, n]) => (n >= MIN_CITY ? entry(`${SHOP_BASE}/${city}`, 0.7, "weekly", at) : [])),
    ...all.filter(storeIndexable).flatMap((p) => entry(storePath(p), p.checked ? 0.6 : 0.4, "monthly", at).slice(p.checked ? 0 : -1)),
  ];
}

/** The second-hand guide, by the same rules as the grocery stores. */
async function fleaEntries(): Promise<Entry[]> {
  const all = await loadFleas();
  const at = new Date(`${FLEA_DAY}T12:00:00Z`);
  return [
    ...entry(FLEA_BASE, 0.8, "weekly", at),
    ...count(all.map((p) => p.city)).flatMap(([city, n]) => (n >= FLEA_MIN_CITY ? entry(`${FLEA_BASE}/${city}`, 0.7, "weekly", at) : [])),
    ...all.filter(fleaIndexable).flatMap((p) => entry(fleaPath(p), p.checked ? 0.6 : 0.4, "monthly", at).slice(p.checked ? 0 : -1)),
  ];
}

/** The made-up salons of the first seed: they stay online as examples, but are not for search engines. */
const SAMPLE_SALONS = ["luna-hair-hanoi", "zen-spa-saigon", "bloom-nails-danang"];
/** A search page with fewer salons than this is too thin to list. */
const MIN_SALONS = 3;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [categories, businesses] = await Promise.all([
    prisma.category.findMany({ select: { slug: true } }),
    prisma.business.findMany({
      where: { status: "APPROVED", isDemo: false, slug: { notIn: SAMPLE_SALONS } },
      select: {
        id: true,
        slug: true,
        city: true,
        logoUrl: true,
        coverUrl: true,
        updatedAt: true,
        categories: { select: { category: { select: { slug: true } } } },
        landingPage: { select: { published: true, updatedAt: true } },
        products: {
          where: { active: true, hidden: false },
          select: { id: true, updatedAt: true, images: { select: { id: true }, orderBy: { sortOrder: "asc" }, take: 4 } },
        },
        posts: {
          where: { publishAt: { lte: now } },
          select: { id: true, slug: true, publishAt: true, updatedAt: true, images: { select: { id: true }, take: 3 } },
          orderBy: { publishAt: "desc" },
          take: 50,
        },
        articles: {
          where: { status: "PUBLISHED", publishAt: { lte: now } },
          select: { slug: true, publishAt: true, updatedAt: true, coverImageId: true },
          orderBy: { publishAt: "desc" },
          take: 500,
        },
        articleCategories: { where: { articles: { some: { status: "PUBLISHED", publishAt: { lte: now } } } }, select: { slug: true } },
        services: { where: { active: true }, select: { updatedAt: true }, orderBy: { updatedAt: "desc" }, take: 1 },
        reviews: { where: { status: "APPROVED" }, select: { createdAt: true }, orderBy: { createdAt: "desc" }, take: 1 },
      },
    }),
  ]);

  const qs = (category?: string, city?: string) => {
    const p = new URLSearchParams();
    if (category) p.set("category", category);
    if (city) p.set("city", city);
    return `/search?${p.toString()}`;
  };

  // Only category × city pairs that actually have salons — empty landing
  // pages would just be thin content.
  const pairs = new Map<string, Date | undefined>();
  const pairSalons = new Map<string, number>();
  const cities = new Map<string, Date | undefined>();
  const citySalons = new Map<string, number>();
  const byCategory = new Map<string, Date | undefined>();
  const categorySalons = new Map<string, number>();
  const salonEntries: Entry[] = [];
  // Directory salons whose owner linked a VaraaAi salon: /b/… is listed for them instead.
  const { linked } = await claimedListings();
  let newest: Date | undefined;

  for (const b of businesses) {
    const productsAt = latest(...b.products.map((p) => p.updatedAt));
    const postsAt = latest(...b.posts.map((p) => latest(p.publishAt, p.updatedAt)));
    const salonAt = latest(b.updatedAt, b.services[0]?.updatedAt, b.reviews[0]?.createdAt, postsAt, productsAt);
    newest = latest(newest, salonAt);

    salonEntries.push(...entry(`/b/${b.slug}`, 0.9, "daily", salonAt, [b.coverUrl, b.logoUrl]));

    if (b.products.length > 0) {
      salonEntries.push(
        ...entry(`/b/${b.slug}/products`, 0.7, "weekly", productsAt, b.products.flatMap((p) => p.images.slice(0, 1).map((i) => `/api/product-image/${i.id}`)))
      );
      for (const p of b.products) {
        salonEntries.push(...entry(`/b/${b.slug}/products/${p.id}`, 0.6, "weekly", p.updatedAt, p.images.map((i) => `/api/product-image/${i.id}`)));
      }
    }
    if (b.posts.length > 0) {
      salonEntries.push(
        ...entry(`/b/${b.slug}/fanpage`, 0.7, "daily", postsAt, b.posts.flatMap((p) => p.images.map((i) => `/api/posts/images/${i.id}`)))
      );
    }

    // The salon's own website (/site/…) takes its language from ?locale=,
    // so it's listed once, in the salon's default language.
    if (b.landingPage?.published) {
      const siteAt = latest(b.landingPage.updatedAt, b.updatedAt, b.services[0]?.updatedAt);
      for (const [path, priority] of [["", 0.8], ["/services", 0.7], ["/booking", 0.6], ["/about", 0.5], ["/contact", 0.5]] as const) {
        salonEntries.push({
          url: `${SITE}/site/${b.slug}${path}`,
          ...(siteAt ? { lastModified: siteAt } : {}),
          changeFrequency: "weekly",
          priority,
          ...(path === "" && b.coverUrl ? { images: [absoluteUrl(b.coverUrl)!] } : {}),
        });
      }
      // News (blog): the list, each category with articles, and each article.
      if (b.articles.length > 0) {
        const newsAt = latest(...b.articles.map((a) => latest(a.publishAt, a.updatedAt)));
        salonEntries.push({ url: `${SITE}/site/${b.slug}/news`, ...(newsAt ? { lastModified: newsAt } : {}), changeFrequency: "daily", priority: 0.6 });
        for (const c of b.articleCategories) {
          salonEntries.push({ url: `${SITE}/site/${b.slug}/news/c/${encodeURIComponent(c.slug)}`, ...(newsAt ? { lastModified: newsAt } : {}), changeFrequency: "weekly", priority: 0.5 });
        }
        for (const a of b.articles) {
          salonEntries.push({
            url: `${SITE}/site/${b.slug}/news/${encodeURIComponent(a.slug)}`,
            lastModified: latest(a.publishAt, a.updatedAt) ?? a.updatedAt,
            changeFrequency: "monthly",
            priority: 0.6,
            ...(a.coverImageId ? { images: [absoluteUrl(`/api/articles/images/${a.coverImageId}`)!] } : {}),
          });
        }
      }
    }

    if (b.city?.trim()) {
      cities.set(b.city, latest(cities.get(b.city), salonAt));
      citySalons.set(b.city, (citySalons.get(b.city) ?? 0) + 1);
      for (const c of b.categories) {
        const key = `${c.category.slug}|${b.city}`;
        pairs.set(key, latest(pairs.get(key), salonAt));
        pairSalons.set(key, (pairSalons.get(key) ?? 0) + 1);
      }
    }
    for (const c of b.categories) {
      byCategory.set(c.category.slug, latest(byCategory.get(c.category.slug), salonAt));
      categorySalons.set(c.category.slug, (categorySalons.get(c.category.slug) ?? 0) + 1);
    }
  }

  return [
    ...entry("", 1, "daily", newest),
    ...entry("/business", 0.8, "weekly"),
    ...entry(COMPARE_PATH, 0.8, "monthly", new Date(CHECKED_AT)),
    ...entry("/website", 0.8, "weekly"),
    ...(await templateEntries()),
    ...entry("/app", 0.6, "monthly"),
    ...entry("/loyalty-lite", 0.7, "monthly"),
    ...entry("/salon-check", 0.6, "monthly"),
    ...entry("/salon-quiz", 0.7, "monthly"),
    ...[...TOOLKIT_PAGES, ...FORMS_PAGES].flatMap((p) => entry(p, 0.7, "monthly")),
    ...entry("/market", 0.7, "daily"),
    // Each ad once, in the language it was written in.
    ...(await prisma.marketAd.findMany({ where: liveWhere(), select: { id: true, lang: true, updatedAt: true }, take: 5000 })).map((a) => ({ url: localizedUrl(toolkitLang(a.lang), `/market/${a.id}`), lastModified: a.updatedAt, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...entry("/market/new", 0.4, "monthly"),
    ...entry("/tools/price-list", 0.7, "monthly"),
    ...entry("/tools/qr-poster", 0.7, "monthly"),
    ...entry("/help/getting-started", 0.5, "monthly"),
    ...entry("/academy", 0.8, "weekly"),
    ...entry("/academy/khoa-hoc", 0.7, "weekly"),
    ...coursePageSlugs().flatMap((slug) => entry(`/academy/khoa-hoc/${slug}`, 0.8, "weekly", undefined, [courseImage(slug)])),
    ...liveLessons().flatMap((l) => entry(`/academy/${l.slug}`, 0.6, "monthly", new Date(l.video!.published), [l.video!.poster])),
    // The Wiki: one written article per Academy lesson, only in the languages it is written in.
    ...wikiSitemap().map((e) => ({ ...e, url: e.url.replace(/&/g, "&amp;") })),
    ...(await wikiAreaSitemap()),
    ...videoSitemap(),
    ...entry("/support", 0.4, "monthly"),
    ...entry("/directory", 0.3, "daily", newest),
    // Salon directories (/salongit/…, /salon/…): only pages with enough salons to be indexed.
    ...Object.values(MARKETS).flatMap((m) =>
      serviceSlugs(m)
        .flatMap((s) => places(m).map((pl) => ({ s, pl })))
        .filter(({ s, pl }) => listingsFor(m, s, pl).length + varaaaiSlugsFor(m, pl).length >= 3)
        .flatMap(({ s, pl }) =>
          directoryEntries(m, pagePath(m, s, pl), pl === m.city ? 0.8 : 0.7, "weekly", latestCheck(listingsFor(m, s, pl).map((l) => l.checkedAt))),
        ),
    ),
    // What a service costs in a city (/prices/…): only cities where enough salons publish prices.
    ...pricePages().flatMap(({ m, service, prices }) => directoryEntries(m, pricePath(m, service), 0.7, "monthly", new Date(`${prices.checkedTo}T12:00:00Z`))),
    // One page per directory salon (/salonki/…, /tiem/…).
    ...Object.values(MARKETS).flatMap((m) => m.listings.filter((l) => !linked.has(l.id)).flatMap((l) => directoryEntries(m, profilePath(m, l.id), 0.5, "monthly", latestCheck([l.checkedAt]), true))),
    ...(await restaurantEntries()),
    ...(await groceryEntries()),
    ...(await fleaEntries()),
    ...entry("/privacy", 0.2, "yearly"),
    ...entry("/terms", 0.2, "yearly"),
    ...categories.filter((c) => (categorySalons.get(c.slug) ?? 0) >= MIN_SALONS).flatMap((c) => entry(qs(c.slug), 0.8, "daily", byCategory.get(c.slug))),
    ...[...cities].filter(([city]) => (citySalons.get(city) ?? 0) >= MIN_SALONS).flatMap(([city, at]) => entry(qs(undefined, city), 0.7, "daily", at)),
    ...[...pairs].flatMap(([p, at]) => {
      const [slug, city] = p.split("|");
      // The directory page about the same service and city is listed instead (see directoryTwin).
      if (directoryTwin(slug, city) || (pairSalons.get(p) ?? 0) < MIN_SALONS) return [];
      return entry(qs(slug, city), 0.7, "daily", at);
    }),
    ...salonEntries,
  ];
}
