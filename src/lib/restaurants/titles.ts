// Titles and leads of the list pages, shared by the pages, the footer and the menus.
import { ranked, type RegionSums } from "./data";
import { COUNTRIES, inCity, inDistrict } from "./names";
import { REGIONS, type Region } from "./regions";
import { csCount, foodText, plCount } from "./strings";
import { hasBuffet, regionBase, runningSushi, money, type FoodLang, type Place } from "./types";
import { vnWords } from "./vietnam-texts";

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
  /** Only restaurants with halal food (…/halal), where the country has those pages. */
  halal?: boolean;
}
export const scopePath = (s: Scope) => [regionBase(s.region ?? REGIONS.FI), s.buffet && "buffet", s.lunch && "lunch", s.halal && "halal", s.country, s.city, s.district].filter(Boolean).join("/");
/** In a country with one city so far, the country's kitchen, buffet and lunch pages say the same as the city's, so only those are listed. */
export const listed = (s: Scope) => !!s.city || !(s.country || s.buffet || s.lunch || s.halal) || Object.keys((s.region ?? REGIONS.FI).cities).length > 1;

/** Polish: "wietnamska" → "wietnamskie". */
const plPlural = (adj: string) => adj.replace(/a$/, "ie").replace(/([^k])ie$/, "$1e");

/** Czech: "vietnamská" → "vietnamské". */
const csPlural = (adj: string) => adj.replace(/á$/, "é");

/** French: "vietnamienne" → "vietnamiens". */
const frPlural = (adj: string) => adj.replace(/enne$/, "ens").replace(/(ai|oi)se$/, "$1s").replace(/èke$/, "eks").replace(/(philippin|afghan)e$/, "$1s").replace(/que$/, "ques");

export function listTitle(s: Scope, lang: FoodLang) {
  const region = s.region ?? REGIONS.FI;
  const place = s.city && s.district ? inDistrict(s.city, s.district, lang, region) : s.city ? inCity(s.city, lang, region) : region.in[lang];
  if (region.id === "VN") {
    const kind = s.country && COUNTRIES[s.country].adj[lang];
    if (s.halal) return `${vnWords(lang).halalTitle} ${place}`;
    if (s.buffet) return `${foodText(lang, region).buffets} ${place}`;
    if (lang === "vi") return kind ? `Nhà hàng ${kind} ${place}` : `Nhà hàng món nước ngoài ${place}`;
    return `${kind || "International"} restaurants ${place}`;
  }
  // What people in Australia type: "all you can eat", "lunch specials".
  if (region.id === "AU" && lang === "en" && (s.buffet || s.lunch)) return `${s.buffet ? "Asian buffets and all you can eat" : "Asian lunch specials"} ${place}`;
  if (s.buffet) return `${foodText(lang, region).buffets} ${place}`;
  if (s.lunch) return `${foodText(lang, region).lunches} ${place}`;
  const c = s.country && s.country !== "asian" ? s.country : null;
  if (lang === "vi") return `Nhà hàng ${c ? COUNTRIES[c].adj.vi : s.country ? "châu Á tổng hợp" : "châu Á"} ${place}`;
  if (lang === "en") return `${c ? COUNTRIES[c].adj.en : s.country ? "Mixed Asian" : "Asian"} restaurants ${place}`;
  if (lang === "pl") return c || !s.country ? `Restauracje ${plPlural(COUNTRIES[c ?? "asian"].adj.pl)} ${place}` : `Restauracje z mieszaną kuchnią azjatycką ${place}`;
  if (lang === "fr") return c || !s.country ? `Restaurants ${frPlural(COUNTRIES[c ?? "asian"].adj.fr)} ${place}` : `Restaurants asiatiques de plusieurs cuisines ${place}`;
  if (lang === "de") return c || !s.country ? `${COUNTRIES[c ?? "asian"].adj.de.replace(/^./, (x) => x.toUpperCase())} Restaurants ${place}` : `Restaurants mit gemischter asiatischer Küche ${place}`;
  if (lang === "cs") return c || !s.country ? `${csPlural(COUNTRIES[c ?? "asian"].adj.cs).replace(/^./, (x) => x.toUpperCase())} restaurace ${place}` : `Restaurace se smíšenou asijskou kuchyní ${place}`;
  // Finnish: "Vietnamilaiset ravintolat Tampereella"
  const adj = c ? COUNTRIES[c].adj.fi.replace(/nen$/, "set") : "aasialaiset";
  return `${adj.charAt(0).toUpperCase()}${adj.slice(1)} ravintolat ${place}`;
}

/** The lead of a country's front page. */
export const hubLead = (s: RegionSums, lang: FoodLang, region: Region = REGIONS.FI) => foodText(lang, region).intro(s.total, Object.keys(s.cities).length, s.kitchens.length);

export function listLead(s: Scope, places: Place[], lang: FoodLang) {
  const region = s.region ?? REGIONS.FI;
  const t = foodText(lang, region);
  const n = places.length;
  /** Running sushi is on the buffet lists too. */
  const belt = places.some(runningSushi);
  if (s.halal) return vnWords(lang).halalLead(t.restaurants(n));
  if (s.buffet) {
    const prices = places.flatMap((p) => (p.lunch?.buffet ? [p.lunch.price] : [p.buffetPrice])).filter((x): x is number => x != null).sort((a, b) => a - b);
    const from = prices.length ? money(prices[0], lang, region) : "";
    if (region.id === "VN") return vnWords(lang).buffetLead(t.restaurants(n), from);
    return {
      vi: `${t.restaurants(n)} có buffet châu Á${belt ? " hoặc sushi băng chuyền" : ""}${from ? `, ${region.id === "FI" ? "buffet trưa" : "giá"} từ ${from}` : ""}. Xem giá, giờ buffet, bản đồ và đường đi.`,
      en: `${t.restaurants(n)} with an Asian buffet${belt ? " or running sushi" : ""}${from ? `, ${region.id === "FI" ? "lunch" : "prices"} from ${from}` : ""}. See prices, buffet times, map and directions.`,
      fi: `Aasialainen buffet: ${t.restaurants(n)}${from ? `, ${region.id === "FI" ? "lounas" : "hinnat"} alkaen ${from}` : ""}. Katso hinnat, buffetajat, kartta ja reittiohjeet.`,
      pl: `Jesz, ile chcesz: ${t.restaurants(n)} z azjatyckim bufetem lub ofertą all you can eat${from ? `, ceny od ${from}` : ""}. Godziny, mapa i dojazd.`,
      fr: `Buffet ou formule à volonté : ${t.restaurants(n)}${from ? `, à partir de ${from}` : ""}. Prix, horaires, carte et itinéraire.`,
      de: `Essen, so viel du möchtest: ${t.restaurants(n)} mit asiatischem Buffet oder All you can eat${from ? `, ab ${from}` : ""}. Preise, Zeiten, Karte und Route.`,
      cs: `Snězte, co můžete: ${t.restaurants(n)} s asijským bufetem, all you can eat nebo running sushi${from ? `, ceny od ${from}` : ""}. Ceny, časy, mapa a trasa.`,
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
      cs: `${t.restaurants(n)} s asijským poledním menu${from ? `, ceny od ${from}` : ""}. Ceny, časy, mapa a trasa.`,
    }[lang];
  }
  const buffet = places.filter(hasBuffet).length;
  const first = ranked(places).slice(0, 3).map((p) => p.name).join(", ");
  return {
    vi: `${t.restaurants(n)}${n > 3 ? ", trong đó có" : ":"} ${first}. ${buffet ? `${buffet} quán có buffet${belt ? " hoặc sushi băng chuyền" : ""}. ` : ""}Xem giờ mở cửa, món ăn, giá, bản đồ và đường đi.`,
    en: `${t.restaurants(n)}${n > 3 ? ", including" : ":"} ${first}. ${buffet ? `${buffet} ${buffet === 1 ? "has" : "have"} a buffet${belt ? " or running sushi" : ""}. ` : ""}Opening hours, dishes, prices, map and directions.`,
    fi: `${t.restaurants(n)}${n > 3 ? ", muun muassa" : ":"} ${first}. ${buffet ? `Buffet ${buffet} ravintolassa. ` : ""}Aukioloajat, ruoat, hinnat, kartta ja reittiohjeet.`,
    pl: `${t.restaurants(n)}${n > 3 ? ", między innymi" : ":"} ${first}. ${buffet ? `Bufet ${plCount(buffet, "ma", "mają", "ma")} ${buffet}. ` : ""}Godziny otwarcia, dania, ceny, mapa i dojazd.`,
    fr: `${t.restaurants(n)}${n > 3 ? ", dont" : " :"} ${first}. ${buffet ? `${buffet} ${buffet === 1 ? "propose" : "proposent"} un buffet. ` : ""}Horaires, plats, prix, carte et itinéraire.`,
    de: `${t.restaurants(n)}${n > 3 ? ", darunter" : ":"} ${first}. ${buffet ? `Buffet in ${buffet} ${buffet === 1 ? "Restaurant" : "Restaurants"}. ` : ""}Öffnungszeiten, Gerichte, Preise, Karte und Route.`,
    cs: `${t.restaurants(n)}${n > 3 ? ", například" : ":"} ${first}. ${buffet ? `Bufet, all you can eat nebo running sushi ${csCount(buffet, "nabízí", "nabízejí", "nabízí")} ${buffet} z nich. ` : ""}Otevírací doba, jídla, ceny, mapa a trasa.`,
  }[lang];
}
