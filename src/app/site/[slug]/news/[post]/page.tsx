import Image from "next/image";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CalendarCheck, Clock, Hash, ListTree } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSiteBranches } from "@/lib/site-branches";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { SITE, absoluteUrl, jsonLd, metaDescription } from "@/lib/seo";
import { newsStrings } from "@/lib/site-news";
import { articleHeadings, parseDoc, renderArticle } from "@/lib/article-render";
import { articleCover, articleSummary, categoryHref, getRelatedArticles, liveArticleWhere, readingMinutesOf, tagHref } from "@/lib/articles";
import { SiteShell } from "@/components/site-shell";
import { ArticleTile, Breadcrumbs, breadcrumbLd, newsDate } from "@/components/news/site-news-parts";
import { ShareButtons } from "@/components/news/share-buttons";

type Props = { params: Promise<{ slug: string; post: string }>; searchParams: Promise<{ locale?: string }> };

async function load(slug: string, key: string) {
  const business = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  if (!business) return null;
  const article = await prisma.article.findFirst({
    where: { ...liveArticleWhere(business.id), slug: decodeURIComponent(key) },
    include: {
      category: { select: { id: true, name: true, slug: true, parent: { select: { name: true, slug: true } } } },
      tags: { select: { tag: { select: { id: true, name: true, slug: true } } } },
    },
  });
  return { business, article };
}

function canonical(slug: string, articleSlug: string, locale: string, defaultLocale: string) {
  return `${SITE}/site/${slug}/news/${articleSlug}${locale === defaultLocale ? "" : `?locale=${locale}`}`;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug, post: key }, { locale: rawLocale }] = await Promise.all([params, searchParams]);
  const found = await load(slug, key);
  if (!found?.article || found.business.status !== "APPROVED") return { robots: { index: false } };
  const { business: b, article: a } = found;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const title = a.seoTitle || `${a.title} | ${b.name}`;
  const description = metaDescription(a.seoDescription || articleSummary(a, 300));
  const image = absoluteUrl(articleCover(a)) ?? absoluteUrl(b.logoUrl);
  return {
    title: { absolute: title },
    description,
    keywords: [a.focusKeyword, ...a.tags.map((t) => t.tag.name)].filter((k): k is string => !!k),
    alternates: { canonical: canonical(slug, a.slug, locale, b.defaultLocale) },
    robots: b.landingPage?.published ? undefined : { index: false, follow: false },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical(slug, a.slug, locale, b.defaultLocale),
      siteName: b.name,
      publishedTime: a.publishAt?.toISOString(),
      modifiedTime: a.updatedAt.toISOString(),
      section: a.category?.name,
      tags: a.tags.map((t) => t.tag.name),
      ...(image ? { images: [{ url: image, alt: a.coverAlt ?? a.title }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}

/** One News article: breadcrumbs, title, summary, author line, cover photo,
 * table of contents, the text, tags, sharing, booking and related articles. */
export default async function SiteNewsArticle({ params, searchParams }: Props) {
  const [{ slug, post: key }, { locale: rawLocale }] = await Promise.all([params, searchParams]);
  const found = await load(slug, key);
  if (!found) notFound();
  const { business: b, article: a } = found;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  if (!a) {
    // Fanpage posts used to open here; they now live on the fanpage.
    const post = await prisma.post.findFirst({ where: { businessId: b.id, OR: [{ id: key }, { slug: decodeURIComponent(key) }] }, select: { id: true } });
    if (post) redirect(`/${locale}/b/${slug}/fanpage`);
    notFound();
  }
  const { preview } = await siteAccess(b);
  const n = newsStrings(locale);
  const doc = parseDoc(a.content);
  const html = renderArticle(doc);
  const headings = articleHeadings(doc).filter((h) => h.level <= 3);
  const tags = a.tags.map((t) => t.tag);
  const [branches, related] = await Promise.all([getSiteBranches(b.ownerId), getRelatedArticles(b.id, { id: a.id, categoryId: a.categoryId, tagIds: tags.map((t) => t.id) })]);
  const cover = articleCover(a);
  const q = `?locale=${locale}`;
  const url = canonical(slug, a.slug, locale, b.defaultLocale);
  const published = a.publishAt ?? a.createdAt;
  const edited = a.updatedAt.getTime() - published.getTime() > 24 * 3600 * 1000;

  const crumbs = [
    { label: n.home, path: "" },
    { label: n.nav, path: "/news" },
    ...(a.category?.parent ? [{ label: a.category.parent.name, path: `/news/c/${a.category.parent.slug}` }] : []),
    ...(a.category ? [{ label: a.category.name, path: `/news/c/${a.category.slug}` }] : []),
  ];

  const structured = preview
    ? null
    : [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.title.slice(0, 110),
          description: metaDescription(a.seoDescription || articleSummary(a, 300)),
          datePublished: published.toISOString(),
          dateModified: a.updatedAt.toISOString(),
          mainEntityOfPage: url,
          wordCount: a.wordCount,
          ...(a.category ? { articleSection: a.category.name } : {}),
          ...(tags.length ? { keywords: tags.map((t) => t.name).join(", ") } : {}),
          ...(cover ? { image: [absoluteUrl(cover)] } : {}),
          author: { "@type": "Organization", name: b.name, url: `${SITE}/site/${slug}` },
          publisher: { "@type": "Organization", name: b.name, ...(b.logoUrl ? { logo: { "@type": "ImageObject", url: absoluteUrl(b.logoUrl) } } : {}) },
        },
        breadcrumbLd([...crumbs.map((c) => ({ label: c.label, url: `${SITE}/site/${slug}${c.path}` })), { label: a.title, url }]),
      ];

  const toc =
    headings.length >= 2 ? (
      <nav className="rounded-3xl border border-lp-line bg-lp-card p-6">
        <p className="flex items-center gap-2 font-serif text-lg font-semibold text-lp-ink">
          <ListTree className="h-4 w-4 text-lp-accent" /> {n.toc}
        </p>
        <ol className="mt-3 space-y-1.5 text-[15px]">
          {headings.map((h) => (
            <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
              <a href={`#${h.id}`} className={`block leading-snug hover:text-lp-accent ${h.level === 3 ? "text-lp-muted" : "font-medium text-lp-ink"}`}>
                {h.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    ) : null;

  return (
    <SiteShell locale={locale} business={b} branches={branches} active="news" preview={preview}>
      {structured && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />}

      <article className="bg-lp-bg">
        <header className="container max-w-3xl pb-8 pt-8 sm:pt-12">
          <Breadcrumbs items={crumbs.map((c) => ({ label: c.label, href: `/site/${slug}${c.path}${q}` }))} />
          {a.category && (
            <a href={categoryHref(slug, a.category, locale)} className="mt-6 inline-block rounded-full bg-lp-surface px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-lp-accent">
              {a.category.name}
            </a>
          )}
          <h1 className="mt-4 font-serif text-[2.1rem] font-semibold leading-[1.15] text-lp-ink sm:text-5xl">{a.title}</h1>
          {a.excerpt && <p className="mt-5 text-lg leading-relaxed text-lp-muted sm:text-xl">{a.excerpt}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-lp-line py-4 text-sm text-lp-muted">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lp-accent font-bold text-lp-accent-ink">{b.name.charAt(0)}</span>
            <span className="font-semibold text-lp-ink">{b.name}</span>
            <time dateTime={published.toISOString()}>{newsDate(published, locale, b.timezone)}</time>
            {edited && (
              <span>
                {n.updated} {newsDate(a.updatedAt, locale, b.timezone)}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {readingMinutesOf(a.wordCount)} {n.minRead}
            </span>
          </div>
        </header>

        {cover && (
          <figure className="container max-w-5xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-lp-surface">
              <Image src={cover} alt={a.coverAlt ?? a.title} fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
            </div>
          </figure>
        )}

        <div className="container grid max-w-6xl gap-10 py-10 sm:py-14 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <div className="hidden lg:block">{toc && <div className="sticky top-24">{toc}</div>}</div>
          <div className="min-w-0 max-w-3xl">
            {toc && <div className="mb-8 lg:hidden">{toc}</div>}
            <div className="article-body article-site" dangerouslySetInnerHTML={{ __html: html }} />

            {tags.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2">
                {tags.map((t) => (
                  <a key={t.id} href={tagHref(slug, t, locale)} className="inline-flex items-center gap-0.5 rounded-full bg-lp-surface px-3 py-1.5 text-sm text-lp-ink hover:bg-lp-line">
                    <Hash className="h-3 w-3 opacity-60" />
                    {t.name}
                  </a>
                ))}
              </div>
            )}

            <div className="mt-8 border-t border-lp-line pt-6">
              <ShareButtons url={url} title={a.title} label={n.share} copyLabel={n.copyLink} copiedLabel={n.copied} />
            </div>

            <div className="mt-10 flex flex-col items-start gap-5 rounded-3xl bg-lp-surface p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <p className="text-lg font-medium leading-relaxed text-lp-ink">{n.bookText}</p>
              <a href={`/site/${slug}/booking${q}`} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lp-accent px-7 py-3.5 font-semibold text-lp-accent-ink">
                <CalendarCheck className="h-4 w-4" /> {n.bookCta}
              </a>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-lp-line bg-lp-surface py-14 sm:py-20">
          <div className="container max-w-6xl">
            <h2 className="font-serif text-3xl font-semibold text-lp-ink">{n.related}</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((r) => (
                <ArticleTile key={r.id} a={r} slug={slug} locale={locale} n={n} tz={b.timezone} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
