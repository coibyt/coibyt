"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Gift, Loader2 } from "lucide-react";
import { formatMoney } from "@/lib/money";
import { WEBSITE_PRICE_VND } from "@/lib/website-plan-constants";

const T = {
  vi: {
    title: "Gói website",
    until: "Website của bạn được dùng đến {date}.",
    expired: "Gói website đã hết hạn ngày {date}.",
    renew: "Sau đó gia hạn {price}/năm.",
    code: "Có mã quà tặng? Nhập vào đây",
    apply: "Dùng mã",
    ok: "Đã cộng thêm {months} tháng.",
    errors: { NOT_FOUND: "Không tìm thấy mã này.", USED_UP: "Mã này đã hết lượt dùng.", EXPIRED: "Mã này đã hết hạn.", ALREADY_USED: "Tiệm bạn đã dùng mã này rồi." } as Record<string, string>,
    error: "Có lỗi, vui lòng thử lại.",
  },
  en: {
    title: "Website plan",
    until: "Your website is covered until {date}.",
    expired: "Your website plan ended on {date}.",
    renew: "After that it renews at {price} a year.",
    code: "Have a gift code? Enter it here",
    apply: "Apply",
    ok: "{months} months added.",
    errors: { NOT_FOUND: "We can't find this code.", USED_UP: "This code has been used up.", EXPIRED: "This code has expired.", ALREADY_USED: "Your salon has already used this code." } as Record<string, string>,
    error: "Something went wrong. Please try again.",
  },
  fi: {
    title: "Verkkosivupaketti",
    until: "Sivusi ovat käytössä {date} asti.",
    expired: "Verkkosivupaketti päättyi {date}.",
    renew: "Sen jälkeen jatko maksaa {price} vuodessa.",
    code: "Onko sinulla lahjakoodi? Syötä se tähän",
    apply: "Käytä",
    ok: "{months} kuukautta lisätty.",
    errors: { NOT_FOUND: "Koodia ei löydy.", USED_UP: "Koodi on käytetty loppuun.", EXPIRED: "Koodi on vanhentunut.", ALREADY_USED: "Salonkisi on jo käyttänyt tämän koodin." } as Record<string, string>,
    error: "Jokin meni vikaan. Yritä uudelleen.",
  },
};

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ""));

/** Website editor: until when the self-serve website plan runs, and a field
 * for a gift code. Shown only to salons on the plan. */
export function WebsitePlanCard({ locale, until }: { locale: string; until: string }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const router = useRouter();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const end = new Date(until);
  const date = end.toLocaleDateString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB");
  const expired = end < new Date();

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

  return (
    <section className="rounded-3xl border border-[#e8d3a6] bg-gradient-to-br from-[#fdf9f0] to-white p-5 sm:p-6">
      <h2 className="flex items-center gap-2 text-base font-extrabold text-ink-900">
        <Gift className="h-5 w-5 text-[#b08a3e]" />
        {t.title}
      </h2>
      <p className={`mt-1.5 text-sm ${expired ? "font-semibold text-berry-500" : "text-ink-700"}`}>
        {fill(expired ? t.expired : t.until, { date })} {fill(t.renew, { price: formatMoney(WEBSITE_PRICE_VND, "VND", locale) })}
      </p>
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
