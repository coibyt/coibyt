// The Asian restaurant guide (/asian-restaurants): its own area, never mixed with the salons.
// Data: src/content/restaurants (Finland: places.json; other countries: <code>/<city>.json), from OpenStreetMap (ODbL) and, where `checked` is
// set, each restaurant's own website. A field that is missing is unknown: never guess it.
import { regionByPath, regionOf, type Region } from "./regions";

/** The languages of Finland's part (and of /asian-groceries). */
export type Lang = "vi" | "en" | "fi";
export type Text3 = Record<Lang, string>;
/** Every language of the restaurant guide; which country uses which is in regions.ts. */
export type FoodLang = Lang | "pl" | "fr" | "de" | "cs";
export type FoodText = Record<FoodLang, string>;
/** Written about one restaurant: only in the languages of its country. */
export type PlaceText = Partial<FoodText>;

export interface Place {
  /** "<slug>-<city>", outside Finland "<country code>-<slug>-<city>"; "food:<id>" in reviews and reports. */
  id: string;
  slug: string;
  /** Slug of the municipality. */
  city: string;
  /** Part of a big city that has pages by part (regions.ts), "13e-arrondissement". */
  district?: string;
  name: string;
  countries: string[];
  lat: number;
  lng: number;
  /** Its object on OpenStreetMap; without one the place comes from Overture Maps. */
  osm?: string;
  address?: string;
  phone?: string;
  website?: string;
  menu?: string;
  booking?: string;
  facebook?: string;
  /** Facebook lets this page be shown in its official embed (tested). */
  fbEmbed?: boolean;
  instagram?: string;
  /** Monday to Sunday, "11:00-14:00,16:00-22:00"; "" = closed. */
  hours?: string[];
  /** "social": from its Facebook page, read on `socialDay`. */
  hoursFrom?: "site" | "osm" | "social";
  socialDay?: string;
  /** Dated exceptions from the website: [date, hours or ""]. */
  special?: [string, string][];
  tags?: string[];
  dishes?: { name: string; price?: number; note?: PlaceText }[];
  mains?: [number, number];
  lunch?: { served?: boolean; buffet?: boolean; price?: number; hours?: string };
  allDayBuffet?: boolean;
  /** OpenStreetMap says there is a buffet; when and for how much is not known. */
  buffet?: boolean;
  /** Price of that buffet per person. */
  buffetPrice?: number;
  /** Sold by weight: the price of 100 g. */
  per100g?: number;
  groups?: { seats?: number; room?: number | boolean };
  catering?: boolean;
  takeaway?: boolean;
  delivery?: boolean;
  alcohol?: boolean;
  kids?: boolean;
  wheelchair?: boolean;
  /** Halal food: from its website or its name, or only from OpenStreetMap. */
  halal?: "site" | "osm";
  /** Its website has a Vietnamese version. */
  vietnamese?: boolean;
  since?: number;
  owner?: PlaceText;
  branches?: { name: string; address?: string }[];
  story?: PlaceText;
  /** The day the restaurant's own website was read. */
  checked?: string;
  /** Pictures on the restaurant's own website, shown from there. */
  photos?: string[];
}

/** What the list and the map need (/api/restaurants/pins). `town` and `area`: the name
 * of a small town and the data file it is in (towns.ts), which also tells its holidays. */
export type Pin = Pick<Place, "id" | "slug" | "city" | "district" | "name" | "countries" | "lat" | "lng" | "address" | "hours" | "special" | "tags" | "mains" | "checked" | "halal"> & { photo?: string; town?: string; area?: string; buffet?: boolean; buffetPrice?: number; lunch?: boolean; lunchPrice?: number };
/** A point on the map. `href`, `sub` and `label` are for places that are not restaurants (/asian-groceries), `size` for a whole town. */
export type Dot = Pick<Pin, "id" | "slug" | "city" | "name" | "countries" | "lat" | "lng" | "address" | "town"> & { href?: string; sub?: string; label?: string; size?: number };
/** Sushi on a belt: listed with the buffets, but only called all you can eat when the website says so. */
export const runningSushi = (p: { tags?: string[] }) => !!p.tags?.includes("running-sushi");
export const servesBuffet = (p: Place) => !!(p.lunch?.buffet || p.allDayBuffet || p.buffet);
export const hasBuffet = (p: Place) => servesBuffet(p) || runningSushi(p);
export const hasLunch = (p: Place) => !!p.lunch;

export const BASE = "/asian-restaurants";
export const BUFFET = `${BASE}/buffet`;
/** The front page of one country's part. */
export const regionBase = (r: Region) => r.base ?? (r.path ? `${BASE}/${r.path}` : BASE);
export const placePath = (p: Pick<Place, "id" | "city" | "slug">) => `${regionBase(regionOf(p.id))}/${p.city}/${p.slug}`;
/** Address parts after /asian-restaurants → the country, and the parts inside it. */
export function splitPath(parts: string[]): { region: Region; rest: string[] } {
  const r = regionByPath(parts[0] ?? "");
  return r && !r.base ? { region: r, rest: parts.slice(1) } : { region: regionOf(""), rest: parts };
}
export const reviewId = (id: string) => `food:${id}`;
export const eventId = (id: string) => `food-${id}`;
export const foodLang = (locale: string): Lang => (locale === "vi" || locale === "fi" ? locale : "en");
export const osmUrl = (osm: string) => `https://www.openstreetmap.org/${osm[0] === "n" ? "node" : osm[0] === "w" ? "way" : "relation"}/${osm.slice(1)}`;

/** The parts of an Australian address, "<shop, street>, <suburb> <STATE> <postcode>": the street, the suburb and the state. */
export const auAddress = (a?: string) => a?.match(/^(.+), (.+?) (NSW|VIC|QLD|WA|SA|TAS|ACT|NT)( \d{4})?$/) ?? null;

/** Countries with places from Overture Maps besides OpenStreetMap. */
export const usesOverture = (r: Region) => r.id === "AU" || r.id === "VN";
export const OVERTURE = "https://docs.overturemaps.org/attribution/";

export function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
export const distance = (d: number, lang: FoodLang) => (d < 1 ? `${Math.max(10, Math.round(d * 100) * 10)} m`.replace(/^(\d+) m$/, (_, n) => `${Math.min(Number(n), 990)} m`) : `${d.toLocaleString(lang, { maximumFractionDigits: d < 10 ? 1 : 0 })} km`);
/** A price in the country's own currency. */
export const money = (n: number, lang: FoodLang, region: Region) =>
  new Intl.NumberFormat(lang === "en" ? (region.id === "AU" ? "en-AU" : "en-GB") : lang, { style: "currency", currency: region.currency, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
/** "32–58 zł"; Finland keeps the sign on both ends, as its pages always had it. */
export const moneyRange = ([a, b]: [number, number], lang: FoodLang, region: Region) => {
  if (a === b) return money(a, lang, region);
  const [low, high] = [a, b].map((n) => money(n, lang, region));
  if (region.id === "FI") return `${low}–${high}`;
  // "PLN 32–58" where the currency comes first, else "32–58 zł".
  return /^\d/.test(high) ? `${low.replace(/\D+$/, "")}–${high}` : `${low}–${high.replace(/^\D+/, "")}`;
};
export const fmtDay = (iso: string, lang: FoodLang) => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));
