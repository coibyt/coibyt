import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { VideoCard } from "@/components/video/card";
import { SERIF } from "@/components/wiki/parts";
import { SITE, absoluteUrl, jsonLd, localizedUrl } from "@/lib/seo";
import { TOPICS, VIDEOS, VIDEO_PATH, videoPage, videoPoster, videosOf } from "@/lib/video";
import { videoStrings } from "@/lib/video/strings";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const s = videoStrings(locale);
  const url = localizedUrl("vi", VIDEO_PATH);
  const images = VIDEOS[0] ? [{ url: absoluteUrl(videoPoster(VIDEOS[0]))!, width: 1280, height: 720, alt: s.title }] : [];
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url, siteName: "VaraaAi", type: "website", images },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription },
  };
}

export default async function VideosPage({ params }: { params: Params }) {
  const { locale } = await params;
  const s = videoStrings(locale);
  const topics = TOPICS.filter((t) => videosOf(t).length);
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: s.metaTitle,
    description: s.metaDescription,
    url: localizedUrl("vi", VIDEO_PATH),
    inLanguage: "vi",
    isPartOf: { "@type": "WebSite", name: "VaraaAi", url: SITE },
    mainEntity: { "@type": "ItemList", numberOfItems: VIDEOS.length, itemListElement: VIDEOS.map((v, i) => ({ "@type": "ListItem", position: i + 1, name: v.title, url: videoPage(v) })) },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: s.home, item: SITE },
      { "@type": "ListItem", position: 2, name: s.title, item: localizedUrl("vi", VIDEO_PATH) },
    ],
  };

  return (
    <div className="overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pageLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbs)} />
      <section className="relative isolate bg-[#1a1326] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_85%_0%,rgba(176,138,62,0.22),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(98,79,137,0.35),transparent_70%)]" />
        <div className="container pb-12 pt-5 sm:pt-7 lg:pb-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs font-semibold text-white/60 sm:text-sm">
            <Link href="/" className="hover:text-white">{s.home}</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-[#e8d3a6]">{s.title}</span>
          </nav>
          <h1 className={`${SERIF} mt-7 text-[2.35rem] font-bold leading-[1.12] sm:text-6xl`}>{s.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{s.lead}</p>
          {s.notice && <p className="mt-3 text-sm font-semibold text-[#e8d3a6]">{s.notice}</p>}
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {topics.map((t) => (
              <li key={t}>
                <a href={`#${t}`} className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-sm font-bold ring-1 ring-white/15 transition hover:bg-white/20">
                  {s.topics[t].name}
                  <span className="tabular-nums text-[#e8d3a6]">{videosOf(t).length}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="pb-20">
        {topics.map((t, k) => (
          <section key={t} id={t} className="container scroll-mt-24 pt-12 sm:pt-16">
            <h2 className={`${SERIF} text-3xl font-bold text-ink-900 sm:text-4xl`}>{s.topics[t].name}</h2>
            <p className="mt-2 text-[15px] text-ink-400">{s.topics[t].lead}</p>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {videosOf(t).map((v, i) => (
                <li key={v.slug}>
                  <VideoCard v={v} eager={!k && i < 3} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
