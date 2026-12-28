import { COUNTRIES } from "@/lib/countries";
import { currentZoneName } from "@/lib/same-timezone";

/** The countries VaraaAi's salon map covers, and the city it opens on in each. */
export type MapCountry = "FI" | "VN" | "DE" | "PL" | "CZ" | "GB" | "AU" | "TH" | "JP";
export const MAP_START: Record<MapCountry, string> = { FI: "fi", VN: "vn", DE: "berlin", PL: "warszawa", CZ: "praha", GB: "london", AU: "au-sydney", TH: "bangkok", JP: "tokyo" };

// Neighbours of Finland: the Finnish map is nearer to them than the German one.
// Poland is nearer to these than Germany.
const NEAR_PL = new Set(["UA", "BY"]);
// The Czech Republic is the nearest to Slovakia.
const NEAR_CZ = new Set(["SK"]);
// Ireland and the Crown dependencies are nearest to the UK.
const NEAR_GB = new Set(["IE", "IM", "JE", "GG"]);
// Thailand is nearer to these than Vietnam.
const NEAR_TH = new Set(["MM", "MY", "SG"]);
const NORDIC = new Set(["SE", "NO", "DK", "IS", "EE", "LV", "LT", "AX"]);

/** Which country's map to open for a visitor (owner, 2026-12-07): their own
 * country when the map has salons there, else the nearest one (Nordic and
 * Baltic → Finland, Ukraine and Belarus → Poland, Slovakia → the Czech Republic, Ireland → the UK, Myanmar, Malaysia and Singapore → Thailand, New Zealand and the Pacific → Australia, the rest of Europe → Germany, Asia → Vietnam). Far away
 * or unknown, the page language decides; null when even that says nothing. */
export function mapCountryFor(country: string | null | undefined, locale?: string): MapCountry | null {
  const c = country?.toUpperCase();
  if (c === "FI" || c === "VN" || c === "DE" || c === "PL" || c === "CZ" || c === "GB" || c === "AU" || c === "TH" || c === "JP") return c;
  if (c && NORDIC.has(c)) return "FI";
  if (c && NEAR_PL.has(c)) return "PL";
  if (c && NEAR_CZ.has(c)) return "CZ";
  if (c && NEAR_GB.has(c)) return "GB";
  if (c && NEAR_TH.has(c)) return "TH";
  const tz = c ? COUNTRIES.find((x) => x.code === c)?.timezone : undefined;
  if (tz?.startsWith("Europe/")) return "DE";
  if (tz?.startsWith("Asia/")) return "VN";
  if (tz?.startsWith("Pacific/")) return "AU";
  return locale === "vi" ? "VN" : locale === "fi" ? "FI" : locale === "de" ? "DE" : locale === "pl" ? "PL" : locale === "cs" ? "CZ" : locale === "th" ? "TH" : locale === "ja" ? "JP" : null;
}

/** In the browser: the visitor's country from its time zone, for when the
 * server could not tell (no CDN header, IP lookup failed). */
export function countryFromTimezone(): string | null {
  try {
    const tz = currentZoneName(Intl.DateTimeFormat().resolvedOptions().timeZone);
    const known = COUNTRIES.find((x) => x.timezone === tz)?.code;
    if (known) return known;
    // Perth, Brisbane, Adelaide… have their own zones; the list above knows only Sydney's.
    return tz.startsWith("Europe/") ? "DE" : tz.startsWith("Asia/") ? "VN" : tz.startsWith("Australia/") ? "AU" : null;
  } catch {
    return null;
  }
}
