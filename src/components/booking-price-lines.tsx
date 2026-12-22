import { TriangleAlert } from "lucide-react";
import { formatMoney } from "@/lib/money";
import type { DiscountLine, PriceBreakdown } from "@/lib/booking-discounts";

const T = {
  vi: {
    gross: "Giá gốc", due: "Còn phải thu", inPrice: "đã trừ trong giá",
    friend: "Mã bạn bè", pointsCard: "Thẻ quà từ điểm", points: "Khách trả bằng điểm", email: "Ưu đãi trong email", loyalty: "Ưu đãi thẻ thành viên", salonCard: "Thẻ quà của tiệm", offerPage: "Ưu đãi trên trang khuyến mãi",
    outsideTitle: "Khách có thể đã trả trước", outside: "Ghi chú có nhắc đến thẻ quà hoặc Offerilla. Kiểm tra mã trước khi thu tiền: số cần thu ở trên chưa trừ thẻ này.",
  },
  en: {
    gross: "Original price", due: "Left to collect", inPrice: "already in the price",
    friend: "Friend's code", pointsCard: "Points gift card", points: "Paid with points", email: "Email offer", loyalty: "Loyalty card reward", salonCard: "Salon gift card", offerPage: "Offer page discount",
    outsideTitle: "The customer may have paid already", outside: "The note mentions a gift card or Offerilla. Check the code before taking payment: the amount above doesn't count it.",
  },
  fi: {
    gross: "Alkuperäinen hinta", due: "Vielä perittävä", inPrice: "vähennetty jo hinnasta",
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
