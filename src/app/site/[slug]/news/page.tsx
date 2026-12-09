import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSiteBranches } from "@/lib/site-branches";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { siteMetadata } from "@/lib/site-seo";
import { getSiteNews, newsExcerpt, newsHref, newsImage, newsStrings, newsTitle, readingMinutes } from "@/lib/site-news";
import { PageHero, SiteCta, SiteShell } from "@/components/site-shell";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const [{ slug }, { locale }] = await Promise.all([params, searchParams]);
  return siteMetadata(slug, locale, "news");
}

function formatDate(d: Date, locale: string, timeZone: string) {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone }).format(d);
}

/** The salon's News page: every live Fanpage post, newest first; the newest
 * one large, the rest as cards. Posts with a title open as full articles. */
export default async function SiteNewsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ locale?: string }>;
}) {
  const { slug } = await params;
  const { locale: rawLocale } = await searchParams;
  const business = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  const { preview } = await siteAccess(business);
  const b = business!;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const n = newsStrings(locale);
  const [branches, posts] = await Promise.all([getSiteBranches(b.ownerId), getSiteNews(b.id, 60)]);
  const [first, ...rest] = posts;

  return (
    <SiteShell locale={locale} business={b} branches={branches} active="news" preview={preview}>
      <PageHero eyebrow={b.name} title={n.title} subtitle={n.subtitle} />

      <section className="bg-lp-bg py-14 sm:py-20">
        <div className="container max-w-6xl">
          {!first && <p className="py-16 text-center text-lg text-lp-muted">{n.empty}</p>}

          {first && (
            <a href={newsHref(slug, first, locale)} className="group grid grid-cols-1 overflow-hidden rounded-[2rem] border border-lp-line bg-lp-card lg:grid-cols-2">
              <div className="relative aspect-[16/10] bg-lp-surface lg:aspect-auto lg:min-h-[24rem]">
                {newsImage(first) ? (
                  <Image src={newsImage(first)!} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center font-serif text-7xl text-lp-accent/30">{b.name.charAt(0)}</span>
                )}
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="flex items-center gap-3 text-sm text-lp-muted">
                  {formatDate(first.publishAt, locale, b.timezone)}
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {readingMinutes(first.content)} {n.minRead}
                  </span>
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-lp-ink sm:text-4xl">{newsTitle(first, n)}</h2>
                {newsExcerpt(first) && <p className="mt-4 text-lg leading-relaxed text-lp-muted">{newsExcerpt(first, 260)}</p>}
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-lp-accent">
                  {n.readMore} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          )}

          {rest.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <a key={p.id} href={newsHref(slug, p, locale)} className="group flex flex-col overflow-hidden rounded-3xl border border-lp-line bg-lp-card">
                  {newsImage(p) && (
                    <div className="relative aspect-[16/10] bg-lp-surface">
                      <Image src={newsImage(p)!} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm text-lp-muted">{formatDate(p.publishAt, locale, b.timezone)}</p>
                    <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-lp-ink">{newsTitle(p, n)}</h3>
                    {newsExcerpt(p) && <p className="mt-2 line-clamp-3 leading-relaxed text-lp-muted">{newsExcerpt(p)}</p>}
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-lp-accent">
                      {n.readMore} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <SiteCta locale={locale} slug={slug} phone={b.phone} />
    </SiteShell>
  );
}
