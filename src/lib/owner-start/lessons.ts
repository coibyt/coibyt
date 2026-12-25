/** The how-to videos a new salon owner gets: one a day by email for three
 * weeks, and all of them at once on /business/start. Add or reorder slugs of
 * src/lib/academy/curriculum.ts here; the emails and the page follow. */
import { findLesson, videoFor } from "@/lib/academy";
import { pick } from "@/lib/academy/types";

const WEEKS = [
  ["ho-so-salon", "dich-vu", "nhan-vien", "gio-mo-cua", "thanh-toan-chinh-sach", "chia-se-link", "poster-qr"],
  ["lich-hen", "website-salon", "tin-nhan-ai", "danh-gia-google", "khach-hang", "bang-gia", "fanpage"],
  ["the-tich-diem", "khach-dan-khach", "email-marketing", "the-qua-tang-salon", "thanh-toan-hoa-don", "doanh-thu-nhan-vien", "tong-quan"],
];

export interface StartLesson {
  day: number;
  slug: string;
  title: string;
  summary: string;
  poster: string;
  seconds: number;
  /** The dashboard page the lesson is about. */
  href: string | null;
}

export function startWeeks(locale: string): StartLesson[][] {
  let day = 0;
  return WEEKS.map((slugs) =>
    slugs.flatMap((slug) => {
      const lesson = findLesson(slug);
      const video = lesson && videoFor(lesson, locale);
      if (!lesson || !video) return [];
      return [{ day: ++day, slug, title: pick(lesson.title, locale), summary: pick(lesson.summary, locale), poster: video.poster, seconds: video.seconds, href: lesson.href ?? null }];
    }),
  );
}

export const startLessons = (locale: string) => startWeeks(locale).flat();
export const START_DAYS = startLessons("vi").length;

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;
