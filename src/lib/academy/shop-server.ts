import { prisma } from "@/lib/prisma";
import { catalogue, findLesson, lessonsOfCourse, type CatalogueCourse } from "@/lib/academy";
import { getPaid, paidLabels } from "@/lib/academy/access";
import { inNotebook, paidText } from "@/lib/academy/paid";
import { ensureAcademyTables } from "@/lib/academy/setup";
import type { ShopCourse, ShopTopic } from "@/lib/academy/shop";
import { shopStrings } from "@/lib/academy/shop-strings";

interface Numbers {
  learners: Map<string, number>;
  ratings: Map<string, { average: number; count: number }>;
}

/** Fewer people than this and the card says nothing about them. */
const MIN_LEARNERS = 10;
const NEW_DAYS = 30;
let cache: { at: number; value: Numbers } | null = null;

/** How many different people opened a lesson of each course, and the average ratings. Kept for ten minutes; empty if the database is away. */
async function numbers(): Promise<Numbers> {
  if (cache && Date.now() - cache.at < 600_000) return cache.value;
  const value: Numbers = { learners: new Map(), ratings: new Map() };
  try {
    if (await ensureAcademyTables()) {
      const [views, groups] = await Promise.all([
        prisma.academyLessonView.findMany({ select: { slug: true, visitorId: true } }),
        prisma.academyReview.groupBy({ by: ["courseId"], where: { status: "APPROVED" }, _avg: { rating: true }, _count: { _all: true } }),
      ]);
      const people = new Map<string, Set<string>>();
      for (const v of views) {
        const id = findLesson(v.slug)?.course;
        if (id) people.set(id, (people.get(id) ?? new Set<string>()).add(v.visitorId));
      }
      for (const [id, set] of people) value.learners.set(id, set.size);
      for (const g of groups) value.ratings.set(g.courseId, { average: Math.round((g._avg.rating ?? 0) * 10) / 10, count: g._count._all });
    }
  } catch (err) {
    console.error("[academy] shop numbers", err);
  }
  cache = { at: Date.now(), value };
  return value;
}

/** "1 giờ 28 phút" / "1 h 28 min". */
export function longDuration(seconds: number, locale: string) {
  const m = Math.max(1, Math.round(seconds / 60));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (locale === "vi") return h ? `${h} giờ ${r} phút` : `${r} phút`;
  return h ? `${h} h ${r} min` : `${r} min`;
}

const topicOf = (c: CatalogueCourse): ShopTopic => (c.audience === "pro" ? "trade" : c.audience === "customer" ? "customer" : inNotebook(c.id) ? "notebook" : "owner");

/** Every course with a page of its own, as cards, in curriculum order. */
export async function shopCourses(locale: string): Promise<ShopCourse[]> {
  const s = shopStrings(locale);
  const [config, labels, n] = await Promise.all([getPaid(), paidLabels(locale), numbers()]);
  const newest = new Date(Date.now() - NEW_DAYS * 86_400_000).toISOString().slice(0, 10);
  return catalogue(locale).map((c) => {
    const paid = labels?.[c.id] ?? null;
    const learners = n.learners.get(c.id) ?? 0;
    const lessons = lessonsOfCourse(c.id).filter((l) => l.video);
    return {
      id: c.id,
      slug: c.slug,
      name: paid ? paidText(c.name) : c.name,
      title: c.title,
      image: c.image,
      audience: c.audience,
      topic: topicOf(c),
      lessons: lessons.map((l) => l.slug),
      time: longDuration(c.seconds, locale),
      updated: c.updated,
      // New = the whole course is recent, not one lesson added to an older course.
      isNew: lessons.length > 0 && lessons.every((l) => l.video!.published >= newest),
      langs: c.langs,
      cents: paid ? (config.courses.find((x) => x.id === c.id)?.cents ?? 0) : 0,
      price: paid?.label ?? s.free,
      free: paid?.free ?? null,
      learners: learners >= MIN_LEARNERS ? learners : null,
      rating: n.ratings.get(c.id) ?? null,
    };
  });
}

export const mostWatched = (list: ShopCourse[]) => [...list].sort((a, b) => (b.learners ?? 0) - (a.learners ?? 0));
