import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Link } from "@/i18n/navigation";
import { alternatesFor, faqJsonLd, jsonLd, localizedUrl, metaDescription, SEO_LOCALES } from "@/lib/seo";
import { ogImage } from "@/lib/og-image";
import { TrackLink } from "@/components/listings/track-link";
import {
  AREAS,
  LISTING_STRINGS,
  PLACE_NAME,
  PLATFORM_NAME,
  SERVICES,
  SERVICE_EXCLUDE,
  SERVICE_MATCH,
  VARAAAI_SALONS,
  areasOf,
  fmtDate,
  fmtEur,
  isPlace,
  isService,
  langOf,
  listingFaq,
  listingsFor,
  pageHeading,
  serviceName,
  servicePhrase,
  type Lang,
  type Listing,
  type PlaceSlug,
  type ServiceSlug,
} from "@/lib/listings";

type Params = Promise<{ locale: string; service: string; place: string }>;

// Salons and their prices come from the database (VaraaAi salons) and a file
// (the others); refresh the page at most every 10 minutes.
export const revalidate = 600;

function parse(p: Awaited<Params>) {
  if (!(SEO_LOCALES as readonly string[]).includes(p.locale)) return null;
  if (!isService(p.service) || !isPlace(p.place)) return null;
  return { lang: langOf(p.locale), service: p.service, place: p.place };
}

const pathOf = (service: ServiceSlug, place: PlaceSlug) => `/salongit/${service}/${place}`;

async function varaaaiSalons(service: ServiceSlug, place: PlaceSlug) {
  const slugs = areasOf(place).flatMap((a) => VARAAAI_SALONS[a]);
  const rows = await prisma.business.findMany({
    // Not filtered by category: a salon's categories are often incomplete
    // (a branch tagged only "spa"), so its actual services decide below.
    where: { slug: { in: slugs }, status: "APPROVED" },
    select: {
      slug: true,
      name: true,
      addressLine: true,
      city: true,
      coverUrl: true,
      reviews: { where: { status: "APPROVED" }, select: { rating: true } },
      services: { where: { active: true }, select: { name: true, priceCents: true, currency: true }, orderBy: { sortOrder: "asc" } },
    },
  });
  return slugs
    .map((slug) => rows.find((r) => r.slug === slug))
    .filter((r): r is NonNullable<typeof r> => !!r)
    .map((r) => {
      const matching = r.services.filter((s) => s.currency === "EUR" && SERVICE_MATCH[service].test(s.name) && !SERVICE_EXCLUDE[service].test(s.name));
      return {
        slug: r.slug,
        name: r.name,
        address: [r.addressLine, r.city].filter(Boolean).join(", "),
        coverUrl: r.coverUrl,
        area: (AREAS.find((a) => VARAAAI_SALONS[a].includes(r.slug)) ?? "kamppi") as (typeof AREAS)[number],
        avg: r.reviews.length ? r.reviews.reduce((s, x) => s + x.rating, 0) / r.reviews.length : null,
        reviewCount: r.reviews.length,
        prices: matching.slice(0, 4).map((s) => ({ label: s.name, eur: s.priceCents / 100 })),
        allEur: matching.map((s) => s.priceCents / 100),
      };
    })
    .filter((o) => o.allEur.length > 0);
}

async function load(p: Awaited<Params>) {
  const ok = parse(p);
  if (!ok) return null;
  const { lang, service, place } = ok;
  const [own, others] = await Promise.all([varaaaiSalons(service, place), Promise.resolve(listingsFor(service, place))]);
  const eur = [
    ...own.flatMap((o) => o.allEur),
    ...others.flatMap((l) => l.prices.filter((x) => x.service === service).map((x) => x.eur)),
  ].filter((n) => n > 0);
  const range = eur.length >= 3 ? { lo: fmtEur(Math.min(...eur), lang), hi: fmtEur(Math.max(...eur), lang) } : null;
  return { lang, service, place, own, others, range, total: own.length + others.length };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = await params;
  const d = await load(p);
  if (!d) return {};
  const t = LISTING_STRINGS[d.lang];
  const h1 = pageHeading(d.service, d.place, d.lang);
  const title = d.lang === "fi" ? `${h1} – vertaa hintoja ja varaa aika | VaraaAi` : d.lang === "en" ? `${h1} – compare prices & book | VaraaAi` : `${h1} – so sánh giá & đặt lịch | VaraaAi`;
  const description = metaDescription(
    `${t.intro(servicePhrase(d.service, d.lang), PLACE_NAME[d.place], d.total)}${d.range ? ` ${t.priceRange(d.range.lo, d.range.hi)}.` : ""}`,
  );
  const url = localizedUrl(p.locale, pathOf(d.service, d.place));
  return {
    title: { absolute: title },
    description,
    alternates: alternatesFor(pathOf(d.service, d.place), p.locale),
    // A page with hardly any salons is thin — keep it out of Google until it fills up.
    robots: d.total >= 3 ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title, description, url, siteName: "VaraaAi", type: "website", images: [ogImage(p.locale)] },
  };
}

function Stars({ avg, count, lang }: { avg: number | null; count: number; lang: Lang }) {
  if (avg === null || count === 0) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#fbf5e8] px-2.5 py-0.5 text-xs font-semibold text-[#8a6a2a]">
      {LISTING_STRINGS[lang].rating(avg.toFixed(1).replace(".", lang === "en" ? "." : ","), count)}
    </span>
  );
}

function OtherSalonCard({ l, service, lang }: { l: Listing; service: ServiceSlug; lang: Lang }) {
  const t = LISTING_STRINGS[lang];
  const prices = l.prices.filter((x) => x.service === service);
  const platform = l.bookingPlatform ? PLATFORM_NAME[l.bookingPlatform] : null;
  return (
    <li className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-ink-900">{l.name}</h3>
          <p className="mt-0.5 text-sm text-ink-500">{l.address}</p>
        </div>
        {platform && <span className="rounded-full bg-mist-100 px-2.5 py-0.5 text-xs font-medium text-ink-600">{t.bookVia(platform)}</span>}
      </div>
      {prices.length > 0 ? (
        <ul className="mt-3 divide-y divide-ink-50 text-sm">
          {prices.map((x) => (
            <li key={x.label} className="flex items-center justify-between gap-3 py-1.5">
              <span className="text-ink-700">{x.label}</span>
              <span className="shrink-0 font-semibold text-ink-900">
                {x.from ? (lang === "fi" ? "alk. " : lang === "en" ? "from " : "từ ") : ""}
                {fmtEur(x.eur, lang)}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-ink-500">{t.noPrices}</p>
      )}
      {prices.length > 0 && <p className="mt-2 text-[11px] leading-snug text-ink-400">{t.priceSource(fmtDate(l.checkedAt, lang))}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {l.bookingUrl && (
          <TrackLink
            href={l.bookingUrl}
            event={`out:${l.id}`}
            external
            className="rounded-full border border-primary-200 bg-white px-4 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
          >
            {t.bookThere} ↗
          </TrackLink>
        )}
        {l.website && l.website !== l.bookingUrl && (
          <TrackLink href={l.website} event={`out:${l.id}`} external className="rounded-full px-3 py-2 text-sm font-medium text-ink-600 hover:text-primary-700">
            {t.website} ↗
          </TrackLink>
        )}
        {l.phone && (
          <a href={`tel:${l.phone.replace(/\s+/g, "")}`} className="rounded-full px-3 py-2 text-sm font-medium text-ink-600 hover:text-primary-700">
            {t.call} {l.phone}
          </a>
        )}
      </div>
      <p className="mt-3 border-t border-ink-50 pt-3 text-xs text-ink-500">
        {t.claim}{" "}
        <TrackLink href={`/${lang === "vi" ? "" : `${lang}/`}business?claim=${l.id}`} event={`claim:${l.id}`} className="font-semibold text-primary-700 underline-offset-2 hover:underline">
          {t.claimCta} →
        </TrackLink>
      </p>
    </li>
  );
}

export default async function ListingPage({ params }: { params: Params }) {
  const p = await params;
  const d = await load(p);
  if (!d) notFound();
  const { lang, service, place, own, others, range, total } = d;
  const t = LISTING_STRINGS[lang];
  const h1 = pageHeading(service, place, lang);
  const prefix = lang === "vi" ? "" : `/${lang}`;
  const faq = listingFaq(service, place, lang, range);
  const otherAreas = place === "helsinki" ? AREAS : (["helsinki", ...AREAS.filter((a) => a !== place)] as PlaceSlug[]);
  const groups = place === "helsinki" ? AREAS.map((a) => ({ area: a, items: others.filter((o) => o.area === a) })) : [{ area: place, items: others }];

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: h1,
      itemListElement: [
        ...own.map((o) => ({ "@type": "BeautySalon", name: o.name, address: o.address, url: localizedUrl(p.locale, `/b/${o.slug}`) })),
        ...others.map((l) => ({ "@type": "BeautySalon", name: l.name, address: l.address, ...(l.website ? { url: l.website } : {}) })),
      ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VaraaAi", item: localizedUrl(p.locale, "/") },
        { "@type": "ListItem", position: 2, name: serviceName(service, lang), item: localizedUrl(p.locale, pathOf(service, "helsinki")) },
        ...(place !== "helsinki" ? [{ "@type": "ListItem", position: 3, name: PLACE_NAME[place], item: localizedUrl(p.locale, pathOf(service, place)) }] : []),
      ],
    },
    faqJsonLd(faq),
  ];

  return (
    <div className="bg-mist-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

      <section className="relative overflow-hidden bg-primary-800">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-coral-400/25 blur-3xl" />
        <div className="container relative pb-10 pt-10 sm:pb-14 sm:pt-14">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-primary-100">
            <Link href="/" className="hover:text-white">VaraaAi</Link>
            <span aria-hidden>/</span>
            <Link href={pathOf(service, "helsinki")} className="hover:text-white">{serviceName(service, lang)}</Link>
            {place !== "helsinki" && (
              <>
                <span aria-hidden>/</span>
                <span className="text-white">{PLACE_NAME[place]}</span>
              </>
            )}
          </nav>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{h1}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">
            {t.intro(servicePhrase(service, lang), PLACE_NAME[place], total)}
          </p>
          {range && (
            <p className="mt-4 inline-flex rounded-full border border-[#e8d3a6]/40 bg-white/10 px-4 py-1.5 text-sm font-semibold text-[#e8d3a6]">
              {t.priceRange(range.lo, range.hi)}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <Link
                key={s}
                href={pathOf(s, place)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  s === service ? "bg-white text-primary-800" : "border border-white/30 text-white hover:bg-white/10"
                }`}
              >
                {serviceName(s, lang)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container max-w-4xl space-y-10 py-10">
        {own.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.bookNowTitle}</h2>
            <p className="mt-1 text-sm text-ink-500">{t.bookNowSub}</p>
            <ul className="mt-4 grid gap-4">
              {own.map((o) => (
                <li key={o.slug} className="overflow-hidden rounded-3xl border-2 border-[#e8d3a6] bg-white shadow-md">
                  <div className="flex flex-col gap-4 p-5 sm:flex-row">
                    {o.coverUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={o.coverUrl} alt={o.name} className="h-40 w-full rounded-2xl object-cover sm:h-32 sm:w-44" loading="lazy" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-ink-900">{o.name}</h3>
                        <Stars avg={o.avg} count={o.reviewCount} lang={lang} />
                      </div>
                      <p className="mt-0.5 text-sm text-ink-500">{o.address}</p>
                      {o.prices.length > 0 && (
                        <ul className="mt-2 divide-y divide-ink-50 text-sm">
                          {o.prices.map((x) => (
                            <li key={x.label} className="flex items-center justify-between gap-3 py-1.5">
                              <span className="text-ink-700">{x.label}</span>
                              <span className="shrink-0 font-semibold text-ink-900">{fmtEur(x.eur, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <TrackLink
                        href={`${prefix}/b/${o.slug}`}
                        event={`book:${o.slug}`}
                        className="mt-4 inline-flex rounded-full bg-primary-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-primary-700"
                      >
                        {t.bookNow} →
                      </TrackLink>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.othersTitle(PLACE_NAME[place])}</h2>
          <p className="mt-1 text-sm text-ink-500">{t.othersSub}</p>
          {others.length === 0 && <p className="mt-4 text-sm text-ink-500">{t.empty}</p>}
          {groups.map((g) =>
            g.items.length === 0 ? null : (
              <div key={g.area} className="mt-5">
                {place === "helsinki" && (
                  <h3 className="mb-3 flex items-baseline justify-between text-lg font-bold text-ink-800">
                    <Link href={pathOf(service, g.area)} className="hover:text-primary-700">{PLACE_NAME[g.area]} →</Link>
                    <span className="text-xs font-medium text-ink-400">{t.areaCount(g.items.length)}</span>
                  </h3>
                )}
                <ul className="grid gap-4">
                  {g.items.map((l) => (
                    <OtherSalonCard key={l.id} l={l} service={service} lang={lang} />
                  ))}
                </ul>
              </div>
            ),
          )}
        </section>

        <section className="rounded-3xl bg-primary-800 p-6 text-white sm:p-8">
          <h2 className="text-xl font-extrabold">{t.ownerTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-100">{t.ownerBody}</p>
          <Link href="/business" className="mt-4 inline-flex rounded-full bg-[#e8d3a6] px-5 py-2.5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]">
            {t.ownerCta} →
          </Link>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.faqTitle}</h2>
          <div className="mt-4 space-y-3">
            {faq.map(([q, a]) => (
              <details key={q} className="rounded-2xl border border-ink-100 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-ink-900">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <nav className="grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-400">{t.otherPlaces}</h2>
            <ul className="mt-2 space-y-1">
              {otherAreas.map((a) => (
                <li key={a}>
                  <Link href={pathOf(service, a)} className="text-sm font-medium text-primary-700 hover:underline">
                    {pageHeading(service, a, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-400">{t.otherServices}</h2>
            <ul className="mt-2 space-y-1">
              {SERVICES.filter((s) => s !== service).map((s) => (
                <li key={s}>
                  <Link href={pathOf(s, place)} className="text-sm font-medium text-primary-700 hover:underline">
                    {pageHeading(s, place, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}
