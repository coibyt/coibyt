// Google Ads conversion actions of the VaraaAi account. The labels are public
// (they appear in the page source); the Google tag in the locale layout already
// routes to this Ads account.
const SEND_TO = {
  /** A salon owner finished the sign-up form at /business/apply. */
  businessSignup: "AW-18416486531/uy89CIDzrcEdEIOR1c1E",
  /** A Loyalty Lite account was created or a trial was saved. */
  loyaltyLiteSignup: "AW-18416486531/aHk7CIPzrcEdEIOR1c1E",
} as const;

export type AdsConversion = keyof typeof SEND_TO;

/** Reports a conversion to Google Ads. Does nothing when the Google tag is not on the page. */
export function trackAdsConversion(name: AdsConversion) {
  try {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.("event", "conversion", { send_to: SEND_TO[name] });
  } catch {
    // Measuring must never break a sign-up.
  }
}
