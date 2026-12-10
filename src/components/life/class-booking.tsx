"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarCheck, CheckCircle2, Minus, Plus, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { classStrings } from "@/lib/life/class-strings";

type Session = { startsAt: string; endsAt: string; staffName: string | null; capacity: number; left: number };

const MAX_PLACES = 6;

/** Booking a group class (VaraaAi Life): pick a session, the number of places, done. */
export function ClassBooking({
  serviceId,
  priceCents,
  currency,
  locale,
  timezone,
  signedIn,
  signInHref,
}: {
  serviceId: string;
  priceCents: number;
  currency: string;
  locale: string;
  timezone: string;
  signedIn: boolean;
  signInHref: string;
}) {
  const t = classStrings(locale);
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const [sessions, setSessions] = useState<Session[] | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [places, setPlaces] = useState(1);
  const [note, setNote] = useState("");
  const [guest, setGuest] = useState({ name: "", email: "", phone: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<false | "booked" | "waiting">(false);

  async function load() {
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: timezone }).format(new Date());
    const res = await fetch(`/api/life/classes/sessions?serviceId=${serviceId}&from=${today}&days=14`, { cache: "no-store" });
    const data = (await res.json()) as { sessions?: Session[] };
    setSessions(data.sessions ?? []);
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceId]);

  const days = useMemo(() => {
    const groups = new Map<string, Session[]>();
    const dayFmt = new Intl.DateTimeFormat(intl, { timeZone: timezone, weekday: "long", day: "numeric", month: "long" });
    for (const s of sessions ?? []) {
      const key = dayFmt.format(new Date(s.startsAt));
      groups.set(key, [...(groups.get(key) ?? []), s]);
    }
    return [...groups.entries()];
  }, [sessions, intl, timezone]);

  const time = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: timezone, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const session = sessions?.find((s) => s.startsAt === picked) ?? null;
  // A full session: the customer can join its waitlist instead.
  const waiting = !!session && session.left === 0;
  const maxPlaces = waiting ? MAX_PLACES : Math.min(MAX_PLACES, session?.left ?? 1);
  const contactOk = guest.name.trim().length >= 2 && /.+@.+\..+/.test(guest.email);
  const guestOk =
    signedIn || (contactOk && guest.phone.trim().length >= 6 && (waiting || guest.password.length >= 8));

  async function joinWaitlist() {
    if (!session) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/life/classes/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        serviceId,
        startsAt: session.startsAt,
        places,
        locale,
        ...(signedIn ? {} : { name: guest.name.trim(), email: guest.email.trim(), phone: guest.phone.trim() }),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setBusy(false);
    if (res.ok) return setDone("waiting");
    if (data.error === "HAS_ROOM") {
      setError(t.errHasRoom);
      void load();
    } else if (data.error === "DEMO_SALON") setError(t.errDemo);
    else setError(t.errGeneric);
  }

  async function submit() {
    if (!session) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/life/classes/book", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        serviceId,
        startsAt: session.startsAt,
        places,
        customerNote: note.trim() || undefined,
        ...(signedIn
          ? {}
          : { guestName: guest.name.trim(), guestEmail: guest.email.trim(), guestPhone: guest.phone.trim(), guestPassword: guest.password }),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string; left?: number };
    setBusy(false);
    if (res.ok) {
      setDone("booked");
      return;
    }
    if (data.error === "CLASS_FULL") {
      setError(t.errFull(data.left ?? 0));
      void load();
    } else if (data.error === "EMAIL_IN_USE") setError(t.errEmail);
    else if (data.error === "DEMO_SALON") setError(t.errDemo);
    else setError(t.errGeneric);
  }

  if (done) {
    return (
      <div className="rounded-[28px] bg-white text-ink-900 p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h2 className="mt-4 text-2xl font-extrabold">{done === "waiting" ? t.waitDoneTitle : t.doneTitle}</h2>
        <p className="mt-2 text-ink-400">{done === "waiting" ? t.waitDoneText : t.doneText}</p>
        {done === "booked" && (
        <Link href="/account/bookings" className="mt-6 inline-flex rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white">
          {t.myBookings}
        </Link>
        )}
      </div>
    );
  }

  const input = "w-full rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 outline-none focus:border-primary-400";

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <CalendarCheck className="h-5 w-5 text-primary-600" />
          {t.pickSession}
        </h2>
        {sessions === null ? (
          <p className="mt-4 text-sm text-ink-400">{t.loading}</p>
        ) : days.length === 0 ? (
          <p className="mt-4 text-sm text-ink-400">{t.noSessions}</p>
        ) : (
          <div className="mt-4 space-y-5">
            {days.map(([day, list]) => (
              <div key={day}>
                <p className="text-sm font-semibold capitalize text-ink-700">{day}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {list.map((s) => {
                    const on = s.startsAt === picked;
                    const full = s.left === 0;
                    return (
                      <button
                        key={s.startsAt}
                        type="button"
                        onClick={() => {
                          setPicked(s.startsAt);
                          setPlaces(1);
                          setError(null);
                        }}
                        className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                          on
                            ? "border-primary-600 bg-primary-50 ring-2 ring-primary-200"
                            : full
                              ? "border-ink-100 bg-mist-50 text-ink-400 hover:border-primary-300"
                              : "border-ink-100 hover:border-primary-300"
                        }`}
                      >
                        <span>
                          <span className="block font-bold">
                            {time(s.startsAt)} – {time(s.endsAt)}
                          </span>
                          {s.staffName && (
                            <span className="block text-xs text-ink-400">
                              {t.with} {s.staffName}
                            </span>
                          )}
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            full ? "bg-ink-100 text-ink-400" : s.left <= 3 ? "bg-coral-50 text-coral-600" : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {full ? t.fullWait : t.left(s.left)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {session && (
        <section className="space-y-5 rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
          {waiting && (
            <div className="rounded-2xl bg-[#f6efe1] p-4">
              <p className="font-bold">{t.waitTitle}</p>
              <p className="mt-1 text-sm text-ink-700">{t.waitText}</p>
            </div>
          )}
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 font-semibold">
              <Users className="h-5 w-5 text-primary-600" />
              {t.places}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="-"
                onClick={() => setPlaces((p) => Math.max(1, p - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-100 disabled:opacity-40"
                disabled={places <= 1}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center text-lg font-bold">{places}</span>
              <button
                type="button"
                aria-label="+"
                onClick={() => setPlaces((p) => Math.min(maxPlaces, p + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-100 disabled:opacity-40"
                disabled={places >= maxPlaces}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {!waiting && <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.note} rows={2} maxLength={1000} className={input} />}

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
              {!waiting && (
                <>
                  <input className={input} type="password" placeholder={t.password} value={guest.password} onChange={(e) => setGuest({ ...guest, password: e.target.value })} autoComplete="new-password" />
                  <p className="text-xs text-ink-400">{t.passwordHint}</p>
                </>
              )}
            </div>
          )}

          {!waiting && <div className="flex items-center justify-between border-t border-ink-100 pt-4">
            <span className="text-sm text-ink-400">
              {t.total} · {t.payAtVenue}
            </span>
            <span className="text-xl font-extrabold">{formatMoney(priceCents * places, currency, locale)}</span>
          </div>}
          {error && <p className="rounded-2xl bg-coral-50 px-4 py-3 text-sm font-medium text-coral-700">{error}</p>}
          <button
            type="button"
            onClick={waiting ? joinWaitlist : submit}
            disabled={busy || !guestOk}
            className="w-full rounded-full bg-primary-700 py-4 text-base font-bold text-white transition hover:bg-primary-800 disabled:opacity-50"
          >
            {waiting ? (busy ? t.joining : t.join) : busy ? t.booking : t.book}
          </button>
        </section>
      )}
    </div>
  );
}
