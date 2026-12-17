"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Link, useRouter } from "@/i18n/navigation";
import { useAcademyProgress, useHydrated } from "@/components/academy/use-progress";
import { ShelfHead } from "@/components/academy/shop/shelf";
import type { ShopCourse } from "@/lib/academy/shop";
import { shopStrings } from "@/lib/academy/shop-strings";
import { track, visitSource } from "@/lib/academy/track";

/** Counts the visit, and sends old links like /academy#owner to that learning path. */
export function AcademyVisit() {
  const router = useRouter();
  useEffect(() => {
    const tab = window.location.hash.slice(1);
    if (tab === "owner" || tab === "customer" || tab === "pro") router.replace(`/academy/lo-trinh?tab=${tab}`);
    else track({ e: "visit", src: visitSource() });
  }, [router]);
  return null;
}

/** "Keep learning": the courses this person has begun, the latest first. Nothing for a new visitor. */
export function ContinueLearning({ courses, locale }: { courses: ShopCourse[]; locale: string }) {
  const s = shopStrings(locale);
  const { state } = useAcademyProgress();
  const hydrated = useHydrated();
  if (!hydrated) return null;
  const begun = courses
    .flatMap((c) => {
      if (!c.lessons.some((l) => state.lessons[l])) return [];
      const isDone = (l: string) => !!state.lessons[l]?.done;
      const last = state.last && c.lessons.includes(state.last) ? state.last : null;
      const next = last && !isDone(last) ? last : c.lessons.find((l) => !isDone(l));
      if (!next) return [];
      const at = last ? Number.MAX_SAFE_INTEGER : Math.max(0, ...c.lessons.map((l) => state.lessons[l]?.done ?? 0));
      return [{ c, next, at, done: c.lessons.filter(isDone).length }];
    })
    .sort((a, b) => b.at - a.at)
    .slice(0, 3);
  if (!begun.length) return null;
  return (
    <section>
      <ShelfHead title={s.continueTitle} more={{ href: "/academy/lo-trinh", label: s.path }} />
      <ul className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2 lg:grid-cols-3">
        {begun.map(({ c, done, next }) => (
          <li key={c.id}>
            <Link href={`/academy/${next}`} className="flex items-center gap-4 rounded-2xl p-2.5 ring-1 ring-ink-100 transition hover:bg-primary-50">
              <Image src={c.image} alt="" width={240} height={135} className="aspect-video w-28 shrink-0 rounded-xl object-cover" />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-[15px] font-extrabold leading-snug text-ink-900">{c.title}</span>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-primary-100">
                  <span className="block h-full rounded-full bg-[#b08a3e]" style={{ width: `${(done / c.lessons.length) * 100}%` }} />
                </span>
                <span className="mt-1.5 flex flex-wrap items-center justify-between gap-x-2 text-[13px] text-ink-400">
                  {s.continueBody(done, c.lessons.length)}
                  <span className="font-bold text-primary-600">{s.continueCta}</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
