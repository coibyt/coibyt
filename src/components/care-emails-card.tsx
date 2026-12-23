"use client";

import { useState } from "react";
import { CalendarHeart, Check, ChevronDown, Eye, HeartHandshake, Loader2, Minus, Plus, Send, Sparkles } from "lucide-react";
import { CARE_KINDS, CARE_WEEKS, detectCareKinds, serviceCareKinds, type CareKind, type CareSettings } from "@/lib/care/kinds";
import { careSettingsStrings } from "@/lib/care/settings-strings";
import { CARE_TEXT, careLang } from "@/lib/care/texts";

interface Svc { id: string; name: string; careKind: string | null; category: { slug: string } | null }

function Switch({ on, label, disabled, onClick }: { on: boolean; label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={onClick}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60 ${on ? "bg-primary-500" : "bg-ink-100"}`}>
      <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
    </button>
  );
}

/** Settings → Notifications: aftercare emails and automatic "book again"
 * reminders (src/lib/care), on by default. */
export function CareEmailsCard({ locale, initial }: {
  locale: string;
  initial: { aftercareOn: boolean; rebookOn: boolean; askFirst: boolean; settings: CareSettings; services: Svc[] };
}) {
  const S = careSettingsStrings(locale);
  const lang = careLang(locale);
  const names = CARE_TEXT[lang];
  const [aftercareOn, setAftercare] = useState(initial.aftercareOn);
  const [rebookOn, setRebook] = useState(initial.rebookOn);
  const [settings, setSettings] = useState(initial.settings);
  const [services, setServices] = useState(initial.services);
  const [notes, setNotes] = useState<Partial<Record<CareKind, string>>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function call(url: string, init: RequestInit, done: (data: { to?: string }) => string, undo?: () => void) {
    setBusy(true);
    setMsg(null);
    const res = await fetch(url, init).catch(() => null);
    const data = res?.ok ? await res.json().catch(() => ({})) : null;
    setBusy(false);
    if (!data) undo?.();
    setMsg(data ? { ok: true, text: done(data) } : { ok: false, text: S.error });
  }
  const save = (patch: object, undo: () => void) =>
    call("/api/business/care", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) }, () => S.saved, undo);

  function saveKind(id: CareKind, change: { off?: boolean; weeks?: number; note?: string }) {
    const before = settings;
    const next = { off: !!settings[id]?.off, weeks: settings[id]?.weeks ?? CARE_WEEKS[id], note: settings[id]?.note ?? "", ...change };
    setSettings({ ...settings, [id]: next });
    save({ kind: { id, ...next } }, () => setSettings(before));
  }

  const count = new Map<CareKind, number>();
  for (const s of services) for (const k of serviceCareKinds(s)) count.set(k, (count.get(k) ?? 0) + 1);
  const used = CARE_KINDS.filter((k) => count.has(k));
  const link = "inline-flex min-h-9 items-center gap-1.5 rounded-full bg-mist-50 px-3 text-xs font-semibold text-ink-700 hover:bg-mist-100 disabled:opacity-60";

  const switches = [
    { key: "care", icon: Sparkles, title: S.aftercare, sub: S.aftercareSub, warn: null, on: aftercareOn, toggle: () => { setAftercare(!aftercareOn); save({ aftercareOn: !aftercareOn }, () => setAftercare(aftercareOn)); } },
    { key: "rebook", icon: CalendarHeart, title: S.rebook, sub: S.rebookSub, warn: initial.askFirst ? S.askFirst : null, on: rebookOn, toggle: () => { setRebook(!rebookOn); save({ rebookAutoOn: !rebookOn }, () => setRebook(rebookOn)); } },
  ];

  return (
    <div className="card !p-0">
      <div className="flex items-start gap-3 border-b border-ink-100 px-5 py-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e8d3a6] to-[#b08a3e] text-white">
          <HeartHandshake className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold text-ink-900">{S.title}</h2>
          <p className="mt-1 text-xs leading-relaxed text-ink-500">{S.sub}</p>
          <p aria-live="polite" className={`text-xs font-semibold ${msg?.ok ? "text-emerald-700" : "text-berry-500"} ${msg || busy ? "mt-2" : ""}`}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin text-ink-400" /> : msg ? <span className="inline-flex items-center gap-1 break-all">{msg.ok ? <Check className="h-3.5 w-3.5 shrink-0" /> : null}{msg.text}</span> : null}
          </p>
        </div>
      </div>

      <div className="divide-y divide-ink-100 px-5">
        {switches.map((r) => (
          <div key={r.key} className="flex items-start gap-4 py-4">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${r.on ? "bg-gradient-to-br from-primary-500 to-primary-700 text-white" : "bg-mist-50 text-ink-400"}`}>
              <r.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-ink-900">{r.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{r.sub}</p>
              {r.warn ? <p className="mt-2 rounded-xl bg-[#fdf6e6] px-3 py-2 text-xs leading-relaxed text-ink-900">{r.warn}</p> : null}
            </div>
            <Switch on={r.on} label={r.title} disabled={busy} onClick={r.toggle} />
          </div>
        ))}
      </div>

      <div className="border-t border-ink-100 px-5 py-4">
        <h3 className="font-bold text-ink-900">{S.kinds}</h3>
        {used.length === 0 ? <p className="mt-2 text-sm text-ink-500">{S.kindsNone}</p> : null}
        <ul className="mt-2 divide-y divide-ink-100">
          {used.map((k) => {
            const on = !settings[k]?.off;
            const weeks = settings[k]?.weeks ?? CARE_WEEKS[k];
            const saved = settings[k]?.note ?? "";
            const note = notes[k] ?? saved;
            const preview = (mail: string) => `/api/business/care/preview?kind=${k}&mail=${mail}&lang=${lang}`;
            const step = "flex h-9 w-9 items-center justify-center rounded-full bg-mist-50 hover:bg-mist-100 disabled:opacity-40";
            return (
              <li key={k} className="py-4">
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink-900">{names[k].name}</p>
                    <p className="text-xs text-ink-500">{S.services(count.get(k) ?? 0)}</p>
                  </div>
                  <Switch on={on} label={names[k].name} disabled={busy} onClick={() => saveKind(k, { off: on })} />
                </div>
                {on ? (
                  <>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-700">
                      <span>{S.after}</span>
                      <button type="button" aria-label={`${names[k].name}: ${S.less}`} disabled={busy || weeks <= 1} onClick={() => saveKind(k, { weeks: weeks - 1 })} className={step}><Minus className="h-4 w-4" /></button>
                      <strong className="min-w-16 text-center text-ink-900">{S.weeks(weeks)}</strong>
                      <button type="button" aria-label={`${names[k].name}: ${S.more}`} disabled={busy || weeks >= 52} onClick={() => saveKind(k, { weeks: weeks + 1 })} className={step}><Plus className="h-4 w-4" /></button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a href={preview("care")} target="_blank" rel="noopener" className={link}><Eye className="h-3.5 w-3.5" /> {S.seeCare}</a>
                      <a href={preview("rebook")} target="_blank" rel="noopener" className={link}><Eye className="h-3.5 w-3.5" /> {S.seeRebook}</a>
                      <button type="button" disabled={busy} onClick={() => call(preview("care"), { method: "POST" }, (d) => S.sentTo(d.to ?? ""))} className={link}><Send className="h-3.5 w-3.5" /> {S.test}</button>
                    </div>
                    <details className="group mt-3">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-primary-600">{S.note} <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" /></summary>
                      <textarea value={note} maxLength={600} rows={3} aria-label={`${S.note}: ${names[k].name}`} placeholder={S.notePh} onChange={(e) => setNotes({ ...notes, [k]: e.target.value })} className="input mt-2 w-full" />
                      <button type="button" disabled={busy || note.trim() === saved} onClick={() => saveKind(k, { note: note.trim() })} className="btn-primary mt-2 disabled:opacity-50">{S.saveNote}</button>
                    </details>
                  </>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      {services.length ? (
        <details className="group border-t border-ink-100 px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
            <span><span className="block font-bold text-ink-900">{S.map}</span><span className="block text-xs text-ink-500">{S.mapSub}</span></span>
            <ChevronDown className="h-5 w-5 shrink-0 text-ink-400 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mt-3 space-y-3">
            {services.map((s) => {
              const guess = detectCareKinds(s.name, s.category?.slug).map((k) => names[k].name).join(" + ") || S.none;
              return (
                <li key={s.id} className="grid gap-1 sm:grid-cols-2 sm:items-center sm:gap-4">
                  <label htmlFor={`care-${s.id}`} className="min-w-0 break-words text-sm text-ink-900">{s.name}</label>
                  <select id={`care-${s.id}`} className="input w-full" value={s.careKind ?? ""} disabled={busy}
                    onChange={(e) => {
                      const before = services;
                      const careKind = e.target.value || null;
                      setServices(services.map((x) => (x.id === s.id ? { ...x, careKind } : x)));
                      save({ service: { id: s.id, careKind } }, () => setServices(before));
                    }}>
                    <option value="">{S.auto(guess)}</option>
                    {CARE_KINDS.map((k) => <option key={k} value={k}>{names[k].name}</option>)}
                    <option value="none">{S.none}</option>
                  </select>
                </li>
              );
            })}
          </ul>
        </details>
      ) : null}
    </div>
  );
}
