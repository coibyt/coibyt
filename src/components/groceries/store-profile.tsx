// One store's page: what it sells and where that is known from, hours, a short introduction,
// visitors' tips, reviews, restaurants nearby, the owner's form and "this store has closed".
import { BadgeCheck, Check, Globe, MapPin, Navigation, Phone, ShoppingCart } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ChannelVideos } from "@/components/listings/channel-videos";
import { FacebookPage } from "@/components/listings/facebook-page";
import { ReportClosed } from "@/components/listings/report-closed";
import { SalonArticle } from "@/components/listings/salon-article";
import { SalonReviews } from "@/components/listings/salon-reviews";
import { TrackLink } from "@/components/listings/track-link";
import { NearRestaurants } from "@/components/groceries/near-restaurants";
import { NearStores } from "@/components/groceries/near-stores";
import { LiveStoreBadge } from "@/components/groceries/store-badge";
import { StorePhoto } from "@/components/groceries/store-photo";
import { TipForm } from "@/components/groceries/tip-form";
import { OwnerForm } from "@/components/restaurants/owner-form";
import { PlaceMap } from "@/components/restaurants/place-map";
import { storeArticle } from "@/lib/groceries/article";
import { MIN_CITY, around, loadStores, suburbPages } from "@/lib/groceries/data";
import { GOODS, SHOP_COUNTRIES, cityName, join, originText } from "@/lib/groceries/names";
import { marketsOf } from "@/lib/groceries/markets";
import { shopBase, shopRegionOf } from "@/lib/groceries/regions";
import { SHOP, shopNav } from "@/lib/groceries/strings";
import { listPath } from "@/lib/groceries/titles";
import { nextOpenSundays } from "@/lib/groceries/sundays";
import { approvedTips } from "@/lib/groceries/tips";
import { shopEventId, shopReviewId, storeName, storePath, type Lang, type Store } from "@/lib/groceries/types";
import { storeLinks } from "@/lib/guide-links";
import { prisma } from "@/lib/prisma";
import { showHours } from "@/lib/restaurants/article";
import { placesNear } from "@/lib/restaurants/data";
import { groupHours } from "@/lib/restaurants/hours";
import { DAYS } from "@/lib/restaurants/strings";
import { fmtDay, osmUrl } from "@/lib/restaurants/types";
import { shopVideos } from "@/lib/shop-videos";
import { faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";

const SCHEMA_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const host = (u: string) => new URL(u).host.replace(/^www\./, "");

export async function StoreProfile({ p, lang }: { p: Store; lang: Lang }) {
  const t = SHOP[lang];
  const region = shopRegionOf(p.id);
  const base = shopBase(region);
  const town = cityName(p.city, region, lang);
  const place = p.suburb && p.suburb !== town ? `${p.suburb}, ${town}` : town;
  const [stores, places, tips, rating] = await Promise.all([
    loadStores(region),
    placesNear(region.food, p.lat, p.lng),
    approvedTips(p.id),
    prisma.listingReview
      .aggregate({ where: { listingId: shopReviewId(p.id), status: "VISIBLE", parentId: null, rating: { not: null } }, _avg: { rating: true }, _count: { rating: true } })
      .catch(() => null),
  ]);
  const tip = tips.get(p.id);
  const seen = (tip?.goods ?? []).filter((g) => !p.goods?.includes(g));
  const showTip = !!tip && (seen.length > 0 || tip.fresh.length > 0 || tip.vietnamese || tip.notes.length > 0);
  const nearFood = around(places, p, 5, 4);
  const nearShops = around(stores.filter((s) => s.id !== p.id), p, 5, 6);
  const market = marketsOf(region.id).find((m) => m.slug === p.market);
  const cityPage = stores.filter((s) => s.city === p.city).length >= MIN_CITY;
  const name = storeName(p);
  const suburb = p.district && suburbPages(stores, p.city).some(([s]) => s === p.district) ? { slug: p.district, name: p.suburb! } : null;
  const { sections, faq } = storeArticle(p, lang, nearFood.slice(0, 3), cityPage, market);
  sections.push(...(await storeLinks(region.food, p.city, lang)));
  const videos = shopVideos(p.id);
  const url = localizedUrl(lang, storePath(p));
  const ev = shopEventId(p.id);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.address ? `${p.name}, ${p.address}` : `${p.lat},${p.lng}`)}`;
  const special = (p.special ?? []).filter(([d]) => d >= new Date().toISOString().slice(0, 10));
  const tradingRow = !!(p.tradingSundays && p.hours?.[6]);
  const [nextSunday] = nextOpenSundays(region, 1);
  const photos = p.photos ?? [];
  const cityHref = cityPage ? `${base}/${p.city}` : `${base}?city=${p.city}`;
  const hub = region.path ? shopNav(lang, region) : t.hub;
  const crumbs: [string, string][] = [[hub, base], [town, cityHref], ...(suburb ? [[suburb.name, listPath(region, p.city, suburb)] as [string, string]] : [])];
  // One link per website: several pages of one site would show the same name again and again.
  const sources = [...(p.sources ?? []), ...(p.osm ? [osmUrl(p.osm)] : [])].filter((s, i, all) => all.findIndex((o) => host(o) === host(s)) === i);
  const postcode = p.address?.match(region.food.postcode)?.[0];

  // Where the suburb is known, the address is "<shop, street>, <suburb> <STATE> <postcode>".
  const local = p.suburb ? p.address?.match(/^(.+), (.+?) ([A-Z]{2,3})( \d{4})?$/) : null;
  const ld = [
    {
      "@context": "https://schema.org", "@type": "GroceryStore", "@id": url, name, url,
      address: { "@type": "PostalAddress", ...(p.address ? { streetAddress: local?.[1] ?? p.address.split(",")[0] } : {}), ...(postcode ? { postalCode: postcode } : {}), addressLocality: local?.[2] ?? p.suburb ?? cityName(p.city, region), ...(local ? { addressRegion: local[3] } : {}), addressCountry: region.id },
      geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
      hasMap: directions,
      ...(p.story?.[lang] ? { description: p.story[lang] } : {}),
      ...(p.phone ? { telephone: p.phone } : {}),
      ...(photos.length ? { image: photos } : {}),
      ...(p.since ? { foundingDate: String(p.since) } : {}),
      sameAs: [p.website, p.facebook, p.instagram, videos?.url, p.osm && osmUrl(p.osm)].filter(Boolean),
      ...(p.goods?.length ? { makesOffer: p.goods.map((g) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: GOODS[g][lang] } })) } : {}),
      ...(p.hours ? { openingHoursSpecification: p.hours.flatMap((h, i) => (i === 6 && p.tradingSundays ? "" : h).split(",").filter(Boolean).map((x) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${SCHEMA_DAYS[i]}`, opens: x.trim().split("-")[0], closes: x.trim().split("-")[1].replace("24:00", "23:59") }))) } : {}),
      ...(rating?._count.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: Number(rating._avg.rating!.toFixed(1)), reviewCount: rating._count.rating } } : {}),
    },
    ...(faq.length ? [faqJsonLd(faq.map((f) => [f.q, f.a] as const))] : []),
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [[t.home, ""] as [string, string], [hub, base] as [string, string], ...(cityPage ? [[town, cityHref] as [string, string]] : []), ...(suburb ? [[suburb.name, listPath(region, p.city, suburb)] as [string, string]] : []), [name, storePath(p)] as [string, string]].map(([n, path], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: localizedUrl(lang, path) })) },
  ];
  const gold = "inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#e8d3a6] px-5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]";
  const line = "inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/35 px-5 text-sm font-bold text-white hover:bg-white/10";
  const card = "rounded-3xl border border-ink-100 bg-white p-6";
  const h2 = "text-2xl font-extrabold tracking-tight text-ink-900";
  const underline = "inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink-900 underline decoration-[#e8d3a6] decoration-2 underline-offset-4";
  const facts = (
    [
      p.countries.length > 0 && [t.origin, join(p.countries.map((c) => SHOP_COUNTRIES[c].name[lang]), lang)],
      p.phone && [t.phone, p.phone],
      p.delivery && [t.delivery, p.deliveryNote?.[lang] ?? t.yes],
      p.freshDay?.[lang] && [t.fresh, p.freshDay[lang]],
      (p.vietnameseStaff || p.vietnameseSite) && [t.vietnamese, p.vietnameseStaff ? t.vietnameseYes : t.vietnameseSite],
      p.since && [t.since, String(p.since)],
    ] as (false | undefined | 0 | "" | [string, string])[]
  ).filter((x): x is [string, string] => !!x);
  const pins = [
    { id: p.id, slug: p.slug, city: p.city, name, countries: [], lat: p.lat, lng: p.lng, address: p.address, href: storePath(p), sub: originText(p.countries, lang), label: t.details },
    ...nearShops.map(({ place: s }) => ({ id: s.id, slug: s.slug, city: s.city, name: storeName(s), countries: [], lat: s.lat, lng: s.lng, address: s.address, href: storePath(s), sub: originText(s.countries.slice(0, 3), lang), label: t.details })),
  ];

  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="relative overflow-hidden bg-primary-800 text-white">
        <div className="container grid gap-8 py-8 sm:py-12 lg:grid-cols-2 lg:items-center">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
              {crumbs.map(([n, path], i) => (
                <span key={path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  <Link href={path} className="py-2 hover:text-white">{n}</Link>
                </span>
              ))}
            </nav>
            <h1 className="mt-2 text-balance break-words text-3xl font-extrabold tracking-tight sm:text-5xl">{name}</h1>
            <p className="mt-2 text-lg font-medium text-[#e8d3a6]">{originText(p.countries, lang)}</p>
            <p className="mt-3 flex items-start gap-2 text-white/85">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              {p.address ?? place}
            </p>
            {p.hours && (
              <div className="mt-3">
                <LiveStoreBadge p={{ id: p.id, city: p.city, area: region.food.cities[p.city]?.file, hours: p.hours, special: p.special, tradingSundays: p.tradingSundays }} lang={lang} light />
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <TrackLink external href={directions} event={`gmaps:${ev}`} className={gold}>
                <Navigation className="h-4 w-4" aria-hidden /> {t.directions}
              </TrackLink>
              {p.phone && (
                <TrackLink href={`tel:${p.phone.replace(/\s/g, "")}`} event={`tel:${ev}`} className={line}>
                  <Phone className="h-4 w-4" aria-hidden /> {t.call}
                </TrackLink>
              )}
              {p.onlineShop && (
                <TrackLink external href={p.onlineShop} event={`out:${ev}`} className={line}>
                  <ShoppingCart className="h-4 w-4" aria-hidden /> {t.shopOnline}
                </TrackLink>
              )}
            </div>
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-3xl ring-1 ring-[#e8d3a6]/30">
            <StorePhoto eager src={photos[0]} alt={t.photoAlt(name, 1)} name={name} countries={p.countries} />
          </div>
        </div>
      </header>

      <div className="container grid gap-8 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[auto_1fr] lg:items-start">
        {/* Hours and facts come first on a phone. */}
        <aside className="min-w-0 space-y-6 lg:col-start-2 lg:row-start-1">
          <section className={card}>
            <h2 className="text-xl font-bold text-ink-900">{t.hours}</h2>
            {p.hours ? (
              <>
                <dl className="mt-3 divide-y divide-ink-50 text-sm">
                  {groupHours(tradingRow ? p.hours.slice(0, 6) : p.hours).map(([a, b, h]) => (
                    <div key={a} className="flex justify-between gap-4 py-2">
                      <dt className="text-ink-700">{a === b ? DAYS[lang][a] : `${DAYS[lang][a]} – ${lang === "fi" || lang === "pl" ? DAYS[lang][b].toLowerCase() : DAYS[lang][b]}`}</dt>
                      <dd className="shrink-0 text-right font-semibold tabular-nums text-ink-900">{h ? showHours(h) : t.closedDay}</dd>
                    </div>
                  ))}
                  {tradingRow && (
                    <div className="flex justify-between gap-4 py-2">
                      <dt className="text-ink-700">{t.sundayRow}</dt>
                      <dd className="shrink-0 text-right font-semibold tabular-nums text-ink-900">{showHours(p.hours[6])}</dd>
                    </div>
                  )}
                </dl>
                {tradingRow && nextSunday && <p className="mt-2 text-sm text-ink-700">{t.sundayNote(fmtDay(nextSunday, lang))}</p>}
                {special.length > 0 && (
                  <>
                    <h3 className="mt-4 text-sm font-bold text-ink-900">{t.special}</h3>
                    <dl className="mt-1 text-sm">
                      {special.slice(0, 8).map(([d, h]) => (
                        <div key={d} className="flex justify-between gap-4 py-1">
                          <dt className="text-ink-700">{fmtDay(d, lang)}</dt>
                          <dd className="font-semibold tabular-nums text-ink-900">{h ? showHours(h) : t.closedDay}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
                <p className="mt-3 text-sm text-ink-500">{p.hoursFrom === "site" && p.checked ? t.hoursSite(fmtDay(p.checked, lang)) : p.hoursFrom === "social" ? t.hoursSocial : p.hoursFrom === "centre" ? t.hoursCentre : t.hoursOsm}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-ink-700">{t.hoursUnknown}</p>
            )}
          </section>

          {(facts.length > 0 || p.website || p.facebook || p.instagram) && (
            <section className={card}>
              <h2 className="text-xl font-bold text-ink-900">{t.facts}</h2>
              <dl className="mt-3 space-y-3 text-sm">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-ink-500">{k}</dt>
                    <dd className="font-semibold text-ink-900">{v}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-3 text-sm">
                {p.website && (
                  <li>
                    <TrackLink external href={p.website} event={`out:${ev}`} className={underline}>
                      <Globe className="h-4 w-4 text-[#b08a3e]" aria-hidden /> {host(p.website)}
                    </TrackLink>
                  </li>
                )}
                {p.facebook && <li><TrackLink external href={p.facebook} event={`fb:${ev}`} className={underline}>{t.facebook}</TrackLink></li>}
                {p.instagram && <li><TrackLink external href={p.instagram} event={`ig:${ev}`} className={underline}>{t.instagram}</TrackLink></li>}
              </ul>
            </section>
          )}
        </aside>

        <div className="min-w-0 space-y-10 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <section className={`${card} sm:p-8`}>
            <h2 className={h2}>{t.goodsTitle}</h2>
            {p.goods?.length ? (
              <>
                <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {p.goods.map((g) => (
                    <li key={g} className="flex items-start gap-2 font-medium text-ink-900">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#b08a3e]" aria-hidden /> {GOODS[g][lang]}
                    </li>
                  ))}
                </ul>
                {p.checked && <p className="mt-3 text-sm text-ink-500">{t.goodsSource}</p>}
              </>
            ) : (
              !showTip && <p className="mt-3 leading-relaxed text-ink-700">{t.goodsNone}</p>
            )}
            {showTip && (
              <div className="mt-5 rounded-2xl border border-[#eadfc6] bg-[#fdfaf2] p-4">
                <h3 className="font-bold text-ink-900">{t.seen}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-800">
                  {seen.map((g) => <li key={g}>{GOODS[g][lang]}</li>)}
                  {tip.fresh.length > 0 && <li>{t.seenFresh(join([...tip.fresh].sort().map((d) => (lang === "fi" || lang === "pl" ? DAYS[lang][d].toLowerCase() : DAYS[lang][d])), lang))}</li>}
                  {tip.vietnamese && <li>{t.seenVi}</li>}
                  {tip.notes.map((x) => <li key={x} className="break-words">{x}</li>)}
                </ul>
                <p className="mt-2 text-sm text-ink-500">{t.seenOn(fmtDay(tip.day, lang))}</p>
              </div>
            )}
            <TipForm id={p.id} name={name} lang={lang} />
          </section>

          {photos.length > 1 && (
            <section>
              <h2 className={h2}>{t.photos}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {photos.slice(1).map((src, i) => (
                  <li key={src} className="aspect-[4/3] overflow-hidden rounded-2xl">
                    <StorePhoto src={src} alt={t.photoAlt(name, i + 2)} name={name} countries={p.countries} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {photos.length > 0 && <p className={`text-sm text-ink-500 ${photos.length > 1 ? "!mt-3" : ""}`}>{t.photoCredit(host(p.website ?? photos[0]))}{p.chainPhotos && ` ${t.chainPhotos}`}</p>}

          <SalonArticle sections={sections} faq={faq} faqTitle={t.faq} />

          {videos && <ChannelVideos id={ev} lang={lang} from={videos} />}

          {p.facebook && p.fbEmbed && (
            <section>
              <h2 className={h2}>{t.fbTitle}</h2>
              <FacebookPage id={ev} name={name} href={p.facebook} lang={lang} />
            </section>
          )}
          <SalonReviews id={shopReviewId(p.id)} name={name} lang={lang} />
        </div>

        <aside className="min-w-0 space-y-6 lg:col-start-2 lg:row-start-2">
          <div className="h-72 overflow-hidden rounded-3xl border border-ink-100">
            <PlaceMap pins={pins} focus={p.id} lang={lang} region={region.food.id} />
          </div>
          {p.approx && <p className="!mt-2 text-sm text-ink-600">{t.approx}</p>}

          <section className="rounded-3xl bg-primary-800 p-6 text-white">
            <h2 className="text-xl font-bold">{t.ownerTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{t.ownerText}</p>
            <OwnerForm id={shopReviewId(p.id)} name={name} lang={lang} text={t.owner} button={t.ownerButton} />
          </section>

          <section className="text-sm leading-relaxed text-ink-500">
            <p className="flex items-start gap-2">
              {p.checked && <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#b08a3e]" aria-hidden />}
              <span>{p.checked ? t.checkedOn(fmtDay(p.checked, lang)) : t.unchecked(fmtDay(region.day, lang))}</span>
            </p>
            {sources.length > 0 && (
              <p className="mt-2 break-words">
                {t.source}:{" "}
                {sources.map((s, i) => (
                  <span key={s}>
                    {i > 0 && ", "}
                    <a href={s} target="_blank" rel="noopener nofollow" className="underline underline-offset-4">{s.includes("openstreetmap.org") ? "OpenStreetMap" : host(s)}</a>
                  </span>
                ))}
                . {p.osm && t.osm}
              </p>
            )}
            <ReportClosed id={shopReviewId(p.id)} name={name} lang={lang} />
          </section>
        </aside>

        <NearRestaurants near={nearFood} lang={lang} />
        <NearStores at={p} lang={lang} not={p.id} region={region} />
      </div>
    </div>
  );
}
