// The guide to Asian grocery stores (/asian-groceries), country by country (regions.ts): its own area, next to the
// restaurants (/asian-restaurants) and never mixed with them or the salons.
// Data: src/content/groceries (Finland: stores.json, others: <code>.json), from OpenStreetMap (ODbL), the company register and,
// where `checked` is set, each store's own website or page. A missing field is unknown: never guess it.
import { shopBase, shopRegionOf } from "./regions";

/** Every language of the grocery guide; which country uses which is in regions.ts. */
export type Lang = "vi" | "en" | "fi" | "pl" | "de" | "cs";
/** Written about one store: only in the languages of its country. */
export type ShopText = Partial<Record<Lang, string>>;

export interface Store {
  /** "<slug>-<city>", outside Finland "<country code>-<slug>-<city>"; "shop:<id>" in reviews and reports, "shoptip:<id>" for visitors' tips. */
  id: string;
  slug: string;
  /** Slug of the municipality (lib/restaurants/regions.ts and towns.ts). */
  city: string;
  name: string;
  branch?: string;
  /** The suburb it stands in, and its slug where the city is made of many (Australia). */
  suburb?: string;
  district?: string;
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
  /** "centre": the page of the shopping centre or market it stands in. */
  hoursFrom?: "site" | "osm" | "social" | "centre";
  /** Dated exceptions from the store's own page: [date, hours or ""]. */
  special?: [string, string][];
  /** The Sunday hours are only for the Sundays when shops may open (regions.ts: openSundays). */
  tradingSundays?: boolean;
  /** The store itself says that it is open every Sunday. */
  everySunday?: boolean;
  /** Slug of the market it stands in (markets.ts). */
  market?: string;
  delivery?: boolean;
  onlineShop?: string;
  deliveryNote?: ShopText;
  /** The day fresh goods arrive, as the store says. */
  freshDay?: ShopText;
  vietnameseStaff?: boolean;
  /** The store's website is also in Vietnamese. */
  vietnameseSite?: boolean;
  since?: number;
  owner?: ShopText;
  story?: ShopText;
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
export type StorePin = Pick<Store, "id" | "slug" | "city" | "suburb" | "district" | "name" | "branch" | "countries" | "goods" | "lat" | "lng" | "address" | "hours" | "special" | "tradingSundays" | "checked"> & {
  photo?: string;
  delivery?: boolean;
  /** The town's name, where the browser doesn't know it (restaurants/towns.ts). */
  town?: string;
  /** A small town's data file in the restaurant guide, for the holidays of its state. */
  area?: string;
};

export const SHOP_BASE = "/asian-groceries";
/** Finland: the day the OpenStreetMap data and the websites were read. */
export const SHOP_DAY = "2026-12-24";
export const storePath = (p: Pick<Store, "id" | "city" | "slug">) => `${shopBase(shopRegionOf(p.id))}/${p.city}/${p.slug}`;
export const storeName = (p: Pick<Store, "name" | "branch">) => (p.branch ? `${p.name} ${p.branch}` : p.name);
export const shopReviewId = (id: string) => `shop:${id}`;
export const shopTipId = (id: string) => `shoptip:${id}`;
export const shopEventId = (id: string) => `shop-${id}`;
