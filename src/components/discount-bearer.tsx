"use client";

import { useState } from "react";
import { HandHeart, Loader2 } from "lucide-react";

const T = {
  vi: {
    title: "Ai chịu tiền giảm giá?", sub: "Áp dụng cho mã bạn bè, điểm, thẻ quà và các ưu đãi đặt qua VaraaAi. Tính từ các báo cáo gửi sau khi bạn chọn.",
    salon: "Chủ tiệm chịu", salonNote: "Doanh thu nhân viên tính theo giá gốc. Phần giảm ghi là “Tiệm hỗ trợ”, không tính là tiền đã thu.",
    shared: "Cùng chịu", sharedNote: "Doanh thu nhân viên tính theo số tiền khách trả.",
    example: "Ví dụ 40 € giảm 10%, khách trả 36 €: nhân viên được tính", failed: "Chưa lưu được. Bạn thử lại nhé.",
    covers: "Tiệm hỗ trợ", revenue: "Doanh thu nhân viên", hint: "Tiệm chịu phần giảm giá. Bạn chỉ nhập số tiền khách trả, phần giảm sẽ được cộng vào doanh thu của bạn.",
  },
  en: {
    title: "Who bears the discounts?", sub: "For friends' codes, points, gift cards and offers booked through VaraaAi. Counts for reports sent after you choose.",
    salon: "The salon", salonNote: "Staff revenue counts the original price. The discount shows as “Salon covers”, never as money received.",
    shared: "Salon and staff", sharedNote: "Staff revenue counts what the customer paid.",
    example: "Example: €40 with 10% off, the customer pays €36. The staff member is credited", failed: "Not saved. Please try again.",
    covers: "Salon covers", revenue: "Staff revenue", hint: "The salon bears the discount. Enter only what the customer paid; the discount is added to your revenue.",
  },
  fi: {
    title: "Kuka maksaa alennukset?", sub: "Koskee ystäväkoodeja, pisteitä, lahjakortteja ja VaraaAin kautta varattuja etuja. Koskee valinnan jälkeen lähetettyjä raportteja.",
    salon: "Salonki", salonNote: "Työntekijän myynti lasketaan alkuperäisestä hinnasta. Alennus näkyy nimellä ”Salonki korvaa”, ei saatuna rahana.",
    shared: "Salonki ja työntekijä", sharedNote: "Työntekijän myynti lasketaan asiakkaan maksamasta summasta.",
    example: "Esimerkki: 40 €, alennus 10 %, asiakas maksaa 36 €. Työntekijälle lasketaan", failed: "Tallennus ei onnistunut. Yritä uudelleen.",
    covers: "Salonki korvaa", revenue: "Työntekijän myynti", hint: "Salonki maksaa alennuksen. Kirjaa vain asiakkaan maksama summa; alennus lisätään myyntiisi.",
  },
};
export const coverWords = (locale: string) => T[locale as keyof typeof T] ?? T.en;

/** The owner's choice, on the revenue page. Saved at once, one salon at a time. */
export function DiscountBearerCard({ locale, initial }: { locale: string; initial: boolean }) {
  const t = coverWords(locale);
  const [bySalon, setBySalon] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function choose(next: boolean) {
    if (next === bySalon || busy) return;
    setBusy(true);
    setFailed(false);
    const res = await fetch("/api/business/income/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ discountBySalon: next }) }).catch(() => null);
    setBusy(false);
    if (res?.ok) setBySalon(next);
    else setFailed(true);
  }

  return (
    <fieldset className="min-w-0 rounded-3xl border border-ink-100 bg-white p-5" aria-busy={busy}>
      <legend className="sr-only">{t.title}</legend>
      <p className="flex items-center gap-2 font-bold text-ink-900">
        <HandHeart className="h-4 w-4 shrink-0 text-[#c99a3f]" aria-hidden />
        {t.title}
        {busy && <Loader2 className="h-4 w-4 animate-spin text-ink-400" aria-hidden />}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-ink-500">{t.sub}</p>
      <div className="mt-3 space-y-2">
        {([true, false] as const).map((v) => (
          <label key={String(v)} className={`flex cursor-pointer gap-3 rounded-2xl p-3.5 ring-1 transition ${bySalon === v ? "bg-[#fffaf0] ring-2 ring-[#c99a3f]" : "ring-ink-100 hover:bg-mist-50"}`}>
            <input type="radio" name="discount-bearer" checked={bySalon === v} onChange={() => choose(v)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#1f182d]" />
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink-900">{v ? t.salon : t.shared}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-ink-700">{v ? t.salonNote : t.sharedNote}</span>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink-700">
        {t.example} <b className="tabular-nums text-ink-900">{bySalon ? "40 €" : "36 €"}</b>.
      </p>
      {failed && <p role="alert" className="mt-2 text-xs font-semibold text-berry-600">{t.failed}</p>}
    </fieldset>
  );
}
