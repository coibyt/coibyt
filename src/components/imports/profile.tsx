// One store's page: hours, address and phone from the chain's list, what the chain sells and from
// where, its other branches, stores nearby, reviews, the manager's form and "this store has closed".
import { Check, Globe, MapPin, Navigation, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { KindIcon } from "@/components/imports/kind-icon";
import { LiveOpenBadge } from "@/components/imports/open-badge";
import { ReportClosed } from "@/components/listings/report-closed";
import { ChannelVideos } from "@/components/listings/channel-videos";
import { SalonArticle } from "@/components/listings/salon-article";
import { SalonReviews } from "@/components/listings/salon-reviews";
import { TrackLink } from "@/components/listings/track-link";
import { OwnerForm } from "@/components/restaurants/owner-form";
import { PlaceMap } from "@/components/restaurants/place-map";
import { around } from "@/lib/groceries/data";
import { storeLinks } from "@/lib/guide-links";
import { cityImports } from "@/lib/imports/data";
import { CHAINS, CITIES, GOODS, KINDS, ORIGINS, areaName, goodsText, importName, originsText } from "@/lib/imports/names";
import { IMPORTS } from "@/lib/imports/strings";
import { IMPORT_BASE, IMPORT_DAY, importEventId, importPath, importReviewId, onMap, type ImportStore, type Lang } from "@/lib/imports/types";
import { prisma } from "@/lib/prisma";
import { REGIONS } from "@/lib/restaurants/regions";
import { showHours } from "@/lib/restaurants/article";
import { groupHours } from "@/lib/restaurants/hours";
import { DAYS } from "@/lib/restaurants/strings";
import { distance, fmtDay } from "@/lib/restaurants/types";
import { shopVideos } from "@/lib/shop-videos";
import { faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";

const SCHEMA_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const host = (u: string) => new URL(u).host.replace(/^(www|shop)\./, "");

/** Introduction and questions, put together only from what is known. */
function article(p: ImportStore, lang: Lang) {
  const vi = lang === "vi";
  const c = CHAINS[p.chain], n = importName(p), where = CITIES[p.city];
  const days = p.hours && groupHours(p.hours).map(([a, b, h]) => (a === 0 && b === 6 ? (vi ? `mở cửa mỗi ngày ${showHours(h)}` : `is open every day ${showHours(h)}`) : `${a === b ? DAYS[lang][a] : `${DAYS[lang][a]} – ${DAYS[lang][b]}`} ${showHours(h)}`)).join(", ");
  const paragraphs = [
    vi ? `**${n}** là ${KINDS[c.kind].what.vi} ở khu vực ${areaName(p.area, lang)}, ${where.name.vi}.` : `**${n}** is ${KINDS[c.kind].what.en} in ${areaName(p.area, lang)}, ${where.name.en}.`,
    c.story[lang],
    vi ? `Xem thêm [siêu thị hàng nhập khẩu ${where.in.vi}](${IMPORT_BASE}/${p.city}).` : `See all [imported goods stores ${where.in.en}](${IMPORT_BASE}/${p.city}).`,
  ];
  const faq = [
    { q: vi ? `${n} ở đâu?` : `Where is ${n}?`, a: vi ? `Địa chỉ: ${p.address}.` : `The address is ${p.address}.` },
    ...(days ? [{ q: vi ? `${n} mở cửa mấy giờ?` : `When is ${n} open?`, a: vi ? `Theo trang của chuỗi, cửa hàng ${days.startsWith("mở") ? days : `mở cửa ${days}`}. Ngày lễ, Tết có thể khác.` : `According to the chain's site, it ${days.startsWith("is") ? days : `is open ${days}`}. Hours can differ on holidays and at Tết.` }] : []),
    ...(c.origins.length ? [{ q: vi ? `${c.name} bán hàng của nước nào?` : `Which countries are the goods at ${c.name} from?`, a: vi ? `Trang của chuỗi nêu ${originsText(c.origins, lang)}. Bạn xem nước xuất xứ trên nhãn từng món.` : `The chain's site names ${originsText(c.origins, lang)}. Check the origin on each label.` }] : []),
    ...(c.goods.length ? [{ q: vi ? `${c.name} bán gì?` : `What does ${c.name} sell?`, a: vi ? `Có ${goodsText(c.goods, lang)}.` : `It sells ${goodsText(c.goods, lang)}.` }] : []),
  ];
  return { sections: [{ id: "gioi-thieu", title: vi ? `Giới thiệu ${n}` : `About ${n}`, paragraphs }], faq };
}

export async function ImportProfile({ p, lang }: { p: ImportStore; lang: Lang }) {
  const t = IMPORTS[lang];
  const [all, rating] = await Promise.all([
    cityImports(p.city),
    prisma.listingReview
      .aggregate({ where: { listingId: importReviewId(p.id), status: "VISIBLE", parentId: null, rating: { not: null } }, _avg: { rating: true }, _count: { rating: true } })
      .catch(() => null),
  ]);
  const others = all.filter((s) => s.id !== p.id);
  const near = onMap(p) ? around(others.filter(onMap), p, 10, 8) : [];
  // Branches in the same district first.
  const siblings = others.filter((s) => s.chain === p.chain).sort((a, b) => Number(b.area === p.area) - Number(a.area === p.area)).slice(0, 6);
  const c = CHAINS[p.chain], name = importName(p), where = CITIES[p.city], area = areaName(p.area, lang);
  const { sections, faq } = article(p, lang);
  const related = await storeLinks(REGIONS.VN, p.city, lang);
  const videos = shopVideos(`import:${p.chain}`);
  const url = localizedUrl(lang, importPath(p));
  const ev = importEventId(p.id);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${c.name}, ${p.address}`)}`;
  const crumbs: [string, string][] = [[t.hub, IMPORT_BASE], [where.name[lang], `${IMPORT_BASE}/${p.city}`]];
  const ld = [
    {
      "@context": "https://schema.org", "@type": c.kind === "japanese" ? "Store" : "GroceryStore", "@id": url, name, url,
      address: { "@type": "PostalAddress", streetAddress: p.address, addressLocality: where.name.en, addressCountry: "VN" },
      // An approximate position isn't given to search engines.
      ...(onMap(p) && !p.approx ? { geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } } : {}),
      hasMap: directions, description: c.story[lang], sameAs: [c.website], brand: { "@type": "Brand", name: c.name },
      ...(p.phone ? { telephone: p.phone } : {}),
      ...(p.hours ? { openingHoursSpecification: p.hours.map((h, i) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${SCHEMA_DAYS[i]}`, opens: h.split("-")[0], closes: h.split("-")[1].replace("24:00", "23:59") })) } : {}),
      ...(rating?._count.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: Number(rating._avg.rating!.toFixed(1)), reviewCount: rating._count.rating } } : {}),
    },
    faqJsonLd(faq.map((f) => [f.q, f.a] as const)),
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [[t.home, ""], ...crumbs, [name, importPath(p)]].map(([n, path], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: localizedUrl(lang, path) })) },
  ];
  const line = "inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/35 px-5 text-sm font-bold text-white hover:bg-white/10";
  const card = "rounded-3xl border border-ink-100 bg-white p-6";
  const h2 = "text-2xl font-extrabold tracking-tight text-ink-900";
  const facts: [string, string][] = [[t.type, KINDS[c.kind].name[lang]], [t.chainFact, c.name], [t.areaFact, `${area} (${t.oldName})`], ...(p.phone ? [[t.phone, p.phone] as [string, string]] : [])];
  const pin = (s: ImportStore & { lat: number; lng: number }) => ({ id: s.id, slug: s.id, city: s.city, name: importName(s), countries: [], lat: s.lat, lng: s.lng, address: s.address, href: importPath(s), sub: KINDS[CHAINS[s.chain].kind].name[lang], label: t.details });
  const storeLink = (s: ImportStore, note: string) => (
    <Link href={importPath(s)} prefetch={false} className="flex min-w-0 items-start gap-3 rounded-2xl border border-ink-100 bg-white p-4 hover:border-[#b08a3e]">
      <KindIcon kind={CHAINS[s.chain].kind} className="mt-0.5 h-5 w-5 shrink-0 text-[#b08a3e]" />
      <span className="min-w-0">
        <span className="block break-words font-bold text-ink-900">{importName(s)}</span>
        <span className="block break-words text-sm text-ink-600">{note}</span>
      </span>
    </Link>
  );

  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="relative overflow-hidden bg-primary-800 text-white">
        <KindIcon kind={c.kind} className="pointer-events-none absolute -right-6 top-1/2 hidden h-72 w-72 -translate-y-1/2 text-[#e8d3a6]/10 md:block" />
        <div className="container relative py-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
            {crumbs.map(([n, path], i) => (
              <span key={path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                <Link href={path} className="py-2 hover:text-white">{n}</Link>
              </span>
            ))}
          </nav>
          <h1 className="mt-2 max-w-3xl text-balance break-words text-3xl font-extrabold tracking-tight sm:text-5xl">{name}</h1>
          <p className="mt-2 text-lg font-medium text-[#e8d3a6]">{KINDS[c.kind].name[lang]}</p>
          <p className="mt-3 flex max-w-2xl items-start gap-2 text-white/85">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <span className="min-w-0 break-words">{p.address}</span>
          </p>
          {p.hours && (
            <div className="mt-3">
              <LiveOpenBadge hours={p.hours} lang={lang} light />
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <TrackLink external href={directions} event={`gmaps:${ev}`} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#e8d3a6] px-5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]">
              <Navigation className="h-4 w-4" aria-hidden /> {t.directions}
            </TrackLink>
            {p.phone && (
              <TrackLink href={`tel:${p.phone.replace(/\s/g, "")}`} event={`tel:${ev}`} className={line}>
                <Phone className="h-4 w-4" aria-hidden /> {t.call}
              </TrackLink>
            )}
            <TrackLink external href={c.website} event={`out:${ev}`} className={line}>
              <Globe className="h-4 w-4" aria-hidden /> {t.website}
            </TrackLink>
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
                      <dt className="text-ink-700">{a === b ? DAYS[lang][a] : `${DAYS[lang][a]} – ${DAYS[lang][b]}`}</dt>
                      <dd className="shrink-0 text-right font-semibold tabular-nums text-ink-900">{showHours(h)}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-sm text-ink-500">{t.hoursSite(fmtDay(IMPORT_DAY, lang))}</p>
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
          </section>
        </aside>

        <div className="min-w-0 space-y-10 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <section className={`${card} sm:p-8`}>
            <h2 className={h2}>{t.originTitle}</h2>
            {c.origins.length ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.origins.map((o) => <li key={o} className="rounded-full bg-[#fdfaf2] px-3.5 py-1.5 text-sm font-semibold text-ink-900 ring-1 ring-[#eadfc6]">{ORIGINS[o][lang]}</li>)}
              </ul>
            ) : (
              <p className="mt-2 text-ink-700">{t.originUnknown}</p>
            )}
            {c.goods.length > 0 && (
              <>
                <h2 className={`mt-8 ${h2}`}>{t.goodsTitle}</h2>
                <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {c.goods.map((g) => (
                    <li key={g} className="flex items-start gap-2 font-medium text-ink-900">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#b08a3e]" aria-hidden /> {GOODS[g][lang]}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              {t.chainNote} {t.notGuarantee}{" "}
              <Link href={`${IMPORT_BASE}#nhan-phu`} className="font-semibold text-ink-900 underline decoration-[#e8d3a6] decoration-2 underline-offset-4">{t.guideLink}</Link>
            </p>
          </section>

          <SalonArticle sections={[...sections, ...related]} faq={faq} faqTitle={t.faq} />
          {videos && <ChannelVideos id={ev} lang={lang} from={videos} />}

          {siblings.length > 0 && (
            <section>
              <h2 className={h2}>{t.siblings(c.name, where.in[lang])}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {siblings.map((s) => <li key={s.id} className="grid min-w-0">{storeLink(s, s.address.split("; ")[0])}</li>)}
              </ul>
            </section>
          )}

          <SalonReviews id={importReviewId(p.id)} name={name} lang={lang} />
        </div>

        <aside className="min-w-0 space-y-6 lg:col-start-2 lg:row-start-2">
          <div>
            {onMap(p) && (
              <div className="h-72 overflow-hidden rounded-3xl border border-ink-100">
                <PlaceMap pins={[pin(p), ...near.map(({ place }) => pin(place))]} focus={p.id} lang={lang} />
              </div>
            )}
            {(!onMap(p) || p.approx) && <p className={`text-sm text-ink-600 ${onMap(p) ? "mt-2" : ""}`}>{p.approx ? t.approx : t.noMap}</p>}
          </div>

          <section className="rounded-3xl bg-primary-800 p-6 text-white">
            <h2 className="text-xl font-bold">{t.ownerTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{t.ownerText}</p>
            <OwnerForm id={importReviewId(p.id)} name={name} lang={lang} text={t.owner} button={t.ownerButton} />
          </section>

          <section className="text-sm leading-relaxed text-ink-500">
            <p>{t.checkedOn(fmtDay(IMPORT_DAY, lang))}</p>
            <p className="mt-2 break-words">
              {t.sources}: <a href={p.source} target="_blank" rel="noopener nofollow" className="underline underline-offset-4">{host(p.source)}</a>
              {p.osm && <>, <a href={`https://www.openstreetmap.org/${p.osm}`} target="_blank" rel="noopener nofollow" className="underline underline-offset-4">OpenStreetMap</a>. {t.osm}</>}
            </p>
            <ReportClosed id={importReviewId(p.id)} name={name} lang={lang} />
          </section>
        </aside>

        {near.length > 0 && (
          <section className="lg:col-span-2">
            <h2 className={h2}>{t.nearby}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {near.slice(0, 4).map(({ place: s, km }) => (
                <li key={s.id} className="grid min-w-0">{storeLink(s, `${p.approx || s.approx ? "≈ " : ""}${t.away(distance(km, lang))}`)}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
