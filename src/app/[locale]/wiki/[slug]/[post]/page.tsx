import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE, absoluteUrl, faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";
import { wikiStrings } from "@/lib/wiki/strings";
import { findAreaPost, liveAreaPosts } from "@/lib/wiki-areas";
import { AREA_HUB_SLUG, AREA_STRINGS, hubLocale } from "@/lib/wiki-areas/types";
import { AreaPostView, areaImage } from "@/components/wiki/area-views";
import { plain } from "@/components/wiki/parts";

// Posts go live on the admin's schedule (src/lib/wiki-areas/schedule.ts).
export const revalidate = 300;

type Params = Promise<{ locale: string; slug: string; post: string }>;

async function load(params: Params) {
  const { locale, slug, post } = await params;
  // The post is in the language of its section's URL, whatever the visitor's interface language.
  const lang = hubLocale(slug);
  if (!lang) return null;
  const p = await findAreaPost(lang, post);
  return p ? { locale, lang, p, url: localizedUrl(lang, `/wiki/${slug}/${p.slug}`) } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const x = await load(params);
  if (!x) return {};
  const { p, url } = x;
  const image = { url: absoluteUrl(areaImage(p.marketId, p.service, p.image))!, width: 1600, height: 900, alt: p.title };
  return {
    title: { absolute: p.metaTitle },
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.metaTitle, description: p.description, url, siteName: "VaraaAi", type: "article", publishedTime: p.publishAt?.toISOString(), modifiedTime: p.updatedAt.toISOString(), images: [image] },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: p.description, images: [image.url] },
  };
}

/** /wiki/khu-vuc/<post>: one "Làm đẹp theo khu vực" article. */
export default async function AreaPostPage({ params }: { params: Params }) {
  const x = await load(params);
  if (!x) notFound();
  const { locale, lang, p, url } = x;
  const s = wikiStrings(lang);
  const related = (await liveAreaPosts(lang, 7)).filter((r) => r.slug !== p.slug).slice(0, 6);
  const hubUrl = localizedUrl(lang, `/wiki/${AREA_HUB_SLUG[lang]}`);
  const publisher = { "@type": "Organization", name: "VaraaAi", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/icons/icon-512.png` } };
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    image: [absoluteUrl(areaImage(p.marketId, p.service, p.image))],
    datePublished: p.publishAt?.toISOString(),
    dateModified: p.updatedAt > (p.publishAt ?? p.updatedAt) ? p.updatedAt.toISOString() : p.publishAt?.toISOString(),
    inLanguage: lang,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: { "@type": "Organization", name: "VaraaAi", url: SITE },
    publisher,
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: s.home, item: localizedUrl(lang, "") || SITE },
      { "@type": "ListItem", position: 2, name: s.wiki, item: localizedUrl(lang, "/wiki") },
      { "@type": "ListItem", position: 3, name: AREA_STRINGS[lang].name, item: hubUrl },
      { "@type": "ListItem", position: 4, name: p.title, item: url },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
      {p.body.faq.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(p.body.faq.map(([q, a]) => [plain(q), plain(a)])))} />}
      <AreaPostView lang={lang} locale={locale} post={p} related={related} />
    </>
  );
}
