import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";

/** Words of the salon website's News (blog) pages, /site/<salon>/news. The
 * articles themselves are in src/lib/articles.ts. */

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
    home: "Trang chủ",
    categories: "Danh mục",
    tags: "Thẻ",
    all: "Tất cả",
    featured: "Nổi bật",
    toc: "Nội dung bài viết",
    share: "Chia sẻ bài viết",
    copyLink: "Sao chép link",
    copied: "Đã sao chép",
    related: "Bài viết liên quan",
    tagged: "Bài viết với thẻ",
    newer: "Mới hơn",
    older: "Cũ hơn",
    page: "Trang",
    updated: "Cập nhật",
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
    home: "Home",
    categories: "Categories",
    tags: "Tags",
    all: "All",
    featured: "Featured",
    toc: "In this article",
    share: "Share this article",
    copyLink: "Copy link",
    copied: "Copied",
    related: "Related articles",
    tagged: "Articles tagged",
    newer: "Newer",
    older: "Older",
    page: "Page",
    updated: "Updated",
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
    home: "Etusivu",
    categories: "Kategoriat",
    tags: "Tunnisteet",
    all: "Kaikki",
    featured: "Nosto",
    toc: "Artikkelin sisältö",
    share: "Jaa artikkeli",
    copyLink: "Kopioi linkki",
    copied: "Kopioitu",
    related: "Aiheeseen liittyvää",
    tagged: "Artikkelit tunnisteella",
    newer: "Uudemmat",
    older: "Vanhemmat",
    page: "Sivu",
    updated: "Päivitetty",
  },
};
export type NewsStrings = (typeof NEWS_STRINGS)["en"];

export function newsStrings(locale: string): NewsStrings {
  return NEWS_STRINGS[locale as keyof typeof NEWS_STRINGS] ?? NEWS_STRINGS.en;
}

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
