import { ChevronRight, Gift, Stamp } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { bookingLoyaltyStrings } from "@/lib/booking-loyalty-strings";
import type { LoyaltyGlance } from "@/lib/loyalty-glance";

/** "yyyy-MM-dd" as the salon's language writes it. */
function dayText(day: string, locale: string) {
  const [y, m, d] = day.split("-").map(Number);
  return locale === "vi" ? `${d}/${m}/${y}` : locale === "fi" ? `${d}.${m}.${y}` : new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** The customer's loyalty card in a booking's details, for the owner: points
 * and what is missing, or a red notice when a reward is waiting. */
export function BookingLoyaltyCard({ glance, locale }: { glance: LoyaltyGlance | undefined; locale: string }) {
  const S = bookingLoyaltyStrings(locale);
  if (!glance) return null;
  const { card, vouchers, ready } = glance;
  if (!card) {
    return (
      <p className="mb-3 flex items-center gap-1.5 text-xs text-ink-400">
        <Stamp className="h-3.5 w-3.5 shrink-0" />
        {S.noCard}
      </p>
    );
  }

  const full = card.points >= card.pointsRequired;
  const link = `/loyalty/${encodeURIComponent(card.token)}`;
  if (ready) {
    return (
      <Link href={link} target="_blank" role="status" className="mb-3 flex items-center gap-3 rounded-2xl bg-gradient-to-br from-red-600 to-red-700 p-3 text-white shadow-md shadow-red-600/25">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#e8d3a6]">
          <Gift className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1 leading-snug">
          <span className="block text-sm font-bold">{S.ready}</span>
          {vouchers.map((v) => (
            <span key={v.code} className="block text-xs font-medium">{S.code(v.percent, v.code, dayText(v.until, locale))}</span>
          ))}
          {vouchers.length === 0 && <span className="block text-xs font-medium">{S.reward(card.discountPercent)}</span>}
          <span className="block text-xs text-white/85">
            {vouchers.length > 0 && !full ? S.newRound(card.points, card.pointsRequired) : S.points(card.points, card.pointsRequired)}
          </span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0" aria-label={S.open} />
      </Link>
    );
  }

  return (
    <Link href={link} target="_blank" className="mb-3 block rounded-2xl border border-[#e8d3a6] bg-[#fbf6ec] px-3 py-2.5">
      <span className="flex items-center gap-2 text-sm">
        <Stamp className="h-4 w-4 shrink-0 text-[#b08a3e]" />
        <span className="min-w-0 flex-1 truncate font-semibold text-ink-900">{S.title}</span>
        <span className="shrink-0 font-bold tabular-nums text-ink-900">{S.points(card.points, card.pointsRequired)}</span>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#b08a3e]" aria-label={S.open} />
      </span>
      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[#e8d3a6]/60">
        <span className="block h-full rounded-full bg-[#b08a3e]" style={{ width: `${(card.points / card.pointsRequired) * 100}%` }} />
      </span>
      <span className="mt-1.5 block text-xs text-ink-700">{S.left(card.pointsRequired - card.points, card.discountPercent)}</span>
    </Link>
  );
}
