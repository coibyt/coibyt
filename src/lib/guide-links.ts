// "See also" at the end of a restaurant's or store's written introduction: links whose words are what
// people search for ("Vietnamese restaurants in Tampere"). Only to pages that search engines may list.
import type { ArticleSection } from "./listings/article";
import { cityStores, loadStores } from "./groceries/data";
import { SHOP_REGIONS, shopBase, shopLangIn, type ShopRegion } from "./groceries/regions";
import { groceryTitle } from "./groceries/titles";
import { MIN_LIST, sumsOf } from "./restaurants/data";
import type { Region } from "./restaurants/regions";
import { listTitle, scopePath, type Scope } from "./restaurants/titles";
import { servesBuffet, type FoodLang, type Place } from "./restaurants/types";

const TITLE: Record<FoodLang, string> = { vi: "Xem thêm quanh đây", en: "More places like this", fi: "Lisää samanlaisia paikkoja", pl: "Podobne miejsca", fr: "D’autres adresses", de: "Ähnliche Adressen", cs: "Podobná místa" };
const link = (title: string, path: string) => `[${title.replace(/[[\]()]/g, "")}](${path})`;
const section = (lang: FoodLang, list: string[]): ArticleSection[] => (list.length ? [{ id: "xem-them", title: TITLE[lang], paragraphs: [], list }] : []);

/** The town's list pages: these kitchens first, then its best known others. */
async function cityScopes(region: Region, city: string, own: string[], max: number): Promise<Scope[]> {
  const kitchens = (await sumsOf(region)).cities[city]?.kitchens ?? {};
  const big = Object.entries(kitchens).filter(([c, n]) => n >= MIN_LIST && c !== "asian").sort((a, b) => b[1] - a[1]).map(([c]) => c);
  return [...own.filter((c) => big.includes(c)), ...big.filter((c) => !own.includes(c))].slice(0, max).map((country) => ({ region, city, country }));
}
const foodLinks = (scopes: Scope[], lang: FoodLang) => scopes.map((s) => link(listTitle(s, lang), scopePath(s)));

/** For a restaurant's page. Its city and its kitchen in the whole country are linked in the text already. */
export async function restaurantLinks(p: Place, region: Region, lang: FoodLang): Promise<ArticleSection[]> {
  const here = (await sumsOf(region)).cities[p.city];
  if (!here) return [];
  const scopes = await cityScopes(region, p.city, p.countries, p.countries.length + 2);
  if (p.district && (here.districts[p.district] ?? 0) >= MIN_LIST) scopes.unshift({ region, city: p.city, district: p.district });
  if (here.buffet >= MIN_LIST) scopes.splice(servesBuffet(p) ? 0 : scopes.length, 0, { region, city: p.city, buffet: true });
  if (region.lunch && here.lunch >= MIN_LIST) scopes.push({ region, city: p.city, lunch: true });
  const list = foodLinks(scopes, lang);
  const shops = (SHOP_REGIONS as Partial<Record<string, ShopRegion>>)[region.id];
  // French has no grocery pages, so the link would lead to another language.
  if (shops && shops.langs.some((l) => l === lang)) {
    const city = cityStores(await loadStores(shops), p.city) ? p.city : undefined;
    list.push(link(groceryTitle(city, shopLangIn(lang, shops), shops), city ? `${shopBase(shops)}/${city}` : shopBase(shops)));
  }
  return section(lang, list);
}

/** For a grocery store's page: where to eat in its town. */
export async function storeLinks(region: Region, city: string, lang: FoodLang): Promise<ArticleSection[]> {
  const here = region.soon ? undefined : (await sumsOf(region)).cities[city];
  if (!here) return [];
  const all: Scope[] = here.n >= MIN_LIST ? [{ region, city }] : [];
  return section(lang, foodLinks([...all, ...(await cityScopes(region, city, [], 4))], lang));
}
