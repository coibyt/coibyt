"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, Clock, Hourglass, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { partyStrings } from "@/lib/life/party-strings";

type Slot = { startsAt: string; left: number };

const MAX_REQUEST = 30;
const DAYS = 21;

/** Booking a restaurant table (VaraaAi Life): party size, day, time, done. */
export function PartyBooking({
  serviceId,
  priceCents,
  currency,
  maxParty,
  locale,
  timezone,
  signedIn,
  signInHref,
}: {
  serviceId: string;
  priceCents: number;
  currency: string;
  /** Largest party confirmed online; bigger ones are requests. */
  maxParty: number;
  locale: string;
  timezone: string;
  signedIn: boolean;
  signInHref: string;
}) {
  const t = partyStrings(locale);
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const dates = useMemo(() => {
    const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: timezone });
    return Array.from({ length: DAYS }, (_, i) => fmt.format(new Date(Date.now() + i * 86400000)));
  }, [timezone]);
  const [party, setParty] = useState(2);
  const [bigger, setBigger] = useState(false);
  const [date, setDate] = useState(dates[0]);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [guest, setGuest] = useState({ name: "", email: "", phone: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<false | "booked" | "request">(false);

  async function load(d: string) {
    setSlots(null);
    const res = await fetch(`/api/life/party/slots?serviceId=${serviceId}&date=${d}`, { cache: "no-store" });
    const data = (await res.json()) as { slots?: Slot[] };
    setSlots(data.slots ?? []);
  }

  useEffect(() => {
    setPicked(null);
    void load(date);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, serviceId]);

  const isRequest = party > maxParty;
  const fits = (slots ?? []).filter((s) => s.left >= party);
  const time = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: timezone, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const dayLabel = (d: string, i: number) =>
    i === 0
      ? t.today
      : i === 1
        ? t.tomorrow
        : new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "short", day: "numeric", month: "numeric" }).format(new Date(`${d}T12:00:00Z`));
  const guestOk =
    signedIn ||
    (guest.name.trim().length >= 2 && /.+@.+\..+/.test(guest.email) && guest.phone.trim().length >= 6 && guest.password.length >= 8);

  async function submit() {
    if (!picked) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/life/party/book", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        serviceId,
        startsAt: picked,
        partySize: party,
        customerNote: note.trim() || undefined,
        ...(signedIn
          ? {}
          : { guestName: guest.name.trim(), guestEmail: guest.email.trim(), guestPhone: guest.phone.trim(), guestPassword: guest.password }),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string; request?: boolean };
    setBusy(false);
    if (res.ok) return setDone(data.request ? "request" : "booked");
    if (data.error === "NO_ROOM" || data.error === "SLOT_NOT_FOUND") {
      setError(t.errFull);
      setPicked(null);
      void load(date);
    } else if (data.error === "EMAIL_IN_USE") setError(t.errEmail);
    else if (data.error === "DEMO_SALON") setError(t.errDemo);
    else setError(t.errGeneric);
  }

  if (done) {
    return (
      <div className="rounded-[28px] bg-white text-ink-900 p-8 text-center shadow-sm">
        {done === "request" ? <Hourglass className="mx-auto h-12 w-12 text-[#b08a3e]" /> : <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />}
        <h2 className="mt-4 text-2xl font-extrabold">{done === "request" ? t.requestTitle : t.doneTitle}</h2>
        <p className="mt-2 text-ink-400">{done === "request" ? t.requestText : t.doneText}</p>
        <Link href="/account/bookings" className="mt-6 inline-flex rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white">
          {t.myBookings}
        </Link>
      </div>
    );
  }

  const chip = (on: boolean) =>
    `rounded-2xl border px-4 py-2.5 text-sm font-semibold transition ${on ? "border-primary-600 bg-primary-700 text-white" : "border-ink-100 bg-white hover:border-primary-300"}`;
  const input = "w-full rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 outline-none focus:border-primary-400";
  const quick = Array.from({ length: Math.min(8, maxParty) }, (_, i) => i + 1);

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <Users className="h-5 w-5 text-primary-600" />
          {t.guests}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {quick.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setParty(n);
                setBigger(false);
              }}
              className={`${chip(!bigger && party === n)} min-w-12`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setBigger(true);
              setParty(Math.max(party, quick.length + 1));
            }}
            className={chip(bigger)}
          >
            {t.bigger}
          </button>
        </div>
        {bigger && (
          <div className="mt-4 flex items-center gap-3">
            <input
              type="number"
              min={1}
              max={MAX_REQUEST}
              value={party}
              onChange={(e) => setParty(Math.max(1, Math.min(MAX_REQUEST, Number(e.target.value) || 1)))}
              className={`${input} w-28`}
            />
            {isRequest && <p className="text-sm text-[#8a6a2c]">{t.biggerHint(maxParty)}</p>}
          </div>
        )}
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
        ) : fits.length === 0 ? (
          <p className="mt-4 text-sm text-ink-400">{t.none}</p>
        ) : (
          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
            {fits.map((s) => (
              <button
                key={s.startsAt}
                type="button"
                onClick={() => {
                  setPicked(s.startsAt);
                  setError(null);
                }}
                className={chip(s.startsAt === picked)}
              >
                {time(s.startsAt)}
              </button>
            ))}
          </div>
        )}
      </section>

      {picked && (
        <section className="space-y-5 rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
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
              <span className="text-xl font-extrabold">{formatMoney(priceCents * party, currency, locale)}</span>
            </div>
          )}
          {error && <p className="rounded-2xl bg-coral-50 px-4 py-3 text-sm font-medium text-coral-700">{error}</p>}
          <button
            type="button"
            onClick={submit}
            disabled={busy || !guestOk}
            className="w-full rounded-full bg-primary-700 py-4 text-base font-bold text-white transition hover:bg-primary-800 disabled:opacity-50"
          >
            {busy ? t.booking : isRequest ? t.request(party) : t.book(party)}
          </button>
        </section>
      )}
    </div>
  );
}
