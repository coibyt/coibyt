// Polish cities of the salon directory (/salony/<service>/<place>, /salon-urody/<id>). The salons are
// in src/content/listings, made by C:\Hiep\varaaai-seo\tools\pl_select.py from Overture Maps open
// data checked on the salons' own websites.
import { loadCity } from "./load";
import type { Listing } from "./index";

export const PL_IDS = ["warszawa", "krakow", "wroclaw", "poznan", "lodz", "gdansk", "szczecin", "lublin", "bydgoszcz", "katowice", "bialystok", "rzeszow", "gdynia", "kielce", "czestochowa", "torun", "olsztyn", "bielsko-biala", "zielona-gora", "gliwice", "opole", "radom", "gorzow-wielkopolski", "sosnowiec", "koszalin", "plock", "rybnik", "nowy-sacz", "tarnow", "legnica", "tychy", "elblag", "kalisz", "jelenia-gora", "slupsk", "bytom", "siedlce", "zabrze", "leszno", "konin", "dabrowa-gornicza", "ruda-slaska", "chorzow", "walbrzych", "wloclawek", "grudziadz"] as const;
export type PlCityId = (typeof PL_IDS)[number];

/** Warsaw districts, with their own pages. */
const WARSAW_AREAS: PlCity["areas"] = {
  "srodmiescie": { name: "Śródmieście", center: [52.23, 21.013] },
  "mokotow": { name: "Mokotów", center: [52.193, 21.023] },
  "wola": { name: "Wola", center: [52.237, 20.96] },
  "ochota": { name: "Ochota", center: [52.211, 20.972] },
  "zoliborz": { name: "Żoliborz", center: [52.269, 20.985] },
  "bielany": { name: "Bielany", center: [52.285, 20.935] },
  "bemowo": { name: "Bemowo", center: [52.244, 20.912] },
  "ursynow": { name: "Ursynów", center: [52.141, 21.033] },
  "wilanow": { name: "Wilanów", center: [52.16, 21.086] },
  "praga-poludnie": { name: "Praga-Południe", center: [52.24, 21.085] },
  "praga-polnoc": { name: "Praga-Północ", center: [52.257, 21.037] },
  "targowek": { name: "Targówek", center: [52.283, 21.056] },
  "bialoleka": { name: "Białołęka", center: [52.325, 20.985] },
  "ursus": { name: "Ursus", center: [52.195, 20.884] },
  "wlochy": { name: "Włochy", center: [52.19, 20.943] },
  "wawer": { name: "Wawer", center: [52.206, 21.16] },
};

interface PlCity {
  pl: string;
  en: string;
  de?: string;
  fi?: string;
  center: [number, number];
  match: RegExp;
  areas: Record<string, { name: string; center: [number, number] }>;
  listings: Listing[];
}

export const PL_CITIES: Record<PlCityId, PlCity> = {
  "warszawa": { pl: "Warszawa", en: "Warsaw", de: "Warschau", fi: "Varsova", center: [52.2261, 21.0114], match: /(^|[\s,])(varsova|warsaw|warschau|warszawa)(?=$|[\s,])/i, areas: WARSAW_AREAS, listings: await loadCity("warszawa") },
  "krakow": { pl: "Kraków", en: "Krakow", de: "Krakau", fi: "Krakova", center: [50.0566, 19.9451], match: /(^|[\s,])(krakau|krakova|krakow|kraków)(?=$|[\s,])/i, areas: {}, listings: await loadCity("krakow") },
  "wroclaw": { pl: "Wrocław", en: "Wrocław", de: "Breslau", center: [51.1106, 17.0191], match: /(^|[\s,])(breslau|wroclaw|wrocław)(?=$|[\s,])/i, areas: {}, listings: await loadCity("wroclaw") },
  "poznan": { pl: "Poznań", en: "Poznań", de: "Posen", center: [52.4041, 16.9197], match: /(^|[\s,])(poznan|poznań)(?=$|[\s,])/i, areas: {}, listings: await loadCity("poznan") },
  "lodz": { pl: "Łódź", en: "Łódź", center: [51.7668, 19.4536], match: /(^|[\s,])(lodz|łódź)(?=$|[\s,])/i, areas: {}, listings: await loadCity("lodz") },
  "gdansk": { pl: "Gdańsk", en: "Gdańsk", de: "Danzig", center: [54.3756, 18.6028], match: /(^|[\s,])(danzig|gdansk|gdańsk)(?=$|[\s,])/i, areas: {}, listings: await loadCity("gdansk") },
  "szczecin": { pl: "Szczecin", en: "Szczecin", de: "Stettin", center: [53.4285, 14.5428], match: /(^|[\s,])(stettin|szczecin)(?=$|[\s,])/i, areas: {}, listings: await loadCity("szczecin") },
  "lublin": { pl: "Lublin", en: "Lublin", center: [51.2429, 22.5331], match: /(^|[\s,])(lublin)(?=$|[\s,])/i, areas: {}, listings: await loadCity("lublin") },
  "bydgoszcz": { pl: "Bydgoszcz", en: "Bydgoszcz", center: [53.1245, 18.004], match: /(^|[\s,])(bydgoszcz)(?=$|[\s,])/i, areas: {}, listings: await loadCity("bydgoszcz") },
  "katowice": { pl: "Katowice", en: "Katowice", center: [50.2523, 19.01], match: /(^|[\s,])(katowice)(?=$|[\s,])/i, areas: {}, listings: await loadCity("katowice") },
  "bialystok": { pl: "Białystok", en: "Białystok", center: [53.1307, 23.1508], match: /(^|[\s,])(bialystok|białystok)(?=$|[\s,])/i, areas: {}, listings: await loadCity("bialystok") },
  "rzeszow": { pl: "Rzeszów", en: "Rzeszów", center: [50.0345, 21.9991], match: /(^|[\s,])(rzeszow|rzeszów)(?=$|[\s,])/i, areas: {}, listings: await loadCity("rzeszow") },
  "gdynia": { pl: "Gdynia", en: "Gdynia", center: [54.5124, 18.5351], match: /(^|[\s,])(gdynia)(?=$|[\s,])/i, areas: {}, listings: await loadCity("gdynia") },
  "kielce": { pl: "Kielce", en: "Kielce", center: [50.875, 20.6314], match: /(^|[\s,])(kielce)(?=$|[\s,])/i, areas: {}, listings: await loadCity("kielce") },
  "czestochowa": { pl: "Częstochowa", en: "Częstochowa", center: [50.819, 19.1127], match: /(^|[\s,])(czestochowa|częstochowa)(?=$|[\s,])/i, areas: {}, listings: await loadCity("czestochowa") },
  "torun": { pl: "Toruń", en: "Toruń", center: [53.0205, 18.607], match: /(^|[\s,])(torun|toruń)(?=$|[\s,])/i, areas: {}, listings: await loadCity("torun") },
  "olsztyn": { pl: "Olsztyn", en: "Olsztyn", center: [53.7712, 20.4905], match: /(^|[\s,])(olsztyn)(?=$|[\s,])/i, areas: {}, listings: await loadCity("olsztyn") },
  "bielsko-biala": { pl: "Bielsko-Biała", en: "Bielsko-Biała", center: [49.819, 19.045], match: /(^|[\s,])(bielsko biala|bielsko-biala|bielsko-biała)(?=$|[\s,])/i, areas: {}, listings: await loadCity("bielsko-biala") },
  "zielona-gora": { pl: "Zielona Góra", en: "Zielona Góra", center: [51.941, 15.5062], match: /(^|[\s,])(zielona gora|zielona góra)(?=$|[\s,])/i, areas: {}, listings: await loadCity("zielona-gora") },
  "gliwice": { pl: "Gliwice", en: "Gliwice", center: [50.2939, 18.6668], match: /(^|[\s,])(gliwice)(?=$|[\s,])/i, areas: {}, listings: await loadCity("gliwice") },
  "opole": { pl: "Opole", en: "Opole", center: [50.6699, 17.9327], match: /(^|[\s,])(opole)(?=$|[\s,])/i, areas: {}, listings: await loadCity("opole") },
  "radom": { pl: "Radom", en: "Radom", center: [51.3972, 21.1522], match: /(^|[\s,])(radom)(?=$|[\s,])/i, areas: {}, listings: await loadCity("radom") },
  "gorzow-wielkopolski": { pl: "Gorzów Wielkopolski", en: "Gorzów Wielkopolski", center: [52.7348, 15.2374], match: /(^|[\s,])(gorzow wielkopolski|gorzów wielkopolski)(?=$|[\s,])/i, areas: {}, listings: await loadCity("gorzow-wielkopolski") },
  "sosnowiec": { pl: "Sosnowiec", en: "Sosnowiec", center: [50.2777, 19.131], match: /(^|[\s,])(sosnowiec)(?=$|[\s,])/i, areas: {}, listings: await loadCity("sosnowiec") },
  "koszalin": { pl: "Koszalin", en: "Koszalin", center: [54.1909, 16.1901], match: /(^|[\s,])(koszalin)(?=$|[\s,])/i, areas: {}, listings: await loadCity("koszalin") },
  "plock": { pl: "Płock", en: "Płock", center: [52.5425, 19.7123], match: /(^|[\s,])(plock|płock)(?=$|[\s,])/i, areas: {}, listings: await loadCity("plock") },
  "rybnik": { pl: "Rybnik", en: "Rybnik", center: [50.095, 18.5444], match: /(^|[\s,])(rybnik)(?=$|[\s,])/i, areas: {}, listings: await loadCity("rybnik") },
  "nowy-sacz": { pl: "Nowy Sącz", en: "Nowy Sącz", center: [49.6176, 20.6951], match: /(^|[\s,])(nowy sacz|nowy sącz)(?=$|[\s,])/i, areas: {}, listings: await loadCity("nowy-sacz") },
  "tarnow": { pl: "Tarnów", en: "Tarnów", center: [50.0175, 20.9891], match: /(^|[\s,])(tarnow|tarnów)(?=$|[\s,])/i, areas: {}, listings: await loadCity("tarnow") },
  "legnica": { pl: "Legnica", en: "Legnica", center: [51.2085, 16.1701], match: /(^|[\s,])(legnica)(?=$|[\s,])/i, areas: {}, listings: await loadCity("legnica") },
  "tychy": { pl: "Tychy", en: "Tychy", center: [50.1122, 18.9848], match: /(^|[\s,])(tychy)(?=$|[\s,])/i, areas: {}, listings: await loadCity("tychy") },
  "elblag": { pl: "Elbląg", en: "Elbląg", center: [54.1632, 19.4035], match: /(^|[\s,])(elblag|elbląg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("elblag") },
  "kalisz": { pl: "Kalisz", en: "Kalisz", center: [51.7516, 18.0758], match: /(^|[\s,])(kalisz)(?=$|[\s,])/i, areas: {}, listings: await loadCity("kalisz") },
  "jelenia-gora": { pl: "Jelenia Góra", en: "Jelenia Góra", center: [50.903, 15.7364], match: /(^|[\s,])(jelenia gora|jelenia góra)(?=$|[\s,])/i, areas: {}, listings: await loadCity("jelenia-gora") },
  "slupsk": { pl: "Słupsk", en: "Słupsk", center: [54.4652, 17.0296], match: /(^|[\s,])(slupsk|słupsk)(?=$|[\s,])/i, areas: {}, listings: await loadCity("slupsk") },
  "bytom": { pl: "Bytom", en: "Bytom", center: [50.3486, 18.9193], match: /(^|[\s,])(bytom)(?=$|[\s,])/i, areas: {}, listings: await loadCity("bytom") },
  "siedlce": { pl: "Siedlce", en: "Siedlce", center: [52.1691, 22.2684], match: /(^|[\s,])(siedlce)(?=$|[\s,])/i, areas: {}, listings: await loadCity("siedlce") },
  "zabrze": { pl: "Zabrze", en: "Zabrze", center: [50.3052, 18.7809], match: /(^|[\s,])(zabrze)(?=$|[\s,])/i, areas: {}, listings: await loadCity("zabrze") },
  "leszno": { pl: "Leszno", en: "Leszno", center: [51.8449, 16.5802], match: /(^|[\s,])(leszno)(?=$|[\s,])/i, areas: {}, listings: await loadCity("leszno") },
  "konin": { pl: "Konin", en: "Konin", center: [52.2281, 18.2553], match: /(^|[\s,])(konin)(?=$|[\s,])/i, areas: {}, listings: await loadCity("konin") },
  "dabrowa-gornicza": { pl: "Dąbrowa Górnicza", en: "Dąbrowa Górnicza", center: [50.3242, 19.2018], match: /(^|[\s,])(dabrowa gornicza|dąbrowa górnicza)(?=$|[\s,])/i, areas: {}, listings: await loadCity("dabrowa-gornicza") },
  "ruda-slaska": { pl: "Ruda Śląska", en: "Ruda Śląska", center: [50.2851, 18.8668], match: /(^|[\s,])(ruda slaska|ruda śląska)(?=$|[\s,])/i, areas: {}, listings: await loadCity("ruda-slaska") },
  "chorzow": { pl: "Chorzów", en: "Chorzów", center: [50.298, 18.9528], match: /(^|[\s,])(chorzow|chorzów)(?=$|[\s,])/i, areas: {}, listings: await loadCity("chorzow") },
  "walbrzych": { pl: "Wałbrzych", en: "Wałbrzych", center: [50.7954, 16.2822], match: /(^|[\s,])(walbrzych|wałbrzych)(?=$|[\s,])/i, areas: {}, listings: await loadCity("walbrzych") },
  "wloclawek": { pl: "Włocławek", en: "Włocławek", center: [52.6501, 19.0616], match: /(^|[\s,])(wloclawek|włocławek)(?=$|[\s,])/i, areas: {}, listings: await loadCity("wloclawek") },
  "grudziadz": { pl: "Grudziądz", en: "Grudziądz", center: [53.49, 18.7505], match: /(^|[\s,])(grudziadz|grudziądz)(?=$|[\s,])/i, areas: {}, listings: await loadCity("grudziadz") },
};
