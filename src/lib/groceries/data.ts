import { readFile } from "fs/promises";
import path from "path";
import { cache } from "react";
// Fills in the names of the small towns.
import "@/lib/restaurants/towns";
import { km } from "@/lib/restaurants/types";
import { SHOP_REGIONS, SHOP_REGION_LIST, shopRegionOf, type ShopRegion } from "./regions";
import type { Store, StorePin } from "./types";

/** Read from disk (next.config.mjs ships the folder with every route); a country without a file has no stores yet. */
const file = cache(async (name: string): Promise<Store[]> => {
  try {
    return JSON.parse(await readFile(path.join(process.cwd(), "src", "content", "groceries", `${name}.json`), "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
});
/** One country's stores; without a country, Finland's. */
export const loadStores = (region: ShopRegion = SHOP_REGIONS.FI) => file(region.file);
/** Every country's stores (the admin pages). */
export const loadAllStores = async () => (await Promise.all(SHOP_REGION_LIST.map(loadStores))).flat();
export const findStore = async (id: string) => (await loadStores(shopRegionOf(id))).find((p) => p.id === id) ?? null;
/** The countries that have stores, with how many. */
export async function liveShopRegions(): Promise<{ region: ShopRegion; n: number }[]> {
  const all = await Promise.all(SHOP_REGION_LIST.map(async (region) => ({ region, n: (await loadStores(region)).length })));
  return all.filter((x) => x.n > 0);
}
/** Is this a review, report or event id of a store that exists? */
export async function isShopId(id: string, prefix = "shop:") {
  return id.startsWith(prefix) && !!(await findStore(id.slice(prefix.length)));
}

/** Best known first: a read website, a picture, known goods. */
export const storeWeight = (p: Store) => (p.checked ? 4 : 0) + (p.photos ? 4 : 0) + (p.goods?.length ? 3 : 0) + (p.hours ? 2 : 0) + (p.story ? 1 : 0) + (p.phone ? 1 : 0);
export const rankedStores = (all: Store[]) => [...all].sort((a, b) => storeWeight(b) - storeWeight(a) || a.name.localeCompare(b.name));

/** Pages that say little more than a name and an address stay out of search engines. */
export const storeIndexable = (p: Store) => !!p.story || (!!p.hours && !!(p.phone || p.website || p.goods?.length));
/** A town gets its own page from this many stores. */
export const MIN_CITY = 3;
export const cityStores = (all: Store[], city: string) => {
  const list = all.filter((p) => p.city === city);
  return list.length >= MIN_CITY ? list : null;
};

/** The suburbs with enough stores for a page of their own (/<city>/<suburb>), biggest first: [slug, name, stores]. */
export function suburbPages(all: Store[], city: string): [string, string, number][] {
  const m = new Map<string, [string, string, number]>();
  for (const p of all) {
    if (p.city !== city || !p.district || !p.suburb) continue;
    const s = m.get(p.district) ?? m.set(p.district, [p.district, p.suburb, 0]).get(p.district)!;
    s[2]++;
  }
  return [...m.values()].filter((s) => s[2] >= MIN_CITY).sort((a, b) => b[2] - a[2] || a[1].localeCompare(b[1]));
}

export const toStorePin = (p: Store): StorePin => {
  const r = shopRegionOf(p.id);
  const small = r.towns?.[p.city] ?? (r.food.cities[p.city]?.file ? r.food.cities[p.city] : null);
  return {
    id: p.id, slug: p.slug, city: p.city, suburb: p.suburb, district: p.district, name: p.name, branch: p.branch, countries: p.countries, goods: p.goods, lat: p.lat, lng: p.lng,
    address: p.address, hours: p.hours, special: p.special, tradingSundays: p.tradingSundays, checked: p.checked, photo: p.photos?.[0], delivery: p.delivery || !!p.onlineShop || undefined,
    ...(small ? { town: small.name, area: small.file } : {}),
  };
};

/** The closest places of any kind (stores or restaurants) around a point. */
export function around<T extends { lat: number; lng: number }>(items: T[], at: { lat: number; lng: number }, max: number, n: number) {
  return items
    .map((place) => ({ place, km: km(at, place) }))
    .filter((x) => x.km <= max)
    .sort((a, b) => a.km - b.km)
    .slice(0, n);
}
