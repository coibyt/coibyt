// German cities of the salon directory (/salons/<service>/<place>, /studio/<id>). The salons are
// in src/content/listings, made by C:\Hiep\varaaai-seo\tools\de_select.py from Overture Maps open
// data checked on the salons' own websites.
import { loadCity } from "./load";
import type { Listing } from "./index";

export const DE_IDS = ["berlin", "hamburg", "muenchen", "koeln", "frankfurt", "duesseldorf", "stuttgart", "leipzig", "dresden", "bremen", "hannover", "nuernberg", "essen", "dortmund", "mannheim", "karlsruhe", "wiesbaden", "augsburg", "duisburg", "bonn", "wuppertal", "bochum", "bielefeld", "muenster", "chemnitz", "aachen", "moenchengladbach", "freiburg", "braunschweig", "kassel", "krefeld", "mainz", "saarbruecken", "magdeburg", "kiel", "luebeck", "erfurt", "regensburg", "potsdam", "heidelberg", "rostock", "darmstadt", "wuerzburg"] as const;
export type DeCityId = (typeof DE_IDS)[number];

/** Berlin districts, with their own pages. */
const BERLIN_AREAS: DeCity["areas"] = {
  "berlin-mitte": { name: "Mitte", center: [52.5235, 13.401] },
  "prenzlauer-berg": { name: "Prenzlauer Berg", center: [52.539, 13.4242] },
  "friedrichshain": { name: "Friedrichshain", center: [52.515, 13.454] },
  "kreuzberg": { name: "Kreuzberg", center: [52.498, 13.403] },
  "neukoelln": { name: "Neukölln", center: [52.481, 13.435] },
  "charlottenburg": { name: "Charlottenburg", center: [52.516, 13.304] },
  "wilmersdorf": { name: "Wilmersdorf", center: [52.487, 13.32] },
  "schoeneberg": { name: "Schöneberg", center: [52.484, 13.353] },
  "moabit": { name: "Moabit", center: [52.529, 13.342] },
  "wedding": { name: "Wedding", center: [52.549, 13.359] },
  "steglitz": { name: "Steglitz", center: [52.457, 13.322] },
  "tempelhof": { name: "Tempelhof", center: [52.466, 13.385] },
  "spandau": { name: "Spandau", center: [52.536, 13.2] },
  "lichtenberg": { name: "Lichtenberg", center: [52.515, 13.499] },
  "pankow": { name: "Pankow", center: [52.569, 13.402] },
};

interface DeCity {
  de: string;
  en: string;
  center: [number, number];
  match: RegExp;
  areas: Record<string, { name: string; center: [number, number] }>;
  listings: Listing[];
}

export const DE_CITIES: Record<DeCityId, DeCity> = {
  "berlin": { de: "Berlin", en: "Berlin", center: [52.507, 13.3899], match: /(^|[\s,])(berlin)(?=$|[\s,])/i, areas: BERLIN_AREAS, listings: await loadCity("berlin") },
  "hamburg": { de: "Hamburg", en: "Hamburg", center: [53.5689, 9.9919], match: /(^|[\s,])(hamburg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("hamburg") },
  "muenchen": { de: "München", en: "Munich", center: [48.1384, 11.5697], match: /(^|[\s,])(muenchen|munich|münchen)(?=$|[\s,])/i, areas: {}, listings: await loadCity("muenchen") },
  "koeln": { de: "Köln", en: "Cologne", center: [50.938, 6.9514], match: /(^|[\s,])(cologne|koeln|köln)(?=$|[\s,])/i, areas: {}, listings: await loadCity("koeln") },
  "frankfurt": { de: "Frankfurt", en: "Frankfurt", center: [50.1158, 8.678], match: /(^|[\s,])(frankfurt|frankfurt am main)(?=$|[\s,])/i, areas: {}, listings: await loadCity("frankfurt") },
  "duesseldorf": { de: "Düsseldorf", en: "Düsseldorf", center: [51.2244, 6.7854], match: /(^|[\s,])(duesseldorf|düsseldorf)(?=$|[\s,])/i, areas: {}, listings: await loadCity("duesseldorf") },
  "stuttgart": { de: "Stuttgart", en: "Stuttgart", center: [48.7758, 9.175], match: /(^|[\s,])(stuttgart)(?=$|[\s,])/i, areas: {}, listings: await loadCity("stuttgart") },
  "leipzig": { de: "Leipzig", en: "Leipzig", center: [51.3381, 12.372], match: /(^|[\s,])(leipzig)(?=$|[\s,])/i, areas: {}, listings: await loadCity("leipzig") },
  "dresden": { de: "Dresden", en: "Dresden", center: [51.0523, 13.7502], match: /(^|[\s,])(dresden)(?=$|[\s,])/i, areas: {}, listings: await loadCity("dresden") },
  "bremen": { de: "Bremen", en: "Bremen", center: [53.0791, 8.8103], match: /(^|[\s,])(bremen)(?=$|[\s,])/i, areas: {}, listings: await loadCity("bremen") },
  "hannover": { de: "Hannover", en: "Hanover", center: [52.375, 9.7419], match: /(^|[\s,])(hannover|hanover)(?=$|[\s,])/i, areas: {}, listings: await loadCity("hannover") },
  "nuernberg": { de: "Nürnberg", en: "Nuremberg", center: [49.4498, 11.0773], match: /(^|[\s,])(nuernberg|nuremberg|nürnberg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("nuernberg") },
  "essen": { de: "Essen", en: "Essen", center: [51.4468, 7.0081], match: /(^|[\s,])(essen)(?=$|[\s,])/i, areas: {}, listings: await loadCity("essen") },
  "dortmund": { de: "Dortmund", en: "Dortmund", center: [51.5117, 7.4679], match: /(^|[\s,])(dortmund)(?=$|[\s,])/i, areas: {}, listings: await loadCity("dortmund") },
  "mannheim": { de: "Mannheim", en: "Mannheim", center: [49.488, 8.4781], match: /(^|[\s,])(mannheim)(?=$|[\s,])/i, areas: {}, listings: await loadCity("mannheim") },
  "karlsruhe": { de: "Karlsruhe", en: "Karlsruhe", center: [49.0075, 8.3968], match: /(^|[\s,])(karlsruhe)(?=$|[\s,])/i, areas: {}, listings: await loadCity("karlsruhe") },
  "wiesbaden": { de: "Wiesbaden", en: "Wiesbaden", center: [50.0782, 8.2398], match: /(^|[\s,])(wiesbaden)(?=$|[\s,])/i, areas: {}, listings: await loadCity("wiesbaden") },
  "augsburg": { de: "Augsburg", en: "Augsburg", center: [48.3668, 10.8975], match: /(^|[\s,])(augsburg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("augsburg") },
  "duisburg": { de: "Duisburg", en: "Duisburg", center: [51.4328, 6.7611], match: /(^|[\s,])(duisburg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("duisburg") },
  "bonn": { de: "Bonn", en: "Bonn", center: [50.7282, 7.104], match: /(^|[\s,])(bonn)(?=$|[\s,])/i, areas: {}, listings: await loadCity("bonn") },
  "wuppertal": { de: "Wuppertal", en: "Wuppertal", center: [51.2604, 7.157], match: /(^|[\s,])(wuppertal)(?=$|[\s,])/i, areas: {}, listings: await loadCity("wuppertal") },
  "bochum": { de: "Bochum", en: "Bochum", center: [51.479, 7.2166], match: /(^|[\s,])(bochum)(?=$|[\s,])/i, areas: {}, listings: await loadCity("bochum") },
  "bielefeld": { de: "Bielefeld", en: "Bielefeld", center: [52.022, 8.5344], match: /(^|[\s,])(bielefeld)(?=$|[\s,])/i, areas: {}, listings: await loadCity("bielefeld") },
  "muenster": { de: "Münster", en: "Münster", center: [51.9587, 7.6314], match: /(^|[\s,])(muenster|münster)(?=$|[\s,])/i, areas: {}, listings: await loadCity("muenster") },
  "chemnitz": { de: "Chemnitz", en: "Chemnitz", center: [50.8323, 12.917], match: /(^|[\s,])(chemnitz)(?=$|[\s,])/i, areas: {}, listings: await loadCity("chemnitz") },
  "aachen": { de: "Aachen", en: "Aachen", center: [50.7728, 6.0925], match: /(^|[\s,])(aachen)(?=$|[\s,])/i, areas: {}, listings: await loadCity("aachen") },
  "moenchengladbach": { de: "Mönchengladbach", en: "Mönchengladbach", center: [51.1893, 6.4414], match: /(^|[\s,])(moenchengladbach|mönchengladbach)(?=$|[\s,])/i, areas: {}, listings: await loadCity("moenchengladbach") },
  "freiburg": { de: "Freiburg", en: "Freiburg", center: [47.9945, 7.8477], match: /(^|[\s,])(freiburg|freiburg im breisgau)(?=$|[\s,])/i, areas: {}, listings: await loadCity("freiburg") },
  "braunschweig": { de: "Braunschweig", en: "Braunschweig", center: [52.2654, 10.5241], match: /(^|[\s,])(braunschweig)(?=$|[\s,])/i, areas: {}, listings: await loadCity("braunschweig") },
  "kassel": { de: "Kassel", en: "Kassel", center: [51.3142, 9.4835], match: /(^|[\s,])(kassel)(?=$|[\s,])/i, areas: {}, listings: await loadCity("kassel") },
  "krefeld": { de: "Krefeld", en: "Krefeld", center: [51.3346, 6.5666], match: /(^|[\s,])(krefeld)(?=$|[\s,])/i, areas: {}, listings: await loadCity("krefeld") },
  "mainz": { de: "Mainz", en: "Mainz", center: [49.9992, 8.2636], match: /(^|[\s,])(mainz)(?=$|[\s,])/i, areas: {}, listings: await loadCity("mainz") },
  "saarbruecken": { de: "Saarbrücken", en: "Saarbrücken", center: [49.2353, 6.9967], match: /(^|[\s,])(saarbruecken|saarbrücken)(?=$|[\s,])/i, areas: {}, listings: await loadCity("saarbruecken") },
  "magdeburg": { de: "Magdeburg", en: "Magdeburg", center: [52.127, 11.625], match: /(^|[\s,])(magdeburg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("magdeburg") },
  "kiel": { de: "Kiel", en: "Kiel", center: [54.323, 10.1326], match: /(^|[\s,])(kiel)(?=$|[\s,])/i, areas: {}, listings: await loadCity("kiel") },
  "luebeck": { de: "Lübeck", en: "Lübeck", center: [53.867, 10.6888], match: /(^|[\s,])(luebeck|lübeck)(?=$|[\s,])/i, areas: {}, listings: await loadCity("luebeck") },
  "erfurt": { de: "Erfurt", en: "Erfurt", center: [50.978, 11.0297], match: /(^|[\s,])(erfurt)(?=$|[\s,])/i, areas: {}, listings: await loadCity("erfurt") },
  "regensburg": { de: "Regensburg", en: "Regensburg", center: [49.0175, 12.0981], match: /(^|[\s,])(regensburg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("regensburg") },
  "potsdam": { de: "Potsdam", en: "Potsdam", center: [52.3987, 13.0597], match: /(^|[\s,])(potsdam)(?=$|[\s,])/i, areas: {}, listings: await loadCity("potsdam") },
  "heidelberg": { de: "Heidelberg", en: "Heidelberg", center: [49.4081, 8.6886], match: /(^|[\s,])(heidelberg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("heidelberg") },
  "rostock": { de: "Rostock", en: "Rostock", center: [54.09, 12.1184], match: /(^|[\s,])(rostock)(?=$|[\s,])/i, areas: {}, listings: await loadCity("rostock") },
  "darmstadt": { de: "Darmstadt", en: "Darmstadt", center: [49.871, 8.6503], match: /(^|[\s,])(darmstadt)(?=$|[\s,])/i, areas: {}, listings: await loadCity("darmstadt") },
  "wuerzburg": { de: "Würzburg", en: "Würzburg", center: [49.7946, 9.9342], match: /(^|[\s,])(wuerzburg|würzburg)(?=$|[\s,])/i, areas: {}, listings: await loadCity("wuerzburg") },
};
