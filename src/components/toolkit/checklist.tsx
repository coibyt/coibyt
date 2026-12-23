"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { CheckStep } from "@/lib/toolkit/checklists";
import { toolkitStrings } from "@/lib/toolkit/strings";
import type { ToolkitLang } from "@/lib/toolkit/paths";

const bold = (t: string) => t.split("**").map((p, i) => (i % 2 ? <strong key={i} className="font-bold text-ink-900">{p}</strong> : p));

/** Tasks that can be ticked off; the ticks stay on this device. */
export function ChecklistSteps({ id, steps, lang }: { id: string; steps: CheckStep[]; lang: ToolkitLang }) {
  const s = toolkitStrings(lang).check;
  const key = `varaaai-checklist-${id}`;
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try {
      const kept = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(kept)) setDone(kept.filter((x) => typeof x === "string"));
    } catch {}
  }, [key]);
  function toggle(k: string) {
    const next = done.includes(k) ? done.filter((x) => x !== k) : [...done, k];
    setDone(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
  }
  const total = steps.reduce((n, st) => n + st.items.length, 0);
  return (
    <div>
      <div className="sticky top-16 z-10 -mx-1 rounded-2xl bg-white/95 px-5 py-3 shadow-card ring-1 ring-ink-100 backdrop-blur print:hidden">
        <p className="text-sm font-extrabold text-ink-900" aria-live="polite">{s.done(done.length, total)}</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary-50">
          <div className="h-full rounded-full bg-primary-500 transition-all" style={{ width: `${(done.length / total) * 100}%` }} />
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-700 print:hidden">{s.tick}</p>
      <ol className="mt-5 space-y-5">
        {steps.map((st, i) => (
          <li key={i} className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-6">
            <h2 className="flex items-baseline gap-3 text-lg font-extrabold text-ink-900 sm:text-xl">
              <span className="font-serif text-[#b08a3e]">{i + 1}</span> {st.title}
            </h2>
            <ul className="mt-3 divide-y divide-ink-100">
              {st.items.map((item, j) => {
                const k = `${i}.${j}`;
                const on = done.includes(k);
                return (
                  <li key={k}>
                    <label className="flex cursor-pointer gap-3 py-3.5">
                      <input type="checkbox" checked={on} onChange={() => toggle(k)} className="peer sr-only" />
                      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ring-1 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500 ${on ? "bg-primary-500 text-white ring-primary-500" : "bg-white text-transparent ring-ink-400"}`}>
                        <Check className="h-4 w-4" aria-hidden />
                      </span>
                      <span className={`text-base leading-relaxed ${on ? "text-ink-400" : "text-ink-700"}`}>{bold(item)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
