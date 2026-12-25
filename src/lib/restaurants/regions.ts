// The countries of the Asian restaurant guide. Finland came first and keeps its addresses
// (/asian-restaurants/<city>); every other country has its own part: /asian-restaurants/poland/…
//
// To add a country: an entry here (and its language in FoodLang, types.ts; TypeScript then lists
// every text that is missing), its holidays, and src/content/restaurants/<code>/<city>.json with
// ids "<code>-<slug>-<city>" (small towns: towns.ts). The rest (pages, map, sitemap, llms.txt, forms) follows by itself.
import { AU_CITIES, auTimeZone } from "./australia";
import { CZ_CITIES } from "./czechia";
import { FR_CITIES } from "./france";
import { DE_CITIES } from "./germany";
import { australianHoliday, czechHoliday, finnishHoliday, frenchHoliday, germanHoliday, polishHoliday, vietnameseHoliday } from "./holidays";
import type { FoodLang } from "./types";
import { VN_BASE, VN_CITIES } from "./vietnam";

export type RegionId = "FI" | "PL" | "FR" | "DE" | "CZ" | "AU" | "VN";

export interface City {
  name: string;
  /** Where a language has its own name for the city. */
  names?: Partial<Record<FoodLang, string>>;
  /** "in …" where the language inflects names; the others get "in <name>". */
  in: Partial<Record<FoodLang, string>>;
  /** A big city's own parts with a page each (/<city>/<district>); a restaurant names its part in `district`. */
  districts?: Record<string, { name: Partial<Record<FoodLang, string>>; in: Partial<Record<FoodLang, string>> }>;
  /** A small town shares its data file with others (towns.ts); without it the city has "<code>/<city>.json". */
  file?: string;
}

export interface Region {
  id: RegionId;
  /** Address part after /asian-restaurants; "" for Finland. */
  path: string;
  /** The whole address of a part outside /asian-restaurants, because it isn't about Asian food (Vietnam: vietnam.ts). */
  base?: string;
  /** Has pages of restaurants with halal food (…/halal). */
  halal?: boolean;
  /** Start of every restaurant id; "" for Finland. */
  prefix: string;
  /** The country's own language first. A page exists in these; other visitors get English. */
  langs: FoodLang[];
  currency: string;
  /** A function where the time differs within the country; `area` as in `holiday`. */
  timeZone: string | ((area?: string) => string);
  /** `area` is there for countries whose holidays differ by region: a small town's data file ("d67"), or a big city's slug. */
  holiday: (iso: string, area?: string) => boolean;
  postcode: RegExp;
  name: Record<FoodLang, string>;
  in: Record<FoodLang, string>;
  cities: Record<string, City>;
  /** One data file per city (Finland: one file for the country). */
  cityFiles: boolean;
  /** Has its own lunch pages (/asian-restaurants/<country>/lunch). */
  lunch: boolean;
  /** Which restaurant pages search engines may list: one with hours or a phone number ("any"), with
   * hours and a phone number or street address ("contact"), or only where the website was read ("read"). */
  index: "any" | "contact" | "read";
  /** The day the OpenStreetMap data and the websites were read. */
  day: string;
  center: [number, number];
  /** No restaurants yet: the country has no /asian-restaurants pages, only its part of the grocery guide. */
  soon?: boolean;
}

const FI_CITIES: Record<string, City> = Object.fromEntries(
  `Helsinki Helsingissä|Tampere Tampereella|Espoo Espoossa|Vantaa Vantaalla|Turku Turussa|Oulu Oulussa|Jyväskylä Jyväskylässä|Vaasa Vaasassa|Lahti Lahdessa|Joensuu Joensuussa|Hyvinkää Hyvinkäällä|Kuopio Kuopiossa|Hämeenlinna Hämeenlinnassa|Lappeenranta Lappeenrannassa|Rovaniemi Rovaniemellä|Pietarsaari Pietarsaaressa|Kouvola Kouvolassa|Kerava Keravalla|Seinäjoki Seinäjoella|Raahe Raahessa|Riihimäki Riihimäellä|Porvoo Porvoossa|Maarianhamina Maarianhaminassa|Kotka Kotkassa|Salo Salossa|Vihti Vihdissä|Tuusula Tuusulassa|Mikkeli Mikkelissä|Rauma Raumalla|Nurmijärvi Nurmijärvellä|Kajaani Kajaanissa|Kirkkonummi Kirkkonummella|Kokkola Kokkolassa|Savonlinna Savonlinnassa|Lohja Lohjalla|Loimaa Loimaalla|Mäntsälä Mäntsälässä|Naantali Naantalissa|Tornio Torniossa|Jämsä Jämsässä|Kaarina Kaarinassa|Loviisa Loviisassa|Lieto Liedossa|Ilomantsi Ilomantsissa|Äänekoski Äänekoskella|Nokia Nokialla|Hollola Hollolassa|Parainen Paraisilla|Sotkamo Sotkamossa|Heinola Heinolassa|Raasepori Raaseporissa|Siilinjärvi Siilinjärvellä|Kempele Kempeleessä|Pirkkala Pirkkalassa|Sipoo Sipoossa|Kuhmo Kuhmossa|Orimattila Orimattilassa|Hanko Hangossa|Hämeenkyrö Hämeenkyrössä|Lempäälä Lempäälässä|Raisio Raisiossa|Forssa Forssassa|Hamina Haminassa|Kalajoki Kalajoella|Pori Porissa|Kittilä Kittilässä|Karkkila Karkkilassa|Laukaa Laukaassa|Akaa Akaassa|Kauniainen Kauniaisissa|Liminka Limingassa|Keuruu Keuruulla|Iisalmi Iisalmessa|Enontekiö Enontekiöllä|Pälkäne Pälkäneellä|Ähtäri Ähtärissä|Sastamala Sastamalassa|Kangasala Kangasalla|Lumparland Lumparlandissa|Sievi Sievissä|Kauhava Kauhavalla|Ii Iissä|Alajärvi Alajärvellä|Uusikaarlepyy Uudessakaarlepyyssä|Mynämäki Mynämäellä|Varkaus Varkaudessa|Järvenpää Järvenpäässä|Uusikaupunki Uudessakaupungissa|Janakkala Janakkalassa|Kauhajoki Kauhajoella|Taipalsaari Taipalsaarella|Kolari Kolarissa|Lieksa Lieksassa|Ylivieska Ylivieskassa|Jomala Jomalassa|Maalahti Maalahdessa|Imatra Imatralla|Valkeakoski Valkeakoskella|Närpiö Närpiössä|Alavus Alavudella|Asikkala Asikkalassa|Aura Aurassa|Eura Eurassa|Eurajoki Eurajoella|Finström Finströmissä|Haapajärvi Haapajärvellä|Haapavesi Haapavedellä|Hankasalmi Hankasalmella|Hattula Hattulassa|Huittinen Huittisissa|Iitti Iitissä|Ikaalinen Ikaalisissa|Ilmajoki Ilmajoella|Inari Inarissa|Isojoki Isojoella|Isokyrö Isossakyrössä|Jokioinen Jokioisissa|Joroinen Joroisissa|Joutsa Joutsassa|Kangasniemi Kangasniemellä|Kannus Kannuksessa|Karvia Karviassa|Kaustinen Kaustisella|Kemi Kemissä|Keminmaa Keminmaassa|Kitee Kiteellä|Kiuruvesi Kiuruvedellä|Kivijärvi Kivijärvellä|Konnevesi Konnevedellä|Korsnäs Korsnäsissä|Kruunupyy Kruunupyyssä|Kuortane Kuortaneella|Kurikka Kurikassa|Kuusamo Kuusamossa|Kyyjärvi Kyyjärvellä|Laitila Laitilassa|Lappajärvi Lappajärvellä|Lapua Lapualla|Lemland Lemlandissa|Liperi Liperissä|Loppi Lopella|Luhanka Luhangassa|Masku Maskussa|Muhos Muhoksella|Muonio Muoniossa|Mustasaari Mustasaaressa|Muurame Muuramessa|Mänttä-Vilppula Mänttä-Vilppulassa|Mäntyharju Mäntyharjulla|Nakkila Nakkilassa|Nivala Nivalassa|Nurmes Nurmeksessa|Orivesi Orivedellä|Oulainen Oulaisissa|Outokumpu Outokummussa|Paimio Paimiossa|Parikkala Parikkalassa|Parkano Parkanossa|Pedersöre Pedersöressä|Pello Pellossa|Pieksämäki Pieksämäellä|Pihtipudas Pihtiputaalla|Pudasjärvi Pudasjärvellä|Rantasalmi Rantasalmella|Rautalampi Rautalammilla|Rautavaara Rautavaarassa|Ristijärvi Ristijärvellä|Ruovesi Ruovedellä|Rääkkylä Rääkkylässä|Saarijärvi Saarijärvellä|Siikalatva Siikalatvalla|Simo Simossa|Sodankylä Sodankylässä|Suomussalmi Suomussalmella|Suonenjoki Suonenjoella|Sysmä Sysmässä|Teuva Teuvalla|Tohmajärvi Tohmajärvellä|Vaala Vaalassa|Vesanto Vesannolla|Viitasaari Viitasaarella|Virolahti Virolahdella|Virrat Virroilla|Vöyri Vöyrissä|Ylöjärvi Ylöjärvellä|Humppila Humppilassa|Leppävirta Leppävirralla|Posio Posiolla|Harjavalta Harjavallassa`
    .split("|")
    .map((x) => [x.split(" ")[0].toLowerCase().replace(/[äå]/g, "a").replace(/ö/g, "o"), { name: x.split(" ")[0], in: { fi: x.split(" ")[1] } }]),
);

export const REGIONS: Record<RegionId, Region> = {
  FI: {
    id: "FI", path: "", prefix: "", langs: ["fi", "en", "vi"], currency: "EUR", timeZone: "Europe/Helsinki", holiday: finnishHoliday, postcode: /\b\d{5}\b/,
    name: { vi: "Phần Lan", en: "Finland", fi: "Suomi", pl: "Finlandia", fr: "Finlande", de: "Finnland", cs: "Finsko" }, in: { vi: "ở Phần Lan", en: "in Finland", fi: "Suomessa", pl: "w Finlandii", fr: "en Finlande", de: "in Finnland", cs: "ve Finsku" },
    cities: FI_CITIES, cityFiles: false, lunch: false, index: "any", day: "2026-12-24", center: [62.5, 25.5],
  },
  PL: {
    id: "PL", path: "poland", prefix: "pl-", langs: ["pl", "en", "vi", "fi"], currency: "PLN", timeZone: "Europe/Warsaw", holiday: polishHoliday, postcode: /\b\d{2}-\d{3}\b/,
    name: { vi: "Ba Lan", en: "Poland", fi: "Puola", pl: "Polska", fr: "Pologne", de: "Polen", cs: "Polsko" }, in: { vi: "ở Ba Lan", en: "in Poland", fi: "Puolassa", pl: "w Polsce", fr: "en Pologne", de: "in Polen", cs: "v Polsku" },
    cities: {
      warszawa: { name: "Warszawa", names: { en: "Warsaw", fi: "Varsova" }, in: { pl: "w Warszawie", fi: "Varsovassa" } },
      wroclaw: { name: "Wrocław", in: { pl: "we Wrocławiu", fi: "Wrocławissa" } },
      krakow: { name: "Kraków", names: { fi: "Krakova" }, in: { pl: "w Krakowie", fi: "Krakovassa" } },
      gdansk: { name: "Gdańsk", in: { pl: "w Gdańsku", fi: "Gdańskissa" } },
      lodz: { name: "Łódź", in: { pl: "w Łodzi", fi: "Łódźissa" } },
      poznan: { name: "Poznań", in: { pl: "w Poznaniu", fi: "Poznańissa" } },
      katowice: { name: "Katowice", in: { pl: "w Katowicach", fi: "Katowicessa" } },
      szczecin: { name: "Szczecin", in: { pl: "w Szczecinie", fi: "Szczecinissä" } },
    },
    cityFiles: true, lunch: true, index: "contact", day: "2026-12-24", center: [52.1, 19.4],
  },
  FR: {
    id: "FR", path: "france", prefix: "fr-", langs: ["fr", "en", "vi"], currency: "EUR", timeZone: "Europe/Paris", holiday: frenchHoliday, postcode: /\b\d{5}\b/,
    name: { vi: "Pháp", en: "France", fi: "Ranska", pl: "Francja", fr: "France", de: "Frankreich", cs: "Francie" }, in: { vi: "ở Pháp", en: "in France", fi: "Ranskassa", pl: "we Francji", fr: "en France", de: "in Frankreich", cs: "ve Francii" },
    cities: FR_CITIES, cityFiles: true, lunch: false, index: "read", day: "2026-12-24", center: [46.6, 2.4],
  },
  DE: {
    id: "DE", path: "germany", prefix: "de-", langs: ["de", "en", "vi"], currency: "EUR", timeZone: "Europe/Berlin", holiday: germanHoliday, postcode: /\b\d{5}\b/,
    name: { vi: "Đức", en: "Germany", fi: "Saksa", pl: "Niemcy", fr: "Allemagne", de: "Deutschland", cs: "Německo" }, in: { vi: "ở Đức", en: "in Germany", fi: "Saksassa", pl: "w Niemczech", fr: "en Allemagne", de: "in Deutschland", cs: "v Německu" },
    cities: DE_CITIES, cityFiles: true, lunch: true, index: "read", day: "2026-12-24", center: [51.2, 10.4],
  },
  CZ: {
    id: "CZ", path: "czechia", prefix: "cz-", langs: ["cs", "en", "vi"], currency: "CZK", timeZone: "Europe/Prague", holiday: czechHoliday, postcode: /\b\d{3} \d{2}\b/,
    name: { vi: "Séc", en: "Czech Republic", fi: "Tšekki", pl: "Czechy", fr: "Tchéquie", de: "Tschechien", cs: "Česko" }, in: { vi: "ở Séc", en: "in the Czech Republic", fi: "Tšekissä", pl: "w Czechach", fr: "en Tchéquie", de: "in Tschechien", cs: "v Česku" },
    cities: CZ_CITIES, cityFiles: true, lunch: true, index: "contact", day: "2026-12-24", center: [49.8, 15.5],
  },
  AU: {
    id: "AU", path: "australia", prefix: "au-", langs: ["en", "vi"], currency: "AUD", timeZone: auTimeZone, holiday: australianHoliday, postcode: /\b\d{4}$/,
    name: { vi: "Úc", en: "Australia", fi: "Australia", pl: "Australia", fr: "Australie", de: "Australien", cs: "Austrálie" }, in: { vi: "ở Úc", en: "in Australia", fi: "Australiassa", pl: "w Australii", fr: "en Australie", de: "in Australien", cs: "v Austrálii" },
    cities: AU_CITIES, cityFiles: true, lunch: true, index: "read", day: "2026-12-25", center: [-27.5, 134.5],
  },
  VN: {
    id: "VN", path: "vietnam", base: VN_BASE, halal: true, prefix: "vn-", langs: ["en", "vi"], currency: "VND", timeZone: "Asia/Ho_Chi_Minh", holiday: vietnameseHoliday, postcode: /\b\d{5}$/,
    name: { vi: "Việt Nam", en: "Vietnam", fi: "Vietnam", pl: "Wietnam", fr: "Vietnam", de: "Vietnam", cs: "Vietnam" }, in: { vi: "tại Việt Nam", en: "in Vietnam", fi: "Vietnamissa", pl: "w Wietnamie", fr: "au Vietnam", de: "in Vietnam", cs: "ve Vietnamu" },
    cities: VN_CITIES, cityFiles: true, lunch: false, index: "read", day: "2026-12-25", center: [16.2, 107.2],
  },
};
/** The countries with restaurant pages. */
export const REGION_LIST = Object.values(REGIONS).filter((r) => !r.soon);
export const regionByPath = (path: string) => REGION_LIST.find((r) => r.path && r.path === path) ?? null;
/** The countries of the Asian guide itself. */
export const ASIAN_REGIONS = REGION_LIST.filter((r) => !r.base);
/** The country of a restaurant, from its id. */
export const regionOf = (id: string) => REGION_LIST.find((r) => r.prefix && id.startsWith(r.prefix)) ?? REGIONS.FI;
/** The page's language: the visitor's when the country's part is written in it, else English. */
export const foodLangIn = (locale: string, region: Region): FoodLang => region.langs.find((l) => l === locale) ?? "en";
