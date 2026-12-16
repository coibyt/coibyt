import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonView } from "@/components/academy/lesson-view";
import { LockedPanel } from "@/components/academy/locked-panel";
import { lessonPageData } from "@/lib/academy";
import { getPaid, lessonLock, lockedCourse, protectedSrc } from "@/lib/academy/access";
import { SITE, absoluteUrl, alternatesFor, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";
import { articleForLesson, wikiPath } from "@/lib/wiki";
import { wikiStrings } from "@/lib/wiki/strings";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = lessonPageData(slug, locale);
  if (!data) return {};
  const { view, video } = data;
  const title = `${view.title} — VaraaAi`;
  const description = metaDescription(view.summary);
  const poster = absoluteUrl(video.poster)!;
  const locked = !!lockedCourse(await getPaid(), slug);
  return {
    title,
    description,
    alternates: alternatesFor(`/academy/${slug}`, locale),
    openGraph: {
      title,
      description,
      url: localizedUrl(locale, `/academy/${slug}`),
      siteName: "VaraaAi",
      type: "video.other",
      images: [{ url: poster, width: 1280, height: 720 }],
      ...(locked ? {} : { videos: [{ url: absoluteUrl(video.src)!, type: "video/mp4", width: 1280, height: 720 }] }),
    },
    twitter: { card: "summary_large_image", title, description, images: [poster] },
  };
}

const isoDuration = (seconds: number) => `PT${Math.floor(seconds / 60)}M${Math.round(seconds % 60)}S`;

/** One Academy lesson: the video, its steps written out, a quick quiz and
 * what to watch next. */
export default async function AcademyLessonPage({ params, searchParams }: { params: Params; searchParams: Promise<Record<string, unknown>> }) {
  const { locale, slug } = await params;
  const data = lessonPageData(slug, locale);
  if (!data) notFound();
  const { view, video } = data;
  // Paid courses: the lessons after the free ones open only for people who have the course.
  const paidLesson = !!lockedCourse(await getPaid(), slug);
  const { lock, videoKey } = await lessonLock(slug, locale, "xem-khoa" in (await searchParams));
  // The same lesson written out as an article in the Wiki, when it exists.
  const wiki = articleForLesson(slug, locale);
  const ws = wiki && wikiStrings(wiki.locale);
  const article = wiki && ws ? { href: wikiPath(wiki), title: wiki.title, label: ws.readArticle, body: ws.readArticleBody } : null;

  const videoLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: view.title,
    description: view.summary,
    thumbnailUrl: [absoluteUrl(video.poster)],
    ...(paidLesson || lock || videoKey ? { isAccessibleForFree: false } : { contentUrl: absoluteUrl(video.src) }),
    uploadDate: `${video.published}T08:00:00+02:00`,
    duration: isoDuration(video.seconds),
    inLanguage: video.lang,
    isFamilyFriendly: true,
    publisher: { "@type": "Organization", name: "VaraaAi", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/icons/icon-512.png` } },
  };
  const howToLd =
    view.steps.length > 0 && !paidLesson && !lock
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: view.title,
          description: view.summary,
          inLanguage: locale,
          step: view.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(videoLd)} />
      {howToLd && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(howToLd)} />}
      <LessonView
        lesson={
          lock
            ? { ...view, article: null, steps: [], tips: [], quiz: [], video: { ...view.video, src: "", captions: "" } }
            : { ...view, article, video: { ...view.video, src: protectedSrc(view.video.src, videoKey) } }
        }
        locale={locale}
        locked={lock && <LockedPanel lock={lock} locale={locale} kind="lesson" path={`/academy/${slug}`} />}
      />
    </>
  );
}
