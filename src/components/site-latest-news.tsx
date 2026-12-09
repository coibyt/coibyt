import { ArrowRight } from "lucide-react";
import { newsStrings } from "@/lib/site-news";
import type { ArticleCard } from "@/lib/articles";
import { SectionHeading } from "@/components/site-shell";
import { ArticleTile } from "@/components/news/site-news-parts";

/** "Latest articles" on the website's home page: the three newest News
 * articles. Hidden when there are none. */
export function SiteLatestNews({ articles, slug, locale, tz }: { articles: ArticleCard[]; slug: string; locale: string; tz: string }) {
  if (articles.length === 0) return null;
  const n = newsStrings(locale);
  return (
    <section className="bg-lp-bg py-20 sm:py-24">
      <div className="container">
        <SectionHeading eyebrow={n.eyebrow} title={n.latest} />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map((a) => (
            <ArticleTile key={a.id} a={a} slug={slug} locale={locale} n={n} tz={tz} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href={`/site/${slug}/news?locale=${locale}`} className="inline-flex items-center gap-2 rounded-full border border-lp-ink/20 px-8 py-4 text-sm font-semibold text-lp-ink transition-colors hover:border-lp-ink">
            {n.viewAll} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
