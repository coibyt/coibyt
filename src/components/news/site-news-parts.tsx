import Image from "next/image";
import { ArrowRight, CalendarCheck, ChevronRight, Clock, Hash } from "lucide-react";
import { articleCover, articleHref, articleSummary, categoryHref, readingMinutesOf, tagHref, type ArticleCard, type CategoryTree } from "@/lib/articles";
import type { NewsStrings } from "@/lib/site-news";

export function newsDate(d: Date, locale: string, timeZone: string) {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone }).format(d);
}

/** Home › News › Category › … with BreadcrumbList data for Google. */
export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-lp-muted">
      {items.map((it, i) => (
        <span key={i} className="flex min-w-0 items-center gap-1">
          {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />}
          {it.href ? (
            <a href={it.href} className="truncate hover:text-lp-ink">
              {it.label}
            </a>
          ) : (
            <span className="truncate font-semibold text-lp-ink">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function breadcrumbLd(items: { label: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label, item: it.url })),
  };
}

/** One article in a list: picture, category, title, summary, date and reading time. */
export function ArticleTile({ a, slug, locale, n, tz, big = false }: { a: ArticleCard; slug: string; locale: string; n: NewsStrings; tz: string; big?: boolean }) {
  const img = articleCover(a);
  const href = articleHref(slug, a, locale);
  return (
    <article className={`group flex flex-col overflow-hidden rounded-3xl border border-lp-line bg-lp-card ${big ? "md:grid md:grid-cols-[1.3fr_1fr]" : ""}`}>
      <a href={href} className={`relative block bg-lp-surface ${big ? "aspect-[16/10] md:aspect-auto md:min-h-[22rem]" : "aspect-[16/10]"}`}>
        {img && <Image src={img} alt={a.coverAlt ?? a.title} fill sizes={big ? "(min-width: 768px) 40rem, 100vw" : "(min-width: 768px) 33vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />}
        {big && a.featured && <span className="absolute left-4 top-4 rounded-full bg-lp-accent px-3 py-1 text-xs font-bold text-lp-accent-ink">{n.featured}</span>}
      </a>
      <div className={`flex flex-1 flex-col ${big ? "p-7 sm:p-10" : "p-6"}`}>
        {a.category && (
          <a href={categoryHref(slug, a.category, locale)} className="text-xs font-bold uppercase tracking-[0.14em] text-lp-accent hover:underline">
            {a.category.name}
          </a>
        )}
        <h2 className={`mt-2 font-serif font-semibold leading-snug text-lp-ink ${big ? "text-3xl sm:text-4xl" : "text-xl"}`}>
          <a href={href} className="hover:underline">
            {a.title}
          </a>
        </h2>
        <p className={`mt-3 leading-relaxed text-lp-muted ${big ? "line-clamp-4 text-lg" : "line-clamp-3"}`}>{articleSummary(a)}</p>
        <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-5 text-sm text-lp-muted">
          {a.publishAt && <span>{newsDate(a.publishAt, locale, tz)}</span>}
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {readingMinutesOf(a.wordCount)} {n.minRead}
          </span>
          <a href={href} className="ml-auto inline-flex items-center gap-1.5 font-semibold text-lp-accent">
            {n.readMore} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </p>
      </div>
    </article>
  );
}

/** Category chips across the top of News and category pages. */
export function CategoryChips({ tree, slug, locale, n, active }: { tree: CategoryTree; slug: string; locale: string; n: NewsStrings; active?: string }) {
  if (tree.length === 0) return null;
  const chip = (on: boolean) => `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${on ? "bg-lp-ink text-lp-bg" : "bg-lp-card text-lp-ink ring-1 ring-lp-line hover:ring-lp-ink/40"}`;
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      <a href={`/site/${slug}/news?locale=${locale}`} className={chip(!active)}>
        {n.all}
      </a>
      {tree.map((c) => (
        <a key={c.id} href={categoryHref(slug, c, locale)} className={chip(active === c.id || c.children.some((s) => s.id === active))}>
          {c.name}
        </a>
      ))}
    </div>
  );
}

/** The side column: categories with sub-categories, popular tags and booking. */
export function NewsSidebar({ tree, tags, slug, locale, n, activeCategory }: { tree: CategoryTree; tags: { id: string; name: string; slug: string }[]; slug: string; locale: string; n: NewsStrings; activeCategory?: string }) {
  return (
    <aside className="space-y-6 lg:sticky lg:top-24">
      {tree.length > 0 && (
        <div className="rounded-3xl border border-lp-line bg-lp-card p-6">
          <h2 className="font-serif text-xl font-semibold text-lp-ink">{n.categories}</h2>
          <ul className="mt-4 space-y-1">
            {tree.map((c) => (
              <li key={c.id}>
                <a href={categoryHref(slug, c, locale)} className={`flex items-center justify-between rounded-xl px-3 py-2 font-semibold hover:bg-lp-surface ${activeCategory === c.id ? "bg-lp-surface text-lp-accent" : "text-lp-ink"}`}>
                  {c.name} <span className="text-sm font-normal text-lp-muted">{c.count}</span>
                </a>
                {c.children.length > 0 && (
                  <ul className="ml-3 border-l border-lp-line pl-2">
                    {c.children.map((s) => (
                      <li key={s.id}>
                        <a href={categoryHref(slug, s, locale)} className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-sm hover:bg-lp-surface ${activeCategory === s.id ? "text-lp-accent" : "text-lp-muted"}`}>
                          {s.name} <span className="text-xs">{s.count}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {tags.length > 0 && (
        <div className="rounded-3xl border border-lp-line bg-lp-card p-6">
          <h2 className="font-serif text-xl font-semibold text-lp-ink">{n.tags}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <a key={t.id} href={tagHref(slug, t, locale)} className="inline-flex items-center gap-0.5 rounded-full bg-lp-surface px-3 py-1.5 text-sm text-lp-ink hover:bg-lp-line">
                <Hash className="h-3 w-3 opacity-60" />
                {t.name}
              </a>
            ))}
          </div>
        </div>
      )}
      <div className="rounded-3xl bg-lp-ink p-6 text-lp-bg">
        <p className="font-serif text-xl font-semibold">{n.bookText}</p>
        <a href={`/site/${slug}/booking?locale=${locale}`} className="mt-5 inline-flex items-center gap-2 rounded-full bg-lp-accent px-6 py-3 font-semibold text-lp-accent-ink">
          <CalendarCheck className="h-4 w-4" /> {n.bookCta}
        </a>
      </div>
    </aside>
  );
}

export function Pager({ page, pages, base, n }: { page: number; pages: number; base: string; n: NewsStrings }) {
  if (pages <= 1) return null;
  const href = (p: number) => `${base}${base.includes("?") ? "&" : "?"}page=${p}`;
  return (
    <nav className="mt-10 flex items-center justify-between gap-3 text-sm font-semibold">
      {page > 1 ? (
        <a href={href(page - 1)} className="rounded-full px-5 py-2.5 text-lp-ink ring-1 ring-lp-line hover:ring-lp-ink/40">
          ← {n.newer}
        </a>
      ) : (
        <span />
      )}
      <span className="text-lp-muted">
        {n.page} {page}/{pages}
      </span>
      {page < pages ? (
        <a href={href(page + 1)} className="rounded-full px-5 py-2.5 text-lp-ink ring-1 ring-lp-line hover:ring-lp-ink/40">
          {n.older} →
        </a>
      ) : (
        <span />
      )}
    </nav>
  );
}
