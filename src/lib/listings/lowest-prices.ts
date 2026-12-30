import { fullPrices, type Listing } from "./index";

/** Service slug → its lowest price at the salon. */
export function lowestPrices(l: Listing): Record<string, number> {
  const out: Record<string, number> = {};
  for (const p of fullPrices(l)) out[p.service] = Math.min(out[p.service] ?? Infinity, p.amount);
  return out;
}
