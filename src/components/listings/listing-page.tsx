// The salon directory page, shared by every market (Finland: /salongit/…,
// Vietnam: /salon/…). Route files only pick the market.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, CalendarCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { claimPath } from "@/lib/claims/code";
import { claimedListings } from "@/lib/claims/public";
import { CLAIM } from "@/lib/claims/strings";
import { Link } from "@/i18n/navigation";
import { faqJsonLd, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";
import { ogImage } from "@/lib/og-image";
import { TrackLink } from "@/components/listings/track-link";
import { SalonBanner } from "@/components/listings/salon-banner";
import { SalonPhoto } from "@/components/listings/salon-photo";
import salonPhotos from "@/content/salon-photos.json";
import facebookEmbeds from "@/content/facebook-embeds.json";
import { QuietIcon } from "@/components/listings/chat-button";
import { NextTimes } from "@/components/listings/next-times";
import { LocationPicker } from "@/components/listings/location-picker";
import { DirectoryMap, ShowOnMapButton } from "@/components/listings/directory-map";
import { varaaaiMapBusinesses } from "@/lib/listings/varaaai-map";
import { AU_NAIL_CITIES } from "@/lib/restaurants/australia";
import { listingIntro } from "@/lib/listings/intro";
import { relatedGuides } from "@/lib/listings/guides";
import { cityPrices, priceLinkLabel, pricePath } from "@/lib/listings/prices";
import {
  countryOf,
  fullPrices,
  FROM_LABEL,
  LISTING_STRINGS,
  MARKETS,
  PLATFORM_NAME,
  SERVICE_EXCLUDE,
  SERVICE_MATCH,
  directorySeo,
  fmtDate,
  isDirectoryLocale,
  fmtMoney,
  isPlace,
  isService,
  kindOf,
  langOf,
  listingFaq,
  listingsFor,
  bannerFor,
  mapFocus,
  chatLink,
  ownWebsite,
  referencePrice,
  socialPages,
  REFERENCE_STRINGS,
  otherCityLinks,
  pageHeading,
  pagePath,
  cityThenPlace,
  placeInCity,
  placeName,
  profilePath,
  serviceName,
  serviceSlugs,
  varaaaiSlugsFor,
  type Lang,
  type Listing,
  type Market,
  type MarketId,
} from "@/lib/listings";

export type ListingParams = Promise<{ locale: string; service: string; place: string }>;

function parse(m: Market, p: Awaited<ListingParams>) {
  if (!isDirectoryLocale(p.locale)) return null;
  if (!isService(m, p.service) || !isPlace(m, p.place)) return null;
  return { lang: langOf(p.locale), service: p.service, place: p.place };
}

/** Not what a new customer books: refills, removals and repairs. */
const NOT_FOR_NEW = /huolto|poisto|korjaus|junior|refill|infill|removal|repair|dặm|tháo|sửa|auffüllen|entfern|uzupełn|zdjęcie|usuni|doplnění|odstranění|oprava/i;

async function varaaaiSalons(m: Market, service: string, place: string) {
  const slugs = varaaaiSlugsFor(m, place);
  if (slugs.length === 0) return [];
  const kind = kindOf(m, service);
  const rows = await prisma.business.findMany({
    // Not filtered by category: a salon's categories are often incomplete
    // (a branch tagged only "spa"), so its actual services decide below.
    where: { slug: { in: slugs }, status: "APPROVED" },
    select: {
      slug: true,
      name: true,
      addressLine: true,
      city: true,
      lat: true,
      lng: true,
      coverUrl: true,
      reviews: { where: { status: "APPROVED" }, select: { rating: true } },
      services: { where: { active: true }, select: { id: true, name: true, priceCents: true, currency: true, _count: { select: { bookings: true } } }, orderBy: { sortOrder: "asc" } },
    },
  });
  return slugs
    .map((slug) => rows.find((r) => r.slug === slug))
    .filter((r): r is NonNullable<typeof r> => !!r)
    .map((r) => {
      const matching = r.services.filter((s) => s.currency === m.currency && SERVICE_MATCH[kind].test(s.name) && !SERVICE_EXCLUDE[kind].test(s.name));
      // Prices are stored in the smallest unit: cents, or whole đồng for VND.
      const unit = m.currency === "VND" ? 1 : 100;
      const popular = matching.filter((s) => !NOT_FOR_NEW.test(s.name)).sort((a, b) => b._count.bookings - a._count.bookings)[0] ?? matching[0];
      return {
        // The service whose free times the card shows; names may carry emoji.
        popular: popular ? { id: popular.id, name: popular.name.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").replace(/\s+/g, " ").trim() } : null,
        slug: r.slug,
        name: r.name,
        address: [r.addressLine, r.city].filter(Boolean).join(", "),
        coverUrl: r.coverUrl,
        lat: r.lat,
        lng: r.lng,
        currency: m.currency,
        avg: r.reviews.length ? r.reviews.reduce((s, x) => s + x.rating, 0) / r.reviews.length : null,
        reviewCount: r.reviews.length,
        prices: matching.slice(0, 4).map((s) => ({ label: s.name, amount: s.priceCents / unit })),
        all: matching.map((s) => s.priceCents / unit),
      };
    })
    .filter((o) => o.all.length > 0);
}

async function load(m: Market, p: Awaited<ListingParams>) {
  const ok = parse(m, p);
  if (!ok) return null;
  const { lang, service, place } = ok;
  const own = await varaaaiSalons(m, service, place);
  // In a new random order each time the page is refreshed, so no salon is always first.
  const others = shuffled(listingsFor(m, service, place));
  const amounts = [
    ...own.flatMap((o) => o.all),
    ...others.flatMap((l) => fullPrices(l, service).map((x) => x.amount)),
  ].filter((n) => n > 0);
  const range = amounts.length >= 3 ? { lo: fmtMoney(Math.min(...amounts), m.currency, lang), hi: fmtMoney(Math.max(...amounts), m.currency, lang) } : null;
  return { lang, service, place, own, others, range, total: own.length + others.length };
}

function introOf(m: Market, service: string, place: string, lang: Lang, total: number) {
  const name = placeName(m, place, lang);
  // German, Polish and Czech say "Berlin Mitte", the others "Kamppi, Helsinki".
  const fullName = lang === "de" || lang === "pl" || lang === "cs" ? cityThenPlace(m, place, lang) : placeInCity(m, place, lang);
  return listingIntro({ kind: kindOf(m, service), lang, place, city: m.city, name, fullName, total, english: m.currency === "GBP" ? "GB" : m.currency === "AUD" ? "AU" : undefined });
}

export async function listingMetadata(marketId: MarketId, params: ListingParams): Promise<Metadata> {
  const m = MARKETS[marketId];
  const p = await params;
  const d = await load(m, p);
  if (!d) return {};
  const t = LISTING_STRINGS[d.lang];
  const h1 = pageHeading(m, d.service, d.place, d.lang);
  const title = d.lang === "fi" ? `${h1} – vertaa hintoja ja varaa aika | VaraaAi` : d.lang === "en" ? `${h1} – compare prices & book | VaraaAi` : d.lang === "de" ? `${h1} – Preise vergleichen & buchen | VaraaAi` : d.lang === "pl" ? `${h1} – porównaj ceny i umów wizytę | VaraaAi` : d.lang === "cs" ? `${h1} – srovnejte ceny a objednejte se | VaraaAi` : d.lang === "th" ? `${h1} – เทียบราคาและจองคิว | VaraaAi` : d.lang === "ja" ? `${h1}|料金と予約方法 | VaraaAi` : `${h1} – so sánh giá & đặt lịch | VaraaAi`;
  const description = metaDescription(
    `${introOf(m, d.service, d.place, d.lang, d.total).lead}${d.range ? ` ${t.priceRange(d.range.lo, d.range.hi)}.` : ""}`,
  );
  const path = pagePath(m, d.service, d.place);
  return {
    title: { absolute: title },
    description,
    // A page with hardly any salons is thin — keep it out of Google until it fills up.
    ...directorySeo(m, path, p.locale, d.total >= 3),
    openGraph: { title, description, url: localizedUrl(p.locale, path), siteName: "VaraaAi", type: "website", images: [ogImage(p.locale)] },
  };
}

function shuffled<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

interface Rating {
  avg: number;
  count: number;
  /** The newest review that says something. */
  quote: string | null;
}

/** Visitors' reviews of the directory salons shown on the page (salon-reviews.tsx). */
async function visitorRatings(others: Listing[]): Promise<Map<string, Rating>> {
  const rows = await prisma.listingReview.findMany({
    where: { listingId: { in: others.map((l) => l.id) }, parentId: null, status: "VISIBLE" },
    select: { listingId: true, rating: true, comment: true },
    orderBy: { createdAt: "desc" },
  });
  const out = new Map<string, Rating>();
  for (const id of new Set(rows.map((x) => x.listingId))) {
    const mine = rows.filter((x) => x.listingId === id);
    out.set(id, {
      avg: mine.reduce((s, x) => s + (x.rating ?? 0), 0) / mine.length,
      count: mine.length,
      quote: mine.find((x) => x.comment)?.comment ?? null,
    });
  }
  return out;
}

/** Salons with at least 3 reviews and 4 stars come first, best first; the rest
 * keep their (random) order. More reviews weigh more, so 3 × 5 stars doesn't
 * beat 50 reviews at 4.9. The page says so (LISTING_STRINGS.othersOrder). */
function bestRatedFirst(salons: Listing[], ratings: Map<string, Rating>): Listing[] {
  const score = (l: Listing) => {
    const r = ratings.get(l.id);
    return r && r.count >= 3 && r.avg >= 4 ? (r.avg * r.count + 4 * 5) / (r.count + 5) : 0;
  };
  return [...salons].sort((a, b) => score(b) - score(a));
}

function Stars({ avg, count, lang }: { avg: number | null; count: number; lang: Lang }) {
  if (avg === null || count === 0) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#fbf5e8] px-2.5 py-0.5 text-xs font-semibold text-[#8a6a2a]">
      {LISTING_STRINGS[lang].rating(avg.toFixed(1).replace(".", lang === "en" ? "." : ","), count)}
    </span>
  );
}

function FromPrice({ l, m, service, lang }: { l: Listing; m: Market; service: string; lang: Lang }) {
  const b = bannerFor(m, l, lang, service);
  return b.fromPrice ? (
    <span className="mt-0.5 block text-xs font-semibold text-[#8a6a2a]">
      {b.fromLabel} {b.fromPrice}
    </span>
  ) : null;
}

const PHOTOS = salonPhotos as Record<string, string>;
const FB_NONE = new Set<string>(facebookEmbeds.none);

function OtherSalonCard({ l, m, service, lang, rating, claimed }: { l: Listing; m: Market; service: string; lang: Lang; rating?: Rating; claimed: boolean }) {
  const t = LISTING_STRINGS[lang];
  const profile = `${lang === "vi" ? "" : `/${lang}`}${profilePath(m, l.id)}`;
  // Price lists in Japan and Finland are long: the card has the first lines, the salon's page has them all.
  const prices = l.prices.filter((x) => x.service === service).slice(0, m.currency === "JPY" || countryOf(m) === "FI" ? 5 : undefined);
  const platform = l.bookingPlatform ? PLATFORM_NAME[l.bookingPlatform] : null;
  return (
    <li className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
      <Link href={profilePath(m, l.id)} className="block transition-opacity hover:opacity-95">
        <SalonPhoto name={l.name} photo={PHOTOS[l.id]} facebook={l.facebook && !FB_NONE.has(l.id) ? l.facebook : null} lang={lang} />
        {(() => {
          const b = bannerFor(m, l, lang, service);
          return <SalonBanner name={l.name} area={b.area} services={b.services} fromPrice={b.fromPrice} fromLabel={b.fromLabel} heading />;
        })()}
      </Link>
      {rating && (
        <Link href={`${profilePath(m, l.id)}#danh-gia`} className="mt-3 flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#fbf5e8] px-4 py-2 text-sm text-[#8a6a2a] hover:bg-[#f6ecd5]">
          <span className="shrink-0 font-bold">{LISTING_STRINGS[lang].rating(rating.avg.toFixed(1).replace(".", lang === "en" ? "." : ","), rating.count)}</span>
          {rating.quote && <span className="min-w-0 truncate italic text-ink-600">“{rating.quote}”</span>}
          <ArrowRight className="ml-auto h-4 w-4 shrink-0" aria-hidden />
        </Link>
      )}
      <div className="mt-3 flex flex-wrap items-start justify-between gap-2">
        <p className="text-sm text-ink-500">{l.address}</p>
        {platform && <span className="rounded-full bg-mist-100 px-2.5 py-0.5 text-xs font-medium text-ink-600">{t.bookVia(platform)}</span>}
      </div>
      {prices.length > 0 ? (
        <ul className="mt-3 divide-y divide-ink-50 text-sm">
          {prices.map((x) => (
            <li key={x.label} className="flex items-center justify-between gap-3 py-1.5">
              <span className="text-ink-700">{x.label}</span>
              <span className="shrink-0 font-semibold text-ink-900">
                {x.from ? `${FROM_LABEL[lang]} ` : ""}
                {fmtMoney(x.amount, m.currency, lang)}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <TrackLink
          href={l.bookingUrl ? `${profile}#varaus` : profile}
          event={`profile:${l.id}`}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#8a6a2a] underline decoration-[#e8d3a6] decoration-2 underline-offset-4 hover:text-primary-700"
        >
          {referencePrice(m, service, lang) ? `${REFERENCE_STRINGS[lang].short} ${referencePrice(m, service, lang)}` : t.noPrices}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </TrackLink>
      )}
      {prices.length > 0 && <p className="mt-2 text-[11px] leading-snug text-ink-400">{t.priceSource(fmtDate(l.checkedAt, lang))}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {/* Booking goes through the salon's page on VaraaAi, which shows its booking page. */}
        <TrackLink
          href={l.bookingUrl ? `${profile}#varaus` : profile}
          event={`profile:${l.id}`}
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#2e1a47] px-7 py-3.5 text-[15px] font-semibold tracking-wide text-white shadow-[0_14px_30px_-14px_rgba(46,26,71,0.75)] ring-1 ring-[#e8d3a6]/50 transition hover:bg-primary-800 sm:w-auto"
        >
          <CalendarCheck className="h-[18px] w-[18px] text-[#e8d3a6]" aria-hidden />
          {l.bookingUrl ? t.bookThere : t.details}
          <ArrowRight className="h-4 w-4 text-[#e8d3a6] transition-transform group-hover:translate-x-0.5" aria-hidden />
        </TrackLink>
        <div className="flex items-center">
          {(() => {
            const chat = chatLink(m, l);
            return chat ? <QuietIcon id={l.id} app={chat.app} profile={profile} chatHref={chat.href} lang={lang} /> : null;
          })()}
          {l.facebook && <QuietIcon id={l.id} app="facebook" profile={profile} lang={lang} />}
          {socialPages(l).map((x) => (
            <QuietIcon key={x.app} id={l.id} app={x.app} profile={profile} lang={lang} />
          ))}
          {ownWebsite(l) && ownWebsite(l) !== l.bookingUrl && <QuietIcon id={l.id} app="website" profile={profile} lang={lang} />}
        </div>
        {l.phone && (
          <TrackLink href={`tel:${l.phone.replace(/[^\d+]/g, "")}`} event={`tel:${l.id}`} className="rounded-full px-3 py-2 text-sm font-medium text-ink-600 hover:text-primary-700">
            {t.call} {l.phone}
          </TrackLink>
        )}
      </div>
      <ShowOnMapButton id={l.id} center={mapFocus(m, l)} lang={lang} />
      <p className="mt-3 border-t border-ink-50 pt-3 text-xs text-ink-500">
        {claimed ? (
          <span className="inline-flex items-center gap-1 font-semibold text-[#8a6a2a]">
            <BadgeCheck className="h-4 w-4" aria-hidden /> {CLAIM[lang].page.badge}
          </span>
        ) : (
          <>
            {t.claim}{" "}
            <TrackLink href={`${lang === "vi" ? "" : `/${lang}`}${claimPath(l.id)}`} nofollow event={`claim:${l.id}`} className="font-semibold text-primary-700 underline-offset-2 hover:underline">
              {t.claimCta} →
            </TrackLink>
          </>
        )}
      </p>
    </li>
  );
}

/** Salons of a city outside its named areas. */
const OTHER_AREAS = { fi: "Muut alueet", en: "Other areas", vi: "Khu vực khác", de: "Weitere Stadtteile", pl: "Inne dzielnice", cs: "Další čtvrti", th: "พื้นที่อื่น" , ja: "その他のエリア"} as const;
/** Cards shown in full per area; the rest of a long list is name and address only. */
const FULL_CARDS = 25;
/** Full cards on one page in all. Google reads only the first 2 MB of a page, and a long page is
 * slow on a phone, so a city with many areas shows fewer per area (each area has its own page). */
const PAGE_CARDS = 48;

export async function ListingPage({ marketId, params }: { marketId: MarketId; params: ListingParams }) {
  const m = MARKETS[marketId];
  // Australia: the same city in the restaurant guide.
  const food = marketId.startsWith("au-") && AU_NAIL_CITIES.has(marketId.slice(3)) ? marketId.slice(3) : null;
  const p = await params;
  const d = await load(m, p);
  if (!d) notFound();
  const { lang, service, place, own, range, total } = d;
  const [mapOwn, ratings, { claimed }] = await Promise.all([varaaaiMapBusinesses(m, service), visitorRatings(d.others), claimedListings()]);
  const others = bestRatedFirst(d.others, ratings);
  const t = LISTING_STRINGS[lang];
  const h1 = pageHeading(m, service, place, lang);
  const prefix = lang === "vi" ? "" : `/${lang}`;
  const faq = listingFaq(m, service, place, lang, range);
  const isCity = place === m.city;
  const intro = introOf(m, service, place, lang, total);
  const pName = placeName(m, place, lang);
  // Only areas that have salons for this service (a new area may still be empty).
  const filled = m.areas.filter((a) => listingsFor(m, service, a).length + varaaaiSlugsFor(m, a).length > 0);
  const otherPlaces = isCity ? filled : [m.city, ...filled.filter((a) => a !== place)];
  const groups = isCity ? [...m.areas, m.city].map((a) => ({ area: a, items: others.filter((o) => o.area === a) })) : [{ area: place, items: others }];
  const shown = groups.filter((g) => g.items.length > 0).length;
  // Bangkok has some fifty districts: one full card each there, or the page passes 3 MB.
  const fullCards = Math.min(FULL_CARDS, Math.max(shown > 40 ? 1 : 3, Math.floor(PAGE_CARDS / Math.max(1, shown))));
  // Over 800 salons in one city: the short rows continue on the district's own page.
  const rows = others.length > 800 ? 8 : Infinity;
  const path = (s: string, pl: string) => pagePath(m, s, pl);
  const guides = relatedGuides(kindOf(m, service), p.locale);

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: h1,
      itemListElement: [
        ...own.map((o) => ({ "@type": "BeautySalon", name: o.name, address: o.address, url: localizedUrl(p.locale, `/b/${o.slug}`) })),
        ...others.map((l) => ({ "@type": "BeautySalon", name: l.name, address: l.address, url: localizedUrl(p.locale, profilePath(m, l.id)), ...(l.website ? { sameAs: l.website } : {}) })),
      ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VaraaAi", item: localizedUrl(p.locale, "/") },
        { "@type": "ListItem", position: 2, name: serviceName(m, service, lang), item: localizedUrl(p.locale, path(service, m.city)) },
        ...(!isCity ? [{ "@type": "ListItem", position: 3, name: pName, item: localizedUrl(p.locale, path(service, place)) }] : []),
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
            <Link href={path(service, m.city)} className="hover:text-white">{serviceName(m, service, lang)}</Link>
            {!isCity && (
              <>
                <span aria-hidden>/</span>
                <span className="text-white">{pName}</span>
              </>
            )}
          </nav>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{h1}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">
            {intro.lead} {intro.more}
          </p>
          {range && (
            <p className="mt-4 inline-flex rounded-full border border-[#e8d3a6]/40 bg-white/10 px-4 py-1.5 text-sm font-semibold text-[#e8d3a6]">
              {t.priceRange(range.lo, range.hi)}
            </p>
          )}
          {isCity && cityPrices(m, service) && (
            <p className="mt-3">
              <Link href={pricePath(m, service)} className="text-sm font-semibold text-[#e8d3a6] underline underline-offset-4 hover:text-white">
                {priceLinkLabel(m, service, lang)}
              </Link>
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {serviceSlugs(m).map((s) => (
              <Link
                key={s}
                href={path(s, place)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  s === service ? "bg-white text-primary-800" : "border border-white/30 text-white hover:bg-white/10"
                }`}
              >
                {serviceName(m, s, lang)}
              </Link>
            ))}
          </div>
          <LocationPicker m={m} service={service} place={place} lang={lang} />
        </div>
      </section>

      <div className="container max-w-4xl space-y-10 py-10">
        <DirectoryMap
          locale={p.locale}
          lang={lang}
          page={`${m.id}-${service}-${place}`.replace(/[^a-z0-9-]/g, "")}
          businesses={mapOwn}
          pins={listingsFor(m, service, m.city)
            .filter((l): l is Listing & { lat: number; lng: number } => typeof l.lat === "number" && typeof l.lng === "number")
            .map((l) => ({ id: l.id, name: l.name, address: l.address, lat: l.lat, lng: l.lng, bookingUrl: null, infoHref: profilePath(m, l.id), banner: bannerFor(m, l, lang, service) }))}
          initialFocus={isCity ? null : { id: "", center: m.centers[place] ?? m.centers[m.city] }}
        />
        {own.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.bookNowTitle}</h2>
            <p className="mt-1 text-sm text-ink-500">{t.bookNowSub}</p>
            <ul className="mt-4 grid grid-cols-1 gap-4">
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
                              <span className="shrink-0 font-semibold text-ink-900">{fmtMoney(x.amount, m.currency, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {o.popular && <NextTimes slug={o.slug} service={o.popular} lang={lang} prefix={prefix} />}
                      <TrackLink
                        href={`${prefix}/b/${o.slug}`}
                        event={`book:${o.slug}`}
                        className="mt-4 inline-flex rounded-full bg-primary-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-primary-700"
                      >
                        {t.bookNow} →
                      </TrackLink>
                      <ShowOnMapButton id={o.slug} center={o.lat !== null && o.lng !== null ? [o.lat, o.lng] : m.centers[place] ?? m.centers[m.city]} lang={lang} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{own.length > 0 ? t.othersTitle(pName) : t.allTitle(pName)}</h2>
          <p className="mt-1 text-sm text-ink-500">{t.othersSub} {t.othersOrder}</p>
          {/* The boroughs come from the postcodes (postcodes.io); the Open Government Licence asks for this line. */}
          {m.id === "london" && <p className="mt-1 text-xs text-ink-400">Contains OS data, Royal Mail data and National Statistics data © Crown copyright and database right 2026.</p>}
          {/* Which area a salon is in comes from the ABS boundaries; their licence asks for this line. */}
          {m.currency === "AUD" && m.areas.length > 0 && <p className="mt-1 text-xs text-ink-400">Area boundaries: Australian Bureau of Statistics, ASGS Edition 3 (CC BY 4.0).</p>}
          {others.length === 0 && <p className="mt-4 text-sm text-ink-500">{t.empty}</p>}
          {groups.map((g) =>
            g.items.length === 0 ? null : (
              <div key={g.area} className="mt-5">
                {isCity && m.areas.length > 0 && (
                  <h3 className="mb-3 flex items-baseline justify-between text-lg font-bold text-ink-800">
                    {g.area === m.city ? (
                      <span>{OTHER_AREAS[lang]}</span>
                    ) : (
                      <Link href={path(service, g.area)} className="hover:text-primary-700">{placeName(m, g.area, lang)} →</Link>
                    )}
                    <span className="text-xs font-medium text-ink-400">{t.areaCount(g.items.length)}</span>
                  </h3>
                )}
                <ul className="grid grid-cols-1 gap-4">
                  {g.items.slice(0, fullCards).map((l) => (
                    <OtherSalonCard key={l.id} l={l} m={m} service={service} lang={lang} rating={ratings.get(l.id)} claimed={claimed.has(l.id)} />
                  ))}
                </ul>
                {g.items.length > fullCards && (
                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {g.items.slice(fullCards, g.area === m.city ? undefined : fullCards + rows).map((l) => (
                      <li key={l.id}>
                        <Link href={profilePath(m, l.id)} className="block rounded-2xl border border-ink-100 bg-white px-4 py-3 hover:border-primary-200">
                          <span className="block truncate font-semibold text-ink-900">{l.name}</span>
                          <span className="block truncate text-xs text-ink-500">{l.address}</span>
                          <FromPrice l={l} m={m} service={service} lang={lang} />
                          <Stars avg={ratings.get(l.id)?.avg ?? null} count={ratings.get(l.id)?.count ?? 0} lang={lang} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {g.area !== m.city && g.items.length > fullCards + rows && (
                  <Link href={path(service, g.area)} className="mt-3 inline-block text-sm font-semibold text-primary-700 hover:underline">
                    {placeName(m, g.area, lang)} · {t.areaCount(g.items.length)} →
                  </Link>
                )}
              </div>
            ),
          )}
        </section>

        {guides.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.guidesTitle}</h2>
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/wiki/${g.slug}`} className="group flex h-full gap-3 rounded-2xl border border-ink-100 bg-white p-3 hover:border-primary-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.image.src} alt={g.image.alt} className="h-20 w-28 shrink-0 rounded-xl object-cover" loading="lazy" />
                    <span className="min-w-0">
                      <span className="block font-bold leading-snug text-ink-900 group-hover:text-primary-700">{g.title}</span>
                      <span className="mt-1 line-clamp-2 block text-xs text-ink-500">{g.excerpt}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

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

        {food && (
          <Link href={`/asian-restaurants/australia/${food}`} className="inline-flex min-h-[44px] items-center rounded-2xl border border-ink-100 bg-white px-4 py-2 text-sm font-semibold text-ink-900 hover:border-primary-200">
            {lang === "vi" ? "Nhà hàng châu Á ở" : "Asian restaurants in"} {m.cityTail[lang] ?? m.cityTail.en} →
          </Link>
        )}

        <nav className="grid gap-6 sm:grid-cols-3">
          <div className={otherPlaces.length === 0 ? "hidden" : undefined}>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-400">{t.otherPlaces}</h2>
            <ul className="mt-2 space-y-1">
              {otherPlaces.map((a) => (
                <li key={a}>
                  <Link href={path(service, a)} className="text-sm font-medium text-primary-700 hover:underline">
                    {pageHeading(m, service, a, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-400">{t.otherServices}</h2>
            <ul className="mt-2 space-y-1">
              {serviceSlugs(m)
                .filter((s) => s !== service)
                .map((s) => (
                  <li key={s}>
                    <Link href={path(s, place)} className="text-sm font-medium text-primary-700 hover:underline">
                      {pageHeading(m, s, place, lang)}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-400">{t.otherCities}</h2>
            <ul className="mt-2 space-y-1">
              {otherCityLinks(m, service, lang).map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-sm font-medium text-primary-700 hover:underline">
                    {c.label}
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

