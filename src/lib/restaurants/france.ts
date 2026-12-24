// France: the big cities, each with a data file of its own. All other towns are in fr/cities.json (towns.ts).
import type { City } from "./regions";

export const frSlug = (name: string) => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, "-");

/** The arrondissements of Paris, "13e-arrondissement". */
const PARIS: NonNullable<City["districts"]> = Object.fromEntries(
  Array.from({ length: 20 }, (_, i) => {
    const n = i + 1;
    const fr = `${n === 1 ? "1er" : `${n}e`} arrondissement`;
    const en = `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"} arrondissement`;
    return [frSlug(fr), { name: { fr, en, vi: `Quận ${n}` }, in: { fr: `dans le ${fr} de Paris`, en: `in the ${en} of Paris`, vi: `ở quận ${n}, Paris` } }];
  }),
);

export const FR_CITIES: Record<string, City> = {
  paris: { name: "Paris", in: {}, districts: PARIS },
  ...Object.fromEntries(["Lyon", "Toulouse", "Bordeaux", "Nice", "Lille", "Marseille", "Nantes", "Strasbourg", "Montpellier", "Grenoble"].map((name) => [frSlug(name), { name, in: {} }])),
};
