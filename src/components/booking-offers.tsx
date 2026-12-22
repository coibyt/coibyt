"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronRight, Gift, Loader2, Mail, Star, Tag, Users, X } from "lucide-react";
import { offerDay } from "@/components/campaign-offer-banner";
import type { BookingOffer } from "@/lib/booking-offers";
import { formatMoney } from "@/lib/money";

const T = {
  vi: {
    title: "Ưu đãi", open: "Chọn ưu đãi để được giảm giá", have: (n: number) => `Bạn có ${n} ưu đãi dùng được`, type: "Có mã giảm giá hoặc thẻ quà? Nhập tại đây",
    placeholder: "Nhập mã giảm giá hoặc mã thẻ quà", apply: "Áp dụng", off: (x: string) => `Giảm ${x}`, best: "Giảm nhiều nhất", until: (d: string) => `Cho lịch làm đến hết ${d}`,
    late: (d: string) => `Chỉ cho lịch làm đến hết ${d}. Chọn ngày sớm hơn để dùng.`, auto: "Tự trừ, không cần mã", gift: (x: string) => `Còn ${x} trên thẻ`, one: "Mỗi lịch hẹn dùng được một ưu đãi.",
    none: "Chưa có ưu đãi nào. Nhập mã nếu bạn có.", signIn: "Đăng nhập để thấy ưu đãi trong tài khoản của bạn.", skip: "Bỏ ưu đãi này", close: "Đóng", using: "Đang dùng",
  },
  en: {
    title: "Offers", open: "Choose an offer for a discount", have: (n: number) => (n === 1 ? "You have 1 offer to use" : `You have ${n} offers to use`), type: "Have a discount code or gift card? Enter it here",
    placeholder: "Discount or gift card code", apply: "Apply", off: (x: string) => `${x} off`, best: "Biggest saving", until: (d: string) => `For appointments up to ${d}`,
    late: (d: string) => `Only for appointments up to ${d}. Pick an earlier day to use it.`, auto: "Comes off by itself, no code needed", gift: (x: string) => `${x} left on the card`, one: "One offer per booking.",
    none: "No offers yet. Enter a code if you have one.", signIn: "Sign in to see the offers in your account.", skip: "Don't use this offer", close: "Close", using: "In use",
  },
  fi: {
    title: "Edut", open: "Valitse etu ja saat alennuksen", have: (n: number) => (n === 1 ? "Sinulla on 1 etu käytettävissä" : `Sinulla on ${n} etua käytettävissä`), type: "Onko sinulla alennuskoodi tai lahjakortti? Syötä se tähän",
    placeholder: "Alennus- tai lahjakorttikoodi", apply: "Käytä", off: (x: string) => `Alennus ${x}`, best: "Suurin alennus", until: (d: string) => `Voimassa oleville ajoille ${d} asti`,
    late: (d: string) => `Vain ajoille ${d} asti. Valitse aikaisempi päivä, niin voit käyttää edun.`, auto: "Vähennetään itsestään, koodia ei tarvita", gift: (x: string) => `Kortilla jäljellä ${x}`, one: "Yksi etu varausta kohti.",
    none: "Ei vielä etuja. Syötä koodi, jos sinulla on sellainen.", signIn: "Kirjaudu sisään, niin näet tilisi edut.", skip: "Älä käytä tätä etua", close: "Sulje", using: "Käytössä",
  },
};

const ICON = { friend: Users, gift: Gift, voucher: Star, card: Gift, email: Mail };

/** The booking form's "choose an offer" row and the list it opens. */
export function BookingOffers(p: {
  serviceId: string;
  locale: string;
  currency: string;
  signedIn: boolean;
  /** A code the page was opened with. */
  initialCode?: string;
  /** Chosen day, "yyyy-MM-dd": some offers end before it. */
  day: string;
  subtotalCents: number;
  serviceCents: number;
  /** What is being taken off now. */
  applied: { name: string; cents: number; code: string | null } | null;
  /** Checks a code and takes it into use: null when it worked, else what to tell the customer. */
  onApply: (code: string) => Promise<string | null>;
  /** Back to no chosen offer (an email offer then comes off by itself again). */
  onClear: () => void;
}) {
  const t = T[p.locale as keyof typeof T] ?? T.en;
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [offers, setOffers] = useState<BookingOffer[]>([]);
  // Inside another site's frame a dialog would open out of sight, so the list unfolds in place.
  const [inline, setInline] = useState(false);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    const q = new URLSearchParams({ serviceId: p.serviceId, locale: p.locale, ...(p.initialCode ? { code: p.initialCode } : {}) });
    fetch(`/api/bookings/offers?${q}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => live && Array.isArray(d?.offers) && setOffers(d.offers))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [p.serviceId, p.locale, p.initialCode, p.signedIn]);

  const money = (c: number) => formatMoney(c, p.currency, p.locale);
  const saving = (o: BookingOffer) => (o.amountCents != null ? Math.min(o.amountCents, p.subtotalCents) : Math.round(((o.serviceOnly ? p.serviceCents : p.subtotalCents) * o.percent) / 100));
  const list = offers
    .map((o) => ({ ...o, blocked: o.blocked ?? (o.until && p.day > o.until ? t.late(offerDay(o.until, p.locale)) : null), saves: saving(o) }))
    .sort((a, b) => Number(!!a.blocked) - Number(!!b.blocked) || b.saves - a.saves);
  const usable = list.filter((o) => !o.blocked);

  const show = () => {
    setError(null);
    const framed = window.self !== window.top;
    setInline(framed);
    setOpen(framed ? !open : true);
    if (!framed) dialog.current?.showModal();
  };
  const close = () => {
    setOpen(false);
    dialog.current?.close();
  };
  const apply = async (code: string) => {
    if (!code.trim() || busy) return;
    setBusy(code);
    setError(null);
    const problem = await p.onApply(code.trim());
    setBusy(null);
    if (problem) return setError(problem);
    setTyped("");
    close();
  };

  const panel = (
    <div className="flex max-h-[inherit] flex-col">
      <div className="flex items-center justify-between gap-3 px-5 pt-5">
        <h2 id={titleId} className="text-xl font-extrabold text-ink-900">{t.title}</h2>
        <button type="button" onClick={close} aria-label={t.close} className="flex h-11 w-11 items-center justify-center rounded-full text-ink-700 hover:bg-mist-50">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
        <div className="mt-3 flex gap-2">
          <input
            className="input min-w-0 flex-1"
            value={typed}
            aria-label={t.placeholder}
            placeholder={t.placeholder}
            autoCapitalize="characters"
            autoComplete="off"
            onChange={(e) => {
              setTyped(e.target.value);
              setError(null);
            }}
            onKeyDown={(e) => {
              // Inside the booking form: Enter means this code, not "book".
              if (e.key !== "Enter") return;
              e.preventDefault();
              void apply(typed);
            }}
          />
          <button type="button" onClick={() => void apply(typed)} disabled={!!busy || !typed.trim()} className="btn-outline !px-4">
            {busy && busy === typed ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : t.apply}
          </button>
        </div>
        <p role="alert" className="mt-1.5 text-sm font-medium text-berry-600 empty:hidden">{error}</p>
        {list.length === 0 && <p className="mt-5 text-[15px] text-ink-600">{t.none}</p>}
        <ul className="mt-3 divide-y divide-ink-100">
          {list.map((o) => {
            const Icon = ICON[o.kind];
            // The email offer is the one in use when no code is.
            const on = !!p.applied && (p.applied.code?.toUpperCase() ?? null) === (o.code?.toUpperCase() ?? null);
            const value = o.amountCents != null ? money(o.saves) : `${o.percent}${p.locale === "fi" ? " " : ""}%`;
            return (
              <li key={`${o.kind}-${o.code}`}>
                <button
                  type="button"
                  disabled={!!o.blocked || !!busy}
                  aria-pressed={on}
                  onClick={() => {
                    if (on) return close();
                    if (o.code) return void apply(o.code);
                    p.onClear();
                    close();
                  }}
                  className={`flex w-full items-center gap-3 py-3.5 text-left ${o.blocked ? "cursor-not-allowed" : ""}`}
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${o.blocked ? "bg-mist-50 text-ink-400" : "bg-primary-50 text-primary-700"}`}>
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-bold ${o.blocked ? "text-ink-500" : "text-ink-900"}`}>
                      {o.percent || o.amountCents ? t.off(value) : o.name}
                      {!o.blocked && usable.length > 1 && o === usable[0] && <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-700">{t.best}</span>}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-ink-600">
                      {[o.percent || o.amountCents ? o.name : "", o.blocked ?? (o.amountCents != null ? t.gift(money(o.amountCents)) : o.kind === "email" ? t.auto : ""), !o.blocked && o.until ? t.until(offerDay(o.until, p.locale)) : ""].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                  {busy && busy === o.code ? (
                    <Loader2 className="h-5 w-5 shrink-0 animate-spin text-primary-700" aria-hidden />
                  ) : o.blocked ? null : (
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 ${on ? "border-primary-700 bg-primary-700 text-white" : "border-ink-300"}`}>
                      {on && <Check className="h-4 w-4" strokeWidth={3} aria-hidden />}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        {usable.length > 1 && <p className="mt-2 text-sm text-ink-600">{t.one}</p>}
        {!p.signedIn && <p className="mt-2 text-sm text-ink-600">{t.signIn}</p>}
      </div>
      <div className="border-t border-ink-100 p-4">
        <button
          type="button"
          onClick={() => {
            if (p.applied?.code) p.onClear();
            close();
          }}
          className="min-h-[48px] w-full rounded-full bg-primary-50 px-5 font-bold text-primary-800"
        >
          {p.applied?.code ? t.skip : t.close}
        </button>
      </div>
    </div>
  );

  return (
    <div>
      <button type="button" onClick={show} aria-haspopup={inline ? undefined : "dialog"} aria-expanded={open} className="flex min-h-[64px] w-full items-center gap-3 rounded-2xl border border-ink-200 bg-white px-4 py-3 text-left hover:border-primary-400">
        <Tag className={`h-6 w-6 shrink-0 ${p.applied ? "text-teal-600" : "text-primary-700"}`} aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block font-bold text-ink-900">{p.applied ? `${p.applied.name} (-${money(p.applied.cents)})` : t.open}</span>
          <span className={`block text-sm ${p.applied || usable.length ? "font-semibold text-teal-700" : "text-ink-600"}`}>{p.applied ? t.using : usable.length ? t.have(usable.length) : t.type}</span>
        </span>
        <ChevronRight className={`h-5 w-5 shrink-0 text-ink-500 ${inline && open ? "rotate-90" : ""}`} aria-hidden />
      </button>
      {inline && open && <div className="mt-2 rounded-2xl border border-ink-200 bg-white">{panel}</div>}
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-0 mt-auto max-h-[92dvh] outline-none w-full max-w-none rounded-t-3xl bg-white p-0 text-ink-900 backdrop:bg-black/50 sm:m-auto sm:max-h-[85dvh] sm:max-w-md sm:rounded-3xl"
      >
        {!inline && open && panel}
      </dialog>
    </div>
  );
}
