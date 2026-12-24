// Germany: the big cities, each with a data file of its own. All other towns are in de/cities.json (towns.ts),
// in files named after their state ("by-1"), which the public holidays go by. Restaurants' own pictures are not shown in Germany unless the
// restaurant agrees, so the data has no `photos`.
import type { City } from "./regions";

export const deSlug = (name: string) =>
  name.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The twelve boroughs of Berlin. */
const BERLIN: NonNullable<City["districts"]> = Object.fromEntries(
  ["Charlottenburg-Wilmersdorf", "Friedrichshain-Kreuzberg", "Lichtenberg", "Marzahn-Hellersdorf", "Mitte", "Neukölln", "Pankow", "Reinickendorf", "Spandau", "Steglitz-Zehlendorf", "Tempelhof-Schöneberg", "Treptow-Köpenick"].map((name) => [
    deSlug(name),
    { name: { de: name, en: name, vi: `Quận ${name}` }, in: { de: `in Berlin-${name}`, en: `in ${name}, Berlin`, vi: `ở quận ${name}, Berlin` } },
  ]),
);

/** The seven boroughs of Hamburg; two of them carry the city's name already. */
const HAMBURG: NonNullable<City["districts"]> = Object.fromEntries(
  ["Altona", "Bergedorf", "Eimsbüttel", "Hamburg-Mitte", "Hamburg-Nord", "Harburg", "Wandsbek"].map((name) => {
    const own = name.startsWith("Hamburg-");
    return [
      deSlug(name),
      { name: { de: name, en: name, vi: `Quận ${name}` }, in: { de: own ? `in ${name}` : `in Hamburg-${name}`, en: own ? `in ${name}` : `in ${name}, Hamburg`, vi: own ? `ở quận ${name}` : `ở quận ${name}, Hamburg` } },
    ];
  }),
);

export const DE_CITIES: Record<string, City> = {
  berlin: { name: "Berlin", in: { de: "in Berlin" }, districts: BERLIN },
  hamburg: { name: "Hamburg", in: { de: "in Hamburg" }, districts: HAMBURG },
  muenchen: { name: "München", names: { en: "Munich", fi: "München", pl: "Monachium", fr: "Munich", vi: "Munich" }, in: { de: "in München" } },
  koeln: { name: "Köln", names: { en: "Cologne", pl: "Kolonia", fr: "Cologne" }, in: { de: "in Köln" } },
  frankfurt: { name: "Frankfurt am Main", names: { vi: "Frankfurt", en: "Frankfurt" }, in: { de: "in Frankfurt am Main" } },
  duesseldorf: { name: "Düsseldorf", in: { de: "in Düsseldorf" } },
  leipzig: { name: "Leipzig", in: { de: "in Leipzig" } },
  stuttgart: { name: "Stuttgart", in: { de: "in Stuttgart" } },
  dresden: { name: "Dresden", in: { de: "in Dresden" } },
  nuernberg: { name: "Nürnberg", names: { en: "Nuremberg", pl: "Norymberga", fr: "Nuremberg" }, in: { de: "in Nürnberg" } },
  hannover: { name: "Hannover", names: { en: "Hanover" }, in: { de: "in Hannover" } },
  bremen: { name: "Bremen", in: { de: "in Bremen" } },
  dortmund: { name: "Dortmund", in: { de: "in Dortmund" } },
  essen: { name: "Essen", in: { de: "in Essen" } },
};
