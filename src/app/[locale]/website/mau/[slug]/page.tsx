import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, MapPin, Monitor, Sparkles } from "lucide-react";
import { TemplateGallery, type GalleryShot } from "@/components/template-gallery";
import { Link } from "@/i18n/navigation";
import { listLibraryWebsites, type LibraryWebsite } from "@/lib/website-library";
import { adminShots, industryBySlug, industryCopy } from "@/lib/template-seo";
import { demoLang, relatedTemplates, templateDetail } from "@/lib/template-detail";
import { templatePageStrings } from "@/lib/template-page-strings";
import { fillIn, websitePlanStrings } from "@/lib/website-plan-strings";
import { FOUNDING_SLOTS, FREE_AI_CUSTOMERS_PER_MONTH, PRO_PRICES, TRIAL_DAYS } from "@/lib/website-plan-constants";
import { foundingSeatsLeft } from "@/lib/website-plan";
import { formatMoney } from "@/lib/money";
import { SalonReviews } from "@/components/listings/salon-reviews";
import { SEO_LOCALES, absoluteUrl, faqJsonLd, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";
import {
  AdminShots,
  Breadcrumbs,
  CtaBand,
  FaqSection,
  FeatureGroups,
  IndustryChips,
  NeedsList,
  PriceTable,
  TemplateGrid,
  siteHref,
  startHref,
} from "@/components/template-pages";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string; slug: string }> };

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const path = (slug: string) => `/website/mau/${slug}`;

/** hreflang for a page in every SEO language. */
function languages(p: string) {
  return { ...Object.fromEntries(SEO_LOCALES.map((l) => [l, localizedUrl(l, p)])), "x-default": localizedUrl("vi", p) };
}

function counts(all: LibraryWebsite[]) {
  const c: Record<string, number> = {};
  for (const t of all) c[t.category] = (c[t.category] ?? 0) + 1;
  return c;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = templatePageStrings(locale);
  const cat = industryBySlug(slug);
  if (cat) {
    const c = industryCopy(cat, locale)!;
    const title = `${c.title} | VaraaAi`;
    return { title, description: c.desc, alternates: { canonical: localizedUrl(locale, path(slug)), languages: languages(path(slug)) }, openGraph: { title, description: c.desc } };
  }
  const all = await listLibraryWebsites();
  const t = all.find((x) => x.slug === slug);
  if (!t) return {};
  const c = industryCopy(t.category, locale);
  const kw = c?.kw ?? s.library;
  const title = `${cap(kw)} ${s.titleSuffix} – ${t.name} | VaraaAi`;
  const description = metaDescription(s.metaDesc(t.name, kw, t.kinds.slice(0, 3).join(", ").toLowerCase() || c?.label.toLowerCase() || "", t.services, t.products));
  // A demo is indexed in the language its content is written in (Vietnamese
  // demos in Vietnamese; European ones in English and Finnish).
  const own = demoLang(t);
  const canonicalLocale = own === "vi" ? "vi" : locale === "fi" || locale === "en" ? locale : "en";
  const image = absoluteUrl(t.preview ?? t.heroImage);
  return {
    title,
    description,
    alternates: {
      canonical: localizedUrl(canonicalLocale, path(slug)),
      languages: own === "vi" ? { vi: localizedUrl("vi", path(slug)), "x-default": localizedUrl("vi", path(slug)) } : { en: localizedUrl("en", path(slug)), fi: localizedUrl("fi", path(slug)), "x-default": localizedUrl("en", path(slug)) },
    },
    openGraph: { title, description, ...(image ? { images: [image] } : {}) },
  };
}

export default async function TemplatePage({ params }: Props) {
  const { locale, slug } = await params;
  const cat = industryBySlug(slug);
  if (cat) return <IndustryPage locale={locale} cat={cat} />;

  const d = await templateDetail(slug);
  if (!d) notFound();
  const { tpl: t, all, landing, services, products } = d;
  const s = templatePageStrings(locale);
  const w = websitePlanStrings(locale);
  const c = industryCopy(t.category, locale);
  const kw = c?.kw ?? s.library;
  const { similar, more } = relatedTemplates(t, all);
  const currency = t.currency === "VND" ? "VND" : "EUR";
  const prices = PRO_PRICES[currency];
  const money = (n: number) => formatMoney(n, currency, locale);
  const vars = { month: money(prices.month), founding: money(prices.founding), days: TRIAL_DAYS, ai: FREE_AI_CUSTOMERS_PER_MONTH, slots: FOUNDING_SLOTS, left: await foundingSeatsLeft() };
  const faqs: [string, string][] = [...s.faqTpl(t.name), ...w.faqs.map(([q, a]) => [fillIn(q, vars), fillIn(a, vars)] as [string, string])];
  const kinds = t.kinds.slice(0, 4).join(", ").toLowerCase();
  // Screenshots of the demo's pages (public/website-shots, taken from the live demo).
  const pages: (keyof typeof s.shots)[] = ["home", "services", "booking", ...(t.products ? (["shop"] as const) : []), ...(t.offers ? (["offers"] as const) : []), "phone"];
  const shots: GalleryShot[] = pages.map((k) => ({ src: `/website-shots/${t.slug}/${k}.webp`, caption: s.shots[k], phone: k === "phone" }));

  return (
    <main className="bg-[#faf8f4] pb-28 sm:pb-16">
      <div className="container py-6 sm:py-10">
        <Breadcrumbs
          locale={locale}
          items={[
            [s.home, "/"],
            [s.library, "/website"],
            ...(c ? ([[c.label, path(c.slug)]] as [string, string][]) : []),
            [t.name, null],
          ]}
        />

        {/* hero: pictures and the demo button first, like a product page */}
        <section className="mt-6 grid items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0">
            <TemplateGallery name={t.name} tagline={`${cap(kw)} ${s.titleSuffix}`} shots={shots} coverLabel={s.shots.cover} />
            <p className="mt-2 text-center text-sm font-bold text-[#8a6a2b]">{s.photos(shots.length + 1)}</p>
            <a
              href={siteHref(t)}
              target="_blank"
              rel="noopener"
              className="group relative mx-auto mt-4 flex w-full max-w-md items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-primary-700 via-primary-600 to-[#b08a3e] px-6 py-4 text-white shadow-xl shadow-primary-900/25 transition hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-full" />
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <span className="absolute inset-0 animate-ping rounded-xl bg-white/20" />
                <Monitor className="relative h-5 w-5" />
              </span>
              <span className="relative text-left">
                <span className="block text-lg font-extrabold uppercase tracking-wide">{s.demo}</span>
                <span className="block text-xs font-medium text-white/80">{s.demoSub}</span>
              </span>
              <ExternalLink className="relative ml-auto h-5 w-5 shrink-0 opacity-80" />
            </a>
          </div>
          <div>
            {c && (
              <Link href={path(c.slug)} className="inline-flex items-center gap-1.5 rounded-full bg-[#fbf6ea] px-3 py-1 text-xs font-bold text-[#8a6a2b] ring-1 ring-[#e8d3a6]">
                {c.emoji} {cap(kw)}
              </Link>
            )}
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-ink-900 sm:text-5xl">
              {t.name}
              <span className="mt-1 block text-xl font-bold text-ink-500 sm:text-2xl">
                {cap(kw)} {s.titleSuffix}
              </span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">{s.heroLead(t.name, kw)}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">{s.free}</span>
              <span className="rounded-full bg-white px-3 py-1 text-ink-700 ring-1 ring-ink-100">
                {t.services} {s.services}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-ink-700 ring-1 ring-ink-100">
                {t.products} {s.products}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-ink-700 ring-1 ring-ink-100">
                {t.offers} {s.offers}
              </span>
              {t.city && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-ink-700 ring-1 ring-ink-100">
                  <MapPin className="h-3.5 w-3.5" /> {t.city}
                </span>
              )}
            </div>
            <div className="mt-6 hidden gap-3 sm:flex">
              <Link href={startHref(t.slug)} className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 font-bold text-white shadow-lg">
                <Sparkles className="h-4 w-4" /> {s.use}
              </Link>
            </div>
          </div>
        </section>

        {/* about */}
        <section className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold text-ink-900">{s.aboutTitle(t.name)}</h2>
            <p className="mt-3 leading-relaxed text-ink-700">{s.about(t.name, kinds, t.city, t.services, t.products, t.offers)}</p>
            {c && <p className="mt-3 leading-relaxed text-ink-700">{c.intro}</p>}
            {(landing?.heroTitle || landing?.introText) && (
              <blockquote className="mt-5 rounded-3xl border-l-4 border-[#b08a3e] bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-[#b08a3e]">{s.sampleText}</p>
                {landing?.heroTitle && <p className="mt-2 text-lg font-bold text-ink-900">{landing.heroTitle}</p>}
                {(landing?.introText ?? landing?.heroText) && <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-ink-600">{landing?.introText ?? landing?.heroText}</p>}
              </blockquote>
            )}
          </div>
          <div className="grid content-start gap-4">
            <PriceTable rows={services} currency={currency} locale={locale} min={s.min} title={s.servicesTitle} />
            <PriceTable rows={products} currency={currency} locale={locale} min={s.min} title={s.productsTitle} />
          </div>
        </section>

        {c && (
          <div className="mt-14">
            <NeedsList title={s.needsTitle(c.label)} sub={s.needsSub} items={c.needs} />
          </div>
        )}

        <div className="mt-14">
          <FeatureGroups title={s.featuresTitle} groups={w.featureGroups} />
        </div>

        <div className="mt-14">
          <AdminShots title={s.adminTitle} sub={s.adminSub} shots={adminShots(locale)} />
        </div>

        <div className="mt-14">
          <CtaBand title={s.ctaTitle} text={s.ctaText(vars.month, TRIAL_DAYS)} s={s} slug={t.slug} />
        </div>

        <div className="mt-14">
          <FaqSection title={s.faq} pairs={faqs} />
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(faqs))} />
        </div>

        <div className="mt-14">
          <SalonReviews id={`tpl:${t.slug}`} name={t.name} lang={locale === "en" || locale === "fi" ? locale : "vi"} />
        </div>

        {similar.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-4 text-2xl font-extrabold text-ink-900">{s.similar}</h2>
            <TemplateGrid items={similar} s={s} />
          </section>
        )}
        {more.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-4 text-2xl font-extrabold text-ink-900">{s.more}</h2>
            <TemplateGrid items={more} s={s} />
          </section>
        )}

        <div className="mt-14">
          <IndustryChips locale={locale} s={s} current={c?.slug} counts={counts(all)} />
        </div>
      </div>

      {/* phone: the main button stays in reach */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink-100 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:hidden">
        <a href={siteHref(t)} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-700 to-[#b08a3e] py-3.5 text-sm font-extrabold text-white">
          <Monitor className="h-4 w-4" /> {s.demo}
        </a>
        <Link href={startHref(t.slug)} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 py-3.5 text-sm font-bold text-white">
          <Sparkles className="h-4 w-4" /> {s.use}
        </Link>
      </div>
    </main>
  );
}

async function IndustryPage({ locale, cat }: { locale: string; cat: LibraryWebsite["category"] }) {
  const s = templatePageStrings(locale);
  const w = websitePlanStrings(locale);
  const c = industryCopy(cat, locale)!;
  const all = await listLibraryWebsites();
  const mine = all.filter((t) => t.category === cat);
  const vn = mine.filter((t) => t.currency === "VND");
  const eu = mine.filter((t) => t.currency !== "VND");
  const sections: [string, LibraryWebsite[]][] = locale === "vi" ? [[s.vnTemplates, vn], [s.euTemplates, eu]] : [[s.euTemplates, eu], [s.vnTemplates, vn]];
  const currency = locale === "vi" ? "VND" : "EUR";
  const prices = PRO_PRICES[currency];
  const money = (n: number) => formatMoney(n, currency, locale);
  const vars = { month: money(prices.month), founding: money(prices.founding), days: TRIAL_DAYS, ai: FREE_AI_CUSTOMERS_PER_MONTH, slots: FOUNDING_SLOTS, left: await foundingSeatsLeft() };
  const faqs = w.faqs.map(([q, a]) => [fillIn(q, vars), fillIn(a, vars)] as [string, string]);
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.h1,
    itemListElement: mine.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: localizedUrl(locale, path(t.slug)), name: t.name })),
  };

  return (
    <main className="bg-[#faf8f4] pb-16">
      <div className="container py-6 sm:py-10">
        <Breadcrumbs
          locale={locale}
          items={[
            [s.home, "/"],
            [s.library, "/website"],
            [c.label, null],
          ]}
        />
        <section className="mt-6 max-w-3xl">
          <p className="text-4xl" aria-hidden>
            {c.emoji}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight text-ink-900 sm:text-5xl">{c.h1}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">{c.intro}</p>
          <p className="mt-3 text-sm font-semibold text-ink-500">
            {s.count(mine.length)} · {s.free}
          </p>
        </section>

        {sections.map(([title, items]) =>
          items.length ? (
            <section key={title} className="mt-10">
              <h2 className="mb-4 text-xl font-extrabold text-ink-900">{title}</h2>
              <TemplateGrid items={items} s={s} />
            </section>
          ) : null,
        )}

        <div className="mt-14">
          <NeedsList title={s.needsTitle(c.label)} sub={s.needsSub} items={c.needs} />
        </div>
        <div className="mt-14">
          <AdminShots title={s.adminTitle} sub={s.adminSub} shots={adminShots(locale).slice(0, 3)} />
        </div>
        <div className="mt-14">
          <CtaBand title={s.ctaTitle} text={s.ctaText(vars.month, TRIAL_DAYS)} s={s} />
        </div>
        <div className="mt-14">
          <FaqSection title={s.faq} pairs={faqs} />
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(faqs))} />
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
        </div>
        <div className="mt-14">
          <IndustryChips locale={locale} s={s} current={c.slug} counts={counts(all)} />
        </div>
      </div>
    </main>
  );
}
