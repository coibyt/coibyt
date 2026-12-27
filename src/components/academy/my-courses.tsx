"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { useAcademyProgress, useHydrated } from "@/components/academy/use-progress";
import { ALL, NOTEBOOK, codeFits, discounted, euros, inNotebook } from "@/lib/academy/paid";
import { paidStrings } from "@/lib/academy/paid-strings";

export interface MyCourse {
  id: string;
  title: string;
  image: string;
  /** Slugs of its lessons, in order. */
  lessons: string[];
  free: number;
  cents: number;
  /** Set when this person may open the whole course. */
  grant: { source: string; until: string | null } | null;
}

const GOLD = "bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] text-[#2f2544]";
const BTN = "inline-flex min-h-[48px] items-center justify-center rounded-full px-6 text-[15px] font-extrabold transition hover:brightness-105 disabled:opacity-50";
const H2 = "text-xl font-extrabold text-ink-900 sm:text-2xl";

type Found = { courseId: string; percentOff: number; code: string };

/** "My courses": what this person may study, a box for gift codes, and the courses they can buy. */
export function MyCourses({ courses, bundleCents, notebookCents, sell, locale, initialCode, initialCourse }: { courses: MyCourse[]; bundleCents: number; notebookCents: number; sell: boolean; locale: string; initialCode: string; initialCourse: string | null }) {
  const s = paidStrings(locale);
  const router = useRouter();
  const { state } = useAcademyProgress();
  const hydrated = useHydrated();
  const [code, setCode] = useState(initialCode);
  const [found, setFound] = useState<Found | null>(null);
  const [choice, setChoice] = useState(initialCourse ?? "");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [waiver, setWaiver] = useState(false);
  const [buyError, setBuyError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  /** The first lesson not done yet. */
  const nextOf = (lessons: string[]) => lessons.find((l) => !(hydrated && state.lessons[l]?.done)) ?? lessons[0];
  const mine = courses.filter((c) => c.grant);
  const open = courses.filter((c) => !c.grant);
  const off = found && found.percentOff < 100 ? found : null;
  /** What this one costs with the code that was entered, or null when the code doesn't change it. */
  const cut = (id: string, cents: number) => (off && codeFits(off.courseId, id) ? discounted(cents, off.percentOff) : null);
  // The seven notebook courses are also sold and given as one set, while none of them is open yet.
  const notebook = courses.filter((c) => inNotebook(c.id));
  const set = notebook.length && notebook.every((c) => !c.grant) ? { id: NOTEBOOK, title: s.notebookSet, lessons: notebook.flatMap((c) => c.lessons), free: 0, cents: notebookCents } : null;
  const picks = [...open, ...(set ? [set] : [])];
  // For sale: the set right above its own courses.
  const at = open.findIndex((c) => inNotebook(c.id));
  const sale = set ? [...open.slice(0, at), set, ...open.slice(at)] : open;

  const send = async (path: string, body: unknown) => {
    setBusy(true);
    const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as (Partial<Found> & { error?: string; url?: string }) | null;
    setBusy(false);
    return res?.ok && data ? { data, error: null } : { data: null, error: s.errors[data?.error ?? "ERROR"] ?? s.errors.ERROR };
  };

  const check = async (raw: string) => {
    setMessage(null);
    setFound(null);
    if (!raw.trim()) return;
    const { data, error } = await send("/api/academy/code", { code: raw });
    if (error) return setMessage({ ok: false, text: error });
    setFound(data as Found);
  };
  const redeem = async () => {
    if (!found) return;
    const { error } = await send("/api/academy/code", { code: found.code, courseId: choice, redeem: true });
    if (error) return setMessage({ ok: false, text: error });
    setMessage({ ok: true, text: s.codeDone });
    setFound(null);
    setCode("");
    router.refresh();
  };
  const buy = async (courseId: string) => {
    setBuyError(null);
    if (!waiver) return setBuyError(s.errors.WAIVER);
    const { data, error } = await send("/api/academy/checkout", { courseId, code: off && codeFits(off.courseId, courseId) ? off.code : null, waiver, locale });
    if (error || !data?.url) return setBuyError(error ?? s.errors.ERROR);
    window.location.assign(data.url);
  };

  // A code that came with the link (from an email or a study card) is checked right away.
  useEffect(() => {
    if (initialCode) void check(initialCode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-12">
      {mine.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map((c) => {
            const done = hydrated ? c.lessons.filter((l) => state.lessons[l]?.done).length : 0;
            return (
              <li key={c.id} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100">
                <Image src={c.image} alt="" width={640} height={360} className="aspect-video w-full object-cover" />
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg font-extrabold leading-snug text-ink-900">{c.title}</h2>
                  <p className="mt-1 text-sm font-semibold text-[#8a6a2a]">
                    {s.source[c.grant!.source] ?? ""} · {c.grant!.until ? s.until(c.grant!.until) : s.forever}
                  </p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-primary-100">
                    <span className="block h-full bg-[#b08a3e]" style={{ width: `${c.lessons.length ? (done / c.lessons.length) * 100 : 0}%` }} />
                  </div>
                  <p className="mb-4 mt-2 text-sm text-ink-700">{s.progress(done, c.lessons.length)}</p>
                  <Link href={`/academy/${nextOf(c.lessons)}`} className={`${BTN} mt-auto bg-primary-500 text-white`}>
                    {s.learn}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-3xl bg-white p-6 text-[15px] text-ink-700 shadow-card ring-1 ring-ink-100">{s.empty}</p>
      )}

      <section className="max-w-2xl rounded-3xl bg-primary-50 p-5 sm:p-7">
        <h2 className={H2}>{s.codeTitle}</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void check(code);
          }}
          className="mt-4 flex flex-col gap-2 sm:flex-row"
        >
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            aria-label={s.codeLabel}
            placeholder="ABC-12345"
            autoComplete="off"
            maxLength={40}
            className="min-h-[48px] min-w-0 flex-1 rounded-2xl border border-primary-200 bg-white px-4 text-base font-bold tracking-wide"
          />
          <button type="submit" disabled={busy || !code.trim()} className={`${BTN} bg-primary-500 text-white`}>
            {s.codeCheck}
          </button>
        </form>
        <p role="status" className={`text-[15px] font-semibold [&:not(:empty)]:mt-3 ${message?.ok ? "text-emerald-700" : "text-berry-600"}`}>
          {message?.text}
        </p>
        {off && <p className="mt-3 text-[15px] font-semibold text-emerald-700">{s.codeOff(off.percentOff)}</p>}
        {found && !off && (
          <div className="mt-4">
            <p className="text-[15px] font-semibold text-emerald-700">{found.courseId === "any" ? s.codePick : found.courseId === "all" ? s.codeAll : found.courseId === NOTEBOOK ? s.notebookSet : courses.find((c) => c.id === found.courseId)?.title}</p>
            {found.courseId === "any" && (
              <div className="mt-3 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={s.codePick}>
                {picks.map((c) => (
                  <label key={c.id} className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-2xl bg-white px-4 py-2 text-[15px] font-semibold ring-1 ${choice === c.id ? "ring-2 ring-primary-500" : "ring-primary-200"}`}>
                    <input type="radio" name="khoa" value={c.id} checked={choice === c.id} onChange={() => setChoice(c.id)} className="h-5 w-5 accent-[#624f89]" />
                    {c.title}
                  </label>
                ))}
              </div>
            )}
            <button type="button" onClick={() => void redeem()} disabled={busy || (found.courseId === "any" && !picks.some((c) => c.id === choice))} className={`${BTN} ${GOLD} mt-4`}>
              {s.codeOpen}
            </button>
          </div>
        )}
      </section>

      {sell && open.length > 0 && (
        <section id="mua" className="scroll-mt-24">
          <h2 className={H2}>{s.buyTitle}</h2>
          <p className="mt-1 text-[15px] text-ink-700">{s.onceNote}</p>
          <label className="mt-4 flex max-w-2xl cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-ink-900">
            <input type="checkbox" checked={waiver} onChange={(e) => setWaiver(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#624f89]" />
            {s.waiver}
          </label>
          <p role="alert" className="text-[15px] font-semibold text-berry-600 [&:not(:empty)]:mt-3">
            {buyError}
          </p>
          {open.length === courses.length && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-3xl bg-[#2f2544] p-5 text-white sm:p-7">
              <div>
                <h3 className="text-lg font-extrabold sm:text-xl">{s.buyBundle}</h3>
                <p className="text-[15px] text-[#d9cdee]">{s.buyBundleBody(euros(courses.reduce((n, c) => n + c.cents, 0), locale))}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-3xl font-extrabold">
                  {cut(ALL, bundleCents) !== null && <s className="mr-2 text-lg font-semibold text-[#d9cdee]">{euros(bundleCents, locale)}</s>}
                  {euros(cut(ALL, bundleCents) ?? bundleCents, locale)}
                </span>
                <button type="button" disabled={busy} onClick={() => void buy(ALL)} className={`${BTN} ${GOLD}`}>
                  {s.buyAll}
                </button>
              </div>
            </div>
          )}
          <ul className="mt-5 divide-y divide-ink-100 rounded-3xl bg-white px-5 shadow-card ring-1 ring-ink-100">
            {[...sale].sort((a, b) => Number(b.id === initialCourse) - Number(a.id === initialCourse)).map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5">
                <div className="min-w-0 flex-1 basis-52">
                  <h3 className="text-base font-extrabold text-ink-900">{c.title}</h3>
                  <p className="text-sm text-ink-700">
                    {c.free ? `${s.lessons(c.lessons.length)}, ${s.freeFirst(c.free).toLowerCase()}` : s.buyBundleBody(euros(notebook.reduce((n, k) => n + k.cents, 0), locale))}
                  </p>
                  {c.free > 0 && (
                    <Link href={`/academy/${nextOf(c.lessons.slice(0, c.free))}`} aria-label={`${s.tryFree}: ${c.title}`} className="inline-flex min-h-[40px] items-center text-sm font-bold text-primary-700 underline underline-offset-4">
                      {s.tryFree}
                    </Link>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <span className="whitespace-nowrap text-xl font-extrabold text-ink-900">
                    {cut(c.id, c.cents) !== null && <s className="mr-2 text-base font-semibold text-ink-400">{euros(c.cents, locale)}</s>}
                    {euros(cut(c.id, c.cents) ?? c.cents, locale)}
                  </span>
                  <button type="button" disabled={busy} onClick={() => void buy(c.id)} className={`${BTN} bg-primary-500 text-white`}>
                    {c.id === NOTEBOOK ? s.buyAll : s.buy}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="flex items-start gap-2 text-sm text-ink-700">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
        {s.alwaysFree}
      </p>
    </div>
  );
}
