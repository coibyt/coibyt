/** Who bears what a booking's discounts cost: SALON all of it; POINTS only points and points gift
 * cards (money the salon owes the customer), percents being shared with staff; SHARED all shared. */
export const BEARERS = ["SALON", "POINTS", "SHARED"] as const;
export type Bearer = (typeof BEARERS)[number];

export const bearerOf = (b: { discountBySalon: boolean; pointsBySalon: boolean }): Bearer => (b.discountBySalon ? "SALON" : b.pointsBySalon ? "POINTS" : "SHARED");
export const bearerColumns = (b: Bearer) => ({ discountBySalon: b === "SALON", pointsBySalon: b === "POINTS" });
