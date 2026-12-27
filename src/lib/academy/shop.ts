/** Course cards of the Academy shop pages, as plain data the browser can use too.
 * The numbers (learners, ratings, prices) are the real ones; see shop-server.ts. */
import type { Audience } from "@/lib/academy/types";

/** The topics people can choose. "notebook" = the seven Salon Owner's Notebook courses. */
export type ShopTopic = "trade" | "owner" | "notebook" | "customer";
export const TOPICS: { id: ShopTopic; param: string }[] = [
  { id: "trade", param: "nghe" },
  { id: "owner", param: "chu-salon" },
  { id: "notebook", param: "so-tay" },
  { id: "customer", param: "khach-hang" },
];
export const topicLink = (t: ShopTopic) => `/academy/khoa-hoc?nhom=${TOPICS.find((x) => x.id === t)!.param}`;

export interface ShopCourse {
  id: string;
  slug: string;
  name: string;
  /** Short title, e.g. "Nghề Nail". */
  title: string;
  image: string;
  audience: Audience;
  topic: ShopTopic;
  /** Slugs of the lessons that have a video, in order. */
  lessons: string[];
  time: string;
  updated: string;
  isNew: boolean;
  langs: string[];
  /** Price in cents (0 = free), and how it is written on the card. */
  cents: number;
  price: string;
  /** Lessons open to everyone, for a course that is sold. */
  free: number | null;
  /** People who opened a lesson; null while there are only a few. */
  learners: number | null;
  rating: { average: number; count: number } | null;
}

/** Text without accents, for searching. */
const fold = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();

export function matches(c: ShopCourse, query: string, extra = "") {
  const words = fold(query).split(/\s+/).filter(Boolean);
  const hay = fold(`${c.name} ${c.title} ${extra}`);
  return words.every((w) => hay.includes(w));
}
