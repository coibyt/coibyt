// Germany: the cities of the guide. Restaurants' own pictures are not shown in Germany unless the
// restaurant agrees, so the data has no `photos`.
import type { City } from "./regions";

const deSlug = (name: string) => name.toLowerCase().replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/[^a-z]+/g, "-");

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
};
