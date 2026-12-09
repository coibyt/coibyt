import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { ArticleEditor, type EditorArticle } from "@/components/news/article-editor";

/** Writing or editing one News article ("new" for a new one). Owner only. */
export default async function ArticleEditPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const owned = await requireOwnerOnly();
  if (!owned) {
    redirect({ href: "/business/dashboard/news", locale });
    return null;
  }
  const [business, categories, tags, article] = await Promise.all([
    prisma.business.findUniqueOrThrow({ where: { id: owned.businessId }, select: { slug: true } }),
    prisma.articleCategory.findMany({ where: { businessId: owned.businessId }, orderBy: [{ sort: "asc" }, { name: "asc" }], select: { id: true, name: true, parentId: true } }),
    prisma.articleTag.findMany({ where: { businessId: owned.businessId }, orderBy: { name: "asc" }, select: { name: true }, take: 300 }),
    id === "new"
      ? null
      : prisma.article.findFirst({ where: { id, businessId: owned.businessId }, include: { tags: { include: { tag: { select: { name: true } } } } } }),
  ]);
  if (id !== "new" && !article) notFound();
  const initial: EditorArticle | null = article
    ? {
        id: article.id,
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt ?? "",
        content: article.content,
        coverImageId: article.coverImageId,
        coverAlt: article.coverAlt ?? "",
        categoryId: article.categoryId,
        tags: article.tags.map((t) => t.tag.name),
        status: article.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
        publishAt: article.publishAt?.toISOString() ?? null,
        featured: article.featured,
        seoTitle: article.seoTitle ?? "",
        seoDescription: article.seoDescription ?? "",
        focusKeyword: article.focusKeyword ?? "",
      }
    : null;
  return <ArticleEditor key={article?.id ?? "new"} locale={locale} salonSlug={business.slug} initial={initial} categories={categories} knownTags={tags.map((t) => t.name)} />;
}
