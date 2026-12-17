"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { BookOpen, Eye, Flower2, GraduationCap, Heart, LayoutGrid, NotebookPen, Route, Scissors, Search, ShieldCheck, Sparkles, Store, User, X, type LucideIcon } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { useAcademyProgress, useHydrated } from "@/components/academy/use-progress";
import { isSaved } from "@/lib/academy/progress";
import { matches, topicLink, type ShopCourse } from "@/lib/academy/shop";
import { shopStrings, type ShopStrings } from "@/lib/academy/shop-strings";

/** The trade courses, each with its icon and a one-word label. */
const TRADES: [string, LucideIcon, "nail" | "lash" | "hair" | "spa" | "safety"][] = [
  ["p-nail", Sparkles, "nail"],
  ["p-lash", Eye, "lash"],
  ["p-hair", Scissors, "hair"],
  ["p-spa", Flower2, "spa"],
  ["p-safety", ShieldCheck, "safety"],
];

/** Where people go from the front page; also the content of the category menu. */
function shortcuts(courses: ShopCourse[], s: ShopStrings): { href: string; label: string; icon: LucideIcon }[] {
  return [
    ...TRADES.flatMap(([id, icon, key]) => {
      const c = courses.find((x) => x.id === id);
      return c ? [{ href: `/academy/khoa-hoc/${c.slug}`, label: s[key], icon }] : [];
    }),
    { href: topicLink("owner"), label: s.ownerShort, icon: Store },
    { href: topicLink("notebook"), label: s.notebook, icon: NotebookPen },
    { href: topicLink("customer"), label: s.customerShort, icon: User },
    { href: "/wiki", label: s.articles, icon: BookOpen },
    { href: "/academy/lo-trinh", label: s.path, icon: Route },
  ];
}

const ICON_BTN = "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-ink-700 transition hover:bg-primary-50 hover:text-primary-600";

/** The Academy's own bar under the site header: name, categories, search with suggestions, saved courses, my courses. */
export function AcademyBar({ courses, locale, home = false, mine = false }: { courses: ShopCourse[]; locale: string; /** on the front page the name is the page's heading */ home?: boolean; /** show the "My courses" button */ mine?: boolean }) {
  const s = shopStrings(locale);
  const router = useRouter();
  const { state } = useAcademyProgress();
  const hydrated = useHydrated();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<"menu" | "search" | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const saved = hydrated ? courses.filter((c) => isSaved(state, c.id)).length : 0;
  const hits = useMemo(() => (q.trim() ? courses.filter((c) => matches(c, q)) : []), [courses, q]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const all = `/academy/khoa-hoc?q=${encodeURIComponent(q.trim())}`;
  const name = (
    <>
      <GraduationCap className="h-6 w-6 shrink-0 text-[#b08a3e]" aria-hidden />
      <span className="truncate">{s.academy}</span>
    </>
  );
  const nameClass = "flex min-w-0 items-center gap-2 text-lg font-extrabold tracking-tight text-ink-900";

  return (
    <div ref={root} className="relative z-30 border-b border-ink-100 bg-white">
      <div className="container flex flex-wrap items-center gap-x-1 gap-y-2 py-2.5 sm:gap-x-3">
        {home ? (
          <h1 className={nameClass}>{name}</h1>
        ) : (
          <Link href="/academy" className={nameClass}>
            {name}
          </Link>
        )}
        <button
          type="button"
          aria-expanded={open === "menu"}
          onClick={() => setOpen((o) => (o === "menu" ? null : "menu"))}
          aria-label={s.menu}
          title={s.menu}
          className={`${ICON_BTN} ml-auto sm:ml-0 ${open === "menu" ? "bg-primary-50 text-primary-600" : ""}`}
        >
          {open === "menu" ? <X className="h-5 w-5" /> : <LayoutGrid className="h-5 w-5" />}
        </button>

        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (!q.trim()) return;
            setOpen(null);
            router.push(all);
          }}
          className="relative order-last w-full sm:order-none sm:mx-auto sm:w-auto sm:max-w-xl sm:flex-1"
        >
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen("search");
            }}
            onFocus={() => q.trim() && setOpen("search")}
            placeholder={s.search}
            aria-label={s.search}
            className="h-11 w-full rounded-full border border-ink-200 bg-white pl-5 pr-12 text-base text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 sm:text-[15px] [&::-webkit-search-cancel-button]:hidden"
          />
          <button type="submit" aria-label={s.search} className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full text-ink-400 hover:text-primary-600">
            <Search className="h-5 w-5" />
          </button>
          {open === "search" && q.trim() && (
            <div className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl bg-white shadow-popover ring-1 ring-ink-100">
              {hits.length ? (
                <ul>
                  {hits.slice(0, 5).map((c) => (
                    <li key={c.id}>
                      <Link href={`/academy/khoa-hoc/${c.slug}`} onClick={() => setOpen(null)} className="flex items-center gap-3 px-3 py-2.5 hover:bg-primary-50">
                        <Image src={c.image} alt="" width={160} height={90} className="h-[45px] w-20 shrink-0 rounded-lg object-cover" />
                        <span className="min-w-0 flex-1">
                          <span className="line-clamp-2 text-sm font-bold leading-snug text-ink-900">{c.name}</span>
                          <span className={`text-[13px] font-bold ${c.cents ? "text-primary-600" : "text-emerald-700"}`}>{c.price}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  {hits.length > 5 && (
                    <li className="border-t border-ink-100">
                      <Link href={all} onClick={() => setOpen(null)} className="flex min-h-[44px] items-center px-4 text-sm font-bold text-primary-600 hover:bg-primary-50">
                        {s.searchAll(q.trim())}
                      </Link>
                    </li>
                  )}
                </ul>
              ) : (
                <p className="px-4 py-3.5 text-sm text-ink-400">{s.nothing}</p>
              )}
            </div>
          )}
        </form>

        <Link href="/academy/khoa-hoc?luu=1" aria-label={s.saved} title={s.saved} className={ICON_BTN}>
          <Heart className="h-5 w-5" />
          {saved > 0 && <span className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-berry-500 px-1 text-[11px] font-bold text-white">{saved}</span>}
        </Link>
        {mine && (
          <Link href="/academy/khoa-hoc-cua-toi" title={s.mine} className="inline-flex h-11 shrink-0 items-center rounded-full bg-primary-500 px-3.5 text-sm font-bold text-white transition hover:bg-primary-600 sm:px-5">
            <User className="h-5 w-5 sm:hidden" aria-hidden />
            <span className="sr-only sm:not-sr-only">{s.mine}</span>
          </Link>
        )}
      </div>

      {open === "menu" && (
        <div className="absolute inset-x-0 top-full border-b border-ink-100 bg-white shadow-popover">
          <ul className="container grid grid-cols-2 gap-1 py-4 sm:grid-cols-3 lg:grid-cols-4">
            {[...shortcuts(courses, s), { href: "/academy/khoa-hoc", label: s.all, icon: LayoutGrid }].map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(null)} className="flex min-h-[48px] items-center gap-3 rounded-2xl px-3 text-[15px] font-bold leading-tight text-ink-900 hover:bg-primary-50">
                  <Icon className="h-5 w-5 shrink-0 text-[#b08a3e]" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** The row of icons under the banner. */
export function Shortcuts({ courses, locale }: { courses: ShopCourse[]; locale: string }) {
  const s = shopStrings(locale);
  return (
    <nav aria-label={s.menu}>
      <ul className="-mx-4 flex gap-1 overflow-x-auto px-3 pb-1 [scrollbar-width:none] lg:mx-0 lg:justify-between lg:px-0 [&::-webkit-scrollbar]:hidden">
        {shortcuts(courses, s).map(({ href, label, icon: Icon }) => (
          <li key={href} className="w-[76px] shrink-0 lg:w-24">
            <Link href={href} className="group flex flex-col items-center gap-2 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fbf4e2] text-[#8a6a2a] transition group-hover:bg-[#f3e3bd]">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="text-[13px] font-bold leading-tight text-ink-700 group-hover:text-primary-600">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
