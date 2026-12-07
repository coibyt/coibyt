// A salon's own domain (mojabeauty.fi) pointing at its VaraaAi website.
// src/middleware.ts asks /api/site-domain which salon a host belongs to and
// shows /site/<slug> there.

/** "https://www.Moja-Beauty.fi/" → "moja-beauty.fi"; null when not a domain. */
export function normalizeHostname(raw: string): string | null {
  let h = raw.trim().toLowerCase();
  h = h.replace(/^[a-z]+:\/\//, "").split("/")[0].split("?")[0].split(":")[0].replace(/^www\./, "").replace(/\.$/, "");
  if (h.length > 253 || !/^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(h)) return null;
  if (/(^|\.)varaaai\.com$/.test(h) || /hostingersite\.com$|hstgr\./.test(h)) return null;
  return h;
}

/** The address salons point their domain at (Hostinger's IP for varaaai.com). */
export const DOMAIN_TARGET_HOST = "varaaai.com";
