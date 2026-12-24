"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, ArrowRight, BookOpen, Calculator, Check, CheckCircle2, ChevronDown, Download, FileText, HelpCircle, Printer, Trash2, Trophy } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { EXAMPLE, calculate, restore, type Inputs } from "@/lib/toolkit/calc";
import { makeDocx, type Block } from "@/lib/toolkit/docx";
import { COST_PATH, type ToolkitLang } from "@/lib/toolkit/paths";
import { DOCS } from "@/lib/toolkit/plan";
import { CHECKS, CRITERIA, EMPTY_PAPER, MAX_SCORE, MUSTS, NEVER_STORED, PAPER_FIELDS, PASS, PREMISES_SOURCES, ROLES, ROOM, ROOM_LABELS, depositPaper, digits, handoverPaper, inWords, type Paper, type PaperField } from "@/lib/toolkit/premises";
import { PREMISES_TEXT } from "@/lib/toolkit/premises-strings";

// Not imported from wiki/parts: that would ship every lesson and article to the browser.
const SERIF = "font-serif tracking-[-0.01em]";
const KEY = "varaaai-premises";
const COST_KEY = "varaaai-opening-cost-VN";
const PLACE_FIELDS = ["name", "phone", "rent", "area", "months"] as const;
type PlaceField = (typeof PLACE_FIELDS)[number];
type Answer = "yes" | "no";
type Place = Record<PlaceField, string> & { scores: Record<string, number>; musts: Record<string, Answer> };
type Room = { state: number; note: string };
interface Saved { places: Place[]; checks: string[]; paper: Paper; room: Room[] }

const newPlace = (): Place => ({ name: "", phone: "", rent: "", area: "", months: "", scores: {}, musts: {} });
const fresh = (): Saved => ({ places: [newPlace(), newPlace(), newPlace()], checks: [], paper: { ...EMPTY_PAPER }, room: ROOM.map(() => ({ state: -1, note: "" })) });
const ALL = CRITERIA.flatMap((g) => g.items.map((i) => i.id));
const VN_STATES = ["Tốt", "Dùng được", "Hỏng"];
const MONEY: string[] = ["rent", "hold", "powerPrice", "waterPrice"];
const DATES: PaperField[] = ["date", "signBy", "handDate"];
const NUMERIC: PaperField[] = ["aId", "bId", "area", "years", "months", "freeDays", "refundDays", "hold", "rent", "powerPrice", "waterPrice", "power", "water"];
const WIDE: PaperField[] = ["aHome", "bHome", "address", "aPaper"];
const dotted = (s: string) => (digits(s) ? new Intl.NumberFormat("vi-VN").format(digits(s)) : "");

type Verdict = "no" | "ask" | "part" | "low" | "good";
function judge(p: Place) {
  const scored = ALL.filter((i) => p.scores[i]).length;
  const total = ALL.reduce((n, i) => n + (p.scores[i] ?? 0), 0);
  const verdict: Verdict = MUSTS.some((m) => p.musts[m.id] === "no") ? "no" : scored < ALL.length ? "part" : MUSTS.some((m) => !p.musts[m.id]) ? "ask" : total < PASS ? "low" : "good";
  return { scored, total, verdict };
}

/** What was kept on this device, checked field by field. */
function revive(raw: string | null): Saved {
  const s = fresh();
  try {
    const k = JSON.parse(raw ?? "null") as Partial<Saved> | null;
    if (!k) return s;
    s.places = s.places.map((p, i) => {
      const o = k.places?.[i];
      if (!o) return p;
      for (const f of PLACE_FIELDS) if (typeof o[f] === "string") p[f] = o[f];
      for (const id of ALL) if ([1, 2, 3, 4, 5].includes(o.scores?.[id])) p.scores[id] = o.scores[id];
      for (const m of MUSTS) if (o.musts?.[m.id] === "yes" || o.musts?.[m.id] === "no") p.musts[m.id] = o.musts[m.id];
      return p;
    });
    if (Array.isArray(k.checks)) s.checks = k.checks.filter((c) => typeof c === "string");
    for (const f of PAPER_FIELDS) if (typeof k.paper?.[f] === "string") s.paper[f] = k.paper[f];
    if (k.paper && ROLES.includes(k.paper.role)) s.paper.role = k.paper.role;
    s.paper.cash = k.paper?.cash === true;
    s.room = s.room.map((r, i) => ({ state: [0, 1, 2].includes(k.room?.[i]?.state as number) ? k.room![i].state : -1, note: typeof k.room?.[i]?.note === "string" ? k.room[i].note : "" }));
  } catch {}
  return s;
}

/** The same blocks that go into the Word file, on screen and on paper. */
function PaperView({ blocks }: { blocks: Block[] }) {
  return (
    <div style={{ fontFamily: '"Times New Roman", Times, serif' }} className="space-y-2 text-[15px] leading-relaxed text-black print:space-y-1.5 print:text-[14px] print:leading-snug">
      {blocks.map((b, i) => {
        switch (b.k) {
          case "title": return <p key={i} className="pb-1 pt-3 text-center text-xl font-bold">{b.text}</p>;
          case "center": return <p key={i} className={`!mt-0 text-center ${b.bold ? "font-bold" : ""}`}>{b.text}</p>;
          case "h": return <p key={i} className="break-after-avoid pt-2 font-bold">{b.text}</p>;
          case "p": return <p key={i} className="whitespace-pre-wrap break-words">{b.text}</p>;
          case "bullet": return <p key={i} className="pl-4 -indent-4">–&nbsp; {b.text}</p>;
          case "table":
            return (
              <table key={i} className="w-full table-fixed border-collapse text-[14px] print:text-[13px]">
                <colgroup>{b.widths.map((w, j) => <col key={j} style={{ width: `${(w / b.widths.reduce((a, c) => a + c, 0)) * 100}%` }} />)}</colgroup>
                <tbody>
                  {b.rows.map((r, j) => (
                    <tr key={j} className="break-inside-avoid">{r.map((c, n) => (j === 0 ? <th key={n} className="border border-neutral-400 bg-neutral-100 p-1.5 text-left font-bold">{c}</th> : <td key={n} className="break-words border border-neutral-400 p-1.5 align-top">{c}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            );
          case "sign":
            return (
              <div key={i} className="grid break-inside-avoid grid-cols-2 gap-6 pb-20 pt-5 text-center">
                {[b.a, b.b].map((n) => <div key={n}><p className="font-bold">{n}</p><p className="text-[14px]">{b.line}</p></div>)}
              </div>
            );
        }
      })}
    </div>
  );
}

const card = "scroll-mt-28 rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-7";
const pill = (on: boolean) => `min-h-11 rounded-xl px-3 text-[15px] font-bold ring-1 transition ${on ? "bg-primary-500 text-white ring-primary-500" : "bg-white text-ink-700 ring-ink-100 hover:ring-primary-300"}`;
const solid = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary-500 px-5 text-[15px] font-bold text-white transition hover:bg-primary-600";
const line = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[15px] font-bold text-primary-700 ring-1 ring-primary-200 transition hover:bg-primary-50";
const TONE: Record<Verdict, string> = { no: "text-[#b3372b]", ask: "text-[#80621f]", part: "text-ink-700", low: "text-[#80621f]", good: "text-[#1f7a4a]" };

export function PremisesTool({ lang }: { lang: ToolkitLang }) {
  const x = PREMISES_TEXT[lang];
  const [s, setS] = useState<Saved>(fresh);
  const [at, setAt] = useState(0);
  const [cost, setCost] = useState<Inputs>(EXAMPLE.VN);
  const [printing, setPrinting] = useState<Block[] | null>(null);
  const [told, setTold] = useState<"" | "cost" | "paper">("");

  useEffect(() => {
    setS(revive(localStorage.getItem(KEY)));
    try {
      const kept = JSON.parse(localStorage.getItem(COST_KEY) ?? "null") as Partial<Inputs> | null;
      if (kept) setCost(restore(kept, "VN"));
    } catch {}
  }, []);
  useEffect(() => {
    if (!printing) return;
    window.print();
    setPrinting(null);
  }, [printing]);

  function save(part: Partial<Saved>) {
    const next = { ...s, ...part };
    setS(next);
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...next, paper: { ...next.paper, ...Object.fromEntries(NEVER_STORED.map((f) => [f, ""])) } }));
    } catch {}
  }
  const place = s.places[at];
  const setPlace = (part: Partial<Place>) => {
    setTold("");
    save({ places: s.places.map((p, i) => (i === at ? { ...p, ...part } : p)) });
  };
  const setPaper = (part: Partial<Paper>) => save({ paper: { ...s.paper, ...part } });
  const setRoom = (i: number, part: Partial<Room>) => save({ room: s.room.map((r, j) => (j === i ? { ...r, ...part } : r)) });

  const judged = s.places.map(judge);
  const now = judged[at];
  // Only places that can still be rented and are scored in full compete for the lead.
  const ready = judged.map((j, i) => ({ ...j, i })).filter((j) => j.verdict !== "no" && j.scored === ALL.length).sort((a, b) => b.total - a.total);
  const best = ready.length > 0 && (ready.length === 1 || ready[0].total > ready[1].total) && judged.filter((j) => j.scored > 0).length > 1 ? ready[0].i : -1;
  const sales = (cost.price / (1 + cost.vat / 100)) * calculate(cost).expectedDay * cost.days;
  const rentShare = digits(place.rent) > 0 && sales > 0 ? (digits(place.rent) / sales) * 100 : null;
  const tag = lang === "vi" ? "vi-VN" : lang === "fi" ? "fi-FI" : "en-GB";
  const num = (n: number) => new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(n);
  const label = (i: number) => s.places[i].name.trim() || x.score.place(i + 1);

  function toCost() {
    const next = { ...cost, rent: digits(place.rent), ...(digits(place.months) ? { depositMonths: digits(place.months) } : {}) };
    setCost(next);
    try {
      localStorage.setItem(COST_KEY, JSON.stringify(next));
      setTold("cost");
    } catch {}
  }
  function toPaper() {
    const p = place;
    setPaper({ address: p.name || s.paper.address, aPhone: p.phone || s.paper.aPhone, rent: p.rent || s.paper.rent, area: p.area || s.paper.area, months: p.months || s.paper.months });
    setTold("paper");
  }
  function clear() {
    if (!window.confirm(x.clearAsk)) return;
    try {
      localStorage.removeItem(KEY);
    } catch {}
    setS(fresh());
    setTold("");
  }

  const deposit = depositPaper(s.paper);
  const hand = handoverPaper(s.paper, s.room.map((r) => ({ state: VN_STATES[r.state] ?? "", note: r.note })));
  function word(blocks: Block[], name: string) {
    const url = URL.createObjectURL(makeDocx(blocks, "vi-VN"));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name}.docx`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  const mark = { yes: x.yes, no: x.no } as const;
  const comparison = (): Block[] => [
    { k: "title", text: x.score.title },
    { k: "table", widths: [6, 2, 2, 2], rows: [
      [x.criterion, ...s.places.map((_, i) => x.score.place(i + 1))],
      [x.score.name, ...s.places.map((p) => p.name)],
      [x.score.phone, ...s.places.map((p) => p.phone)],
      [`${x.score.rent} (₫)`, ...s.places.map((p) => p.rent)],
      [`${x.score.area} (m²)`, ...s.places.map((p) => p.area)],
      ...MUSTS.map((m) => [m.title[lang], ...s.places.map((p) => (p.musts[m.id] ? mark[p.musts[m.id]] : ""))]),
      ...CRITERIA.flatMap((g) => g.items.map((c) => [c.name[lang], ...s.places.map((p) => String(p.scores[c.id] ?? ""))])),
      [`${x.total} (/${MAX_SCORE}, ≥ ${PASS})`, ...judged.map((j) => (j.scored ? String(j.total) : ""))],
    ] },
    { k: "p", text: x.mustsLead },
  ];
  const checklist = (): Block[] => [
    { k: "title", text: x.checks.title },
    ...CHECKS.flatMap((g): Block[] => [{ k: "h", text: g.title[lang] }, ...g.items.map((c): Block => ({ k: "p", text: `${s.checks.includes(c.id) ? "☑" : "☐"}  ${c.name[lang]}. ${c.write[lang]}` }))]),
    { k: "p", text: x.lawyer },
  ];

  const input = (f: PaperField) => {
    const v = s.paper[f];
    return (
      <div key={f} className={`flex flex-col justify-end ${WIDE.includes(f) ? "sm:col-span-2" : ""}`}>
        <label htmlFor={`pr-${f}`} className="mb-1.5 block text-sm font-semibold leading-snug text-ink-700">{x.f[f]}</label>
        <input
          id={`pr-${f}`}
          type={DATES.includes(f) ? "date" : "text"}
          inputMode={f.endsWith("Phone") ? "tel" : NUMERIC.includes(f) ? "decimal" : undefined}
          autoComplete="off"
          value={v}
          onChange={(e) => setPaper({ [f]: MONEY.includes(f) ? dotted(e.target.value) : e.target.value })}
          className="input !text-base"
        />
        {f === "hold" && digits(v) > 0 && <p className="mt-1.5 text-sm text-ink-700">{inWords(digits(v))}</p>}
      </div>
    );
  };
  const heading = (n: number, title: string, lead: string) => (
    <div className="flex items-start gap-4">
      <span className={`${SERIF} flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fbf4e4] text-xl font-bold text-[#80621f] ring-1 ring-[#e8d3a6]`}>{n}</span>
      <div>
        <h2 className={`${SERIF} text-2xl font-bold leading-tight text-ink-900`}>{title}</h2>
        <p className="mt-1 text-[15px] leading-relaxed text-ink-700">{lead}</p>
      </div>
    </div>
  );
  const paperBox = (blocks: Block[], file: string) => (
    <>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={() => word(blocks, file)} className={solid}><Download className="h-4 w-4" aria-hidden /> {x.word}</button>
        <button type="button" onClick={() => setPrinting(blocks)} className={line}><Printer className="h-4 w-4" aria-hidden /> {x.print}</button>
      </div>
      <details className="group mt-4 rounded-2xl ring-1 ring-ink-100">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2"><FileText className="h-4 w-4 text-primary-600" aria-hidden /> {x.preview}</span>
          <ChevronDown className="h-5 w-5 transition group-open:rotate-180" aria-hidden />
        </summary>
        <div lang="vi" className="border-t border-ink-100 p-4 sm:p-8"><PaperView blocks={blocks} /></div>
      </details>
    </>
  );
  const icon = (v: Verdict) => (v === "good" ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> : v === "part" ? null : v === "ask" ? <HelpCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> : <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />);

  return (
    <>
      {/* Straight under <body>, so a print-out holds the paper alone, without the site's header and footer. */}
      {printing && createPortal(
        <div id="paper-print" className="hidden print:block">
          <style>{"@media print{@page{size:A4;margin:15mm}html,body{background:#fff!important}body>*:not(#paper-print){display:none!important}}"}</style>
          <PaperView blocks={printing} />
        </div>,
        document.body,
      )}
      <div className="space-y-5 print:hidden">
        <p className="rounded-2xl bg-white px-5 py-4 text-[15px] leading-relaxed text-ink-700 ring-1 ring-ink-100">{x.country}</p>
        <nav aria-label={x.name} className="flex gap-2 overflow-x-auto pb-1">
          {x.parts.map((p, i) => <a key={p} href={`#part-${i + 1}`} className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-white px-4 text-[15px] font-bold text-ink-700 ring-1 ring-ink-100 hover:text-primary-600 hover:ring-primary-300">{i + 1}. {p}</a>)}
        </nav>

        <section id="part-1" className={card}>
          {heading(1, x.score.title, x.score.lead)}
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {s.places.map((p, i) => (
              <button key={i} type="button" aria-pressed={at === i} onClick={() => { setAt(i); setTold(""); }} className={`relative rounded-2xl p-3 text-left ring-1 transition sm:p-4 ${at === i ? "bg-[#1a1326] text-white ring-[#1a1326]" : "bg-white text-ink-900 ring-ink-100 hover:ring-primary-300"}`}>
                <span className={`block truncate text-[13px] font-semibold ${at === i ? "text-white/75" : "text-ink-700"}`}>{label(i)}</span>
                <span className={`${SERIF} mt-1 block text-3xl font-bold tabular-nums`}>{judged[i].scored ? judged[i].total : "–"}<span className="text-sm font-normal opacity-70">/{MAX_SCORE}</span></span>
                {best === i && <span className={`mt-1 flex items-center gap-1 text-[12px] font-bold leading-tight ${at === i ? "text-[#e8d3a6]" : "text-[#80621f]"}`}><Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden /> {x.best}</span>}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
            {PLACE_FIELDS.map((f) => (
              <div key={f} className={f === "name" ? "sm:col-span-2" : ""}>
                <label htmlFor={`pl-${f}`} className="mb-1.5 block text-sm font-semibold text-ink-700">{x.score[f]}</label>
                <div className="relative">
                  <input id={`pl-${f}`} autoComplete="off" inputMode={f === "phone" ? "tel" : f === "name" ? undefined : "decimal"} value={place[f]} onChange={(e) => setPlace({ [f]: f === "rent" ? dotted(e.target.value) : e.target.value })} className={`input !text-base ${f === "rent" || f === "area" || f === "months" ? "!pr-20" : ""}`} />
                  {f !== "name" && f !== "phone" && <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-ink-400">{f === "rent" ? "₫" : f === "area" ? "m²" : x.score.monthsUnit}</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl bg-[#fbf4e4] p-4 ring-1 ring-[#e8d3a6] sm:p-5">
            <h3 className="text-lg font-extrabold text-ink-900">{x.musts}</h3>
            <p className="mt-1 text-[15px] text-ink-700">{x.mustsLead}</p>
            <ul className="mt-4 space-y-4">
              {MUSTS.map((m) => (
                <li key={m.id} className="sm:flex sm:items-center sm:justify-between sm:gap-5">
                  <div>
                    <p className="font-bold leading-snug text-ink-900">{m.title[lang]}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-700">{m.how[lang]}</p>
                  </div>
                  <div role="group" aria-label={m.title[lang]} className="mt-2 grid shrink-0 grid-cols-3 gap-2 sm:mt-0 sm:w-64">
                    {([["yes", x.yes], ["no", x.no], [undefined, x.ask]] as const).map(([v, name]) => {
                      const on = place.musts[m.id] === v;
                      return <button key={name} type="button" aria-pressed={on} onClick={() => { const next = { ...place.musts }; if (v) next[m.id] = v; else delete next[m.id]; setPlace({ musts: next }); }} className={`min-h-11 rounded-xl px-1 text-sm font-bold ring-1 transition ${on ? (v === "yes" ? "bg-[#1f7a4a] text-white ring-[#1f7a4a]" : v === "no" ? "bg-[#b3372b] text-white ring-[#b3372b]" : "bg-ink-700 text-white ring-ink-700") : "bg-white text-ink-700 ring-ink-100"}`}>{name}</button>;
                    })}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {CRITERIA.map((g) => (
            <div key={g.title.en} className="mt-7">
              <div className="flex items-baseline justify-between gap-3 border-b border-ink-100 pb-2">
                <h3 className="text-lg font-extrabold text-ink-900">{g.title[lang]}</h3>
                <span className="shrink-0 text-sm font-bold tabular-nums text-ink-700">{g.items.reduce((n, i) => n + (place.scores[i.id] ?? 0), 0)}/{g.items.length * 5}</span>
              </div>
              <ul className="divide-y divide-ink-100">
                {g.items.map((c) => (
                  <li key={c.id} className="py-3.5 sm:flex sm:items-center sm:justify-between sm:gap-5">
                    <div>
                      <p className="text-[15px] font-semibold leading-snug text-ink-900">{c.name[lang]}</p>
                      {c.id === "c14" && rentShare !== null && <p className="mt-1 text-sm text-ink-700">{x.share(num(rentShare))} {rentShare > 15 ? x.shareHigh : x.shareOk}</p>}
                    </div>
                    <div role="group" aria-label={c.name[lang]} className="mt-2.5 grid shrink-0 grid-cols-5 gap-2 sm:mt-0 sm:w-64">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button key={n} type="button" aria-pressed={place.scores[c.id] === n} onClick={() => setPlace({ scores: { ...place.scores, [c.id]: n } })} className={pill(place.scores[c.id] === n)}>{n}</button>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div aria-live="polite" className="mt-6 rounded-2xl bg-mist-50 p-5 ring-1 ring-ink-100">
            <p className="text-sm font-semibold text-ink-700">{label(at)} · {x.scored(now.scored)}</p>
            <p className={`${SERIF} mt-1 text-4xl font-bold tabular-nums text-ink-900`}>{now.total}<span className="text-lg font-normal text-ink-700">/{MAX_SCORE}</span></p>
            <p className={`mt-1 flex gap-2 text-[15px] font-bold ${TONE[now.verdict]}`}>{icon(now.verdict)} {x.verdict[now.verdict]}</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {now.verdict !== "no" && <button type="button" onClick={toPaper} className={solid}>{told === "paper" ? <Check className="h-4 w-4" aria-hidden /> : <FileText className="h-4 w-4" aria-hidden />} {told === "paper" ? x.toPaperDone : x.toPaper}</button>}
              {digits(place.rent) > 0 && (told === "cost"
                ? <Link href={`${COST_PATH}?country=VN`} className={line}><Check className="h-4 w-4" aria-hidden /> {x.used}. {x.openCost} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                : <button type="button" onClick={toCost} className={line}><Calculator className="h-4 w-4" aria-hidden /> {x.use}</button>)}
              <button type="button" onClick={() => setPrinting(comparison())} className={line}><Printer className="h-4 w-4" aria-hidden /> {x.printScore}</button>
            </div>
          </div>
        </section>

        <section id="part-2" className={card}>
          {heading(2, x.checks.title, x.checks.lead)}
          <p className="mt-4 text-sm font-bold text-primary-700">{x.checks.done(CHECKS.flatMap((g) => g.items).filter((c) => s.checks.includes(c.id)).length)}</p>
          {CHECKS.map((g) => (
            <div key={g.title.en} className="mt-5">
              <h3 className="border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">{g.title[lang]}</h3>
              <ul className="divide-y divide-ink-100">
                {g.items.map((c) => {
                  const on = s.checks.includes(c.id);
                  return (
                    <li key={c.id} className="flex gap-3 py-4">
                      <button type="button" role="checkbox" aria-checked={on} aria-label={c.name[lang]} onClick={() => save({ checks: on ? s.checks.filter((d) => d !== c.id) : [...s.checks, c.id] })} className="-m-2 flex h-11 w-11 shrink-0 items-center justify-center">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-md ring-2 ${on ? "bg-primary-500 text-white ring-primary-500" : "bg-white ring-ink-200"}`}>{on && <Check className="h-4 w-4" aria-hidden />}</span>
                      </button>
                      <div className="min-w-0">
                        <p className="font-bold leading-snug text-ink-900">{c.name[lang]}</p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700"><strong className="text-ink-900">{x.checks.write}:</strong> {c.write[lang]}</p>
                        <p className="mt-2 rounded-xl bg-primary-50 px-3.5 py-2.5 text-[15px] leading-relaxed text-ink-900"><span className="block text-[13px] font-bold text-primary-700">{x.checks.say}</span>“{c.say[lang]}”</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <button type="button" onClick={() => setPrinting(checklist())} className={`${line} mt-3`}><Printer className="h-4 w-4" aria-hidden /> {x.printChecks}</button>
        </section>

        <section id="part-3" className={card}>
          {heading(3, x.deposit.title, x.deposit.lead)}
          <p className="mt-4 text-sm leading-relaxed text-ink-700">{x.privacy}</p>
          <h3 className="mt-6 border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">{x.sides.a}</h3>
          <p className="mt-4 text-sm font-semibold text-ink-700">{x.role}</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">{ROLES.map((r) => <button key={r} type="button" aria-pressed={s.paper.role === r} onClick={() => setPaper({ role: r })} className={pill(s.paper.role === r)}>{x.roles[r]}</button>)}</div>
          <p className={`mt-2 text-sm leading-relaxed ${s.paper.role === "sublet" ? "font-semibold text-[#b3372b]" : "text-ink-700"}`}>{x.roleNote[s.paper.role]}</p>
          <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">{(["aName", "aId", "aHome", "aPhone", "aPaper"] as const).map(input)}</div>
          <h3 className="mt-7 border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">{x.sides.b}</h3>
          <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">{(["bName", "bId", "bHome", "bPhone"] as const).map(input)}</div>
          <h3 className="mt-7 border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">{x.sides.deal}</h3>
          <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">{(["address", "area", "rent", "years", "months", "freeDays", "hold", "refundDays", "signBy", "city", "date"] as const).map(input)}</div>
          <p className="mt-5 text-sm font-semibold text-ink-700">{x.pay}</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:max-w-sm">{([false, true] as const).map((c) => <button key={String(c)} type="button" aria-pressed={s.paper.cash === c} onClick={() => setPaper({ cash: c })} className={pill(s.paper.cash === c)}>{c ? x.cash : x.bank}</button>)}</div>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">{x.bankNote}</p>
          {paperBox(deposit, "giay-dat-coc-thue-mat-bang")}
        </section>

        <section id="part-4" className={card}>
          {heading(4, x.hand.title, x.hand.lead)}
          <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">{(["handDate", "keys", "power", "powerPrice", "water", "waterPrice"] as const).map(input)}</div>
          <ul className="mt-5 divide-y divide-ink-100 border-t border-ink-100">
            {ROOM_LABELS.map((r, i) => (
              <li key={r.en} className="py-4">
                <p className="font-bold text-ink-900">{r[lang]}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-[18rem_minmax(0,1fr)]">
                  <div role="group" aria-label={r[lang]} className="grid grid-cols-3 gap-2">{x.states.map((n, j) => <button key={n} type="button" aria-pressed={s.room[i].state === j} onClick={() => setRoom(i, { state: s.room[i].state === j ? -1 : j })} className={`${pill(s.room[i].state === j)} !px-1 !text-sm`}>{n}</button>)}</div>
                  <input aria-label={`${r[lang]}: ${x.note}`} placeholder={x.note} autoComplete="off" value={s.room[i].note} onChange={(e) => setRoom(i, { note: e.target.value })} className="input !text-base" />
                </div>
              </li>
            ))}
          </ul>
          {paperBox(hand, "bien-ban-ban-giao-mat-bang")}
        </section>

        <section className={card}>
          <p className="text-[15px] leading-relaxed text-ink-700">{x.lawyer}</p>
          <h2 className="mt-5 text-lg font-extrabold text-ink-900">{x.read}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[DOCS.wPlace, DOCS.wLease].map((d) => <Link key={d.label.en} href={d.href("VN", lang)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary-50 px-4 text-[15px] font-bold text-primary-700 ring-1 ring-primary-100 hover:bg-primary-100"><BookOpen className="h-4 w-4" aria-hidden /> {d.label[lang]}</Link>)}
          </div>
          <h2 className="mt-6 text-lg font-extrabold text-ink-900">{x.sources}</h2>
          <ul className="mt-2 space-y-1.5 text-sm">{PREMISES_SOURCES.map((o) => <li key={o.url}><a href={o.url} target="_blank" rel="noopener noreferrer" className="text-primary-700 underline underline-offset-2 hover:text-primary-900">{o.name}</a></li>)}</ul>
          <button type="button" onClick={clear} className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-[#b3372b]"><Trash2 className="h-4 w-4" aria-hidden /> {x.clear}</button>
        </section>
      </div>
    </>
  );
}
