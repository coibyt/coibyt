"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";

type Slot = { startsAt: string };
const DAYS = 21;

const S = {
  vi: {
    address: "Địa chỉ của bạn",
    addressPh: "Số nhà, đường, phường/xã, thành phố",
    addressHint: "Nhân viên sẽ đến địa chỉ này. Ghi thêm tầng, mã cổng nếu có.",
    day: "Ngày",
    time: "Giờ đến",
    today: "Hôm nay",
    tomorrow: "Ngày mai",
    loading: "Đang tải giờ trống…",
    none: "Ngày này đã kín. Hãy chọn ngày khác.",
    note: "Ghi chú (không bắt buộc)",
    you: "Thông tin của bạn",
    name: "Họ tên",
    email: "Email",
    phone: "Số điện thoại",
    password: "Mật khẩu (tối thiểu 8 ký tự)",
    passwordHint: "Tài khoản VaraaAi được tạo cùng lúc, để bạn xem và hủy lịch hẹn.",
    haveAccount: "Đã có tài khoản?",
    signIn: "Đăng nhập",
    total: "Tổng · thanh toán khi xong việc",
    book: "Đặt lịch tại nhà",
    booking: "Đang đặt…",
    doneTitle: "Đã đặt lịch!",
    doneText: "Email xác nhận đã được gửi cho bạn.",
    myBookings: "Xem lịch hẹn của tôi",
    errTaken: "Giờ này vừa có người đặt. Hãy chọn giờ khác.",
    errEmail: "Email này đã có tài khoản. Hãy nhập đúng mật khẩu hoặc đăng nhập.",
    errDemo: "Đây là địa điểm mẫu, không nhận đặt thật.",
    errGeneric: "Không đặt được. Vui lòng thử lại.",
  },
  en: {
    address: "Your address",
    addressPh: "Street and number, postcode, city",
    addressHint: "We come to this address. Add the floor or door code if needed.",
    day: "Date",
    time: "Arrival time",
    today: "Today",
    tomorrow: "Tomorrow",
    loading: "Loading free times…",
    none: "This day is fully booked. Please pick another day.",
    note: "Note (optional)",
    you: "Your details",
    name: "Full name",
    email: "Email",
    phone: "Phone",
    password: "Password (at least 8 characters)",
    passwordHint: "Your VaraaAi account is created at the same time, so you can see and cancel your booking.",
    haveAccount: "Have an account?",
    signIn: "Sign in",
    total: "Total · pay when the job is done",
    book: "Book a home visit",
    booking: "Booking…",
    doneTitle: "You're booked!",
    doneText: "A confirmation email is on its way.",
    myBookings: "See my bookings",
    errTaken: "That time was just booked. Please pick another one.",
    errEmail: "This email already has an account. Enter its password or sign in.",
    errDemo: "This is a demo business and takes no real bookings.",
    errGeneric: "Could not book. Please try again.",
  },
  fi: {
    address: "Osoitteesi",
    addressPh: "Katuosoite, postinumero, kaupunki",
    addressHint: "Tulemme tähän osoitteeseen. Lisää kerros tai ovikoodi tarvittaessa.",
    day: "Päivä",
    time: "Saapumisaika",
    today: "Tänään",
    tomorrow: "Huomenna",
    loading: "Ladataan vapaita aikoja…",
    none: "Päivä on täynnä. Valitse toinen päivä.",
    note: "Lisätiedot (vapaaehtoinen)",
    you: "Tietosi",
    name: "Nimi",
    email: "Sähköposti",
    phone: "Puhelin",
    password: "Salasana (vähintään 8 merkkiä)",
    passwordHint: "VaraaAi-tili luodaan samalla, jotta näet ja voit perua varauksesi.",
    haveAccount: "Onko sinulla tili?",
    signIn: "Kirjaudu",
    total: "Yhteensä · maksu työn jälkeen",
    book: "Varaa kotikäynti",
    booking: "Varataan…",
    doneTitle: "Varaus tehty!",
    doneText: "Vahvistus on lähetetty sähköpostiisi.",
    myBookings: "Katso varaukseni",
    errTaken: "Aika varattiin juuri. Valitse toinen aika.",
    errEmail: "Tällä sähköpostilla on jo tili. Anna sen salasana tai kirjaudu.",
    errDemo: "Tämä on esittelyyritys, eikä se ota vastaan oikeita varauksia.",
    errGeneric: "Varaus ei onnistunut. Yritä uudelleen.",
  },
};

/** Booking an at-home service (VaraaAi Life): address, day, arrival time. */
export function AtHomeBooking({
  businessSlug,
  serviceId,
  priceCents,
  currency,
  locale,
  timezone,
  signedIn,
  signInHref,
}: {
  businessSlug: string;
  serviceId: string;
  priceCents: number;
  currency: string;
  locale: string;
  timezone: string;
  signedIn: boolean;
  signInHref: string;
}) {
  const t = locale === "vi" ? S.vi : locale === "fi" ? S.fi : S.en;
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const dates = useMemo(() => {
    const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: timezone });
    return Array.from({ length: DAYS }, (_, i) => fmt.format(new Date(Date.now() + i * 86400000)));
  }, [timezone]);
  const [address, setAddress] = useState("");
  const [date, setDate] = useState(dates[0]);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [guest, setGuest] = useState({ name: "", email: "", phone: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function load() {
    setSlots(null);
    const res = await fetch(`/api/businesses/${businessSlug}/availability?serviceId=${serviceId}&date=${date}`, { cache: "no-store" });
    const data = (await res.json().catch(() => ({}))) as { slots?: Slot[] };
    // Several team members can be free at the same time: one button per time.
    setSlots([...new Map((data.slots ?? []).map((s) => [s.startsAt, s])).values()]);
  }
  useEffect(() => {
    setPicked(null);
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, serviceId]);

  const time = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: timezone, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const dayLabel = (d: string, i: number) =>
    i === 0 ? t.today : i === 1 ? t.tomorrow : new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "short", day: "numeric", month: "numeric" }).format(new Date(`${d}T12:00:00Z`));
  const guestOk = signedIn || (guest.name.trim().length >= 2 && /.+@.+\..+/.test(guest.email) && guest.phone.trim().length >= 6 && guest.password.length >= 8);
  const ready = !!picked && address.trim().length >= 5 && guestOk;

  async function submit() {
    if (!picked) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/life/athome/book", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        serviceId,
        startsAt: picked,
        address: address.trim(),
        customerNote: note.trim() || undefined,
        ...(signedIn ? {} : { guestName: guest.name.trim(), guestEmail: guest.email.trim(), guestPhone: guest.phone.trim(), guestPassword: guest.password }),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setBusy(false);
    if (res.ok) return setDone(true);
    if (data.error === "SLOT_UNAVAILABLE") {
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

  const chip = (on: boolean) => `rounded-2xl border px-4 py-2.5 text-sm font-semibold transition ${on ? "border-primary-600 bg-primary-700 text-white" : "border-ink-100 bg-white hover:border-primary-300"}`;
  const input = "w-full rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 outline-none focus:border-primary-400";

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <MapPin className="h-5 w-5 text-primary-600" />
          {t.address}
        </h2>
        <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t.addressPh} maxLength={300} autoComplete="street-address" className={`${input} mt-4`} />
        <p className="mt-2 text-xs text-ink-400">{t.addressHint}</p>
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
              <button key={s.startsAt} type="button" onClick={() => (setPicked(s.startsAt), setError(null))} className={chip(s.startsAt === picked)}>
                {time(s.startsAt)}
              </button>
            ))}
          </div>
        )}
      </section>

      {picked && (
        <section className="space-y-5 rounded-[28px] bg-white text-ink-900 p-5 shadow-sm sm:p-7">
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.note} rows={2} maxLength={700} className={input} />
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
              <span className="text-xl font-extrabold">{formatMoney(priceCents, currency, locale)}</span>
            </div>
          )}
          {error && <p className="rounded-2xl bg-coral-50 px-4 py-3 text-sm font-medium text-coral-700">{error}</p>}
          <button type="button" onClick={submit} disabled={busy || !ready} className="w-full rounded-full bg-primary-700 py-4 text-base font-bold text-white transition hover:bg-primary-800 disabled:opacity-50">
            {busy ? t.booking : t.book}
          </button>
        </section>
      )}
    </div>
  );
}
