/** Works a booking's discount out again when staff change a service or its price (owner,
 * 2026-12-22): a percent follows the new price, never more than what was taken off at booking;
 * points and gift cards pay up to the new price and the rest goes back. No server code: the edit
 * form shows the same sums before saving. */

/** The discount as it was at booking (Booking.discountTerms once a booking was changed). */
export interface DiscountTerms {
  /** What the percent is taken off: the whole visit, each line alike, or the main service only. */
  kind: "all" | "lines" | "primary" | "gift" | "none";
  percent: number;
  /** The most the percent may take off, in total. */
  cap: number;
  /** Most that the gift card and the points may pay. */
  gift: number;
  points: number;
  /** A salon gift card's or offer page's amount after a change (it has no column of its own). */
  cut?: number;
  /** What came off each line after a change: no longer alike once the cap was reached. */
  cuts?: Record<string, number>;
}

export interface DiscountEdit {
  terms: DiscountTerms;
  /** The visit after a line-by-line or main-service discount, before a code for it all, gift and points. */
  net: number;
  /** The main discount and the points now. */
  main: number;
  points: number;
  /** Each service (the main one with its add-ons): price before the discount, after it, and the difference. */
  slots: Record<string, { list: number; net: number; cut: number }>;
}

export function reprice(e: DiscountEdit, key: string, list: number, addOnSum = 0) {
  const { terms: t } = e;
  const slot = e.slots[key] ?? { list: 0, net: 0, cut: 0 };
  let cut = 0;
  let main = e.main;
  if (t.kind === "lines") {
    const others = e.main - slot.cut;
    cut = Math.min(Math.round((list * t.percent) / 100), Math.max(0, t.cap - others));
    main = others + cut;
  } else if (t.kind === "primary" && key === "primary") {
    cut = Math.min(t.cap, Math.round((Math.max(0, list - addOnSum) * t.percent) / 100));
    main = cut;
  }
  const net = Math.max(0, e.net - slot.net + list - cut);
  if (t.kind === "all") main = Math.min(t.cap, Math.round((net * t.percent) / 100));
  if (t.kind === "gift") main = Math.min(t.gift, net);
  const share = t.kind === "all" || t.kind === "gift" ? main : 0;
  const points = Math.min(t.points, net - share);
  return { slotNet: list - cut, main, points, total: net - share - points };
}
