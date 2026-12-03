import type { Listing } from "./index";

/** One city's salons. Loaded on demand so that the build makes one shared file per city.
 * With a plain import every route that uses the directory gets its own copy of all the
 * salons, and TypeScript works out a type for each of them: too much memory for
 * Hostinger's build server (2026-12-03). */
export async function loadCity(file: string): Promise<Listing[]> {
  return (await import(`../../content/listings/${file}.json`)).default;
}
