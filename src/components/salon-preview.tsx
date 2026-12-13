"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BellRing, Check, CheckCircle2, Clock, RotateCcw, X } from "lucide-react";
import { PREVIEW_KINDS, PREVIEW_SERVICES, previewStrings, type PreviewKind } from "@/lib/business-landing/preview-strings";

// "See your salon's page" (/business): the owner types a name, books on the
// page as a customer, then sees the booking arrive as the owner. It all happens
// in the browser, nothing is sent or saved. The last step is the real request
// form, given by the parent.

type Step = "name" | "page" | "time" | "done" | "form";

const TIMES = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
const TAKEN = new Set(["11:30", "16:00"]);
const BACK: Partial<Record<Step, Step>> = { page: "name", time: "page", form: "done" };

const CTA =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral-400 to-coral-500 px-6 py-4 text-base font-bold text-white shadow-[0_12px_32px_-8px_rgba(236,106,71,0.8)] transition-transform hover:scale-[1.01] disabled:opacity-50 disabled:hover:scale-100";

export function SalonPreview({
  locale,
  dong,
  initialName = "",
  initialKind = "nail",
  onClose,
  onStep,
  onSelf,
  form,
}: {
  locale: string;
  /** Prices in Vietnamese dong instead of euros. */
  dong: boolean;
  initialName?: string;
  initialKind?: PreviewKind;
  onClose: () => void;
  onStep: (event: string) => void;
  onSelf: (salonName: string) => void;
  form: (salonName: string) => React.ReactNode;
}) {
  const t = previewStrings(locale);
  const [step, setStep] = useState<Step>(initialName ? "page" : "name");
  const [name, setName] = useState(initialName);
  const [kind, setKind] = useState<PreviewKind>(initialKind);
  const [service, setService] = useState(0);
  const [staff, setStaff] = useState(0);
  const [day, setDay] = useState(1);
  const [time, setTime] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const salon = name.trim();
  const services = PREVIEW_SERVICES[kind].map((s, i) => ({ ...s, name: t.services[kind][i] }));
  const money = (s: { eur: number; vnd: number }) =>
    dong ? `${s.vnd.toLocaleString("vi-VN")} đ` : locale === "en" ? `€${s.eur}` : `${s.eur} €`;
  const days = useMemo(() => {
    const lang = locale === "vi" || locale === "fi" || locale === "de" ? locale : "en-GB";
    return Array.from({ length: 6 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i + 1);
      return {
        week: d.toLocaleDateString(lang, { weekday: "short" }),
        date: d.getDate(),
        long: d.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "numeric" }),
      };
    });
  }, [locale]);
  const staffList = [t.anyStaff, ...t.staffNames];
  const bookedWith = staff === 0 ? t.staffNames[0] : staffList[staff];

  function go(next: Step) {
    setStep(next);
    onStep(`demo_${next}`);
  }

  // A link with the salon's name lands on the page itself: count it once.
  const landed = useRef(false);
  useEffect(() => {
    if (landed.current) return;
    landed.current = true;
    if (initialName) onStep("demo_page");
  }, [initialName, onStep]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    if (step !== "name") panel.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const back = BACK[step];
  const calendar = [
    { time: "09:00", who: t.otherNames[0], what: services[(service + 1) % 4].name, fresh: false },
    { time, who: t.customer, what: services[service].name, fresh: true },
    { time: "19:00", who: t.otherNames[1], what: services[(service + 2) % 4].name, fresh: false },
  ];

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center text-left sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={t.open}>
      <button type="button" tabIndex={-1} aria-label={t.close} onClick={onClose} className="absolute inset-0 bg-[#1a1326]/75 backdrop-blur-sm" />
      <div
        ref={panel}
        tabIndex={-1}
        className="relative flex h-[100dvh] w-full max-w-md animate-slide-up flex-col overflow-hidden bg-white text-ink-900 outline-none sm:h-[min(820px,92vh)] sm:rounded-[2rem] sm:shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]"
      >
        <div className="relative flex h-14 shrink-0 items-center justify-between border-b border-ink-100 px-3">
          {back ? (
            <button type="button" onClick={() => setStep(back)} className="inline-flex items-center gap-1 rounded-full py-2 pl-2 pr-3 text-sm font-semibold text-ink-700 hover:bg-ink-50">
              <ArrowLeft className="h-4 w-4" />
              {t.back}
            </button>
          ) : (
            <span />
          )}
          <span className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#f6eedd] px-3 py-1 text-xs font-bold text-[#75592a]">{t.badge}</span>
          <button type="button" onClick={onClose} aria-label={t.close} className="rounded-full p-2.5 text-ink-500 hover:bg-ink-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div ref={scroller} className="flex-1 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
          {step === "name" && (
            <form
              className="p-5 pt-7 sm:p-7"
              onSubmit={(e) => {
                e.preventDefault();
                if (salon.length >= 2) go("page");
              }}
            >
              <h2 className="font-serif text-[1.75rem] font-bold leading-tight">{t.nameTitle}</h2>
              <p className="mt-2 leading-relaxed text-ink-500">{t.nameSub}</p>
              <input
                required
                autoFocus
                minLength={2}
                maxLength={40}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePh}
                aria-label={t.nameTitle}
                autoComplete="organization"
                enterKeyHint="go"
                className="mt-5 block w-full rounded-2xl border border-ink-200 bg-white px-4 py-4 text-lg font-semibold text-ink-900 placeholder:font-normal placeholder:text-ink-300 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
              />
              <fieldset className="mt-5">
                <legend className="text-sm font-semibold text-ink-700">{t.kindLabel}</legend>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {PREVIEW_KINDS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={kind === k}
                      onClick={() => {
                        setKind(k);
                        setService(0);
                      }}
                      className={`relative h-24 overflow-hidden bg-[#3b2f4a] rounded-2xl text-left ring-2 ring-offset-2 transition ${kind === k ? "ring-primary-600" : "ring-transparent"}`}
                    >
                      <Image src={`/templates/${k}/hero.jpg`} alt="" fill sizes="200px" className="object-cover" />
                      <span className="absolute inset-0 bg-gradient-to-t from-[#1a1326]/80 to-transparent" />
                      <span className="absolute bottom-2.5 left-3 font-bold text-white">{t.kinds[k]}</span>
                      {kind === k && (
                        <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-white">
                          <Check className="h-4 w-4" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className={`${CTA} mt-7`}>
                {t.show}
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          )}

          {step === "page" && (
            <div className="pb-8">
              <div className="relative h-60 bg-[#3b2f4a]">
                <Image src={`/templates/${kind}/hero.jpg`} alt="" fill priority sizes="448px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1326]/90 via-[#1a1326]/25 to-transparent" />
                <div className="absolute inset-x-5 bottom-4 text-white">
                  <p className="text-sm font-semibold text-[#e8d3a6]">{t.tagline[kind]}</p>
                  <h2 className="mt-1 break-words font-serif text-3xl font-bold leading-tight">{salon}</h2>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-white/85">
                    <Clock className="h-4 w-4" />
                    {t.hours}
                  </p>
                </div>
              </div>
              <p className="mx-5 mt-4 rounded-2xl bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-800">{t.tryIt}</p>
              <ul className="mx-5 mt-2 divide-y divide-ink-100">
                {services.map((s, i) => (
                  <li key={s.name} className="flex items-center justify-between gap-3 py-4">
                    <div className="min-w-0">
                      <p className="font-bold leading-snug">{s.name}</p>
                      <p className="mt-0.5 text-sm text-ink-500">
                        {s.min} {t.minutes} · <span className="font-semibold text-ink-900">{money(s)}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`${t.book}: ${s.name}`}
                      onClick={() => {
                        setService(i);
                        setTime("");
                        go("time");
                      }}
                      className="shrink-0 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-700"
                    >
                      {t.book}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mx-5 mt-3 text-xs leading-relaxed text-ink-500">{t.sample}</p>
            </div>
          )}

          {step === "time" && (
            <div className="p-5">
              <div className="rounded-2xl bg-[#faf6ee] px-4 py-3 ring-1 ring-[#e8d3a6]">
                <p className="truncate text-sm text-ink-500">{salon}</p>
                <p className="font-bold">{services[service].name}</p>
                <p className="text-sm text-ink-700">
                  {services[service].min} {t.minutes} · {money(services[service])}
                </p>
              </div>
              <h3 className="mt-6 font-bold">{t.staff}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {staffList.map((s, i) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={staff === i}
                    onClick={() => setStaff(i)}
                    className={`rounded-full px-4 py-2.5 text-sm font-semibold ring-1 ${staff === i ? "bg-primary-600 text-white ring-primary-600" : "bg-white text-ink-700 ring-ink-200"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <h3 className="mt-6 font-bold">{t.time}</h3>
              <div className="mt-2 grid grid-cols-6 gap-1.5">
                {days.map((d, i) => (
                  <button
                    key={d.long}
                    type="button"
                    aria-pressed={day === i}
                    aria-label={d.long}
                    onClick={() => setDay(i)}
                    className={`rounded-2xl py-2.5 text-center ring-1 ${day === i ? "bg-ink-900 text-white ring-ink-900" : "bg-white text-ink-700 ring-ink-200"}`}
                  >
                    <span className="block text-[11px]">{d.week}</span>
                    <span className="block text-lg font-bold leading-tight">{d.date}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {TIMES.map((x) => (
                  <button
                    key={x}
                    type="button"
                    disabled={TAKEN.has(x)}
                    aria-pressed={time === x}
                    onClick={() => setTime(x)}
                    className={`rounded-xl py-3 font-semibold tabular-nums ring-1 ${time === x ? "bg-primary-600 text-white ring-primary-600" : TAKEN.has(x) ? "bg-ink-50 text-ink-300 line-through ring-ink-100" : "bg-white text-ink-900 ring-ink-200"}`}
                  >
                    {x}
                  </button>
                ))}
              </div>
              <button type="button" disabled={!time} onClick={() => go("done")} className={`${CTA} mt-7`}>
                {t.confirm}
              </button>
            </div>
          )}

          {step === "done" && (
            <div className="p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-teal-600" />
                <div>
                  <h2 className="font-serif text-2xl font-bold leading-tight">{t.doneTitle}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-700">
                    {services[service].name} · {days[day].long} · {time}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">{t.doneBody}</p>
                </div>
              </div>

              <div className="mt-5 rounded-3xl bg-[#1a1326] p-4 text-white">
                <p className="font-serif text-xl font-bold text-[#e8d3a6]">{t.ownerTitle}</p>
                <div className="mt-3 flex items-start gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600">
                    <BellRing className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 text-sm">
                    <p className="font-bold">{t.notice}</p>
                    <p className="mt-0.5 text-white/80">
                      {t.customer} · {services[service].name} · {time} · {bookedWith}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm font-semibold text-white/80">
                  {t.dayTitle} · {days[day].long}
                </p>
                <ul className="mt-2 grid gap-1.5">
                  {calendar.map((c) => (
                    <li key={c.time} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${c.fresh ? "bg-[#e8d3a6] font-bold text-[#1a1326]" : "bg-white/[0.07] text-white/75"}`}>
                      <span className="w-11 shrink-0 tabular-nums">{c.time}</span>
                      <span className="min-w-0 flex-1 truncate">
                        {c.who} · {c.what}
                      </span>
                      {c.fresh && <span className="shrink-0 rounded-full bg-[#1a1326] px-2 py-0.5 text-[11px] text-[#e8d3a6]">{t.newTag}</span>}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-white/85">{t.ownerBody}</p>
              </div>

              <button type="button" onClick={() => go("form")} className={`${CTA} mt-5`}>
                {t.real}
                <ArrowRight className="h-5 w-5" />
              </button>
              <p className="mt-2 text-center text-sm font-semibold text-[#75592a]">{t.realNote}</p>
              <button type="button" onClick={() => setStep("name")} className="mx-auto mt-3 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-ink-500 hover:bg-ink-50">
                <RotateCcw className="h-4 w-4" />
                {t.restart}
              </button>
            </div>
          )}

          {step === "form" && (
            <div className="p-5 pt-7 sm:p-7">
              <h2 className="break-words font-serif text-2xl font-bold leading-tight">{t.formTitle.replace("{name}", () => salon)}</h2>
              <p className="mb-5 mt-2 leading-relaxed text-ink-500">{t.formSub}</p>
              {form(salon)}
              <button type="button" onClick={() => onSelf(salon)} className="mx-auto mt-4 block rounded-full px-4 py-2.5 text-sm font-bold text-primary-700 hover:bg-primary-50">
                {t.self}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
