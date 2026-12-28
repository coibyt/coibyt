import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Link } from "@/i18n/navigation";
import { SearchBarHero } from "@/components/search-bar";
import { SearchResults } from "@/components/search-results";
import { searchBusinesses, citiesWithSalons, countriesWithSalons } from "@/lib/business-search";
import { visitorCountry } from "@/lib/visitor-country";
import { searchSeo } from "@/lib/search-seo";
import { categoryName } from "@/lib/category-names";
import { formatMoney } from "@/lib/money";
import { ogImage } from "@/lib/og-image";
import { directoryPins, directoryTwinSeo, langOf, matchArea, placeInQuery, varaaaiSlugsFor } from "@/lib/listings";
import { categoriesForTerm } from "@/lib/business-search";

type Params = Promise<{ locale: string }>;
type SearchQuery = Promise<{ q?: string; city?: string; category?: string; country?: string }>;

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";

function localePrefix(locale: string) {
  return locale === "vi" ? "" : `/${locale}`;
}

function searchHref(params: { category?: string | null; city?: string | null; country?: string | null }) {
  const qs = new URLSearchParams();
  if (params.category) qs.set("category", params.category);
  if (params.city) qs.set("city", params.city);
  if (params.country) qs.set("country", params.country);
  const s = qs.toString();
  return `/search${s ? `?${s}` : ""}`;
}

/** Where a visitor most likely is when their country can't be told. */
const LANGUAGE_COUNTRY: Record<string, string> = { vi: "VN", fi: "FI", de: "DE", pl: "PL", cs: "CZ", th: "TH", ja: "JP" };

/** Which country's salons to show: one the visitor picked (?country=), else
 * the country they're in. Null — show every country — when that country has
 * no salons at all (or can't be told), since an empty page helps nobody. */
async function resolveCountry(locale: string, sp: Awaited<SearchQuery>) {
  const [available, detected] = await Promise.all([countriesWithSalons(), visitorCountry()]);
  const picked = sp.country?.trim().toUpperCase() || null;
  const chosen = picked && available.includes(picked) ? picked : null;
  const country = chosen ?? (detected && available.includes(detected) ? detected : null);
  // The directory also covers countries without VaraaAi salons (Germany, Poland…).
  return { country, chosen, available, directoryCountry: picked ?? detected ?? LANGUAGE_COUNTRY[locale] ?? null };
}

async function loadPage(locale: string, sp: Awaited<SearchQuery>) {
  const q = sp.q?.trim() || null;
  const city = sp.city?.trim() || null;
  const categorySlug = sp.category?.trim() || null;
  const { country, chosen, available, directoryCountry } = await resolveCountry(locale, sp);
  // An area ("Kamppi", "Quận 1") rather than a city: salons' addresses don't
  // name it, so take that area's VaraaAi salons by slug instead.
  const area = city ? matchArea(city, directoryCountry) : null;
  const [category, found] = await Promise.all([
    categorySlug ? prisma.category.findUnique({ where: { slug: categorySlug } }) : null,
    searchBusinesses({ q: q ?? undefined, city: area ? undefined : (city ?? undefined), category: categorySlug ?? undefined, country: area ? null : country }),
  ]);
  const results = area ? found.filter((r) => varaaaiSlugsFor(area.market, area.area).includes(r.slug)) : found;
  const priced = results.filter((r) => r.minPriceCents !== null);
  const cheapest = priced.sort((a, b) => a.minPriceCents! - b.minPriceCents!)[0];
  const seo = searchSeo({
    locale,
    categoryName: category ? categoryName(locale, category) : null,
    categorySlug: category?.slug ?? null,
    city,
    q,
    resultCount: results.length,
    fromPrice: cheapest ? formatMoney(cheapest.minPriceCents!, cheapest.currency, locale) : null,
  });
  return { q, city, category, results, seo, country, chosen, available, directoryCountry };
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchQuery;
}): Promise<Metadata> {
  const { locale } = await params;
  const sp = await searchParams;
  const { q, seo, category, city, country, results } = await loadPage(locale, sp);
  const path = searchHref({ category: category?.slug, city });
  const url = `${SITE}${localePrefix(locale)}${path}`;
  // The directory has a page about the same service and city: that one is for Google.
  const twin = q ? null : directoryTwinSeo(category?.slug, city, locale, sp.country?.trim().toUpperCase());
  // A service in a city with hardly any salons to show is not worth a search result.
  const thin =
    !!category && !!city && results.length < 3 && !directoryPins({ country, city, category: category.slug, lang: langOf(locale) })?.others.length;
  return {
    title: seo.title,
    description: seo.description,
    alternates: twin?.alternates ?? {
      canonical: url,
      languages: {
        vi: `${SITE}${path}`,
        en: `${SITE}/en${path}`,
        fi: `${SITE}/fi${path}`,
      },
    },
    robots: seo.indexable && !thin ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: seo.title, description: seo.description, url, siteName: "VaraaAi", type: "website", images: [ogImage(locale)] },
  };
}

export default async function SearchPage({ params, searchParams }: { params: Params; searchParams: SearchQuery }) {
  const { locale } = await params;
  const sp = await searchParams;
  const { q, city, category, results, seo, country, chosen, available, directoryCountry } = await loadPage(locale, sp);
  const [allCategories, cities] = await Promise.all([
    prisma.category.findMany({ orderBy: { createdAt: "asc" } }),
    citiesWithSalons(category?.slug, country),
  ]);
  const regionNames = new Intl.DisplayNames([locale === "vi" || locale === "fi" || locale === "de" || locale === "pl" || locale === "cs" ? locale : "en"], { type: "region" });
  const countries = available.map((code) => ({ code, name: regionNames.of(code) ?? code }));
  const vi = locale === "vi";
  const prefix = localePrefix(locale);
  // Salons of the directory (not on VaraaAi) of the same city and service,
  // on the map and under the list. A one-word query like "nail" counts as
  // its category; other free-text searches show VaraaAi salons only.
  // A place typed in the same box ("nagelstudio berlin") picks the area, as the city box would.
  const named = q && !city ? placeInQuery(q, directoryCountry) : null;
  const words = named ? named.rest : (q ?? "");
  const phrase = categoriesForTerm(words);
  const qCats = phrase.length === 1 ? phrase : [...new Set(words.split(/\s+/).flatMap((w) => categoriesForTerm(w)))];
  const pinCategory = category?.slug ?? (qCats.length === 1 ? qCats[0] : null);
  const directory = !words || pinCategory ? directoryPins({ country: directoryCountry, city: city ?? named?.place ?? null, category: pinCategory, lang: langOf(locale) }) : null;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: seo.h1,
      itemListElement: results.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE}${prefix}/b/${b.slug}`,
        name: b.name,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: seo.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="bg-mist-50">
      <script
        type="application/ld+json"
        // Escape "<" so salon names can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="relative overflow-hidden bg-primary-800">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-coral-400/25 blur-3xl" />
        <div className="container relative pb-10 pt-10 sm:pb-14 sm:pt-14">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-primary-100">
            <Link href="/" className="hover:text-white">VaraaAi</Link>
            <span aria-hidden>/</span>
            <Link href="/search" className="hover:text-white">{vi ? "Tìm kiếm" : locale === "fi" ? "Haku" : locale === "de" ? "Suche" : locale === "pl" ? "Szukaj" : locale === "cs" ? "Hledat" : "Search"}</Link>
            {category && (
              <>
                <span aria-hidden>/</span>
                <Link href={searchHref({ category: category.slug })} className="hover:text-white">
                  {categoryName(locale, category)}
                </Link>
              </>
            )}
            {city && (
              <>
                <span aria-hidden>/</span>
                <span className="text-white">{city}</span>
              </>
            )}
          </nav>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{seo.h1}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">{seo.intro}</p>
          <div className="mt-6 max-w-2xl">
            <SearchBarHero initialQ={q ?? ""} initialCity={city ?? ""} />
          </div>
        </div>
      </section>

      <div className="container py-6">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          <Link
            href={searchHref({ city, country: chosen })}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              !category ? "bg-primary-600 text-white shadow" : "border border-ink-100 bg-white text-ink-700 hover:border-primary-200"
            }`}
          >
            {vi ? "Tất cả" : locale === "fi" ? "Kaikki" : locale === "de" ? "Alle" : locale === "pl" ? "Wszystkie" : locale === "cs" ? "Vše" : "All"}
          </Link>
          {allCategories.map((c) => (
            <Link
              key={c.id}
              href={searchHref({ category: c.slug, city, country: chosen })}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                category?.slug === c.slug
                  ? "bg-primary-600 text-white shadow"
                  : "border border-ink-100 bg-white text-ink-700 hover:border-primary-200"
              }`}
            >
              {categoryName(locale, c)}
            </Link>
          ))}
        </div>

      </div>

      {/* Wider than the text container, so the desktop list + map get room. */}
      <div className="mx-auto mt-2 w-full max-w-[1600px] px-4 lg:px-6">
        <SearchResults
          businesses={results}
          locale={locale}
          country={country}
          countryChosen={!!chosen}
          pins={directory?.pins ?? []}
          others={directory?.others ?? []}
          directoryHref={directory?.directoryHref ?? null}
          countries={countries}
        />
      </div>

      <div className="container pb-10">

        <section className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="rounded-[28px] border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-ink-900">
              {vi ? "Câu hỏi thường gặp" : locale === "fi" ? "Usein kysyttyä" : locale === "de" ? "Häufige Fragen" : locale === "pl" ? "Częste pytania" : locale === "cs" ? "Časté dotazy" : "Frequently asked questions"}
            </h2>
            <div className="mt-4 divide-y divide-ink-100">
              {seo.faq.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900">
                    {f.q}
                    <span className="text-xl leading-none text-primary-500 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {cities.length > 0 && (
              <div className="rounded-[28px] border border-ink-100 bg-white p-6">
                <h2 className="font-bold text-ink-900">
                  {category
                    ? vi
                      ? `${categoryName(locale, category)} theo thành phố`
                      : locale === "fi"
                        ? `${categoryName(locale, category)} kaupungeittain`
                        : locale === "de"
                          ? `${categoryName(locale, category)} nach Stadt`
                          : locale === "pl"
                            ? `${categoryName(locale, category)} według miasta`
                            : locale === "cs"
                              ? `${categoryName(locale, category)} podle města`
                              : `${categoryName(locale, category)} by city`
                    : vi
                      ? "Salon theo thành phố"
                      : locale === "fi"
                        ? "Salongit kaupungeittain"
                        : locale === "de"
                          ? "Salons nach Stadt"
                          : locale === "pl"
                            ? "Salony według miasta"
                            : locale === "cs"
                              ? "Salony podle města"
                              : "Salons by city"}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cities.map((c) => (
                    <Link
                      key={c}
                      href={directoryTwinSeo(category?.slug, c, locale)?.path ?? searchHref({ category: category?.slug, city: c, country: chosen })}
                      className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                        c === city ? "bg-primary-50 font-semibold text-primary-700" : "bg-mist-100 text-ink-700 hover:bg-primary-50"
                      }`}
                    >
                      {c}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div className="rounded-[28px] border border-ink-100 bg-white p-6">
              <h2 className="font-bold text-ink-900">
                {vi ? "Tìm kiếm phổ biến" : locale === "fi" ? "Suosittuja hakuja" : locale === "de" ? "Beliebte Suchen" : locale === "pl" ? "Popularne wyszukiwania" : locale === "cs" ? "Oblíbená hledání" : "Popular searches"}
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {allCategories
                  .filter((c) => c.slug !== category?.slug)
                  .slice(0, 6)
                  .map((c) => (
                    <li key={c.id}>
                      <Link href={directoryTwinSeo(c.slug, city, locale)?.path ?? searchHref({ category: c.slug, city, country: chosen })} className="text-primary-700 hover:underline">
                        {categoryName(locale, c)}
                        {city ? (vi ? ` tại ${city}` : locale === "fi" ? ` – ${city}` : ` in ${city}`) : ""}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
