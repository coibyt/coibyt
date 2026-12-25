import { rankedStores } from "./data";
import { inCity, inSuburb, join } from "./names";
import { SHOP_REGIONS, shopBase, type ShopRegion } from "./regions";
import { SHOP, shopNav } from "./strings";
import { storeName, type Lang, type Store } from "./types";

export interface Suburb { slug: string; name: string }
/** The front page of a country's part, or one town's or suburb's page. */
export const listPath = (r: ShopRegion, city?: string, suburb?: Suburb) => [shopBase(r), city, suburb?.slug].filter(Boolean).join("/");
export const groceryTitle = (city: string | undefined, lang: Lang, r: ShopRegion = SHOP_REGIONS.FI, suburb?: Suburb) => (city ? SHOP[lang].title(suburb ? inSuburb(suburb.name, city, lang, r) : inCity(city, lang, r)) : shopNav(lang, r));
export function groceryLead(city: string | undefined, stores: Store[], lang: Lang) {
  const t = SHOP[lang];
  return city ? t.cityIntro(stores.length, join(rankedStores(stores).slice(0, 2).map(storeName), lang)) : t.intro(stores.length, new Set(stores.map((p) => p.city)).size);
}
