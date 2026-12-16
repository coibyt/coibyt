import type { Metadata } from "next";
import { catText } from "@/lib/wiki/categories";
import { notFound, permanentRedirect } from "next/navigation";
import { pick } from "@/lib/academy/types";
import { SITE, absoluteUrl, faqJsonLd, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";
import { articleAlternates, articleVideo, categoryArticles, categorySlug, chapterLocale, contentLocale, findArticle, findCategory, sectionAlternates, slugInLocale, wikiCategory, wikiLocales, wikiPath } from "@/lib/wiki";
import { wikiStrings } from "@/lib/wiki/strings";
import { ArticleView } from "@/components/wiki/article-view";
import { LockedPanel } from "@/components/academy/locked-panel";
import { getPaid, lessonLock, lockedCourse, protectedSrc } from "@/lib/academy/access";
import { lockArticle } from "@/lib/wiki/lock";
import { CategoryView } from "@/components/wiki/category-view";
import { plain } from "@/components/wiki/parts";
import { AreaHubView } from "@/components/wiki/area-views";
import { liveAreaPosts } from "@/lib/wiki-areas";
import { AREA_STRINGS, hubLocale } from "@/lib/wiki-areas/types";

// "Làm đẹp theo khu vực" posts go live on a schedule, so these pages are rebuilt every few minutes.
export const revalidate = 300;

type Params = Promise<{ locale: string; slug: string }>;

const PUBLISHER = { "@type": "Organization", name: "VaraaAi", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/icons/icon-512.png` } };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang = contentLocale(locale);

  const areaLang = hubLocale(slug);
  if (areaLang) {
    const a = AREA_STRINGS[areaLang];
    const title = `${a.metaTitle} | VaraaAi Wiki`;
    const url = localizedUrl(areaLang, `/wiki/${slug}`);
    return { title: { absolute: title }, description: metaDescription(a.intro, 158), alternates: { canonical: url }, openGraph: { title, description: metaDescription(a.intro, 158), url, siteName: "VaraaAi", type: "website" } };
  }

  const category = findCategory(locale, slug);
  if (category) {
    const lang = chapterLocale(locale, category.id);
    const title = `${catText(category, "metaTitle", lang)} | VaraaAi Wiki`;
    const description = metaDescription(catText(category, "intro", lang), 158);
    const image = { url: absoluteUrl(category.image)!, width: 1600, height: 900, alt: catText(category, "title", lang) };
    return {
      title: { absolute: title },
      description,
      alternates: sectionAlternates(lang, (l) => `/wiki/${catText(category, "slug", l)}`, wikiLocales().filter((l) => chapterLocale(l, category.id) === l)),
      openGraph: { title, description, url: localizedUrl(lang, `/wiki/${categorySlug(category, locale)}`), siteName: "VaraaAi", type: "website", images: [image] },
      twitter: { card: "summary_large_image", title, description, images: [image.url] },
    };
  }

  const article = findArticle(locale, slug);
  if (!article) return {};
  const media = articleVideo(article);
  // Link previews use the lesson's title card (a JPEG, which every app shows); the article's own picture is WebP.
  const og = media ? { url: absoluteUrl(media.video.poster)!, width: 1280, height: 720, alt: article.hero.alt } : { url: absoluteUrl(article.hero.src)!, width: article.hero.w ?? 1200, height: article.hero.h ?? 675, alt: article.hero.alt };
  const url = localizedUrl(article.locale, wikiPath(article));
  return {
    title: { absolute: article.metaTitle },
    description: article.metaDescription,
    keywords: [article.keyword, ...article.keywords],
    alternates: articleAlternates(article),
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url,
      siteName: "VaraaAi",
      type: "article",
      publishedTime: `${article.published}T08:00:00+02:00`,
      modifiedTime: `${article.updated}T08:00:00+02:00`,
      section: catText(wikiCategory(article.category), "name", article.locale),
      tags: article.keywords,
      images: [og],
    },
    twitter: { card: "summary_large_image", title: article.metaTitle, description: article.metaDescription, images: [og.url] },
  };
}

const isoDuration = (seconds: number) => `PT${Math.floor(seconds / 60)}M${Math.round(seconds % 60)}S`;

/** /wiki/<slug>: a chapter (category) page or one article. Chapter slugs are few and fixed, so they are looked up first. */
export default async function WikiSlugPage({ params, searchParams }: { params: Params; searchParams: Promise<Record<string, unknown>> }) {
  const { locale, slug } = await params;
  const lang = contentLocale(locale);
  const s = wikiStrings(lang);
  const home = { "@type": "ListItem", position: 1, name: s.home, item: localizedUrl(lang, "") || SITE };
  const hub = { "@type": "ListItem", position: 2, name: s.wiki, item: localizedUrl(lang, "/wiki") };

  // The section is in the language its URL belongs to (/wiki/khu-vuc = Vietnamese), whatever the visitor's interface language.
  const areaLang = hubLocale(slug);
  if (areaLang) {
    const posts = await liveAreaPosts(areaLang);
    if (!posts.length) notFound();
    const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [home, hub, { "@type": "ListItem", position: 3, name: AREA_STRINGS[areaLang].name, item: localizedUrl(areaLang, `/wiki/${slug}`) }] };
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
        <AreaHubView lang={areaLang} posts={posts} />
      </>
    );
  }

  const category = findCategory(locale, slug);
  if (category) {
    // A chapter not written in the visitor's language yet is shown in English.
    const lang = chapterLocale(locale, category.id);
    const articles = categoryArticles(lang, category.id);
    if (!articles.length) notFound();
    const url = localizedUrl(lang, `/wiki/${categorySlug(category, locale)}`);
    const pageLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: catText(category, "title", lang),
      description: catText(category, "intro", lang),
      url,
      inLanguage: lang,
      image: absoluteUrl(category.image),
      isPartOf: { "@type": "WebSite", name: "VaraaAi", url: SITE },
      publisher: PUBLISHER,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: articles.length,
        itemListElement: articles.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.title, url: localizedUrl(lang, wikiPath(a)) })),
      },
    };
    const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [home, hub, { "@type": "ListItem", position: 3, name: catText(category, "name", lang), item: url }] };
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pageLd)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
        <CategoryView category={category} locale={lang} />
      </>
    );
  }

  const full = findArticle(locale, slug);
  if (!full) {
    const other = slugInLocale(locale, slug);
    if (other) permanentRedirect(`${lang === "vi" ? "" : `/${lang}`}/wiki/${other}`);
    notFound();
  }
  // An article of a locked lesson shows its first ~70%; the rest opens with the course.
  const paidArticle = !!lockedCourse(await getPaid(), full.lesson);
  const { lock, videoKey } = await lessonLock(full.lesson, locale, "xem-khoa" in (await searchParams));
  const article = lock ? lockArticle(full) : full;
  const closed = paidArticle || !!lock;
  const cat = wikiCategory(article.category);
  const url = localizedUrl(article.locale, wikiPath(article));
  const media = articleVideo(article);
  const images = [article.hero, ...article.sections.flatMap((x) => x.blocks.flatMap((b) => ("img" in b ? [b.img] : []))), ...(article.howTo?.steps.flatMap((st) => (st.image ? [st.image] : [])) ?? [])];

  const videoLd = media && !closed && !videoKey && {
    "@type": "VideoObject",
    name: pick(media.lesson.title, article.locale),
    description: pick(media.lesson.summary, article.locale),
    thumbnailUrl: [absoluteUrl(media.video.poster)],
    contentUrl: absoluteUrl(media.video.src),
    uploadDate: `${media.video.published}T08:00:00+02:00`,
    duration: isoDuration(media.video.seconds),
    inLanguage: media.video.lang,
    isFamilyFriendly: true,
    publisher: PUBLISHER,
  };
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: images.slice(0, 6).map((i) => absoluteUrl(i.src)),
    datePublished: `${article.published}T08:00:00+02:00`,
    dateModified: `${article.updated}T08:00:00+02:00`,
    inLanguage: article.locale,
    articleSection: catText(cat, "name", article.locale),
    keywords: [article.keyword, ...article.keywords].join(", "),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    isAccessibleForFree: !closed,
    // Tells search engines that the hidden part is a paid one, not a trick.
    ...(closed ? { hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: ".phan-khoa" } } : {}),
    author: { "@type": "Organization", name: "VaraaAi Academy", url: localizedUrl(article.locale, "/academy") },
    publisher: PUBLISHER,
    ...(videoLd ? { video: videoLd } : {}),
    // The lesson page of the Academy teaches the same thing as a video with a quiz.
    ...(media ? { isBasedOn: localizedUrl(article.locale, `/academy/${media.lesson.slug}`) } : {}),
  };
  const howToLd = article.howTo && !closed && {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: article.howTo.title,
    description: article.metaDescription,
    inLanguage: article.locale,
    image: absoluteUrl(article.hero.src),
    ...(article.howTo.supplies?.length ? { supply: article.howTo.supplies.map((x) => ({ "@type": "HowToSupply", name: plain(x) })) } : {}),
    step: article.howTo.steps.map((st, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: st.name,
      text: plain(st.text),
      url: `${url}#${article.howTo!.id ?? "cac-buoc"}-${i + 1}`,
      ...(st.image ? { image: absoluteUrl(st.image.src) } : {}),
    })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      home,
      hub,
      { "@type": "ListItem", position: 3, name: catText(cat, "name", article.locale), item: localizedUrl(article.locale, `/wiki/${categorySlug(cat, article.locale)}`) },
      { "@type": "ListItem", position: 4, name: article.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleLd)} />
      {videoLd && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", ...videoLd })} />}
      {howToLd && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(howToLd)} />}
      {article.faq.length > 0 && !closed && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(article.faq.map((f) => [f.q, plain(f.a)] as const)))} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
      <ArticleView
        article={article}
        paid={closed}
        locked={lock && <LockedPanel lock={lock} locale={article.locale} kind="article" path={wikiPath(article)} />}
        videoSrc={media ? protectedSrc(media.video.src, videoKey) : undefined}
      />
    </>
  );
}
