import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { livePosts } from "@/lib/fanpage-data";

/** The salon website's News pages (/site/<salon>/news): every live Fanpage
 * post, and posts with a title read as full articles with their own address. */

const NEWS_STRINGS = {
  vi: {
    nav: "Tin tức",
    title: "Tin tức & bài viết",
    subtitle: "Ưu đãi, mẹo chăm sóc và những điều mới nhất từ chúng tôi.",
    eyebrow: "Từ blog của chúng tôi",
    latest: "Bài viết mới",
    readMore: "Đọc tiếp",
    viewAll: "Xem tất cả bài viết",
    back: "Tất cả bài viết",
    empty: "Chưa có bài viết nào. Hãy quay lại sau nhé.",
    bookCta: "Đặt lịch ngay",
    bookText: "Muốn thử dịch vụ trong bài? Chọn giờ phù hợp chỉ trong một phút.",
    minRead: "phút đọc",
    more: "Bài viết khác",
    fallbackTitle: "Tin mới",
  },
  en: {
    nav: "News",
    title: "News & articles",
    subtitle: "Offers, care tips and the latest from us.",
    eyebrow: "From our blog",
    latest: "Latest posts",
    readMore: "Read more",
    viewAll: "See all posts",
    back: "All posts",
    empty: "No posts yet. Check back soon.",
    bookCta: "Book now",
    bookText: "Want to try what you just read about? Pick a time in a minute.",
    minRead: "min read",
    more: "More posts",
    fallbackTitle: "News",
  },
  fi: {
    nav: "Ajankohtaista",
    title: "Ajankohtaista & artikkelit",
    subtitle: "Tarjouksia, hoitovinkkejä ja uusimmat kuulumiset.",
    eyebrow: "Blogistamme",
    latest: "Uusimmat julkaisut",
    readMore: "Lue lisää",
    viewAll: "Kaikki julkaisut",
    back: "Kaikki julkaisut",
    empty: "Ei vielä julkaisuja. Palaa pian takaisin.",
    bookCta: "Varaa nyt",
    bookText: "Haluatko kokeilla? Valitse sopiva aika minuutissa.",
    minRead: "min lukuaika",
    more: "Muita julkaisuja",
    fallbackTitle: "Uutinen",
  },
};
export type NewsStrings = (typeof NEWS_STRINGS)["en"];

export function newsStrings(locale: string): NewsStrings {
  return NEWS_STRINGS[locale as keyof typeof NEWS_STRINGS] ?? NEWS_STRINGS.en;
}

export const NEWS_SELECT = {
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  content: true,
  videoUrl: true,
  tag: true,
  ctaType: true,
  publishAt: true,
  updatedAt: true,
  images: { select: { id: true }, orderBy: { id: "asc" as const } },
};

export type NewsPost = {
  id: string;
  title: string | null;
  slug: string | null;
  excerpt: string | null;
  content: string | null;
  videoUrl: string | null;
  tag: string | null;
  ctaType: string | null;
  publishAt: Date;
  updatedAt: Date;
  images: { id: string }[];
};

/** A salon's live posts, newest first (pinned ones are a Fanpage thing). */
export async function getSiteNews(businessId: string, take = 30): Promise<NewsPost[]> {
  return prisma.post.findMany({
    where: { businessId, ...livePosts() },
    select: NEWS_SELECT,
    orderBy: { publishAt: "desc" },
    take,
  });
}

/** One live post by its readable address or, for posts without a title, its id. */
export async function getSiteNewsPost(businessId: string, key: string): Promise<NewsPost | null> {
  return prisma.post.findFirst({
    where: { businessId, ...livePosts(), OR: [{ slug: key }, { id: key }] },
    select: NEWS_SELECT,
  });
}

export function newsHref(salonSlug: string, post: { id: string; slug: string | null }, locale: string) {
  return `/site/${salonSlug}/news/${post.slug ?? post.id}?locale=${locale}`;
}

export function newsImage(post: { images: { id: string }[] }) {
  return post.images[0] ? `/api/posts/images/${post.images[0].id}` : null;
}

/** The post's text without the article markup (## headings, - lists). */
export function plainText(content: string | null) {
  return (content ?? "")
    .replace(/^#{1,3}\s+/gm, "")
    .replace(/^[-*]\s+/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** The heading a post shows: its title, or the first words of its text. */
export function newsTitle(post: { title: string | null; content: string | null }, s: NewsStrings) {
  if (post.title) return post.title;
  const text = plainText(post.content);
  if (!text) return s.fallbackTitle;
  const first = text.split(/(?<=[.!?])\s/)[0];
  return first.length <= 90 ? first : `${text.slice(0, 80).replace(/\s+\S*$/, "")}…`;
}

export function newsExcerpt(post: { excerpt: string | null; content: string | null; title: string | null }, max = 180) {
  if (post.excerpt) return post.excerpt;
  let text = plainText(post.content);
  // A post without a title shows its first sentence as the heading already.
  if (!post.title) {
    const first = text.split(/(?<=[.!?])\s/)[0];
    if (first.length <= 90) text = text.slice(first.length).trim();
  }
  return text.length <= max ? text : `${text.slice(0, max - 10).replace(/\s+\S*$/, "")}…`;
}

export function readingMinutes(content: string | null) {
  const words = plainText(content).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** A readable address for an article, unique within the salon. */
export async function uniquePostSlug(businessId: string, title: string, exceptPostId?: string) {
  const base = slugify(title).slice(0, 120).replace(/-+$/, "") || "bai-viet";
  for (let i = 1; i < 50; i++) {
    const candidate = i === 1 ? base : `${base}-${i}`;
    const taken = await prisma.post.findFirst({
      where: { businessId, slug: candidate, ...(exceptPostId ? { NOT: { id: exceptPostId } } : {}) },
      select: { id: true },
    });
    if (!taken) return candidate;
  }
  return `${base}-${Date.now().toString(36)}`;
}
