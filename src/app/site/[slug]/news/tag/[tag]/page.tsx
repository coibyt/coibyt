import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { SITE } from "@/lib/seo";
import { newsStrings } from "@/lib/site-news";
import { SiteNewsList } from "@/components/news/site-news-list";

type Props = { params: Promise<{ slug: string; tag: string }>; searchParams: Promise<{ locale?: string; page?: string }> };

async function load(slug: string, tag: string) {
  const b = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  if (!b) return null;
  const t = await prisma.articleTag.findUnique({ where: { businessId_slug: { businessId: b.id, slug: decodeURIComponent(tag) } }, select: { id: true, name: true, slug: true } });
  return t ? { b, t } : null;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug, tag }, { locale: rawLocale }] = await Promise.all([params, searchParams]);
  const found = await load(slug, tag);
  if (!found || found.b.status !== "APPROVED") return { robots: { index: false } };
  const { b, t } = found;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const n = newsStrings(locale);
  const title = `#${t.name} – ${n.nav} | ${b.name}`;
  return {
    title,
    alternates: { canonical: `${SITE}/site/${slug}/news/tag/${t.slug}${locale === b.defaultLocale ? "" : `?locale=${locale}`}` },
    // Tag pages help visitors move around; categories and articles are what Google should rank.
    robots: { index: false, follow: true },
  };
}

/** Articles with one tag. */
export default async function SiteNewsTag({ params, searchParams }: Props) {
  const [{ slug, tag }, { locale: rawLocale, page }] = await Promise.all([params, searchParams]);
  const found = await load(slug, tag);
  if (!found) notFound();
  const { b, t } = found;
  const { preview } = await siteAccess(b);
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const n = newsStrings(locale);
  return (
    <SiteNewsList
      b={b}
      locale={locale}
      preview={preview}
      page={Number(page) || 1}
      where={{ tags: { some: { tagId: t.id } } }}
      heading={`#${t.name}`}
      intro={`${n.tagged} #${t.name}`}
      crumbs={[{ label: n.nav, path: "/news" }, { label: `#${t.name}` }]}
      basePath={`/news/tag/${t.slug}`}
    />
  );
}
