// The countries of the Asian grocery guide. Finland came first and keeps its addresses
// (/asian-groceries/<town>); every other country has its own part: /asian-groceries/poland/…
//
// To add a country:
//  1. an entry in SHOP_REGIONS (the country itself, its towns, time zone and holidays come from the restaurant guide),
//  2. its language in `Lang` (types.ts), if it is new; TypeScript then lists every text that is missing
//     (names.ts, strings-<lang>.ts, article-<lang>.ts and the shared forms in components/listings),
//  3. src/content/groceries/<code>.json with ids "<code>-<slug>-<town>". Without that file, or while it is empty, the country has no pages.
// The rest (pages, map, filters, sitemap, llms.txt, forms, admin pages) follows by itself. Big markets with
// a page of their own are in markets.ts.
import { REGIONS, type City, type Region } from "@/lib/restaurants/regions";
import type { Lang, ShopText } from "./types";

export type ShopRegionId = "FI" | "PL" | "DE";

export interface ShopRegion {
  id: ShopRegionId;
  /** The same country in the restaurant guide: names, towns, time zone, holidays, postcode. */
  food: Region;
  /** Address part after /asian-groceries; "" for Finland. */
  path: string;
  /** Start of every store id; "" for Finland. */
  prefix: string;
  /** src/content/groceries/<file>.json */
  file: string;
  /** The country's own language first. A page exists in these; other visitors get English. */
  langs: Lang[];
  /** The day the OpenStreetMap data and the websites were read. */
  day: string;
  /** Towns that the restaurant guide doesn't have. */
  towns?: Record<string, City>;
  /** Where the law closes most shops on Sundays: the Sundays on which they may open, for every year that is known. */
  openSundays?: string[];
  /** What the country's Sunday and holiday rules mean for visitors, where there is no list of open Sundays. */
  sundayRule?: ShopText;
}

export const SHOP_REGIONS: Record<ShopRegionId, ShopRegion> = {
  FI: { id: "FI", food: REGIONS.FI, path: "", prefix: "", file: "stores", langs: ["fi", "en", "vi"], day: "2026-12-24" },
  PL: {
    id: "PL", food: REGIONS.PL, path: "poland", prefix: "pl-", file: "pl", langs: ["pl", "en", "vi", "fi"], day: "2026-12-24",
    openSundays: ["2026-12-06", "2026-12-13", "2026-12-20", "2027-01-31", "2027-03-21", "2027-04-25", "2027-06-27", "2027-08-29", "2027-12-05", "2027-12-12", "2027-12-19"],
  },
  DE: {
    id: "DE", food: REGIONS.DE, path: "germany", prefix: "de-", file: "de", langs: ["de", "en", "vi"], day: "2026-12-24",
    sundayRule: {
      de: "In Deutschland bleiben die meisten Läden an Sonntagen und gesetzlichen Feiertagen geschlossen. Ausnahmen gibt es zum Beispiel an Bahnhöfen. Welche Feiertage gelten, hängt vom Bundesland ab.",
      en: "In Germany most shops stay closed on Sundays and public holidays. There are exceptions, for example at railway stations. Which holidays apply depends on the state.",
      vi: "Ở Đức, phần lớn cửa hàng nghỉ Chủ nhật và ngày lễ. Một số nơi vẫn được mở, ví dụ ở nhà ga. Mỗi bang có ngày lễ riêng.",
    },
  },
};
export const SHOP_REGION_LIST = Object.values(SHOP_REGIONS);
export const shopRegionByPath = (path: string) => SHOP_REGION_LIST.find((r) => r.path && r.path === path) ?? null;
/** The country of a store, from its id. */
export const shopRegionOf = (id: string) => SHOP_REGION_LIST.find((r) => r.prefix && id.startsWith(r.prefix)) ?? SHOP_REGIONS.FI;
/** The page's language: the visitor's when the country's part is written in it, else English. */
export const shopLangIn = (locale: string, r: ShopRegion): Lang => r.langs.find((l) => l === locale) ?? "en";
export const shopBase = (r: ShopRegion) => (r.path ? `/asian-groceries/${r.path}` : "/asian-groceries");
