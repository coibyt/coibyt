import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { SITE, metaDescription } from "@/lib/seo";
import { newsStrings } from "@/lib/site-news";
import { SiteNewsList } from "@/components/news/site-news-list";

type Props = { params: Promise<{ slug: string; cat: string }>; searchParams: Promise<{ locale?: string; page?: string }> };

async function load(slug: string, cat: string) {
  const b = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  if (!b) return null;
  const c = await prisma.articleCategory.findUnique({
    where: { businessId_slug: { businessId: b.id, slug: decodeURIComponent(cat) } },
    select: { id: true, name: true, slug: true, description: true, parent: { select: { id: true, name: true, slug: true } }, children: { select: { id: true } } },
  });
  return c ? { b, c } : null;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug, cat }, { locale: rawLocale, page }] = await Promise.all([params, searchParams]);
  const found = await load(slug, cat);
  if (!found || found.b.status !== "APPROVED") return { robots: { index: false } };
  const { b, c } = found;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const n = newsStrings(locale);
  const title = `${c.name} – ${n.nav} | ${b.name}`;
  const url = `${SITE}/site/${slug}/news/c/${c.slug}${locale === b.defaultLocale ? "" : `?locale=${locale}`}`;
  return {
    title,
    description: metaDescription(c.description || `${c.name}: ${n.subtitle}`),
    alternates: { canonical: url },
    robots: b.landingPage?.published && !(Number(page) > 1) ? undefined : { index: false, follow: true },
    openGraph: { title, url, siteName: b.name, type: "website" },
  };
}

/** A News category: its articles and those of its sub-categories. */
export default async function SiteNewsCategory({ params, searchParams }: Props) {
  const [{ slug, cat }, { locale: rawLocale, page }] = await Promise.all([params, searchParams]);
  const found = await load(slug, cat);
  if (!found) notFound();
  const { b, c } = found;
  const { preview } = await siteAccess(b);
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const n = newsStrings(locale);
  const ids = [c.id, ...c.children.map((x) => x.id)];
  return (
    <SiteNewsList
      b={b}
      locale={locale}
      preview={preview}
      page={Number(page) || 1}
      where={{ categoryId: { in: ids } }}
      heading={c.name}
      intro={c.description}
      crumbs={[{ label: n.nav, path: "/news" }, ...(c.parent ? [{ label: c.parent.name, path: `/news/c/${c.parent.slug}` }] : []), { label: c.name }]}
      basePath={`/news/c/${c.slug}`}
      activeCategory={c.id}
    />
  );
}
