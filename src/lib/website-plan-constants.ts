/** Prices and limits of the self-serve website plan (safe to import in the browser).
 *
 * Owner's choice (2026-12-08), "phương án Trung":
 * - FREE forever: everything except the four Pro features below, with a
 *   "free website by VaraaAi" badge on the site and no AI chat (owner's
 *   decision 2026-12-10; it used to answer FREE_AI_CUSTOMERS_PER_MONTH).
 * - PRO: email marketing, affiliate links, an own domain (connected by the
 *   admin, by hand, for Pro salons only), the AI chat, no badge.
 *   Monthly or yearly.
 * - Founding price: the first FOUNDING_SLOTS salons pay PRO_PRICES.founding a
 *   year and keep it for good. A founding salon gets a gift code starting
 *   with FOUNDING_CODE_PREFIX, which is how the seats are counted.
 * A new website gets PRO free for TRIAL_DAYS (or a gift code's months), then
 * falls back to FREE; its data is never deleted.
 *
 * VND amounts are whole đồng, EUR amounts are cents (as formatMoney expects). */
export type PlanCurrency = "VND" | "EUR";

export const PRO_PRICES: Record<PlanCurrency, { month: number; year: number; founding: number }> = {
  VND: { month: 99_000, year: 790_000, founding: 500_000 },
  EUR: { month: 1_500, year: 14_900, founding: 9_900 },
};

export const FOUNDING_SLOTS = 50;
export const FOUNDING_CODE_PREFIX = "FOUNDER";
export const FREE_AI_CUSTOMERS_PER_MONTH = 50;
export const TRIAL_DAYS = 30;

/** PRO while the plan runs; FREE once it has ended; LEGACY for salons from
 * before the plan (no end date): Pro for good, owner's decision 2026-12-08. */
export type WebsiteTier = "PRO" | "FREE" | "LEGACY";

export function websiteTier(planUntil: Date | string | null | undefined, now = new Date()): WebsiteTier {
  if (!planUntil) return "LEGACY";
  return new Date(planUntil) > now ? "PRO" : "FREE";
}
