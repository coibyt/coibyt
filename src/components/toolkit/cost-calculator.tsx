"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Printer, RotateCcw } from "lucide-react";
import { CURRENCY, EXAMPLE, FIELDS, TOOLKIT_COUNTRIES, calculate, isToolkitCountry, type Country, type Field, type Inputs } from "@/lib/toolkit/calc";
import { toolkitStrings } from "@/lib/toolkit/strings";
import type { ToolkitLang } from "@/lib/toolkit/paths";

const GROUPS: [keyof ReturnType<typeof toolkitStrings>["cost"]["groups"], Field[]][] = [
  ["start", ["depositMonths", "renovation", "equipment", "stock", "launch"]],
  ["month", ["rent", "utilities", "insurance", "marketing", "loan", "wages", "ownPay"]],
  ["sales", ["price", "vat", "material", "card", "share"]],
  ["plan", ["seats", "perSeat", "days", "fill", "reserve"]],
];
const PERCENT: Field[] = ["vat", "card", "share", "fill"];
const KEY = (c: Country) => `varaaai-opening-cost-${c}`;

/** "1.200,5", "1 200" and "12000000" all read as numbers; a comma is a decimal mark except in VN. */
function parse(text: string, country: Country) {
  const t = country === "VN" ? text.replace(/[^\d]/g, "") : text.replace(/\s/g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const n = Number.parseFloat(t);
  return Number.isFinite(n) ? n : 0;
}

export function CostCalculator({ lang }: { lang: ToolkitLang }) {
  const s = toolkitStrings(lang);
  const c = s.cost;
  const tag = lang === "vi" ? "vi-VN" : lang === "fi" ? "fi-FI" : "en-GB";
  const [country, setCountry] = useState<Country>(lang === "vi" ? "VN" : lang === "fi" ? "FI" : "GB");
  const show = (n: number, f?: Field) => (country === "VN" && !(f && PERCENT.includes(f)) ? new Intl.NumberFormat("vi-VN").format(n) : String(n).replace(".", lang === "en" ? "." : ","));
  const textOf = (v: Inputs, co: Country) =>
    Object.fromEntries(FIELDS.map((f) => [f, co === "VN" && !PERCENT.includes(f) ? new Intl.NumberFormat("vi-VN").format(v[f]) : String(v[f]).replace(".", lang === "en" ? "." : ",")])) as Record<Field, string>;
  const [text, setText] = useState<Record<Field, string>>(() => textOf(EXAMPLE[country], country));

  // What was typed last time on this device, else the example.
  function load(co: Country) {
    let v = EXAMPLE[co];
    try {
      const kept = JSON.parse(localStorage.getItem(KEY(co)) ?? "null") as Partial<Inputs> | null;
      if (kept) v = Object.fromEntries(FIELDS.map((f) => [f, typeof kept[f] === "number" ? kept[f] : EXAMPLE[co][f]])) as Inputs;
    } catch {}
    setCountry(co);
    setText(textOf(v, co));
  }
  useEffect(() => {
    // A checklist page links here with its own country.
    const asked = new URLSearchParams(window.location.search).get("country");
    load(isToolkitCountry(asked) ? asked : country);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const read = (f: Field, t: string) => {
    const n = PERCENT.includes(f) ? parse(t, "FI") : parse(t, country);
    return PERCENT.includes(f) ? Math.min(n, 100) : n;
  };
  const values = useMemo(() => Object.fromEntries(FIELDS.map((f) => [f, read(f, text[f])])) as Inputs, [text, country]); // eslint-disable-line react-hooks/exhaustive-deps
  const r = calculate(values);

  function change(f: Field, t: string) {
    const next = { ...text, [f]: t };
    setText(next);
    try {
      localStorage.setItem(KEY(country), JSON.stringify(Object.fromEntries(FIELDS.map((k) => [k, read(k, next[k])]))));
    } catch {}
  }
  function reset() {
    try {
      localStorage.removeItem(KEY(country));
    } catch {}
    setText(textOf(EXAMPLE[country], country));
  }

  const money = (n: number) => new Intl.NumberFormat(tag, { style: "currency", currency: CURRENCY[country].code, maximumFractionDigits: 0 }).format(Math.round(n));
  const num = (n: number) => new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(n);
  const tooMany = r.clientsDay !== null && r.clientsDay > r.capacityDay;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-8">
      <div className="space-y-5">
        <fieldset className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 print:hidden sm:p-6">
          <legend className="sr-only">{c.country}</legend>
          <p className="font-extrabold text-ink-900">{c.country}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {TOOLKIT_COUNTRIES.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={country === k}
                onClick={() => load(k)}
                className={`min-h-12 rounded-xl px-3 text-[15px] font-bold ring-1 transition ${country === k ? "bg-primary-500 text-white ring-primary-500" : "bg-white text-ink-700 ring-ink-100 hover:ring-primary-300"}`}
              >
                {s.countries[k]} ({CURRENCY[k].symbol})
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-700">{c.example}</p>
        </fieldset>

        {GROUPS.map(([g, fields]) => (
          <section key={g} className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-6">
            <h2 className="text-lg font-extrabold text-ink-900">{c.groups[g]}</h2>
            <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f} className="flex flex-col justify-end">
                  <label htmlFor={`tk-${f}`} className="mb-1.5 block text-sm font-semibold leading-snug text-ink-700">
                    {s.fields[f][0]}
                  </label>
                  <div className="relative">
                    <input
                      id={`tk-${f}`}
                      inputMode="decimal"
                      autoComplete="off"
                      value={text[f] ?? ""}
                      onChange={(e) => change(f, e.target.value)}
                      onBlur={() => setText((t) => ({ ...t, [f]: show(read(f, t[f]), f) }))}
                      className="input !pr-20 !text-base tabular-nums"
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-ink-400">{s.fields[f][1] || CURRENCY[country].symbol}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-700 print:hidden">
          <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 font-bold text-primary-600 hover:text-primary-800">
            <RotateCcw className="h-4 w-4" aria-hidden /> {c.reset}
          </button>
          <span>{c.saved}</span>
        </div>
      </div>

      <section aria-live="polite" className="rounded-3xl bg-[#1a1326] p-6 text-white ring-1 ring-[#e8d3a6]/30 lg:sticky lg:top-24">
        <h2 className="text-sm font-bold text-[#e8d3a6]">{c.result}</h2>
        <p className="mt-3 text-sm text-white/75">{c.capital}</p>
        <p className="mt-1 break-words font-serif text-4xl font-bold tabular-nums">{money(r.capital)}</p>
        <dl className="mt-4 space-y-2 border-t border-white/15 pt-4 text-sm">
          {(
            [
              [c.oneOff, money(r.oneOff)],
              [c.reserve(values.reserve), money(r.reserve)],
              [c.fixed, money(r.fixed)],
              [c.perClient, money(r.perClient)],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="text-white/75">{k}</dt>
              <dd className="shrink-0 font-bold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 border-t border-white/15 pt-4">
          <p className="text-sm text-white/75">{c.breakEven}</p>
          {r.clientsDay === null ? (
            <p className="mt-2 flex gap-2 text-sm font-semibold text-[#ffd9a0]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {c.noMargin}
            </p>
          ) : (
            <>
              <p className="mt-1">
                <span className="font-serif text-4xl font-bold tabular-nums text-[#e8d3a6]">{num(r.clientsDay)}</span> <span className="text-[15px]">{c.perDay}</span>
              </p>
              <p className="mt-1 text-sm text-white/75">
                {c.perMonth(num(r.clientsMonth!))}. {c.capacity(num(r.capacityDay))}
              </p>
              {tooMany && (
                <p className="mt-3 flex gap-2 text-sm font-semibold text-[#ffd9a0]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {c.tooMany}
                </p>
              )}
            </>
          )}
        </div>
        <div className="mt-5 border-t border-white/15 pt-4">
          <p className="text-sm text-white/75">{c.monthly}</p>
          <p className={`mt-1 text-2xl font-extrabold tabular-nums ${r.monthly < 0 ? "text-[#ffb3a8]" : ""}`}>{money(r.monthly)}</p>
          <p className="mt-1 text-sm text-white/75">{c.withClients(num(r.expectedDay))}</p>
          {r.paybackMonths !== null && <p className="mt-2 text-sm">{c.payback(r.paybackMonths)}</p>}
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-white/60">{c.beforeTax}</p>
        <button type="button" onClick={() => window.print()} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 text-sm font-bold ring-1 ring-white/25 hover:bg-white/20 print:hidden">
          <Printer className="h-4 w-4" aria-hidden /> {c.print}
        </button>
      </section>
    </div>
  );
}
