// Australia: the bigger towns, written "Name" with the state in front, because holidays and the time of day go by
// state. A city stands for its whole built-up area (Sydney with Cabramatta and Parramatta), with the borders of the salon
// directory (lib/listings/au-cities.ts, Australian Bureau of Statistics). All other towns are in au/cities.json (towns.ts),
// in files named after their state ("nsw"), and the suburbs of the big cities in au/suburbs.json. Used by the grocery guide
// (lib/groceries) and the restaurant guide. Every town of this list has a restaurant file of its own, even an empty one.
// Restaurants' own pictures are not shown in Australia for now (owner, 2026-12-25), so the data has no `photos`.
import type { City } from "./regions";

const BY_STATE: Record<string, string> = {
  nsw: "Sydney|Central Coast|Newcastle|Wollongong|Albury-Wodonga|Wagga Wagga|Maitland|Port Macquarie|Coffs Harbour|Port Stephens|Nowra|Tamworth|Dubbo|Orange|Bathurst|Lismore|Ballina|Byron Bay|Tweed Heads",
  vic: "Melbourne|Geelong|Mornington Peninsula|Ballarat|Bendigo|Shepparton|Mildura|Warrnambool|Traralgon",
  qld: "Brisbane|Gold Coast|Sunshine Coast|Logan|Ipswich|Moreton Bay|Cairns|Townsville|Toowoomba|Mackay|Rockhampton|Bundaberg|Hervey Bay|Gladstone",
  wa: "Perth|Mandurah|Bunbury|Busselton|Geraldton|Albany|Kalgoorlie",
  sa: "Adelaide|Mount Gambier",
  tas: "Hobart|Launceston|Devonport|Burnie",
  nt: "Darwin|Alice Springs",
  act: "Canberra",
};
export const auSlug = (name: string) => name.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** "on the Gold Coast" */
const onThe = / Coast$| Peninsula$/;
// Broken Hill has a data file of its own because it keeps Adelaide's time.
const STATE: Record<string, string> = { "broken-hill": "nsw" };
export const AU_CITIES: Record<string, City> = {};
for (const [state, names] of Object.entries(BY_STATE))
  for (const name of names.split("|")) {
    AU_CITIES[auSlug(name)] = { name, in: onThe.test(name) ? { en: `on the ${name}` } : {} };
    STATE[auSlug(name)] = state;
  }

/** Cities with restaurants that also have a page in the nail salon directory, /australia/nail-salons/<city>, at the same slug; both pages link to each other. */
export const AU_NAIL_CITIES = new Set("sydney melbourne brisbane perth adelaide canberra gold-coast sunshine-coast central-coast newcastle wollongong geelong hobart darwin mandurah cairns mackay bundaberg mildura traralgon coffs-harbour tamworth byron-bay tweed-heads launceston albany nowra albury-wodonga maitland".split(" "));

/** The state of a big town (its slug) or of a small town (its data file, which is the state): "nsw". */
export const auState = (area = "") => STATE[area] ?? (area in BY_STATE ? area : "");

const ZONES: Record<string, string> = { nsw: "Sydney", vic: "Melbourne", qld: "Brisbane", wa: "Perth", sa: "Adelaide", tas: "Hobart", nt: "Darwin", act: "Sydney" };
export const auTimeZone = (area?: string) => (area === "broken-hill" ? "Australia/Broken_Hill" : `Australia/${ZONES[auState(area)] ?? "Sydney"}`);
