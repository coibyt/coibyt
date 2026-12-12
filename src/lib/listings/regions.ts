import type { Country, Lang } from "./index";

export const COUNTRY_NAME: Record<Country, Record<Lang, string>> = {
  FI: { fi: "Suomi", en: "Finland", vi: "Phần Lan", de: "Finnland", pl: "Finlandia" },
  VN: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam", de: "Vietnam", pl: "Wietnam" },
  DE: { fi: "Saksa", en: "Germany", vi: "Đức", de: "Deutschland", pl: "Niemcy" },
  PL: { fi: "Puola", en: "Poland", vi: "Ba Lan", de: "Polen", pl: "Polska" },
};

// Which province, region or state each directory city belongs to, for the area
// chooser (location-picker.tsx). Names as used in the country itself. Vietnamese
// provinces are the familiar ones from before the 2025 mergers, which the salons'
// addresses still use. Cities not listed here are a region of their own (Hà Nội, Berlin …).
const CITIES: Record<string, string[]> = {
  // Finland
  Uusimaa: ["helsinki", "espoo", "vantaa", "porvoo", "jarvenpaa", "hyvinkaa", "lohja", "kerava", "kirkkonummi", "tuusula", "nurmijarvi", "vihti"],
  Pirkanmaa: ["tampere", "nokia", "ylojarvi", "kangasala", "sastamala"],
  "Varsinais-Suomi": ["turku", "salo", "raisio"],
  "Pohjois-Pohjanmaa": ["oulu"],
  "Päijät-Häme": ["lahti"],
  "Pohjois-Savo": ["kuopio", "iisalmi"],
  "Keski-Suomi": ["jyvaskyla"],
  Satakunta: ["pori", "rauma"],
  "Kanta-Häme": ["hameenlinna", "riihimaki", "forssa"],
  Lappi: ["rovaniemi", "kemi", "tornio"],
  "Pohjois-Karjala": ["joensuu"],
  "Etelä-Pohjanmaa": ["seinajoki"],
  Pohjanmaa: ["vaasa"],
  "Keski-Pohjanmaa": ["kokkola"],
  Kymenlaakso: ["kouvola", "kotka"],
  "Etelä-Karjala": ["lappeenranta", "imatra"],
  "Etelä-Savo": ["mikkeli", "savonlinna"],
  Kainuu: ["kajaani"],
  // Vietnam
  "Bà Rịa – Vũng Tàu": ["vung-tau", "ba-ria"],
  "Khánh Hòa": ["nha-trang"],
  "Đồng Nai": ["bien-hoa", "long-khanh"],
  "Bình Dương": ["thu-dau-mot", "di-an", "thuan-an"],
  "Lâm Đồng": ["da-lat", "bao-loc"],
  "Kiên Giang": ["phu-quoc", "rach-gia"],
  "Quảng Nam": ["hoi-an"],
  "Quảng Ninh": ["ha-long"],
  "Bình Định": ["quy-nhon"],
  "Bình Thuận": ["phan-thiet"],
  "Phú Yên": ["tuy-hoa"],
  "An Giang": ["long-xuyen"],
  "Tiền Giang": ["my-tho"],
  "Nghệ An": ["vinh"],
  "Đắk Lắk": ["buon-ma-thuot"],
  "Gia Lai": ["pleiku"],
  "Phú Thọ": ["viet-tri"],
  "Vĩnh Phúc": ["vinh-yen"],
  "Ninh Thuận": ["phan-rang"],
  "Đồng Tháp": ["cao-lanh"],
  // Germany
  Bayern: ["muenchen", "nuernberg", "augsburg", "regensburg", "wuerzburg"],
  "Nordrhein-Westfalen": ["koeln", "duesseldorf", "essen", "dortmund", "duisburg", "bonn", "wuppertal", "bochum", "bielefeld", "muenster", "aachen", "moenchengladbach", "krefeld"],
  Hessen: ["frankfurt", "wiesbaden", "kassel", "darmstadt"],
  "Baden-Württemberg": ["stuttgart", "mannheim", "karlsruhe", "freiburg", "heidelberg"],
  Sachsen: ["leipzig", "dresden", "chemnitz"],
  Niedersachsen: ["hannover", "braunschweig"],
  "Schleswig-Holstein": ["kiel", "luebeck"],
  "Rheinland-Pfalz": ["mainz"],
  Saarland: ["saarbruecken"],
  "Sachsen-Anhalt": ["magdeburg"],
  Thüringen: ["erfurt"],
  Brandenburg: ["potsdam"],
  "Mecklenburg-Vorpommern": ["rostock"],
  // Poland
  Mazowieckie: ["warszawa", "radom", "plock", "siedlce"],
  Małopolskie: ["krakow", "tarnow", "nowy-sacz"],
  Dolnośląskie: ["wroclaw", "legnica", "jelenia-gora", "walbrzych"],
  Wielkopolskie: ["poznan", "kalisz", "leszno", "konin"],
  Łódzkie: ["lodz"],
  Pomorskie: ["gdansk", "gdynia", "slupsk"],
  Zachodniopomorskie: ["szczecin", "koszalin"],
  Lubelskie: ["lublin"],
  "Kujawsko-Pomorskie": ["bydgoszcz", "torun", "wloclawek", "grudziadz"],
  Śląskie: ["katowice", "czestochowa", "bielsko-biala", "gliwice", "sosnowiec", "rybnik", "tychy", "bytom", "zabrze", "dabrowa-gornicza", "ruda-slaska", "chorzow"],
  Podlaskie: ["bialystok"],
  Podkarpackie: ["rzeszow"],
  Świętokrzyskie: ["kielce"],
  "Warmińsko-Mazurskie": ["olsztyn", "elblag"],
  Lubuskie: ["zielona-gora", "gorzow-wielkopolski"],
  Opolskie: ["opole"],
};

/** City slug → region name. */
export const REGION_OF = new Map(Object.entries(CITIES).flatMap(([region, cities]) => cities.map((c) => [c, region] as const)));
