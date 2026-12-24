import type { Lang, Text3 } from "./types";

const t = (vi: string, en: string, fi: string): Text3 => ({ vi, en, fi });

/** Each kitchen: its name, the adjective ("vietnamilainen") and its name in its own script. */
export const COUNTRIES: Record<string, { name: Text3; adj: Text3; own: string }> = {
  vietnam: { name: t("Việt Nam", "Vietnam", "Vietnam"), adj: t("Việt Nam", "Vietnamese", "vietnamilainen"), own: "Việt Nam" },
  thailand: { name: t("Thái Lan", "Thailand", "Thaimaa"), adj: t("Thái Lan", "Thai", "thaimaalainen"), own: "ไทย" },
  china: { name: t("Trung Quốc", "China", "Kiina"), adj: t("Trung Hoa", "Chinese", "kiinalainen"), own: "中国" },
  japan: { name: t("Nhật Bản", "Japan", "Japani"), adj: t("Nhật Bản", "Japanese", "japanilainen"), own: "日本" },
  korea: { name: t("Hàn Quốc", "Korea", "Korea"), adj: t("Hàn Quốc", "Korean", "korealainen"), own: "한국" },
  nepal: { name: t("Nepal", "Nepal", "Nepal"), adj: t("Nepal", "Nepalese", "nepalilainen"), own: "नेपाल" },
  india: { name: t("Ấn Độ", "India", "Intia"), adj: t("Ấn Độ", "Indian", "intialainen"), own: "भारत" },
  philippines: { name: t("Philippines", "Philippines", "Filippiinit"), adj: t("Philippines", "Filipino", "filippiiniläinen"), own: "Pilipinas" },
  malaysia: { name: t("Malaysia", "Malaysia", "Malesia"), adj: t("Malaysia", "Malaysian", "malesialainen"), own: "Malaysia" },
  indonesia: { name: t("Indonesia", "Indonesia", "Indonesia"), adj: t("Indonesia", "Indonesian", "indonesialainen"), own: "Indonesia" },
  taiwan: { name: t("Đài Loan", "Taiwan", "Taiwan"), adj: t("Đài Loan", "Taiwanese", "taiwanilainen"), own: "臺灣" },
  laos: { name: t("Lào", "Laos", "Laos"), adj: t("Lào", "Lao", "laosilainen"), own: "ລາວ" },
  afghanistan: { name: t("Afghanistan", "Afghanistan", "Afganistan"), adj: t("Afghanistan", "Afghan", "afganistanilainen"), own: "افغانستان" },
  pakistan: { name: t("Pakistan", "Pakistan", "Pakistan"), adj: t("Pakistan", "Pakistani", "pakistanilainen"), own: "پاکستان" },
  bangladesh: { name: t("Bangladesh", "Bangladesh", "Bangladesh"), adj: t("Bangladesh", "Bangladeshi", "bangladeshilainen"), own: "বাংলাদেশ" },
  uzbekistan: { name: t("Uzbekistan", "Uzbekistan", "Uzbekistan"), adj: t("Uzbekistan", "Uzbek", "uzbekistanilainen"), own: "Oʻzbekiston" },
  // OpenStreetMap only says "Asian".
  asian: { name: t("Châu Á tổng hợp", "Mixed Asian", "Aasialainen"), adj: t("châu Á", "Asian", "aasialainen"), own: "Asia" },
};

export const TAGS: Record<string, Text3> = {
  sushi: t("Sushi", "Sushi", "Sushi"), pho: t("Phở", "Pho", "Pho"), ramen: t("Ramen", "Ramen", "Ramen"), noodles: t("Mì, bún", "Noodles", "Nuudelit"),
  curry: t("Cà ri", "Curry", "Curry"), dumplings: t("Há cảo, gyoza", "Dumplings", "Dumplingit"), "pad-thai": t("Pad thai", "Pad thai", "Pad thai"), "tom-yum": t("Tom yum", "Tom yum", "Tom yum"),
  "banh-mi": t("Bánh mì", "Bánh mì", "Banh mi"), bun: t("Bún", "Rice noodle bowls", "Bun-riisinuudelit"), "bun-cha": t("Bún chả", "Bún chả", "Bun cha"), "summer-rolls": t("Gỏi cuốn", "Summer rolls", "Kesärullat"),
  "korean-bbq": t("Nướng Hàn Quốc", "Korean BBQ", "Korealainen BBQ"), "fried-chicken": t("Gà rán", "Fried chicken", "Friteerattu kana"), bibimbap: t("Bibimbap", "Bibimbap", "Bibimbap"), kimchi: t("Kimchi", "Kimchi", "Kimchi"),
  hotpot: t("Lẩu", "Hot pot", "Hot pot"), sichuan: t("Món Tứ Xuyên", "Sichuan", "Sichuanilainen"), "peking-duck": t("Vịt Bắc Kinh", "Peking duck", "Pekingin ankka"), "dim-sum": t("Dim sum", "Dim sum", "Dim sum"),
  momo: t("Momo", "Momo", "Momo"), tandoori: t("Tandoori", "Tandoori", "Tandoori"), naan: t("Bánh naan", "Naan", "Naan"), biryani: t("Biryani", "Biryani", "Biryani"),
  donburi: t("Cơm donburi", "Donburi", "Donburi"), udon: t("Udon", "Udon", "Udon"), teriyaki: t("Teriyaki", "Teriyaki", "Teriyaki"), bento: t("Bento", "Bento", "Bento"), wok: t("Món xào chảo", "Wok", "Wok"),
  "bubble-tea": t("Trà sữa trân châu", "Bubble tea", "Kuplatee"), poke: t("Poke", "Poke", "Poke"), grill: t("Đồ nướng", "Grill", "Grilli"), pizza: t("Pizza", "Pizza", "Pizza"),
  buffet: t("Buffet", "Buffet", "Buffet"), vegetarian: t("Món chay", "Vegetarian", "Kasvisruoka"), vegan: t("Món thuần chay", "Vegan", "Vegaaninen"),
};
/** Tags that name a dish (the rest describe the place). */
export const DISH_TAGS = Object.keys(TAGS).filter((k) => !["buffet", "vegetarian", "vegan", "pizza", "grill"].includes(k));

/** Municipality slug → name, and "in …" in Finnish. */
const CITIES: Record<string, string> = Object.fromEntries(
  `Helsinki Helsingissä|Tampere Tampereella|Espoo Espoossa|Vantaa Vantaalla|Turku Turussa|Oulu Oulussa|Jyväskylä Jyväskylässä|Vaasa Vaasassa|Lahti Lahdessa|Joensuu Joensuussa|Hyvinkää Hyvinkäällä|Kuopio Kuopiossa|Hämeenlinna Hämeenlinnassa|Lappeenranta Lappeenrannassa|Rovaniemi Rovaniemellä|Pietarsaari Pietarsaaressa|Kouvola Kouvolassa|Kerava Keravalla|Seinäjoki Seinäjoella|Raahe Raahessa|Riihimäki Riihimäellä|Porvoo Porvoossa|Maarianhamina Maarianhaminassa|Kotka Kotkassa|Salo Salossa|Vihti Vihdissä|Tuusula Tuusulassa|Mikkeli Mikkelissä|Rauma Raumalla|Nurmijärvi Nurmijärvellä|Kajaani Kajaanissa|Kirkkonummi Kirkkonummella|Kokkola Kokkolassa|Savonlinna Savonlinnassa|Lohja Lohjalla|Loimaa Loimaalla|Mäntsälä Mäntsälässä|Naantali Naantalissa|Tornio Torniossa|Jämsä Jämsässä|Kaarina Kaarinassa|Loviisa Loviisassa|Lieto Liedossa|Ilomantsi Ilomantsissa|Äänekoski Äänekoskella|Nokia Nokialla|Hollola Hollolassa|Parainen Paraisilla|Sotkamo Sotkamossa|Heinola Heinolassa|Raasepori Raaseporissa|Siilinjärvi Siilinjärvellä|Kempele Kempeleessä|Pirkkala Pirkkalassa|Sipoo Sipoossa|Kuhmo Kuhmossa|Orimattila Orimattilassa|Hanko Hangossa|Hämeenkyrö Hämeenkyrössä|Lempäälä Lempäälässä|Raisio Raisiossa|Forssa Forssassa|Hamina Haminassa|Kalajoki Kalajoella|Pori Porissa|Kittilä Kittilässä|Karkkila Karkkilassa|Laukaa Laukaassa|Akaa Akaassa|Kauniainen Kauniaisissa|Liminka Limingassa|Keuruu Keuruulla|Iisalmi Iisalmessa|Enontekiö Enontekiöllä|Pälkäne Pälkäneellä|Ähtäri Ähtärissä|Sastamala Sastamalassa|Kangasala Kangasalla|Lumparland Lumparlandissa|Sievi Sievissä|Kauhava Kauhavalla|Ii Iissä|Alajärvi Alajärvellä|Uusikaarlepyy Uudessakaarlepyyssä|Mynämäki Mynämäellä|Varkaus Varkaudessa|Järvenpää Järvenpäässä|Uusikaupunki Uudessakaupungissa|Janakkala Janakkalassa|Kauhajoki Kauhajoella|Taipalsaari Taipalsaarella|Kolari Kolarissa|Lieksa Lieksassa|Ylivieska Ylivieskassa|Jomala Jomalassa|Maalahti Maalahdessa|Imatra Imatralla|Valkeakoski Valkeakoskella|Närpiö Närpiössä|Alavus Alavudella|Asikkala Asikkalassa|Aura Aurassa|Eura Eurassa|Eurajoki Eurajoella|Finström Finströmissä|Haapajärvi Haapajärvellä|Haapavesi Haapavedellä|Hankasalmi Hankasalmella|Hattula Hattulassa|Huittinen Huittisissa|Iitti Iitissä|Ikaalinen Ikaalisissa|Ilmajoki Ilmajoella|Inari Inarissa|Isojoki Isojoella|Isokyrö Isossakyrössä|Jokioinen Jokioisissa|Joroinen Joroisissa|Joutsa Joutsassa|Kangasniemi Kangasniemellä|Kannus Kannuksessa|Karvia Karviassa|Kaustinen Kaustisella|Kemi Kemissä|Keminmaa Keminmaassa|Kitee Kiteellä|Kiuruvesi Kiuruvedellä|Kivijärvi Kivijärvellä|Konnevesi Konnevedellä|Korsnäs Korsnäsissä|Kruunupyy Kruunupyyssä|Kuortane Kuortaneella|Kurikka Kurikassa|Kuusamo Kuusamossa|Kyyjärvi Kyyjärvellä|Laitila Laitilassa|Lappajärvi Lappajärvellä|Lapua Lapualla|Lemland Lemlandissa|Liperi Liperissä|Loppi Lopella|Luhanka Luhangassa|Masku Maskussa|Muhos Muhoksella|Muonio Muoniossa|Mustasaari Mustasaaressa|Muurame Muuramessa|Mänttä-Vilppula Mänttä-Vilppulassa|Mäntyharju Mäntyharjulla|Nakkila Nakkilassa|Nivala Nivalassa|Nurmes Nurmeksessa|Orivesi Orivedellä|Oulainen Oulaisissa|Outokumpu Outokummussa|Paimio Paimiossa|Parikkala Parikkalassa|Parkano Parkanossa|Pedersöre Pedersöressä|Pello Pellossa|Pieksämäki Pieksämäellä|Pihtipudas Pihtiputaalla|Pudasjärvi Pudasjärvellä|Rantasalmi Rantasalmella|Rautalampi Rautalammilla|Rautavaara Rautavaarassa|Ristijärvi Ristijärvellä|Ruovesi Ruovedellä|Rääkkylä Rääkkylässä|Saarijärvi Saarijärvellä|Siikalatva Siikalatvalla|Simo Simossa|Sodankylä Sodankylässä|Suomussalmi Suomussalmella|Suonenjoki Suonenjoella|Sysmä Sysmässä|Teuva Teuvalla|Tohmajärvi Tohmajärvellä|Vaala Vaalassa|Vesanto Vesannolla|Viitasaari Viitasaarella|Virolahti Virolahdella|Virrat Virroilla|Vöyri Vöyrissä|Ylöjärvi Ylöjärvellä|Humppila Humppilassa|Leppävirta Leppävirralla|Posio Posiolla|Harjavalta Harjavallassa`
    .split("|")
    .map((x) => [x.split(" ")[0].toLowerCase().replace(/[äå]/g, "a").replace(/ö/g, "o"), x]),
);
export const isCity = (slug: string) => slug in CITIES;
export const CITY_SLUGS = Object.keys(CITIES);
export const cityName = (slug: string) => CITIES[slug]?.split(" ")[0] ?? slug;
/** "ở Tampere" / "in Tampere" / "Tampereella" */
export const inCity = (slug: string, lang: Lang) => (lang === "fi" ? (CITIES[slug]?.split(" ")[1] ?? cityName(slug)) : `${lang === "vi" ? "ở" : "in"} ${cityName(slug)}`);

export function join(items: string[], lang: Lang) {
  const and = { vi: "và", en: "and", fi: "ja" }[lang];
  return items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;
}
export const cuisine = (countries: string[], lang: Lang) => join(countries.slice(0, 3).map((c) => COUNTRIES[c].adj[lang]), lang);
