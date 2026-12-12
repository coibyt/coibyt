import { COUNTRIES } from "@/lib/countries";

/** The countries VaraaAi's salon map covers, and the city it opens on in each. */
export type MapCountry = "FI" | "VN" | "DE" | "PL";
export const MAP_START: Record<MapCountry, string> = { FI: "fi", VN: "vn", DE: "berlin", PL: "warszawa" };

// Neighbours of Finland: the Finnish map is nearer to them than the German one.
// Poland is nearer to these than Germany.
const NEAR_PL = new Set(["UA", "BY", "SK"]);
const NORDIC = new Set(["SE", "NO", "DK", "IS", "EE", "LV", "LT", "AX"]);

/** Which country's map to open for a visitor (owner, 2026-12-07): their own
 * country when the map has salons there, else the nearest one (Nordic and
 * Baltic → Finland, Ukraine, Belarus and Slovakia → Poland, the rest of Europe → Germany, Asia → Vietnam). Far away
 * or unknown, the page language decides; null when even that says nothing. */
export function mapCountryFor(country: string | null | undefined, locale?: string): MapCountry | null {
  const c = country?.toUpperCase();
  if (c === "FI" || c === "VN" || c === "DE" || c === "PL") return c;
  if (c && NORDIC.has(c)) return "FI";
  if (c && NEAR_PL.has(c)) return "PL";
  const tz = c ? COUNTRIES.find((x) => x.code === c)?.timezone : undefined;
  if (tz?.startsWith("Europe/")) return "DE";
  if (tz?.startsWith("Asia/")) return "VN";
  return locale === "vi" ? "VN" : locale === "fi" ? "FI" : locale === "de" ? "DE" : locale === "pl" ? "PL" : null;
}

/** In the browser: the visitor's country from its time zone, for when the
 * server could not tell (no CDN header, IP lookup failed). */
export function countryFromTimezone(): string | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return COUNTRIES.find((x) => x.timezone === tz)?.code ?? (tz.startsWith("Europe/") ? "DE" : tz.startsWith("Asia/") ? "VN" : null);
  } catch {
    return null;
  }
}
