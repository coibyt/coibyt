import { redirect } from "@/i18n/navigation";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { NewsManager } from "@/components/news/news-manager";

/** News (blog) in the dashboard: every article with its status, and the
 * categories (main and sub). */
export default async function NewsDashboardPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ tab?: string }> }) {
  const { locale } = await params;
  const { tab } = await searchParams;
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const [business, articles, categories] = await Promise.all([
    prisma.business.findUniqueOrThrow({ where: { id: owned.businessId }, select: { slug: true } }),
    prisma.article.findMany({
      where: { businessId: owned.businessId },
      orderBy: [{ updatedAt: "desc" }],
      select: { id: true, title: true, slug: true, status: true, publishAt: true, updatedAt: true, wordCount: true, coverImageId: true, featured: true, categoryId: true },
    }),
    prisma.articleCategory.findMany({
      where: { businessId: owned.businessId },
      orderBy: [{ sort: "asc" }, { name: "asc" }],
      select: { id: true, name: true, slug: true, parentId: true, description: true, _count: { select: { articles: true } } },
    }),
  ]);
  return (
    <div>
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <NewsManager
        locale={locale}
        canEdit={owned.isOwner}
        salonSlug={business.slug}
        initialTab={tab === "categories" ? "categories" : "articles"}
        articles={articles.map((a) => ({ ...a, publishAt: a.publishAt?.toISOString() ?? null, updatedAt: a.updatedAt.toISOString() }))}
        categories={categories.map((c) => ({ id: c.id, name: c.name, slug: c.slug, parentId: c.parentId, description: c.description, count: c._count.articles }))}
      />
    </div>
  );
}
