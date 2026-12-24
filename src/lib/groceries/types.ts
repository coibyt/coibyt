// The guide to Asian grocery stores in Finland (/asian-groceries): its own area, next to the
// restaurants (/asian-restaurants) and never mixed with them or the salons.
// Data: src/content/groceries/stores.json, from OpenStreetMap (ODbL), the company register and,
// where `checked` is set, each store's own website or page. A missing field is unknown: never guess it.
import type { Lang, Text3 } from "@/lib/restaurants/types";

export interface Store {
  /** "<slug>-<city>"; "shop:<id>" in reviews and reports, "shoptip:<id>" for visitors' tips. */
  id: string;
  slug: string;
  /** Slug of the municipality (lib/restaurants/names.ts). */
  city: string;
  name: string;
  branch?: string;
  countries: string[];
  /** What the store sells according to a source (keys of GOODS). */
  goods?: string[];
  lat: number;
  lng: number;
  osm?: string;
  address?: string;
  phone?: string;
  website?: string;
  facebook?: string;
  /** Facebook lets this page be shown in its official embed (tested). */
  fbEmbed?: boolean;
  instagram?: string;
  /** Monday to Sunday, "10:00-19:00"; "" = closed. */
  hours?: string[];
  hoursFrom?: "site" | "osm";
  /** Dated exceptions from the store's own page: [date, hours or ""]. */
  special?: [string, string][];
  delivery?: boolean;
  onlineShop?: string;
  deliveryNote?: Text3;
  /** The day fresh goods arrive, as the store says. */
  freshDay?: Text3;
  vietnameseStaff?: boolean;
  /** The store's website is also in Vietnamese. */
  vietnameseSite?: boolean;
  since?: number;
  owner?: Text3;
  story?: Text3;
  /** Where the facts come from. */
  sources?: string[];
  /** The day the store's own website or page was read. */
  checked?: string;
  /** Pictures on the store's own website, shown from there. */
  photos?: string[];
  /** The website doesn't say which branch of the chain the pictures show. */
  chainPhotos?: boolean;
  /** The street number is not on the map: the pin stands on the right street, near the store. */
  approx?: boolean;
}

/** What the list and the map need. */
export type StorePin = Pick<Store, "id" | "slug" | "city" | "name" | "branch" | "countries" | "goods" | "lat" | "lng" | "address" | "hours" | "special" | "checked"> & { photo?: string; delivery?: boolean };

export const SHOP_BASE = "/asian-groceries";
/** The day the OpenStreetMap data and the websites were read. */
export const SHOP_DAY = "2026-12-24";
export const storePath = (p: Pick<Store, "city" | "slug">) => `${SHOP_BASE}/${p.city}/${p.slug}`;
export const storeName = (p: Pick<Store, "name" | "branch">) => (p.branch ? `${p.name} ${p.branch}` : p.name);
export const shopReviewId = (id: string) => `shop:${id}`;
export const shopTipId = (id: string) => `shoptip:${id}`;
export const shopEventId = (id: string) => `shop-${id}`;
export type { Lang, Text3 };
