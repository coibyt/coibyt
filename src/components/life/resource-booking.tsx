"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, Clock, LayoutGrid, Timer } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { resourceStrings } from "@/lib/life/resource-strings";

type Slot = { startsAt: string; endsAt: string; free: { id: string; name: string }[] };

const MAX_UNITS = 4;
const DAYS = 21;

/** Booking a court or room (VaraaAi Life): duration, day, start time, which one. */
export function ResourceBooking({
  serviceId,
  priceCents,
  currency,
  unitMin,
  locale,
  timezone,
  signedIn,
  signInHref,
}: {
  serviceId: string;
  priceCents: number;
  currency: string;
  /** One unit of booking (the service's duration). */
  unitMin: number;
  locale: string;
  timezone: string;
  signedIn: boolean;
  signInHref: string;
}) {
  const t = resourceStrings(locale);
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const dates = useMemo(() => {
    const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: timezone });
    return Array.from({ length: DAYS }, (_, i) => fmt.format(new Date(Date.now() + i * 86400000)));
  }, [timezone]);
  const [units, setUnits] = useState(1);
  const [date, setDate] = useState(dates[0]);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [resourceId, setResourceId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [guest, setGuest] = useState({ name: "", email: "", phone: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function load() {
    setSlots(null);
    const res = await fetch(`/api/life/resource/slots?serviceId=${serviceId}&date=${date}&units=${units}`, { cache: "no-store" });
    const data = (await res.json()) as { slots?: Slot[] };
    setSlots(data.slots ?? []);
  }

  useEffect(() => {
    setPicked(null);
    setResourceId(null);
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, units, serviceId]);

  const slot = slots?.find((s) => s.startsAt === picked) ?? null;
  const time = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: timezone, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const dayLabel = (d: string, i: number) =>
    i === 0
      ? t.today
      : i === 1
        ? t.tomorrow
        : new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "short", day: "numeric", month: "numeric" }).format(new Date(`${d}T12:00:00Z`));
  const lengthLabel = (n: number) => {
    const m = unitMin * n;
    return m % 60 === 0 ? `${m / 60} h` : m > 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
  };
  const guestOk =
    signedIn ||
    (guest.name.trim().length >= 2 && /.+@.+\..+/.test(guest.email) && guest.phone.trim().length >= 6 && guest.password.length >= 8);

  async function submit() {
    if (!slot) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/life/resource/book", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        serviceId,
        startsAt: slot.startsAt,
        units,
        resourceId,
        customerNote: note.trim() || undefined,
        ...(signedIn
          ? {}
          : { guestName: guest.name.trim(), guestEmail: guest.email.trim(), guestPhone: guest.phone.trim(), guestPassword: guest.password }),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setBusy(false);
    if (res.ok) return setDone(true);
    if (data.error === "TAKEN" || data.error === "SLOT_NOT_FOUND") {
      setError(t.errTaken);
      void load();
    } else if (data.error === "EMAIL_IN_USE") setError(t.errEmail);
    else if (data.error === "DEMO_SALON") setError(t.errDemo);
    else setError(t.errGeneric);
  }

  if (done) {
    return (
      <div className="rounded-[28px] bg-white text-ink-900 p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h2 className="mt-4 text-2xl font-extrabold">{t.doneTitle}</h2>
        <p className="mt-2 text-ink-400">{t.doneText}</p>
        <Link href="/account/bookings" className="mt-6 inline-flex rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white">
          {t.myBookings}
        </Link>
      </div>
    );
  }

  const chip = (on: boolean) =>
    `rounded-2xl border px-4 py-2.5 text-sm font-semibold transition ${on ? "border-primary-600 bg-primary-700 text-white" : "border-ink-100 bg-white hover:border-primary-300"}`;
  const input = "w-full rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 outline-none focus:border-primary-400";

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <Timer className="h-5 w-5 text-primary-600" />
          {t.length}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {Array.from({ length: MAX_UNITS }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" onClick={() => setUnits(n)} className={chip(n === units)}>
              {lengthLabel(n)}
              {priceCents > 0 && <span className={`ml-2 font-normal ${n === units ? "text-white/80" : "text-ink-400"}`}>{formatMoney(priceCents * n, currency, locale)}</span>}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <CalendarDays className="h-5 w-5 text-primary-600" />
          {t.day}
        </h2>
        <div className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
          {dates.map((d, i) => (
            <button key={d} type="button" onClick={() => setDate(d)} className={`${chip(d === date)} shrink-0 capitalize`}>
              {dayLabel(d, i)}
            </button>
          ))}
        </div>
        <h2 className="mt-6 flex items-center gap-2 text-lg font-extrabold">
          <Clock className="h-5 w-5 text-primary-600" />
          {t.time}
        </h2>
        {slots === null ? (
          <p className="mt-4 text-sm text-ink-400">{t.loading}</p>
        ) : slots.length === 0 ? (
          <p className="mt-4 text-sm text-ink-400">{t.none}</p>
        ) : (
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {slots.map((s) => (
              <button
                key={s.startsAt}
                type="button"
                onClick={() => {
                  setPicked(s.startsAt);
                  setResourceId(null);
                  setError(null);
                }}
                className={`${chip(s.startsAt === picked)} flex flex-col items-center`}
              >
                {time(s.startsAt)}
                <span className={`text-[11px] font-normal ${s.startsAt === picked ? "text-white/80" : "text-ink-400"}`}>{t.free(s.free.length)}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      {slot && (
        <section className="space-y-5 rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <LayoutGrid className="h-5 w-5 text-primary-600" />
              {t.place}
            </h2>
            <p className="mt-1 text-sm text-ink-400">
              {time(slot.startsAt)} – {time(slot.endsAt)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => setResourceId(null)} className={chip(resourceId === null)}>
                {t.any}
              </button>
              {slot.free.map((r) => (
                <button key={r.id} type="button" onClick={() => setResourceId(r.id)} className={chip(resourceId === r.id)}>
                  {r.name}
                </button>
              ))}
            </div>
          </div>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.note} rows={2} maxLength={1000} className={input} />
          {!signedIn && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">{t.you}</p>
                <p className="text-sm text-ink-400">
                  {t.haveAccount}{" "}
                  <a href={signInHref} className="font-semibold text-primary-700 hover:underline">
                    {t.signIn}
                  </a>
                </p>
              </div>
              <input className={input} placeholder={t.name} value={guest.name} onChange={(e) => setGuest({ ...guest, name: e.target.value })} autoComplete="name" />
              <div className="grid gap-3 sm:grid-cols-2">
                <input className={input} type="email" placeholder={t.email} value={guest.email} onChange={(e) => setGuest({ ...guest, email: e.target.value })} autoComplete="email" />
                <input className={input} type="tel" placeholder={t.phone} value={guest.phone} onChange={(e) => setGuest({ ...guest, phone: e.target.value })} autoComplete="tel" />
              </div>
              <input className={input} type="password" placeholder={t.password} value={guest.password} onChange={(e) => setGuest({ ...guest, password: e.target.value })} autoComplete="new-password" />
              <p className="text-xs text-ink-400">{t.passwordHint}</p>
            </div>
          )}
          {priceCents > 0 && (
            <div className="flex items-center justify-between border-t border-ink-100 pt-4">
              <span className="text-sm text-ink-400">{t.total}</span>
              <span className="text-xl font-extrabold">{formatMoney(priceCents * units, currency, locale)}</span>
            </div>
          )}
          {error && <p className="rounded-2xl bg-coral-50 px-4 py-3 text-sm font-medium text-coral-700">{error}</p>}
          <button
            type="button"
            onClick={submit}
            disabled={busy || !guestOk}
            className="w-full rounded-full bg-primary-700 py-4 text-base font-bold text-white transition hover:bg-primary-800 disabled:opacity-50"
          >
            {busy ? t.booking : t.book}
          </button>
        </section>
      )}
    </div>
  );
}
