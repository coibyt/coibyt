import type { StorePin } from "./types";

/** What the filters offer, with the number of stores, most first. */
export interface Facets { total: number; goods: [string, number][]; countries: [string, number][]; cities: [string, string, number][]; suburbs: [string, string, number][] }

const tally = (keys: string[]) => {
  const m = new Map<string, number>();
  keys.forEach((k) => m.set(k, (m.get(k) ?? 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1]);
};
export function facetsOf(stores: StorePin[], cityName: (city: string) => string): Facets {
  const towns = new Map(stores.map((p) => [p.city, p.town ?? cityName(p.city)]));
  const suburbs = new Map(stores.flatMap((p) => (p.district && p.suburb ? [[p.district, p.suburb]] : [])));
  return {
    total: stores.length,
    goods: tally(stores.flatMap((p) => p.goods ?? [])),
    countries: tally(stores.flatMap((p) => p.countries)),
    cities: tally(stores.map((p) => p.city)).map(([c, n]) => [c, towns.get(c)!, n]),
    suburbs: tally(stores.flatMap((p) => p.district ?? [])).map(([s, n]): [string, string, number] => [s, suburbs.get(s)!, n]).sort((a, b) => a[1].localeCompare(b[1])),
  };
}
