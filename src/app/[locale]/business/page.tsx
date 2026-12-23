import { TOOLKIT_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";
import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Bot,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  FileText,
  Gift,
  Globe,
  Handshake,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageCircle,
  Newspaper,
  QrCode,
  Receipt,
  ScanSearch,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stamp,
  Star,
  UserCog,
  Calculator,
  Store,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { PlatformAffiliateCookieSetter } from "@/components/platform-affiliate-cookie-setter";
import { OfferCountdown } from "@/components/offer-countdown";
import { OpenSupportButton, SupportLauncher } from "@/components/support-launcher";
import { businessMetadata } from "@/lib/business-og";
import { COMPARE_PATH, compareStrings } from "@/lib/compare-strings";
import { businessLandingStrings } from "@/lib/business-landing/strings";
import { supportCenterStrings } from "@/lib/support-ai/strings";
import { liteStrings } from "@/lib/loyalty-lite-strings";
import { spotlightStrings } from "@/lib/business-landing/spotlight";
import { BusinessMapShowcase } from "@/components/business-map-showcase";
import { BusinessQuickSignup, BusinessSignupDock } from "@/components/business-quick-signup";
import { setupStrings } from "@/lib/business-landing/setup-strings";
import { businessMapStrings } from "@/lib/business-landing/map-strings";
import { faqJsonLd, jsonLd } from "@/lib/seo";
import { ExplainerVideo } from "@/components/explainer-video";
import { explainerVideo } from "@/lib/explainer-videos";

type Params = Promise<{ locale: string }>;

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";
const pageUrl = (locale: string) => `${SITE}${locale === routing.defaultLocale ? "" : `/${locale}`}/business`;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  return businessMetadata(locale);
}

// Icons for each feature group's 6 features, in the order of the copy.
const GROUP_ICONS = [
  [CalendarDays, LayoutTemplate, Globe, MapPin, Bot, Newspaper],
  [CalendarDays, BellRing, UserCog, Receipt, Building2, BarChart3],
  [QrCode, Gift, Mail, Star, ShoppingBag, Handshake],
];
const GROUP_ACCENTS = [
  { chip: "bg-primary-100 text-primary-700", icon: "bg-primary-50 text-primary-600" },
  { chip: "bg-teal-50 text-teal-600", icon: "bg-teal-50 text-teal-600" },
  { chip: "bg-[#f6eedd] text-[#8a6a2c]", icon: "bg-[#f6eedd] text-[#b08a3e]" },
];
const TOOL_META = [
  { icon: FileText, href: "/tools/price-list" },
  { icon: QrCode, href: "/tools/qr-poster" },
  { icon: ScanSearch, href: "/salon-check" },
];
const CTA_CORAL =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral-400 to-coral-500 px-8 py-4 text-base font-bold text-white shadow-[0_12px_32px_-8px_rgba(236,106,71,0.8)] transition-transform hover:scale-[1.02]";

/** The pitch to salon owners, kept short for visitors who come from an ad: the "we set it up for you" box and the
 * explainer video  first, then the proof (the maker's own salons), how we set a salon up in 48 hours, the promise about the
 * salon's customer list, what VaraaAi does in three compact groups, the search map, free tools, answers to the
 * usual questions, and a support chat (AI first, a person on request) for anything else. */
export default async function BusinessLandingPage({ params }: { params: Params }) {
  const { locale } = await params;
  const t = businessLandingStrings(locale);
  const setup = setupStrings(locale);
  const lite = liteStrings(locale);
  const center = supportCenterStrings(locale);
  const spot = spotlightStrings(locale);
  const map = businessMapStrings(locale);
  const video = explainerVideo("business", locale);
  // Every button of the page goes to the box at the top (we set it up, or sign up alone).
  const applyHref = "#quick-signup";
  const faq = [t.faq[0], { q: map.faqQ, a: map.faqA }, t.faq[1], spot.faq, ...t.faq.slice(2)];
  // For search engines and AI assistants: what VaraaAi is, that it's free,
  // and the questions answered on this page.
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "VaraaAi",
      url: pageUrl(locale),
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Salon booking and management software",
      operatingSystem: "Web, iOS, Android",
      inLanguage: locale,
      description: setup.subtitle,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      publisher: { "@type": "Organization", name: "VaraaAi", url: SITE },
    },
    faqJsonLd(faq.map((f) => [f.q, f.a])),
  ];
  const kit = toolkitStrings(toolkitLang(locale));
  const tools = [
    ...t.tools.map((tool, i) => ({ ...tool, ...TOOL_META[i] })),
    { title: lite.promoTitle, body: lite.promoText, cta: lite.promoCta, icon: Stamp, href: "/loyalty-lite" },
    { title: kit.hub.name, body: kit.hub.card, cta: kit.open, icon: Calculator, href: TOOLKIT_PATH },
    { title: "Salon Market", body: kit.adsCta.body, cta: kit.open, icon: Store, href: "/market" },
  ];

  return (
    <div className="overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <Suspense fallback={null}>
        <PlatformAffiliateCookieSetter />
      </Suspense>

      {/* Hero: the promise, the "we set it up for you" box, the trust points */}
      <section className="relative isolate overflow-hidden bg-[#1a1326] text-white">
        <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-primary-500/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 right-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-coral-500/20 blur-3xl" />
        <div className={`container grid items-center gap-12 pt-8 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pt-20 ${video ? "pb-32 sm:pb-44 lg:pb-20" : "pb-14 lg:pb-20"}`}>
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#e8d3a6] ring-1 ring-[#e8d3a6]/25 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {setup.badge}
            </span>
            <h1 className="mt-4 font-serif text-[2rem] font-bold sm:mt-5 leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {setup.title}
              <br />
              <span className="bg-gradient-to-r from-peach-200 via-coral-400 to-primary-300 bg-clip-text text-transparent">
                {setup.titleAccent}
              </span>
            </h1>
            {/* Phones go straight from the promise to the form; the ad already told the rest. */}
            <p className="mx-auto mt-5 hidden max-w-xl leading-relaxed text-white/75 sm:block sm:text-lg lg:mx-0">{setup.subtitle}</p>
            {/* "Set it up for me" first, the 3-field sign-up one tap away (owner, 2026-12-12) */}
            <div className="mt-7">
              <BusinessQuickSignup locale={locale} />
            </div>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[13px] text-white/70 sm:text-sm lg:justify-start">
              {setup.trust.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#e8d3a6]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {video && (
            <div className="hidden lg:block">
              <ExplainerVideo video={video} ctaHref={applyHref} />
            </div>
          )}
        </div>
      </section>

      {/* On phones and tablets the explainer video sits half on the hero's dark background */}
      {video && (
        <section className="relative lg:hidden">
          <div className="container relative -mt-24 max-w-3xl sm:-mt-36">
            <ExplainerVideo video={video} ctaHref={applyHref} />
          </div>
        </section>
      )}

      {/* Proof: VaraaAi's maker runs his own three salons on it, with the real booking page */}
      <section className="container pt-14 sm:pt-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <p className="text-sm font-bold text-[#8a6a2c]">{setup.proofEyebrow}</p>
            <h2 className="mt-2 font-serif text-[1.75rem] font-bold leading-tight text-ink-900 sm:text-4xl">{setup.proofTitle}</h2>
            <p className="mt-4 leading-relaxed text-ink-700">{setup.proofBody}</p>
            <ul className="mt-6 grid gap-2.5 text-left">
              {setup.proofPoints.map((p) => (
                <li key={p} className="flex items-center gap-3 font-semibold text-ink-900">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f6eedd] text-[#b08a3e]">
                    <Check className="h-4 w-4" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href="/b/moja-beauty"
              target="_blank"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-primary-200 bg-white px-6 py-3.5 font-bold text-primary-700 transition-colors hover:border-primary-400"
            >
              {setup.proofCta}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <div className="mx-auto w-[260px] rounded-[2.4rem] bg-[#1a1326] p-2.5 shadow-[0_40px_80px_-40px_rgba(31,24,45,0.7)] sm:w-[290px]">
            <Image
              src={`/business/moja-booking-${locale === "vi" || locale === "fi" ? locale : "en"}.jpg`}
              alt={setup.proofAlt}
              width={780}
              height={1500}
              sizes="290px"
              className="h-auto w-full rounded-[1.9rem]"
            />
          </div>
        </div>
      </section>

      {/* Three steps: the owner leaves a number, we do the rest */}
      <section className="container py-14 sm:py-20">
        <h2 className="mx-auto max-w-2xl text-center font-serif text-[1.75rem] font-bold leading-tight text-ink-900 sm:text-4xl">{setup.stepsTitle}</h2>
        <ol className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3 md:gap-6">
          {setup.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 md:flex-col md:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 font-serif text-xl font-bold text-[#e8d3a6]">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-ink-900">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex justify-center">
          <a href={applyHref} className={`${CTA_CORAL} w-full sm:w-auto`}>
            {setup.submit}
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        {/* The customer list stays the salon's */}
        <div className="mx-auto mt-14 max-w-3xl rounded-3xl bg-[#faf6ee] p-6 ring-1 ring-[#e8d3a6] sm:p-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 shrink-0 text-[#b08a3e]" />
            <h2 className="font-serif text-2xl font-bold leading-tight text-ink-900 sm:text-3xl">{setup.dataTitle}</h2>
          </div>
          <p className="mt-3 text-ink-700">{setup.dataBody}</p>
          <ul className="mt-4 grid gap-3">
            {setup.dataPoints.map((p) => (
              <li key={p} className="flex items-start gap-3 text-ink-900">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#b08a3e]" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What VaraaAi does: three groups, six features each */}
      <section className="container py-14 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-[1.75rem] font-bold leading-tight text-ink-900 sm:text-4xl">{t.featuresTitle}</h2>
          <p className="mt-3 text-ink-400">{t.featuresSubtitle}</p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {t.groups.map((g, gi) => {
            const accent = GROUP_ACCENTS[gi];
            return (
              <div key={g.title} className="flex flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-100 sm:p-7">
                <span className={`self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${accent.chip}`}>
                  {g.eyebrow}
                </span>
                <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-ink-900">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">{g.body}</p>
                <ul className="mt-5 grid gap-2.5 border-t border-ink-100 pt-5">
                  {g.features.map((f, fi) => {
                    const Icon = GROUP_ICONS[gi][fi];
                    return (
                      <li key={f.title} className="flex items-center gap-3">
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-semibold text-ink-900">{f.title}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <BusinessMapShowcase locale={locale} />

      {/* Free tools, no account needed (with the free loyalty cards) */}
      <section className="bg-mist-50/70 py-14 sm:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-[1.75rem] font-bold leading-tight text-ink-900 sm:text-4xl">{t.toolsTitle}</h2>
            <p className="mt-3 text-ink-400">{t.toolsSubtitle}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex items-start gap-4 rounded-2xl bg-white p-4 shadow-card ring-1 ring-ink-100 transition hover:ring-primary-200 sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 text-[#e8d3a6]">
                  <tool.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-ink-900">{tool.title}</span>
                  <span className="mt-0.5 line-clamp-2 text-sm text-ink-400">{tool.body}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-primary-600">
                    {tool.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ, with the chat for anything else */}
      <section className="container py-14 sm:py-20">
        <h2 className="text-center font-serif text-[1.75rem] font-bold text-ink-900 sm:text-4xl">{t.faqTitle}</h2>
        <div className="mx-auto mt-8 max-w-3xl divide-y divide-ink-100 rounded-3xl bg-white px-5 shadow-card ring-1 ring-ink-100 sm:px-7">
          {faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-ink-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-5 text-center">
          <Link href={COMPARE_PATH} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-primary-700 underline-offset-4 hover:underline">
            {compareStrings(locale).h1}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </p>
        <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center justify-between gap-3 rounded-2xl bg-primary-50 px-5 py-4 text-center sm:flex-row sm:text-left">
          <p className="font-semibold text-ink-900">{t.chat.title}</p>
          <OpenSupportButton className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-700">
            <MessageCircle className="h-4 w-4" />
            {t.chat.open}
          </OpenSupportButton>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate overflow-hidden bg-[#1a1326] text-white">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary-500/30 blur-3xl" />
        <div className="container flex flex-col items-center gap-4 py-14 text-center sm:py-20">
          <h2 className="max-w-2xl font-serif text-[1.75rem] font-bold leading-tight sm:text-5xl">{setup.title} {setup.titleAccent}</h2>
          <p className="max-w-lg text-white/75">{setup.formSub} {setup.note}</p>
          <OfferCountdown locale={locale} compact />
          <a href={applyHref} className={`${CTA_CORAL} mt-2 w-full sm:w-auto`}>
            {setup.submit}
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      <BusinessSignupDock locale={locale} />
      <SupportLauncher
        locale={locale}
        center={center}
        suggestions={t.chat.suggestions}
        labels={{
          launcher: t.chat.launcher,
          teaser: t.chat.teaser,
          headerTitle: t.chat.headerTitle,
          aiOnline: t.chat.aiOnline,
          teamReplies: t.chat.teamReplies,
        }}
      />
    </div>
  );
}
