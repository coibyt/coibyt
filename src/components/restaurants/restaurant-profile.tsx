// One restaurant's page: pictures from its own website, what is known about it, a written
// introduction, reviews, the owner's form and "this place has closed".
import { BadgeCheck, CalendarCheck, Globe, MapPin, Navigation, Phone, UtensilsCrossed } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ChannelVideos } from "@/components/listings/channel-videos";
import { FacebookPage } from "@/components/listings/facebook-page";
import { ReportClosed } from "@/components/listings/report-closed";
import { SalonArticle } from "@/components/listings/salon-article";
import { SalonReviews } from "@/components/listings/salon-reviews";
import { TrackLink } from "@/components/listings/track-link";
import { LiveOpenBadge } from "@/components/restaurants/open-badge";
import { OwnerForm } from "@/components/restaurants/owner-form";
import { PlaceMap } from "@/components/restaurants/place-map";
import { RestaurantPhoto } from "@/components/restaurants/restaurant-photo";
import { NearStores } from "@/components/groceries/near-stores";
import { SHOP_REGION_LIST, shopLangIn } from "@/lib/groceries/regions";
import { restaurantLinks } from "@/lib/guide-links";
import { prisma } from "@/lib/prisma";
import { osmHours, restaurantArticle, showHours } from "@/lib/restaurants/article";
import { loadPlaces, nearest } from "@/lib/restaurants/data";
import { groupHours } from "@/lib/restaurants/hours";
import { COUNTRIES, TAGS, cityName, cuisine, districtName } from "@/lib/restaurants/names";
import { regionOf } from "@/lib/restaurants/regions";
import { DAYS, foodText } from "@/lib/restaurants/strings";
import { listTitle, scopePath } from "@/lib/restaurants/titles";
import { auAddress, distance, eventId, fmtDay, foodLang, servesBuffet, money, moneyRange, osmUrl, usesOverture, OVERTURE, placePath, regionBase, reviewId, type FoodLang, type Place } from "@/lib/restaurants/types";
import { vnWords } from "@/lib/restaurants/vietnam-texts";
import { shopVideos } from "@/lib/shop-videos";
import { faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";

const SCHEMA_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const host = (u: string) => new URL(u).host.replace(/^www\./, "");

export async function RestaurantProfile({ p, lang }: { p: Place; lang: FoodLang }) {
  const region = regionOf(p.id);
  const t = foodText(lang, region);
  // This country's part of the grocery guide, if there is one.
  const shops = SHOP_REGION_LIST.find((r) => r.food.id === region.id);
  const base = regionBase(region);
  const city = cityName(p.city, region, lang);
  const places = await loadPlaces(region, region.cityFiles ? p.city : undefined);
  const near = nearest(places, p);
  const { sections, faq } = restaurantArticle(p, lang, near.slice(0, 3));
  sections.push(...(await restaurantLinks(p, region, lang)));
  const videos = shopVideos(p.id);
  const rating = await prisma.listingReview
    .aggregate({ where: { listingId: reviewId(p.id), status: "VISIBLE", parentId: null, rating: { not: null } }, _avg: { rating: true }, _count: { rating: true } })
    .catch(() => null);
  const kind = cuisine(p.countries, lang);
  const c0 = p.countries[0];
  const url = localizedUrl(lang, placePath(p));
  const ev = eventId(p.id);
  const au = auAddress(p.address);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.address ? `${p.name}, ${p.address}` : `${p.lat},${p.lng}`)}`;
  const today = region.day;
  const special = (p.special ?? []).filter(([d]) => d >= new Date().toISOString().slice(0, 10));
  const photos = p.photos ?? [];
  const flags = [
    p.vietnamese && t.vietnamese, servesBuffet(p) && t.buffet, p.groups && t.groups, p.takeaway && t.takeaway, p.delivery && t.delivery, p.catering && t.catering,
    p.tags?.includes("vegan") ? t.vegan : p.tags?.includes("vegetarian") && t.vegetarian, p.kids && t.kids, p.alcohol && t.alcohol, p.halal && vnWords(lang).halal, p.wheelchair && t.wheelchair,
  ].filter((x): x is string => !!x);
  const crumbs: [string, string][] = [[t.home, "/"], [region.path ? listTitle({ region }, lang) : t.hub, base], [city, `${base}/${p.city}`], ...(p.district ? [[districtName(p.city, p.district, lang, region), scopePath({ region, city: p.city, district: p.district })] as [string, string]] : []), [p.name, placePath(p)]];

  const ld = [
    {
      "@context": "https://schema.org", "@type": "Restaurant", "@id": url, name: p.name, url,
      servesCuisine: p.countries.map((c) => COUNTRIES[c].adj.en),
      address: { "@type": "PostalAddress", ...(p.address ? { streetAddress: au?.[1] ?? p.address.split(",")[0] } : {}), ...(p.address?.match(region.postcode) ? { postalCode: p.address.match(region.postcode)![0] } : {}), addressLocality: au?.[2] ?? cityName(p.city, region), ...(au ? { addressRegion: au[3] } : {}), addressCountry: region.id },
      geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
      hasMap: directions,
      ...(p.phone ? { telephone: p.phone } : {}),
      ...(photos.length ? { image: photos } : {}),
      ...(p.mains ? { priceRange: region.currency === "EUR" ? `€${p.mains[0]}–€${p.mains[1]}` : `${p.mains[0]}–${p.mains[1]} ${region.currency}` } : {}),
      ...(p.menu ? { hasMenu: p.menu } : {}),
      ...(p.since ? { foundingDate: String(p.since) } : {}),
      ...(p.booking ? { acceptsReservations: p.booking } : {}),
      sameAs: [p.website, p.facebook, p.instagram, videos?.url, p.osm && osmUrl(p.osm)].filter(Boolean),
      ...(p.hours ? { openingHoursSpecification: p.hours.flatMap((h, i) => h.split(",").filter(Boolean).map((x) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${SCHEMA_DAYS[i]}`, opens: x.trim().split("-")[0], closes: x.trim().split("-")[1].replace("24:00", "23:59") }))) } : {}),
      ...(rating?._count.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: Number(rating._avg.rating!.toFixed(1)), reviewCount: rating._count.rating } } : {}),
    },
    faqJsonLd(faq.map((f) => [f.q, f.a] as const)),
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: localizedUrl(lang, path === "/" ? "" : path) })) },
  ];
  const gold = "inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#e8d3a6] px-5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]";
  const line = "inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/35 px-5 text-sm font-bold text-white hover:bg-white/10";
  const card = "rounded-3xl border border-ink-100 bg-white p-6";
  const out = (href: string, label: string, event: string) => (
    <TrackLink external href={href} event={`${event}:${ev}`} className="inline-flex min-h-[44px] items-center font-semibold text-ink-900 underline decoration-[#e8d3a6] decoration-2 underline-offset-4">
      {label}
    </TrackLink>
  );

  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="relative overflow-hidden bg-primary-800 text-white">
        <div className="container grid gap-8 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
              {crumbs.slice(1, -1).map(([name, path], i) => (
                <span key={path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  <Link href={path} className="py-2 hover:text-white">{name}</Link>
                </span>
              ))}
            </nav>
            <h1 className="mt-2 text-balance break-words text-3xl font-extrabold tracking-tight sm:text-5xl">{p.name}</h1>
            <p className="mt-2 text-lg font-medium text-[#e8d3a6]">{lang === "vi" ? `Món ${kind}` : lang === "pl" ? `Kuchnia ${kind}` : lang === "fr" ? `Cuisine ${kind}` : kind.charAt(0).toUpperCase() + kind.slice(1) + (lang === "de" ? " Küche" : lang === "cs" ? " kuchyně" : "")}</p>
            <p className="mt-3 flex items-start gap-2 text-white/85">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              {p.address ?? city}
            </p>
            <div className="mt-3">
              <LiveOpenBadge place={{ hours: p.hours, special: p.special, city: p.city, area: region.cities[p.city]?.file }} region={region.id} lang={lang} light />
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <TrackLink external href={directions} event={`gmaps:${ev}`} className={gold}>
                <Navigation className="h-4 w-4" aria-hidden /> {t.directions}
              </TrackLink>
              {p.phone && (
                <TrackLink href={`tel:${p.phone.replace(/\s/g, "")}`} event={`tel:${ev}`} className={line}>
                  <Phone className="h-4 w-4" aria-hidden /> {t.call}
                </TrackLink>
              )}
              {p.booking && (
                <TrackLink external href={p.booking} event={`out:${ev}`} className={line}>
                  <CalendarCheck className="h-4 w-4" aria-hidden /> {t.book}
                </TrackLink>
              )}
              {p.menu && (
                <TrackLink external href={p.menu} event={`out:${ev}`} className={line}>
                  <UtensilsCrossed className="h-4 w-4" aria-hidden /> {t.menu}
                </TrackLink>
              )}
            </div>
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-3xl ring-1 ring-[#e8d3a6]/30">
            <RestaurantPhoto eager src={photos[0]} alt={t.photoAlt(p.name, 1)} name={p.name} country={c0} />
          </div>
        </div>
      </header>

      <div className="container grid gap-8 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="min-w-0 space-y-10">
          {photos.length > 1 && (
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.photos}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {photos.slice(1).map((src, i) => (
                  <li key={src} className="aspect-[4/3] overflow-hidden rounded-2xl">
                    <RestaurantPhoto src={src} alt={t.photoAlt(p.name, i + 2)} name={p.name} country={c0} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {photos.length > 0 && p.website && <p className={`text-sm text-ink-500 ${photos.length > 1 ? "!mt-3" : ""}`}>{t.photoCredit(host(p.website))}</p>}

          <SalonArticle sections={sections} faq={faq} faqTitle={t.faq} />
          {(p.mains || p.dishes?.some((d) => d.price != null)) && <p className="!mt-3 text-sm text-ink-500">{t.prices}</p>}

          {videos && <ChannelVideos id={ev} lang={lang} from={videos} />}

          {p.facebook && p.fbEmbed && (
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.fbTitle}</h2>
              <FacebookPage id={ev} name={p.name} href={p.facebook} lang={lang} />
            </section>
          )}

          <SalonReviews id={reviewId(p.id)} name={p.name} lang={lang} />
        </div>

        <aside className="min-w-0 space-y-6">
          <section className={card}>
            <h2 className="text-xl font-bold text-ink-900">{t.hours}</h2>
            {p.hours ? (
              <>
                <dl className="mt-3 divide-y divide-ink-50 text-sm">
                  {groupHours(p.hours).map(([a, b, h]) => (
                    <div key={a} className="flex justify-between gap-4 py-2">
                      <dt className="text-ink-700">{a === b ? DAYS[lang][a] : `${DAYS[lang][a]} – ${["fi", "pl", "fr", "cs"].includes(lang) ? DAYS[lang][b].toLowerCase() : DAYS[lang][b]}`}</dt>
                      <dd className="shrink-0 text-right font-semibold tabular-nums text-ink-900">{h ? showHours(h) : t.closedDay}</dd>
                    </div>
                  ))}
                </dl>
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
                <p className="mt-3 text-sm text-ink-500">{p.hoursFrom === "site" && p.checked ? t.hoursSite(fmtDay(p.checked, lang)) : p.hoursFrom === "social" && p.socialDay ? t.hoursSocial(fmtDay(p.socialDay, lang)) : t.hoursOsm}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-ink-700">{t.unknown}</p>
            )}
          </section>

          <section className={card}>
            <h2 className="text-xl font-bold text-ink-900">{t.facts}</h2>
            <dl className="mt-3 space-y-3 text-sm">
              {(
                [
                  p.mains && [t.price, `${moneyRange(p.mains, lang, region)}`],
                  p.lunch && [p.lunch.buffet ? t.lunchBuffet : t.lunch, [p.lunch.price != null && money(p.lunch.price, lang, region), p.lunch.hours && osmHours(p.lunch.hours, lang)].filter(Boolean).join(", ") || t.yes],
                  p.per100g != null && [t.byWeight, `${money(p.per100g, lang, region)} / 100 g`],
                  p.phone && [t.phone, p.phone],
                ] as (false | 0 | undefined | "" | [string, string])[]
              )
                .filter((x): x is [string, string] => !!x)
                .map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-ink-500">{k}</dt>
                    <dd className="font-semibold text-ink-900">{v}</dd>
                  </div>
                ))}
            </dl>
            {(p.tags || flags.length > 0) && (
              <p className="mt-3 text-sm leading-relaxed text-ink-700">{[...flags, ...(p.tags ?? []).filter((x) => !["buffet", "vegan", "vegetarian"].includes(x)).map((x) => TAGS[x][lang])].join(" · ")}</p>
            )}
            <ul className="mt-3 text-sm">
              {p.website && (
                <li>
                  <TrackLink external href={p.website} event={`out:${ev}`} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink-900 underline decoration-[#e8d3a6] decoration-2 underline-offset-4">
                    <Globe className="h-4 w-4 text-[#b08a3e]" aria-hidden /> {host(p.website)}
                  </TrackLink>
                </li>
              )}
              {p.facebook && <li>{out(p.facebook, t.facebook, "fb")}</li>}
              {p.instagram && <li>{out(p.instagram, t.instagram, "ig")}</li>}
            </ul>
          </section>

          <div className="h-72 overflow-hidden rounded-3xl border border-ink-100">
            <PlaceMap pins={[p, ...near.map((x) => x.place)].map(({ id, slug, city, name, countries, lat, lng, address }) => ({ id, slug, city, name, countries, lat, lng, address }))} focus={p.id} region={region.id} lang={lang} />
          </div>

          <section className="rounded-3xl bg-primary-800 p-6 text-white">
            <h2 className="text-xl font-bold">{t.ownerTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{t.ownerText}</p>
            <OwnerForm id={p.id} name={p.name} lang={lang} />
          </section>

          <section className="text-sm leading-relaxed text-ink-500">
            <p className="flex items-start gap-2">
              {p.checked && <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#b08a3e]" aria-hidden />}
              <span>{p.checked ? t.checkedOn(fmtDay(p.checked, lang)) : (usesOverture(region) ? t.unchecked(fmtDay(today, lang)).replace("OpenStreetMap", lang === "vi" ? "OpenStreetMap và Overture Maps" : "OpenStreetMap and Overture Maps") : t.unchecked(fmtDay(today, lang)))}</span>
            </p>
            <p className="mt-2">
              {t.source}: {p.checked && p.website && <><a href={p.website} target="_blank" rel="noopener" className="underline underline-offset-4">{host(p.website)}</a>, </>}
              {p.osm && <a href={osmUrl(p.osm)} target="_blank" rel="noopener" className="underline underline-offset-4">OpenStreetMap</a>}
              {usesOverture(region) && <>{p.osm && ", "}<a href={OVERTURE} target="_blank" rel="noopener" className="underline underline-offset-4">Overture Maps Foundation</a></>}. {p.osm && t.osm}
            </p>
            <ReportClosed id={reviewId(p.id)} name={p.name} lang={lang} />
          </section>
        </aside>

        {near.length > 0 && (
          <section className="lg:col-span-2">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.similar}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {near.map(({ place, km }) => (
                <li key={place.id} className="grid">
                  <Link href={placePath(place)} className="overflow-hidden rounded-3xl border border-ink-100 bg-white hover:border-[#b08a3e]">
                    <span className="block aspect-[16/10] overflow-hidden">
                      <RestaurantPhoto src={place.photos?.[0]} alt={t.photoAlt(place.name, 1)} name={place.name} country={place.countries[0]} />
                    </span>
                    <span className="block p-4">
                      <span className="block font-bold text-ink-900">{place.name}</span>
                      <span className="block text-sm text-ink-500">{t.away(distance(km, lang))}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {shops && <NearStores at={p} lang={shopLangIn(lang, shops)} region={shops} />}
      </div>
    </div>
  );
}
