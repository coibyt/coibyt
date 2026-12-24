// Titles and leads of the list pages, shared by the pages, the footer and the menus.
import { count, ranked } from "./data";
import { COUNTRIES, inCity, inDistrict } from "./names";
import { REGIONS, type Region } from "./regions";
import { FOOD, plCount } from "./strings";
import { BASE, hasBuffet, hasLunch, money, type FoodLang, type Place } from "./types";

export interface Scope {
  /** The country the restaurants are in; Finland when left out. */
  region?: Region;
  /** The kitchen. */
  country?: string;
  city?: string;
  /** Part of a big city (regions.ts), only together with `city`. */
  district?: string;
  /** Only restaurants with a buffet (…/buffet) or a lunch offer (…/lunch). */
  buffet?: boolean;
  lunch?: boolean;
}
export const inScope = (p: Place, s: Scope) => (!s.country || p.countries.includes(s.country)) && (!s.city || p.city === s.city) && (!s.district || p.district === s.district) && (!s.buffet || hasBuffet(p)) && (!s.lunch || hasLunch(p));
export const scopePath = (s: Scope) => [BASE, s.region?.path, s.buffet && "buffet", s.lunch && "lunch", s.country, s.city, s.district].filter(Boolean).join("/");
/** In a town the guide only knows the buffets, so only its buffet page speaks for the whole town. In a country
 * with one city so far, the country's kitchen, buffet and lunch pages say the same as the city's, so only those are listed. */
export const listed = (s: Scope) => {
  const { cities } = s.region ?? REGIONS.FI;
  if (!s.city) return !(s.country || s.buffet || s.lunch) || Object.keys(cities).length > 1;
  return !!s.buffet || !cities[s.city]?.town;
};

/** Polish: "wietnamska" → "wietnamskie". */
const plPlural = (adj: string) => adj.replace(/a$/, "ie").replace(/([^k])ie$/, "$1e");

/** French: "vietnamienne" → "vietnamiens". */
const frPlural = (adj: string) => adj.replace(/enne$/, "ens").replace(/(ai|oi)se$/, "$1s").replace(/èke$/, "eks").replace(/(philippin|afghan)e$/, "$1s").replace(/que$/, "ques");

export function listTitle(s: Scope, lang: FoodLang) {
  const region = s.region ?? REGIONS.FI;
  const place = s.city && s.district ? inDistrict(s.city, s.district, lang, region) : s.city ? inCity(s.city, lang, region) : region.in[lang];
  if (s.buffet) return `${FOOD[lang].buffets} ${place}`;
  if (s.lunch) return `${FOOD[lang].lunches} ${place}`;
  const c = s.country && s.country !== "asian" ? s.country : null;
  if (lang === "vi") return `Nhà hàng ${c ? COUNTRIES[c].adj.vi : s.country ? "châu Á tổng hợp" : "châu Á"} ${place}`;
  if (lang === "en") return `${c ? COUNTRIES[c].adj.en : s.country ? "Mixed Asian" : "Asian"} restaurants ${place}`;
  if (lang === "pl") return c || !s.country ? `Restauracje ${plPlural(COUNTRIES[c ?? "asian"].adj.pl)} ${place}` : `Restauracje z mieszaną kuchnią azjatycką ${place}`;
  if (lang === "fr") return c || !s.country ? `Restaurants ${frPlural(COUNTRIES[c ?? "asian"].adj.fr)} ${place}` : `Restaurants asiatiques de plusieurs cuisines ${place}`;
  if (lang === "de") return c || !s.country ? `${COUNTRIES[c ?? "asian"].adj.de.replace(/^./, (x) => x.toUpperCase())} Restaurants ${place}` : `Restaurants mit gemischter asiatischer Küche ${place}`;
  // Finnish: "Vietnamilaiset ravintolat Tampereella"
  const adj = c ? COUNTRIES[c].adj.fi.replace(/nen$/, "set") : "aasialaiset";
  return `${adj.charAt(0).toUpperCase()}${adj.slice(1)} ravintolat ${place}`;
}

export function listLead(s: Scope, places: Place[], lang: FoodLang) {
  const region = s.region ?? REGIONS.FI;
  const t = FOOD[lang];
  const n = places.length;
  if (s.buffet) {
    const prices = places.flatMap((p) => (p.lunch?.buffet ? [p.lunch.price] : [p.buffetPrice])).filter((x): x is number => x != null).sort((a, b) => a - b);
    const from = prices.length ? money(prices[0], lang, region) : "";
    return {
      vi: `${t.restaurants(n)} có buffet châu Á${from ? `, ${region.id === "FI" ? "buffet trưa" : "giá"} từ ${from}` : ""}. Xem giá, giờ buffet, bản đồ và đường đi.`,
      en: `${t.restaurants(n)} with an Asian buffet${from ? `, ${region.id === "FI" ? "lunch" : "prices"} from ${from}` : ""}. See prices, buffet times, map and directions.`,
      fi: `Aasialainen buffet: ${t.restaurants(n)}${from ? `, ${region.id === "FI" ? "lounas" : "hinnat"} alkaen ${from}` : ""}. Katso hinnat, buffetajat, kartta ja reittiohjeet.`,
      pl: `Jesz, ile chcesz: ${t.restaurants(n)} z azjatyckim bufetem lub ofertą all you can eat${from ? `, ceny od ${from}` : ""}. Godziny, mapa i dojazd.`,
      fr: `Buffet ou formule à volonté : ${t.restaurants(n)}${from ? `, à partir de ${from}` : ""}. Prix, horaires, carte et itinéraire.`,
      de: `Essen, so viel du möchtest: ${t.restaurants(n)} mit asiatischem Buffet oder All you can eat${from ? `, ab ${from}` : ""}. Preise, Zeiten, Karte und Route.`,
    }[lang];
  }
  if (s.lunch) {
    const prices = places.flatMap((p) => (p.lunch?.price != null ? [p.lunch.price] : [])).sort((a, b) => a - b);
    const from = prices.length ? money(prices[0], lang, region) : "";
    return {
      vi: `${t.restaurants(n)} châu Á có suất trưa${from ? `, giá từ ${from}` : ""}. Xem giá, giờ bữa trưa, bản đồ và đường đi.`,
      en: `${t.restaurants(n)} with an Asian lunch offer${from ? `, from ${from}` : ""}. See prices, lunch hours, map and directions.`,
      fi: `Aasialainen lounas: ${t.restaurants(n)}${from ? `, hinnat alkaen ${from}` : ""}. Katso hinnat, lounasajat, kartta ja reittiohjeet.`,
      pl: `${t.restaurants(n)} z azjatyckim lunchem${from ? `, zestawy od ${from}` : ""}. Ceny, godziny lunchu, mapa i dojazd.`,
      fr: `${t.restaurants(n)} avec une formule du midi${from ? `, à partir de ${from}` : ""}. Prix, horaires, carte et itinéraire.`,
      de: `${t.restaurants(n)} mit asiatischem Mittagstisch${from ? `, ab ${from}` : ""}. Preise, Mittagszeiten, Karte und Route.`,
    }[lang];
  }
  if (!s.country && !s.city) return t.intro(n, new Set(places.map((p) => p.city)).size, count(places.flatMap((p) => p.countries)).length);
  const buffet = places.filter(hasBuffet).length;
  const first = ranked(places).slice(0, 3).map((p) => p.name).join(", ");
  return {
    vi: `${t.restaurants(n)}, trong đó có ${first}. ${buffet ? `${buffet} quán có buffet. ` : ""}Xem giờ mở cửa, món ăn, giá, bản đồ và đường đi.`,
    en: `${t.restaurants(n)}, including ${first}. ${buffet ? `${buffet} ${buffet === 1 ? "has" : "have"} a buffet. ` : ""}Opening hours, dishes, prices, map and directions.`,
    fi: `${t.restaurants(n)}, muun muassa ${first}. ${buffet ? `Buffet ${buffet} ravintolassa. ` : ""}Aukioloajat, ruoat, hinnat, kartta ja reittiohjeet.`,
    pl: `${t.restaurants(n)}, między innymi ${first}. ${buffet ? `Bufet ${plCount(buffet, "ma", "mają", "ma")} ${buffet}. ` : ""}Godziny otwarcia, dania, ceny, mapa i dojazd.`,
    fr: `${t.restaurants(n)}${n > 3 ? ", dont" : " :"} ${first}. ${buffet ? `${buffet} ${buffet === 1 ? "propose" : "proposent"} un buffet. ` : ""}Horaires, plats, prix, carte et itinéraire.`,
    de: `${t.restaurants(n)}, darunter ${first}. ${buffet ? `Buffet in ${buffet} ${buffet === 1 ? "Restaurant" : "Restaurants"}. ` : ""}Öffnungszeiten, Gerichte, Preise, Karte und Route.`,
  }[lang];
}
