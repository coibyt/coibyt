import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SITE, alternatesFor, jsonLd, localizedUrl } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { HomeHero } from "@/components/home-hero";
import { siteSerif } from "@/lib/site-fonts";
import { CategoryCard } from "@/components/category-card";
import { FeaturedNearby } from "@/components/featured-nearby";
import { Link } from "@/i18n/navigation";
import { OfferCountdown } from "@/components/offer-countdown";
import { AcademyHomeBanner } from "@/components/academy/academy-home-banner";
import { categoryName } from "@/lib/category-names";
import { visitorCountry } from "@/lib/visitor-country";
import { directoryHrefForCategory, langOf } from "@/lib/listings";
import { HomeMap } from "@/components/listings/home-map";
import { HomeRestaurants } from "@/components/restaurants/home-band";
import { HomeShopping } from "@/components/home-shopping";
import { homeGuides, restaurantRegion } from "@/lib/home-restaurants";
import { regionBase } from "@/lib/restaurants/types";
import { HomeWebsiteShowcase } from "@/components/home-website-showcase";
import { MAP_START, mapCountryFor } from "@/lib/listings/map-country";
import { homeCities } from "@/lib/listings/home-cities";
import { ArrowRight, CalendarCheck, Check, MessageCircle, ShieldCheck, Sparkles, Store } from "lucide-react";
import { OpenSupportButton, SupportLauncher } from "@/components/support-launcher";
import { businessLandingStrings } from "@/lib/business-landing/strings";
import { homePromoStrings } from "@/lib/business-landing/home-promo";
import { supportCenterStrings } from "@/lib/support-ai/strings";

const PERKS: Record<"vi" | "en" | "fi", { icon: typeof CalendarCheck; title: string; body: string }[]> = {
  vi: [
    { icon: CalendarCheck, title: "Đặt lịch 24/7", body: "Xem giờ trống thật của salon và giữ chỗ ngay, kể cả lúc salon đã đóng cửa." },
    { icon: MessageCircle, title: "Hỏi salon trực tiếp", body: "Nhắn tin với salon ngay trên trang, không cần gọi điện." },
    { icon: ShieldCheck, title: "Đánh giá từ khách thật", body: "Ở salon nhận đặt lịch qua VaraaAi, chỉ khách đã đặt lịch mới được viết đánh giá." },
  ],
  en: [
    { icon: CalendarCheck, title: "Book any time", body: "See the salon's real free times and grab a slot, even after closing hours." },
    { icon: MessageCircle, title: "Ask the salon directly", body: "Message the salon right on its page — no phone call needed." },
    { icon: ShieldCheck, title: "Reviews from real clients", body: "At salons that take bookings through VaraaAi, only people who booked can leave a review." },
  ],
  fi: [
    { icon: CalendarCheck, title: "Varaa milloin vain", body: "Näet salongin todelliset vapaat ajat ja varaat heti, myös aukioloaikojen ulkopuolella." },
    { icon: MessageCircle, title: "Kysy salongilta suoraan", body: "Lähetä viesti salongille sen omalla sivulla — ei tarvitse soittaa." },
    { icon: ShieldCheck, title: "Arvostelut oikeilta asiakkailta", body: "Salongeissa, joihin varataan VaraaAin kautta, vain varauksen tehneet voivat jättää arvostelun." },
  ],
};

const HOME_L = {
  vi: { servicesEyebrow: "Dịch vụ", whyEyebrow: "Vì sao đặt lịch qua VaraaAi", salonCheck: "Kiểm tra miễn phí salon của bạn trên mạng", getApp: "Tải app" },
  en: { servicesEyebrow: "Services", whyEyebrow: "Why book with VaraaAi", salonCheck: "Free check of your salon online", getApp: "Get the app" },
  fi: { servicesEyebrow: "Palvelut", whyEyebrow: "Miksi varata VaraaAin kautta", salonCheck: "Ilmainen tarkistus salonkisi näkyvyydestä", getApp: "Lataa sovellus" },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternatesFor("", locale) };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, categories, country] = await Promise.all([
    getTranslations("home"),
    prisma.category.findMany({ take: 8 }),
    visitorCountry(),
  ]);
  // Visitors in Finland / Vietnam go from a category to the salon directory
  // of Helsinki / Ho Chi Minh City, which lists far more salons than the
  // VaraaAi-only search.
  const categoryHref = (slug: string) => directoryHrefForCategory(slug, country);
  const perks = PERKS[(locale as "vi" | "en" | "fi")] ?? PERKS.en;
  const L = HOME_L[(locale as "vi" | "en" | "fi")] ?? HOME_L.en;
  const food = restaurantRegion(country, locale);
  const promo = homePromoStrings(locale);
  const chat = businessLandingStrings(locale).chat;
  // For search engines and AI assistants: the organisation and the site search.
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "VaraaAi",
      alternateName: "VaraaAi.com",
      url: SITE,
      logo: `${SITE}/icons/icon-512.png`,
      description: t("heroSubtitle"),
      areaServed: ["FI", "VN", "DE", "PL", "CZ", "GB", "AU", "TH", "JP"],
      knowsLanguage: ["fi", "en", "vi"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "VaraaAi",
      url: localizedUrl(locale, ""),
      inLanguage: locale,
      publisher: { "@id": `${SITE}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${localizedUrl(locale, "/search")}?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
  ];

  return (
    <div className={siteSerif.variable}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <HomeHero locale={locale} title={t("heroTitle")} subtitle={t("heroSubtitle")} ownerLink={promo.pill} guides={homeGuides(country, locale)} />

      {/* Services: the categories, once (the hero no longer repeats them). */}
      <section className="bg-white">
        <div className="container py-16 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b08a3e]">{L.servicesEyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{t("categoriesTitle")}</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {categories.map((c) => (
              <CategoryCard key={c.id} slug={c.slug} name={categoryName(locale, c)} icon={c.icon} href={categoryHref(c.slug)} />
            ))}
          </div>
        </div>
      </section>

      {/* Asian restaurants in the visitor's country (owner, 2026-12-24). */}
      {food && <HomeRestaurants locale={locale} region={food} />}

      {/* Asian groceries and second-hand places: these guides cover Finland only (owner, 2026-12-24). */}
      {food?.id === "FI" && <HomeShopping locale={locale} />}

      {/* Free website templates, high on the page so owners see them (owner, 2026-12-09). */}
      <HomeWebsiteShowcase locale={locale} country={country} />

      {/* The Academy, right after the categories so people find it (owner, 2026-11-25). */}
      <AcademyHomeBanner locale={locale} />

      {/* VaraaAi's map of the directory salons: opens when scrolled to (owner, 2026-12-02). */}
      <HomeMap
        locale={locale}
        initial={MAP_START[mapCountryFor(country, locale) ?? "VN"]}
        country={mapCountryFor(country)}
        cities={homeCities(langOf(locale))}
      />

      <FeaturedNearby locale={locale} title={t("featuredTitle")} />

      {/* Why book with VaraaAi: three short promises. */}
      <section className="border-y border-[#efe6d6] bg-white">
        <div className="container py-14 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b08a3e]">{L.whyEyebrow}</p>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {perks.map((p) => (
              <div key={p.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e8d3a6] text-primary-700">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For salon owners: one section (was three on the page). */}
      <section className="relative overflow-hidden bg-[#1c1228]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#b08a3e]/20 blur-[120px]" />
        <div className="container relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8d3a6]">{promo.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">{promo.title}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/65">{promo.body}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/business/apply"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e8d3a6] px-7 py-3.5 text-base font-bold text-[#1c1228] transition hover:bg-white"
              >
                {t("ctaBusinessButton")}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/business" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">
                {promo.cta}
              </Link>
            </div>
            <div className="mt-6">
              <OfferCountdown locale={locale} compact />
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <OpenSupportButton className="inline-flex items-center gap-1.5 font-medium text-[#e8d3a6] underline-offset-4 hover:underline">
                <MessageCircle className="h-4 w-4" />
                {promo.chat}
              </OpenSupportButton>
              <Link href="/salon-check" className="font-medium text-white/70 underline-offset-4 hover:text-white hover:underline">
                {L.salonCheck}
              </Link>
              <Link href="/app" className="font-medium text-white/70 underline-offset-4 hover:text-white hover:underline">
                {L.getApp}
              </Link>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {promo.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#e8d3a6] text-[#e8d3a6]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium leading-snug text-white/85">{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SupportLauncher
        locale={locale}
        center={supportCenterStrings(locale)}
        suggestions={chat.suggestions}
        labels={{
          launcher: chat.launcher,
          teaser: chat.teaser,
          headerTitle: chat.headerTitle,
          aiOnline: chat.aiOnline,
          teamReplies: chat.teamReplies,
        }}
      />
    </div>
  );
}
