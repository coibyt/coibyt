import { cache } from "react";
import { hasBuffet, km, type Pin, type Place } from "./types";

/** Loaded on demand from one shared file, so that no route's bundle carries its own copy
 * and TypeScript doesn't work out a type for it (see lib/listings/load.ts). */
async function file(name: string): Promise<Place[]> {
  return (await import(`../../content/restaurants/${name}.json`)).default;
}
export const loadPlaces = cache(() => file("places"));

export async function findPlace(id: string) {
  return (await loadPlaces()).find((p) => p.id === id) ?? null;
}
/** Is this a review, report or event id of a restaurant that exists? */
export async function isFoodId(id: string, prefix = "food:") {
  return id.startsWith(prefix) && !!(await findPlace(id.slice(prefix.length)));
}

/** Best known first: a read website, a picture, a story. */
export const weight = (p: Place) => (p.checked ? 4 : 0) + (p.photos ? 4 : 0) + (p.dishes ? 2 : 0) + (p.hours ? 2 : 0) + (p.story ? 1 : 0) + (p.phone ? 1 : 0);
const mix = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const byWeight = (a: Place, b: Place) => weight(b) - weight(a) || mix(a.id) - mix(b.id);
/** Best known first, but a chain's second branch (same picture or website) comes later. */
export function ranked(places: Place[]) {
  const seen = new Set<string>();
  const first: Place[] = [], later: Place[] = [];
  for (const p of [...places].sort(byWeight)) {
    const key = p.photos?.[0] ?? p.website ?? p.id;
    (p.photos && !seen.has(key) ? first : later).push(p);
    seen.add(key);
  }
  return [...first, ...later];
}

/** Pages with only a name and a point on the map stay out of search engines. */
export const indexable = (p: Place) => !!(p.checked || p.hours || p.phone);
/** A country-in-a-city page needs this many restaurants to be listed for search engines. */
export const MIN_LIST = 3;

export const toPin = (p: Place): Pin => ({
  id: p.id, slug: p.slug, city: p.city, name: p.name, countries: p.countries, lat: p.lat, lng: p.lng,
  address: p.address, hours: p.hours, special: p.special, tags: p.tags, mains: p.mains, checked: p.checked,
  photo: p.photos?.[0], buffet: hasBuffet(p) || undefined, buffetPrice: p.lunch?.buffet ? p.lunch.price : undefined,
});

export function count<T extends string>(items: T[]) {
  const m = new Map<T, number>();
  for (const i of items) m.set(i, (m.get(i) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function nearest(places: Place[], p: Place, max = 5, n = 4) {
  return places
    .filter((x) => x.id !== p.id && x.name !== p.name)
    .map((x) => ({ place: x, km: km(p, x) }))
    .filter((x) => x.km <= max)
    .sort((a, b) => a.km - b.km)
    .slice(0, n);
}
