import { COUNTRIES, cityName, inCity, join } from "@/lib/restaurants/names";
import type { Lang, Text3 } from "./types";

const t = (vi: string, en: string, fi: string): Text3 => ({ vi, en, fi });

export const SHOP_COUNTRIES: Record<string, { name: Text3; adj: Text3; own: string }> = {
  ...COUNTRIES,
  srilanka: { name: t("Sri Lanka", "Sri Lanka", "Sri Lanka"), adj: t("Sri Lanka", "Sri Lankan", "srilankalainen"), own: "ශ්‍රී ලංකා" },
};

/** What people look for; the first eight are the filter, the rest are shown on the store's page. */
export const GOODS: Record<string, Text3> = {
  herbs: t("Rau thơm, rau quả tươi", "Fresh herbs and vegetables", "Tuoreet yrtit ja vihannekset"),
  fishsauce: t("Nước mắm, nước chấm", "Fish sauce and other sauces", "Kalakastike ja muut kastikkeet"),
  rice: t("Gạo", "Rice", "Riisi"),
  noodles: t("Bánh phở, bún, mì", "Rice noodles and noodles", "Riisinuudelit ja nuudelit"),
  frozen: t("Đồ đông lạnh", "Frozen food", "Pakasteet"),
  seafood: t("Hải sản", "Seafood", "Kala ja äyriäiset"),
  spices: t("Gia vị", "Spices", "Mausteet"),
  household: t("Đồ gia dụng", "Kitchen and home goods", "Keittiö- ja kotitavarat"),
  halal: t("Đồ halal", "Halal products", "Halal-tuotteet"),
  snacks: t("Bánh kẹo, đồ uống", "Snacks and drinks", "Naposteltavat ja juomat"),
  tea: t("Trà", "Tea", "Tee"),
  cosmetics: t("Mỹ phẩm", "Cosmetics", "Kosmetiikka"),
  hotfood: t("Món ăn sẵn", "Ready-to-eat food", "Valmis ruoka"),
};
export const GOOD_KEYS = Object.keys(GOODS);
export const FILTER_GOODS = GOOD_KEYS.slice(0, 8);
/** "gạo, nước mắm và gia vị" */
export const goodsText = (goods: string[], lang: Lang) => join(goods.map((g) => GOODS[g][lang].charAt(0).toLowerCase() + GOODS[g][lang].slice(1)), lang);

/** "Hàng Việt Nam và Thái Lan" / "Vietnamese and Thai goods"; mixed stores: "Hàng châu Á tổng hợp". */
export function originText(countries: string[], lang: Lang) {
  if (!countries.length) return { vi: "Hàng châu Á tổng hợp", en: "Mixed Asian goods", fi: "Aasialaisia tuotteita" }[lang];
  // Finnish: "Tuotteita maista Thaimaa ja Kiina" keeps the country names uninflected.
  if (lang === "fi") return `Tuotteita: ${join(countries.map((c) => SHOP_COUNTRIES[c].name.fi), lang)}`;
  return lang === "vi" ? `Hàng ${join(countries.map((c) => SHOP_COUNTRIES[c].name.vi), lang)}` : `${join(countries.map((c) => SHOP_COUNTRIES[c].adj.en), lang)} goods`;
}
export { cityName, inCity, join };
