import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarCheck, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSiteBranches } from "@/lib/site-branches";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { SITE, absoluteUrl, jsonLd, metaDescription } from "@/lib/seo";
import { toYoutubeEmbedUrl, embedFrameClass } from "@/lib/youtube";
import { getSiteNews, getSiteNewsPost, newsExcerpt, newsHref, newsImage, newsStrings, newsTitle, plainText, readingMinutes } from "@/lib/site-news";
import { SiteShell } from "@/components/site-shell";
import { SiteNewsBody } from "@/components/site-news-body";

type Props = { params: Promise<{ slug: string; post: string }>; searchParams: Promise<{ locale?: string }> };

async function load(slug: string, key: string) {
  const business = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  if (!business) return null;
  const post = await getSiteNewsPost(business.id, decodeURIComponent(key));
  return post ? { business, post } : null;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug, post: key }, { locale: rawLocale }] = await Promise.all([params, searchParams]);
  const found = await load(slug, key);
  if (!found || found.business.status !== "APPROVED") return { robots: { index: false } };
  const { business: b, post } = found;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const n = newsStrings(locale);
  const title = `${newsTitle(post, n)} | ${b.name}`;
  const description = metaDescription(post.excerpt || plainText(post.content) || b.description);
  const url = `${SITE}/site/${slug}/news/${post.slug ?? post.id}${locale === b.defaultLocale ? "" : `?locale=${locale}`}`;
  const image = absoluteUrl(newsImage(post)) ?? absoluteUrl(b.logoUrl);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: b.landingPage?.published ? undefined : { index: false, follow: false },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: b.name,
      publishedTime: post.publishAt.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      ...(image ? { images: [image] } : {}),
    },
  };
}

/** One post on the salon website as a full article page: big heading, cover
 * photo, the text with headings and lists, its video and other photos, a
 * booking call to action and more posts. Indexed by Google with its own
 * address, title and summary. */
export default async function SiteNewsArticle({ params, searchParams }: Props) {
  const [{ slug, post: key }, { locale: rawLocale }] = await Promise.all([params, searchParams]);
  const found = await load(slug, key);
  if (!found) notFound();
  const { business: b, post } = found;
  const { preview } = await siteAccess(b);
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const n = newsStrings(locale);
  const [branches, others] = await Promise.all([getSiteBranches(b.ownerId), getSiteNews(b.id, 4)]);
  const more = others.filter((p) => p.id !== post.id).slice(0, 3);
  const title = newsTitle(post, n);
  const cover = newsImage(post);
  const restImages = post.images.slice(1);
  const video = post.videoUrl ? toYoutubeEmbedUrl(post.videoUrl) : null;
  const date = new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: b.timezone }).format(post.publishAt);
  const bookingHref = `/site/${slug}/booking?locale=${locale}`;
  // A title-less post shows its first sentence as the heading; don't repeat it.
  const body = post.title ? post.content : (post.content ?? "").replace(title.replace(/…$/, ""), "").trim();

  const structured = preview
    ? null
    : {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title.slice(0, 110),
        description: metaDescription(post.excerpt || plainText(post.content)),
        datePublished: post.publishAt.toISOString(),
        dateModified: post.updatedAt.toISOString(),
        mainEntityOfPage: `${SITE}/site/${slug}/news/${post.slug ?? post.id}`,
        ...(cover ? { image: [absoluteUrl(cover)] } : {}),
        author: { "@type": "Organization", name: b.name, url: `${SITE}/site/${slug}` },
        publisher: { "@type": "Organization", name: b.name, ...(b.logoUrl ? { logo: { "@type": "ImageObject", url: absoluteUrl(b.logoUrl) } } : {}) },
      };

  return (
    <SiteShell locale={locale} business={b} branches={branches} active="news" preview={preview}>
      {structured && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />}

      <article className="bg-lp-bg">
        <header className="container max-w-3xl pb-8 pt-10 sm:pt-16">
          <a href={`/site/${slug}/news?locale=${locale}`} className="inline-flex items-center gap-2 text-sm font-semibold text-lp-muted hover:text-lp-ink">
            <ArrowLeft className="h-4 w-4" /> {n.back}
          </a>
          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.12] text-lp-ink sm:text-5xl">{title}</h1>
          {post.excerpt && <p className="mt-5 text-xl leading-relaxed text-lp-muted">{post.excerpt}</p>}
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-lp-muted">
            <span className="font-semibold text-lp-ink">{b.name}</span>
            <span>{date}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {readingMinutes(post.content)} {n.minRead}
            </span>
          </p>
        </header>

        {cover && (
          <div className="container max-w-5xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-lp-surface">
              <Image src={cover} alt={title} fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
            </div>
          </div>
        )}

        <div className="container max-w-3xl py-10 sm:py-14">
          {body && <SiteNewsBody content={body} />}

          {video && <iframe src={video} title={title} className={embedFrameClass(video, "mt-10 rounded-2xl")} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />}

          {restImages.length > 0 && (
            <div className="mt-10 grid grid-cols-2 gap-3">
              {restImages.map((img, i) => (
                <div key={img.id} className={`relative overflow-hidden rounded-2xl bg-lp-surface ${restImages.length % 2 === 1 && i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"}`}>
                  <Image src={`/api/posts/images/${img.id}`} alt="" fill sizes="(min-width: 768px) 24rem, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}

          <div className="mt-14 flex flex-col items-start gap-5 rounded-3xl bg-lp-surface p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <p className="text-lg font-medium leading-relaxed text-lp-ink">{n.bookText}</p>
            <a href={bookingHref} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lp-accent px-7 py-3.5 font-semibold text-lp-accent-ink">
              <CalendarCheck className="h-4 w-4" /> {n.bookCta}
            </a>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-lp-line bg-lp-surface py-14 sm:py-20">
          <div className="container max-w-6xl">
            <h2 className="font-serif text-3xl font-semibold text-lp-ink">{n.more}</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {more.map((p) => (
                <a key={p.id} href={newsHref(slug, p, locale)} className="group flex flex-col overflow-hidden rounded-3xl border border-lp-line bg-lp-card">
                  {newsImage(p) && (
                    <div className="relative aspect-[16/10] bg-lp-bg">
                      <Image src={newsImage(p)!} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-lp-ink">{newsTitle(p, n)}</h3>
                    {newsExcerpt(p) && <p className="mt-2 line-clamp-2 text-lp-muted">{newsExcerpt(p)}</p>}
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-lp-accent">
                      {n.readMore} <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
