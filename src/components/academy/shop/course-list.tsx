"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAcademyProgress, useHydrated } from "@/components/academy/use-progress";
import { ShopCard } from "@/components/academy/shop/course-card";
import { isSaved } from "@/lib/academy/progress";
import { TOPICS, matches, type ShopCourse, type ShopTopic } from "@/lib/academy/shop";
import { shopStrings } from "@/lib/academy/shop-strings";

const SORTS = ["top", "new", "cheap"] as const;
interface Filter {
  q: string;
  topic: string;
  price: string;
  lang: string;
  saved: boolean;
  sort: (typeof SORTS)[number];
}

const read = (p: { get(name: string): string | null }): Filter => {
  const one = (name: string, allowed: readonly string[]) => allowed.find((x) => x === p.get(name)) ?? "";
  return {
    q: (p.get("q") ?? "").slice(0, 80),
    topic: one("nhom", TOPICS.map((t) => t.param)),
    price: one("gia", ["free", "paid"]),
    lang: one("tieng", ["en", "fi"]),
    saved: p.get("luu") === "1",
    sort: SORTS.find((x) => x === p.get("xep")) ?? "top",
  };
};

const write = (f: Filter) => {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.topic) p.set("nhom", f.topic);
  if (f.price) p.set("gia", f.price);
  if (f.lang) p.set("tieng", f.lang);
  if (f.saved) p.set("luu", "1");
  if (f.sort !== "top") p.set("xep", f.sort);
  const text = p.toString();
  return text ? `?${text}` : "";
};

/** Every course, with filters that stay in the address so a filtered list can be shared. */
export function CourseList({ courses, locale }: { courses: ShopCourse[]; locale: string }) {
  const s = shopStrings(locale);
  const params = useSearchParams();
  const [f, setF] = useState<Filter>(() => read(params));
  const { state } = useAcademyProgress();
  const hydrated = useHydrated();

  // A link to another filter (menu, search) while this page is open.
  useEffect(() => setF(read(params)), [params]);

  const set = (change: Partial<Filter>) => {
    const next = { ...f, ...change };
    setF(next);
    window.history.replaceState(null, "", `${window.location.pathname}${write(next)}`);
  };

  const topicName: Record<ShopTopic, string> = { trade: s.trade, owner: s.owner, notebook: s.notebook, customer: s.customer };
  const topic = TOPICS.find((t) => t.param === f.topic);
  const shown = courses
    .filter(
      (c) =>
        (!topic || c.topic === topic.id) &&
        (!f.price || (f.price === "free") === (c.cents === 0)) &&
        (!f.lang || c.langs.includes(f.lang)) &&
        (!f.saved || (hydrated && isSaved(state, c.id))) &&
        matches(c, f.q, topicName[c.topic])
    )
    .sort((a, b) => (f.sort === "new" ? b.updated.localeCompare(a.updated) : f.sort === "cheap" ? a.cents - b.cents : (b.learners ?? 0) - (a.learners ?? 0)));

  const chip = (on: boolean) => `inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-4 text-sm font-bold transition ${on ? "bg-primary-500 text-white" : "bg-white text-ink-700 ring-1 ring-inset ring-ink-200 hover:bg-primary-50"}`;
  const pick = "h-10 rounded-full border border-ink-200 bg-white px-3 text-sm font-bold text-ink-700";
  const title = f.saved ? s.saved : topic ? topicName[topic.id] : f.q ? `“${f.q}”` : s.listTitle;

  return (
    <div className="container pb-20 pt-6 sm:pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{title}</h1>
        <p role="status" className="text-sm font-semibold text-ink-400">
          {s.found(shown.length)}
        </p>
      </div>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label={s.topic}>
        <button type="button" aria-pressed={!topic && !f.saved} onClick={() => set({ topic: "", saved: false })} className={chip(!topic && !f.saved)}>
          {s.any}
        </button>
        {TOPICS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t === topic} onClick={() => set({ topic: t.param, saved: false })} className={chip(t === topic)}>
            {topicName[t.id]}
          </button>
        ))}
        <button type="button" aria-pressed={f.saved} onClick={() => set({ saved: !f.saved, topic: "" })} className={chip(f.saved)}>
          {s.saved}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <select aria-label={s.price} value={f.price} onChange={(e) => set({ price: e.target.value })} className={pick}>
          <option value="">{`${s.price}: ${s.any}`}</option>
          <option value="free">{s.free}</option>
          <option value="paid">{s.paid}</option>
        </select>
        <select aria-label={s.language} value={f.lang} onChange={(e) => set({ lang: e.target.value })} className={pick}>
          <option value="">{`${s.language}: ${s.any}`}</option>
          <option value="en">English</option>
          <option value="fi">Suomi</option>
        </select>
        <select aria-label={s.sort} value={f.sort} onChange={(e) => set({ sort: SORTS.find((x) => x === e.target.value) ?? "top" })} className={pick}>
          <option value="top">{s.sortTop}</option>
          <option value="new">{s.sortNew}</option>
          <option value="cheap">{s.sortCheap}</option>
        </select>
        {write({ ...f, sort: "top" }) !== "" && (
          <button type="button" onClick={() => set({ q: "", topic: "", price: "", lang: "", saved: false })} className="min-h-[40px] px-2 text-sm font-bold text-primary-600 underline underline-offset-4">
            {s.clear}
          </button>
        )}
      </div>

      {shown.length ? (
        <ul className="mt-7 grid grid-cols-1 gap-x-5 gap-y-9 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {shown.map((c) => (
            <li key={c.id}>
              <ShopCard c={c} locale={locale} sizes="(min-width: 1024px) 25vw, (min-width: 480px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-2xl bg-mist-50 p-6 text-[15px] text-ink-700">{f.saved ? s.savedEmpty : s.nothing}</p>
      )}
    </div>
  );
}
