import { REGIONS, type Region } from "./regions";
import type { FoodLang, FoodText } from "./types";

const t = (vi: string, en: string, fi: string, pl: string): FoodText => ({ vi, en, fi, pl });

/** Each kitchen: its name, the adjective ("vietnamilainen"; Polish in the feminine: "wietnamska") and its name in its own script. */
export const COUNTRIES: Record<string, { name: FoodText; adj: FoodText; own: string }> = {
  vietnam: { name: t("Việt Nam", "Vietnam", "Vietnam", "Wietnam"), adj: t("Việt Nam", "Vietnamese", "vietnamilainen", "wietnamska"), own: "Việt Nam" },
  thailand: { name: t("Thái Lan", "Thailand", "Thaimaa", "Tajlandia"), adj: t("Thái Lan", "Thai", "thaimaalainen", "tajska"), own: "ไทย" },
  china: { name: t("Trung Quốc", "China", "Kiina", "Chiny"), adj: t("Trung Hoa", "Chinese", "kiinalainen", "chińska"), own: "中国" },
  japan: { name: t("Nhật Bản", "Japan", "Japani", "Japonia"), adj: t("Nhật Bản", "Japanese", "japanilainen", "japońska"), own: "日本" },
  korea: { name: t("Hàn Quốc", "Korea", "Korea", "Korea"), adj: t("Hàn Quốc", "Korean", "korealainen", "koreańska"), own: "한국" },
  nepal: { name: t("Nepal", "Nepal", "Nepal", "Nepal"), adj: t("Nepal", "Nepalese", "nepalilainen", "nepalska"), own: "नेपाल" },
  india: { name: t("Ấn Độ", "India", "Intia", "Indie"), adj: t("Ấn Độ", "Indian", "intialainen", "indyjska"), own: "भारत" },
  philippines: { name: t("Philippines", "Philippines", "Filippiinit", "Filipiny"), adj: t("Philippines", "Filipino", "filippiiniläinen", "filipińska"), own: "Pilipinas" },
  malaysia: { name: t("Malaysia", "Malaysia", "Malesia", "Malezja"), adj: t("Malaysia", "Malaysian", "malesialainen", "malezyjska"), own: "Malaysia" },
  indonesia: { name: t("Indonesia", "Indonesia", "Indonesia", "Indonezja"), adj: t("Indonesia", "Indonesian", "indonesialainen", "indonezyjska"), own: "Indonesia" },
  taiwan: { name: t("Đài Loan", "Taiwan", "Taiwan", "Tajwan"), adj: t("Đài Loan", "Taiwanese", "taiwanilainen", "tajwańska"), own: "臺灣" },
  laos: { name: t("Lào", "Laos", "Laos", "Laos"), adj: t("Lào", "Lao", "laosilainen", "laotańska"), own: "ລາວ" },
  afghanistan: { name: t("Afghanistan", "Afghanistan", "Afganistan", "Afganistan"), adj: t("Afghanistan", "Afghan", "afganistanilainen", "afgańska"), own: "افغانستان" },
  pakistan: { name: t("Pakistan", "Pakistan", "Pakistan", "Pakistan"), adj: t("Pakistan", "Pakistani", "pakistanilainen", "pakistańska"), own: "پاکستان" },
  bangladesh: { name: t("Bangladesh", "Bangladesh", "Bangladesh", "Bangladesz"), adj: t("Bangladesh", "Bangladeshi", "bangladeshilainen", "banglijska"), own: "বাংলাদেশ" },
  uzbekistan: { name: t("Uzbekistan", "Uzbekistan", "Uzbekistan", "Uzbekistan"), adj: t("Uzbekistan", "Uzbek", "uzbekistanilainen", "uzbecka"), own: "Oʻzbekiston" },
  // OpenStreetMap only says "Asian".
  asian: { name: t("Châu Á tổng hợp", "Mixed Asian", "Aasialainen", "Kuchnia mieszana"), adj: t("châu Á", "Asian", "aasialainen", "azjatycka"), own: "Asia" },
};

export const TAGS: Record<string, FoodText> = {
  sushi: t("Sushi", "Sushi", "Sushi", "Sushi"), pho: t("Phở", "Pho", "Pho", "Pho"), ramen: t("Ramen", "Ramen", "Ramen", "Ramen"), noodles: t("Mì, bún", "Noodles", "Nuudelit", "Makarony"),
  curry: t("Cà ri", "Curry", "Curry", "Curry"), dumplings: t("Há cảo, gyoza", "Dumplings", "Dumplingit", "Pierożki, gyoza"), "pad-thai": t("Pad thai", "Pad thai", "Pad thai", "Pad thai"), "tom-yum": t("Tom yum", "Tom yum", "Tom yum", "Tom yum"),
  "banh-mi": t("Bánh mì", "Bánh mì", "Banh mi", "Bánh mì"), bun: t("Bún", "Rice noodle bowls", "Bun-riisinuudelit", "Miski bún z makaronem ryżowym"), "bun-cha": t("Bún chả", "Bún chả", "Bun cha", "Bún chả"), "summer-rolls": t("Gỏi cuốn", "Summer rolls", "Kesärullat", "Świeże sajgonki"),
  "korean-bbq": t("Nướng Hàn Quốc", "Korean BBQ", "Korealainen BBQ", "Koreańskie BBQ"), "fried-chicken": t("Gà rán", "Fried chicken", "Friteerattu kana", "Smażony kurczak"), bibimbap: t("Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap"), kimchi: t("Kimchi", "Kimchi", "Kimchi", "Kimchi"),
  hotpot: t("Lẩu", "Hot pot", "Hot pot", "Hot pot"), sichuan: t("Món Tứ Xuyên", "Sichuan", "Sichuanilainen", "Dania syczuańskie"), "peking-duck": t("Vịt Bắc Kinh", "Peking duck", "Pekingin ankka", "Kaczka po pekińsku"), "dim-sum": t("Dim sum", "Dim sum", "Dim sum", "Dim sum"),
  momo: t("Momo", "Momo", "Momo", "Momo"), tandoori: t("Tandoori", "Tandoori", "Tandoori", "Tandoori"), naan: t("Bánh naan", "Naan", "Naan", "Naan"), biryani: t("Biryani", "Biryani", "Biryani", "Biryani"),
  donburi: t("Cơm donburi", "Donburi", "Donburi", "Donburi"), udon: t("Udon", "Udon", "Udon", "Udon"), teriyaki: t("Teriyaki", "Teriyaki", "Teriyaki", "Teriyaki"), bento: t("Bento", "Bento", "Bento", "Bento"), wok: t("Món xào chảo", "Wok", "Wok", "Dania z woka"),
  "bubble-tea": t("Trà sữa trân châu", "Bubble tea", "Kuplatee", "Bubble tea"), poke: t("Poke", "Poke", "Poke", "Poke"), grill: t("Đồ nướng", "Grill", "Grilli", "Grill"), pizza: t("Pizza", "Pizza", "Pizza", "Pizza"),
  buffet: t("Buffet", "Buffet", "Buffet", "Bufet"), vegetarian: t("Món chay", "Vegetarian", "Kasvisruoka", "Dania wegetariańskie"), vegan: t("Món thuần chay", "Vegan", "Vegaaninen", "Dania wegańskie"),
};
/** Tags that name a dish (the rest describe the place). */
export const DISH_TAGS = Object.keys(TAGS).filter((k) => !["buffet", "vegetarian", "vegan", "pizza", "grill"].includes(k));

/** Cities belong to a country (regions.ts); without one, Finland. */
export const isCity = (slug: string, region: Region = REGIONS.FI) => Object.hasOwn(region.cities, slug);
export const cityName = (slug: string, region: Region = REGIONS.FI, lang?: FoodLang) => {
  const c = region.cities[slug];
  return (lang && c?.names?.[lang]) ?? c?.name ?? slug;
};
/** "ở Tampere" / "in Tampere" / "Tampereella" / "w Warszawie" */
export function inCity(slug: string, lang: FoodLang, region: Region = REGIONS.FI) {
  const name = cityName(slug, region, lang);
  return region.cities[slug]?.in[lang] ?? { vi: `ở ${name}`, en: `in ${name}`, fi: name, pl: name }[lang];
}

export function join(items: string[], lang: FoodLang) {
  const and = { vi: "và", en: "and", fi: "ja", pl: "i" }[lang];
  return items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;
}
export const cuisine = (countries: string[], lang: FoodLang) => join(countries.slice(0, 3).map((c) => COUNTRIES[c].adj[lang]), lang);
