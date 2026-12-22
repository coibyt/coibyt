// Cookie consent for the advertising and measurement tags (Google tag, Meta Pixel).
//
// The choice lives in localStorage under CONSENT_KEY: "all" or "necessary".
// Visitors in Europe (by device time zone) start with everything denied until
// they choose; visitors elsewhere start granted, as before. The first decision
// is made by the inline script in the locale layout (CONSENT_BOOT_SCRIPT), so
// it runs before any tag does.

export const CONSENT_KEY = "varaaai_consent";
export const CONSENT_OPEN_EVENT = "varaaai:cookie-settings";
/** Fired after a choice on the consent card; detail is the ConsentChoice. */
export const CONSENT_SAVED_EVENT = "varaaai:consent-saved";

export type ConsentChoice = "all" | "necessary";

/** Runs in <head> before the Google tag and the Meta Pixel. Sets Consent Mode v2 defaults. */
export const CONSENT_BOOT_SCRIPT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function(){
  var choice = null, eu = true;
  try { choice = localStorage.getItem('${CONSENT_KEY}'); } catch (e) {}
  try { var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; eu = /^(Europe\\/|Atlantic\\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Arctic\\/)/.test(tz); } catch (e) {}
  var granted = choice === 'all' || (choice !== 'necessary' && !eu);
  var v = granted ? 'granted' : 'denied';
  gtag('consent', 'default', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  window.__varaaaiConsent = { granted: granted, ask: eu && choice !== 'all' && choice !== 'necessary' };
})();`;

type TagWindow = {
  gtag?: (...a: unknown[]) => void;
  fbq?: (...a: unknown[]) => void;
  __varaaaiConsent?: { granted: boolean; ask: boolean };
};

/** True when the visitor still has to be asked (Europe, no stored choice). */
export function consentNeedsAsking(): boolean {
  return Boolean((window as unknown as TagWindow).__varaaaiConsent?.ask);
}

export function storedConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}

/** Saves the choice and tells the Google tag and the Meta Pixel right away. */
export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  const w = window as unknown as TagWindow;
  const v = choice === "all" ? "granted" : "denied";
  if (w.__varaaaiConsent) w.__varaaaiConsent = { granted: choice === "all", ask: false };
  try {
    w.gtag?.("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    w.fbq?.("consent", choice === "all" ? "grant" : "revoke");
  } catch {
    // A blocked tag must never break the page.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_SAVED_EVENT, { detail: choice }));
}
