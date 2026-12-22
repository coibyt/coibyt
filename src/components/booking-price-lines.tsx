import { TriangleAlert } from "lucide-react";
import { formatMoney } from "@/lib/money";
import type { DiscountLine, PriceBreakdown } from "@/lib/booking-discounts";
import { reprice, type DiscountEdit } from "@/lib/discount-math";

const T = {
  vi: {
    gross: "Giá gốc", before: "Giá trước khi giảm", cut: "Giảm giá", again: "Giảm giá tự tính lại theo giá này.", pays: "Khách trả cả buổi", due: "Còn phải thu", inPrice: "đã trừ trong giá",
    friend: "Mã bạn bè", pointsCard: "Thẻ quà từ điểm", points: "Đã thanh toán bằng điểm", email: "Ưu đãi trong email", loyalty: "Ưu đãi thẻ thành viên", salonCard: "Thẻ quà của tiệm", offerPage: "Ưu đãi trên trang khuyến mãi",
    outsideTitle: "Khách có thể đã trả trước", outside: "Ghi chú có nhắc đến thẻ quà hoặc Offerilla. Kiểm tra mã trước khi thu tiền: số cần thu ở trên chưa trừ thẻ này.",
  },
  en: {
    gross: "Original price", before: "Price before the discount", cut: "Discount", again: "The discount follows this price.", pays: "Customer pays for the visit", due: "Left to collect", inPrice: "already in the price",
    friend: "Friend's code", pointsCard: "Points gift card", points: "Paid with points", email: "Email offer", loyalty: "Loyalty card reward", salonCard: "Salon gift card", offerPage: "Offer page discount",
    outsideTitle: "The customer may have paid already", outside: "The note mentions a gift card or Offerilla. Check the code before taking payment: the amount above doesn't count it.",
  },
  fi: {
    gross: "Alkuperäinen hinta", before: "Hinta ennen alennusta", cut: "Alennus", again: "Alennus lasketaan uudelleen tästä hinnasta.", pays: "Asiakas maksaa käynnistä", due: "Vielä perittävä", inPrice: "vähennetty jo hinnasta",
    friend: "Ystävän koodi", pointsCard: "Pistelahjakortti", points: "Maksettu pisteillä", email: "Sähköpostietu", loyalty: "Kanta-asiakasetu", salonCard: "Salongin lahjakortti", offerPage: "Tarjoussivun alennus",
    outsideTitle: "Asiakas on voinut maksaa jo etukäteen", outside: "Viestissä mainitaan lahjakortti tai Offerilla. Tarkista koodi ennen maksua: yllä olevasta summasta sitä ei ole vähennetty.",
  },
};
const words = (locale: string) => T[locale as keyof typeof T] ?? T.en;

/** "Mã bạn bè DAVID22 (−5%)" */
function reason(l: DiscountLine, locale: string) {
  const pct = l.percent ? ` (−${l.percent}${locale === "fi" ? " " : ""}%)` : "";
  return `${words(locale)[l.kind]}${l.code ? ` ${l.code}` : ""}${pct}`;
}

/** The original price, then each thing taken off and why. The caller shows what is left. */
export function PriceLines({ price, currency, locale, dark = false }: { price: PriceBreakdown; currency: string; locale: string; dark?: boolean }) {
  const t = words(locale);
  const row = "flex items-baseline justify-between gap-3 text-sm";
  return (
    <div className="space-y-1.5">
      {price.grossCents != null && (
        <p className={`${row} ${dark ? "text-white/75" : "text-ink-700"}`}>
          <span>{t.gross}</span>
          <span className="shrink-0 tabular-nums">{formatMoney(price.grossCents, currency, locale)}</span>
        </p>
      )}
      {price.lines.map((l) => (
        <p key={l.kind} className={`${row} font-medium ${dark ? "text-emerald-200" : "text-teal-700"}`}>
          <span className="min-w-0 break-words">{reason(l, locale)}</span>
          <span className="shrink-0 tabular-nums">{l.cents == null ? t.inPrice : `−${formatMoney(l.cents, currency, locale)}`}</span>
        </p>
      ))}
    </div>
  );
}

export const priceBefore = (locale: string) => words(locale).before;

/** In the edit form: what the discount and the amount to pay become at the typed price. */
export function PricePreview({ edit, slotKey, listCents, addOnSum, currency, locale }: { edit: DiscountEdit; slotKey: string; listCents: number; addOnSum: number; currency: string; locale: string }) {
  const t = words(locale);
  const same = edit.slots[slotKey]?.list === listCents;
  const r = same ? { main: edit.main, points: edit.points, total: null } : reprice(edit, slotKey, listCents, addOnSum);
  const share = edit.terms.kind === "all" || edit.terms.kind === "gift" ? edit.main : 0;
  const total = r.total ?? Math.max(0, edit.net - share - edit.points);
  return (
    <div className="mt-2 space-y-1 rounded-xl bg-mist-50 p-3 text-sm text-ink-700" aria-live="polite">
      <p className="text-xs">{t.again}</p>
      {r.main > 0 && <p className="flex justify-between gap-3 font-medium text-teal-700"><span>{t.cut}</span><span className="tabular-nums">−{formatMoney(r.main, currency, locale)}</span></p>}
      {r.points > 0 && <p className="flex justify-between gap-3 font-medium text-teal-700"><span>{t.points}</span><span className="tabular-nums">−{formatMoney(r.points, currency, locale)}</span></p>}
      <p className="flex justify-between gap-3 font-bold text-ink-900"><span>{t.pays}</span><span className="tabular-nums">{formatMoney(total, currency, locale)}</span></p>
    </div>
  );
}

export const leftToCollect = (locale: string) => words(locale).due;

/** Cards sold elsewhere can't be checked or taken off here; customers write their code in the note. */
const OUTSIDE = /offerilla|lahjakort|presentkort|groupon|gift\s?(card|voucher)|thẻ quà/i;

export function OutsideCardWarning({ note, locale }: { note: string | null; locale: string }) {
  if (!note || !OUTSIDE.test(note)) return null;
  const t = words(locale);
  return (
    <div className="flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900">
      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <p className="text-sm leading-snug">
        <span className="block font-bold">{t.outsideTitle}</span>
        {t.outside}
      </p>
    </div>
  );
}
