import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { VideoCard } from "@/components/video/card";
import { VideoPlayer } from "@/components/video/player";
import { GOLD, SERIF } from "@/components/wiki/parts";
import { SITE, absoluteUrl, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";
import { VIDEO_PATH, clock, findVideo, isoDuration, publishedAt, relatedVideos, videoCaptions, videoFile, videoPage, videoPoster } from "@/lib/video";
import { videoStrings } from "@/lib/video/strings";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const v = findVideo((await params).slug);
  if (!v) return {};
  const title = `${v.title} | VaraaAi`;
  const description = metaDescription(v.description, 165);
  const url = videoPage(v);
  const image = { url: absoluteUrl(videoPoster(v))!, width: 1280, height: 720, alt: v.title };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "VaraaAi", type: "video.other", locale: "vi_VN", images: [image], videos: [{ url: absoluteUrl(videoFile(v))!, type: "video/mp4", width: 1280, height: 720 }] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function VideoPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const v = findVideo(slug);
  if (!v) notFound();
  const s = videoStrings(locale);
  const url = videoPage(v);
  const videoLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: v.title,
    description: v.description,
    thumbnailUrl: [absoluteUrl(videoPoster(v))],
    contentUrl: absoluteUrl(videoFile(v)),
    uploadDate: publishedAt(v),
    duration: isoDuration(v.seconds),
    inLanguage: "vi",
    isFamilyFriendly: true,
    isAccessibleForFree: true,
    url,
    transcript: v.transcript.map((p) => p.text).join("\n"),
    hasPart: v.chapters.map((c, i) => ({ "@type": "Clip", name: c.title, startOffset: c.t, endOffset: v.chapters[i + 1]?.t ?? v.seconds, url: `${url}#t=${c.t}` })),
    publisher: { "@type": "Organization", name: "VaraaAi", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/icons/icon-512.png` } },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: s.home, item: SITE },
      { "@type": "ListItem", position: 2, name: s.title, item: localizedUrl("vi", VIDEO_PATH) },
      { "@type": "ListItem", position: 3, name: v.title, item: url },
    ],
  };
  const day = v.published.split("-").reverse().map(Number).join(locale === "vi" ? "/" : ".");

  return (
    <article className="overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(videoLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />

      <section className="relative isolate bg-[#1a1326] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_85%_0%,rgba(176,138,62,0.2),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(98,79,137,0.35),transparent_70%)]" />
        <div className="container pb-10 pt-5 sm:pt-7 lg:pb-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-semibold text-white/60 sm:text-sm">
            <Link href="/" className="hover:text-white">{s.home}</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href={VIDEO_PATH} className="hover:text-white">{s.title}</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href={`${VIDEO_PATH}#${v.topic}`} className="text-[#e8d3a6] hover:text-white">{s.topics[v.topic].name}</Link>
          </nav>
          <header lang="vi" className="mb-7 mt-6 max-w-4xl">
            <h1 className={`${SERIF} text-3xl font-bold leading-[1.18] sm:text-5xl sm:leading-[1.12]`}>{v.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">{v.description}</p>
          </header>
          <VideoPlayer src={videoFile(v)} poster={videoPoster(v)} captions={videoCaptions(v)} title={v.title} chapters={v.chapters} heading={s.chapters} jump={s.jump("{t}")} />
          <p className="mt-4 text-sm text-white/60">
            {clock(v.seconds)} · {s.published} <time dateTime={v.published}>{day}</time>
            {s.notice && ` · ${s.notice}`}
          </p>
        </div>
      </section>

      <div className="container grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14 lg:py-16">
        <section aria-labelledby="loi-doc" className="min-w-0">
          <h2 id="loi-doc" className={`${SERIF} text-2xl font-bold text-ink-900 sm:text-3xl`}>{s.transcript}</h2>
          <div lang="vi" className="mt-5 max-w-[68ch] space-y-7 text-[17px] leading-[1.8] text-ink-700">
            {v.chapters.map((c, i) => {
              const end = v.chapters[i + 1]?.t ?? Infinity;
              const text = v.transcript.filter((p) => p.t >= c.t - 1 && p.t < end - 1);
              if (!text.length) return null;
              return (
                <section key={c.t}>
                  {i > 0 && <h3 className="mb-2 text-lg font-extrabold text-ink-900">{c.title}</h3>}
                  {text.map((p) => (
                    <p key={p.t} className="mt-3 first-of-type:mt-0">{p.text}</p>
                  ))}
                </section>
              );
            })}
          </div>
          <p lang="vi" className="mt-8 max-w-[68ch] border-t border-ink-100 pt-4 text-sm leading-relaxed text-ink-400">{v.note}</p>
        </section>
        <aside>
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-[#e8d3a6] lg:sticky lg:top-24">
            <h2 className={`${SERIF} text-xl font-bold text-ink-900`}>{s.tools}</h2>
            <ul lang="vi" className="mt-4 space-y-3">
              {v.links.map((l, i) => (
                <li key={l.href}>
                  <Link href={l.href} className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[15px] font-bold leading-snug transition ${i ? "bg-[#faf9fc] text-ink-900 ring-1 ring-ink-100 hover:ring-[#e8d3a6]" : `${GOLD} text-primary-900 hover:brightness-105`}`}>
                    {l.label}
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="container pb-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className={`${SERIF} text-2xl font-bold text-ink-900 sm:text-3xl`}>{s.related}</h2>
          <Link href={VIDEO_PATH} className="text-sm font-extrabold text-primary-600 hover:text-primary-800">{s.all}</Link>
        </div>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedVideos(v).map((x) => (
            <li key={x.slug}>
              <VideoCard v={x} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
