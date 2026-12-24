// The Asian restaurant guide (/asian-restaurants): its own area, never mixed with the salons.
// Data: src/content/restaurants/places.json, from OpenStreetMap (ODbL) and, where `checked` is
// set, each restaurant's own website. A field that is missing is unknown: never guess it.
export type Lang = "vi" | "en" | "fi";
export type Text3 = Record<Lang, string>;

export interface Place {
  /** "<slug>-<city>"; "food:<id>" in reviews and reports. */
  id: string;
  slug: string;
  /** Slug of the municipality. */
  city: string;
  name: string;
  countries: string[];
  lat: number;
  lng: number;
  osm: string;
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
  hoursFrom?: "site" | "osm";
  /** Dated exceptions from the website: [date, hours or ""]. */
  special?: [string, string][];
  tags?: string[];
  dishes?: { name: string; price?: number; note?: Text3 }[];
  mains?: [number, number];
  lunch?: { served?: boolean; buffet?: boolean; price?: number; hours?: string };
  allDayBuffet?: boolean;
  groups?: { seats?: number; room?: number | boolean };
  catering?: boolean;
  takeaway?: boolean;
  delivery?: boolean;
  alcohol?: boolean;
  kids?: boolean;
  wheelchair?: boolean;
  /** Its website has a Vietnamese version. */
  vietnamese?: boolean;
  since?: number;
  owner?: Text3;
  branches?: { name: string; address?: string }[];
  story?: Text3;
  /** The day the restaurant's own website was read. */
  checked?: string;
  /** Pictures on the restaurant's own website, shown from there. */
  photos?: string[];
}

/** What the list and the map need (/api/restaurants/pins). */
export type Pin = Pick<Place, "id" | "slug" | "city" | "name" | "countries" | "lat" | "lng" | "address" | "hours" | "special" | "tags" | "mains" | "checked"> & { photo?: string; buffet?: boolean; buffetPrice?: number };
export const hasBuffet = (p: Place) => !!(p.lunch?.buffet || p.allDayBuffet);

export const BASE = "/asian-restaurants";
export const BUFFET = `${BASE}/buffet`;
export const placePath = (p: Pick<Place, "city" | "slug">) => `${BASE}/${p.city}/${p.slug}`;
export const reviewId = (id: string) => `food:${id}`;
export const eventId = (id: string) => `food-${id}`;
export const foodLang = (locale: string): Lang => (locale === "vi" || locale === "fi" ? locale : "en");
export const osmUrl = (osm: string) => `https://www.openstreetmap.org/${osm[0] === "n" ? "node" : osm[0] === "w" ? "way" : "relation"}/${osm.slice(1)}`;

export function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
export const distance = (d: number, lang: Lang) => (d < 1 ? `${Math.max(10, Math.round(d * 100) * 10)} m`.replace(/^(\d+) m$/, (_, n) => `${Math.min(Number(n), 990)} m`) : `${d.toLocaleString(lang, { maximumFractionDigits: d < 10 ? 1 : 0 })} km`);
export const euro = (n: number, lang: Lang) => new Intl.NumberFormat(lang === "en" ? "en-GB" : lang, { style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
export const fmtDay = (iso: string, lang: Lang) => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));
