// One place's page: what it sells, hours, prices and student discount where a source says so, a
// short introduction, reviews, places nearby, the owner's form and "this place has closed".
import { BadgeCheck, Check, Globe, MapPin, Navigation, Phone, ShoppingCart } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FleaPhoto } from "@/components/flea/flea-photo";
import { NearFleas } from "@/components/flea/near-fleas";
import { ReportClosed } from "@/components/listings/report-closed";
import { SalonArticle } from "@/components/listings/salon-article";
import { SalonReviews } from "@/components/listings/salon-reviews";
import { TrackLink } from "@/components/listings/track-link";
import { LiveOpenBadge } from "@/components/restaurants/open-badge";
import { OwnerForm } from "@/components/restaurants/owner-form";
import { PlaceMap } from "@/components/restaurants/place-map";
import { fleaArticle } from "@/lib/flea/article";
import { FLEA_MIN_CITY, currentOffer, loadFleas } from "@/lib/flea/data";
import { KINDS, THINGS, cityName } from "@/lib/flea/names";
import { FLEA } from "@/lib/flea/strings";
import { onMap, FLEA_BASE, FLEA_DAY, fleaEventId, fleaName, fleaPath, fleaReviewId, type Flea, type Lang } from "@/lib/flea/types";
import { around } from "@/lib/groceries/data";
import { prisma } from "@/lib/prisma";
import { showHours } from "@/lib/restaurants/article";
import { groupHours } from "@/lib/restaurants/hours";
import { DAYS } from "@/lib/restaurants/strings";
import { fmtDay, osmUrl } from "@/lib/restaurants/types";
import { faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";

const SCHEMA_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const host = (u: string) => new URL(u).host.replace(/^www\./, "");

export async function FleaProfile({ p, lang }: { p: Flea; lang: Lang }) {
  const t = FLEA[lang];
  const [all, rating] = await Promise.all([
    loadFleas(),
    prisma.listingReview
      .aggregate({ where: { listingId: fleaReviewId(p.id), status: "VISIBLE", parentId: null, rating: { not: null } }, _avg: { rating: true }, _count: { rating: true } })
      .catch(() => null),
  ]);
  const near = onMap(p) ? around(all.filter(onMap).filter((s) => s.id !== p.id), p, 10, 8) : [];
  const cityPage = all.filter((s) => s.city === p.city).length >= FLEA_MIN_CITY;
  const name = fleaName(p);
  const offer = currentOffer(p);
  const { sections, faq } = fleaArticle(p, lang, cityPage);
  const url = localizedUrl(lang, fleaPath(p));
  const ev = fleaEventId(p.id);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.address ? `${p.name}, ${p.address}` : `${p.lat},${p.lng}`)}`;
  const special = (p.special ?? []).filter(([d]) => d >= new Date().toISOString().slice(0, 10));
  const photos = p.photos ?? [];
  const cityHref = cityPage ? `${FLEA_BASE}/${p.city}` : `${FLEA_BASE}?city=${p.city}`;
  const crumbs: [string, string][] = [[t.hub, FLEA_BASE], [cityName(p.city), cityHref]];
  // One link per website: several pages of one site would show the same name again and again.
  const sources = [...(p.sources ?? []), ...(p.osm ? [osmUrl(p.osm)] : [])].filter((s, i, all) => all.findIndex((o) => host(o) === host(s)) === i);
  const postcode = p.address?.match(/\b\d{5}\b/)?.[0];

  const ld = [
    {
      "@context": "https://schema.org", "@type": p.kind === "market" ? "LocalBusiness" : "Store", "@id": url, name, url,
      address: { "@type": "PostalAddress", ...(p.address ? { streetAddress: p.address.split(",")[0] } : {}), ...(postcode ? { postalCode: postcode } : {}), addressLocality: cityName(p.city), addressCountry: "FI" },
      ...(onMap(p) ? { geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } } : {}),
      hasMap: directions,
      ...(p.story ? { description: p.story[lang] } : {}),
      ...(p.phone ? { telephone: p.phone } : {}),
      ...(photos.length ? { image: photos } : {}),
      ...(p.since ? { foundingDate: String(p.since) } : {}),
      sameAs: [p.website, p.facebook, p.instagram, p.osm && osmUrl(p.osm)].filter(Boolean),
      ...(p.goods?.length ? { makesOffer: p.goods.map((g) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: THINGS[g][lang] } })) } : {}),
      ...(p.hours ? { openingHoursSpecification: p.hours.flatMap((h, i) => h.split(",").filter(Boolean).map((x) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${SCHEMA_DAYS[i]}`, opens: x.trim().split("-")[0], closes: x.trim().split("-")[1].replace("24:00", "23:59") }))) } : {}),
      ...(rating?._count.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: Number(rating._avg.rating!.toFixed(1)), reviewCount: rating._count.rating } } : {}),
    },
    ...(faq.length ? [faqJsonLd(faq.map((f) => [f.q, f.a] as const))] : []),
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [[t.home, ""] as [string, string], [t.hub, FLEA_BASE] as [string, string], ...(cityPage ? [[cityName(p.city), cityHref] as [string, string]] : []), [name, fleaPath(p)] as [string, string]].map(([n, path], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: localizedUrl(lang, path) })) },
  ];
  const gold = "inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#e8d3a6] px-5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]";
  const line = "inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/35 px-5 text-sm font-bold text-white hover:bg-white/10";
  const card = "rounded-3xl border border-ink-100 bg-white p-6";
  const h2 = "text-2xl font-extrabold tracking-tight text-ink-900";
  const underline = "inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink-900 underline decoration-[#e8d3a6] decoration-2 underline-offset-4";
  const facts = (
    [
      [t.type, KINDS[p.kind].name[lang]],
      p.season && [t.season, p.season[lang]],
      p.student && [t.student, p.student[lang]],
      offer && [t.offer, offer[lang]],
      p.price && [t.price, p.price[lang]],
      p.phone && [t.phone, p.phone],
      p.since && [t.since, String(p.since)],
    ] as (false | undefined | 0 | "" | [string, string])[]
  ).filter((x): x is [string, string] => !!x);
  const pins = [
    ...[p].filter(onMap).map((p) => ({ id: p.id, slug: p.slug, city: p.city, name, countries: [], lat: p.lat, lng: p.lng, address: p.address, href: fleaPath(p), sub: KINDS[p.kind].name[lang], label: t.details })),
    ...near.map(({ place: s }) => ({ id: s.id, slug: s.slug, city: s.city, name: fleaName(s), countries: [], lat: s.lat, lng: s.lng, address: s.address, href: fleaPath(s), sub: KINDS[s.kind].name[lang], label: t.details })),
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
            <p className="mt-2 text-lg font-medium text-[#e8d3a6]">{KINDS[p.kind].name[lang]}</p>
            <p className="mt-3 flex items-start gap-2 text-white/85">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              {p.address ?? cityName(p.city)}
            </p>
            {p.season ? (
              <p className="mt-3 text-sm font-medium text-white">{p.season[lang]}</p>
            ) : p.hours && (
              <div className="mt-3">
                <LiveOpenBadge place={{ hours: p.hours, special: p.special }} lang={lang} light holiday={t.holiday} />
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
            <FleaPhoto eager src={photos[0]} alt={t.photoAlt(name, 1)} name={name} kind={p.kind} lang={lang} />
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
                  {groupHours(p.hours).map(([a, b, h]) => (
                    <div key={a} className="flex justify-between gap-4 py-2">
                      <dt className="text-ink-700">{a === b ? DAYS[lang][a] : `${DAYS[lang][a]} – ${lang === "fi" ? DAYS[lang][b].toLowerCase() : DAYS[lang][b]}`}</dt>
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
                <p className="mt-3 text-sm text-ink-500">{p.hoursFrom === "site" && p.checked ? t.hoursSite(fmtDay(p.checked, lang)) : t.hoursOsm}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-ink-700">{t.hoursUnknown}</p>
            )}
          </section>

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
                {p.facebook && <li><TrackLink external href={p.facebook} event={`fb:${ev}`} className={underline}>Facebook</TrackLink></li>}
                {p.instagram && <li><TrackLink external href={p.instagram} event={`ig:${ev}`} className={underline}>Instagram</TrackLink></li>}
              </ul>
            </section>
        </aside>

        <div className="min-w-0 space-y-10 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          {!!p.goods?.length && (
            <section className={`${card} sm:p-8`}>
              <h2 className={h2}>{t.goodsTitle}</h2>
              <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {p.goods.map((g) => (
                  <li key={g} className="flex items-start gap-2 font-medium text-ink-900">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#b08a3e]" aria-hidden /> {THINGS[g][lang]}
                  </li>
                ))}
              </ul>
              {p.checked && <p className="mt-3 text-sm text-ink-500">{t.goodsSource}</p>}
            </section>
          )}

          {photos.length > 1 && (
            <section>
              <h2 className={h2}>{t.photos}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {photos.slice(1).map((src, i) => (
                  <li key={src} className="aspect-[4/3] overflow-hidden rounded-2xl">
                    <FleaPhoto src={src} alt={t.photoAlt(name, i + 2)} name={name} kind={p.kind} lang={lang} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {photos.length > 0 && <p className={`text-sm text-ink-500 ${photos.length > 1 ? "!mt-3" : ""}`}>{t.photoCredit(host(p.website ?? photos[0]))}{p.chainPhotos && ` ${t.chainPhotos}`}</p>}

          <SalonArticle sections={sections} faq={faq} faqTitle={t.faq} />

          <SalonReviews id={fleaReviewId(p.id)} name={name} lang={lang} />
        </div>

        <aside className="min-w-0 space-y-6 lg:col-start-2 lg:row-start-2">
          {onMap(p) && (
            <div className="h-72 overflow-hidden rounded-3xl border border-ink-100">
              <PlaceMap pins={pins} focus={p.id} lang={lang} />
            </div>
          )}

          <section className="rounded-3xl bg-primary-800 p-6 text-white">
            <h2 className="text-xl font-bold">{t.ownerTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{t.ownerText}</p>
            <OwnerForm id={fleaReviewId(p.id)} name={name} lang={lang} text={t.owner} button={t.ownerButton} />
          </section>

          <section className="text-sm leading-relaxed text-ink-500">
            <p className="flex items-start gap-2">
              {p.checked && <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#b08a3e]" aria-hidden />}
              <span>{p.checked ? t.checkedOn(fmtDay(p.checked, lang)) : t.unchecked(fmtDay(FLEA_DAY, lang))}</span>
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
            <ReportClosed id={fleaReviewId(p.id)} name={name} lang={lang} />
          </section>
        </aside>

        {onMap(p) && <NearFleas at={p} lang={lang} not={p.id} />}
      </div>
    </div>
  );
}
