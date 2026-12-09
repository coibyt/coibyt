import { prisma } from "@/lib/prisma";
import { articlePlainText, countWords, parseDoc } from "@/lib/article-render";
import { uniqueArticleSlug, upsertTags } from "@/lib/articles";

/** Reads and checks an article sent by the dashboard editor. */
export type ArticleBody = {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  coverImageId?: string | null;
  coverAlt?: string;
  categoryId?: string | null;
  tags?: string[];
  status?: string;
  publishAt?: string | null;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
};

const line = (v: unknown, max: number) => {
  const s = String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  return s || null;
};

export async function articleData(businessId: string, body: ArticleBody, exceptId?: string) {
  const title = line(body.title, 200);
  if (!title) return { error: "TITLE" as const };
  const content = String(body.content ?? "");
  if (content.length > 2_000_000) return { error: "TOO_LONG" as const };
  const doc = parseDoc(content);
  if (!doc) return { error: "CONTENT" as const };
  const status = body.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
  const when = body.publishAt ? new Date(body.publishAt) : null;
  const publishAt = status === "PUBLISHED" ? (when && !isNaN(+when) ? when : new Date()) : when && !isNaN(+when) ? when : null;

  const [cover, category] = await Promise.all([
    body.coverImageId ? prisma.articleImage.findFirst({ where: { id: body.coverImageId, businessId }, select: { id: true } }) : null,
    body.categoryId ? prisma.articleCategory.findFirst({ where: { id: body.categoryId, businessId }, select: { id: true } }) : null,
  ]);
  const slug = await uniqueArticleSlug(businessId, line(body.slug, 160) ?? title, exceptId);
  const tagIds = await upsertTags(businessId, Array.isArray(body.tags) ? body.tags.map(String) : []);

  return {
    data: {
      title,
      slug,
      excerpt: line(body.excerpt, 300),
      content: JSON.stringify(doc),
      wordCount: countWords(articlePlainText(doc)),
      coverImageId: cover?.id ?? null,
      coverAlt: line(body.coverAlt, 200),
      categoryId: category?.id ?? null,
      status,
      publishAt,
      featured: !!body.featured,
      seoTitle: line(body.seoTitle, 200),
      seoDescription: line(body.seoDescription, 320),
      focusKeyword: line(body.focusKeyword, 100),
    },
    tagIds,
  };
}

export const ARTICLE_ERRORS = { TITLE: 400, TOO_LONG: 413, CONTENT: 400 } as const;
