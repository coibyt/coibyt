import type { HomeMapCity } from "@/components/listings/home-map";
import { MARKETS, countryOf, listingsFor, pagePath, placeName, type Lang } from "@/lib/listings";
import { COUNTRY_NAME, REGION_OF } from "@/lib/listings/regions";

/** Every directory city with its region and districts, for the home page map. */
export function homeCities(lang: Lang): HomeMapCity[] {
  return Object.values(MARKETS)
    .filter((mk) => mk.listings.length > 0)
    .map((mk) => {
      const name = placeName(mk, mk.city, lang);
      const services = Object.keys(mk.services);
      return {
        market: mk.id,
        name,
        href: pagePath(mk, services[0], mk.city),
        count: mk.listings.length,
        center: mk.centers[mk.city],
        country: countryOf(mk),
        countryName: COUNTRY_NAME[countryOf(mk)][lang],
        region: REGION_OF.get(mk.city) ?? name,
        areas: mk.areas.flatMap((a) => {
          const service = services.find((s) => listingsFor(mk, s, a).length > 0);
          return service && mk.centers[a] ? [{ id: a, name: placeName(mk, a, lang), center: mk.centers[a], href: pagePath(mk, service, a) }] : [];
        }),
      };
    });
}
