import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { siteMetadata } from "@/lib/site-seo";
import { newsStrings } from "@/lib/site-news";
import { SiteNewsList } from "@/components/news/site-news-list";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ locale?: string; page?: string }> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug }, { locale }] = await Promise.all([params, searchParams]);
  return siteMetadata(slug, locale, "news");
}

/** The salon website's News (blog) home. */
export default async function SiteNewsPage({ params, searchParams }: Props) {
  const [{ slug }, { locale: rawLocale, page }] = await Promise.all([params, searchParams]);
  const business = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  const { preview } = await siteAccess(business);
  const b = business!;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const n = newsStrings(locale);
  return <SiteNewsList b={b} locale={locale} preview={preview} page={Number(page) || 1} heading={n.title} intro={n.subtitle} crumbs={[{ label: n.nav }]} basePath="/news" />;
}
