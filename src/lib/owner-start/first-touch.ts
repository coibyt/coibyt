/** Where a visitor came from, kept in the browser tab (sessionStorage) from the
 * first page they open until they register a salon; only then is it sent, with
 * the sign-up. Host names and paths only, never full addresses. */
const KEY = "varaaai_first_touch";

export interface FirstTouch {
  source?: string;
  medium?: string;
  campaign?: string;
  referrer?: string;
  landing?: string;
}

const clean = (v: string | null, max: number) => v?.trim().slice(0, max) || undefined;

export function rememberFirstTouch() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    let referrer: string | undefined;
    try {
      const host = new URL(document.referrer).hostname;
      if (host && host !== window.location.hostname) referrer = host.replace(/^www\./, "").slice(0, 120);
    } catch {
      // No referrer: typed in, a bookmark, or an app that hides it.
    }
    const touch: FirstTouch = {
      source: clean(q.get("utm_source"), 60) ?? (q.has("gclid") ? "google-ads" : q.has("fbclid") ? "facebook" : undefined),
      medium: clean(q.get("utm_medium"), 60),
      campaign: clean(q.get("utm_campaign") ?? q.get("utm_content"), 120),
      referrer,
      landing: window.location.pathname.slice(0, 190),
    };
    sessionStorage.setItem(KEY, JSON.stringify(touch));
  } catch {
    // Storage turned off: the sign-up just has no source.
  }
}

export function firstTouch(): FirstTouch | undefined {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
}
