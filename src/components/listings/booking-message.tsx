"use client";

// Writes a booking message in the salon's language. The customer sends it from
// their own app; VaraaAi doesn't get the text or the name.
import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { trackListing } from "@/components/listings/track-link";
import type { Lang } from "@/lib/listings";
import type { MessageProps } from "@/lib/listings/message";
import { languageName } from "@/lib/listings/language-name";
import { MESSAGE, VISIT } from "@/lib/listings/visit-strings";

const DAY: Record<Lang, [string, Intl.DateTimeFormatOptions]> = {
  vi: ["vi-VN", { weekday: "long", day: "numeric", month: "numeric" }],
  en: ["en-GB", { weekday: "long", day: "numeric", month: "long" }],
  fi: ["fi-FI", { weekday: "short", day: "numeric", month: "numeric" }],
  de: ["de-DE", { weekday: "long", day: "numeric", month: "numeric" }],
  pl: ["pl-PL", { weekday: "long", day: "numeric", month: "long" }],
  cs: ["cs-CZ", { weekday: "long", day: "numeric", month: "numeric" }],
  th: ["th-TH", { day: "numeric", month: "long" }],
  ja: ["ja-JP", { month: "short", day: "numeric", weekday: "short" }],
};
const FIELD = "mt-1 block h-12 w-full rounded-xl border border-ink-200 bg-white px-3 text-base text-ink-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200";
const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function BookingMessage({ id, salon, salonLang, services, whatsapp, zalo, facebook, sms, lang }: MessageProps & { lang: Lang }) {
  const t = VISIT[lang];
  const [open, setOpen] = useState(false);
  const [service, setService] = useState(services[0]?.id ?? "");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("14:00");
  const [name, setName] = useState("");
  /** The customer's own wording, once they have changed the text. */
  const [own, setOwn] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const written = day
    ? MESSAGE[salonLang]({
        salon,
        service: services.find((s) => s.id === service)?.local ?? "",
        day: new Intl.DateTimeFormat(...DAY[salonLang]).format(new Date(`${day}T12:00:00`)),
        time,
        name: name.trim(),
      })
    : "";
  const text = own ?? written;

  function toggle() {
    if (!day) setDay(isoDay(new Date(Date.now() + 86_400_000)));
    setOpen(!open);
  }
  function change<T>(set: (v: T) => void, v: T) {
    set(v);
    setOwn(null);
  }
  async function copy() {
    trackListing(`msg:${id}`);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(t.copy, text);
    }
  }
  const send = "inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold text-white";

  return (
    <section className="overflow-hidden rounded-3xl border border-[#e8d3a6] bg-white shadow-sm">
      <button type="button" onClick={toggle} aria-expanded={open} className="flex w-full items-center gap-4 p-5 text-left">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-800 text-[#e8d3a6]">
          <MessageCircle className="h-5 w-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-extrabold tracking-tight text-ink-900">{t.msgTitle}</span>
          <span className="mt-0.5 block text-sm leading-relaxed text-ink-500">{t.msgHint(languageName(salonLang, lang))}</span>
        </span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-[#b08a3e] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="border-t border-ink-50 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-ink-700">
              {t.service}
              <select value={service} onChange={(e) => change(setService, e.target.value)} className={FIELD}>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-semibold text-ink-700">
              {t.yourName}
              <input value={name} maxLength={60} autoComplete="given-name" onChange={(e) => change(setName, e.target.value)} className={FIELD} />
            </label>
            <label className="text-sm font-semibold text-ink-700">
              {t.day}
              <input type="date" value={day} min={isoDay(new Date())} onChange={(e) => e.target.value && change(setDay, e.target.value)} className={FIELD} />
            </label>
            <label className="text-sm font-semibold text-ink-700">
              {t.time}
              <input type="time" value={time} step={900} onChange={(e) => e.target.value && change(setTime, e.target.value)} className={FIELD} />
            </label>
          </div>
          <label className="mt-4 block text-sm font-semibold text-ink-700">
            {t.message}
            <textarea lang={salonLang} value={text} rows={4} onChange={(e) => setOwn(e.target.value)} className="mt-1 block w-full rounded-2xl border border-ink-200 bg-mist-50 p-4 text-base font-normal leading-relaxed text-ink-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" />
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            {whatsapp && (
              <a href={`${whatsapp}?text=${encodeURIComponent(text)}`} target="_blank" rel="nofollow noopener noreferrer" onClick={() => trackListing(`msg:${id}`)} className={`${send} bg-[#128c4b] hover:bg-[#0f7a41]`}>
                WhatsApp
              </a>
            )}
            {zalo && (
              <a href={zalo} target="_blank" rel="nofollow noopener noreferrer" onClick={() => void copy()} className={`${send} bg-[#0068ff] hover:bg-[#0057d6]`}>
                {t.copyOpen("Zalo")}
              </a>
            )}
            {sms && (
              <a href={`sms:${sms}?body=${encodeURIComponent(text)}`} onClick={() => trackListing(`msg:${id}`)} className={`${send} bg-primary-600 hover:bg-primary-700`}>
                {t.sms}
              </a>
            )}
            {facebook && (
              <a href={facebook} target="_blank" rel="nofollow noopener noreferrer" onClick={() => void copy()} className={`${send} bg-[#1877f2] hover:bg-[#0f63d1]`}>
                {t.copyOpen("Facebook")}
              </a>
            )}
            <button type="button" onClick={() => void copy()} className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-ink-200 px-5 py-2.5 text-sm font-bold text-ink-800 hover:bg-mist-50">
              <span aria-live="polite">{copied ? t.copied : t.copy}</span>
            </button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-500">{t.msgNote}</p>
        </div>
      )}
    </section>
  );
}
