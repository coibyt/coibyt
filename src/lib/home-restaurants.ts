import { ASIAN_REGIONS, REGIONS, type Region } from "./restaurants/regions";

/** Where the home page and the menu lead to the restaurant guide (owner, 2026-12-24). */
const TABS = {
  vi: { label: "Bạn đang tìm gì?", beauty: "Làm đẹp", food: "Nhà hàng" },
  en: { label: "What are you looking for?", beauty: "Beauty", food: "Restaurants" },
  fi: { label: "Mitä etsit?", beauty: "Kauneus", food: "Ravintolat" },
  de: { label: "Was suchst du?", beauty: "Beauty", food: "Restaurants" },
  pl: { label: "Czego szukasz?", beauty: "Uroda", food: "Restauracje" },
  fr: { label: "Que cherchez-vous ?", beauty: "Beauté", food: "Restaurants" },
  cs: { label: "Co hledáte?", beauty: "Krása", food: "Restaurace" },
} as const;

export const homeTabs = (locale: string) => TABS[locale as keyof typeof TABS] ?? TABS.en;

/** The visitor's own country's part of the guide; null where the guide has none. With no country
 * known, the language decides: Polish means Poland, French France, German Germany,
 * Czech the Czech Republic. */
export function restaurantRegion(country: string | null, locale: string): Region | null {
  if (country) return ASIAN_REGIONS.find((r) => r.id === country) ?? null;
  return locale === "cs" ? REGIONS.CZ : locale === "pl" ? REGIONS.PL : locale === "fr" ? REGIONS.FR : locale === "de" ? REGIONS.DE : REGIONS.FI;
}
