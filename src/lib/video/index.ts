/** Short useful videos for customers, salon owners and Vietnamese people abroad: varaaai.com/video.
 * The list is written by the video factory (hoat-hinh-ai/projects/varaaai-pr50/xuong/web.py), do not edit the JSON by hand.
 * They are spoken in Vietnamese, so the Vietnamese page is the canonical one. */
import data from "@/content/video/videos.json";
import { videoUrl } from "@/lib/media";
import { localizedUrl } from "@/lib/seo";

export { clock } from "@/lib/video/clock";

export type VideoTopic = "mo-tiem" | "kinh-doanh" | "lam-dep" | "xa-nha" | "hoc-nghe";
export type SiteVideo = {
  no: number;
  slug: string;
  topic: VideoTopic;
  title: string;
  description: string;
  seconds: number;
  /** yyyy-mm-dd */
  published: string;
  note: string;
  links: { href: string; label: string }[];
  chapters: { t: number; title: string }[];
  transcript: { t: number; text: string }[];
};

export const VIDEO_PATH = "/video";
export const VIDEOS = data as SiteVideo[];
export const TOPICS: VideoTopic[] = ["lam-dep", "mo-tiem", "kinh-doanh", "hoc-nghe", "xa-nha"];

export const findVideo = (slug: string) => VIDEOS.find((v) => v.slug === slug);
export const videosOf = (topic: VideoTopic) => VIDEOS.filter((v) => v.topic === topic);
export const videoPath = (v: SiteVideo) => `${VIDEO_PATH}/${v.slug}`;
export const videoPage = (v: SiteVideo) => localizedUrl("vi", videoPath(v));
export const videoFile = (v: SiteVideo) => videoUrl(`/video/${v.slug}.mp4`);
export const videoPoster = (v: SiteVideo) => `/video/${v.slug}.jpg`;
export const videoCaptions = (v: SiteVideo) => `/video/${v.slug}.vtt`;
export const publishedAt = (v: SiteVideo) => `${v.published}T08:00:00+02:00`;
export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;

/** Same topic first, then the neighbours in the list. */
export function relatedVideos(v: SiteVideo, n = 6) {
  const near = (a: SiteVideo, b: SiteVideo) => Math.abs(a.no - v.no) - Math.abs(b.no - v.no);
  const same = videosOf(v.topic).filter((x) => x !== v).sort(near);
  return [...same, ...VIDEOS.filter((x) => x.topic !== v.topic).sort(near)].slice(0, n);
}
