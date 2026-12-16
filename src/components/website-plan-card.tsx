"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Crown, Gift, Loader2, Minus } from "lucide-react";
import { formatMoney } from "@/lib/money";
import { PRO_PRICES, type PlanCurrency } from "@/lib/website-plan-constants";

const T = {
  vi: {
    title: "Gói của tiệm",
    pro: "Đang dùng gói Pro đến {date}. Sau đó website vẫn chạy miễn phí mãi mãi.",
    free: "Đang dùng gói Cơ bản miễn phí (Pro đã hết ngày {date}).",
    hint: "Bấm vào một gói để xem chi tiết.",
    tabFree: "Cơ bản",
    founding: "Giá sáng lập",
    year: "Theo năm",
    month: "Theo tháng",
    perYear: "/năm",
    perMonth: "/tháng",
    forever: "mãi mãi",
    foundingNote: "Giữ giá này mãi mãi · còn {left} suất",
    yearNote: "Trả một lần cho 12 tháng, tiết kiệm {pct}% so với trả theo tháng",
    monthNote: "Trả từng tháng, dừng lúc nào cũng được",
    freeNote: "Website vẫn chạy mãi mãi, không cần thanh toán",
    freeHave: ["Cho 1 tiệm", "Website đầy đủ và đặt lịch online", "Dịch vụ, sản phẩm, ưu đãi, thẻ quà tặng", "Quản lý lịch hẹn, khách, nhân viên"],
    freeNot: ["Không thêm được chi nhánh", "Không có chat AI và mini game", "Có dòng “Website tạo bởi VaraaAi” cuối trang", "Không có email marketing, tiếp thị liên kết, tên miền riêng"],
    proHave: ["Mọi thứ của gói Cơ bản", "Không giới hạn chi nhánh, một gói cho tất cả", "Chat AI trả lời khách 24/7", "Mini game quay thưởng trên website", "Email marketing", "Tiếp thị liên kết, tính hoa hồng", "Tên miền riêng (tentiem.com)", "Bỏ dòng VaraaAi"],
    current: "Gói đang dùng",
    pay: "Thanh toán để kích hoạt",
    payNote: "Thanh toán bằng thẻ qua Stripe, an toàn. Trả xong gói Pro tự bật ngay.",
    sent: "Đã gửi yêu cầu. VaraaAi sẽ gửi cách thanh toán cho bạn và bật gói trong vòng 24 giờ.",
    soldOut: "Đã hết suất giá sáng lập.",
    tooMany: "Bạn đã gửi yêu cầu rồi, VaraaAi sẽ liên hệ sớm.",
    code: "Có mã quà tặng? Nhập vào đây",
    apply: "Dùng mã",
    ok: "Đã cộng thêm {months} tháng Pro.",
    errors: { NOT_FOUND: "Không tìm thấy mã này.", USED_UP: "Mã này đã hết lượt dùng.", EXPIRED: "Mã này đã hết hạn.", ALREADY_USED: "Tiệm bạn đã dùng mã này rồi." } as Record<string, string>,
    error: "Có lỗi, vui lòng thử lại.",
  },
  en: {
    title: "Your plan",
    pro: "You're on Pro until {date}. After that your website stays online for free.",
    free: "You're on the free Basic plan (Pro ended on {date}).",
    hint: "Tap a plan to see what's in it.",
    tabFree: "Basic",
    founding: "Founding price",
    year: "Yearly",
    month: "Monthly",
    perYear: "/year",
    perMonth: "/month",
    forever: "forever",
    foundingNote: "Yours for good · {left} seats left",
    yearNote: "Pay once for 12 months, {pct}% less than monthly",
    monthNote: "Pay month by month, stop any time",
    freeNote: "Your website stays online for good, no payment needed",
    freeHave: ["For one salon", "A complete website with online booking", "Services, products, offers, gift cards", "Bookings, clients and staff management"],
    freeNot: ["No more branches", "No AI chat or prize wheel", "“Free website by VaraaAi” at the bottom", "No email marketing, affiliate links or own domain"],
    proHave: ["Everything in Basic", "Unlimited branches, one plan for them all", "AI chat answering clients 24/7", "A prize wheel on your website", "Email marketing", "Affiliate links with commissions", "Your own domain (yoursalon.com)", "No VaraaAi badge"],
    current: "Your current plan",
    pay: "Pay to activate",
    payNote: "Secure card payment with Stripe. Pro switches on as soon as you have paid.",
    sent: "Request sent. VaraaAi will send you the payment details and switch on the plan within 24 hours.",
    soldOut: "The founding seats are gone.",
    tooMany: "You've already sent a request; we'll be in touch soon.",
    code: "Have a gift code? Enter it here",
    apply: "Apply",
    ok: "{months} months of Pro added.",
    errors: { NOT_FOUND: "We can't find this code.", USED_UP: "This code has been used up.", EXPIRED: "This code has expired.", ALREADY_USED: "Your salon has already used this code." } as Record<string, string>,
    error: "Something went wrong. Please try again.",
  },
  fi: {
    title: "Pakettisi",
    pro: "Pro on käytössä {date} asti. Sen jälkeen sivusi pysyvät verkossa ilmaiseksi.",
    free: "Käytössä on ilmainen Perus-paketti (Pro päättyi {date}).",
    hint: "Napauta pakettia nähdäksesi sen sisällön.",
    tabFree: "Perus",
    founding: "Perustajahinta",
    year: "Vuosittain",
    month: "Kuukausittain",
    perYear: "/vuosi",
    perMonth: "/kk",
    forever: "aina",
    foundingNote: "Hinta pysyy aina · {left} paikkaa jäljellä",
    yearNote: "Maksa kerran 12 kuukaudesta, {pct} % halvempi kuin kuukausittain",
    monthNote: "Maksa kuukausi kerrallaan, lopeta milloin vain",
    freeNote: "Sivusi pysyvät verkossa aina, ei maksua",
    freeHave: ["Yhdelle salongille", "Täydet verkkosivut ja ajanvaraus", "Palvelut, tuotteet, tarjoukset, lahjakortit", "Varausten, asiakkaiden ja työntekijöiden hallinta"],
    freeNot: ["Ei lisää toimipisteitä", "Ei AI-chattia eikä onnenpyörää", "“VaraaAi”-merkki sivun alalaidassa", "Ei sähköpostimarkkinointia, kumppanilinkkejä eikä omaa verkkotunnusta"],
    proHave: ["Kaikki Perus-paketin ominaisuudet", "Rajattomasti toimipisteitä yhdellä paketilla", "AI-chat vastaa asiakkaille ympäri vuorokauden", "Onnenpyörä verkkosivuilla", "Sähköpostimarkkinointi", "Kumppanilinkit ja provisiot", "Oma verkkotunnus (salonki.fi)", "Ei VaraaAi-merkkiä"],
    current: "Nykyinen paketti",
    pay: "Maksa ja ota käyttöön",
    payNote: "Turvallinen korttimaksu Stripen kautta. Pro aktivoituu heti maksun jälkeen.",
    sent: "Pyyntö lähetetty. VaraaAi lähettää maksuohjeet ja avaa paketin 24 tunnin sisällä.",
    soldOut: "Perustajapaikat on jo varattu.",
    tooMany: "Olet jo lähettänyt pyynnön, otamme pian yhteyttä.",
    code: "Onko sinulla lahjakoodi? Syötä se tähän",
    apply: "Käytä",
    ok: "{months} kuukautta Pro-pakettia lisätty.",
    errors: { NOT_FOUND: "Koodia ei löydy.", USED_UP: "Koodi on käytetty loppuun.", EXPIRED: "Koodi on vanhentunut.", ALREADY_USED: "Salonkisi on jo käyttänyt tämän koodin." } as Record<string, string>,
    error: "Jokin meni vikaan. Yritä uudelleen.",
  },
};

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ""));

type Period = "founding" | "year" | "month";
type Tab = "free" | Period;

/** Website editor: which plan the salon's website is on (Pro until a date, or
 * Free). The plans are tabs; tapping one opens what it includes, and a paid
 * one has "pay to activate" (a request the admin turns into a payment and a
 * gift code, see /api/website/upgrade). Plus a gift code field. */
export function WebsitePlanCard({
  locale,
  until,
  currency,
  seatsLeft,
  canPayOnline = false,
}: {
  locale: string;
  until: string;
  currency: PlanCurrency;
  seatsLeft: number;
  /** Stripe is set up: "pay to activate" opens card payment; otherwise it sends a request. */
  canPayOnline?: boolean;
}) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const router = useRouter();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [tab, setTab] = useState<Tab | null>(null);
  const [asking, setAsking] = useState<Period | null>(null);
  const [upMsg, setUpMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const end = new Date(until);
  const date = end.toLocaleDateString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB");
  const isPro = end > new Date();
  const prices = PRO_PRICES[currency];
  const money = (n: number) => formatMoney(n, currency, locale);
  const savePct = Math.round((1 - prices.year / (prices.month * 12)) * 100);

  async function apply(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/website/redeem", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { ok?: boolean; months?: number; error?: string } | null;
    setBusy(false);
    if (res?.ok && data?.ok) {
      setMsg({ ok: true, text: fill(t.ok, { months: data.months ?? 0 }) });
      setCode("");
      router.refresh();
    } else {
      setMsg({ ok: false, text: (data?.error && t.errors[data.error]) || t.error });
    }
  }

  async function upgrade(period: Period) {
    setAsking(period);
    setUpMsg(null);
    if (canPayOnline) {
      const pay = await fetch("/api/website/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ period, locale }),
      }).catch(() => null);
      const out = (await pay?.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (out?.url) {
        window.location.href = out.url;
        return;
      }
      if (out?.error === "SOLD_OUT") {
        setAsking(null);
        setUpMsg({ ok: false, text: t.soldOut });
        return;
      }
      // Card payment not available right now: fall back to a request.
    }
    const res = await fetch("/api/website/upgrade", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ period, locale }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    setAsking(null);
    if (res?.ok && data?.ok) setUpMsg({ ok: true, text: t.sent });
    else setUpMsg({ ok: false, text: data?.error === "SOLD_OUT" ? t.soldOut : data?.error === "TOO_MANY" ? t.tooMany : t.error });
  }

  const tabs: { key: Tab; label: string; price: string; note: string; best?: boolean }[] = [
    { key: "free", label: t.tabFree, price: `${money(0)} ${t.forever}`, note: t.freeNote },
    ...(seatsLeft > 0 ? [{ key: "founding" as const, label: t.founding, price: money(prices.founding) + t.perYear, note: fill(t.foundingNote, { left: seatsLeft }), best: true }] : []),
    { key: "year", label: t.year, price: money(prices.year) + t.perYear, note: fill(t.yearNote, { pct: savePct }) },
    { key: "month", label: t.month, price: money(prices.month) + t.perMonth, note: t.monthNote },
  ];
  const open = tabs.find((x) => x.key === tab) ?? null;
  const isCurrent = (k: Tab) => (k === "free" ? !isPro : false);

  return (
    <section id="website-plan" className="scroll-mt-24 rounded-3xl border border-[#e8d3a6] bg-gradient-to-br from-[#fdf9f0] to-white p-5 sm:p-6">
      <h2 className="flex items-center gap-2 text-base font-extrabold text-ink-900">
        <Gift className="h-5 w-5 text-[#b08a3e]" />
        {t.title}
        <span className={`ml-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${isPro ? "bg-[#b08a3e] text-white" : "bg-ink-100 text-ink-700"}`}>{isPro ? "Pro" : t.tabFree}</span>
      </h2>
      <p className="mt-1.5 text-sm text-ink-700">{fill(isPro ? t.pro : t.free, { date })}</p>

      <p className="mt-4 text-xs text-ink-400">{t.hint}</p>
      <div className="mt-2 flex flex-wrap gap-2" role="tablist">
        {tabs.map((x) => {
          const on = tab === x.key;
          return (
            <button
              key={x.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setTab(on ? null : x.key);
                setUpMsg(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                on ? "border-primary-700 bg-primary-700 text-white" : x.best ? "border-[#b08a3e] bg-[#fdf6e7] text-[#8a6a2a] hover:bg-[#fbefd6]" : "border-ink-100 bg-white text-ink-700 hover:border-primary-300"
              }`}
            >
              {x.key !== "free" && <Crown className="h-3.5 w-3.5" />}
              {x.label}
            </button>
          );
        })}
      </div>

      {open && (
        <div className={`mt-3 rounded-2xl border bg-white p-4 sm:p-5 ${open.best ? "border-[#b08a3e]" : "border-[#efe2c4]"}`}>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a2a]">{open.key === "free" ? t.tabFree : `Pro · ${open.label}`}</p>
          <p className="mt-0.5 text-2xl font-extrabold text-ink-900">{open.price}</p>
          <p className="mt-0.5 text-xs text-ink-500">{open.note}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {(open.key === "free" ? t.freeHave : t.proHave).map((f) => (
              <li key={f} className="flex items-start gap-2 text-ink-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                {f}
              </li>
            ))}
            {open.key === "free" &&
              t.freeNot.map((f) => (
                <li key={f} className="flex items-start gap-2 text-ink-400">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0" />
                  {f}
                </li>
              ))}
          </ul>
          {open.key === "free" ? (
            isCurrent("free") && <p className="mt-4 inline-flex rounded-full bg-ink-50 px-3 py-1.5 text-xs font-semibold text-ink-700">{t.current}</p>
          ) : (
            <button
              type="button"
              disabled={asking !== null}
              onClick={() => upgrade(open.key as Period)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-5 py-3 text-sm font-bold text-white hover:bg-primary-800 disabled:opacity-60 sm:w-auto"
            >
              {asking === open.key && <Loader2 className="h-4 w-4 animate-spin" />}
              {t.pay}
            </button>
          )}
          {open.key !== "free" && canPayOnline && <p className="mt-2 text-xs text-ink-400">{t.payNote}</p>}
          {upMsg && <p className={`mt-3 text-xs ${upMsg.ok ? "font-semibold text-emerald-700" : "text-berry-500"}`}>{upMsg.text}</p>}
        </div>
      )}

      <form onSubmit={apply} className="mt-4 flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder={t.code}
          aria-label={t.code}
          className="min-w-0 flex-1 rounded-full border border-ink-100 bg-white px-4 py-2.5 font-mono text-sm tracking-wider text-ink-900 outline-none placeholder:font-sans placeholder:tracking-normal placeholder:text-ink-300 focus:border-primary-400 focus:ring-4 focus:ring-primary-100"
        />
        <button type="submit" disabled={busy || !code.trim()} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {t.apply}
        </button>
      </form>
      {msg && <p className={`mt-2 text-xs ${msg.ok ? "font-semibold text-emerald-700" : "text-berry-500"}`}>{msg.text}</p>}
    </section>
  );
}
