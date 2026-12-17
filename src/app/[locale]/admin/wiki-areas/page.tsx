import { prisma } from "@/lib/prisma";
import { getAreaSchedule } from "@/lib/wiki-areas/schedule";
import { WikiAreasAdmin } from "@/components/wiki-areas-admin";
import { adminOnly } from "@/lib/admin-only";

export const dynamic = "force-dynamic";

/** Admin › Bài viết theo khu vực: queue, schedule and what has gone out. */
export default async function AdminWikiAreasPage() {
  await adminOnly();
  const now = new Date();
  const select = { id: true, locale: true, slug: true, title: true, publishAt: true } as const;
  const [schedule, queued, published, publishedCount] = await Promise.all([
    getAreaSchedule(),
    prisma.wikiAreaPost.findMany({ where: { OR: [{ publishAt: null }, { publishAt: { gt: now } }] }, orderBy: [{ position: "asc" }, { createdAt: "asc" }], select }),
    prisma.wikiAreaPost.findMany({ where: { publishAt: { lte: now } }, orderBy: { publishAt: "desc" }, take: 20, select }),
    prisma.wikiAreaPost.count({ where: { publishAt: { lte: now } } }),
  ]);
  const json = (list: typeof queued) => list.map((p) => ({ ...p, publishAt: p.publishAt?.toISOString() ?? null }));
  return <WikiAreasAdmin schedule={schedule} queued={json(queued)} published={json(published)} publishedCount={publishedCount} />;
}
