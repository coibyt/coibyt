// What an address under /asian-restaurants shows. The three page files hand over their parts:
//   Finland          <kitchen | city | buffet>, <kitchen | buffet>/<city>, <city>/<restaurant>
//   other countries  <country>, <country>/<kitchen | city | buffet | lunch>, <country>/…/<city>,
//                    <country>/<city>/<restaurant>, <country>/<city>/<district>
import type { Metadata } from "next";
import { MIN_LIST, indexable, loadPlaces, placesIn, sumsOf } from "./data";
import { foodMeta } from "./meta";
import { COUNTRIES, cityName, cuisine, inCity, isCity } from "./names";
import { foodLangIn, type Region } from "./regions";
import { hubLead, listLead, listed, listTitle, scopePath, type Scope } from "./titles";
import { placePath, splitPath, type FoodLang, type Place } from "./types";

export type Found = { region: Region; lang: FoodLang } & ({ place: Place; scope?: undefined } | { place?: undefined; scope: Scope; places: Place[] });

/** `own`: a country whose pages are not under /asian-restaurants (Region.base); then the parts are those after its address. */
export async function findPage(locale: string, parts: string[], own?: Region): Promise<Found | null> {
  const { region, rest } = own ? { region: own, rest: parts } : splitPath(parts);
  const lang = foodLangIn(locale, region);
  const [a, b, ...more] = rest;
  if (more.length) return null;
  const list = async (scope: Scope): Promise<Found | null> => {
    const places = await placesIn(region, scope);
    return places.length ? { region, lang, scope: { ...scope, region }, places } : null;
  };
  // A country's front page works with its numbers (sumsOf), not with every restaurant.
  if (!a) return { region, lang, scope: { region }, places: [] };
  const kind: Scope | null = a === "buffet" ? { buffet: true } : a === "lunch" && region.lunch ? { lunch: true } : a === "halal" && region.halal ? { halal: true } : Object.hasOwn(COUNTRIES, a) ? { country: a } : null;
  if (kind) return b && !isCity(b, region) ? null : list({ ...kind, city: b });
  if (!isCity(a, region)) return null;
  if (!b) return list({ city: a });
  if (Object.hasOwn(region.cities[a].districts ?? {}, b)) return list({ city: a, district: b });
  const place = (await loadPlaces(region, a)).find((p) => p.city === a && p.slug === b);
  return place ? { region, lang, place } : null;
}

export async function pageMeta(locale: string, parts: string[], own?: Region): Promise<Metadata> {
  const f = await findPage(locale, parts, own);
  if (!f) return {};
  const { region, lang } = f;
  if (!f.scope?.country && !f.scope?.city && !f.scope?.buffet && !f.scope?.lunch && !f.scope?.halal && f.scope) return foodMeta({ title: listTitle(f.scope, lang), description: hubLead(await sumsOf(region), lang, region), path: scopePath(f.scope), lang, region });
  if (f.scope) return foodMeta({ title: listTitle(f.scope, lang), description: listLead(f.scope, f.places, lang), path: scopePath(f.scope), lang, region, index: f.places.length >= MIN_LIST && listed(f.scope) });
  const p = f.place;
  const kind = cuisine(p.countries, lang);
  const city = cityName(p.city, region, lang);
  const what = { vi: `quán ăn ${kind} ở ${city}`, en: `${kind} restaurant in ${city}`, fi: `${kind} ravintola, ${city}`, pl: `kuchnia ${kind} ${inCity(p.city, "pl", region)}`, fr: `cuisine ${kind} ${inCity(p.city, "fr", region)}`, de: `${kind} Küche ${inCity(p.city, "de", region)}`, cs: `${kind} kuchyně ${inCity(p.city, "cs", region)}` }[lang];
  const end = { vi: "Giờ mở cửa, món ăn, giá, đường đi và đánh giá.", en: "Opening hours, dishes, prices, directions and reviews.", fi: "Aukioloajat, ruoat, hinnat, reittiohjeet ja arvostelut.", pl: "Godziny otwarcia, dania, ceny, dojazd i opinie.", fr: "Horaires, plats, prix, itinéraire et avis.", de: "Öffnungszeiten, Gerichte, Preise, Route und Bewertungen.", cs: "Otevírací doba, jídla, ceny, trasa a recenze." }[lang];
  return foodMeta({ title: `${p.name}${lang === "fr" ? " " : ""}: ${what}`, description: p.story?.[lang] ?? `${p.name}, ${what}${p.address ? `, ${p.address}` : ""}. ${end}`, path: placePath(p), lang, region, index: indexable(p) });
}
