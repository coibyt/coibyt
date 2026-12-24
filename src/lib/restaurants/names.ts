import { REGIONS, type Region } from "./regions";
import type { FoodLang, FoodText } from "./types";

const t = (vi: string, en: string, fi: string, pl: string, fr: string, de: string): FoodText => ({ vi, en, fi, pl, fr, de });

/** Each kitchen: its name, the adjective ("vietnamilainen"; Polish, French and German in the feminine: "wietnamska", "vietnamienne", "vietnamesische") and its name in its own script. */
export const COUNTRIES: Record<string, { name: FoodText; adj: FoodText; own: string }> = {
  vietnam: { name: t("Việt Nam", "Vietnam", "Vietnam", "Wietnam", "Vietnam", "Vietnam"), adj: t("Việt Nam", "Vietnamese", "vietnamilainen", "wietnamska", "vietnamienne", "vietnamesische"), own: "Việt Nam" },
  thailand: { name: t("Thái Lan", "Thailand", "Thaimaa", "Tajlandia", "Thaïlande", "Thailand"), adj: t("Thái Lan", "Thai", "thaimaalainen", "tajska", "thaïlandaise", "thailändische"), own: "ไทย" },
  china: { name: t("Trung Quốc", "China", "Kiina", "Chiny", "Chine", "China"), adj: t("Trung Hoa", "Chinese", "kiinalainen", "chińska", "chinoise", "chinesische"), own: "中国" },
  japan: { name: t("Nhật Bản", "Japan", "Japani", "Japonia", "Japon", "Japan"), adj: t("Nhật Bản", "Japanese", "japanilainen", "japońska", "japonaise", "japanische"), own: "日本" },
  korea: { name: t("Hàn Quốc", "Korea", "Korea", "Korea", "Corée", "Korea"), adj: t("Hàn Quốc", "Korean", "korealainen", "koreańska", "coréenne", "koreanische"), own: "한국" },
  nepal: { name: t("Nepal", "Nepal", "Nepal", "Nepal", "Népal", "Nepal"), adj: t("Nepal", "Nepalese", "nepalilainen", "nepalska", "népalaise", "nepalesische"), own: "नेपाल" },
  india: { name: t("Ấn Độ", "India", "Intia", "Indie", "Inde", "Indien"), adj: t("Ấn Độ", "Indian", "intialainen", "indyjska", "indienne", "indische"), own: "भारत" },
  philippines: { name: t("Philippines", "Philippines", "Filippiinit", "Filipiny", "Philippines", "Philippinen"), adj: t("Philippines", "Filipino", "filippiiniläinen", "filipińska", "philippine", "philippinische"), own: "Pilipinas" },
  malaysia: { name: t("Malaysia", "Malaysia", "Malesia", "Malezja", "Malaisie", "Malaysia"), adj: t("Malaysia", "Malaysian", "malesialainen", "malezyjska", "malaisienne", "malaysische"), own: "Malaysia" },
  indonesia: { name: t("Indonesia", "Indonesia", "Indonesia", "Indonezja", "Indonésie", "Indonesien"), adj: t("Indonesia", "Indonesian", "indonesialainen", "indonezyjska", "indonésienne", "indonesische"), own: "Indonesia" },
  taiwan: { name: t("Đài Loan", "Taiwan", "Taiwan", "Tajwan", "Taïwan", "Taiwan"), adj: t("Đài Loan", "Taiwanese", "taiwanilainen", "tajwańska", "taïwanaise", "taiwanische"), own: "臺灣" },
  laos: { name: t("Lào", "Laos", "Laos", "Laos", "Laos", "Laos"), adj: t("Lào", "Lao", "laosilainen", "laotańska", "laotienne", "laotische"), own: "ລາວ" },
  afghanistan: { name: t("Afghanistan", "Afghanistan", "Afganistan", "Afganistan", "Afghanistan", "Afghanistan"), adj: t("Afghanistan", "Afghan", "afganistanilainen", "afgańska", "afghane", "afghanische"), own: "افغانستان" },
  pakistan: { name: t("Pakistan", "Pakistan", "Pakistan", "Pakistan", "Pakistan", "Pakistan"), adj: t("Pakistan", "Pakistani", "pakistanilainen", "pakistańska", "pakistanaise", "pakistanische"), own: "پاکستان" },
  bangladesh: { name: t("Bangladesh", "Bangladesh", "Bangladesh", "Bangladesz", "Bangladesh", "Bangladesch"), adj: t("Bangladesh", "Bangladeshi", "bangladeshilainen", "banglijska", "bangladaise", "bangladeschische"), own: "বাংলাদেশ" },
  uzbekistan: { name: t("Uzbekistan", "Uzbekistan", "Uzbekistan", "Uzbekistan", "Ouzbékistan", "Usbekistan"), adj: t("Uzbekistan", "Uzbek", "uzbekistanilainen", "uzbecka", "ouzbèke", "usbekische"), own: "Oʻzbekiston" },
  cambodia: { name: t("Campuchia", "Cambodia", "Kambodža", "Kambodża", "Cambodge", "Kambodscha"), adj: t("Campuchia", "Cambodian", "kambodžalainen", "kambodżańska", "cambodgienne", "kambodschanische"), own: "កម្ពុជា" },
  srilanka: { name: t("Sri Lanka", "Sri Lanka", "Sri Lanka", "Sri Lanka", "Sri Lanka", "Sri Lanka"), adj: t("Sri Lanka", "Sri Lankan", "srilankalainen", "lankijska", "sri-lankaise", "sri-lankische"), own: "ශ්‍රී ලංකාව" },
  // OpenStreetMap only says "Asian".
  asian: { name: t("Châu Á tổng hợp", "Mixed Asian", "Aasialainen", "Kuchnia mieszana", "Cuisines mélangées", "Asiatisch gemischt"), adj: t("châu Á", "Asian", "aasialainen", "azjatycka", "asiatique", "asiatische"), own: "Asia" },
};

export const TAGS: Record<string, FoodText> = {
  sushi: t("Sushi", "Sushi", "Sushi", "Sushi", "Sushis", "Sushi"), pho: t("Phở", "Pho", "Pho", "Pho", "Pho", "Pho"), ramen: t("Ramen", "Ramen", "Ramen", "Ramen", "Ramen", "Ramen"), noodles: t("Mì, bún", "Noodles", "Nuudelit", "Makarony", "Nouilles", "Nudelgerichte"),
  curry: t("Cà ri", "Curry", "Curry", "Curry", "Curry", "Curry"), dumplings: t("Há cảo, gyoza", "Dumplings", "Dumplingit", "Pierożki, gyoza", "Raviolis, gyozas", "Teigtaschen, Gyoza"), "pad-thai": t("Pad thai", "Pad thai", "Pad thai", "Pad thai", "Pad thaï", "Pad thai"), "tom-yum": t("Tom yum", "Tom yum", "Tom yum", "Tom yum", "Tom yum", "Tom yum"),
  "banh-mi": t("Bánh mì", "Bánh mì", "Banh mi", "Bánh mì", "Banh mi", "Bánh mì"), bun: t("Bún", "Rice noodle bowls", "Bun-riisinuudelit", "Miski bún z makaronem ryżowym", "Bo bun", "Reisnudel-Bowls"), "bun-cha": t("Bún chả", "Bún chả", "Bun cha", "Bún chả", "Bún chả", "Bún chả"), "summer-rolls": t("Gỏi cuốn", "Summer rolls", "Kesärullat", "Świeże sajgonki", "Rouleaux de printemps", "Sommerrollen"),
  "korean-bbq": t("Nướng Hàn Quốc", "Korean BBQ", "Korealainen BBQ", "Koreańskie BBQ", "Barbecue coréen", "Korean BBQ"), "fried-chicken": t("Gà rán", "Fried chicken", "Friteerattu kana", "Smażony kurczak", "Poulet frit", "Fried Chicken"), bibimbap: t("Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap"), kimchi: t("Kimchi", "Kimchi", "Kimchi", "Kimchi", "Kimchi", "Kimchi"),
  hotpot: t("Lẩu", "Hot pot", "Hot pot", "Hot pot", "Fondue asiatique", "Hot pot"), sichuan: t("Món Tứ Xuyên", "Sichuan", "Sichuanilainen", "Dania syczuańskie", "Plats du Sichuan", "Sichuan-Küche"), "peking-duck": t("Vịt Bắc Kinh", "Peking duck", "Pekingin ankka", "Kaczka po pekińsku", "Canard laqué", "Pekingente"), "dim-sum": t("Dim sum", "Dim sum", "Dim sum", "Dim sum", "Dim sum", "Dim sum"),
  momo: t("Momo", "Momo", "Momo", "Momo", "Momos", "Momo"), tandoori: t("Tandoori", "Tandoori", "Tandoori", "Tandoori", "Tandoori", "Tandoori"), naan: t("Bánh naan", "Naan", "Naan", "Naan", "Naans", "Naan"), biryani: t("Biryani", "Biryani", "Biryani", "Biryani", "Biryani", "Biryani"),
  donburi: t("Cơm donburi", "Donburi", "Donburi", "Donburi", "Donburi", "Donburi"), udon: t("Udon", "Udon", "Udon", "Udon", "Udon", "Udon"), teriyaki: t("Teriyaki", "Teriyaki", "Teriyaki", "Teriyaki", "Teriyaki", "Teriyaki"), bento: t("Bento", "Bento", "Bento", "Bento", "Bento", "Bento"), wok: t("Món xào chảo", "Wok", "Wok", "Dania z woka", "Plats au wok", "Wok-Gerichte"),
  "bubble-tea": t("Trà sữa trân châu", "Bubble tea", "Kuplatee", "Bubble tea", "Bubble tea", "Bubble tea"), poke: t("Poke", "Poke", "Poke", "Poke", "Poke bowls", "Poke"), grill: t("Đồ nướng", "Grill", "Grilli", "Grill", "Grillades", "Grill"), pizza: t("Pizza", "Pizza", "Pizza", "Pizza", "Pizza", "Pizza"),
  buffet: t("Buffet", "Buffet", "Buffet", "Bufet", "Buffet", "Buffet"), vegetarian: t("Món chay", "Vegetarian", "Kasvisruoka", "Dania wegetariańskie", "Plats végétariens", "Vegetarische Gerichte"), vegan: t("Món thuần chay", "Vegan", "Vegaaninen", "Dania wegańskie", "Plats végans", "Vegane Gerichte"),
};
/** Tags that name a dish (the rest describe the place). */
export const DISH_TAGS = Object.keys(TAGS).filter((k) => !["buffet", "vegetarian", "vegan", "pizza", "grill"].includes(k));

/** Cities belong to a country (regions.ts); without one, Finland. */
export const isCity = (slug: string, region: Region = REGIONS.FI) => Object.hasOwn(region.cities, slug);
export const cityName = (slug: string, region: Region = REGIONS.FI, lang?: FoodLang) => {
  const c = region.cities[slug];
  return (lang && c?.names?.[lang]) ?? c?.name ?? slug;
};
/** "à Lyon", "au Mans", "aux Mureaux" */
const frAt = (name: string) => (/^Le /.test(name) ? `au ${name.slice(3)}` : /^Les /.test(name) ? `aux ${name.slice(4)}` : `à ${name}`);
/** "ở Tampere" / "in Tampere" / "Tampereella" / "w Warszawie" */
export function inCity(slug: string, lang: FoodLang, region: Region = REGIONS.FI) {
  const name = cityName(slug, region, lang);
  return region.cities[slug]?.in[lang] ?? { vi: `ở ${name}`, en: `in ${name}`, fi: `paikkakunnalla ${name}`, pl: name, fr: frAt(name), de: `in ${name}` }[lang];
}

/** The name of a part of a big city, and "in …" for it. */
export const districtName = (city: string, district: string, lang: FoodLang, region: Region) => region.cities[city]?.districts?.[district]?.name[lang] ?? district;
export const inDistrict = (city: string, district: string, lang: FoodLang, region: Region) => region.cities[city]?.districts?.[district]?.in[lang] ?? inCity(city, lang, region);

export function join(items: string[], lang: FoodLang) {
  const and = { vi: "và", en: "and", fi: "ja", pl: "i", fr: "et", de: "und" }[lang];
  return items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;
}
export const cuisine = (countries: string[], lang: FoodLang) => join(countries.slice(0, 3).map((c) => COUNTRIES[c].adj[lang]), lang);
