"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, ArrowRight, BookOpen, Calculator, CalendarPlus, Check, ChevronDown, Download, FileText, Minus, Plus, Printer } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { CURRENCY, EXAMPLE, calculate, restore, type Inputs } from "@/lib/toolkit/calc";
import type { ToolkitLang } from "@/lib/toolkit/paths";
import { DOCS, DUTIES, PLAN_COUNTRIES, PLAN_SOURCES, STAGES, SUPPLIES, TASKS, VN_BUDGET, VN_RESERVE, isPlanCountry, type DocKey, type Duty, type PlanCountry, type PlanTask, type SourceKey, type Stage, type When } from "@/lib/toolkit/plan";
import { COST_EXTRA } from "@/lib/toolkit/cost-items";
import { addDays, deadlines, isDay, toIcs, today, type CalendarItem, type Day } from "@/lib/toolkit/plan-dates";
import { LEAVING, leaveDue, type LeaveStep } from "@/lib/toolkit/plan-leaving";
import { PLAN_TEXT } from "@/lib/toolkit/plan-strings";

// Same serif as the wiki. Not imported from wiki/parts: that would ship every lesson and article to the browser.
const SERIF = "font-serif tracking-[-0.01em]";

const KEY = "varaaai-opening-plan";
/** The cost calculator's own storage, so both pages work on the same numbers. */
const COST_KEY = (c: PlanCountry) => `varaaai-opening-cost-${c}`;
/** Yearly sales above which VAT (FI) or tax and e-invoices (VN) begin. */
const LIMIT: Record<PlanCountry, number> = { VN: 1_000_000_000, FI: 20_000 };

interface Saved { country: PlanCountry; date: Day | null; staff: boolean; company: boolean; big: boolean | null; done: string[]; lastDay: Day | null }

const round = (on: boolean) => `min-h-12 rounded-xl px-3 text-[15px] font-bold ring-1 transition ${on ? "bg-primary-500 text-white ring-primary-500" : "bg-white text-ink-700 ring-ink-100 hover:ring-primary-300"}`;

export function OpeningPlan({ lang }: { lang: ToolkitLang }) {
  const x = PLAN_TEXT[lang];
  const tag = lang === "vi" ? "vi-VN" : lang === "fi" ? "fi-FI" : "en-GB";
  const [p, setP] = useState<Saved>({ country: lang === "fi" ? "FI" : "VN", date: null, staff: true, company: false, big: null, done: [], lastDay: null });
  const [cost, setCost] = useState<Inputs>(EXAMPLE[p.country]);
  const [now, setNow] = useState<Day | null>(null);
  const [open, setOpen] = useState<string[]>([]);
  const c = p.country;

  function readCost(co: PlanCountry): Inputs {
    try {
      const kept = JSON.parse(localStorage.getItem(COST_KEY(co)) ?? "null") as Partial<Inputs> | null;
      if (kept) return restore(kept, co);
    } catch {}
    return EXAMPLE[co];
  }
  useEffect(() => {
    const t = today();
    const next: Saved = { ...p, date: addDays(t, 90) };
    try {
      const kept = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Saved> | null;
      if (kept) {
        if (isPlanCountry(kept.country)) next.country = kept.country;
        if (isDay(kept.date)) next.date = kept.date;
        if (typeof kept.staff === "boolean") next.staff = kept.staff;
        if (typeof kept.company === "boolean") next.company = kept.company;
        if (typeof kept.big === "boolean") next.big = kept.big;
        if (isDay(kept.lastDay)) next.lastDay = kept.lastDay;
        if (Array.isArray(kept.done)) next.done = kept.done.filter((d) => typeof d === "string");
      }
    } catch {}
    setNow(t);
    setP(next);
    setCost(readCost(next.country));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function save(part: Partial<Saved>) {
    const next = { ...p, ...part };
    setP(next);
    if (part.country) setCost(readCost(part.country));
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }
  function saveCost(part: Partial<Inputs>) {
    const next = { ...cost, ...part };
    setCost(next);
    try {
      localStorage.setItem(COST_KEY(c), JSON.stringify(next));
    } catch {}
  }

  const r = calculate(cost);
  const yearSales = (cost.price / (1 + cost.vat / 100)) * r.expectedDay * cost.days * 12;
  const big = p.big ?? yearSales > LIMIT[c];
  const applies = (w?: When) => !w || (w === "staff" ? p.staff : w === "big" ? big : w === "small" ? !big : w === "company" ? p.company : !p.company);
  const tasks = TASKS[c].filter((t) => applies(t.when)).sort((a, b) => b.before - a.before);
  const duties = DUTIES[c].filter((d) => applies(d.when));
  const id = (k: string) => `${c}.${k}`;
  const isDone = (k: string) => p.done.includes(id(k));
  const toggle = (k: string) => save({ done: isDone(k) ? p.done.filter((d) => d !== id(k)) : [...p.done, id(k)] });
  const flip = (k: string) => setOpen((o) => (o.includes(k) ? o.filter((d) => d !== k) : [...o, k]));

  const money = (n: number) => new Intl.NumberFormat(tag, { style: "currency", currency: CURRENCY[c].code, maximumFractionDigits: 0 }).format(Math.round(n));
  const num = (n: number) => new Intl.NumberFormat(tag).format(n);
  const show = (d: Day) => new Intl.DateTimeFormat(tag, { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`));

  const doneCount = tasks.filter((t) => isDone(t.id)).length;
  const next = tasks.find((t) => !isDone(t.id));
  const example = (["rent", "renovation", "equipment", "stock"] as const).some((f) => cost[f] === EXAMPLE[c][f]);

  const dated = useMemo(() => {
    if (!p.date) return [];
    return duties
      .filter((d) => d.rule.k !== "routine")
      .map((d) => ({ d, days: deadlines(d.rule, p.date!) }))
      .sort((a, b) => a.days[0].localeCompare(b.days[0]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p]);

  function calendar() {
    if (!p.date) return;
    const items: CalendarItem[] = tasks.filter((t) => !isDone(t.id)).map((t) => ({ uid: `${c}-${t.id}`, date: addDays(p.date!, -t.before), title: t.title[lang], note: t.how[lang] }));
    items.push({ uid: `${c}-opening`, date: p.date, title: x.openingDay, note: "" });
    for (const { d, days } of dated) {
      if (d.rule.k === "monthly") items.push({ uid: `${c}-${d.id}`, date: days[0], title: d.title[lang], note: d.how[lang], repeat: { day: d.rule.day, count: 12 } });
      else days.forEach((day, i) => items.push({ uid: `${c}-${d.id}-${i}`, date: day, title: d.title[lang], note: d.how[lang] }));
    }
    if (p.staff && p.lastDay) {
      for (const s of LEAVING[c]) {
        const due = leaveDue(s.when, p.lastDay);
        if (due && !isDone(s.id)) items.push({ uid: `${c}-${s.id}-${p.lastDay}`, date: due, title: s.title[lang], note: s.how[lang] });
      }
    }
    const url = URL.createObjectURL(new Blob([toIcs(items, new Date())], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "varaaai-opening.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const docLink = (k: DocKey) => {
    const d = DOCS[k];
    const Icon = d.kind === "tool" ? Calculator : d.kind === "file" ? Download : d.kind === "read" ? BookOpen : FileText;
    const cls = "inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary-50 px-3.5 py-2 text-sm font-bold text-primary-800 ring-1 ring-primary-100 transition hover:ring-primary-300";
    const inner = <><Icon className="h-4 w-4 shrink-0 text-primary-600" aria-hidden /> {d.label[lang]}</>;
    const href = d.href(c, lang);
    return d.kind === "file" ? <a key={k} href={href} download className={cls}>{inner}</a> : <Link key={k} href={href} className={cls}>{inner}</Link>;
  };
  const sources = (keys?: SourceKey[]) =>
    keys?.length ? (
      <p className="mt-3 text-[13px] leading-relaxed text-ink-700">
        {x.source}:{" "}
        {keys.map((k, i) => (
          <span key={k}>{i > 0 && "; "}<a href={PLAN_SOURCES[k].url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink-100 underline-offset-2 hover:text-primary-600">{PLAN_SOURCES[k].name}</a></span>
        ))}
      </p>
    ) : null;

  const tick = (k: string, label: string) => (
    <label className="relative -m-2 flex shrink-0 cursor-pointer p-2">
      <input type="checkbox" checked={isDone(k)} onChange={() => toggle(k)} aria-label={label} className="peer sr-only" />
      <span className={`flex h-7 w-7 items-center justify-center rounded-lg ring-1 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500 ${isDone(k) ? "bg-primary-500 text-white ring-primary-500" : "bg-white text-transparent ring-ink-400"}`}>
        <Check className="h-4 w-4" aria-hidden />
      </span>
    </label>
  );

  const taskRow = (t: PlanTask) => {
    const due = p.date ? addDays(p.date, -t.before) : null;
    const late = !!(due && now && due < now && !isDone(t.id));
    const on = open.includes(t.id);
    return (
      <li key={t.id} className="break-inside-avoid py-4">
        <div className="flex gap-3.5">
          {tick(t.id, t.title[lang])}
          <button type="button" onClick={() => flip(t.id)} aria-expanded={on} className="flex min-w-0 flex-1 items-start justify-between gap-3 text-left">
            <span>
              <span className={`block text-base font-extrabold leading-snug ${isDone(t.id) ? "text-ink-400 line-through" : "text-ink-900"}`}>{t.title[lang]}</span>
              <span className={`mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${late ? "font-bold text-[#a3480f]" : "text-ink-700"}`}>
                {due ? (late ? x.late(show(due)) : x.by(show(due))) : x.daysBefore(t.before)}
                {t.must && <span className="rounded-md bg-[#fbf4e4] px-2 py-0.5 text-[12px] font-bold text-[#80621f]">{x.must}</span>}
              </span>
            </span>
            <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-ink-400 transition print:hidden ${on ? "rotate-180" : ""}`} aria-hidden />
          </button>
        </div>
        <div className={`${on ? "block" : "hidden print:block"} mt-3 sm:pl-11`}>
          <p className="text-base leading-relaxed text-ink-700">{t.how[lang]}</p>
          {(t.takes || t.costs) && (
            <dl className="mt-3 grid gap-2 sm:grid-cols-2">
              {t.takes && <div className="rounded-xl bg-mist-50 px-4 py-3"><dt className="text-[13px] font-bold text-ink-900">{x.takes}</dt><dd className="mt-0.5 text-sm text-ink-700">{t.takes[lang]}</dd></div>}
              {t.costs && <div className="rounded-xl bg-mist-50 px-4 py-3"><dt className="text-[13px] font-bold text-ink-900">{x.costs}</dt><dd className="mt-0.5 text-sm text-ink-700">{t.costs[lang]}</dd></div>}
            </dl>
          )}
          {t.docs.length > 0 && <div className="mt-3 flex flex-wrap gap-2 print:hidden">{t.docs.map(docLink)}</div>}
          {sources(t.src)}
        </div>
      </li>
    );
  };

  const dutyRow = (d: Duty, days?: Day[]) => {
    const on = open.includes(d.id);
    return (
      <li key={d.id} className="break-inside-avoid py-4">
        <button type="button" onClick={() => flip(d.id)} aria-expanded={on} className="flex w-full items-start justify-between gap-3 text-left">
          <span className={days ? "sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-4" : ""}>
            {days && <span className="block text-base font-extrabold tabular-nums text-[#80621f]">{show(days[0])}</span>}
            <span>
              <span className="block text-base font-extrabold leading-snug text-ink-900">{d.title[lang]}</span>
              {days && (d.rule.k === "monthly" || days.length > 1) && (
                <span className="mt-1 block text-sm text-ink-700">{d.rule.k === "monthly" ? x.everyMonth : `${x.then} ${days.slice(1).map(show).join(", ")}`}</span>
              )}
            </span>
          </span>
          <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-ink-400 transition print:hidden ${on ? "rotate-180" : ""}`} aria-hidden />
        </button>
        <div className={`${on ? "block" : "hidden print:block"} mt-2 ${days ? "sm:pl-[9.5rem]" : ""}`}>
          <p className="text-base leading-relaxed text-ink-700">{d.how[lang]}</p>
          {d.ask && <p className="mt-2 flex gap-2 text-sm font-semibold text-[#80621f]"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {x.ask}</p>}
          {d.docs.length > 0 && <div className="mt-3 flex flex-wrap gap-2 print:hidden">{d.docs.map(docLink)}</div>}
          {sources(d.src)}
        </div>
      </li>
    );
  };

  const leaveRow = (s: LeaveStep) => {
    const on = open.includes(s.id), w = s.when, l = x.leaving;
    const due = p.lastDay ? leaveDue(w, p.lastDay) : null;
    const when = w.k === "before" ? l.before : w.k === "last" ? l.onLast : w.k === "days" ? l.days(w.n) : w.k === "work" ? l.work(w.n) : w.k === "asked" ? l.asked : l.soon;
    return (
      <li key={s.id} className="break-inside-avoid py-4">
        <div className="flex gap-3.5">
          {tick(s.id, s.title[lang])}
          <button type="button" onClick={() => flip(s.id)} aria-expanded={on} className="flex min-w-0 flex-1 items-start justify-between gap-3 text-left">
            <span>
              <span className={`block text-base font-extrabold leading-snug ${isDone(s.id) ? "text-ink-400 line-through" : "text-ink-900"}`}>{s.title[lang]}</span>
              <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-700">
                {due && <span className="font-extrabold tabular-nums text-[#80621f]">{show(due)}</span>}
                {when}
                {s.must && <span className="rounded-md bg-[#fbf4e4] px-2 py-0.5 text-[12px] font-bold text-[#80621f]">{x.must}</span>}
              </span>
            </span>
            <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-ink-400 transition print:hidden ${on ? "rotate-180" : ""}`} aria-hidden />
          </button>
        </div>
        <div className={`${on ? "block" : "hidden print:block"} mt-3 sm:pl-11`}>
          <p className="text-base leading-relaxed text-ink-700">{s.how[lang]}</p>
          {s.list && <ul className="mt-3 divide-y divide-ink-100 rounded-xl bg-mist-50 px-4">{s.list.map((i) => <li key={i.en} className="py-2.5 text-[15px] leading-snug text-ink-900">{i[lang]}</li>)}</ul>}
          {s.docs.length > 0 && <div className="mt-3 flex flex-wrap gap-2 print:hidden">{s.docs.map(docLink)}</div>}
          {sources(s.src)}
        </div>
      </li>
    );
  };

  const stepper = (label: string, value: string, less: () => void, more: () => void, atMin: boolean, atMax: boolean) => (
    <div>
      <p className="text-sm font-bold text-ink-900">{label}</p>
      <div className="mt-2 flex h-12 items-center justify-between rounded-xl bg-white ring-1 ring-ink-100">
        <button type="button" onClick={less} disabled={atMin} aria-label={`${label}: −`} className="flex h-12 w-12 items-center justify-center text-ink-700 disabled:opacity-30"><Minus className="h-4 w-4" aria-hidden /></button>
        <span aria-live="polite" className="font-extrabold tabular-nums text-ink-900">{value}</span>
        <button type="button" onClick={more} disabled={atMax} aria-label={`${label}: +`} className="flex h-12 w-12 items-center justify-center text-ink-700 disabled:opacity-30"><Plus className="h-4 w-4" aria-hidden /></button>
      </div>
    </div>
  );
  const choice = (label: string, options: [string, boolean, () => void][]) => (
    <div role="group" aria-label={label}>
      <p className="text-sm font-bold text-ink-900">{label}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">{options.map(([t, on, go]) => <button key={t} type="button" aria-pressed={on} onClick={go} className={round(on)}>{t}</button>)}</div>
    </div>
  );

  const stageCard = (s: Stage, i: number, body: React.ReactNode) => {
    const own = tasks.filter((t) => t.stage === s);
    return (
      <section key={s} id={`stage-${s}`} className="scroll-mt-44 rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-7">
        <div className="flex items-start gap-4">
          <span className={`${SERIF} flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fbf4e4] text-xl font-bold text-[#80621f] ring-1 ring-[#e8d3a6]`}>{i + 1}</span>
          <div>
            <h2 className={`${SERIF} text-2xl font-bold leading-tight text-ink-900`}>{x.stages[s][0]}</h2>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-700">{x.stages[s][1]}</p>
          </div>
        </div>
        {own.length > 0 && <ul className="mt-3 divide-y divide-ink-100">{own.map(taskRow)}</ul>}
        {body}
      </section>
    );
  };

  const thin = cost.reserve < 3;
  const moneyBox = (
    <div className="mt-4 space-y-4">
      <div className="break-inside-avoid rounded-2xl bg-[#1a1326] p-5 text-white sm:p-6">
        <p className="text-sm text-white/75">{x.total}</p>
        <p className="mt-1 break-words font-serif text-4xl font-bold tabular-nums">{money(r.capital)}</p>
        <dl className="mt-4 space-y-2 border-t border-white/15 pt-4 text-sm">
          {([[x.oneOff, money(r.oneOff)], [x.reserveOf(cost.reserve), money(r.reserve)], [x.ownPay, money(cost.ownPay)], ...(r.clientsDay !== null ? [[x.clients, num(r.clientsDay)]] : []), ...(cost.cash > 0 ? [[COST_EXTRA[lang].have, money(cost.cash)], [cost.cash < r.capital ? COST_EXTRA[lang].short : COST_EXTRA[lang].spare, money(Math.abs(cost.cash - r.capital))]] : [])] as [string, string][]).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4"><dt className="text-white/75">{k}</dt><dd className="shrink-0 font-bold tabular-nums">{v}</dd></div>
          ))}
        </dl>
        {(thin || cost.ownPay === 0) && (
          <p className="mt-4 flex gap-2 text-sm font-semibold text-[#ffd9a0]"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {thin ? x.thin : x.noOwnPay}</p>
        )}
        {example && <p className="mt-4 text-[13px] leading-relaxed text-[#e8d3a6]">{x.example}</p>}
        <Link href={DOCS.cost.href(c)} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 text-[15px] font-bold text-ink-900 hover:bg-[#fbf4e4] print:hidden">
          <Calculator className="h-4 w-4" aria-hidden /> {x.enterOwn}
        </Link>
      </div>
      <div className="max-w-sm print:hidden">
        {stepper(x.reserveMonths, x.months(cost.reserve), () => saveCost({ reserve: Math.max(1, cost.reserve - 1) }), () => saveCost({ reserve: Math.min(12, cost.reserve + 1) }), cost.reserve <= 1, cost.reserve >= 12)}
      </div>
      {c === "VN" && (
        <div className="break-inside-avoid rounded-2xl ring-1 ring-[#e8d3a6]">
          <div className="p-5 sm:p-6">
            <h3 className="text-lg font-extrabold text-ink-900">{x.rangeTitle}</h3>
            <p className="mt-1 text-sm text-ink-700">{x.rangeUnit}</p>
            <ul className="mt-4 space-y-3.5">
              {VN_BUDGET.map((b) => (
                <li key={b.label.en}>
                  <p className="flex justify-between gap-3 text-[15px]"><span className="text-ink-700">{b.label[lang]}</span><span className="shrink-0 font-extrabold tabular-nums text-ink-900">{b.min}–{b.max}</span></p>
                  <div className="relative mt-1.5 h-2 rounded-full bg-mist-50"><div className="absolute inset-y-0 rounded-full bg-[#b08a3e]" style={{ left: `${(b.min / 50) * 100}%`, width: `${((b.max - b.min) / 50) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          </div>
          <dl className="space-y-2 rounded-b-2xl bg-[#fbf4e4] p-5 text-[15px] sm:p-6">
            {(() => {
              const lo = VN_BUDGET.reduce((n, b) => n + b.min, 0), hi = VN_BUDGET.reduce((n, b) => n + b.max, 0);
              return (
                <>
                  <div className="flex justify-between gap-4"><dt className="text-ink-700">{x.toOpen}</dt><dd className="font-bold tabular-nums text-ink-900">{lo}–{hi}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-ink-700">{x.reserveOf(3)}</dt><dd className="font-bold tabular-nums text-ink-900">{VN_RESERVE}</dd></div>
                  <div className="flex items-baseline justify-between gap-4 border-t border-[#e8d3a6] pt-3"><dt className="font-extrabold text-ink-900">{x.really}</dt><dd className="shrink-0 font-serif text-2xl font-bold tabular-nums text-ink-900">{lo + VN_RESERVE}–{hi + VN_RESERVE}</dd></div>
                </>
              );
            })()}
            <p className="pt-1 text-[13px] leading-relaxed text-ink-700">{x.rangeNote}</p>
          </dl>
        </div>
      )}
    </div>
  );

  const rentBox = (
    <div className="mt-2 rounded-2xl bg-mist-50 p-5 print:hidden">
      <label htmlFor="plan-rent" className="text-sm font-bold text-ink-900">{x.rent} ({CURRENCY[c].symbol})</label>
      <input id="plan-rent" inputMode="numeric" autoComplete="off" value={cost.rent ? num(cost.rent) : ""} onChange={(e) => saveCost({ rent: Number(e.target.value.replace(/\D/g, "").slice(0, 12)) })} className="input mt-2 !min-h-12 !text-base tabular-nums" />
      <p className="mt-2 text-sm leading-relaxed text-ink-700">{x.rentNote(money(cost.rent * cost.depositMonths), money(r.capital))}</p>
    </div>
  );

  const supplyBox = (
    <div className="mt-4 rounded-2xl ring-1 ring-ink-100">
      <div className="p-5 pb-0 sm:p-6 sm:pb-0">
        <h3 className="text-lg font-extrabold text-ink-900">{x.shopping(cost.seats)}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-700">{x.shoppingNote}</p>
      </div>
      <div className="grid gap-x-8 px-5 pb-5 sm:px-6 lg:grid-cols-3">
        {SUPPLIES.map((g) => (
          <div key={g.title.en} className="mt-5">
            <h4 className="text-sm font-extrabold text-[#80621f]">{g.title[lang]}</h4>
            <ul className="mt-1 divide-y divide-ink-100">
              {g.items.map((i) => (
                <li key={i.id} className="flex items-center gap-3.5 py-3">
                  {tick(i.id, i.name[lang])}
                  <span className={`flex-1 text-[15px] leading-snug ${isDone(i.id) ? "text-ink-400" : "text-ink-700"}`}>{i.name[lang]}</span>
                  <span className="shrink-0 text-right text-sm font-bold tabular-nums text-ink-900">{i.qty(cost.seats)} {i.unit[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const afterBox = (
    <div className="mt-5">
      <h3 className="text-lg font-extrabold text-ink-900">{x.habits}</h3>
      {(["day", "week", "pay", "month"] as const).map((e) => {
        const list = duties.filter((d) => d.rule.k === "routine" && d.rule.every === e);
        return list.length ? (
          <div key={e} className="mt-3 rounded-2xl bg-mist-50 px-5 pt-4">
            <p className="text-sm font-extrabold text-[#80621f]">{x.every[e]}</p>
            <ul className="divide-y divide-ink-100">{list.map((d) => dutyRow(d))}</ul>
          </div>
        ) : null;
      })}
      <h3 className="mt-8 text-lg font-extrabold text-ink-900">{x.calendar}</h3>
      <p className="mt-1 text-sm leading-relaxed text-ink-700">{x.calendarNote}</p>
      <ul className="mt-2 divide-y divide-ink-100">{dated.map(({ d, days }) => dutyRow(d, days))}</ul>
      {p.staff && (
        <div id="leaving" className="mt-8 scroll-mt-44 border-t border-ink-100 pt-7">
          <h3 className="text-lg font-extrabold text-ink-900">{x.leaving.title}</h3>
          <p className="mt-1 text-[15px] leading-relaxed text-ink-700">{x.leaving.lead}</p>
          <div className="mt-4 max-w-sm print:hidden">
            <label htmlFor="plan-last" className="text-sm font-bold text-ink-900">{x.leaving.last}</label>
            <input id="plan-last" type="date" value={p.lastDay ?? ""} onChange={(e) => save({ lastDay: isDay(e.target.value) ? e.target.value : null })} className="input mt-2 !h-12 !text-base" />
          </div>
          <ul className="mt-2 divide-y divide-ink-100">{LEAVING[c].map(leaveRow)}</ul>
          <p className="mt-2 rounded-xl bg-mist-50 px-4 py-3 text-sm leading-relaxed text-ink-700">{x.leaving.rental}</p>
          {(p.lastDay || LEAVING[c].some((s) => isDone(s.id))) && (
            <button type="button" onClick={() => save({ lastDay: null, done: p.done.filter((d) => !LEAVING[c].some((s) => id(s.id) === d)) })} className="mt-4 inline-flex min-h-12 items-center rounded-xl px-5 text-[15px] font-bold text-ink-900 ring-1 ring-ink-100 hover:ring-primary-300 print:hidden">{x.leaving.reset}</button>
          )}
        </div>
      )}
    </div>
  );
  const extra: Record<Stage, React.ReactNode> = { money: moneyBox, premises: rentBox, papers: null, prepare: supplyBox, open: afterBox };

  return (
    <div className="plan-print">
      {/* On paper only the file itself: no menu, app banner or footer. */}
      <style>{`@media print { html { font-size: 12px } body *:not(.plan-print):not(.plan-print *):not(:has(.plan-print)) { display: none !important } }`}</style>
      <p className={`${SERIF} mb-4 hidden text-3xl font-bold text-ink-900 print:block`}>{x.title}</p>
      <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-7">
        <h2 className="text-lg font-extrabold text-ink-900">{x.about}</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {choice(x.country, PLAN_COUNTRIES.map((k) => [x.countries[k], c === k, () => save({ country: k, big: null })]))}
          {stepper(x.seats, String(cost.seats), () => saveCost({ seats: Math.max(1, cost.seats - 1) }), () => saveCost({ seats: Math.min(12, cost.seats + 1) }), cost.seats <= 1, cost.seats >= 12)}
          <div>
            <label htmlFor="plan-date" className="text-sm font-bold text-ink-900">{x.date}</label>
            <input id="plan-date" type="date" value={p.date ?? ""} onChange={(e) => isDay(e.target.value) && save({ date: e.target.value })} className="input mt-2 !h-12 !text-base" />
          </div>
          {choice(x.staff, [[x.yes, p.staff, () => save({ staff: true })], [x.no, !p.staff, () => save({ staff: false })]])}
          {c === "FI" && choice(x.form, [["Toiminimi", !p.company, () => save({ company: false })], ["Osakeyhtiö", p.company, () => save({ company: true })]])}
          <div>
            {choice(x.sales[c], [[x.under, !big, () => save({ big: false })], [x.over, big, () => save({ big: true })]])}
            <p className="mt-2 text-[13px] text-ink-700">{x.salesHint(money(yearSales))}</p>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-10 -mx-1 mt-5 rounded-2xl bg-white/95 px-4 py-3 shadow-card ring-1 ring-ink-100 backdrop-blur print:hidden sm:px-5">
        <p className="text-sm font-extrabold text-ink-900" aria-live="polite">{x.progress(doneCount, tasks.length)}</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary-50"><div className="h-full rounded-full bg-primary-500 transition-all" style={{ width: `${(doneCount / tasks.length) * 100}%` }} /></div>
        <nav aria-label={x.title} className="-mx-1 mt-2.5 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
          {STAGES.map((s, i) => <a key={s} href={`#stage-${s}`} className="inline-flex min-h-10 shrink-0 items-center rounded-lg px-3 text-sm font-bold text-ink-700 ring-1 ring-ink-100 hover:text-primary-600 hover:ring-primary-300">{i + 1}. {x.stages[s][0]}</a>)}
        </nav>
      </div>

      {next && (
        <a href={`#stage-${next.stage}`} onClick={() => setOpen((o) => (o.includes(next.id) ? o : [...o, next.id]))} className="mt-5 flex items-center justify-between gap-4 rounded-3xl bg-primary-50 p-5 ring-1 ring-primary-100 transition hover:ring-primary-300 print:hidden sm:px-7">
          <span>
            <span className="block text-sm font-bold text-primary-600">{x.nextUp}</span>
            <span className="mt-1 block text-lg font-extrabold leading-snug text-ink-900">{next.title[lang]}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-primary-600" aria-hidden />
        </a>
      )}

      <div className="mt-5 space-y-5">{STAGES.map((s, i) => stageCard(s, i, extra[s]))}</div>

      <section className="mt-5 rounded-3xl bg-[#1a1326] p-6 text-white print:hidden sm:p-8">
        <h2 className={`${SERIF} text-2xl font-bold`}>{x.keep}</h2>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/80">{x.keepBody}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => window.print()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[15px] font-bold text-ink-900 hover:bg-[#fbf4e4]"><Printer className="h-4 w-4" aria-hidden /> {x.print}</button>
          <button type="button" onClick={calendar} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-bold ring-1 ring-white/40 hover:bg-white/10"><CalendarPlus className="h-4 w-4" aria-hidden /> {x.ics}</button>
        </div>
      </section>
      <p className="mt-5 text-sm leading-relaxed text-ink-700">{x.disclaimer}</p>
    </div>
  );
}
