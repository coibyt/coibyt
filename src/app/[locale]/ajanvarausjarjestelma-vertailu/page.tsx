// Comparison of the booking systems salons in Finland use (owner, 2026-12-12): the page owners land on when they
// search "ajanvarausjärjestelmä vertailu" or "Timma vaihtoehto". Text and prices: src/lib/compare-strings.ts.
import type { Metadata } from "next";
import { Fragment } from "react";
import { ArrowRight, Check, ExternalLink, HelpCircle, Minus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { CHECKED_AT, COMPARE_PATH, MONTHLY, PROVIDERS, TEAM_SIZES, compareStrings, type CompareStrings } from "@/lib/compare-strings";
import { SEO_LOCALES, alternatesFor, faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";
import { ogImage } from "@/lib/og-image";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = compareStrings(locale);
  const image = ogImage(locale);
  const real = (SEO_LOCALES as readonly string[]).includes(locale);
  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    // Other languages show the English text, so they point to the English page.
    alternates: { ...alternatesFor(COMPARE_PATH, locale), canonical: localizedUrl(real ? locale : "en", COMPARE_PATH) },
    openGraph: { title: t.metaTitle, description: t.metaDescription, siteName: "VaraaAi", type: "article", images: [image] },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.metaDescription, images: [image.url] },
  };
}

/** **bold** marks in the summary lines. */
function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-bold text-ink-900">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function euros(n: number, locale: string) {
  return new Intl.NumberFormat(locale === "vi" || locale === "fi" ? "fi-FI" : "en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);
}

const ROWS = Object.keys(compareStrings("en").rowLabels) as (keyof CompareStrings["rowLabels"])[];

const H2 = "text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl";

export default async function ComparePage({ params }: { params: Params }) {
  const { locale } = await params;
  const t = compareStrings(locale);
  const org = { "@type": "Organization", name: "VaraaAi", url: localizedUrl(locale, "") };
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: t.h1,
      description: t.metaDescription,
      datePublished: CHECKED_AT,
      dateModified: CHECKED_AT,
      mainEntityOfPage: localizedUrl(locale, COMPARE_PATH),
      author: org,
      publisher: org,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VaraaAi", item: localizedUrl(locale, "") },
        { "@type": "ListItem", position: 2, name: t.crumbBusiness, item: localizedUrl(locale, "/business") },
        { "@type": "ListItem", position: 3, name: t.crumb, item: localizedUrl(locale, COMPARE_PATH) },
      ],
    },
    faqJsonLd(t.faq),
  ];

  return (
    <div className="bg-mist-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#2e1a47] via-[#4a2a72] to-[#6b3fa0]">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#e8d3a6]/15 blur-3xl" />
        <div className="container relative max-w-5xl pb-12 pt-10 sm:pb-16 sm:pt-14">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-primary-100">
            <Link href="/" className="hover:text-white">VaraaAi</Link>
            <span aria-hidden>/</span>
            <Link href="/business" className="hover:text-white">{t.crumbBusiness}</Link>
            <span aria-hidden>/</span>
            <span className="text-white">{t.crumb}</span>
          </nav>
          <h1 className="max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{t.h1}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-100 sm:text-lg">{t.lead}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e8d3a6]/40 bg-white/10 px-4 py-1.5 text-sm font-semibold text-[#e8d3a6]">
            <Check className="h-4 w-4" aria-hidden />
            <time dateTime={CHECKED_AT}>{t.checked}</time>
          </p>
        </div>
      </section>

      <div className="container max-w-5xl space-y-14 py-10 sm:py-14">
        <section>
          <h2 className={H2}>{t.shortTitle}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {t.short.map((s) => (
              <li key={s} className="rounded-2xl border border-ink-100 bg-white p-5 text-[15px] leading-relaxed text-ink-600 shadow-sm">
                <Rich text={s} />
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-2xl bg-[#fbf5e8] px-5 py-4 text-sm leading-relaxed text-[#6d5320]">{t.disclosure}</p>
        </section>

        <section>
          <h2 className={H2}>{t.costTitle}</h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-500">{t.costLead}</p>
          <div className="mt-5 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-ink-500 sm:text-sm">
                  <td className="px-3 py-3 sm:px-6" />
                  {TEAM_SIZES.map((n) => (
                    <th key={n} scope="col" className="px-2 py-3 text-right font-semibold sm:px-6">{t.people(n)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PROVIDERS.map((p) => {
                  const own = p.id === "varaaai";
                  return (
                    <tr key={p.id} className={own ? "bg-[#2e1a47] text-white" : "border-t border-ink-50 text-ink-900"}>
                      <th scope="row" className="px-3 py-4 text-sm font-bold sm:px-6 sm:text-base">{p.name}</th>
                      {TEAM_SIZES.map((n) => (
                        <td key={n} className={`whitespace-nowrap px-2 py-4 text-right text-sm font-semibold tabular-nums sm:px-6 sm:text-lg ${own ? "text-[#e8d3a6]" : ""}`}>
                          {euros(MONTHLY[p.id](n), locale)}
                          <span className={`hidden text-xs font-medium sm:inline ${own ? "text-primary-100" : "text-ink-500"}`}> {t.perMonth}</span>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-500">{t.costNote}</p>
        </section>

        <section>
          <h2 className={H2}>{t.tableTitle}</h2>
          {/* One card per service: five columns don't fit a phone. */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {PROVIDERS.map((p) => {
              const own = p.id === "varaaai";
              return (
                <article key={p.id} className={`rounded-3xl bg-white p-5 shadow-sm sm:p-6 ${own ? "border-2 border-[#e8d3a6] md:col-span-2" : "border border-ink-100"}`}>
                  <div className="flex min-h-[44px] items-center justify-between gap-3">
                    <h3 className="text-xl font-extrabold text-ink-900">{p.name}</h3>
                    {p.source && (
                      <a href={p.source} target="_blank" rel="nofollow noopener" className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-primary-700 hover:underline">
                        {t.priceList}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-600">{t.choose[p.id]}</p>
                  <dl className={`mt-4 grid gap-x-8 ${own ? "md:grid-cols-2" : ""}`}>
                    {ROWS.map((r) => (
                      <div key={r} className="grid grid-cols-[38%_1fr] gap-3 border-t border-ink-50 py-2.5 text-sm">
                        <dt className="text-ink-500">{t.rowLabels[r]}</dt>
                        <dd className="font-medium text-ink-900">{t.cells[p.id][r]}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-ink-900">{t.lackTitle}</h2>
            <p className="mt-1 text-sm text-ink-500">{t.lackLead}</p>
            <ul className="mt-4 space-y-3">
              {t.lack.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-ink-700">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-[#b08a3e]" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-ink-900">{t.askTitle}</h2>
            <ul className="mt-4 space-y-3">
              {t.ask.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-ink-700">
                  <HelpCircle className="mt-1 h-4 w-4 shrink-0 text-primary-600" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section>
          <h2 className={H2}>{t.faqTitle}</h2>
          <div className="mt-5 space-y-3">
            {t.faq.map(([q, a]) => (
              <details key={q} className="rounded-2xl border border-ink-100 bg-white p-5">
                <summary className="cursor-pointer font-semibold text-ink-900">{q}</summary>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#2e1a47] p-7 text-white sm:p-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">{t.ctaTitle}</h2>
          <p className="mt-2 max-w-xl leading-relaxed text-primary-100">{t.ctaBody}</p>
          <Link href="/business" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e8d3a6] px-7 py-3.5 font-bold text-[#2e1a47] hover:bg-[#f0dfba]">
            {t.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>

        <section className="text-sm text-ink-500">
          <h2 className="font-bold text-ink-700">{t.sourcesTitle}</h2>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {PROVIDERS.filter((p) => p.source).map((p) => (
              <li key={p.id}>
                <a href={p.source!} target="_blank" rel="nofollow noopener" className="text-primary-700 hover:underline">{p.name}</a>
              </li>
            ))}
            <li>
              <a href="https://help.timma.fi/fi/articles/11145174-paivitys-timman-hinnoitteluun" target="_blank" rel="nofollow noopener" className="text-primary-700 hover:underline">
                Timma: 20 %
              </a>
            </li>
          </ul>
          <p className="mt-2 max-w-3xl leading-relaxed">{t.sourcesNote}</p>
        </section>
      </div>
    </div>
  );
}
