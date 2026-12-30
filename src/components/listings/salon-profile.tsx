// A directory salon's own page on VaraaAi (/fi/salonki/<id>, /tiem/<id>):
// details and prices from the salon's own pages, the map, and — when the
// salon's booking page allows being framed — that booking page right here,
// clearly labelled as the salon's own system, with "open in a new tab" always
// next to it. Chat links (Zalo, Messenger) and pages that refuse framing get
// a button instead.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { alternatesFor, faqJsonLd, jsonLd, localizedUrl, metaDescription, SEO_LOCALES } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { LinkedSalonBooking } from "@/components/claims/linked-salon";
import { claimPath } from "@/lib/claims/code";
import { claimOf } from "@/lib/claims/public";
import { CLAIM } from "@/lib/claims/strings";
import { SalonPhoto } from "@/components/listings/salon-photo";
import { SalonArticle } from "@/components/listings/salon-article";
import { ARTICLE_STRINGS, salonArticle } from "@/lib/listings/article";
import salonPhotos from "@/content/salon-photos.json";
import { ogImage } from "@/lib/og-image";
import { TrackLink } from "@/components/listings/track-link";
import { ChatButton } from "@/components/listings/chat-button";
import { ChannelVideos } from "@/components/listings/channel-videos";
import { salonVideos } from "@/lib/listings/salon-videos";
import { SalonPages, type SalonPage } from "@/components/listings/salon-pages";
import { ReportClosed } from "@/components/listings/report-closed";
import { SalonReviews } from "@/components/listings/salon-reviews";
import { SalonActions } from "@/components/listings/salon-actions";
import { SalonStats } from "@/components/listings/salon-stats";
import { BookingMessage } from "@/components/listings/booking-message";
import { BookAgainReminder } from "@/components/listings/book-again-reminder";
import { SalonVisit } from "@/components/listings/salon-visit";
import { messageProps } from "@/lib/listings/message";
import { lowestPrices } from "@/lib/listings/lowest-prices";
import { priceChanges, salonFacts } from "@/lib/listings/visit";
import { VISIT } from "@/lib/listings/visit-strings";
import siteEmbeds from "@/content/salon-site-embeds.json";
import facebookEmbeds from "@/content/facebook-embeds.json";
import { DirectoryMap } from "@/components/listings/directory-map";
import { varaaaiMapBusinesses } from "@/lib/listings/varaaai-map";
import {
  fullPrices,
  LISTING_STRINGS,
  FROM_LABEL,
  MARKETS,
  countryOf,
  directorySeo,
  PLATFORM_NAME,
  PROFILE_STRINGS,
  REFERENCE_STRINGS,
  chatLink,
  ownWebsite,
  referencePrice,
  socialPages,
  findListing,
  fmtDate,
  fmtMoney,
  bannerFor,
  mapFocus,
  isDirectoryLocale,
  langOf,
  nearbyListings,
  pagePath,
  placeName,
  profilePath,
  serviceName,
  type Lang,
  type MarketId,
} from "@/lib/listings";

// What Facebook lets each salon's page show in a frame (tools/fb_apply.py): its posts, or
// only a blank box or a name card that leads away from here. Those get no tab.
const FB_POSTS = new Set<string>(facebookEmbeds.posts);
const FB_NONE = new Set<string>(facebookEmbeds.none);

/** Shown when the map point isn't at the salon's door. */
const APPROX = {
  vi: { street: "Vị trí gần đúng trên đường này. Hãy xem số nhà ở địa chỉ.", area: "Chưa có vị trí của tiệm này trên bản đồ. Hãy xem địa chỉ." },
  en: { street: "Approximate: the pin shows the street. See the address for the number.", area: "This salon isn't on the map yet. See the address." },
  fi: { street: "Likimääräinen sijainti kadulla. Tarkista numero osoitteesta.", area: "Salonki ei ole vielä kartalla. Katso osoite." },
  de: { street: "Ungefähre Lage: Die Nadel zeigt die Straße. Die Hausnummer steht in der Adresse.", area: "Dieser Salon ist noch nicht auf der Karte. Bitte beachten Sie die Adresse." },
  pl: { street: "Położenie przybliżone: pinezka wskazuje ulicę. Numer znajdziesz w adresie.", area: "Tego salonu nie ma jeszcze na mapie. Sprawdź adres." }, cs: { street: "Přibližná poloha: špendlík ukazuje ulici. Číslo domu najdete v adrese.", area: "Tento salon ještě není na mapě. Podívejte se na adresu." }, th: { street: "ตำแหน่งโดยประมาณ: หมุดชี้ที่ถนน ดูเลขที่ร้านได้ในที่อยู่", area: "ร้านนี้ยังไม่มีบนแผนที่ กรุณาดูที่อยู่" }, ja: { street: "おおよその位置です。ピンは通りを示しています。番地は住所でご確認ください。", area: "このサロンはまだ地図に掲載されていません。住所をご確認ください。" },
} as const;

export type ProfileParams = Promise<{ locale: string; id: string }>;

/** Owners in every country but Vietnam can ask for changes or removal without an account. */
const CHANGE: Record<Lang, string> = {
  vi: "Yêu cầu sửa hoặc xóa thông tin của tiệm",
  en: "Ask us to change or remove this information",
  fi: "Pyydä muuttamaan tai poistamaan nämä tiedot",
  de: "Angaben ändern oder löschen lassen",
  pl: "Poproś o zmianę lub usunięcie tych danych", cs: "Požádat o změnu nebo smazání údajů", th: "ขอแก้ไขหรือลบข้อมูลของร้าน", ja: "掲載情報の変更・削除を依頼する",
};

function load(marketId: MarketId, p: { locale: string; id: string }) {
  if (!isDirectoryLocale(p.locale)) return null;
  const m = MARKETS[marketId];
  const l = findListing(m, p.id);
  return l ? { m, l, lang: langOf(p.locale) } : null;
}

export async function profileMetadata(marketId: MarketId, params: ProfileParams): Promise<Metadata> {
  const p = await params;
  const d = load(marketId, p);
  if (!d) return {};
  const { m, l, lang } = d;
  const title = PROFILE_STRINGS[lang].title(l.name);
  const services = l.services.map((s) => serviceName(m, s, lang)).join(", ");
  const amounts = fullPrices(l).map((x) => x.amount);
  const from = !amounts.length ? "" : lang === "ja" ? `料金は${fmtMoney(Math.min(...amounts), m.currency, lang)}から。` : ` ${lang === "fi" ? "Alk." : lang === "en" ? "From" : lang === "de" ? "Ab" : lang === "pl" ? "Od" : lang === "cs" ? "Od" : lang === "th" ? "เริ่มต้น" : "Từ"} ${fmtMoney(Math.min(...amounts), m.currency, lang)}.`;
  const description = metaDescription(lang === "ja" ? `${l.name}(${services})。${l.address}。${from}` : `${l.name}, ${l.address}. ${services}.${from}`);
  const path = profilePath(m, l.id);
  // Once the owner has linked their VaraaAi salon, /b/… is this salon's page for Google.
  const { salon } = await claimOf(l.id);
  const seo = directorySeo(m, path, p.locale);
  return {
    title: { absolute: title },
    description,
    ...seo,
    ...(salon ? { alternates: { canonical: localizedUrl(p.locale, `/b/${salon.slug}`) } } : {}),
    openGraph: { title, description, url: localizedUrl(p.locale, path), siteName: "VaraaAi", type: "website", images: [ogImage(p.locale)] },
  };
}

const WEEKDAY = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const OPEN_DATA = {
  vi: "Tiệm này chưa nhận lịch qua VaraaAi. Thông tin từ dữ liệu mở Overture Maps.",
  en: "This salon doesn't take bookings through VaraaAi yet. The details come from Overture Maps open data.",
  fi: "Tämä salonki ei vielä ota varauksia VaraaAin kautta. Tiedot ovat avoimesta Overture Maps -aineistosta.",
  de: "Dieser Salon nimmt noch keine Buchungen über VaraaAi an. Die Angaben stammen aus den offenen Daten von Overture Maps.",
  pl: "Ten salon nie przyjmuje jeszcze rezerwacji przez VaraaAi. Dane pochodzą z otwartego zbioru Overture Maps.", cs: "Salon zatím nepřijímá rezervace přes VaraaAi. Údaje pocházejí z otevřených dat Overture Maps.", th: "ร้านนี้ยังไม่รับจองผ่าน VaraaAi ข้อมูลมาจากข้อมูลเปิดของ Overture Maps", ja: "このサロンはまだVaraaAiでの予約に対応していません。情報はOverture Mapsのオープンデータに基づきます。",
} as const;

const PHONE_OR_FACEBOOK = {
  vi: "Tiệm chưa có đặt lịch online. Hãy gọi điện hoặc nhắn tin cho tiệm trên Facebook.",
  en: "The salon has no online booking. Call it or message it on Facebook.",
  fi: "Salongilla ei ole verkkovarausta. Soita tai lähetä viesti Facebookissa.",
  de: "Der Salon hat keine Online-Buchung. Rufen Sie an oder schreiben Sie ihm auf Facebook.",
  pl: "Salon nie ma rezerwacji online. Zadzwoń lub napisz do niego na Facebooku.", cs: "Salon nemá online rezervaci. Zavolejte nebo mu napište na Facebooku.", th: "ร้านยังไม่มีระบบจองออนไลน์ กรุณาโทรหรือส่งข้อความถึงร้านทาง Facebook", ja: "オンライン予約はありません。お電話またはFacebookでサロンへお問い合わせください。",
} as const;

// For a salon whose only page is on Facebook.
const FACEBOOK_ONLY = {
  vi: "Tiệm chưa có đặt lịch online. Hãy nhắn tin cho tiệm trên Facebook.",
  en: "The salon has no online booking. Message it on Facebook.",
  fi: "Salongilla ei ole verkkovarausta. Lähetä salongille viesti Facebookissa.",
  de: "Der Salon hat keine Online-Buchung. Schreiben Sie ihm auf Facebook.",
  pl: "Salon nie ma rezerwacji online. Napisz do niego na Facebooku.", cs: "Salon nemá online rezervaci. Napište mu na Facebooku.", th: "ร้านยังไม่มีระบบจองออนไลน์ กรุณาส่งข้อความถึงร้านทาง Facebook", ja: "オンライン予約はありません。Facebookでサロンへお問い合わせください。",
} as const;

const SEE_WEBSITE = {
  vi: "Xem cách đặt lịch trên website của tiệm, hoặc liên hệ trực tiếp với tiệm.",
  en: "See how to book on the salon's website, or contact the salon directly.",
  fi: "Katso varausohjeet salongin verkkosivuilta tai ota yhteyttä suoraan salonkiin.",
  de: "Wie Sie buchen, steht auf der Website des Salons. Oder wenden Sie sich direkt an den Salon.",
  pl: "Jak umówić wizytę, sprawdzisz na stronie salonu. Możesz też skontaktować się z nim bezpośrednio.", cs: "Jak se objednat, najdete na webu salonu. Můžete se na něj obrátit i přímo.", th: "ดูวิธีจองได้ที่เว็บไซต์ของร้าน หรือติดต่อร้านโดยตรง", ja: "予約方法はサロンの公式サイトでご確認いただくか、サロンへ直接お問い合わせください。",
} as const;

export async function SalonProfile({ marketId, params }: { marketId: MarketId; params: ProfileParams }) {
  const p = await params;
  const d = load(marketId, p);
  if (!d) notFound();
  const { m, l, lang } = d;
  const t = PROFILE_STRINGS[lang];
  const s = LISTING_STRINGS[lang];
  const platform = l.bookingPlatform && PLATFORM_NAME[l.bookingPlatform] ? PLATFORM_NAME[l.bookingPlatform] : null;
  const nearby = nearbyListings(m, l);
  const area = placeName(m, l.area, lang);
  const firstService = l.services[0];
  const c = CLAIM[lang].page;
  const [{ claimed, salon }, mapOwn, reviewRows] = await Promise.all([
    claimOf(l.id),
    varaaaiMapBusinesses(m, null),
    prisma.listingReview.findMany({ where: { listingId: l.id, parentId: null, status: "VISIBLE" }, select: { rating: true } }).catch(() => []),
  ]);
  const rated = reviewRows.filter((x) => typeof x.rating === "number");
  const article = salonArticle(m, l, lang, {
    reviews: { count: rated.length, average: rated.length ? rated.reduce((a, x) => a + (x.rating ?? 0), 0) / rated.length : 0 },
  });
  const photo = (salonPhotos as Record<string, string>)[l.id];

  // The salon's own pages, shown in tabs. A website already shown above for booking isn't repeated.
  const videos = salonVideos(l.id);
  const site = ownWebsite(l);
  const pages: SalonPage[] = [
    ...(l.facebook && !FB_NONE.has(l.id) && !l.facebookCompact
      ? [{ app: "facebook" as const, href: l.facebook, headerOnly: l.openData && !FB_POSTS.has(l.id) }]
      : []),
    ...socialPages(l).map((x) => ({ app: x.app, href: x.href, src: x.embed })),
    ...(site && (salon || site !== l.bookingUrl) ? [{ app: "website" as const, href: site, src: (siteEmbeds as Record<string, string>)[l.id] }] : []),
  ];

  // The salon's own system on VaraaAi has the current hours, prices and booking.
  const facts = salon ? null : salonFacts(l.id);
  const changes = salon ? [] : priceChanges(l.id);
  const message = salon ? null : messageProps(m, l, lang);
  const v = VISIT[lang];
  const amounts = fullPrices(l).map((x) => x.amount);

  const structured = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: l.name,
    url: localizedUrl(p.locale, profilePath(m, l.id)),
    ...(l.website ? { sameAs: [l.website] } : {}),
    address: { "@type": "PostalAddress", streetAddress: l.address, addressCountry: countryOf(m) },
    ...(typeof l.lat === "number" && typeof l.lng === "number" && !l.approx ? { geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng } } : {}),
    ...(l.phone ? { telephone: l.phone } : {}),
    ...(photo ? { image: photo } : {}),
    ...(amounts.length > 1 && Math.max(...amounts) > Math.min(...amounts) ? { priceRange: `${fmtMoney(Math.min(...amounts), m.currency, lang)}–${fmtMoney(Math.max(...amounts), m.currency, lang)}` } : {}),
    ...(facts?.hours
      ? {
          openingHoursSpecification: facts.hours.flatMap((h, i) =>
            h && h !== "x" ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${WEEKDAY[i]}`, opens: h.slice(0, 5), closes: h.slice(6) }] : [],
          ),
        }
      : {}),
    ...(rated.length ? { aggregateRating: { "@type": "AggregateRating", ratingValue: Number((rated.reduce((a, x) => a + (x.rating ?? 0), 0) / rated.length).toFixed(1)), reviewCount: rated.length } } : {}),
  };

  return (
    <div className="bg-mist-50">
      {!salon && (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(article.faq.map((f) => [f.q, f.a] as const)))} />
        </>
      )}

      <section className="relative overflow-hidden bg-primary-800">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-coral-400/25 blur-3xl" />
        <div className="container relative pb-10 pt-10 sm:pb-12 sm:pt-12">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-primary-100">
            <Link href="/" className="hover:text-white">VaraaAi</Link>
            <span aria-hidden>/</span>
            <Link href={pagePath(m, firstService, l.area)} className="hover:text-white">
              {serviceName(m, firstService, lang)} · {area}
            </Link>
          </nav>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{l.name}</h1>
          {claimed && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#e8d3a6]/60 bg-[#e8d3a6]/15 px-3 py-1 text-sm font-semibold text-[#e8d3a6]">
              <BadgeCheck className="h-4 w-4" aria-hidden /> {c.badge}
            </p>
          )}
          <p className="mt-3 text-sm text-primary-100 sm:text-base">{l.address}</p>
          <SalonActions id={l.id} name={l.name} address={l.address} path={profilePath(m, l.id)} lang={lang} prices={salon ? {} : lowestPrices(l)} />
          <SalonStats id={l.id} lang={lang} />
          <div className="mt-5 flex flex-wrap gap-2">
            {l.services.map((sv) => (
              <Link key={sv} href={pagePath(m, sv, l.area)} className="rounded-full border border-white/30 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-white/10">
                {serviceName(m, sv, lang)}
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {(salon || l.bookingUrl) && (
              <a href="#varaus" className="rounded-full bg-[#e8d3a6] px-5 py-2.5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]">
                {t.bookTitle(l.name)} ↓
              </a>
            )}
            {(() => {
              const chat = chatLink(m, l);
              return chat ? <ChatButton id={l.id} app={chat.app} href={chat.href} lang={lang} /> : null;
            })()}
            {l.facebook && <ChatButton id={l.id} app="facebook" href={l.facebook} lang={lang} />}
            {socialPages(l).map((x) => (
              <ChatButton key={x.app} id={l.id} app={x.app} href={x.href} lang={lang} />
            ))}
            {l.phone && (
              <TrackLink href={`tel:${l.phone.replace(/[^\d+]/g, "")}`} event={`tel:${l.id}`} className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
                {s.call} {l.phone}
              </TrackLink>
            )}
          </div>
          <p className="mt-5 max-w-2xl text-xs leading-relaxed text-primary-100/80">{salon ? c.onVaraaai : l.openData ? OPEN_DATA[lang] : t.notOnVaraaai}</p>
        </div>
      </section>

      <div className="container max-w-4xl space-y-10 py-10">
        {photo && !salon?.coverUrl && <SalonPhoto name={l.name} photo={photo} lang={lang} tall />}
        {salon ? <LinkedSalonBooking listingId={l.id} salon={salon} title={t.bookTitle(l.name)} lang={lang} t={c} /> : <section id="varaus" className="scroll-mt-20">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.bookTitle(l.name)}</h2>
          {l.bookingUrl ? (
            <>
              <p className="mt-1 text-sm text-ink-500">{platform ? t.bookVia(platform) : t.bookViaOwn}</p>
              {l.embed ? (
                <div className="mt-4 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-sm">
                  <iframe
                    title={t.bookTitle(l.name)}
                    src={l.bookingUrl}
                    className="h-[80vh] min-h-[560px] w-full"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    // The salon's page may not take over this tab; a tap may still open a new one (payment, login).
                    sandbox="allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
                  />
                </div>
              ) : null}
              <TrackLink
                href={l.bookingUrl}
                event={`newtab:${l.id}`}
                external
                className={
                  l.embed
                    ? "mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline"
                    : "mt-4 inline-flex rounded-full bg-primary-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-primary-700"
                }
              >
                {l.embed ? t.openNewTab : t.openBooking} ↗
              </TrackLink>
            </>
          ) : (
            <p className="mt-2 text-sm text-ink-600">{l.facebook && !ownWebsite(l) ? (l.phone ? PHONE_OR_FACEBOOK : FACEBOOK_ONLY)[lang] : ownWebsite(l) ? SEE_WEBSITE[lang] : t.noOnline}</p>
          )}
        </section>}

        {message && <BookingMessage {...message} lang={lang} />}

        {videos && <ChannelVideos id={l.id} lang={lang} from={videos} />}

        {pages.length > 0 && <SalonPages id={l.id} name={l.name} pages={pages} lang={lang} />}

        {!salon && l.prices.length === 0 && l.services.some((sv) => referencePrice(m, sv, lang)) && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{REFERENCE_STRINGS[lang].title}</h2>
            <div className="mt-4 rounded-3xl border border-[#e8d3a6] bg-white p-5">
              <ul className="divide-y divide-ink-50 text-sm">
                {l.services.map((sv) => {
                  const price = referencePrice(m, sv, lang);
                  return price ? (
                    <li key={sv} className="flex items-center justify-between gap-3 py-2">
                      <span className="text-ink-700">{serviceName(m, sv, lang)}</span>
                      <span className="shrink-0 font-semibold text-ink-900">{price}</span>
                    </li>
                  ) : null;
                })}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-ink-500">{REFERENCE_STRINGS[lang].note}</p>
            </div>
          </section>
        )}

        {!salon && l.prices.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.prices}</h2>
            <div className="mt-4 space-y-5 rounded-3xl border border-ink-100 bg-white p-5">
              {l.services
                .filter((sv) => l.prices.some((x) => x.service === sv))
                .map((sv) => (
                  <div key={sv}>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-ink-400">{serviceName(m, sv, lang)}</h3>
                    <ul className="mt-1 divide-y divide-ink-50 text-sm">
                      {l.prices
                        .filter((x) => x.service === sv)
                        .map((x) => (
                          <li key={x.label} className="flex items-center justify-between gap-3 py-1.5">
                            <span className="text-ink-700">{x.label}</span>
                            <span className="shrink-0 font-semibold text-ink-900">
                              {x.from ? `${FROM_LABEL[lang]} ` : ""}
                              {fmtMoney(x.amount, m.currency, lang)}
                            </span>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              {changes.length > 0 && (
                <div className="rounded-2xl border border-[#e8d3a6] bg-[#fdf9f0] p-4">
                  <h3 className="text-sm font-bold text-[#8a6a2a]">{v.priceChange}</h3>
                  <ul className="mt-1 space-y-1 text-sm">
                    {changes.map((x) => (
                      <li key={`${x.label}${x.on}`} className="flex flex-wrap justify-between gap-x-3 text-ink-700">
                        <span>{x.label}</span>
                        <span>
                          <s className="text-ink-400">{fmtMoney(x.was, m.currency, lang)}</s>{" "}
                          <strong className="text-ink-900">{fmtMoney(x.now, m.currency, lang)}</strong>{" "}
                          <span className="text-xs text-ink-500">({fmtDate(x.on, lang)})</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="text-[11px] leading-snug text-ink-400">{s.priceSource(fmtDate(l.checkedAt, lang))}</p>
            </div>
          </section>
        )}

        <SalonVisit m={m} l={l} lang={lang} facts={facts} />

        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.location}</h2>
          <p className="mt-1 text-sm text-ink-500">{t.mapHint}</p>
          {(l.approx || typeof l.lat !== "number") && (
            <p className="mt-1 text-sm font-medium text-[#8a6a2a]">{typeof l.lat === "number" ? APPROX[lang].street : APPROX[lang].area}</p>
          )}
          {/* VaraaAi's own map: this salon and the others nearby, with prices. */}
          <div className="mt-4">
            <DirectoryMap
              locale={p.locale}
              lang={lang}
              page={l.id}
              alwaysOpen
              initialFocus={{ id: l.id, center: mapFocus(m, l) }}
              businesses={mapOwn}
              pins={m.listings
                .filter((x) => x.id === l.id || x.services.some((s) => l.services.includes(s)))
                .filter((x): x is typeof x & { lat: number; lng: number } => typeof x.lat === "number" && typeof x.lng === "number")
                .map((x) => ({
                  id: x.id,
                  name: x.name,
                  address: x.address,
                  lat: x.lat,
                  lng: x.lng,
                  bookingUrl: null,
                  infoHref: x.id === l.id ? null : profilePath(m, x.id),
                  banner: bannerFor(m, x, lang, l.services.find((s) => x.services.includes(s)) ?? null),
                }))}
            />
          </div>
          <ReportClosed id={l.id} name={l.name} lang={lang} />
        </section>

        <BookAgainReminder id={l.id} name={l.name} address={l.address} url={localizedUrl(p.locale, profilePath(m, l.id))} lang={lang} weeks={l.services.some((x) => /rips|lash|mi\b|kyn|nail|nagel|pazno|neht/.test(x)) ? 3 : 5} />

        {/* Written from the directory's data (other booking pages, older prices), so not next to the salon's own. */}
        {!salon && <SalonArticle sections={article.sections} faq={article.faq} faqTitle={ARTICLE_STRINGS[lang].faq} />}

        <SalonReviews id={l.id} name={l.name} lang={lang} />

        {nearby.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.nearby}</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {nearby.map((n) => (
                <li key={n.id}>
                  <Link href={profilePath(m, n.id)} className="block h-full rounded-2xl border border-ink-100 bg-white px-4 py-3 hover:border-primary-200">
                    <span className="block break-words font-semibold text-ink-900">{n.name}</span>
                    <span className="block break-words text-xs text-ink-500">{n.address}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {claimed ? (
          <p>
            <Link href={claimPath(l.id)} rel="nofollow" prefetch={false} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-600 underline underline-offset-4 hover:text-primary-700">
              {c.dispute}
            </Link>
          </p>
        ) : <section className="rounded-3xl bg-primary-800 p-6 text-white sm:p-8">
          <h2 className="text-xl font-extrabold">{s.ownerTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-100">{s.claim}</p>
          <TrackLink
            href={`${lang === "vi" ? "" : `/${lang}`}${claimPath(l.id)}`}
            nofollow
            event={`claim:${l.id}`}
            className="mt-4 inline-flex rounded-full bg-[#e8d3a6] px-5 py-2.5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]"
          >
            {s.claimCta} →
          </TrackLink>
          {countryOf(m) !== "VN" && (
            <p className="mt-4 text-sm">
              <Link href="/support" className="text-primary-100 underline underline-offset-4 hover:text-white">
                {CHANGE[lang]}
              </Link>
            </p>
          )}
        </section>}
      </div>
    </div>
  );
}
