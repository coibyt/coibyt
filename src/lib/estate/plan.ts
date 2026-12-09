/** VaraaAi Estate plans: Free forever with limits, Pro per project (a 14-day
 * Pro trial when a project is created). Prices in VND. */

export const ESTATE_TRIAL_DAYS = 14;
export const ESTATE_FREE_LIMITS = { lots: 60, sales: 3 };
export const ESTATE_PRICES = { month: 1_990_000, year: 19_104_000, event: 4_990_000, setupFrom: 2_000_000 };
/** A user may run this many projects that aren't paid for. */
export const ESTATE_MAX_UNPAID = 3;

export type EstateTier = "DEMO" | "PRO" | "TRIAL" | "FREE";

export function estateTier(p: { isDemo: boolean; planUntil: Date | null; planPaid: boolean }, now = new Date()): EstateTier {
  if (p.isDemo) return "DEMO";
  if (p.planUntil && p.planUntil > now) return p.planPaid ? "PRO" : "TRIAL";
  return "FREE";
}

export function estatePro(p: { isDemo: boolean; planUntil: Date | null; planPaid: boolean }) {
  return estateTier(p) !== "FREE";
}

/** Team pages live on varaaai.com, where the sign-in cookie is; the public
 * project pages also answer on estate.varaaai.com. */
export function staffUrl(path: string) {
  return process.env.NODE_ENV === "production" ? `https://varaaai.com${path}` : path;
}

/** Common Vietnamese banks and their NAPAS BIN, for VietQR. */
export const VN_BANKS: [string, string][] = [
  ["970436", "Vietcombank"],
  ["970415", "VietinBank"],
  ["970418", "BIDV"],
  ["970405", "Agribank"],
  ["970407", "Techcombank"],
  ["970422", "MB Bank"],
  ["970416", "ACB"],
  ["970432", "VPBank"],
  ["970423", "TPBank"],
  ["970403", "Sacombank"],
  ["970437", "HDBank"],
  ["970441", "VIB"],
  ["970443", "SHB"],
  ["970426", "MSB"],
  ["970448", "OCB"],
  ["970440", "SeABank"],
  ["970431", "Eximbank"],
  ["970449", "LPBank"],
  ["970428", "Nam A Bank"],
  ["970409", "Bac A Bank"],
];
