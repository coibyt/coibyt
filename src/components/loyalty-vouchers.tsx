"use client";

import { useState } from "react";
import { CalendarCheck, Check, Copy, Gift, Loader2, Send } from "lucide-react";

export interface VoucherView {
  code: string;
  percent: number;
  /** Last day, "yyyy-MM-dd" (salon's calendar). */
  expiresDay: string;
  bookUrl: string;
  status: "active" | "used" | "expired";
  giftedTo: string | null;
  usedBy: string | null;
  usedDay: string | null;
}

const T = {
  vi: {
    title: "Mã ưu đãi của bạn",
    off: (p: number) => `Giảm ${p}% cho một lần hẹn`,
    until: (d: string) => `Dùng đến hết ngày ${d}`,
    book: "Đặt lịch với mã",
    giftBtn: "Tặng mã",
    copyLink: "Sao chép link tặng",
    copied: "Đã sao chép link",
    giftTitle: "Tặng mã cho người thân",
    giftHint: "Nhập email của người bạn muốn tặng. Họ nhận email có mã và nút đặt lịch. Ai dùng mã trước thì mã thuộc về người đó, và bạn sẽ nhận email báo mã đã được dùng.",
    email: "Email người nhận",
    name: "Tên người nhận (không bắt buộc)",
    message: "Lời nhắn (không bắt buộc)",
    send: "Gửi tặng",
    sent: (e: string) => `Đã gửi mã đến ${e}.`,
    giftedTo: (e: string) => `Đã tặng cho ${e}`,
    used: "Đã dùng",
    usedBy: (n: string, d: string) => `Đã dùng ${d}${n ? ` · ${n}` : ""}`,
    expired: "Đã hết hạn",
    past: "Mã đã dùng hoặc hết hạn",
    errors: { OWN_EMAIL: "Đây là email của chính bạn.", USED: "Mã này đã được dùng.", EXPIRED: "Mã này đã hết hạn.", TOO_SOON: "Vui lòng đợi một phút rồi gửi lại.", other: "Không gửi được, vui lòng thử lại." } as Record<string, string>,
  },
  en: {
    title: "Your reward codes",
    off: (p: number) => `${p}% off one appointment`,
    until: (d: string) => `Valid until the end of ${d}`,
    book: "Book with code",
    giftBtn: "Give it",
    copyLink: "Copy gift link",
    copied: "Link copied",
    giftTitle: "Give the code to someone",
    giftHint: "Enter the email of the person you want to give it to. They get an email with the code and a booking button. Whoever books with it first uses it, and you get an email when it has been used.",
    email: "Their email",
    name: "Their name (optional)",
    message: "A message (optional)",
    send: "Send gift",
    sent: (e: string) => `The code was sent to ${e}.`,
    giftedTo: (e: string) => `Given to ${e}`,
    used: "Used",
    usedBy: (n: string, d: string) => `Used ${d}${n ? ` · ${n}` : ""}`,
    expired: "Expired",
    past: "Used or expired codes",
    errors: { OWN_EMAIL: "That is your own email.", USED: "This code has already been used.", EXPIRED: "This code has expired.", TOO_SOON: "Please wait a minute and send again.", other: "Could not send it, please try again." } as Record<string, string>,
  },
  fi: {
    title: "Etukoodisi",
    off: (p: number) => `${p} % alennus yhdestä käynnistä`,
    until: (d: string) => `Voimassa ${d} loppuun asti`,
    book: "Varaa koodilla",
    giftBtn: "Lahjoita",
    copyLink: "Kopioi lahjalinkki",
    copied: "Linkki kopioitu",
    giftTitle: "Lahjoita koodi läheiselle",
    giftHint: "Anna sen henkilön sähköposti, jolle haluat lahjoittaa koodin. Hän saa viestin, jossa on koodi ja varauspainike. Koodi on sen, joka varaa sillä ensin, ja saat viestin, kun se on käytetty.",
    email: "Saajan sähköposti",
    name: "Saajan nimi (vapaaehtoinen)",
    message: "Viesti (vapaaehtoinen)",
    send: "Lähetä lahja",
    sent: (e: string) => `Koodi lähetettiin osoitteeseen ${e}.`,
    giftedTo: (e: string) => `Lahjoitettu: ${e}`,
    used: "Käytetty",
    usedBy: (n: string, d: string) => `Käytetty ${d}${n ? ` · ${n}` : ""}`,
    expired: "Vanhentunut",
    past: "Käytetyt tai vanhentuneet koodit",
    errors: { OWN_EMAIL: "Tämä on oma sähköpostisi.", USED: "Koodi on jo käytetty.", EXPIRED: "Koodi on vanhentunut.", TOO_SOON: "Odota hetki ja lähetä uudelleen.", other: "Lähetys epäonnistui, yritä uudelleen." } as Record<string, string>,
  },
};

const dayText = (d: string) => d.split("-").reverse().join(".");

function ActiveVoucher({ v, token, t }: { v: VoucherView; token: string; t: (typeof T)["en"] }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [giftedTo, setGiftedTo] = useState(v.giftedTo);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setNote(null);
    try {
      const res = await fetch("/api/loyalty/voucher/gift", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, code: v.code, email, name, message }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setNote({ ok: true, text: t.sent(email.trim()) });
        setGiftedTo(email.trim().toLowerCase());
        setOpen(false);
      } else {
        setNote({ ok: false, text: t.errors[data.error] ?? t.errors.other });
      }
    } finally {
      setSending(false);
    }
  }

  function copy() {
    navigator.clipboard.writeText(v.bookUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#fff4d6] via-[#fdf0f4] to-[#f3e6fb] p-5 ring-1 ring-[#f2d38a]">
      <div className="rounded-2xl border-2 border-dashed border-[#d9b25c] bg-white/80 px-4 py-4 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#a7792b]">{t.off(v.percent)}</p>
        <p className="mt-2 select-all font-mono text-2xl font-bold tracking-[0.3em] text-[#6d2a6f]">{v.code}</p>
        <p className="mt-1 text-xs text-[#7c6a85]">{t.until(dayText(v.expiresDay))}</p>
        {giftedTo && <p className="mt-1 text-xs font-semibold text-[#8e2a8a]">{t.giftedTo(giftedTo)}</p>}
      </div>
      <a
        href={v.bookUrl}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f0d9a0] via-[#e8d3a6] to-[#c9a25a] py-3.5 text-base font-bold text-[#2a1d0b] shadow-[0_12px_28px_-12px_rgba(176,138,62,0.8)] transition hover:brightness-105"
      >
        <CalendarCheck className="h-5 w-5" />
        {t.book}
      </a>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-sm font-semibold text-[#6d2a6f] ring-1 ring-[#ead9f0] transition hover:ring-[#d9b25c]"
        >
          <Gift className="h-4 w-4" />
          {t.giftBtn}
        </button>
        <button
          type="button"
          onClick={copy}
          className="flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-sm font-semibold text-[#6d2a6f] ring-1 ring-[#ead9f0] transition hover:ring-[#d9b25c]"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copied ? t.copied : t.copyLink}
        </button>
      </div>
      {note && <p className={`mt-3 text-sm ${note.ok ? "text-emerald-700" : "text-rose-700"}`}>{note.text}</p>}
      {open && (
        <form onSubmit={send} className="mt-4 space-y-2.5 rounded-2xl bg-white/80 p-4 text-left ring-1 ring-[#ead9f0]">
          <p className="font-semibold text-[#6d2a6f]">{t.giftTitle}</p>
          <p className="text-xs leading-relaxed text-[#6b5873]">{t.giftHint}</p>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.email}
            className="w-full rounded-xl border border-[#ead9f0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#c9a25a]"
          />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            placeholder={t.name}
            className="w-full rounded-xl border border-[#ead9f0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#c9a25a]"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={300}
            rows={2}
            placeholder={t.message}
            className="w-full rounded-xl border border-[#ead9f0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#c9a25a]"
          />
          <button
            type="submit"
            disabled={sending}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2a1830] py-3 text-sm font-bold text-white transition hover:bg-[#3d2742] disabled:opacity-70"
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {t.send}
          </button>
        </form>
      )}
    </div>
  );
}

/** The card's reward codes on the member card page (src/lib/loyalty-voucher.ts):
 * the ones still to use, with booking, gifting and the shareable link, and
 * the last used or expired ones below. */
export function LoyaltyVouchers({ vouchers, token, locale }: { vouchers: VoucherView[]; token: string; locale: string }) {
  const t = (T as Record<string, (typeof T)["en"]>)[locale] ?? T.en;
  const active = vouchers.filter((v) => v.status === "active");
  const past = vouchers.filter((v) => v.status !== "active").slice(0, 3);
  if (vouchers.length === 0) return null;
  return (
    <section className="rounded-[2rem] bg-white/75 p-6 shadow-[0_30px_70px_-40px_rgba(110,40,120,0.5)] ring-1 ring-white backdrop-blur-xl">
      <p className="flex items-center gap-2 text-lg font-bold text-[#6d2a6f]">
        <Gift className="h-5 w-5 text-[#b8862f]" />
        {t.title}
      </p>
      <div className="mt-4 space-y-4">
        {active.map((v) => (
          <ActiveVoucher key={v.code} v={v} token={token} t={t} />
        ))}
      </div>
      {past.length > 0 && (
        <>
          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8c7896]">{t.past}</p>
          <ul className="mt-2 divide-y divide-[#f0e4f3] text-sm">
            {past.map((v) => (
              <li key={v.code} className="flex items-center justify-between gap-3 py-2">
                <span className="font-mono tracking-widest text-[#7c6a85] line-through decoration-[#c9b6d3]">{v.code}</span>
                <span className="text-xs text-[#8c7896]">
                  {v.status === "used" ? t.usedBy(v.usedBy ?? "", v.usedDay ? dayText(v.usedDay) : "") : t.expired}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
