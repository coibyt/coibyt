import { cache } from "react";
import type { Flea, FleaPin } from "./types";

export const loadFleas = cache(async (): Promise<Flea[]> => (await import("../../content/flea/places.json")).default as unknown as Flea[]);
/** The running campaign, if its last day hasn't passed. */
export const currentOffer = (p: Flea) => (p.offer && p.offer.until >= new Date().toISOString().slice(0, 10) ? p.offer : undefined);
export const findFlea = async (id: string) => (await loadFleas()).find((p) => p.id === id) ?? null;
/** Is this a review, report or event id of a place that exists? */
export async function isFleaId(id: string, prefix = "flea:") {
  return id.startsWith(prefix) && !!(await findFlea(id.slice(prefix.length)));
}

/** Best known first: a read website, a picture, a student discount. */
const weight = (p: Flea) => (p.checked ? 4 : 0) + (p.photos ? 4 : 0) + (p.student ? 3 : 0) + (p.story ? 2 : 0) + (p.goods?.length ? 2 : 0) + (p.hours ? 2 : 0) + (p.phone || p.website ? 1 : 0);
const mix = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
/** A chain's second branch comes later. */
export function rankedFleas(all: Flea[]) {
  const seen = new Set<string>();
  const first: Flea[] = [], later: Flea[] = [];
  for (const p of [...all].sort((a, b) => weight(b) - weight(a) || mix(a.id) - mix(b.id))) {
    (seen.has(p.name) ? later : first).push(p);
    seen.add(p.name);
  }
  return [...first, ...later];
}

/** Pages that say little more than a name and an address stay out of search engines. */
export const fleaIndexable = (p: Flea) => !!p.story || (!!p.hours && !!(p.phone || p.website || p.goods?.length));
/** A town gets its own page from this many places. */
export const FLEA_MIN_CITY = 3;

export const toFleaPin = (p: Flea): FleaPin => ({
  id: p.id, slug: p.slug, city: p.city, name: p.name, branch: p.branch, kind: p.kind, goods: p.goods, lat: p.lat, lng: p.lng,
  address: p.address, hours: p.hours, special: p.special, checked: p.checked, photo: p.photos?.[0], student: p.student ? true : undefined, season: p.season ? true : undefined,
});

/** The places of a town that has a page of its own, or null. */
export function cityFleas(all: Flea[], city: string) {
  const list = all.filter((p) => p.city === city);
  return list.length >= FLEA_MIN_CITY ? list : null;
}
