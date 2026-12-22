"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, Download, ExternalLink, Gift, Mail } from "lucide-react";
import { PointsCard, POINTS_CARD_HEIGHT, POINTS_CARD_WIDTH } from "@/components/share/points-card";
import type { ShareKitData } from "@/components/share/share-kit";
import { formatMoney } from "@/lib/money";
import { GIFT_DESIGNS, GIFT_MESSAGE_MAX, giftLocale } from "@/lib/share/gift-designs";
import { shareStrings } from "@/lib/share/strings";

const T = {
  vi: {
    pick: "Chọn mẫu thẻ", from: "Người tặng", message: "Lời chúc (không bắt buộc)", lang: "Ngôn ngữ trên thẻ", make: "Tạo thẻ quà", making: "Đang tạo…",
    take: (a: string) => `${a} sẽ được trừ khỏi điểm của bạn ngay. Thẻ chưa dùng thì lấy lại được.`,
    ready: "Thẻ quà đã sẵn sàng", open: "Xem và in thẻ", pdf: "Tải PDF", copy: "Sao chép link thẻ", copied: "Đã chép",
    email: "Gửi thẻ qua email", emailTo: "Email người nhận", send: "Gửi", sending: "Đang gửi…", sent: (e: string) => `Đã gửi đến ${e}.`, sentTo: "đã gửi đến",
    errors: { EMAIL: "Email chưa đúng.", GONE: "Thẻ này không còn dùng được.", LIMIT: "Thẻ này đã gửi đủ số lần cho phép. Bạn có thể sao chép link để gửi.", FAILED: "Chưa gửi được. Thử lại sau ít phút." } as Record<string, string>,
    left: "còn", part: "Đang dùng",
  },
  en: {
    pick: "Pick a design", from: "From", message: "Your greeting (optional)", lang: "Language on the card", make: "Make the gift card", making: "Making…",
    take: (a: string) => `${a} comes off your points right away. You can take an unused card back.`,
    ready: "The gift card is ready", open: "View and print", pdf: "Download PDF", copy: "Copy the card's link", copied: "Copied",
    email: "Send the card by email", emailTo: "Recipient's email", send: "Send", sending: "Sending…", sent: (e: string) => `Sent to ${e}.`, sentTo: "sent to",
    errors: { EMAIL: "Check the email address.", GONE: "This card can't be used any more.", LIMIT: "This card has been emailed as often as allowed. You can copy its link instead.", FAILED: "It couldn't be sent. Try again in a few minutes." } as Record<string, string>,
    left: "left", part: "In use",
  },
  fi: {
    pick: "Valitse malli", from: "Antaja", message: "Tervehdyksesi (valinnainen)", lang: "Kortin kieli", make: "Tee lahjakortti", making: "Tehdään…",
    take: (a: string) => `${a} vähennetään pisteistäsi heti. Käyttämättömän kortin voi ottaa takaisin.`,
    ready: "Lahjakortti on valmis", open: "Katso ja tulosta", pdf: "Lataa PDF", copy: "Kopioi kortin linkki", copied: "Kopioitu",
    email: "Lähetä kortti sähköpostilla", emailTo: "Saajan sähköposti", send: "Lähetä", sending: "Lähetetään…", sent: (e: string) => `Lähetetty: ${e}.`, sentTo: "lähetetty",
    errors: { EMAIL: "Tarkista sähköpostiosoite.", GONE: "Korttia ei voi enää käyttää.", LIMIT: "Kortti on jo lähetetty sallitun monta kertaa. Voit kopioida sen linkin.", FAILED: "Lähetys ei onnistunut. Yritä hetken päästä uudelleen." } as Record<string, string>,
    left: "jäljellä", part: "Käytössä",
  },
};

const BTN = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold";
const LIGHT = `${BTN} bg-white text-ink-800 ring-1 ring-ink-200`;

async function post(body: Record<string, unknown>) {
  const res = await fetch("/api/share/me", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  return { ok: !!res?.ok, data: ((await res?.json().catch(() => null)) ?? {}) as Record<string, string> };
}

/** Points made into a gift card: the look, the words, then print, PDF, link or email. */
export function GiftCardMaker({ data: d }: { data: ShareKitData }) {
  const s = shareStrings(d.locale);
  const t = T[giftLocale(d.locale)];
  const router = useRouter();
  const [design, setDesign] = useState(GIFT_DESIGNS[0].id);
  const [amount, setAmount] = useState("");
  const [toName, setToName] = useState("");
  const [fromName, setFromName] = useState(d.me);
  const [message, setMessage] = useState("");
  const [lang, setLang] = useState<string>(giftLocale(d.locale));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** The card whose print, PDF and email buttons are open. */
  const [open, setOpen] = useState<{ id: string; code: string; fresh: boolean } | null>(null);
  const cents = Math.round(Number(amount.replace(",", ".")) * (d.currency === "VND" ? 1 : 100));
  const valid = Number.isFinite(cents) && cents > 0;
  const card = (id: string) => (
    <PointsCard design={id} locale={lang} salon={d.salon} amount={formatMoney(valid ? cents : 2000, d.currency, lang)} left={null} toName={toName} fromName={fromName} message={message} code="QUA•••••" qr={null} fontFamily="inherit" />
  );

  const make = async () => {
    setBusy(true);
    setError(null);
    const r = await post({ action: "gift", businessId: d.businessId, amountCents: cents, toName, fromName, message, design, locale: lang });
    setBusy(false);
    if (!r.ok) return setError(s.giftErr[r.data.error] ?? s.giftErr.AMOUNT);
    setOpen({ id: r.data.id, code: r.data.code, fresh: true });
    setAmount("");
    router.refresh();
  };

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink-900">
        <Gift className="h-5 w-5 shrink-0 text-primary-700" aria-hidden />
        {s.giftTitle}
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-600">{s.giftHint}</p>

      <Scaled className="mt-4 rounded-2xl">{card(design)}</Scaled>

      <p id="gift-designs" className="mt-4 text-sm font-semibold text-ink-700">{t.pick}</p>
      <div role="radiogroup" aria-labelledby="gift-designs" className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
        {GIFT_DESIGNS.map((g) => (
          <button key={g.id} type="button" role="radio" aria-checked={design === g.id} onClick={() => setDesign(g.id)} className={`rounded-xl p-1 text-center ring-2 ${design === g.id ? "ring-primary-700" : "ring-transparent"}`}>
            <span aria-hidden className="block"><Scaled className="rounded-lg">{card(g.id)}</Scaled></span>
            <span className="mt-1 block text-xs font-semibold text-ink-800">{g.name[giftLocale(d.locale)]}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold text-ink-700">
          {s.giftAmount} ({d.currency === "EUR" ? "€" : d.currency})
          <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className="input mt-1.5" />
        </label>
        <label className="text-sm font-semibold text-ink-700">
          {t.lang}
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="input mt-1.5">
            <option value="fi">Suomi</option>
            <option value="en">English</option>
            <option value="vi">Tiếng Việt</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-ink-700">
          {s.giftTo}
          <input value={toName} onChange={(e) => setToName(e.target.value)} maxLength={80} className="input mt-1.5" />
        </label>
        <label className="text-sm font-semibold text-ink-700">
          {t.from}
          <input value={fromName} onChange={(e) => setFromName(e.target.value)} maxLength={80} className="input mt-1.5" />
        </label>
        <label className="text-sm font-semibold text-ink-700 sm:col-span-2">
          {t.message}
          <textarea rows={2} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={GIFT_MESSAGE_MAX} className="input mt-1.5" />
        </label>
      </div>
      {valid && <p className="mt-3 text-sm text-ink-600">{t.take(formatMoney(cents, d.currency, d.locale))}</p>}
      <button type="button" onClick={() => void make()} disabled={!valid || busy} className={`${BTN} mt-3 w-full bg-primary-700 text-white disabled:opacity-50 sm:w-auto`}>
        {busy ? t.making : t.make}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-berry-600">{error}</p>}
      {open?.fresh && (
        <div className="mt-4 rounded-2xl bg-primary-50 p-4">
          <p className="font-bold text-ink-900">
            {t.ready}: <span className="font-mono">{open.code}</span>
          </p>
          <CardTools key={open.id} id={open.id} code={open.code} t={t} />
        </div>
      )}

      {d.gifts.length > 0 && (
        <>
          <p className="mt-6 font-bold text-ink-900">{s.giftList}</p>
          <ul className="mt-2 divide-y divide-ink-100">
            {d.gifts.map((g) => {
              const usable = g.state === "OPEN" || g.state === "PART";
              return (
                <li key={g.id} className="py-3 text-[15px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span>
                      <b className="font-mono">{g.code}</b> · {g.amount}
                      {g.state === "PART" && ` (${t.left} ${g.left})`}
                      {g.toName && <span className="text-ink-600"> · {g.toName}</span>}
                      {g.sentTo && (
                        <span className="block break-all text-xs text-ink-500">
                          {t.sentTo} {g.sentTo}
                        </span>
                      )}
                    </span>
                    {usable ? (
                      <span className="flex items-center gap-4">
                        <button type="button" aria-expanded={open?.id === g.id && !open.fresh} onClick={() => setOpen(open?.id === g.id && !open.fresh ? null : { id: g.id, code: g.code, fresh: false })} className="min-h-[44px] text-sm font-semibold text-primary-700 underline">
                          {s.giftSee}
                        </button>
                        {g.state === "OPEN" ? (
                          <button
                            type="button"
                            onClick={async () => {
                              await post({ action: "cancelGift", giftId: g.id });
                              if (open?.id === g.id) setOpen(null);
                              router.refresh();
                            }}
                            className="min-h-[44px] text-sm font-semibold text-ink-600 underline"
                          >
                            {s.giftTakeBack}
                          </button>
                        ) : (
                          <span className="text-sm text-ink-600">{t.part}</span>
                        )}
                      </span>
                    ) : (
                      <span className="text-sm text-ink-600">{g.state === "USED" ? s.giftUsed : s.giftBack}</span>
                    )}
                  </div>
                  {usable && open?.id === g.id && !open.fresh && <CardTools id={g.id} code={g.code} t={t} />}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}

/** The 1200-wide card, shrunk to the width it is given. */
function Scaled({ children, className }: { children: React.ReactNode; className: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / POINTS_CARD_WIDTH);
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <span ref={box} className={`relative block w-full overflow-hidden ${className}`} style={{ aspectRatio: `${POINTS_CARD_WIDTH} / ${POINTS_CARD_HEIGHT}` }}>
      <span className="absolute left-0 top-0 block origin-top-left text-left" style={{ width: POINTS_CARD_WIDTH, height: POINTS_CARD_HEIGHT, transform: `scale(${scale})` }}>
        {children}
      </span>
    </span>
  );
}

function CardTools({ id, code, t }: { id: string; code: string; t: (typeof T)["vi"] }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const send = async () => {
    setState("sending");
    setError(null);
    const r = await post({ action: "sendGift", giftId: id, email });
    setState(r.ok ? "sent" : "idle");
    if (!r.ok) return setError(t.errors[r.data.error] ?? t.errors.FAILED);
    router.refresh();
  };
  return (
    <div className="mt-3">
      <div className="flex flex-wrap gap-2">
        <a href={`/g/${code}`} target="_blank" rel="noopener" className={`${BTN} bg-primary-700 text-white`}>
          <ExternalLink className="h-4 w-4" aria-hidden /> {t.open}
        </a>
        <a href={`/api/share/gift/${code}.pdf?d=1`} className={LIGHT}>
          <Download className="h-4 w-4" aria-hidden /> {t.pdf}
        </a>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(`${window.location.origin}/g/${code}`).catch(() => {});
            setCopied(true);
          }}
          className={LIGHT}
        >
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />} {copied ? t.copied : t.copy}
        </button>
      </div>
      <p className="mt-4 text-sm font-semibold text-ink-700">{t.email}</p>
      <div className="mt-1.5 flex flex-wrap gap-2">
        <input
          type="email"
          aria-label={t.emailTo}
          placeholder={t.emailTo}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          maxLength={190}
          className="input min-w-0 flex-1 basis-52"
        />
        <button type="button" onClick={() => void send()} disabled={!email.trim() || state !== "idle"} className={`${BTN} bg-primary-700 text-white disabled:opacity-50`}>
          <Mail className="h-4 w-4" aria-hidden /> {state === "sending" ? t.sending : t.send}
        </button>
      </div>
      <p aria-live="polite" className={`mt-2 text-sm font-semibold ${error ? "text-berry-600" : "text-ink-700"}`}>
        {error ?? (state === "sent" ? t.sent(email.trim()) : "")}
      </p>
    </div>
  );
}
