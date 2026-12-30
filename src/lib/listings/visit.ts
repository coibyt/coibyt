// What helps a customer before and after a visit to a directory salon, by listing id.
// Tools: C:/Hiep/varaaai-seo/tools (fi_facts_read.py, nearby_build.py, fi_prices_recheck.py).
import facts from "@/content/salon-facts.json";
import nearby from "@/content/salon-nearby.json";
import history from "@/content/salon-price-history.json";
import type { Listing, Market } from "./index";
import { countryOf } from "./index";
import type { Hours } from "./open-now";

/** From the salon's own website (`src`), read on `on`. A missing field means the website doesn't say. */
export interface SalonFacts {
  hours?: Hours;
  /** "free": the website says parking is free; "near": it says where to park, or that there is space. */
  parking?: "free" | "near";
  pay?: string[];
  noCash?: boolean;
  walkIn?: boolean;
  gift?: boolean;
  stepFree?: boolean;
  langs?: string[];
  src: string;
  on: string;
}
export type StopKind = "metro" | "train" | "tram" | "bus" | "park";
/** Kind, name, metres in a straight line, and the English name in Thailand and Japan. */
export type NearbyPlace = [StopKind, string, number, string?];
export interface PriceChange {
  service: string;
  label: string;
  was: number;
  now: number;
  /** When the new price was read. */
  on: string;
}

const SIX_MONTHS = 183 * 86_400_000;

export function salonFacts(id: string): SalonFacts | null {
  const f = (facts as unknown as Record<string, SalonFacts>)[id];
  // Old opening hours send people to a closed door.
  return f && Date.now() - Date.parse(f.on) < SIX_MONTHS ? f : null;
}
export const nearbyPlaces = (id: string) => (nearby as unknown as Record<string, NearbyPlace[]>)[id] ?? [];
export const priceChanges = (id: string) => (history as Record<string, PriceChange[]>)[id] ?? [];

/** Streets are longer than the straight line: about 1.3 times, at 80 m a minute. */
export const walkMinutes = (metres: number) => Math.max(1, Math.round((metres * 1.3) / 80));

/** Number to write an SMS to: mobiles only, with the country code. */
export function smsNumber(m: Market, l: Listing, chat: { app: string; href: string } | null): string | null {
  if (chat?.app === "whatsapp") return `+${chat.href.replace(/\D/g, "")}`;
  if (countryOf(m) !== "VN" || !l.phone) return null;
  const d = l.phone.replace(/\D/g, "").replace(/^84/, "0");
  return /^0[35789]\d{8}$/.test(d) ? `+84${d.slice(1)}` : null;
}
