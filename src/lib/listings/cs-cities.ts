// Czech cities of the salon directory (/salony-krasy/<service>/<place>, /salon-krasy/<id>). The salons are
// in src/content/listings, made by C:\Hiep\varaaai-seo\tools\cs_select.py from Overture Maps open
// data checked on the salons' own websites.
import { loadCity } from "./load";
import type { Listing } from "./index";

export const CZ_IDS = ["praha", "brno", "ostrava", "plzen", "liberec", "olomouc", "ceske-budejovice", "hradec-kralove", "usti-nad-labem", "pardubice", "zlin", "havirov", "kladno", "most", "opava", "jihlava", "frydek-mistek", "teplice", "karlovy-vary", "karvina", "chomutov", "decin", "mlada-boleslav", "jablonec-nad-nisou", "prostejov", "prerov", "ceska-lipa", "trebic", "trinec", "tabor", "znojmo", "pribram", "kolin", "pisek", "kromeriz", "sumperk", "vsetin", "breclav", "uherske-hradiste", "litomerice", "novy-jicin", "chrudim", "klatovy", "kutna-hora", "beroun", "melnik", "nachod", "jindrichuv-hradec", "zdar-nad-sazavou", "vyskov", "blansko", "valasske-mezirici", "ricany"] as const;
export type CzCityId = (typeof CZ_IDS)[number];

/** Prague 1 to 10, by postal code, with their own pages. */
const PRAGUE_AREAS: CzCity["areas"] = {
  "praha-1": { cs: "Praha 1", en: "Prague 1", center: [50.0875, 14.4213] },
  "praha-2": { cs: "Praha 2", en: "Prague 2", center: [50.075, 14.436] },
  "praha-3": { cs: "Praha 3", en: "Prague 3", center: [50.084, 14.46] },
  "praha-4": { cs: "Praha 4", en: "Prague 4", center: [50.04, 14.448] },
  "praha-5": { cs: "Praha 5", en: "Prague 5", center: [50.066, 14.388] },
  "praha-6": { cs: "Praha 6", en: "Prague 6", center: [50.1, 14.375] },
  "praha-7": { cs: "Praha 7", en: "Prague 7", center: [50.101, 14.433] },
  "praha-8": { cs: "Praha 8", en: "Prague 8", center: [50.12, 14.46] },
  "praha-9": { cs: "Praha 9", en: "Prague 9", center: [50.112, 14.53] },
  "praha-10": { cs: "Praha 10", en: "Prague 10", center: [50.068, 14.5] },
};

interface CzCity {
  cs: string;
  en: string;
  de?: string;
  fi?: string;
  pl?: string;
  center: [number, number];
  match: RegExp;
  areas: Record<string, { cs: string; en: string; center: [number, number] }>;
  listings: Listing[];
}

export const CZ_CITIES: Record<CzCityId, CzCity> = {
  "praha": { cs: "Praha", en: "Prague", de: "Prag", fi: "Praha", pl: "Praga", center: [50.078, 14.4407], match: /(^|[\s,])(prag|prague|praha)(?=$|[\s,])/i, areas: PRAGUE_AREAS, listings: await loadCity("praha") },
  "brno": { cs: "Brno", en: "Brno", de: "Brünn", center: [49.2004, 16.6025], match: /(^|[\s,])(brno|brünn)(?=$|[\s,])/i, areas: {}, listings: await loadCity("brno") },
  "ostrava": { cs: "Ostrava", en: "Ostrava", pl: "Ostrawa", center: [49.8342, 18.2679], match: /(^|[\s,])(ostrava|ostrawa)(?=$|[\s,])/i, areas: {}, listings: await loadCity("ostrava") },
  "plzen": { cs: "Plzeň", en: "Pilsen", de: "Pilsen", pl: "Pilzno", center: [49.7457, 13.3777], match: /(^|[\s,])(pilsen|pilzno|plzen|plzeň)(?=$|[\s,])/i, areas: {}, listings: await loadCity("plzen") },
  "liberec": { cs: "Liberec", en: "Liberec", de: "Liberec", center: [50.7677, 15.057], match: /(^|[\s,])(liberec)(?=$|[\s,])/i, areas: {}, listings: await loadCity("liberec") },
  "olomouc": { cs: "Olomouc", en: "Olomouc", de: "Olmütz", pl: "Ołomuniec", center: [49.5925, 17.2502], match: /(^|[\s,])(olmütz|olomouc|ołomuniec)(?=$|[\s,])/i, areas: {}, listings: await loadCity("olomouc") },
  "ceske-budejovice": { cs: "České Budějovice", en: "České Budějovice", de: "Budweis", pl: "Czeskie Budziejowice", center: [48.9769, 14.4741], match: /(^|[\s,])(budweis|ceske budejovice|czeskie budziejowice|české budějovice)(?=$|[\s,])/i, areas: {}, listings: await loadCity("ceske-budejovice") },
  "hradec-kralove": { cs: "Hradec Králové", en: "Hradec Králové", center: [50.2107, 15.8274], match: /(^|[\s,])(hradec kralove|hradec králové)(?=$|[\s,])/i, areas: {}, listings: await loadCity("hradec-kralove") },
  "usti-nad-labem": { cs: "Ústí nad Labem", en: "Ústí nad Labem", center: [50.6646, 14.0322], match: /(^|[\s,])(usti nad labem|ústí nad labem)(?=$|[\s,])/i, areas: {}, listings: await loadCity("usti-nad-labem") },
  "pardubice": { cs: "Pardubice", en: "Pardubice", center: [50.0362, 15.7735], match: /(^|[\s,])(pardubice)(?=$|[\s,])/i, areas: {}, listings: await loadCity("pardubice") },
  "zlin": { cs: "Zlín", en: "Zlín", center: [49.2234, 17.665], match: /(^|[\s,])(zlin|zlín)(?=$|[\s,])/i, areas: {}, listings: await loadCity("zlin") },
  "havirov": { cs: "Havířov", en: "Havířov", center: [49.7776, 18.4345], match: /(^|[\s,])(havirov|havířov)(?=$|[\s,])/i, areas: {}, listings: await loadCity("havirov") },
  "kladno": { cs: "Kladno", en: "Kladno", center: [50.1445, 14.1017], match: /(^|[\s,])(kladno)(?=$|[\s,])/i, areas: {}, listings: await loadCity("kladno") },
  "most": { cs: "Most", en: "Most", center: [50.5004, 13.6419], match: /(^|[\s,])(most)(?=$|[\s,])/i, areas: {}, listings: await loadCity("most") },
  "opava": { cs: "Opava", en: "Opava", center: [49.938, 17.8983], match: /(^|[\s,])(opava)(?=$|[\s,])/i, areas: {}, listings: await loadCity("opava") },
  "jihlava": { cs: "Jihlava", en: "Jihlava", center: [49.3967, 15.5891], match: /(^|[\s,])(jihlava)(?=$|[\s,])/i, areas: {}, listings: await loadCity("jihlava") },
  "frydek-mistek": { cs: "Frýdek-Místek", en: "Frýdek-Místek", center: [49.6811, 18.3472], match: /(^|[\s,])(frydek mistek|frydek-mistek|frýdek-místek)(?=$|[\s,])/i, areas: {}, listings: await loadCity("frydek-mistek") },
  "teplice": { cs: "Teplice", en: "Teplice", center: [50.6413, 13.8273], match: /(^|[\s,])(teplice)(?=$|[\s,])/i, areas: {}, listings: await loadCity("teplice") },
  "karlovy-vary": { cs: "Karlovy Vary", en: "Karlovy Vary", de: "Karlsbad", pl: "Karlowe Wary", center: [50.2293, 12.8611], match: /(^|[\s,])(karlovy vary|karlowe wary|karlsbad)(?=$|[\s,])/i, areas: {}, listings: await loadCity("karlovy-vary") },
  "karvina": { cs: "Karviná", en: "Karviná", center: [49.8565, 18.5444], match: /(^|[\s,])(karvina|karviná)(?=$|[\s,])/i, areas: {}, listings: await loadCity("karvina") },
  "chomutov": { cs: "Chomutov", en: "Chomutov", center: [50.4606, 13.4184], match: /(^|[\s,])(chomutov)(?=$|[\s,])/i, areas: {}, listings: await loadCity("chomutov") },
  "decin": { cs: "Děčín", en: "Děčín", center: [50.7777, 14.2106], match: /(^|[\s,])(decin|děčín)(?=$|[\s,])/i, areas: {}, listings: await loadCity("decin") },
  "mlada-boleslav": { cs: "Mladá Boleslav", en: "Mladá Boleslav", center: [50.4198, 14.9084], match: /(^|[\s,])(mlada boleslav|mladá boleslav)(?=$|[\s,])/i, areas: {}, listings: await loadCity("mlada-boleslav") },
  "jablonec-nad-nisou": { cs: "Jablonec nad Nisou", en: "Jablonec nad Nisou", center: [50.724, 15.1697], match: /(^|[\s,])(jablonec nad nisou)(?=$|[\s,])/i, areas: {}, listings: await loadCity("jablonec-nad-nisou") },
  "prostejov": { cs: "Prostějov", en: "Prostějov", center: [49.4751, 17.1073], match: /(^|[\s,])(prostejov|prostějov)(?=$|[\s,])/i, areas: {}, listings: await loadCity("prostejov") },
  "prerov": { cs: "Přerov", en: "Přerov", center: [49.4552, 17.4471], match: /(^|[\s,])(prerov|přerov)(?=$|[\s,])/i, areas: {}, listings: await loadCity("prerov") },
  "ceska-lipa": { cs: "Česká Lípa", en: "Česká Lípa", center: [50.6859, 14.5363], match: /(^|[\s,])(ceska lipa|česká lípa)(?=$|[\s,])/i, areas: {}, listings: await loadCity("ceska-lipa") },
  "trebic": { cs: "Třebíč", en: "Třebíč", center: [49.219, 15.8815], match: /(^|[\s,])(trebic|třebíč)(?=$|[\s,])/i, areas: {}, listings: await loadCity("trebic") },
  "trinec": { cs: "Třinec", en: "Třinec", center: [49.6791, 18.6706], match: /(^|[\s,])(trinec|třinec)(?=$|[\s,])/i, areas: {}, listings: await loadCity("trinec") },
  "tabor": { cs: "Tábor", en: "Tábor", center: [49.4125, 14.6711], match: /(^|[\s,])(tabor|tábor)(?=$|[\s,])/i, areas: {}, listings: await loadCity("tabor") },
  "znojmo": { cs: "Znojmo", en: "Znojmo", center: [48.8554, 16.0488], match: /(^|[\s,])(znojmo)(?=$|[\s,])/i, areas: {}, listings: await loadCity("znojmo") },
  "pribram": { cs: "Příbram", en: "Příbram", center: [49.6889, 14.0071], match: /(^|[\s,])(pribram|příbram)(?=$|[\s,])/i, areas: {}, listings: await loadCity("pribram") },
  "kolin": { cs: "Kolín", en: "Kolín", center: [50.0272, 15.2001], match: /(^|[\s,])(kolin|kolín)(?=$|[\s,])/i, areas: {}, listings: await loadCity("kolin") },
  "pisek": { cs: "Písek", en: "Písek", center: [49.3059, 14.1471], match: /(^|[\s,])(pisek|písek)(?=$|[\s,])/i, areas: {}, listings: await loadCity("pisek") },
  "kromeriz": { cs: "Kroměříž", en: "Kroměříž", center: [49.2972, 17.3922], match: /(^|[\s,])(kromeriz|kroměříž)(?=$|[\s,])/i, areas: {}, listings: await loadCity("kromeriz") },
  "sumperk": { cs: "Šumperk", en: "Šumperk", center: [49.9652, 16.9703], match: /(^|[\s,])(sumperk|šumperk)(?=$|[\s,])/i, areas: {}, listings: await loadCity("sumperk") },
  "vsetin": { cs: "Vsetín", en: "Vsetín", center: [49.3373, 17.9918], match: /(^|[\s,])(vsetin|vsetín)(?=$|[\s,])/i, areas: {}, listings: await loadCity("vsetin") },
  "breclav": { cs: "Břeclav", en: "Břeclav", center: [48.7564, 16.8895], match: /(^|[\s,])(breclav|břeclav)(?=$|[\s,])/i, areas: {}, listings: await loadCity("breclav") },
  "uherske-hradiste": { cs: "Uherské Hradiště", en: "Uherské Hradiště", center: [49.069, 17.4588], match: /(^|[\s,])(uherske hradiste|uherské hradiště)(?=$|[\s,])/i, areas: {}, listings: await loadCity("uherske-hradiste") },
  "litomerice": { cs: "Litoměřice", en: "Litoměřice", center: [50.5364, 14.1315], match: /(^|[\s,])(litomerice|litoměřice)(?=$|[\s,])/i, areas: {}, listings: await loadCity("litomerice") },
  "novy-jicin": { cs: "Nový Jičín", en: "Nový Jičín", center: [49.5938, 18.0118], match: /(^|[\s,])(novy jicin|nový jičín)(?=$|[\s,])/i, areas: {}, listings: await loadCity("novy-jicin") },
  "chrudim": { cs: "Chrudim", en: "Chrudim", center: [49.9479, 15.7953], match: /(^|[\s,])(chrudim)(?=$|[\s,])/i, areas: {}, listings: await loadCity("chrudim") },
  "klatovy": { cs: "Klatovy", en: "Klatovy", center: [49.3925, 13.2952], match: /(^|[\s,])(klatovy)(?=$|[\s,])/i, areas: {}, listings: await loadCity("klatovy") },
  "kutna-hora": { cs: "Kutná Hora", en: "Kutná Hora", center: [49.9509, 15.2696], match: /(^|[\s,])(kutna hora|kutná hora)(?=$|[\s,])/i, areas: {}, listings: await loadCity("kutna-hora") },
  "beroun": { cs: "Beroun", en: "Beroun", center: [49.9627, 14.072], match: /(^|[\s,])(beroun)(?=$|[\s,])/i, areas: {}, listings: await loadCity("beroun") },
  "melnik": { cs: "Mělník", en: "Mělník", center: [50.3495, 14.483], match: /(^|[\s,])(melnik|mělník)(?=$|[\s,])/i, areas: {}, listings: await loadCity("melnik") },
  "nachod": { cs: "Náchod", en: "Náchod", center: [50.4151, 16.1601], match: /(^|[\s,])(nachod|náchod)(?=$|[\s,])/i, areas: {}, listings: await loadCity("nachod") },
  "jindrichuv-hradec": { cs: "Jindřichův Hradec", en: "Jindřichův Hradec", center: [49.1467, 15.0026], match: /(^|[\s,])(jindrichuv hradec|jindřichův hradec)(?=$|[\s,])/i, areas: {}, listings: await loadCity("jindrichuv-hradec") },
  "zdar-nad-sazavou": { cs: "Žďár nad Sázavou", en: "Žďár nad Sázavou", center: [49.5619, 15.9399], match: /(^|[\s,])(zdar nad sazavou|žďár nad sázavou)(?=$|[\s,])/i, areas: {}, listings: await loadCity("zdar-nad-sazavou") },
  "vyskov": { cs: "Vyškov", en: "Vyškov", center: [49.2777, 17.0], match: /(^|[\s,])(vyskov|vyškov)(?=$|[\s,])/i, areas: {}, listings: await loadCity("vyskov") },
  "blansko": { cs: "Blansko", en: "Blansko", center: [49.3638, 16.6436], match: /(^|[\s,])(blansko)(?=$|[\s,])/i, areas: {}, listings: await loadCity("blansko") },
  "valasske-mezirici": { cs: "Valašské Meziříčí", en: "Valašské Meziříčí", center: [49.4752, 17.9722], match: /(^|[\s,])(valasske mezirici|valašské meziříčí)(?=$|[\s,])/i, areas: {}, listings: await loadCity("valasske-mezirici") },
  "ricany": { cs: "Říčany", en: "Říčany", center: [49.9961, 14.6724], match: /(^|[\s,])(ricany|říčany)(?=$|[\s,])/i, areas: {}, listings: await loadCity("ricany") },
};
