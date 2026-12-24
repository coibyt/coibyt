/** Where the home page and the menu lead to the restaurant guide (owner, 2026-12-24). */
const TABS = {
  vi: { label: "Bạn đang tìm gì?", beauty: "Làm đẹp", food: "Nhà hàng" },
  en: { label: "What are you looking for?", beauty: "Beauty", food: "Restaurants" },
  fi: { label: "Mitä etsit?", beauty: "Kauneus", food: "Ravintolat" },
  de: { label: "Was suchst du?", beauty: "Beauty", food: "Restaurants" },
  pl: { label: "Czego szukasz?", beauty: "Uroda", food: "Restauracje" },
  cs: { label: "Co hledáte?", beauty: "Krása", food: "Restaurace" },
} as const;

export const homeTabs = (locale: string) => TABS[locale as keyof typeof TABS] ?? TABS.en;

/** The guide only has restaurants in Finland: visitors known to be elsewhere don't get it.
 * With no country at all, the languages of the other markets don't either. */
export const showsRestaurants = (country: string | null, locale: string) =>
  country ? country === "FI" : !["de", "pl", "cs"].includes(locale);
