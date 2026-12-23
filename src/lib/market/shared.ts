import type { ToolkitLang } from "@/lib/toolkit/paths";
import { COUNTRIES } from "@/lib/countries";

export const MARKET_PATH = "/market";
export const KINDS = ["JOB", "SHOP", "ITEM"] as const;
export type Kind = (typeof KINDS)[number];
export const INTENTS: Record<Kind, readonly string[]> = { JOB: ["HIRING", "SEEKING", "CHAIR"], SHOP: ["SELL", "WANTED"], ITEM: ["SELL", "WANTED"] };
export const TRADES = ["NAIL", "HAIR", "BARBER", "LASH", "BEAUTY", "SPA", "OTHER"] as const;
export type Trade = (typeof TRADES)[number];
export const LIVE_DAYS = 45;
/** Expired, refused and forgotten ads are deleted for good after this. */
export const KEEP_DAYS = 90;
export const MAX_PHOTOS = 4;

export const isKind = (v: unknown): v is Kind => KINDS.includes(v as Kind);
export const isTrade = (v: unknown): v is Trade => TRADES.includes(v as Trade);
/** The countries VaraaAi has salons in come first. */
const FIRST = ["FI", "VN", "DE", "GB", "PL", "CZ", "SE", "EE", "NO", "DK"];
const CODES = COUNTRIES.map((c) => c.code);
export const isCountry = (v: unknown): v is string => CODES.includes(v as string);

export function countryName(code: string, lang: ToolkitLang) {
  try {
    return new Intl.DisplayNames([lang], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}
export function countryOptions(lang: ToolkitLang) {
  const name = (code: string) => ({ code, name: countryName(code, lang) });
  const rest = CODES.filter((c) => !FIRST.includes(c)).map(name);
  return [...FIRST.filter((c) => CODES.includes(c)).map(name), ...rest.sort((a, b) => a.name.localeCompare(b.name, lang))];
}

export interface AdFields {
  kind: Kind; intent: string; trade: Trade; country: string; city: string; title: string; body: string;
  price: string | null; salonName: string | null; contactName: string; phone: string | null; showEmail: boolean;
}
export type FieldError = "kind" | "city" | "title" | "body" | "contactName" | "phone" | "contact";

const line = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

/** Reads the ad out of a form or a JSON body, or says which field is wrong. */
export function readAd(get: (key: string) => unknown): { ad: AdFields } | { error: FieldError } {
  const kind = get("kind"), trade = get("trade"), country = get("country"), intent = get("intent");
  if (!isKind(kind) || !isTrade(trade) || !isCountry(country) || typeof intent !== "string" || !INTENTS[kind].includes(intent)) return { error: "kind" };
  const city = line(get("city"), 80), title = line(get("title"), 120), contactName = line(get("contactName"), 80), phone = line(get("phone"), 40);
  const rawBody = get("body");
  const body = (typeof rawBody === "string" ? rawBody : "").replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, 4000);
  if (city.length < 2) return { error: "city" };
  if (title.length < 8) return { error: "title" };
  if (body.length < 30) return { error: "body" };
  if (contactName.length < 2) return { error: "contactName" };
  const digits = phone.replace(/\D/g, "").length;
  if (phone && (digits < 7 || digits > 15 || !/^[+\d\s()./-]+$/.test(phone))) return { error: "phone" };
  const show = get("showEmail");
  const showEmail = show === true || show === "1" || show === "on";
  if (!phone && !showEmail) return { error: "contact" };
  return { ad: { kind, intent, trade, country, city, title, body, price: line(get("price"), 80) || null, salonName: line(get("salonName"), 120) || null, contactName, phone: phone || null, showEmail } };
}
