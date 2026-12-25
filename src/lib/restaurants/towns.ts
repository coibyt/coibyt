// The small towns of the bigger countries: src/content/restaurants/<code>/cities.json, one line per data file,
// {"d35": "Rennes|Saint-Malo|…"}: these towns' restaurants are together in <code>/d35.json.
// A town is "Name", "Name=slug" where the slug is not simply the name, or "Name=slug=in Name" where the
// country's language inflects it. Only the server knows these names (data.ts loads this file), so that a list
// of thousands of towns doesn't travel to every phone; the browser gets them with each restaurant (Pin.town).
import au from "../../content/restaurants/au/cities.json";
import auSuburbs from "../../content/restaurants/au/suburbs.json";
import cz from "../../content/restaurants/cz/cities.json";
import de from "../../content/restaurants/de/cities.json";
import fr from "../../content/restaurants/fr/cities.json";
import pl from "../../content/restaurants/pl/cities.json";
import { auSlug } from "./australia";
import { czSlug } from "./czechia";
import { frSlug } from "./france";
import { deSlug } from "./germany";
import { REGIONS, type Region } from "./regions";

function add(region: Region, files: Record<string, string>, slug: (name: string) => string) {
  for (const [file, towns] of Object.entries(files))
    for (const t of towns.split("|").filter(Boolean)) {
      const [name, own, inside] = t.split("=");
      region.cities[own || slug(name)] ??= { name, in: inside ? { [region.langs[0]]: inside } : {}, file };
    }
}
add(REGIONS.FR, fr, frSlug);
// Every Polish town has its slug and its inflected name in the file; a town stands for its whole gmina.
add(REGIONS.PL, pl, frSlug);
add(REGIONS.DE, de, deSlug);
add(REGIONS.CZ, cz, czSlug);
add(REGIONS.AU, au, auSlug);
// {"sydney": "Cabramatta|Newtown=newtown-suburb|…"}: the suburbs with a page, for the same reason only on the server.
for (const [city, suburbs] of Object.entries(auSuburbs as Record<string, string>)) {
  const c = REGIONS.AU.cities[city];
  c.districts = Object.fromEntries(
    suburbs.split("|").filter(Boolean).map((x) => {
      const [name, slug] = x.split("=");
      // "Sydney CBD" says the city already.
      const at = name.startsWith(c.name) ? name : `${name}, ${c.name}`;
      return [slug || auSlug(name), { name: { en: name, vi: name }, in: { en: `in ${at}`, vi: `ở ${at}` } }];
    }),
  );
}
