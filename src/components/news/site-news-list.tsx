import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSiteBranches } from "@/lib/site-branches";
import { SITE, jsonLd } from "@/lib/seo";
import { getCategoryTree, getLiveArticles, getPopularTags, liveArticleWhere } from "@/lib/articles";
import { newsStrings } from "@/lib/site-news";
import { SiteShell } from "@/components/site-shell";
import { ArticleTile, Breadcrumbs, CategoryChips, NewsSidebar, Pager, breadcrumbLd } from "@/components/news/site-news-parts";
import type { SITE_BUSINESS_SELECT } from "@/lib/site-page";

type Business = Prisma.BusinessGetPayload<{ select: typeof SITE_BUSINESS_SELECT }>;
const PER_PAGE = 12;

/** A list of News articles: the News home, a category or a tag. Heading,
 * breadcrumbs, category chips, the articles (the first one large on the
 * first page) with paging, and the side column. */
export async function SiteNewsList({
  b,
  locale,
  preview,
  page,
  where,
  heading,
  intro,
  crumbs,
  basePath,
  activeCategory,
}: {
  b: Business;
  locale: string;
  preview: boolean;
  page: number;
  where?: Prisma.ArticleWhereInput;
  heading: string;
  intro?: string | null;
  crumbs: { label: string; path?: string }[];
  basePath: string;
  activeCategory?: string;
}) {
  const n = newsStrings(locale);
  const total = await prisma.article.count({ where: { ...liveArticleWhere(b.id), ...where } });
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const p = Math.min(Math.max(1, page), pages);
  const [branches, articles, tree, tags, featured] = await Promise.all([
    getSiteBranches(b.ownerId),
    getLiveArticles(b.id, { take: PER_PAGE, skip: (p - 1) * PER_PAGE, where }),
    getCategoryTree(b.id),
    getPopularTags(b.id),
    // The News home leads with the newest featured article, when there is one.
    !where && p === 1 ? getLiveArticles(b.id, { take: 1, where: { featured: true } }) : Promise.resolve([]),
  ]);
  const lead = featured[0] ?? (p === 1 ? articles[0] : undefined);
  const rest = articles.filter((a) => a.id !== lead?.id);
  const q = `?locale=${locale}`;
  const items = [{ label: n.home, path: "" }, ...crumbs];

  return (
    <SiteShell locale={locale} business={b} branches={branches} active="news" preview={preview}>
      {!preview && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(items.map((c) => ({ label: c.label, url: `${SITE}/site/${b.slug}${c.path ?? basePath}` }))))} />}
      <section className="bg-lp-surface">
        <div className="container max-w-6xl py-10 sm:py-14">
          <Breadcrumbs items={items.map((c, i) => ({ label: c.label, href: i < items.length - 1 && c.path !== undefined ? `/site/${b.slug}${c.path}${q}` : undefined }))} />
          <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-lp-ink sm:text-5xl">{heading}</h1>
          {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-lp-muted">{intro}</p>}
          <div className="mt-7">
            <CategoryChips tree={tree} slug={b.slug} locale={locale} n={n} active={activeCategory} />
          </div>
        </div>
      </section>

      <section className="bg-lp-bg py-10 sm:py-14">
        <div className="container grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="min-w-0">
            {articles.length === 0 && !lead ? (
              <p className="rounded-3xl border border-dashed border-lp-line p-12 text-center text-lp-muted">{n.empty}</p>
            ) : (
              <>
                {lead && <ArticleTile a={lead} slug={b.slug} locale={locale} n={n} tz={b.timezone} big />}
                {rest.length > 0 && (
                  <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${lead ? "mt-6" : ""}`}>
                    {rest.map((a) => (
                      <ArticleTile key={a.id} a={a} slug={b.slug} locale={locale} n={n} tz={b.timezone} />
                    ))}
                  </div>
                )}
                <Pager page={p} pages={pages} base={`/site/${b.slug}${basePath}${q}`} n={n} />
              </>
            )}
          </div>
          <NewsSidebar tree={tree} tags={tags} slug={b.slug} locale={locale} n={n} activeCategory={activeCategory} />
        </div>
      </section>
    </SiteShell>
  );
}
