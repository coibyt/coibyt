/** Text of the loyalty card box in a booking's details and the red mark on the
 * calendar (src/components/booking-loyalty.tsx) — shown to the owner only. */

const STRINGS = {
  vi: {
    title: "Thẻ tích điểm",
    points: (n: number, of: number) => `${n}/${of} điểm`,
    left: (n: number, pct: number) => `Còn ${n} điểm nữa được giảm ${pct}%`,
    noCard: "Khách chưa có thẻ tích điểm",
    ready: "Khách đã đủ điểm thưởng!",
    readyShort: "Đủ điểm thưởng",
    reward: (pct: number) => `Được giảm ${pct}%`,
    code: (pct: number, code: string, until: string) => `Giảm ${pct}% · mã ${code} · dùng đến ${until}`,
    newRound: (n: number, of: number) => `Vòng mới: ${n}/${of} điểm`,
    open: "Mở thẻ",
  },
  en: {
    title: "Loyalty card",
    points: (n: number, of: number) => `${n}/${of} points`,
    left: (n: number, pct: number) => `${n} more ${n === 1 ? "point" : "points"} for ${pct}% off`,
    noCard: "No loyalty card yet",
    ready: "Reward ready for this customer!",
    readyShort: "Reward ready",
    reward: (pct: number) => `Gets ${pct}% off`,
    code: (pct: number, code: string, until: string) => `${pct}% off · code ${code} · valid until ${until}`,
    newRound: (n: number, of: number) => `New round: ${n}/${of} points`,
    open: "Open card",
  },
  fi: {
    title: "Kanta-asiakaskortti",
    points: (n: number, of: number) => `${n}/${of} pistettä`,
    left: (n: number, pct: number) => `Vielä ${n} ${n === 1 ? "piste" : "pistettä"}, niin alennus on ${pct} %`,
    noCard: "Ei vielä kanta-asiakaskorttia",
    ready: "Asiakkaan palkinto on valmis!",
    readyShort: "Palkinto valmis",
    reward: (pct: number) => `Saa ${pct} % alennuksen`,
    code: (pct: number, code: string, until: string) => `${pct} % alennus · koodi ${code} · voimassa ${until} asti`,
    newRound: (n: number, of: number) => `Uusi kierros: ${n}/${of} pistettä`,
    open: "Avaa kortti",
  },
};

export type BookingLoyaltyStrings = (typeof STRINGS)["en"];

export function bookingLoyaltyStrings(locale: string): BookingLoyaltyStrings {
  return (STRINGS as Record<string, BookingLoyaltyStrings>)[locale] ?? STRINGS.en;
}
