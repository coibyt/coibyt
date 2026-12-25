import { readFile } from "fs/promises";
import path from "path";
import { cache } from "react";
import { REGIONS, REGION_LIST, regionOf, type Region, type RegionId } from "./regions";
import "./towns";
import type { Scope } from "./titles";
import { hasBuffet, hasLunch, km, type Pin, type Place } from "./types";

/** Read from disk when a page needs it (next.config.mjs ships the folder with every route). As imports, every
 * country's restaurants would stay in the memory of each server process, and the build would bundle each file. */
const file = async (name: string): Promise<Place[]> => JSON.parse(await readFile(path.join(process.cwd(), "src", "content", "restaurants", `${name}.json`), "utf8"));
const fileOnce = cache(file);

const fileOf = (region: Region, city: string) => `${region.id.toLowerCase()}/${region.cities[city].file ?? city}`;
const filesOf = (region: Region) => (region.cityFiles ? [...new Set(Object.keys(region.cities).map((c) => fileOf(region, c)))] : ["places"]);

/** One city's restaurants, or a whole country's (without a country: Finland's). A whole big country is a lot
 * at once: use `sumsOf` for numbers and `placesIn` for a list. */
export async function loadPlaces(region: Region = REGIONS.FI, city?: string): Promise<Place[]> {
  if (!region.cityFiles) return fileOnce("places");
  if (!city) return (await Promise.all(filesOf(region).map(file))).flat();
  if (!Object.hasOwn(region.cities, city)) return [];
  const all = await fileOnce(fileOf(region, city));
  return region.cities[city].file ? all.filter((p) => p.city === city) : all;
}
/** The restaurants that fit, read one file at a time. */
export async function pickPlaces(region: Region, fits: (p: Place) => boolean): Promise<Place[]> {
  const out: Place[] = [];
  for (const f of filesOf(region)) out.push(...(await file(f)).filter(fits));
  return out;
}
/** The restaurants around a point: about 55 km each way. Reads only the files of the cities there. */
export async function placesNear(region: Region, lat: number, lng: number): Promise<Place[]> {
  if (region.soon) return [];
  if (!region.cityFiles) return loadPlaces(region);
  const inside = (p: { lat: number; lng: number }, more = 0) => Math.abs(p.lat - lat) <= 0.5 + more && Math.abs(p.lng - lng) <= 0.75 + more;
  const files = new Set(Object.entries((await sumsOf(region)).cities).filter(([, c]) => inside(c, 0.2)).map(([c]) => fileOf(region, c)));
  const out: Place[] = [];
  for (const f of files) out.push(...(await file(f)).filter((p) => inside(p)));
  return out;
}
export const inScope = (p: Place, s: Scope) => (!s.country || p.countries.includes(s.country)) && (!s.city || p.city === s.city) && (!s.district || p.district === s.district) && (!s.buffet || hasBuffet(p)) && (!s.lunch || hasLunch(p)) && (!s.halal || !!p.halal);
export const placesIn = async (region: Region, s: Scope) => (s.city || !region.cityFiles ? (await loadPlaces(region, s.city)).filter((p) => inScope(p, s)) : pickPlaces(region, (p) => inScope(p, s)));

/** The numbers of one city. */
export interface CitySums { n: number; kitchens: Record<string, number>; buffet: number; lunch: number; halal: number; districts: Record<string, number>; lat: number; lng: number;
  /** The middle of each part of a big city. */
  at: Record<string, { lat: number; lng: number }> }
export interface RegionSums {
  total: number; buffet: number; lunch: number; halal: number; cities: Record<string, CitySums>;
  /** Biggest first. */
  kitchens: [string, number][]; dishes: [string, number][];
  /** The best known restaurants, for the country's front page and the home page. */
  first: Place[]; best: Record<string, Place>;
}
const sums = new Map<RegionId, Promise<RegionSums>>();
/** Counts of a whole country, worked out once and kept, so that a city's page only reads that city's file. */
export function sumsOf(region: Region): Promise<RegionSums> {
  let s = sums.get(region.id);
  if (!s) {
    s = work(region);
    s.catch(() => sums.delete(region.id));
    sums.set(region.id, s);
  }
  return s;
}
async function work(region: Region): Promise<RegionSums> {
  const cities: Record<string, CitySums> = {};
  const kitchens = new Map<string, number>(), dishes = new Map<string, number>();
  const add = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
  let total = 0, buffet = 0, lunch = 0, halal = 0, first: Place[] = [];
  const best: Record<string, Place> = {};
  for (const f of filesOf(region)) {
    const places = await file(f);
    for (const p of places) {
      const c = (cities[p.city] ??= { n: 0, kitchens: {}, buffet: 0, lunch: 0, halal: 0, districts: {}, lat: 0, lng: 0, at: {} });
      total++;
      c.n++;
      c.lat += p.lat;
      c.lng += p.lng;
      if (p.district) {
        const n = (c.districts[p.district] = (c.districts[p.district] ?? 0) + 1);
        const at = (c.at[p.district] ??= { lat: 0, lng: 0 });
        at.lat += (p.lat - at.lat) / n;
        at.lng += (p.lng - at.lng) / n;
      }
      if (hasBuffet(p)) buffet++, c.buffet++;
      if (hasLunch(p)) lunch++, c.lunch++;
      if (p.halal) halal++, c.halal++;
      for (const k of p.countries) add(kitchens, k), (c.kitchens[k] = (c.kitchens[k] ?? 0) + 1);
      p.tags?.forEach((x) => add(dishes, x));
    }
    first = ranked([...first, ...places]).slice(0, 48);
    for (const p of [...places].sort(byWeight)) {
      const old = best[p.countries[0]];
      if (p.checked && (!old || (!!p.photos && !old.photos) || (!!p.photos === !!old.photos && byWeight(p, old) < 0))) best[p.countries[0]] = p;
    }
  }
  for (const c of Object.values(cities)) (c.lat /= c.n), (c.lng /= c.n);
  return { total, buffet, lunch, halal, cities, kitchens: sorted(kitchens), dishes: sorted(dishes), first: first.slice(0, 24), best };
}
/** Cities with their numbers for a list page, biggest first. */
export const cityCounts = (s: RegionSums, of: Scope = {}): [string, number][] =>
  sorted(new Map(Object.entries(s.cities).map(([c, x]) => [c, of.country ? (x.kitchens[of.country] ?? 0) : of.buffet ? x.buffet : of.lunch ? x.lunch : of.halal ? x.halal : x.n] as const).filter(([, n]) => n > 0)));

export async function findPlace(id: string) {
  const region = regionOf(id);
  if (!region.cityFiles) return (await loadPlaces(region)).find((p) => p.id === id) ?? null;
  // "fr-<slug>-<city>": more than one city's name can end the id ("saint-denis", "denis").
  for (const city of Object.keys(region.cities)) {
    const p = id.endsWith(`-${city}`) && (await loadPlaces(region, city)).find((x) => x.id === id);
    if (p) return p;
  }
  return null;
}
/** Several at once, by id (the admin pages). */
export const findPlaces = async (ids: Iterable<string>) => (await Promise.all([...new Set(ids)].map(findPlace))).filter((p): p is Place => !!p);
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

/** Pages that say too little stay out of search engines; how much is enough depends on the country. */
export const indexable = (p: Place) => {
  const rule = regionOf(p.id).index;
  return !!(p.checked || (rule === "any" ? p.hours || p.phone : rule === "contact" && p.hours && (p.phone || p.address)));
};
/** A country-in-a-city page needs this many restaurants to be listed for search engines. */
export const MIN_LIST = 3;
/** From this many on, a phone only loads the whole list when the visitor filters it or opens the map. */
export const BIG_LIST = 1500;
/** From this many on, the front page of a country only loads the part that the visitor asks for. */
export const HUGE_LIST = 5000;

export const toPin = (p: Place): Pin => {
  const region = regionOf(p.id);
  return {
    id: p.id, slug: p.slug, city: p.city, district: p.district, name: p.name, countries: p.countries, lat: p.lat, lng: p.lng,
    address: p.address, hours: p.hours, special: p.special, tags: p.tags, mains: p.mains, checked: p.checked, halal: p.halal,
    photo: p.photos?.[0], buffet: hasBuffet(p) || undefined, buffetPrice: p.lunch?.buffet ? p.lunch.price : p.buffetPrice,
    ...(region.lunch && hasLunch(p) ? { lunch: true, lunchPrice: p.lunch!.price } : {}),
    // The browser doesn't know the names of the small towns (towns.ts).
    ...(region.cities[p.city]?.file ? { town: region.cities[p.city].name, area: region.cities[p.city].file } : {}),
  };
};

const sorted = (m: Map<string, number>) => [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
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
