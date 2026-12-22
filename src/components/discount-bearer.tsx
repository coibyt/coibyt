"use client";

import { useState } from "react";
import { HandHeart, Loader2 } from "lucide-react";
import { BEARERS, type Bearer } from "@/lib/discount-bearer";

const T = {
  vi: {
    title: "Ai chịu tiền giảm giá?", sub: "Áp dụng cho mã bạn bè, điểm, thẻ quà và các ưu đãi đặt qua VaraaAi. Tính từ các báo cáo gửi sau khi bạn chọn.",
    SALON: "Chủ tiệm chịu hết", salonNote: "Doanh thu nhân viên tính theo giá gốc.",
    POINTS: "Giảm % cùng chịu, điểm thưởng chủ tiệm chịu", pointsNote: "Mã giảm % thì tiệm và nhân viên cùng chịu. Điểm và thẻ quà đổi từ điểm coi như khách đã thanh toán, nhân viên được tính đủ.",
    SHARED: "Cùng chịu hết", sharedNote: "Doanh thu nhân viên tính theo số tiền khách trả tại tiệm.",
    example: "Ví dụ dịch vụ 40 €, khách có mã giảm 10% và dùng 5 € điểm, trả tại tiệm 31 €. Nhân viên được tính",
    hintPoints: "Điểm hoặc thẻ quà đổi từ điểm coi như khách đã thanh toán. Bạn chỉ nhập số tiền thu tại tiệm, phần điểm sẽ được cộng vào doanh thu của bạn.", failed: "Chưa lưu được. Bạn thử lại nhé.",
    covers: "Tiệm hỗ trợ", revenue: "Doanh thu nhân viên", hint: "Tiệm chịu phần giảm giá. Bạn chỉ nhập số tiền khách trả, phần giảm sẽ được cộng vào doanh thu của bạn.",
  },
  en: {
    title: "Who bears the discounts?", sub: "For friends' codes, points, gift cards and offers booked through VaraaAi. Counts for reports sent after you choose.",
    SALON: "The salon bears it all", salonNote: "Staff revenue counts the original price.",
    POINTS: "Percents shared, points borne by the salon", pointsNote: "Salon and staff share percent discounts. Points and points gift cards count as paid, so staff are credited in full for them.",
    SHARED: "Salon and staff share it all", sharedNote: "Staff revenue counts what the customer pays at the salon.",
    example: "Example: a €40 service with a 10% code and €5 of points, €31 paid at the salon. The staff member is credited",
    hintPoints: "Points and points gift cards count as paid. Enter only what you collected; the points are added to your revenue.", failed: "Not saved. Please try again.",
    covers: "Salon covers", revenue: "Staff revenue", hint: "The salon bears the discount. Enter only what the customer paid; the discount is added to your revenue.",
  },
  fi: {
    title: "Kuka maksaa alennukset?", sub: "Koskee ystäväkoodeja, pisteitä, lahjakortteja ja VaraaAin kautta varattuja etuja. Koskee valinnan jälkeen lähetettyjä raportteja.",
    SALON: "Salonki maksaa kaiken", salonNote: "Työntekijän myynti lasketaan alkuperäisestä hinnasta.",
    POINTS: "Alennusprosentti jaetaan, pisteet maksaa salonki", pointsNote: "Prosenttialennus jaetaan salongin ja työntekijän kesken. Pisteet ja pistelahjakortit katsotaan maksetuiksi, joten työntekijä saa ne myyntiinsä täysinä.",
    SHARED: "Salonki ja työntekijä jakavat kaiken", sharedNote: "Työntekijän myynti lasketaan summasta, jonka asiakas maksaa salongissa.",
    example: "Esimerkki: 40 € palvelu, 10 % koodi ja 5 € pisteitä, salongissa maksetaan 31 €. Työntekijälle lasketaan",
    hintPoints: "Pisteet ja pistelahjakortit katsotaan maksetuiksi. Kirjaa vain salongissa maksettu summa; pisteet lisätään myyntiisi.", failed: "Tallennus ei onnistunut. Yritä uudelleen.",
    covers: "Salonki korvaa", revenue: "Työntekijän myynti", hint: "Salonki maksaa alennuksen. Kirjaa vain asiakkaan maksama summa; alennus lisätään myyntiisi.",
  },
};
export const coverWords = (locale: string) => T[locale as keyof typeof T] ?? T.en;

/** The owner's choice, on the revenue page. Saved at once, one salon at a time. */
export function DiscountBearerCard({ locale, initial }: { locale: string; initial: Bearer }) {
  const t = coverWords(locale);
  const [bearer, setBearer] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function choose(next: Bearer) {
    if (next === bearer || busy) return;
    setBusy(true);
    setFailed(false);
    const res = await fetch("/api/business/income/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bearer: next }) }).catch(() => null);
    setBusy(false);
    if (res?.ok) setBearer(next);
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
        {BEARERS.map((v) => (
          <label key={v} className={`flex cursor-pointer gap-3 rounded-2xl p-3.5 ring-1 transition ${bearer === v ? "bg-[#fffaf0] ring-2 ring-[#c99a3f]" : "ring-ink-100 hover:bg-mist-50"}`}>
            <input type="radio" name="discount-bearer" checked={bearer === v} onChange={() => choose(v)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#1f182d]" />
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink-900">{t[v]}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-ink-700">{v === "SALON" ? t.salonNote : v === "POINTS" ? t.pointsNote : t.sharedNote}</span>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink-700">
        {t.example} <b className="tabular-nums text-ink-900">{bearer === "SALON" ? "40 €" : bearer === "POINTS" ? "36 €" : "31 €"}</b>.
      </p>
      {failed && <p role="alert" className="mt-2 text-xs font-semibold text-berry-600">{t.failed}</p>}
    </fieldset>
  );
}
