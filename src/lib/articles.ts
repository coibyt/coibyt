import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { articlePlainText, firstImage, parseDoc } from "@/lib/article-render";

/** The salon website's News (blog): queries and addresses. An article is
 * live when it is PUBLISHED and its publishAt has come. */

export function liveArticleWhere(businessId: string): Prisma.ArticleWhereInput {
  return { businessId, status: "PUBLISHED", publishAt: { lte: new Date() } };
}

export const ARTICLE_CARD_SELECT = {
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  content: true,
  wordCount: true,
  coverImageId: true,
  coverAlt: true,
  featured: true,
  publishAt: true,
  updatedAt: true,
  category: { select: { id: true, name: true, slug: true, parentId: true } },
} satisfies Prisma.ArticleSelect;

export type ArticleCard = Prisma.ArticleGetPayload<{ select: typeof ARTICLE_CARD_SELECT }>;

export function articleHref(salonSlug: string, a: { slug: string }, locale: string) {
  return `/site/${salonSlug}/news/${a.slug}?locale=${locale}`;
}

export function categoryHref(salonSlug: string, c: { slug: string }, locale: string) {
  return `/site/${salonSlug}/news/c/${c.slug}?locale=${locale}`;
}

export function tagHref(salonSlug: string, t: { slug: string }, locale: string) {
  return `/site/${salonSlug}/news/tag/${t.slug}?locale=${locale}`;
}

export function articleImageUrl(id: string) {
  return `/api/articles/images/${id}`;
}

/** The article's picture for cards and sharing: its cover, else the first
 * picture in the text. */
export function articleCover(a: { coverImageId: string | null; content: string }) {
  return a.coverImageId ? articleImageUrl(a.coverImageId) : firstImage(parseDoc(a.content));
}

export function articleSummary(a: { excerpt: string | null; content: string }, max = 180) {
  if (a.excerpt) return a.excerpt;
  const text = articlePlainText(parseDoc(a.content)).replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text;
}

export function readingMinutesOf(words: number) {
  return Math.max(1, Math.round(words / 200));
}

export async function getLiveArticles(businessId: string, opts: { take?: number; skip?: number; where?: Prisma.ArticleWhereInput } = {}) {
  return prisma.article.findMany({
    where: { ...liveArticleWhere(businessId), ...opts.where },
    orderBy: [{ publishAt: "desc" }],
    take: opts.take ?? 12,
    skip: opts.skip ?? 0,
    select: ARTICLE_CARD_SELECT,
  });
}

/** Main categories with their sub-categories and how many live articles each has. */
export async function getCategoryTree(businessId: string) {
  const [cats, counts] = await Promise.all([
    prisma.articleCategory.findMany({ where: { businessId }, orderBy: [{ sort: "asc" }, { name: "asc" }], select: { id: true, name: true, slug: true, parentId: true, description: true } }),
    prisma.article.groupBy({ by: ["categoryId"], where: liveArticleWhere(businessId), _count: { _all: true } }),
  ]);
  const count = new Map(counts.map((c) => [c.categoryId, c._count._all]));
  const mains = cats.filter((c) => !c.parentId || !cats.some((p) => p.id === c.parentId));
  return mains.map((m) => {
    const children = cats.filter((c) => c.parentId === m.id).map((c) => ({ ...c, count: count.get(c.id) ?? 0 }));
    return { ...m, children, count: (count.get(m.id) ?? 0) + children.reduce((s, c) => s + c.count, 0) };
  });
}
export type CategoryTree = Awaited<ReturnType<typeof getCategoryTree>>;

export async function getPopularTags(businessId: string, take = 20) {
  const tags = await prisma.articleTag.findMany({
    where: { businessId, articles: { some: { article: liveArticleWhere(businessId) } } },
    select: { id: true, name: true, slug: true, _count: { select: { articles: true } } },
  });
  return tags.sort((a, b) => b._count.articles - a._count.articles).slice(0, take);
}

export async function uniqueArticleSlug(businessId: string, wanted: string, exceptId?: string) {
  const base = slugify(wanted).slice(0, 120) || "bai-viet";
  for (let i = 1; i < 200; i++) {
    const slug = i === 1 ? base : `${base}-${i}`;
    const hit = await prisma.article.findFirst({ where: { businessId, slug, ...(exceptId ? { id: { not: exceptId } } : {}) }, select: { id: true } });
    if (!hit) return slug;
  }
  return `${base}-${Date.now().toString(36)}`;
}

export async function uniqueCategorySlug(businessId: string, name: string, exceptId?: string) {
  const base = slugify(name).slice(0, 80) || "danh-muc";
  for (let i = 1; i < 200; i++) {
    const slug = i === 1 ? base : `${base}-${i}`;
    const hit = await prisma.articleCategory.findFirst({ where: { businessId, slug, ...(exceptId ? { id: { not: exceptId } } : {}) }, select: { id: true } });
    if (!hit) return slug;
  }
  return `${base}-${Date.now().toString(36)}`;
}

/** Tag names to tag ids, creating the new ones. */
export async function upsertTags(businessId: string, names: string[]) {
  const clean = [...new Map(names.map((n) => n.replace(/\s+/g, " ").trim().slice(0, 60)).filter(Boolean).map((n) => [slugify(n), n] as const)).entries()].filter(([s]) => s).slice(0, 20);
  const ids: string[] = [];
  for (const [slug, name] of clean) {
    const tag = await prisma.articleTag.upsert({ where: { businessId_slug: { businessId, slug } }, update: {}, create: { businessId, slug: slug.slice(0, 80), name }, select: { id: true } });
    ids.push(tag.id);
  }
  return ids;
}

/** Related reading: same category first, then shared tags, then newest. */
export async function getRelatedArticles(businessId: string, article: { id: string; categoryId: string | null; tagIds: string[] }, take = 3) {
  const not = { id: { not: article.id } };
  const picked: ArticleCard[] = [];
  const add = (list: ArticleCard[]) => list.forEach((a) => picked.length < take && !picked.some((p) => p.id === a.id) && picked.push(a));
  if (article.categoryId) add(await getLiveArticles(businessId, { take, where: { ...not, categoryId: article.categoryId } }));
  if (picked.length < take && article.tagIds.length) add(await getLiveArticles(businessId, { take, where: { ...not, tags: { some: { tagId: { in: article.tagIds } } } } }));
  if (picked.length < take) add(await getLiveArticles(businessId, { take: take + 1, where: not }));
  return picked;
}
