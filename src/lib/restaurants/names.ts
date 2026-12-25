import { REGIONS, type Region } from "./regions";
import type { FoodLang, FoodText } from "./types";

const t = (vi: string, en: string, fi: string, pl: string, fr: string, de: string, cs: string): FoodText => ({ vi, en, fi, pl, fr, de, cs });

/** Each kitchen: its name, the adjective ("vietnamilainen"; Polish, French, German and Czech in the feminine: "wietnamska", "vietnamienne", "vietnamesische", "vietnamská") and its name in its own script. */
export const COUNTRIES: Record<string, { name: FoodText; adj: FoodText; own: string }> = {
  vietnam: { name: t("Việt Nam", "Vietnam", "Vietnam", "Wietnam", "Vietnam", "Vietnam", "Vietnam"), adj: t("Việt Nam", "Vietnamese", "vietnamilainen", "wietnamska", "vietnamienne", "vietnamesische", "vietnamská"), own: "Việt Nam" },
  thailand: { name: t("Thái Lan", "Thailand", "Thaimaa", "Tajlandia", "Thaïlande", "Thailand", "Thajsko"), adj: t("Thái Lan", "Thai", "thaimaalainen", "tajska", "thaïlandaise", "thailändische", "thajská"), own: "ไทย" },
  china: { name: t("Trung Quốc", "China", "Kiina", "Chiny", "Chine", "China", "Čína"), adj: t("Trung Hoa", "Chinese", "kiinalainen", "chińska", "chinoise", "chinesische", "čínská"), own: "中国" },
  japan: { name: t("Nhật Bản", "Japan", "Japani", "Japonia", "Japon", "Japan", "Japonsko"), adj: t("Nhật Bản", "Japanese", "japanilainen", "japońska", "japonaise", "japanische", "japonská"), own: "日本" },
  korea: { name: t("Hàn Quốc", "Korea", "Korea", "Korea", "Corée", "Korea", "Korea"), adj: t("Hàn Quốc", "Korean", "korealainen", "koreańska", "coréenne", "koreanische", "korejská"), own: "한국" },
  nepal: { name: t("Nepal", "Nepal", "Nepal", "Nepal", "Népal", "Nepal", "Nepál"), adj: t("Nepal", "Nepalese", "nepalilainen", "nepalska", "népalaise", "nepalesische", "nepálská"), own: "नेपाल" },
  india: { name: t("Ấn Độ", "India", "Intia", "Indie", "Inde", "Indien", "Indie"), adj: t("Ấn Độ", "Indian", "intialainen", "indyjska", "indienne", "indische", "indická"), own: "भारत" },
  philippines: { name: t("Philippines", "Philippines", "Filippiinit", "Filipiny", "Philippines", "Philippinen", "Filipíny"), adj: t("Philippines", "Filipino", "filippiiniläinen", "filipińska", "philippine", "philippinische", "filipínská"), own: "Pilipinas" },
  malaysia: { name: t("Malaysia", "Malaysia", "Malesia", "Malezja", "Malaisie", "Malaysia", "Malajsie"), adj: t("Malaysia", "Malaysian", "malesialainen", "malezyjska", "malaisienne", "malaysische", "malajsijská"), own: "Malaysia" },
  indonesia: { name: t("Indonesia", "Indonesia", "Indonesia", "Indonezja", "Indonésie", "Indonesien", "Indonésie"), adj: t("Indonesia", "Indonesian", "indonesialainen", "indonezyjska", "indonésienne", "indonesische", "indonéská"), own: "Indonesia" },
  taiwan: { name: t("Đài Loan", "Taiwan", "Taiwan", "Tajwan", "Taïwan", "Taiwan", "Tchaj-wan"), adj: t("Đài Loan", "Taiwanese", "taiwanilainen", "tajwańska", "taïwanaise", "taiwanische", "tchajwanská"), own: "臺灣" },
  laos: { name: t("Lào", "Laos", "Laos", "Laos", "Laos", "Laos", "Laos"), adj: t("Lào", "Lao", "laosilainen", "laotańska", "laotienne", "laotische", "laoská"), own: "ລາວ" },
  afghanistan: { name: t("Afghanistan", "Afghanistan", "Afganistan", "Afganistan", "Afghanistan", "Afghanistan", "Afghánistán"), adj: t("Afghanistan", "Afghan", "afganistanilainen", "afgańska", "afghane", "afghanische", "afghánská"), own: "افغانستان" },
  pakistan: { name: t("Pakistan", "Pakistan", "Pakistan", "Pakistan", "Pakistan", "Pakistan", "Pákistán"), adj: t("Pakistan", "Pakistani", "pakistanilainen", "pakistańska", "pakistanaise", "pakistanische", "pákistánská"), own: "پاکستان" },
  bangladesh: { name: t("Bangladesh", "Bangladesh", "Bangladesh", "Bangladesz", "Bangladesh", "Bangladesch", "Bangladéš"), adj: t("Bangladesh", "Bangladeshi", "bangladeshilainen", "banglijska", "bangladaise", "bangladeschische", "bangladéšská"), own: "বাংলাদেশ" },
  uzbekistan: { name: t("Uzbekistan", "Uzbekistan", "Uzbekistan", "Uzbekistan", "Ouzbékistan", "Usbekistan", "Uzbekistán"), adj: t("Uzbekistan", "Uzbek", "uzbekistanilainen", "uzbecka", "ouzbèke", "usbekische", "uzbecká"), own: "Oʻzbekiston" },
  cambodia: { name: t("Campuchia", "Cambodia", "Kambodža", "Kambodża", "Cambodge", "Kambodscha", "Kambodža"), adj: t("Campuchia", "Cambodian", "kambodžalainen", "kambodżańska", "cambodgienne", "kambodschanische", "kambodžská"), own: "កម្ពុជា" },
  srilanka: { name: t("Sri Lanka", "Sri Lanka", "Sri Lanka", "Sri Lanka", "Sri Lanka", "Sri Lanka", "Srí Lanka"), adj: t("Sri Lanka", "Sri Lankan", "srilankalainen", "lankijska", "sri-lankaise", "sri-lankische", "srílanská"), own: "ශ්‍රී ලංකාව" },
  // Only in the part about foreign food in Vietnam (vietnam.ts).
  italy: { name: t("Ý", "Italy", "Italia", "Włochy", "Italie", "Italien", "Itálie"), adj: t("Ý", "Italian", "italialainen", "włoska", "italienne", "italienische", "italská"), own: "Italia" },
  france: { name: t("Pháp", "France", "Ranska", "Francja", "France", "Frankreich", "Francie"), adj: t("Pháp", "French", "ranskalainen", "francuska", "française", "französische", "francouzská"), own: "France" },
  usa: { name: t("Mỹ", "USA", "Yhdysvallat", "USA", "États-Unis", "USA", "USA"), adj: t("Mỹ", "American", "amerikkalainen", "amerykańska", "américaine", "amerikanische", "americká"), own: "USA" },
  mexico: { name: t("Mexico", "Mexico", "Meksiko", "Meksyk", "Mexique", "Mexiko", "Mexiko"), adj: t("Mexico", "Mexican", "meksikolainen", "meksykańska", "mexicaine", "mexikanische", "mexická"), own: "México" },
  germany: { name: t("Đức", "Germany", "Saksa", "Niemcy", "Allemagne", "Deutschland", "Německo"), adj: t("Đức", "German", "saksalainen", "niemiecka", "allemande", "deutsche", "německá"), own: "Deutschland" },
  spain: { name: t("Tây Ban Nha", "Spain", "Espanja", "Hiszpania", "Espagne", "Spanien", "Španělsko"), adj: t("Tây Ban Nha", "Spanish", "espanjalainen", "hiszpańska", "espagnole", "spanische", "španělská"), own: "España" },
  turkey: { name: t("Thổ Nhĩ Kỳ, kebab", "Turkey and kebab", "Turkki", "Turcja", "Turquie", "Türkei", "Turecko"), adj: t("Thổ Nhĩ Kỳ và kebab", "Turkish and kebab", "turkkilainen", "turecka", "turque", "türkische", "turecká"), own: "Türkiye" },
  middleeast: { name: t("Trung Đông", "Middle East", "Lähi-itä", "Bliski Wschód", "Moyen-Orient", "Naher Osten", "Blízký východ"), adj: t("Trung Đông", "Middle Eastern", "lähi-idän", "bliskowschodnia", "moyen-orientale", "nahöstliche", "blízkovýchodní"), own: "الشرق الأوسط" },
  russia: { name: t("Nga", "Russia", "Venäjä", "Rosja", "Russie", "Russland", "Rusko"), adj: t("Nga", "Russian", "venäläinen", "rosyjska", "russe", "russische", "ruská"), own: "Россия" },
  greece: { name: t("Hy Lạp", "Greece", "Kreikka", "Grecja", "Grèce", "Griechenland", "Řecko"), adj: t("Hy Lạp", "Greek", "kreikkalainen", "grecka", "grecque", "griechische", "řecká"), own: "Ελλάδα" },
  brazil: { name: t("Brazil", "Brazil", "Brasilia", "Brazylia", "Brésil", "Brasilien", "Brazílie"), adj: t("Brazil", "Brazilian", "brasilialainen", "brazylijska", "brésilienne", "brasilianische", "brazilská"), own: "Brasil" },
  argentina: { name: t("Argentina", "Argentina", "Argentiina", "Argentyna", "Argentine", "Argentinien", "Argentina"), adj: t("Argentina", "Argentine", "argentiinalainen", "argentyńska", "argentine", "argentinische", "argentinská"), own: "Argentina" },
  britain: { name: t("Anh và Ireland", "Britain and Ireland", "Britannia ja Irlanti", "Wielka Brytania i Irlandia", "Royaume-Uni et Irlande", "Großbritannien und Irland", "Británie a Irsko"), adj: t("Anh và Ireland", "British and Irish", "brittiläinen ja irlantilainen", "brytyjska i irlandzka", "britannique et irlandaise", "britische und irische", "britská a irská"), own: "Britain" },
  singapore: { name: t("Singapore", "Singapore", "Singapore", "Singapur", "Singapour", "Singapur", "Singapur"), adj: t("Singapore", "Singaporean", "singaporelainen", "singapurska", "singapourienne", "singapurische", "singapurská"), own: "Singapura" },
  europe: { name: t("Âu, bít tết", "European and steak", "Eurooppa", "Europa", "Europe", "Europa", "Evropa"), adj: t("Âu", "European", "eurooppalainen", "europejska", "européenne", "europäische", "evropská"), own: "Europa" },
  // OpenStreetMap only says "Asian".
  asian: { name: t("Châu Á tổng hợp", "Mixed Asian", "Aasialainen", "Kuchnia mieszana", "Cuisines mélangées", "Asiatisch gemischt", "Smíšená asijská kuchyně"), adj: t("châu Á", "Asian", "aasialainen", "azjatycka", "asiatique", "asiatische", "asijská"), own: "Asia" },
};

export const TAGS: Record<string, FoodText> = {
  sushi: t("Sushi", "Sushi", "Sushi", "Sushi", "Sushis", "Sushi", "Sushi"), pho: t("Phở", "Pho", "Pho", "Pho", "Pho", "Pho", "Pho"), ramen: t("Ramen", "Ramen", "Ramen", "Ramen", "Ramen", "Ramen", "Ramen"), noodles: t("Mì, bún", "Noodles", "Nuudelit", "Makarony", "Nouilles", "Nudelgerichte", "Nudle"),
  curry: t("Cà ri", "Curry", "Curry", "Curry", "Curry", "Curry", "Kari"), dumplings: t("Há cảo, gyoza", "Dumplings", "Dumplingit", "Pierożki, gyoza", "Raviolis, gyozas", "Teigtaschen, Gyoza", "Knedlíčky, gyoza"), "pad-thai": t("Pad thai", "Pad thai", "Pad thai", "Pad thai", "Pad thaï", "Pad thai", "Pad thai"), "tom-yum": t("Tom yum", "Tom yum", "Tom yum", "Tom yum", "Tom yum", "Tom yum", "Tom yum"),
  "banh-mi": t("Bánh mì", "Bánh mì", "Banh mi", "Bánh mì", "Banh mi", "Bánh mì", "Bánh mì"), bun: t("Bún", "Rice noodle bowls", "Bun-riisinuudelit", "Miski bún z makaronem ryżowym", "Bo bun", "Reisnudel-Bowls", "Bún, misky s rýžovými nudlemi"), "bun-cha": t("Bún chả", "Bún chả", "Bun cha", "Bún chả", "Bún chả", "Bún chả", "Bún chả"), "summer-rolls": t("Gỏi cuốn", "Summer rolls", "Kesärullat", "Świeże sajgonki", "Rouleaux de printemps", "Sommerrollen", "Čerstvé závitky"),
  "korean-bbq": t("Nướng Hàn Quốc", "Korean BBQ", "Korealainen BBQ", "Koreańskie BBQ", "Barbecue coréen", "Korean BBQ", "Korejské BBQ"), "fried-chicken": t("Gà rán", "Fried chicken", "Friteerattu kana", "Smażony kurczak", "Poulet frit", "Fried Chicken", "Smažené kuře"), bibimbap: t("Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap"), kimchi: t("Kimchi", "Kimchi", "Kimchi", "Kimchi", "Kimchi", "Kimchi", "Kimči"),
  hotpot: t("Lẩu", "Hot pot", "Hot pot", "Hot pot", "Fondue asiatique", "Hot pot", "Hot pot"), sichuan: t("Món Tứ Xuyên", "Sichuan", "Sichuanilainen", "Dania syczuańskie", "Plats du Sichuan", "Sichuan-Küche", "Sečuánská jídla"), "peking-duck": t("Vịt Bắc Kinh", "Peking duck", "Pekingin ankka", "Kaczka po pekińsku", "Canard laqué", "Pekingente", "Pekingská kachna"), "dim-sum": t("Dim sum", "Dim sum", "Dim sum", "Dim sum", "Dim sum", "Dim sum", "Dim sum"),
  momo: t("Momo", "Momo", "Momo", "Momo", "Momos", "Momo", "Momo"), tandoori: t("Tandoori", "Tandoori", "Tandoori", "Tandoori", "Tandoori", "Tandoori", "Tandoori"), naan: t("Bánh naan", "Naan", "Naan", "Naan", "Naans", "Naan", "Naan"), biryani: t("Biryani", "Biryani", "Biryani", "Biryani", "Biryani", "Biryani", "Biryani"),
  donburi: t("Cơm donburi", "Donburi", "Donburi", "Donburi", "Donburi", "Donburi", "Donburi"), udon: t("Udon", "Udon", "Udon", "Udon", "Udon", "Udon", "Udon"), teriyaki: t("Teriyaki", "Teriyaki", "Teriyaki", "Teriyaki", "Teriyaki", "Teriyaki", "Teriyaki"), bento: t("Bento", "Bento", "Bento", "Bento", "Bento", "Bento", "Bento"), wok: t("Món xào chảo", "Wok", "Wok", "Dania z woka", "Plats au wok", "Wok-Gerichte", "Jídla z woku"),
  "bubble-tea": t("Trà sữa trân châu", "Bubble tea", "Kuplatee", "Bubble tea", "Bubble tea", "Bubble tea", "Bubble tea"), poke: t("Poke", "Poke", "Poke", "Poke", "Poke bowls", "Poke", "Poke"), grill: t("Đồ nướng", "Grill", "Grilli", "Grill", "Grillades", "Grill", "Gril"), pizza: t("Pizza", "Pizza", "Pizza", "Pizza", "Pizza", "Pizza", "Pizza"),
  buffet: t("Buffet", "Buffet", "Buffet", "Bufet", "Buffet", "Buffet", "Bufet"), vegetarian: t("Món chay", "Vegetarian", "Kasvisruoka", "Dania wegetariańskie", "Plats végétariens", "Vegetarische Gerichte", "Vegetariánská jídla"), vegan: t("Món thuần chay", "Vegan", "Vegaaninen", "Dania wegańskie", "Plats végans", "Vegane Gerichte", "Veganská jídla"),
  pasta: t("Mì Ý", "Pasta", "Pasta", "Makarony", "Pâtes", "Pasta", "Těstoviny"), steak: t("Bít tết", "Steak", "Pihvit", "Steki", "Steaks", "Steak", "Steaky"), burger: t("Burger", "Burgers", "Burgerit", "Burgery", "Burgers", "Burger", "Burgery"), tacos: t("Tacos", "Tacos", "Tacot", "Tacos", "Tacos", "Tacos", "Tacos"), tapas: t("Tapas", "Tapas", "Tapas", "Tapas", "Tapas", "Tapas", "Tapas"), kebab: t("Kebab", "Kebab", "Kebab", "Kebab", "Kebab", "Kebab", "Kebab"), seafood: t("Hải sản", "Seafood", "Merenelävät", "Owoce morza", "Fruits de mer", "Meeresfrüchte", "Mořské plody"),
  "running-sushi": t("Sushi băng chuyền", "Running sushi", "Running sushi", "Running sushi", "Sushis sur tapis roulant", "Running Sushi", "Running sushi"),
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
  return region.cities[slug]?.in[lang] ?? { vi: `ở ${name}`, en: `in ${name}`, fi: `paikkakunnalla ${name}`, pl: name, fr: frAt(name), de: `in ${name}`, cs: `${name}` }[lang];
}

/** The name of a part of a big city, and "in …" for it. */
export const districtName = (city: string, district: string, lang: FoodLang, region: Region) => region.cities[city]?.districts?.[district]?.name[lang] ?? district;
export const inDistrict = (city: string, district: string, lang: FoodLang, region: Region) => region.cities[city]?.districts?.[district]?.in[lang] ?? inCity(city, lang, region);

export function join(items: string[], lang: FoodLang) {
  const and = { vi: "và", en: "and", fi: "ja", pl: "i", fr: "et", de: "und", cs: "a" }[lang];
  return items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;
}
export const cuisine = (countries: string[], lang: FoodLang) => join(countries.slice(0, 3).map((c) => COUNTRIES[c].adj[lang]), lang);
