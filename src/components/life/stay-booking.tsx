"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, LogIn, LogOut, PawPrint } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";

type Night = { date: string; left: number };

const MAX_PETS = 3;
const MAX_NIGHTS = 30;

const S = {
  vi: {
    pets: "Số bé gửi",
    checkIn: "Ngày gửi",
    checkOut: "Ngày đón",
    pickIn: "Chọn ngày gửi trước.",
    full: "Hết chỗ",
    free: (n: number) => `còn ${n}`,
    nights: (n: number) => `${n} đêm`,
    loading: "Đang tải lịch trống…",
    none: "Hiện không còn chỗ trống trong 2 tháng tới.",
    petInfo: "Về bé (tên, giống, tuổi, ăn uống, thuốc…)",
    you: "Thông tin của bạn",
    name: "Họ tên",
    email: "Email",
    phone: "Số điện thoại",
    password: "Mật khẩu (tối thiểu 8 ký tự)",
    passwordHint: "Tài khoản VaraaAi được tạo cùng lúc, để bạn xem và hủy lịch gửi.",
    haveAccount: "Đã có tài khoản?",
    signIn: "Đăng nhập",
    total: "Tổng · thanh toán tại chỗ",
    hourNote: "Gửi và đón khoảng 12:00, hoặc giờ bạn hẹn với tiệm.",
    book: "Đặt chỗ",
    booking: "Đang đặt…",
    doneTitle: "Đã đặt chỗ cho bé!",
    doneText: "Email xác nhận đã được gửi cho bạn.",
    myBookings: "Xem lịch của tôi",
    errFull: "Một trong các đêm vừa hết chỗ. Hãy chọn ngày khác.",
    errEmail: "Email này đã có tài khoản. Hãy nhập đúng mật khẩu hoặc đăng nhập.",
    errDemo: "Đây là địa điểm mẫu, không nhận đặt thật.",
    errGeneric: "Không đặt được. Vui lòng thử lại.",
  },
  en: {
    pets: "Pets",
    checkIn: "Drop-off",
    checkOut: "Pick-up",
    pickIn: "Pick a drop-off day first.",
    full: "Full",
    free: (n: number) => `${n} left`,
    nights: (n: number) => `${n} ${n === 1 ? "night" : "nights"}`,
    loading: "Loading free nights…",
    none: "No free places in the next two months.",
    petInfo: "About your pet (name, breed, age, food, medicine…)",
    you: "Your details",
    name: "Full name",
    email: "Email",
    phone: "Phone",
    password: "Password (at least 8 characters)",
    passwordHint: "Your VaraaAi account is created at the same time, so you can see and cancel the stay.",
    haveAccount: "Have an account?",
    signIn: "Sign in",
    total: "Total · pay on site",
    hourNote: "Drop-off and pick-up around 12:00, or the time you agree with the hotel.",
    book: "Book the stay",
    booking: "Booking…",
    doneTitle: "Your pet's stay is booked!",
    doneText: "A confirmation email is on its way.",
    myBookings: "See my bookings",
    errFull: "One of the nights just filled up. Please pick other dates.",
    errEmail: "This email already has an account. Enter its password or sign in.",
    errDemo: "This is a demo venue and takes no real bookings.",
    errGeneric: "Could not book. Please try again.",
  },
  fi: {
    pets: "Lemmikit",
    checkIn: "Tuontipäivä",
    checkOut: "Hakupäivä",
    pickIn: "Valitse ensin tuontipäivä.",
    full: "Täynnä",
    free: (n: number) => `${n} vapaana`,
    nights: (n: number) => `${n} yö${n === 1 ? "" : "tä"}`,
    loading: "Ladataan vapaita öitä…",
    none: "Ei vapaita paikkoja kahden kuukauden sisällä.",
    petInfo: "Lemmikistä (nimi, rotu, ikä, ruoka, lääkkeet…)",
    you: "Tietosi",
    name: "Nimi",
    email: "Sähköposti",
    phone: "Puhelin",
    password: "Salasana (vähintään 8 merkkiä)",
    passwordHint: "VaraaAi-tili luodaan samalla, jotta näet ja voit perua varauksen.",
    haveAccount: "Onko sinulla tili?",
    signIn: "Kirjaudu",
    total: "Yhteensä · maksu paikan päällä",
    hourNote: "Tuonti ja nouto noin klo 12, tai sovittuna aikana.",
    book: "Varaa hoito",
    booking: "Varataan…",
    doneTitle: "Lemmikin hoito on varattu!",
    doneText: "Vahvistus on lähetetty sähköpostiisi.",
    myBookings: "Katso varaukseni",
    errFull: "Jokin öistä täyttyi juuri. Valitse muut päivät.",
    errEmail: "Tällä sähköpostilla on jo tili. Anna sen salasana tai kirjaudu.",
    errDemo: "Tämä on esittelypaikka, eikä se ota vastaan oikeita varauksia.",
    errGeneric: "Varaus ei onnistunut. Yritä uudelleen.",
  },
};

/** Booking a pet hotel stay (VaraaAi Life): pets, drop-off and pick-up days. */
export function StayBooking({
  serviceId,
  priceCents,
  currency,
  locale,
  signedIn,
  signInHref,
}: {
  serviceId: string;
  /** Per pet per night. */
  priceCents: number;
  currency: string;
  locale: string;
  signedIn: boolean;
  signInHref: string;
}) {
  const t = locale === "vi" ? S.vi : locale === "fi" ? S.fi : S.en;
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const [nights, setNights] = useState<Night[] | null>(null);
  const [pets, setPets] = useState(1);
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [guest, setGuest] = useState({ name: "", email: "", phone: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function load() {
    const res = await fetch(`/api/life/stay/calendar?serviceId=${serviceId}`, { cache: "no-store" });
    const data = (await res.json().catch(() => ({}))) as { nights?: Night[] };
    setNights(data.nights ?? []);
  }
  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceId]);

  const label = (d: string) => new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "short", day: "numeric", month: "numeric" }).format(new Date(`${d}T12:00:00Z`));
  // Pick-up days: the day after drop-off, as long as every night in between has room.
  const pickUps = useMemo(() => {
    if (!nights || !checkIn) return [];
    const out: string[] = [];
    const start = nights.findIndex((n) => n.date === checkIn);
    for (let i = start; i >= 0 && i < nights.length && out.length < MAX_NIGHTS; i++) {
      if (nights[i].left < pets) break;
      const next = new Date(`${nights[i].date}T12:00:00Z`);
      next.setUTCDate(next.getUTCDate() + 1);
      out.push(next.toISOString().slice(0, 10));
    }
    return out;
  }, [nights, checkIn, pets]);
  const count = checkIn && checkOut ? Math.round((Date.parse(`${checkOut}T12:00:00Z`) - Date.parse(`${checkIn}T12:00:00Z`)) / 86400000) : 0;
  const guestOk = signedIn || (guest.name.trim().length >= 2 && /.+@.+\..+/.test(guest.email) && guest.phone.trim().length >= 6 && guest.password.length >= 8);

  async function submit() {
    if (!checkIn || !checkOut) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/life/stay/book", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        serviceId,
        checkIn,
        checkOut,
        pets,
        customerNote: note.trim() || undefined,
        ...(signedIn ? {} : { guestName: guest.name.trim(), guestEmail: guest.email.trim(), guestPhone: guest.phone.trim(), guestPassword: guest.password }),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setBusy(false);
    if (res.ok) return setDone(true);
    if (data.error === "NO_ROOM") {
      setError(t.errFull);
      setCheckOut(null);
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

  const chip = (on: boolean, off = false) =>
    `rounded-2xl border px-3 py-2.5 text-sm font-semibold transition ${off ? "cursor-not-allowed border-ink-100 bg-mist-50 text-ink-300" : on ? "border-primary-600 bg-primary-700 text-white" : "border-ink-100 bg-white hover:border-primary-300"}`;
  const input = "w-full rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 outline-none focus:border-primary-400";

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <PawPrint className="h-5 w-5 text-primary-600" />
          {t.pets}
        </h2>
        <div className="mt-4 flex gap-2">
          {Array.from({ length: MAX_PETS }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setPets(n);
                setCheckIn(null);
                setCheckOut(null);
              }}
              className={`${chip(n === pets)} w-14`}
            >
              {n}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <LogIn className="h-5 w-5 text-primary-600" />
          {t.checkIn}
        </h2>
        {nights === null ? (
          <p className="mt-4 text-sm text-ink-400">{t.loading}</p>
        ) : nights.every((n) => n.left < pets) ? (
          <p className="mt-4 text-sm text-ink-400">{t.none}</p>
        ) : (
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {nights.map((n) => {
              const off = n.left < pets;
              return (
                <button
                  key={n.date}
                  type="button"
                  disabled={off}
                  onClick={() => {
                    setCheckIn(n.date);
                    setCheckOut(null);
                    setError(null);
                  }}
                  className={`${chip(n.date === checkIn, off)} flex flex-col items-center capitalize`}
                >
                  {label(n.date)}
                  <span className={`text-[11px] font-normal ${n.date === checkIn ? "text-white/80" : "text-ink-400"}`}>{off ? t.full : t.free(n.left)}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className="rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <LogOut className="h-5 w-5 text-primary-600" />
          {t.checkOut}
        </h2>
        {!checkIn ? (
          <p className="mt-4 text-sm text-ink-400">{t.pickIn}</p>
        ) : (
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {pickUps.map((d, i) => (
              <button key={d} type="button" onClick={() => setCheckOut(d)} className={`${chip(d === checkOut)} flex flex-col items-center capitalize`}>
                {label(d)}
                <span className={`text-[11px] font-normal ${d === checkOut ? "text-white/80" : "text-ink-400"}`}>{t.nights(i + 1)}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      {checkIn && checkOut && (
        <section className="space-y-5 rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <CalendarDays className="h-4 w-4 text-primary-600" />
            {label(checkIn)} → {label(checkOut)} · {t.nights(count)}
          </p>
          <p className="text-xs text-ink-400">{t.hourNote}</p>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.petInfo} rows={3} maxLength={1500} className={input} />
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
              <span className="text-sm text-ink-400">
                {t.total} ({pets} × {t.nights(count)})
              </span>
              <span className="text-xl font-extrabold">{formatMoney(priceCents * count * pets, currency, locale)}</span>
            </div>
          )}
          {error && <p className="rounded-2xl bg-coral-50 px-4 py-3 text-sm font-medium text-coral-700">{error}</p>}
          <button type="button" onClick={submit} disabled={busy || !guestOk} className="w-full rounded-full bg-primary-700 py-4 text-base font-bold text-white transition hover:bg-primary-800 disabled:opacity-50">
            {busy ? t.booking : t.book}
          </button>
        </section>
      )}
    </div>
  );
}
