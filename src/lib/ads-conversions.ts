// Google Ads conversion actions of the VaraaAi account. The labels are public
// (they appear in the page source); the Google tag in the locale layout already
// routes to this Ads account.
const SEND_TO = {
  /** A salon owner finished the sign-up form at /business/apply. */
  businessSignup: "AW-18416486531/uy89CIDzrcEdEIOR1c1E",
  /** A salon started using Loyalty Lite (first visit to its studio). */
  loyaltyLiteSignup: "AW-18416486531/aHk7CIPzrcEdEIOR1c1E",
} as const;

export type AdsConversion = keyof typeof SEND_TO;

/** Reports a conversion to Google Ads, and the salon sign-up to the Meta Pixel as
 * well. Does nothing for a tag that is not on the page. Loyalty Lite reports its
 * own Meta events from its sign-up components. */
export function trackAdsConversion(name: AdsConversion) {
  try {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
    w.gtag?.("event", "conversion", { send_to: SEND_TO[name] });
    if (name === "businessSignup")
      w.fbq?.("track", "CompleteRegistration", { content_name: "Salon sign-up", content_category: "business" });
  } catch {
    // Measuring must never break a sign-up.
  }
}

/** A salon owner asked us to set VaraaAi up for them (/business): a lead for Meta, not a sign-up. */
export function trackSetupLead() {
  try {
    const w = window as unknown as { fbq?: (...a: unknown[]) => void };
    w.fbq?.("track", "Lead", { content_name: "Salon setup request", content_category: "business" });
  } catch {
    // Measuring must never break the form.
  }
}
