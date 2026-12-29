import { SHOP_REGIONS, shopBase, type ShopRegion } from "./groceries/regions";
import { IMPORT_BASE } from "./imports/types";
import { ASIAN_REGIONS, REGIONS, type Region } from "./restaurants/regions";
import { regionBase } from "./restaurants/types";

/** Where the home page and the menu lead to the restaurant guide (owner, 2026-12-24). */
const TABS = {
  vi: { label: "Bạn đang tìm gì?", beauty: "Làm đẹp", food: "Nhà hàng", shops: "Siêu thị", imports: "Hàng nhập" },
  en: { label: "What are you looking for?", beauty: "Beauty", food: "Restaurants", shops: "Groceries", imports: "Imported goods" },
  fi: { label: "Mitä etsit?", beauty: "Kauneus", food: "Ravintolat", shops: "Ruokakaupat", imports: "Tuontitavarat" },
  de: { label: "Was suchst du?", beauty: "Beauty", food: "Restaurants", shops: "Asiamärkte", imports: "Importwaren" },
  pl: { label: "Czego szukasz?", beauty: "Uroda", food: "Restauracje", shops: "Sklepy", imports: "Towary z importu" },
  fr: { label: "Que cherchez-vous ?", beauty: "Beauté", food: "Restaurants", shops: "Épiceries", imports: "Produits importés" },
  cs: { label: "Co hledáte?", beauty: "Krása", food: "Restaurace", shops: "Potraviny", imports: "Dovozové zboží" },
} as const;

export const homeTabs = (locale: string) => TABS[locale as keyof typeof TABS] ?? TABS.en;

/** The visitor's own country's part of the guide; null where the guide has none. With no country
 * known, the language decides: Polish means Poland, French France, German Germany,
 * Czech the Czech Republic. */
export function restaurantRegion(country: string | null, locale: string): Region | null {
  if (country) return ASIAN_REGIONS.find((r) => r.id === country) ?? null;
  return locale === "cs" ? REGIONS.CZ : locale === "pl" ? REGIONS.PL : locale === "fr" ? REGIONS.FR : locale === "de" ? REGIONS.DE : REGIONS.FI;
}

/** Addresses for the tabs in the home page's hero. Vietnam has its own two guides; France has restaurants only. */
export function homeGuides(country: string | null, locale: string): { food: string; shops: string | null; vietnam: boolean } | null {
  if (country === "VN") return { food: regionBase(REGIONS.VN), shops: IMPORT_BASE, vietnam: true };
  const food = restaurantRegion(country, locale);
  if (!food) return null;
  const shops = (SHOP_REGIONS as Partial<Record<string, ShopRegion>>)[food.id];
  return { food: regionBase(food), shops: shops ? shopBase(shops) : null, vietnam: false };
}
