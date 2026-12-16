/** Prices and limits of the self-serve website plan (safe to import in the browser).
 *
 * Two plans (owner, 2026-12-16):
 * - Basic, free forever: one salon with its website, booking, shop and
 *   running the salon; a "free website by VaraaAi" badge and no AI chat.
 * - PRO, €20 a month or €199 a year: any number of branches, the AI chat,
 *   the mini game on the salon's website, email marketing, affiliate links,
 *   an own domain (connected by the admin, by hand), no badge. One plan
 *   covers all the owner's branches.
 * - Salons from before PLAN_SINCE keep everything they had, also adding
 *   branches. Later ones get the trial counted from the day they signed up.
 * - Founding price: the first FOUNDING_SLOTS salons pay PRO_PRICES.founding a
 *   year and keep it for good. A founding salon gets a gift code starting
 *   with FOUNDING_CODE_PREFIX, which is how the seats are counted.
 * A new website gets PRO free for TRIAL_DAYS (or a gift code's months), then
 * falls back to FREE; its data is never deleted.
 *
 * VND amounts are whole đồng, EUR amounts are cents (as formatMoney expects). */
export type PlanCurrency = "VND" | "EUR";

export const PRO_PRICES: Record<PlanCurrency, { month: number; year: number; founding: number }> = {
  VND: { month: 199_000, year: 1_990_000, founding: 500_000 },
  EUR: { month: 2_000, year: 19_900, founding: 9_900 },
};

export const FOUNDING_SLOTS = 50;
export const FOUNDING_CODE_PREFIX = "FOUNDER";
export const FREE_AI_CUSTOMERS_PER_MONTH = 50;
export const TRIAL_DAYS = 30;
export const PLAN_SINCE = new Date("2026-12-17T00:00:00Z");

/** PRO while the plan runs; FREE once it has ended; LEGACY for salons from
 * before the plan (no end date): Pro for good, owner's decision 2026-12-08. */
export type WebsiteTier = "PRO" | "FREE" | "LEGACY";

/** The end of a salon's Pro time: its plan's, or for a new salon that has not
 * picked a website yet the trial from its first day. Null = from before the plan. */
export function planEnd(b: { createdAt: Date; landingPage: { planUntil: Date | null } | null }): Date | null {
  if (b.landingPage?.planUntil) return b.landingPage.planUntil;
  return b.createdAt < PLAN_SINCE ? null : new Date(b.createdAt.getTime() + TRIAL_DAYS * 86400_000);
}

export function websiteTier(planUntil: Date | string | null | undefined, now = new Date()): WebsiteTier {
  if (!planUntil) return "LEGACY";
  return new Date(planUntil) > now ? "PRO" : "FREE";
}
