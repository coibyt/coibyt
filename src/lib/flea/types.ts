// The guide to flea markets, second-hand shops and outlets in Finland (/second-hand): its own
// area, next to the restaurants and the grocery stores and never mixed with them or the salons.
// Data: src/content/flea/places.json, from OpenStreetMap (ODbL) and, where `checked` is set, the
// shop's own website or page. A missing field is unknown: never guess it.
import type { Lang, Text3 } from "@/lib/restaurants/types";

export interface Flea {
  /** "<slug>-<city>"; "flea:<id>" in reviews and reports. */
  id: string;
  slug: string;
  /** Slug of the municipality (lib/restaurants/names.ts). */
  city: string;
  name: string;
  branch?: string;
  /** Key of KINDS. */
  kind: string;
  /** What it sells according to a source (keys of THINGS). */
  goods?: string[];
  /** Missing when only the address is known: no dot on the map, no distance. */
  lat?: number;
  lng?: number;
  osm?: string;
  address?: string;
  phone?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  onlineShop?: string;
  /** Monday to Sunday, "10:00-19:00"; "" = closed. */
  hours?: string[];
  hoursFrom?: "site" | "osm";
  /** Dated exceptions from the shop's own page: [date, hours or ""]. */
  special?: [string, string][];
  /** For markets that are open only part of the year. */
  season?: Text3;
  /** Student discount and its terms, as the shop says. */
  student?: Text3;
  /** Prices the shop publishes: table rent, euro days. */
  price?: Text3;
  /** A campaign with dates; hidden after `until` (the pages are drawn again every hour). */
  offer?: Text3 & { until: string };
  since?: number;
  story?: Text3;
  sources?: string[];
  /** The day the shop's own website or page was read. */
  checked?: string;
  /** Pictures on the shop's own website, shown from there. */
  photos?: string[];
  /** The website doesn't say which branch of the chain the pictures show. */
  chainPhotos?: boolean;
}

/** What the list and the map need (/api/flea/pins). */
export type FleaPin = Pick<Flea, "id" | "slug" | "city" | "name" | "branch" | "kind" | "goods" | "lat" | "lng" | "address" | "hours" | "special" | "checked"> & { photo?: string; student?: boolean; season?: boolean };

export const FLEA_BASE = "/second-hand";
/** The day the OpenStreetMap data and the websites were read. */
export const FLEA_DAY = "2026-12-24";
export const fleaPath = (p: Pick<Flea, "city" | "slug">) => `${FLEA_BASE}/${p.city}/${p.slug}`;
export const fleaName = (p: Pick<Flea, "name" | "branch">) => (p.branch ? `${p.name} ${p.branch}` : p.name);
export const fleaReviewId = (id: string) => `flea:${id}`;
export const fleaEventId = (id: string) => `flea-${id}`;
export type { Lang, Text3 };

/** Has a position on the map. */
export const onMap = <T extends { lat?: number; lng?: number }>(p: T): p is T & { lat: number; lng: number } => p.lat !== undefined && p.lng !== undefined;
