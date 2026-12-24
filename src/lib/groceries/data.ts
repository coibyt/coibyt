import { cache } from "react";
import { km } from "@/lib/restaurants/types";
import type { Store, StorePin } from "./types";

export const loadStores = cache(async (): Promise<Store[]> => (await import("../../content/groceries/stores.json")).default as unknown as Store[]);
export const findStore = async (id: string) => (await loadStores()).find((p) => p.id === id) ?? null;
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

export const toStorePin = (p: Store): StorePin => ({
  id: p.id, slug: p.slug, city: p.city, name: p.name, branch: p.branch, countries: p.countries, goods: p.goods, lat: p.lat, lng: p.lng,
  address: p.address, hours: p.hours, special: p.special, checked: p.checked, photo: p.photos?.[0], delivery: p.delivery || !!p.onlineShop || undefined,
});

/** The closest places of any kind (stores or restaurants) around a point. */
export function around<T extends { lat: number; lng: number }>(items: T[], at: { lat: number; lng: number }, max: number, n: number) {
  return items
    .map((place) => ({ place, km: km(at, place) }))
    .filter((x) => x.km <= max)
    .sort((a, b) => a.km - b.km)
    .slice(0, n);
}
