import { ArrowRight, ArrowUpRight, Building2, Check, ChevronRight, ExternalLink, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { jsonLd, localizedUrl } from "@/lib/seo";
import type { LibraryWebsite } from "@/lib/website-library";
import { INDUSTRIES, industryCopy } from "@/lib/template-seo";
import type { TemplatePageStrings } from "@/lib/template-page-strings";

/** Building blocks of the template detail and industry pages. */

export const startHref = (slug: string) => `/website?mau=${encodeURIComponent(slug)}#mau`;
export const siteHref = (t: LibraryWebsite) => `/site/${t.slug}?locale=${t.locale}`;

export function Breadcrumbs({ locale, items }: { locale: string; items: [string, string | null][] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, ...(path ? { item: localizedUrl(locale, path) } : {}) })),
  };
  return (
    <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-semibold text-ink-500">
      {items.map(([name, path], i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-ink-300" />}
          {path ? (
            <Link href={path} className="hover:text-primary-700">
              {name}
            </Link>
          ) : (
            <span className="text-ink-800">{name}</span>
          )}
        </span>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
    </nav>
  );
}

/** The template's home page in a browser frame; it scrolls slowly on hover. */
export function BrowserShot({ t, alt, eager = false }: { t: LibraryWebsite; alt: string; eager?: boolean }) {
  const src = t.preview ?? t.heroImage;
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-ink-100">
      <div className="flex items-center gap-1.5 border-b border-ink-100 bg-ink-50 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 truncate text-[11px] text-ink-500">varaaai.com/site/{t.slug}</span>
      </div>
      <div className="group relative aspect-[4/3] overflow-hidden bg-ink-50">
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover ${t.preview ? "object-top transition-[object-position] duration-[5000ms] ease-in-out group-hover:object-bottom" : ""}`}
          />
        )}
      </div>
    </div>
  );
}

export function TemplateCard({ t, s }: { t: LibraryWebsite; s: TemplatePageStrings }) {
  const ind = industryCopy(t.category, t.currency === "VND" ? "vi" : t.locale);
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100">
      <Link href={`/website/mau/${t.slug}`} className="block p-3 pb-0">
        <BrowserShot t={t} alt={s.previewAlt(t.name, ind?.kw ?? s.library)} />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-extrabold leading-tight text-ink-900">
          <Link href={`/website/mau/${t.slug}`} className="hover:text-primary-700">
            {t.name}
          </Link>
        </h3>
        {t.kinds.length > 0 && <p className="mt-1 line-clamp-1 text-sm font-semibold text-[#b08a3e]">{t.kinds.join(" · ")}</p>}
        <p className="mt-1 text-xs text-ink-400">
          {t.services} {s.services} · {t.products} {s.products} · {t.offers} {s.offers}
        </p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
          <a href={siteHref(t)} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-1 rounded-full border border-ink-200 px-3 py-2 text-xs font-bold text-ink-800">
            <ExternalLink className="h-3.5 w-3.5" /> {s.view}
          </a>
          <Link href={`/website/mau/${t.slug}`} className="inline-flex items-center justify-center gap-1 rounded-full bg-primary-700 px-3 py-2 text-xs font-bold text-white">
            {s.details} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function TemplateGrid({ items, s }: { items: LibraryWebsite[]; s: TemplatePageStrings }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((t) => (
        <TemplateCard key={t.slug} t={t} s={s} />
      ))}
    </div>
  );
}

/** Links to every industry page, plus the real-estate product. */
export function IndustryChips({ locale, s, current, counts }: { locale: string; s: TemplatePageStrings; current?: string; counts: Record<string, number> }) {
  return (
    <section>
      <h2 className="text-xl font-extrabold text-ink-900">{s.byIndustry}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {Object.entries(INDUSTRIES).map(([cat]) => {
          const c = industryCopy(cat as LibraryWebsite["category"], locale)!;
          if (!counts[cat]) return null;
          const on = c.slug === current;
          return (
            <Link
              key={cat}
              href={`/website/mau/${c.slug}`}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ring-1 ${on ? "bg-ink-900 text-white ring-ink-900" : "bg-white text-ink-800 ring-ink-100 hover:ring-primary-300"}`}
            >
              <span aria-hidden>{c.emoji}</span> {c.label}
              <span className={`text-xs ${on ? "text-white/60" : "text-ink-400"}`}>{counts[cat]}</span>
            </Link>
          );
        })}
        <a href={`/estate?locale=${locale === "vi" || locale === "fi" ? locale : "en"}`} className="inline-flex items-center gap-1.5 rounded-full bg-[#fbf6ea] px-3.5 py-2 text-sm font-semibold text-[#6b5320] ring-1 ring-[#e8d3a6]">
          <Building2 className="h-4 w-4" /> {s.estate[0]}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}

export function NeedsList({ title, sub, items }: { title: string; sub: string; items: string[] }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink-100 sm:p-8">
      <h2 className="text-2xl font-extrabold text-ink-900">{title}</h2>
      <p className="mt-1 text-ink-500">{sub}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((x) => (
          <li key={x} className="flex gap-3 rounded-2xl bg-emerald-50/60 p-3 text-sm text-ink-800">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" /> {x}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FeatureGroups({ title, groups }: { title: string; groups: [string, string[]][] }) {
  return (
    <section>
      <h2 className="text-2xl font-extrabold text-ink-900">{title}</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(([g, items]) => (
          <div key={g} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#b08a3e]">{g}</h3>
            <ul className="mt-3 space-y-2">
              {items.map((x) => (
                <li key={x} className="flex gap-2 text-sm leading-relaxed text-ink-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AdminShots({ title, sub, shots }: { title: string; sub: string; shots: { src: string; caption: string }[] }) {
  return (
    <section>
      <h2 className="text-2xl font-extrabold text-ink-900">{title}</h2>
      <p className="mt-1 text-ink-500">{sub}</p>
      <div className="-mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {shots.map((x) => (
          <figure key={x.src} className="w-[82%] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100 sm:w-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.src} alt={x.caption} loading="lazy" width={1200} height={675} className="aspect-video w-full object-cover" />
            <figcaption className="p-4 text-sm font-semibold text-ink-700">{x.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function FaqSection({ title, pairs }: { title: string; pairs: [string, string][] }) {
  return (
    <section>
      <h2 className="text-2xl font-extrabold text-ink-900">{title}</h2>
      <div className="mt-4 divide-y divide-ink-100 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100">
        {pairs.map(([q, a]) => (
          <details key={q} className="group p-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-bold text-ink-900">
              {q}
              <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-ink-400 transition group-open:rotate-90" />
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ title, text, s, slug }: { title: string; text: string; s: TemplatePageStrings; slug?: string }) {
  return (
    <section className="rounded-[2rem] bg-gradient-to-br from-primary-800 to-ink-900 p-7 text-white shadow-xl sm:p-10">
      <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-white/80">{text}</p>
      <Link href={slug ? startHref(slug) : "/website#mau"} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e8d3a6] px-6 py-3 font-bold text-ink-900">
        <Sparkles className="h-4 w-4" /> {slug ? s.use : s.allTemplates}
      </Link>
    </section>
  );
}

export function PriceTable({ rows, currency, locale, min, title }: { rows: { name: string; priceCents: number; durationMin?: number; currency: string }[]; currency: string; locale: string; min: string; title: string }) {
  if (!rows.length) return null;
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100 sm:p-6">
      <h3 className="font-extrabold text-ink-900">{title}</h3>
      <ul className="mt-3 divide-y divide-ink-100">
        {rows.map((r) => (
          <li key={r.name} className="flex items-baseline justify-between gap-3 py-2.5 text-sm">
            <span className="min-w-0 text-ink-800">
              {r.name}
              {r.durationMin ? <span className="ml-1.5 text-xs text-ink-400">{r.durationMin} {min}</span> : null}
            </span>
            <b className="shrink-0 tabular-nums text-ink-900">{formatMoney(r.priceCents, r.currency || currency, locale)}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
