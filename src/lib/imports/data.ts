import { cache } from "react";
import { CHAINS } from "./names";
import type { CityId, ImportPin, ImportStore } from "./types";

export const loadImports = cache(async (): Promise<ImportStore[]> => (await import("../../content/imports/vn.json")).default as unknown as ImportStore[]);
export const findImport = async (id: string) => (await loadImports()).find((p) => p.id === id) ?? null;
/** Is this a review, report or event id of a store that exists? */
export async function isImportId(id: string, prefix = "import:") {
  return id.startsWith(prefix) && !!(await findImport(id.slice(prefix.length)));
}
export const cityImports = async (city: CityId) => (await loadImports()).filter((p) => p.city === city);

/** One store of every chain first, then the second of every chain, and so on; within a chain the ones we know most about. */
export function rankedImports(all: ImportStore[]) {
  const order = Object.keys(CHAINS);
  const weight = (p: ImportStore) => (p.hours ? 4 : 0) + (p.phone ? 2 : 0) + (p.lat ? 1 : 0);
  const turn = new Map<string, number>();
  return [...all]
    .sort((a, b) => weight(b) - weight(a) || a.id.localeCompare(b.id))
    .map((p) => {
      const n = turn.get(p.chain) ?? 0;
      turn.set(p.chain, n + 1);
      return { p, n };
    })
    .sort((a, b) => a.n - b.n || order.indexOf(a.p.chain) - order.indexOf(b.p.chain))
    .map(({ p }) => p);
}
/** Pages that say little more than a name and an address stay out of search engines. */
export const importIndexable = (p: ImportStore) => !!p.hours && !!(p.phone || CHAINS[p.chain].goods.length);
export const toImportPin = (p: ImportStore): ImportPin => ({ id: p.id, chain: p.chain, branch: p.branch, city: p.city, area: p.area, address: p.address, hours: p.hours, lat: p.lat, lng: p.lng, approx: p.approx });
