import { COUNTRIES, cityName as foodCityName, inCity as foodInCity, join } from "@/lib/restaurants/names";
import type { Region } from "@/lib/restaurants/regions";
import { SHOP_REGIONS, type ShopRegion } from "./regions";
import type { Lang, Store } from "./types";

const t = (vi: string, en: string, fi: string, pl: string, de: string): Record<Lang, string> => ({ vi, en, fi, pl, de });

export const SHOP_COUNTRIES = COUNTRIES;

/** What people look for; the first eight are the filter, the rest are shown on the store's page. */
export const GOODS: Record<string, Record<Lang, string>> = {
  herbs: t("Rau thơm, rau quả tươi", "Fresh herbs and vegetables", "Tuoreet yrtit ja vihannekset", "Świeże zioła i warzywa", "Frische Kräuter und Gemüse"),
  fishsauce: t("Nước mắm, nước chấm", "Fish sauce and other sauces", "Kalakastike ja muut kastikkeet", "Sos rybny i inne sosy", "Fischsauce und andere Saucen"),
  rice: t("Gạo", "Rice", "Riisi", "Ryż", "Reis"),
  noodles: t("Bánh phở, bún, mì", "Rice noodles and noodles", "Riisinuudelit ja nuudelit", "Makaron ryżowy i inne makarony", "Reisnudeln und andere Nudeln"),
  frozen: t("Đồ đông lạnh", "Frozen food", "Pakasteet", "Mrożonki", "Tiefkühlware"),
  seafood: t("Hải sản", "Seafood", "Kala ja äyriäiset", "Ryby i owoce morza", "Fisch und Meeresfrüchte"),
  spices: t("Gia vị", "Spices", "Mausteet", "Przyprawy", "Gewürze"),
  household: t("Đồ gia dụng", "Kitchen and home goods", "Keittiö- ja kotitavarat", "Artykuły kuchenne i domowe", "Küchen- und Haushaltswaren"),
  halal: t("Đồ halal", "Halal products", "Halal-tuotteet", "Produkty halal", "Halal-Produkte"),
  snacks: t("Bánh kẹo, đồ uống", "Snacks and drinks", "Naposteltavat ja juomat", "Przekąski i napoje", "Snacks und Getränke"),
  tea: t("Trà", "Tea", "Tee", "Herbata", "Tee"),
  cosmetics: t("Mỹ phẩm", "Cosmetics", "Kosmetiikka", "Kosmetyki", "Kosmetik"),
  hotfood: t("Món ăn sẵn", "Ready-to-eat food", "Valmis ruoka", "Dania gotowe", "Fertige Gerichte"),
};
export const GOOD_KEYS = Object.keys(GOODS);
export const FILTER_GOODS = GOOD_KEYS.slice(0, 8);
/** "gạo, nước mắm và gia vị" */
export const goodsText = (goods: string[], lang: Lang) => join(goods.map((g) => (lang === "de" ? GOODS[g].de.replace(/^F(?=rische|ertige)/, "f") : GOODS[g][lang].charAt(0).toLowerCase() + GOODS[g][lang].slice(1))), lang);

/** "Hàng Việt Nam và Thái Lan" / "Vietnamese and Thai goods"; mixed stores: "Hàng châu Á tổng hợp". */
export function originText(countries: string[], lang: Lang) {
  if (!countries.length) return { vi: "Hàng châu Á tổng hợp", en: "Mixed Asian goods", fi: "Aasialaisia tuotteita", pl: "Produkty azjatyckie", de: "Asiatische Lebensmittel" }[lang];
  const names = join(countries.map((c) => SHOP_COUNTRIES[c].name[lang]), lang);
  // "Tuotteita: Thaimaa ja Kiina" and "Produkty: Tajlandia i Chiny" keep the country names uninflected.
  return { vi: `Hàng ${names}`, en: `${join(countries.map((c) => SHOP_COUNTRIES[c].adj.en), lang)} goods`, fi: `Tuotteita: ${names}`, pl: `Produkty: ${names}`, de: `Waren aus: ${names}` }[lang];
}

/** The restaurant guide's country, with the towns that only the grocery guide has. */
const withTowns = (r: ShopRegion, slug: string): Region => (r.towns?.[slug] ? { ...r.food, cities: r.towns } : r.food);
export const cityName = (slug: string, r: ShopRegion = SHOP_REGIONS.FI, lang?: Lang) => foodCityName(slug, withTowns(r, slug), lang);
/** "ở Tampere" / "in Tampere" / "Tampereella" / "w Warszawie" */
export const inCity = (slug: string, lang: Lang, r: ShopRegion = SHOP_REGIONS.FI) => foodInCity(slug, lang, withTowns(r, slug));
/** A suburb of a big city: "Cabramatta, Sydney". */
export const inSuburb = (suburb: string, city: string, lang: Lang, r: ShopRegion) => `${lang === "vi" ? "ở" : "in"} ${suburb}, ${cityName(city, r, lang)}`;
/** "in Cabramatta, Sydney" for a store whose suburb is known, else "in Sydney". */
export const inPlace = (p: Pick<Store, "suburb" | "city">, lang: Lang, r: ShopRegion) => (p.suburb && p.suburb !== cityName(p.city, r) ? inSuburb(p.suburb, p.city, lang, r) : inCity(p.city, lang, r));
export { join };
