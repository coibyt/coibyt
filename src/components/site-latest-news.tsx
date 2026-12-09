import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { newsExcerpt, newsHref, newsImage, newsStrings, newsTitle, type NewsPost } from "@/lib/site-news";
import { SectionHeading } from "@/components/site-shell";

/** "Latest posts" on the website's home page: the three newest posts, so
 * visitors see the salon is alive. Hidden when it has posted nothing. */
export function SiteLatestNews({ posts, slug, locale }: { posts: NewsPost[]; slug: string; locale: string }) {
  if (posts.length === 0) return null;
  const n = newsStrings(locale);
  return (
    <section className="bg-lp-bg py-20 sm:py-24">
      <div className="container">
        <SectionHeading eyebrow={n.eyebrow} title={n.latest} />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((p) => {
            const img = newsImage(p);
            return (
              <a key={p.id} href={newsHref(slug, p, locale)} className="group flex flex-col overflow-hidden rounded-3xl border border-lp-line bg-lp-card">
                {img && (
                  <div className="relative aspect-[16/10] bg-lp-surface">
                    <Image src={img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-semibold leading-snug text-lp-ink">{newsTitle(p, n)}</h3>
                  {newsExcerpt(p) && <p className="mt-2 line-clamp-3 leading-relaxed text-lp-muted">{newsExcerpt(p)}</p>}
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-lp-accent">
                    {n.readMore} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            );
          })}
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
