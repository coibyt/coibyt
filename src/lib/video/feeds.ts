/** The /video part of /sitemap.xml and /llms.txt: the pages are in Vietnamese, so only that address is listed. */
import type { MetadataRoute } from "next";
import { absoluteUrl, localizedUrl } from "@/lib/seo";
import { TOPICS, VIDEOS, VIDEO_PATH, clock, publishedAt, videoFile, videoPage, videoPoster, videosOf } from "@/lib/video";
import { videoStrings } from "@/lib/video/strings";

// Next writes these texts into the XML as they are.
const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function videoSitemap(): MetadataRoute.Sitemap {
  if (!VIDEOS.length) return [];
  const newest = VIDEOS.reduce((d, v) => (v.published > d ? v.published : d), "");
  return [
    { url: localizedUrl("vi", VIDEO_PATH), lastModified: new Date(newest), changeFrequency: "weekly", priority: 0.7 },
    ...VIDEOS.map((v) => ({
      url: videoPage(v),
      lastModified: new Date(publishedAt(v)),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      videos: [
        {
          title: xml(v.title),
          thumbnail_loc: absoluteUrl(videoPoster(v))!,
          description: xml(v.description),
          content_loc: absoluteUrl(videoFile(v))!,
          duration: v.seconds,
          publication_date: publishedAt(v),
        },
      ],
    })),
  ];
}

export function videoLlmsLines(): string[] {
  if (!VIDEOS.length) return [];
  const s = videoStrings("en");
  return [
    "## Useful videos (in Vietnamese)",
    `- [All videos](${localizedUrl("vi", VIDEO_PATH)}): ${VIDEOS.length} short videos, each answering one question; every page has the full transcript as text`,
    ...TOPICS.filter((t) => videosOf(t).length).flatMap((t) => ["", `### ${s.topics[t].name}`, ...videosOf(t).map((v) => `- [${v.title}](${videoPage(v)}): ${v.description} (video ${clock(v.seconds)})`)]),
    "",
  ];
}
