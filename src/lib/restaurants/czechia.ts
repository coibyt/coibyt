// The Czech Republic: the big cities, each with a data file of its own. All other towns are in
// cz/cities.json (towns.ts), in one file per region ("kraj-zlinsky").
import type { City } from "./regions";

export const czSlug = (name: string) => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");

/** Praha 1 to Praha 10, as in postal addresses: the newer districts (Praha 11 to 22) belong to these. */
const PRAHA: NonNullable<City["districts"]> = Object.fromEntries(
  Array.from({ length: 10 }, (_, i) => {
    const n = i + 1;
    return [`praha-${n}`, { name: { cs: `Praha ${n}`, en: `Prague ${n}`, vi: `Praha ${n}` }, in: { cs: `v Praze ${n}`, en: `in Prague ${n}`, vi: `ở Praha ${n}` } }];
  }),
);

export const CZ_CITIES: Record<string, City> = {
  praha: { name: "Praha", names: { en: "Prague" }, in: { cs: "v Praze" }, districts: PRAHA },
  brno: { name: "Brno", in: { cs: "v Brně" } },
  ostrava: { name: "Ostrava", in: { cs: "v Ostravě" } },
  plzen: { name: "Plzeň", names: { en: "Pilsen" }, in: { cs: "v Plzni" } },
  olomouc: { name: "Olomouc", in: { cs: "v Olomouci" } },
  "hradec-kralove": { name: "Hradec Králové", in: { cs: "v Hradci Králové" } },
  "ceske-budejovice": { name: "České Budějovice", in: { cs: "v Českých Budějovicích" } },
  pardubice: { name: "Pardubice", in: { cs: "v Pardubicích" } },
};
