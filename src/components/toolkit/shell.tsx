import type { ReactNode } from "react";
import type { Metadata } from "next";
import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SERIF } from "@/components/wiki/parts";
import { ogImage } from "@/lib/og-image";
import { alternatesFor, faqJsonLd, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";
import { PLAN_PATH, TOOLKIT_CHECKED, TOOLKIT_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { STAGES, stageOfPath } from "@/lib/toolkit/plan";
import { PLAN_TEXT } from "@/lib/toolkit/plan-strings";
import { toolkitStrings } from "@/lib/toolkit/strings";

/** Languages without their own text read English, so Google is pointed at the English page. */
export function toolkitMetadata(locale: string, path: string, title: string, description: string): Metadata {
  const desc = metaDescription(description);
  return {
    title,
    description: desc,
    alternates: alternatesFor(path, toolkitLang(locale)),
    openGraph: { title, description: desc, url: localizedUrl(toolkitLang(locale), path), type: "website", siteName: "VaraaAi", images: [ogImage(locale)] },
    twitter: { card: "summary_large_image", title, description: desc },
  };
}

export function ToolkitShell({ locale, path, name, title, lead, date, checkedOn = TOOLKIT_CHECKED, wide, ld, children }: { locale: string; path: string; name: string; title: string; lead: string; date?: boolean; checkedOn?: string; wide?: boolean; ld?: object; children: ReactNode }) {
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const width = wide ? "max-w-6xl" : "max-w-4xl";
  const crumbs = [
    { href: "/", label: s.home },
    { href: "/wiki", label: s.wiki },
    ...(path === TOOLKIT_PATH ? [] : [{ href: TOOLKIT_PATH, label: s.hub.name }]),
    { href: path, label: name },
  ];
  const checked = new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : lang === "fi" ? "fi-FI" : "en-GB", { day: "numeric", month: "numeric", year: "numeric" }).format(new Date(checkedOn));
  const crumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: localizedUrl(lang, c.href) })) };
  const stage = stageOfPath(path);
  const plan = PLAN_TEXT[lang];
  return (
    <div lang={lang} className="bg-mist-50 pb-20">
      {/* A print-out holds the page itself, not the site's menu, footer and banners. */}
      <style>{"@media print{body{background:#fff!important}body>*:not(main):not(#paper-print){display:none!important}}"}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbLd) }} />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />}
      <header className="bg-[#1a1326] text-white print:hidden">
        <div className={`container ${width} py-10 sm:py-14`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-white/65">
            {crumbs.map((c, i) =>
              i === crumbs.length - 1 ? (
                <span key={c.href} aria-current="page" className="text-white/90">{c.label}</span>
              ) : (
                <span key={c.href} className="inline-flex items-center gap-1.5">
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                  <ChevronRight className="h-3 w-3" aria-hidden />
                </span>
              )
            )}
          </nav>
          <h1 className={`${SERIF} mt-5 max-w-3xl text-balance text-3xl font-bold leading-tight sm:text-5xl`}>{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{lead}</p>
          {date && <p className="mt-4 text-sm font-semibold text-[#e8d3a6]">{s.checked} {checked}</p>}
        </div>
      </header>
      <div className={`container ${width} pt-8 sm:pt-10`}>
        {stage && (
          <Link href={`${PLAN_PATH}#stage-${stage}`} className="mb-6 flex items-center justify-between gap-4 rounded-2xl bg-[#fbf4e4] px-5 py-3.5 ring-1 ring-[#e8d3a6] transition hover:ring-[#b08a3e] print:hidden">
            <span className="text-sm leading-snug text-ink-700">
              {plan.back} {STAGES.indexOf(stage) + 1}: <strong className="text-ink-900">{plan.stages[stage][0]}</strong>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-ink-900">{plan.backButton} <ArrowRight className="h-4 w-4" aria-hidden /></span>
          </Link>
        )}
        {children}
      </div>
    </div>
  );
}

export function ToolkitFaq({ title, faqs }: { title: string; faqs: [string, string][] }) {
  return (
    <section className="mt-12 print:hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />
      <h2 className={`${SERIF} text-2xl font-bold text-ink-900 sm:text-3xl`}>{title}</h2>
      <div className="mt-4 divide-y divide-ink-100 rounded-3xl bg-white px-5 ring-1 ring-ink-100 sm:px-6">
        {faqs.map(([q, a], i) => (
          <details key={q} className="group py-4" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-extrabold leading-snug text-ink-900">{q}</h3>
              <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-ink-400 transition group-open:rotate-180" aria-hidden />
            </summary>
            <p className="mt-2.5 text-base leading-relaxed text-ink-700">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function NextCard({ title, body, button, href, gold }: { title: string; body: string; button: string; href: string; gold?: boolean }) {
  return (
    <section className={`mt-6 flex flex-col gap-4 rounded-3xl p-6 print:hidden sm:flex-row sm:items-center sm:justify-between sm:p-7 ${gold ? "bg-primary-50 ring-1 ring-primary-100" : "bg-white ring-1 ring-[#e8d3a6]"}`}>
      <div>
        <h2 className="text-lg font-extrabold text-ink-900">{title}</h2>
        <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-ink-700">{body}</p>
      </div>
      <Link href={href} className={`${gold ? "btn-primary" : "btn-outline"} shrink-0 justify-center`}>
        {button} <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </section>
  );
}
