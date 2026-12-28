// Salon directory pages, one set per market:
//   Finland: /salongit/<service>/<place>  (e.g. /fi/salongit/ripsienpidennykset/kamppi)
//   Vietnam: /salon/<service>/<place>     (e.g. /salon/noi-mi/quan-1)
//   Germany: /salons/<service>/<place>    (e.g. /de/salons/nagelstudio/berlin)
//   Poland:  /salony/<service>/<place>    (e.g. /pl/salony/paznokcie/warszawa)
//   Czech Republic: /salony-krasy/<service>/<place> (e.g. /cs/salony-krasy/manikura/praha)
//   United Kingdom: /beauty/<service>/<place> (e.g. /en/beauty/nail-salons/london)
//   Thailand: /thailand/nail-salons/<place> (e.g. /th/thailand/nail-salons/phuket), nail salons only
//   Japan: /japan/nail-salons/<place> (e.g. /ja/japan/nail-salons/shibuya), nail salons only
//   Australia: /australia/<service>/<place> (e.g. /en/australia/nail-salons/sydney), nail salons only
// Each page puts the salons that take bookings on VaraaAi first, then the
// other salons of the area from src/content/listings (facts and prices
// copied from the salons' OWN websites or official pages, with source and
// date), each with a link to the salon's own booking page and a "claim this
// page" link.
import activity from "@/content/listing-activity.json";
import { csSalons, csWhere, fiIn, plSalons, plWhere, enIn } from "./intro";
import { loadCity } from "./load";
import { alternatesFor, localizedUrl } from "@/lib/seo";
import { CZ_CITIES, CZ_IDS, type CzCityId } from "./cs-cities";
import { DE_CITIES, DE_IDS, type DeCityId } from "./de-cities";
import { AU_CITIES, AU_IDS, AU_SUBURBS, type AuCityId } from "./au-cities";
import { GB_CITIES, GB_IDS, type GbCityId } from "./gb-cities";
import { JP_CITIES, JP_IDS, type JpCityId } from "./jp-cities";
import { PL_CITIES, PL_IDS, type PlCityId } from "./pl-cities";
import { TH_CITIES, TH_IDS, type ThCityId } from "./th-cities";
import { ONE_PAGE_VN, VN_CITIES, type OnePageVn } from "./vn-cities";

const helsinki = await loadCity("helsinki");
const hoChiMinh = await loadCity("ho-chi-minh");
const haNoi = await loadCity("ha-noi");
const espoo = await loadCity("espoo");
const vantaa = await loadCity("vantaa");
const tampere = await loadCity("tampere");
const turku = await loadCity("turku");
const oulu = await loadCity("oulu");
const lahti = await loadCity("lahti");
const kuopio = await loadCity("kuopio");
const jyvaskyla = await loadCity("jyvaskyla");
const pori = await loadCity("pori");
const hameenlinna = await loadCity("hameenlinna");
const rovaniemi = await loadCity("rovaniemi");
const joensuu = await loadCity("joensuu");
const seinajoki = await loadCity("seinajoki");
const vaasa = await loadCity("vaasa");
const kokkola = await loadCity("kokkola");
const kouvola = await loadCity("kouvola");
const porvoo = await loadCity("porvoo");
const lappeenranta = await loadCity("lappeenranta");
const jarvenpaa = await loadCity("jarvenpaa");
const hyvinkaa = await loadCity("hyvinkaa");
const lohja = await loadCity("lohja");
const salo = await loadCity("salo");
const rauma = await loadCity("rauma");
const mikkeli = await loadCity("mikkeli");
const kotka = await loadCity("kotka");
const kerava = await loadCity("kerava");
const kirkkonummi = await loadCity("kirkkonummi");
const tuusula = await loadCity("tuusula");
const nurmijarvi = await loadCity("nurmijarvi");
const vihti = await loadCity("vihti");
const riihimaki = await loadCity("riihimaki");
const nokia = await loadCity("nokia");
const ylojarvi = await loadCity("ylojarvi");
const kangasala = await loadCity("kangasala");
const sastamala = await loadCity("sastamala");
const raisio = await loadCity("raisio");
const forssa = await loadCity("forssa");
const imatra = await loadCity("imatra");
const savonlinna = await loadCity("savonlinna");
const kajaani = await loadCity("kajaani");
const iisalmi = await loadCity("iisalmi");
const kemi = await loadCity("kemi");
const tornio = await loadCity("tornio");
const daNang = await loadCity("da-nang");
const haiPhong = await loadCity("hai-phong");
const canTho = await loadCity("can-tho");
const hue = await loadCity("hue");
const vungTau = await loadCity("vung-tau");
const nhaTrang = await loadCity("nha-trang");
const bienHoa = await loadCity("bien-hoa");

export { ONE_PAGE_VN, type OnePageVn };

/** The kind of service; also the Finnish market's URL slug. */
export type ServiceSlug = "ripsienpidennykset" | "geelikynnet" | "hieronta" | "kasvohoidot" | "kampaamo" | "parturi" | "meikkaus";
export type Lang = "vi" | "en" | "fi" | "de" | "pl" | "cs" | "th" | "ja";
export type MarketId = "fi" | "vn" | "hn" | "dn" | "hp" | "ct" | "hue" | "vt" | "nt" | "bh" | "espoo" | "vantaa" | "tampere" | "turku" | "oulu" | OnePageFi | OnePageVn | DeCityId | PlCityId | CzCityId | GbCityId | AuCityId | ThCityId | JpCityId;
/** Finnish cities with one page per service for the whole city, no areas. */
export const ONE_PAGE_FI = ["lahti", "kuopio", "jyvaskyla", "pori", "hameenlinna", "rovaniemi", "joensuu", "seinajoki", "vaasa", "kokkola", "kouvola", "porvoo", "lappeenranta", "jarvenpaa", "hyvinkaa", "lohja", "salo", "rauma", "mikkeli", "kotka", "kerava", "kirkkonummi", "tuusula", "nurmijarvi", "vihti", "riihimaki", "nokia", "ylojarvi", "kangasala", "sastamala", "raisio", "forssa", "imatra", "savonlinna", "kajaani", "iisalmi", "kemi", "tornio"] as const;
export type OnePageFi = (typeof ONE_PAGE_FI)[number];
/** Place names: German, Polish and Czech only where they differ from the English name. */
type L = Record<Exclude<Lang, "de" | "pl" | "cs" | "th" | "ja">, string> & { de?: string; pl?: string; cs?: string; th?: string; ja?: string };

export interface ListingPrice {
  /** The market's URL slug of the service. */
  service: string;
  label: string;
  amount: number;
  from?: boolean;
  /** A removal, repair, foot care or add-on: shown, but no part of price ranges and "from" prices. */
  extra?: boolean;
}
/** A salon's prices (of `service` when given) without the extras. */
export function fullPrices(l: Pick<Listing, "prices">, service?: string | null): ListingPrice[] {
  return l.prices.filter((p) => !p.extra && (!service || p.service === service));
}

/** What a Thai nail salon says it does, in its name, on its Facebook page or website. */
export type NailOffer = "nails" | "gel" | "extensions" | "art" | "mani" | "spa" | "lashes" | "brows" | "wax" | "hair" | "massage";

/** What a nail salon in Japan says it does, in its name or on its website. */
export type JapanOffer = "gel" | "paragel" | "fillin" | "extensions" | "art" | "care" | "foot" | "ingrown" | "men" | "bridal" | "kids" | "lashes" | "brows" | "wax" | "hair" | "facial";
/** What the website of a nail salon in Japan says about the shop. */
export interface JapanFacts {
  offers?: JapanOffer[];
  /** Station name as the salon writes it, and the minutes on foot it gives. */
  stations?: [string, number][];
  /** "10:00-20:00" */
  hours?: string;
  /** "none", "irregular" or weekdays: "mo,tu" */
  closed?: string;
  /** Whether the salon says its prices include tax. */
  tax?: "incl" | "excl";
  card?: boolean;
  parking?: boolean;
  /** By appointment. */
  reserve?: boolean;
}

export interface Listing {
  id: string;
  name: string;
  area: string;
  address: string;
  /** The market's URL slugs of the services. */
  services: string[];
  website: string | null;
  bookingUrl: string | null;
  bookingPlatform: string | null;
  phone: string | null;
  prices: ListingPrice[];
  priceSourceUrl: string | null;
  sourceUrls: string[];
  checkedAt: string;
  /** From OpenStreetMap (geocoded once); null when the address was not found. */
  lat?: number | null;
  lng?: number | null;
  /** The point is only known to be on the salon's street, not at its door. */
  approx?: boolean;
  /** The salon's own Facebook page. */
  facebook?: string;
  /** Facebook embeds only this page's name card, not its posts (checked 2026-12-03). */
  facebookCompact?: boolean;
  /** From Overture Maps open data, not read from the salon's own pages. */
  openData?: boolean;
  /** The booking page allows being shown in a frame (checked 2026-12-02); chat links never. */
  embed?: boolean;
  /** Thailand only. */
  offers?: NailOffer[];
  /** Thailand and Japan: shops with the same key are branches of one chain. */
  chain?: string;
  /** Japan only. */
  japan?: JapanFacts;
}

export interface Market {
  id: MarketId;
  /** Path prefix of the pages, e.g. "/salongit". */
  base: string;
  /** Path prefix of a single salon's page, e.g. "/salonki". */
  profileBase: string;
  /** The city page's slug, e.g. "helsinki". */
  city: string;
  currency: "EUR" | "VND" | "PLN" | "CZK" | "GBP" | "AUD" | "THB" | "JPY";
  areas: string[];
  /** URL slug → kind of service, in the order shown. */
  services: Record<string, ServiceSlug>;
  listings: Listing[];
  /** VaraaAi salons (Business.slug) shown first in each area. */
  varaaai: Record<string, string[]>;
  placeNames: Record<string, L>;
  /** Rough center of the city and each area, for maps of salons without coordinates. */
  centers: Record<string, [number, number]>;
  /** What follows an area's name in an English/Vietnamese heading ("Kamppi, Helsinki"). */
  cityTail: L;
  /** Vietnamese-market wording that differs from the kind's default name. */
  names?: Partial<Record<string, Partial<L>>>;
}

/** The Finnish markets' services (URL slug = kind of service). */
const FI_SERVICES: Record<string, ServiceSlug> = {
  ripsienpidennykset: "ripsienpidennykset",
  geelikynnet: "geelikynnet",
  hieronta: "hieronta",
  kasvohoidot: "kasvohoidot",
  kampaamo: "kampaamo",
  parturi: "parturi",
  meikkaus: "meikkaus",
};

function onePageCity(id: OnePageFi, name: string, listings: Listing[], center: [number, number]): Market {
  const names = { fi: name, en: name, vi: name };
  return {
    id,
    base: "/salongit",
    profileBase: "/salonki",
    city: id,
    currency: "EUR",
    areas: [],
    services: FI_SERVICES,
    listings,
    varaaai: {},
    placeNames: { [id]: names },
    cityTail: names,
    centers: { [id]: center },
  };
}

function onePageVnCity(id: OnePageVn): Market {
  const c = VN_CITIES[id];
  const names = { fi: c.en, en: c.en, vi: c.vi };
  return {
    id,
    base: "/salon",
    profileBase: "/tiem",
    city: id,
    currency: "VND",
    areas: [],
    services: {
      "lam-toc": "kampaamo",
      "lam-nail": "geelikynnet",
      "noi-mi": "ripsienpidennykset",
      "cham-soc-da-mat": "kasvohoidot",
      massage: "hieronta",
      "cat-toc-nam": "parturi",
    },
    listings: c.listings,
    varaaai: {},
    placeNames: { [id]: names },
    cityTail: names,
    centers: { [id]: c.center },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  };
}

/** The German cities' services. */
const DE_SERVICES: Record<string, ServiceSlug> = {
  nagelstudio: "geelikynnet",
  wimpernverlaengerung: "ripsienpidennykset",
  friseur: "kampaamo",
  barbershop: "parturi",
  kosmetikstudio: "kasvohoidot",
  massage: "hieronta",
  "make-up": "meikkaus",
};

function deCity(id: DeCityId): Market {
  const c = DE_CITIES[id];
  return {
    id,
    base: "/salons",
    profileBase: "/studio",
    city: id,
    currency: "EUR",
    areas: Object.keys(c.areas),
    services: DE_SERVICES,
    listings: c.listings,
    varaaai: {},
    placeNames: {
      [id]: { fi: c.en, en: c.en, vi: c.en, de: c.de },
      ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, { fi: x.name, en: x.name, vi: x.name, de: x.name }])),
    },
    cityTail: { fi: c.en, en: c.en, vi: c.en, de: c.de },
    centers: { [id]: c.center, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, x.center])) },
    names: { nagelstudio: { vi: "Làm nail", en: "Nail salons" }, kosmetikstudio: { vi: "Spa chăm sóc da mặt" } },
  };
}

/** The Polish cities' services. */
const PL_SERVICES: Record<string, ServiceSlug> = {
  paznokcie: "geelikynnet",
  "przedluzanie-rzes": "ripsienpidennykset",
  fryzjer: "kampaamo",
  "barber-shop": "parturi",
  "salon-kosmetyczny": "kasvohoidot",
  masaz: "hieronta",
  makijaz: "meikkaus",
};

function plCity(id: PlCityId): Market {
  const c = PL_CITIES[id];
  const names = { fi: c.fi ?? c.en, en: c.en, vi: c.en, de: c.de ?? c.pl, pl: c.pl };
  return {
    id,
    base: "/salony",
    profileBase: "/salon-urody",
    city: id,
    currency: "PLN",
    areas: Object.keys(c.areas),
    services: PL_SERVICES,
    listings: c.listings,
    varaaai: {},
    placeNames: { [id]: names, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, { fi: x.name, en: x.name, vi: x.name, de: x.name, pl: x.name }])) },
    cityTail: names,
    centers: { [id]: c.center, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, x.center])) },
    names: { paznokcie: { vi: "Làm nail", en: "Nail salons" }, "salon-kosmetyczny": { vi: "Spa chăm sóc da mặt" } },
  };
}

/** The Czech cities' services. */
const CZ_SERVICES: Record<string, ServiceSlug> = {
  manikura: "geelikynnet",
  "prodlouzeni-ras": "ripsienpidennykset",
  kadernictvi: "kampaamo",
  "barber-shop": "parturi",
  kosmetika: "kasvohoidot",
  masaze: "hieronta",
  liceni: "meikkaus",
};

function czCity(id: CzCityId): Market {
  const c = CZ_CITIES[id];
  const names = { fi: c.fi ?? c.en, en: c.en, vi: c.en, de: c.de ?? c.cs, pl: c.pl ?? c.cs, cs: c.cs };
  return {
    id,
    base: "/salony-krasy",
    profileBase: "/salon-krasy",
    city: id,
    currency: "CZK",
    areas: Object.keys(c.areas),
    services: CZ_SERVICES,
    listings: c.listings,
    varaaai: {},
    // Only Prague has areas, its districts: "Praha 5", "Prague 5", "Prag 5".
    placeNames: { [id]: names, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, { fi: x.cs, en: x.en, vi: x.en, de: x.cs.replace("Praha", "Prag"), pl: x.cs.replace("Praha", "Praga"), cs: x.cs }])) },
    cityTail: names,
    centers: { [id]: c.center, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, x.center])) },
    names: { manikura: { vi: "Làm nail", en: "Nail salons" }, kosmetika: { vi: "Spa chăm sóc da mặt" } },
  };
}

/** The British cities' services. The English names are the words people in the UK use. */
const GB_SERVICES: Record<string, ServiceSlug> = {
  "nail-salons": "geelikynnet",
  "eyelash-extensions": "ripsienpidennykset",
  hairdressers: "kampaamo",
  barbers: "parturi",
  "beauty-salons": "kasvohoidot",
  massage: "hieronta",
  "makeup-artists": "meikkaus",
};

function gbCity(id: GbCityId): Market {
  const c = GB_CITIES[id];
  const names = { fi: c.fi ?? c.en, en: c.en, vi: c.en };
  return {
    id,
    base: "/beauty",
    profileBase: "/beauty-salon",
    city: id,
    currency: "GBP",
    areas: Object.keys(c.areas),
    services: GB_SERVICES,
    listings: c.listings,
    varaaai: {},
    // Only London has areas, its boroughs.
    placeNames: { [id]: names, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, { fi: x.name, en: x.name, vi: x.name }])) },
    cityTail: names,
    centers: { [id]: c.center, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, x.center])) },
    names: {
      "nail-salons": { vi: "Làm nail", en: "Nail salons" },
      hairdressers: { en: "Hairdressers" },
      "beauty-salons": { vi: "Spa chăm sóc da mặt", en: "Beauty salons" },
      "makeup-artists": { en: "Make-up artists" },
    },
  };
}

/** The Australian cities have nail salons only (owner, 2026-12-24). Market ids and file names start with "au-":
 * Newcastle, Perth and Ipswich are British cities of the directory too. */
const AU_SERVICES: Record<string, ServiceSlug> = { "nail-salons": "geelikynnet" };

function auCity(id: AuCityId): Market {
  const c = AU_CITIES[id];
  const city = id.slice(3);
  const names = { fi: c.en, en: c.en, vi: c.en };
  return {
    id,
    base: "/australia",
    profileBase: "/nail-salon",
    city,
    currency: "AUD",
    areas: Object.keys(c.areas),
    services: AU_SERVICES,
    listings: c.listings,
    varaaai: {},
    // The five biggest cities have areas: councils (Sydney, Melbourne) or regions.
    placeNames: { [city]: names, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, { fi: x.name, en: x.name, vi: x.name }])) },
    cityTail: names,
    centers: { [city]: c.center, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, x.center])) },
    names: { "nail-salons": { vi: "Làm nail", en: "Nail salons" } },
  };
}

/** Thailand has nail salons only (owner, 2026-12-28). */
const TH_SERVICES: Record<string, ServiceSlug> = { "nail-salons": "geelikynnet" };

function thCity(id: ThCityId): Market {
  const c = TH_CITIES[id];
  const names = { fi: c.en, en: c.en, vi: c.en, th: c.th };
  return {
    id,
    base: "/thailand",
    profileBase: "/thailand/salon",
    city: id,
    currency: "THB",
    areas: Object.keys(c.areas),
    services: TH_SERVICES,
    listings: c.listings,
    varaaai: {},
    placeNames: { [id]: names, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, { fi: x.en, en: x.en, vi: x.en, th: x.th }])) },
    cityTail: names,
    centers: { [id]: c.center, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, x.center])) },
    names: { "nail-salons": { vi: "Tiệm nail", en: "Nail salons", fi: "Kynsistudiot", th: "ร้านทำเล็บ" } },
  };
}

/** Japan has nail salons only. */
const JP_SERVICES: Record<string, ServiceSlug> = { "nail-salons": "geelikynnet" };

function jpCity(id: JpCityId): Market {
  const c = JP_CITIES[id];
  const names = { fi: c.en, en: c.en, vi: c.en, ja: c.ja };
  return {
    id,
    base: "/japan",
    profileBase: "/japan/salon",
    city: id,
    currency: "JPY",
    areas: Object.keys(c.areas),
    services: JP_SERVICES,
    listings: c.listings,
    varaaai: {},
    placeNames: { [id]: names, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, { fi: x.en, en: x.en, vi: x.en, ja: x.ja }])) },
    // "渋谷区" is "東京都渋谷区", "北区" is "大阪市北区"
    cityTail: { ...names, ja: c.tail },
    centers: { [id]: c.center, ...Object.fromEntries(Object.entries(c.areas).map(([a, x]) => [a, x.center])) },
    names: { "nail-salons": { vi: "Tiệm nail", en: "Nail salons", fi: "Kynsistudiot", ja: "ネイルサロン" } },
  };
}

export const MARKETS: Record<MarketId, Market> = {
  fi: {
    id: "fi",
    base: "/salongit",
    profileBase: "/salonki",
    city: "helsinki",
    currency: "EUR",
    areas: ["kamppi", "hakaniemi", "sornainen", "kallio", "toolo", "itakeskus", "pasila"],
    services: FI_SERVICES,
    listings: helsinki,
    varaaai: {
      kamppi: ["moja-beauty"],
      hakaniemi: ["moja-beauty-hakaniemi"],
      sornainen: ["moja-beauty-sornainen"],
    },
    placeNames: {
      helsinki: { fi: "Helsinki", en: "Helsinki", vi: "Helsinki" },
      kamppi: { fi: "Kamppi", en: "Kamppi", vi: "Kamppi" },
      hakaniemi: { fi: "Hakaniemi", en: "Hakaniemi", vi: "Hakaniemi" },
      sornainen: { fi: "Sörnäinen", en: "Sörnäinen", vi: "Sörnäinen" },
      // Kallio = postal code 00510 (00500/00530 are the Sörnäinen and Hakaniemi pages).
      kallio: { fi: "Kallio", en: "Kallio", vi: "Kallio" },
      toolo: { fi: "Töölö", en: "Töölö", vi: "Töölö" },
      itakeskus: { fi: "Itäkeskus", en: "Itäkeskus", vi: "Itäkeskus" },
      pasila: { fi: "Pasila", en: "Pasila", vi: "Pasila" },
    },
    cityTail: { fi: "Helsinki", en: "Helsinki", vi: "Helsinki" },
    centers: {
      helsinki: [60.1699, 24.9384],
      kamppi: [60.1688, 24.931],
      hakaniemi: [60.179, 24.951],
      sornainen: [60.187, 24.961],
      kallio: [60.1875, 24.948],
      toolo: [60.181, 24.922],
      itakeskus: [60.2105, 25.081],
      pasila: [60.1985, 24.934],
    },
  },
  // Espoo and Vantaa: more Finnish cities, sharing /salongit/… and /salonki/…
  // with Helsinki (the route picks the city by its place slugs / salon ids).
  espoo: {
    id: "espoo",
    base: "/salongit",
    profileBase: "/salonki",
    city: "espoo",
    currency: "EUR",
    areas: ["tapiola", "leppavaara", "matinkyla"],
    services: FI_SERVICES,
    listings: espoo,
    varaaai: {},
    placeNames: {
      espoo: { fi: "Espoo", en: "Espoo", vi: "Espoo" },
      tapiola: { fi: "Tapiola", en: "Tapiola", vi: "Tapiola" },
      leppavaara: { fi: "Leppävaara", en: "Leppävaara", vi: "Leppävaara" },
      matinkyla: { fi: "Matinkylä", en: "Matinkylä", vi: "Matinkylä" },
    },
    cityTail: { fi: "Espoo", en: "Espoo", vi: "Espoo" },
    centers: {
      espoo: [60.2055, 24.6559],
      tapiola: [60.1757, 24.8052],
      leppavaara: [60.219, 24.8132],
      matinkyla: [60.1608, 24.7389],
    },
  },
  vantaa: {
    id: "vantaa",
    base: "/salongit",
    profileBase: "/salonki",
    city: "vantaa",
    currency: "EUR",
    areas: ["tikkurila", "myyrmaki"],
    services: FI_SERVICES,
    listings: vantaa,
    varaaai: {},
    placeNames: {
      vantaa: { fi: "Vantaa", en: "Vantaa", vi: "Vantaa" },
      tikkurila: { fi: "Tikkurila", en: "Tikkurila", vi: "Tikkurila" },
      myyrmaki: { fi: "Myyrmäki", en: "Myyrmäki", vi: "Myyrmäki" },
    },
    cityTail: { fi: "Vantaa", en: "Vantaa", vi: "Vantaa" },
    centers: {
      vantaa: [60.2934, 25.0378],
      tikkurila: [60.2925, 25.0441],
      myyrmaki: [60.2611, 24.8545],
    },
  },
  // Tampere, Turku and Oulu.
  tampere: {
    id: "tampere",
    base: "/salongit",
    profileBase: "/salonki",
    city: "tampere",
    currency: "EUR",
    areas: ["tampere-keskusta", "kaleva", "lielahti"],
    services: FI_SERVICES,
    listings: tampere,
    varaaai: {},
    placeNames: {
      tampere: { fi: "Tampere", en: "Tampere", vi: "Tampere" },
      "tampere-keskusta": { fi: "Tampereen keskusta", en: "Tampere city centre", vi: "Trung tâm Tampere" },
      kaleva: { fi: "Kaleva", en: "Kaleva", vi: "Kaleva" },
      lielahti: { fi: "Lielahti", en: "Lielahti", vi: "Lielahti" },
    },
    cityTail: { fi: "Tampere", en: "Tampere", vi: "Tampere" },
    centers: {
      tampere: [61.4978, 23.761],
      "tampere-keskusta": [61.498, 23.764],
      kaleva: [61.4985, 23.807],
      lielahti: [61.518, 23.669],
    },
  },
  turku: {
    id: "turku",
    base: "/salongit",
    profileBase: "/salonki",
    city: "turku",
    currency: "EUR",
    areas: ["turku-keskusta", "kupittaa"],
    services: FI_SERVICES,
    listings: turku,
    varaaai: {},
    placeNames: {
      turku: { fi: "Turku", en: "Turku", vi: "Turku" },
      "turku-keskusta": { fi: "Turun keskusta", en: "Turku city centre", vi: "Trung tâm Turku" },
      kupittaa: { fi: "Kupittaa", en: "Kupittaa", vi: "Kupittaa" },
    },
    cityTail: { fi: "Turku", en: "Turku", vi: "Turku" },
    centers: {
      turku: [60.4518, 22.2666],
      "turku-keskusta": [60.4515, 22.267],
      kupittaa: [60.449, 22.296],
    },
  },
  oulu: {
    id: "oulu",
    base: "/salongit",
    profileBase: "/salonki",
    city: "oulu",
    currency: "EUR",
    areas: ["oulu-keskusta", "haukipudas"],
    services: FI_SERVICES,
    listings: oulu,
    varaaai: {},
    placeNames: {
      oulu: { fi: "Oulu", en: "Oulu", vi: "Oulu" },
      "oulu-keskusta": { fi: "Oulun keskusta", en: "Oulu city centre", vi: "Trung tâm Oulu" },
      haukipudas: { fi: "Haukipudas", en: "Haukipudas", vi: "Haukipudas" },
    },
    cityTail: { fi: "Oulu", en: "Oulu", vi: "Oulu" },
    centers: {
      oulu: [65.0121, 25.4651],
      "oulu-keskusta": [65.0125, 25.4685],
      haukipudas: [65.1765, 25.3525],
    },
  },
  lahti: onePageCity("lahti", "Lahti", lahti, [60.9834, 25.6561]),
  kuopio: onePageCity("kuopio", "Kuopio", kuopio, [62.8924, 27.6783]),
  jyvaskyla: onePageCity("jyvaskyla", "Jyväskylä", jyvaskyla, [62.2415, 25.7482]),
  pori: onePageCity("pori", "Pori", pori, [61.4851, 21.7974]),
  hameenlinna: onePageCity("hameenlinna", "Hämeenlinna", hameenlinna, [60.9957, 24.4643]),
  rovaniemi: onePageCity("rovaniemi", "Rovaniemi", rovaniemi, [66.5025, 25.7312]),
  joensuu: onePageCity("joensuu", "Joensuu", joensuu, [62.6011, 29.7632]),
  seinajoki: onePageCity("seinajoki", "Seinäjoki", seinajoki, [62.7903, 22.8403]),
  vaasa: onePageCity("vaasa", "Vaasa", vaasa, [63.0951, 21.6165]),
  kokkola: onePageCity("kokkola", "Kokkola", kokkola, [63.8378, 23.1305]),
  kouvola: onePageCity("kouvola", "Kouvola", kouvola, [60.8681, 26.7042]),
  porvoo: onePageCity("porvoo", "Porvoo", porvoo, [60.3947, 25.6642]),
  lappeenranta: onePageCity("lappeenranta", "Lappeenranta", lappeenranta, [61.0583, 28.1887]),
  jarvenpaa: onePageCity("jarvenpaa", "Järvenpää", jarvenpaa, [60.4737, 25.0899]),
  hyvinkaa: onePageCity("hyvinkaa", "Hyvinkää", hyvinkaa, [60.6307, 24.8597]),
  lohja: onePageCity("lohja", "Lohja", lohja, [60.2487, 24.0654]),
  salo: onePageCity("salo", "Salo", salo, [60.3843, 23.1263]),
  rauma: onePageCity("rauma", "Rauma", rauma, [61.1272, 21.5113]),
  mikkeli: onePageCity("mikkeli", "Mikkeli", mikkeli, [61.6886, 27.2723]),
  kotka: onePageCity("kotka", "Kotka", kotka, [60.4664, 26.9458]),
  kerava: onePageCity("kerava", "Kerava", kerava, [60.4034, 25.105]),
  kirkkonummi: onePageCity("kirkkonummi", "Kirkkonummi", kirkkonummi, [60.1236, 24.4384]),
  tuusula: onePageCity("tuusula", "Tuusula", tuusula, [60.4036, 25.0292]),
  nurmijarvi: onePageCity("nurmijarvi", "Nurmijärvi", nurmijarvi, [60.4642, 24.8073]),
  vihti: onePageCity("vihti", "Vihti", vihti, [60.3331, 24.3316]),
  riihimaki: onePageCity("riihimaki", "Riihimäki", riihimaki, [60.7385, 24.7727]),
  nokia: onePageCity("nokia", "Nokia", nokia, [61.478, 23.5085]),
  ylojarvi: onePageCity("ylojarvi", "Ylöjärvi", ylojarvi, [61.5563, 23.5961]),
  kangasala: onePageCity("kangasala", "Kangasala", kangasala, [61.4633, 24.0723]),
  sastamala: onePageCity("sastamala", "Sastamala", sastamala, [61.3403, 22.9088]),
  raisio: onePageCity("raisio", "Raisio", raisio, [60.4859, 22.169]),
  forssa: onePageCity("forssa", "Forssa", forssa, [60.8146, 23.6215]),
  imatra: onePageCity("imatra", "Imatra", imatra, [61.1909, 28.768]),
  savonlinna: onePageCity("savonlinna", "Savonlinna", savonlinna, [61.8688, 28.8794]),
  kajaani: onePageCity("kajaani", "Kajaani", kajaani, [64.225, 27.7333]),
  iisalmi: onePageCity("iisalmi", "Iisalmi", iisalmi, [63.557, 27.189]),
  kemi: onePageCity("kemi", "Kemi", kemi, [65.7364, 24.5637]),
  tornio: onePageCity("tornio", "Tornio", tornio, [65.8481, 24.1466]),
  vn: {
    id: "vn",
    base: "/salon",
    profileBase: "/tiem",
    city: "ho-chi-minh",
    currency: "VND",
    areas: ["quan-1", "quan-3", "phu-nhuan", "binh-thanh", "quan-7", "quan-10", "tan-binh", "go-vap", "quan-2", "quan-5", "tan-phu", "binh-tan"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: hoChiMinh,
    // The VaraaAi salons in Vietnam are demo salons so far — none shown first.
    varaaai: {},
    // "trang-diem" (make-up) is left out: almost every studio shows its address
    // only on Facebook, and too few could be checked (2026-12-02).
    placeNames: {
      "ho-chi-minh": { vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City", fi: "Ho Chi Minh City" },
      "quan-1": { vi: "Quận 1", en: "District 1", fi: "District 1" },
      "quan-3": { vi: "Quận 3", en: "District 3", fi: "District 3" },
      "phu-nhuan": { vi: "Phú Nhuận", en: "Phu Nhuan", fi: "Phu Nhuan" },
      "binh-thanh": { vi: "Bình Thạnh", en: "Binh Thanh", fi: "Binh Thanh" },
      "quan-7": { vi: "Quận 7", en: "District 7", fi: "District 7" },
      "quan-10": { vi: "Quận 10", en: "District 10", fi: "District 10" },
      "tan-binh": { vi: "Tân Bình", en: "Tan Binh", fi: "Tan Binh" },
      "go-vap": { vi: "Gò Vấp", en: "Go Vap", fi: "Go Vap" },
      "quan-2": { vi: "Quận 2", en: "District 2", fi: "District 2" },
      "quan-5": { vi: "Quận 5", en: "District 5", fi: "District 5" },
      "tan-phu": { vi: "Tân Phú", en: "Tan Phu", fi: "Tan Phu" },
      "binh-tan": { vi: "Bình Tân", en: "Binh Tan", fi: "Binh Tan" },
    },
    cityTail: { vi: "TP.HCM", en: "Ho Chi Minh City", fi: "Ho Chi Minh City" },
    centers: {
      "ho-chi-minh": [10.7769, 106.7009],
      "quan-1": [10.7769, 106.7009],
      "quan-3": [10.784, 106.684],
      "phu-nhuan": [10.799, 106.68],
      "binh-thanh": [10.8106, 106.7091],
      "quan-7": [10.734, 106.722],
      "quan-10": [10.773, 106.668],
      "tan-binh": [10.801, 106.652],
      "go-vap": [10.838, 106.665],
      "quan-2": [10.795, 106.735],
      "quan-5": [10.756, 106.667],
      "tan-phu": [10.79, 106.628],
      "binh-tan": [10.765, 106.603],
    },
    // Vietnamese names as people search them ("salon tóc quận 1", "spa chăm sóc da mặt quận 1").
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  // Hà Nội: a second Vietnamese city, sharing /salon/… and /tiem/… with
  // Ho Chi Minh City (the route picks the city by its place slugs).
  hn: {
    id: "hn",
    base: "/salon",
    profileBase: "/tiem",
    city: "ha-noi",
    currency: "VND",
    areas: ["hoan-kiem", "ba-dinh", "dong-da", "cau-giay", "hai-ba-trung", "tay-ho", "thanh-xuan", "hoang-mai"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: haNoi,
    // The VaraaAi salon in Hà Nội is a demo salon — none shown first.
    varaaai: {},
    placeNames: {
      "ha-noi": { vi: "Hà Nội", en: "Hanoi", fi: "Hanoi" },
      "hoan-kiem": { vi: "Hoàn Kiếm", en: "Hoan Kiem", fi: "Hoan Kiem" },
      "ba-dinh": { vi: "Ba Đình", en: "Ba Dinh", fi: "Ba Dinh" },
      "dong-da": { vi: "Đống Đa", en: "Dong Da", fi: "Dong Da" },
      "cau-giay": { vi: "Cầu Giấy", en: "Cau Giay", fi: "Cau Giay" },
      "hai-ba-trung": { vi: "Hai Bà Trưng", en: "Hai Ba Trung", fi: "Hai Ba Trung" },
      "tay-ho": { vi: "Tây Hồ", en: "Tay Ho", fi: "Tay Ho" },
      "thanh-xuan": { vi: "Thanh Xuân", en: "Thanh Xuan", fi: "Thanh Xuan" },
      "hoang-mai": { vi: "Hoàng Mai", en: "Hoang Mai", fi: "Hoang Mai" },
    },
    centers: {
      "ha-noi": [21.0278, 105.8342],
      "hoan-kiem": [21.0285, 105.852],
      "ba-dinh": [21.035, 105.825],
      "dong-da": [21.015, 105.825],
      "cau-giay": [21.033, 105.795],
      "hai-ba-trung": [21.006, 105.857],
      "tay-ho": [21.07, 105.818],
      "thanh-xuan": [20.993, 105.811],
      "hoang-mai": [20.975, 105.857],
    },
    cityTail: { vi: "Hà Nội", en: "Hanoi", fi: "Hanoi" },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  // Đà Nẵng: a third Vietnamese city, also under /salon/… and /tiem/….
  dn: {
    id: "dn",
    base: "/salon",
    profileBase: "/tiem",
    city: "da-nang",
    currency: "VND",
    areas: ["hai-chau", "son-tra", "ngu-hanh-son", "thanh-khe"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: daNang,
    // The VaraaAi salon in Đà Nẵng is a demo salon — none shown first.
    varaaai: {},
    placeNames: {
      "da-nang": { vi: "Đà Nẵng", en: "Da Nang", fi: "Da Nang" },
      "hai-chau": { vi: "Hải Châu", en: "Hai Chau", fi: "Hai Chau" },
      "son-tra": { vi: "Sơn Trà", en: "Son Tra", fi: "Son Tra" },
      "ngu-hanh-son": { vi: "Ngũ Hành Sơn", en: "Ngu Hanh Son", fi: "Ngu Hanh Son" },
      "thanh-khe": { vi: "Thanh Khê", en: "Thanh Khe", fi: "Thanh Khe" },
    },
    centers: {
      "da-nang": [16.0544, 108.2022],
      "hai-chau": [16.0544, 108.2125],
      "son-tra": [16.075, 108.235],
      "ngu-hanh-son": [16.0, 108.25],
      "thanh-khe": [16.065, 108.185],
    },
    cityTail: { vi: "Đà Nẵng", en: "Da Nang", fi: "Da Nang" },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  // Hải Phòng and Cần Thơ, also under /salon/… and /tiem/….
  hp: {
    id: "hp",
    base: "/salon",
    profileBase: "/tiem",
    city: "hai-phong",
    currency: "VND",
    areas: ["le-chan", "ngo-quyen", "hong-bang", "hai-an"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: haiPhong,
    varaaai: {},
    placeNames: {
      "hai-phong": { vi: "Hải Phòng", en: "Hai Phong", fi: "Hai Phong" },
      "le-chan": { vi: "Lê Chân", en: "Le Chan", fi: "Le Chan" },
      "ngo-quyen": { vi: "Ngô Quyền", en: "Ngo Quyen", fi: "Ngo Quyen" },
      "hong-bang": { vi: "Hồng Bàng", en: "Hong Bang", fi: "Hong Bang" },
      "hai-an": { vi: "Hải An", en: "Hai An", fi: "Hai An" },
    },
    centers: {
      "hai-phong": [20.853, 106.686],
      "le-chan": [20.846, 106.677],
      "ngo-quyen": [20.855, 106.697],
      "hong-bang": [20.861, 106.676],
      "hai-an": [20.835, 106.715],
    },
    cityTail: { vi: "Hải Phòng", en: "Hai Phong", fi: "Hai Phong" },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  // Huế.
  hue: {
    id: "hue",
    base: "/salon",
    profileBase: "/tiem",
    city: "hue",
    currency: "VND",
    areas: ["thuan-hoa", "phu-xuan"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: hue,
    varaaai: {},
    placeNames: {
      hue: { vi: "Huế", en: "Hue", fi: "Hue" },
      "thuan-hoa": { vi: "Thuận Hóa", en: "Thuan Hoa", fi: "Thuan Hoa" },
      "phu-xuan": { vi: "Phú Xuân", en: "Phu Xuan", fi: "Phu Xuan" },
    },
    centers: {
      hue: [16.463, 107.59],
      "thuan-hoa": [16.457, 107.595],
      "phu-xuan": [16.475, 107.577],
    },
    cityTail: { vi: "Huế", en: "Hue", fi: "Hue" },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  // Vũng Tàu.
  vt: {
    id: "vt",
    base: "/salon",
    profileBase: "/tiem",
    city: "vung-tau",
    currency: "VND",
    areas: ["trung-tam-vung-tau", "tam-thang", "rach-dua"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: vungTau,
    varaaai: {},
    placeNames: {
      "vung-tau": { vi: "Vũng Tàu", en: "Vung Tau", fi: "Vung Tau" },
      "trung-tam-vung-tau": { vi: "Trung tâm Vũng Tàu", en: "Vung Tau centre", fi: "Vung Tau centre" },
      "tam-thang": { vi: "Tam Thắng", en: "Tam Thang", fi: "Tam Thang" },
      "rach-dua": { vi: "Rạch Dừa", en: "Rach Dua", fi: "Rach Dua" },
    },
    centers: {
      "vung-tau": [10.355, 107.085],
      "trung-tam-vung-tau": [10.346, 107.078],
      "tam-thang": [10.362, 107.095],
      "rach-dua": [10.4, 107.115],
    },
    cityTail: { vi: "Vũng Tàu", en: "Vung Tau", fi: "Vung Tau" },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  // Nha Trang.
  nt: {
    id: "nt",
    base: "/salon",
    profileBase: "/tiem",
    city: "nha-trang",
    currency: "VND",
    areas: ["trung-tam-nha-trang", "bac-nha-trang", "tay-nha-trang", "nam-nha-trang"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: nhaTrang,
    varaaai: {},
    placeNames: {
      "nha-trang": { vi: "Nha Trang", en: "Nha Trang", fi: "Nha Trang" },
      "trung-tam-nha-trang": { vi: "Trung tâm Nha Trang", en: "Nha Trang centre", fi: "Nha Trang centre" },
      "bac-nha-trang": { vi: "Bắc Nha Trang", en: "North Nha Trang", fi: "North Nha Trang" },
      "tay-nha-trang": { vi: "Tây Nha Trang", en: "West Nha Trang", fi: "West Nha Trang" },
      "nam-nha-trang": { vi: "Nam Nha Trang", en: "South Nha Trang", fi: "South Nha Trang" },
    },
    centers: {
      "nha-trang": [12.248, 109.19],
      "trung-tam-nha-trang": [12.243, 109.19],
      "bac-nha-trang": [12.278, 109.198],
      "tay-nha-trang": [12.263, 109.178],
      "nam-nha-trang": [12.236, 109.18],
    },
    cityTail: { vi: "Nha Trang", en: "Nha Trang", fi: "Nha Trang" },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  // Biên Hòa.
  bh: {
    id: "bh",
    base: "/salon",
    profileBase: "/tiem",
    city: "bien-hoa",
    currency: "VND",
    areas: ["tran-bien", "tam-hiep", "long-binh", "trang-dai"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: bienHoa,
    varaaai: {},
    placeNames: {
      "bien-hoa": { vi: "Biên Hòa", en: "Bien Hoa", fi: "Bien Hoa" },
      "tran-bien": { vi: "Trấn Biên", en: "Tran Bien", fi: "Tran Bien" },
      "tam-hiep": { vi: "Tam Hiệp", en: "Tam Hiep", fi: "Tam Hiep" },
      "long-binh": { vi: "Long Bình", en: "Long Binh", fi: "Long Binh" },
      "trang-dai": { vi: "Trảng Dài", en: "Trang Dai", fi: "Trang Dai" },
    },
    centers: {
      "bien-hoa": [10.957, 106.843],
      "tran-bien": [10.953, 106.82],
      "tam-hiep": [10.948, 106.857],
      "long-binh": [10.95, 106.89],
      "trang-dai": [10.985, 106.855],
    },
    cityTail: { vi: "Biên Hòa", en: "Bien Hoa", fi: "Bien Hoa" },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  // Cần Thơ.
  ct: {
    id: "ct",
    base: "/salon",
    profileBase: "/tiem",
    city: "can-tho",
    currency: "VND",
    areas: ["ninh-kieu", "cai-rang", "binh-thuy"],
    services: {
      "noi-mi": "ripsienpidennykset",
      "lam-nail": "geelikynnet",
      massage: "hieronta",
      "cham-soc-da-mat": "kasvohoidot",
      "lam-toc": "kampaamo",
      "cat-toc-nam": "parturi",
    },
    listings: canTho,
    varaaai: {},
    placeNames: {
      "can-tho": { vi: "Cần Thơ", en: "Can Tho", fi: "Can Tho" },
      "ninh-kieu": { vi: "Ninh Kiều", en: "Ninh Kieu", fi: "Ninh Kieu" },
      "cai-rang": { vi: "Cái Răng", en: "Cai Rang", fi: "Cai Rang" },
      "binh-thuy": { vi: "Bình Thủy", en: "Binh Thuy", fi: "Binh Thuy" },
    },
    centers: {
      "can-tho": [10.034, 105.765],
      "ninh-kieu": [10.03, 105.768],
      "cai-rang": [10.005, 105.785],
      "binh-thuy": [10.067, 105.745],
    },
    cityTail: { vi: "Cần Thơ", en: "Can Tho", fi: "Can Tho" },
    names: { "lam-nail": { vi: "Làm nail" }, "lam-toc": { vi: "Salon tóc" }, "cham-soc-da-mat": { vi: "Spa chăm sóc da mặt" } },
  },
  ...(Object.fromEntries(ONE_PAGE_VN.map((id) => [id, onePageVnCity(id)])) as Record<OnePageVn, Market>),
  ...(Object.fromEntries(DE_IDS.map((id) => [id, deCity(id)])) as Record<DeCityId, Market>),
  ...(Object.fromEntries(PL_IDS.map((id) => [id, plCity(id)])) as Record<PlCityId, Market>),
  ...(Object.fromEntries(CZ_IDS.map((id) => [id, czCity(id)])) as Record<CzCityId, Market>),
  ...(Object.fromEntries(GB_IDS.map((id) => [id, gbCity(id)])) as Record<GbCityId, Market>),
  ...(Object.fromEntries(TH_IDS.map((id) => [id, thCity(id)])) as Record<ThCityId, Market>),
  ...(Object.fromEntries(JP_IDS.map((id) => [id, jpCity(id)])) as Record<JpCityId, Market>),
  ...(Object.fromEntries(AU_IDS.map((id) => [id, auCity(id)])) as Record<AuCityId, Market>),
};

export type Country = "FI" | "VN" | "DE" | "PL" | "CZ" | "GB" | "AU" | "TH" | "JP";
export function countryOf(m: Market): Country {
  return m.currency === "VND" ? "VN" : m.currency === "PLN" ? "PL" : m.currency === "CZK" ? "CZ" : m.currency === "GBP" ? "GB" : m.currency === "AUD" ? "AU" : m.currency === "THB" ? "TH" : m.currency === "JPY" ? "JP" : m.base === "/salons" ? "DE" : "FI";
}

/** Languages besides vi, en and fi that a country's directory pages are offered to Google in. */
export const OWN_LANGUAGE: Partial<Record<Country, "de" | "pl" | "cs" | "th" | "ja">> = { DE: "de", PL: "pl", CZ: "cs", TH: "th", JP: "ja" };

/** The directory is written in these languages; German pages are for Google only in Germany, Polish ones in Poland, Czech ones in the Czech Republic, Thai ones in Thailand, Japanese ones in Japan. */
export function isDirectoryLocale(locale: string) {
  return locale === "vi" || locale === "en" || locale === "fi" || locale === "de" || locale === "pl" || locale === "cs" || locale === "th" || locale === "ja";
}
/** Canonical, hreflang and robots of a directory page. `full`: enough salons to be indexed. */
export function directorySeo(m: Market, path: string, locale: string, full = true) {
  const own = OWN_LANGUAGE[countryOf(m)];
  const alternates = alternatesFor(path, locale);
  return {
    alternates: {
      ...alternates,
      languages: {
        ...alternates?.languages,
        ...(own ? { [own]: localizedUrl(own, path) } : {}),
        // The English page is also the page for the UK or Australia.
        ...(m.currency === "GBP" ? { "en-GB": localizedUrl("en", path) } : {}),
        ...(m.currency === "AUD" ? { "en-AU": localizedUrl("en", path) } : {}),
        // Visitors of any other language: English, except for the salons in Vietnam.
        "x-default": localizedUrl(m.currency === "VND" ? "vi" : "en", path),
      },
    },
    robots: { index: full && (locale === own || (locale !== "de" && locale !== "pl" && locale !== "cs" && locale !== "th" && locale !== "ja")), follow: true },
  };
}

// Salons that look closed (no Facebook post for over 2 years) are left out everywhere, and
// those quiet for 1-2 years come last. Made by C:\Hieparaaai-seo	oolsb_apply.py;
// taking an id out of the file brings the salon back.
const HIDDEN = new Set<string>(activity.hidden);
const QUIET = new Set<string>(activity.quiet);
for (const m of Object.values(MARKETS)) {
  const shown = m.listings.filter((l) => !HIDDEN.has(l.id));
  m.listings = [...shown.filter((l) => !QUIET.has(l.id)), ...shown.filter((l) => QUIET.has(l.id))];
}

export const ALL_LISTINGS = Object.values(MARKETS).flatMap((m) => m.listings);
export const LISTING_IDS = new Set(ALL_LISTINGS.map((l) => l.id));
export const VARAAAI_SLUGS = new Set(Object.values(MARKETS).flatMap((m) => Object.values(m.varaaai).flat()));

/** VaraaAi category each kind of service belongs to. */
export const SERVICE_CATEGORY: Record<ServiceSlug, string> = {
  ripsienpidennykset: "eyebrows-lashes",
  geelikynnet: "nails",
  hieronta: "spa-massage",
  kasvohoidot: "skincare",
  kampaamo: "hair-salon",
  parturi: "barber",
  meikkaus: "makeup",
};

/** Which of a salon's own VaraaAi services count as this kind of service. */
export const SERVICE_MATCH: Record<ServiceSlug, RegExp> = {
  ripsienpidennykset: /ripsienpidenn|ripset|ripsi|lash|nối mi|noi mi|\bmi\b/i,
  geelikynnet: /geeli|rakenne|kynn|kynsi|gel|nail|móng|mong|akryyli|acryl/i,
  hieronta: /hieronta|hieronnat|massage|mát xa|mat xa|matxa/i,
  kasvohoidot: /kasvohoi|ihonhoi|facial|da mặt|chăm sóc da|kuorinta|peeling/i,
  kampaamo: /kampaamo|hius|hiusten|värjäys|raidat|balayage|haircut|hair|tóc/i,
  parturi: /parturi|miesten|barber|parta|parran|beard|cắt tóc nam|fade/i,
  meikkaus: /meik|ehostus|makeup|make-up|trang điểm/i,
};

/** Services that match the words above but are not the service itself
 * (removal, tint, lift, brows, a single-nail repair) — kept out of the list and the price range. */
export const SERVICE_EXCLUDE: Record<ServiceSlug, RegExp> = {
  ripsienpidennykset: /poisto|värj|kestotaivut|kulm|removal|tint|lift|brow|tháo|nhuộm|uốn|chân mày/i,
  geelikynnet: /poisto|removal|tháo|korjaus|repair|kynnen|one nail|varpa|jalka|pedi|toe/i,
  hieronta: /lahjakortti|gift/i,
  kasvohoidot: /kulm|ripsi|lash|brow/i,
  kampaamo: /miesten|parta|parran|beard|ripsi|kulm|lash|brow|nam\b/i,
  parturi: /naisten|women|ripsi|kulm|lash|brow/i,
  meikkaus: /poisto|removal|kestopigment|microblading/i,
};

export function serviceSlugs(m: Market) {
  return Object.keys(m.services);
}
export function places(m: Market) {
  return [m.city, ...m.areas];
}
export function isService(m: Market, s: string) {
  return Object.prototype.hasOwnProperty.call(m.services, s);
}
export function isPlace(m: Market, p: string) {
  return places(m).includes(p);
}
export function kindOf(m: Market, s: string): ServiceSlug {
  return m.services[s];
}
export function areasOf(m: Market, place: string): string[] {
  // A city page also has the salons outside the named areas (their area is the city itself).
  return place === m.city ? [...m.areas, m.city] : [place];
}
export function listingsFor(m: Market, service: string, place: string) {
  const areas = areasOf(m, place);
  return m.listings.filter((l) => areas.includes(l.area) && l.services.includes(service));
}
export function varaaaiSlugsFor(m: Market, place: string) {
  return areasOf(m, place).flatMap((a) => m.varaaai[a] ?? []);
}
export function pagePath(m: Market, service: string, place: string) {
  return `${m.base}/${service}/${place}`;
}
export function langOf(locale: string): Lang {
  return locale === "fi" || locale === "en" || locale === "de" || locale === "pl" || locale === "cs" || locale === "th" || locale === "ja" ? locale : "vi";
}
/** An Australian region that already names its city: "Brisbane North", "City of Sydney". */
const namesItsCity = (m: Market, p: string) => m.currency === "AUD" && p.includes(m.cityTail.en);
/** "Kamppi, Helsinki"; a city centre's name already includes its city, and so does "Prague 5". */
export function placeInCity(m: Market, place: string, lang: Lang) {
  const p = placeName(m, place, lang);
  return place === m.city || place === `${m.city}-keskusta` || m.currency === "CZK" || place === "city-of-london" || namesItsCity(m, p) ? p : lang === "ja" && m.currency === "JPY" ? `${m.cityTail.ja}${p}` : `${p}, ${m.cityTail[lang] ?? m.cityTail.en}`;
}
/** "Berlin Mitte", "Warszawa Wola"; "Praha 5" already names its city. */
export function cityThenPlace(m: Market, place: string, lang: Lang) {
  const p = placeName(m, place, lang);
  return place === m.city || m.currency === "CZK" || namesItsCity(m, p) ? p : `${m.cityTail[lang] ?? m.cityTail.en} ${p}`;
}
export function placeName(m: Market, place: string, lang: Lang) {
  return m.placeNames[place]?.[lang] ?? m.placeNames[place]?.en ?? place;
}

const SERVICE_NAME: Record<ServiceSlug, Record<Lang, string>> = {
  ripsienpidennykset: { fi: "Ripsienpidennykset", en: "Eyelash extensions", vi: "Nối mi", de: "Wimpernverlängerung", pl: "Przedłużanie rzęs", cs: "Prodloužení řas", th: "ต่อขนตา" , ja: "まつげエクステ"},
  geelikynnet: { fi: "Geelikynnet", en: "Gel nails", vi: "Làm móng gel", de: "Nagelstudio", pl: "Paznokcie", cs: "Manikúra", th: "ทำเล็บเจล" , ja: "ジェルネイル"},
  hieronta: { fi: "Hieronta", en: "Massage", vi: "Massage", de: "Massage", pl: "Masaż", cs: "Masáže", th: "นวด" , ja: "マッサージ"},
  kasvohoidot: { fi: "Kasvohoidot", en: "Facials", vi: "Chăm sóc da mặt", de: "Kosmetikstudio", pl: "Salon kosmetyczny", cs: "Kosmetika", th: "ทรีตเมนต์ผิวหน้า" , ja: "フェイシャル"},
  kampaamo: { fi: "Kampaamo", en: "Hair salons", vi: "Làm tóc", de: "Friseur", pl: "Fryzjer", cs: "Kadeřnictví", th: "ร้านทำผม" , ja: "ヘアサロン"},
  parturi: { fi: "Parturi", en: "Barbers", vi: "Cắt tóc nam", de: "Barbershop", pl: "Barber shop", cs: "Barber shop", th: "บาร์เบอร์" , ja: "バーバー"},
  meikkaus: { fi: "Meikkaus", en: "Make-up", vi: "Trang điểm", de: "Make-up", pl: "Makijaż", cs: "Líčení", th: "แต่งหน้า" , ja: "メイク"},
};
export function serviceName(m: Market, service: string, lang: Lang) {
  return m.names?.[service]?.[lang] ?? SERVICE_NAME[kindOf(m, service)]?.[lang] ?? service;
}

export const PLATFORM_NAME: Record<string, string> = {
  timma: "Timma",
  booksalon: "Booksalon",
  fresha: "Fresha",
  treatwell: "Treatwell",
  planity: "Planity",
  booksy: "Booksy",
  moment: "Moment.pl",
  versum: "Versum",
  reservio: "Reservio",
  reservanto: "Reservanto",
  notino: "Notino",
  noona: "Noona",
  bookio: "Bookio",
  salonkee: "Salonkee",
  varaaheti: "Varaaheti",
  phorest: "Phorest",
  timely: "Timely",
  vagaro: "Vagaro",
  square: "Square",
  nearcut: "Nearcut",
  slick: "Slick",
  salonized: "Salonized",
  ovatu: "Ovatu",
  acuity: "Acuity",
  setmore: "Setmore",
  mindbody: "Mindbody",
  kitomba: "Kitomba",
  honee: "Honee",
  facebook: "Facebook",
  zalo: "Zalo",
  line: "LINE",
  hotpepper: "HOT PEPPER Beauty",
  nailbook: "Nailbook",
  reserva: "RESERVA",
  airreserve: "Airリザーブ",
  coubic: "STORES 予約",
  minimo: "minimo",
};

/** "Ripsienpidennykset Kamppi" / "Eyelash extensions in Kamppi, Helsinki" / "Nối mi Quận 1, TP.HCM". */
export function pageHeading(m: Market, service: string, place: string, lang: Lang) {
  const s = serviceName(m, service, lang);
  const p = placeName(m, place, lang);
  const full = placeInCity(m, place, lang);
  if (lang === "fi") return `${s} ${p}`;
  if (lang === "en") return `${s} ${enIn(full)}`;
  if (lang === "de" || lang === "pl" || lang === "cs") return `${s} ${cityThenPlace(m, place, lang)}`;
  if (lang === "th") return `${s} ${full}`;
  if (lang === "ja") return `${full}の${s}`;
  return m.currency === "VND" ? `${s} ${full}` : `${s} tại ${full}`;
}

export function fmtMoney(n: number, currency: Market["currency"], lang: Lang) {
  return new Intl.NumberFormat(lang === "fi" ? "fi-FI" : lang === "en" ? (currency === "AUD" ? "en-AU" : "en-IE") : lang === "de" ? "de-DE" : lang === "pl" ? "pl-PL" : lang === "cs" ? "cs-CZ" : lang === "th" ? "th-TH-u-ca-gregory" : lang === "ja" ? "ja-JP" : "vi-VN", {
    style: "currency",
    currency,
    ...(currency === "JPY" ? { currencyDisplay: "narrowSymbol" } : {}),
    maximumFractionDigits: currency === "VND" || n % 1 === 0 ? 0 : 2,
  }).format(n);
}

export function fmtDate(iso: string, lang: Lang) {
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : lang === "en" ? "en-GB" : lang === "de" ? "de-DE" : lang === "pl" ? "pl-PL" : lang === "cs" ? "cs-CZ" : lang === "th" ? "th-TH-u-ca-gregory" : lang === "ja" ? "ja-JP" : "vi-VN", { day: "numeric", month: "numeric", year: "numeric" }).format(d);
}

export const LISTING_STRINGS = {
  fi: {
    crumb: "Salongit",
    priceRange: (lo: string, hi: string) => `Hinnat noin ${lo}–${hi}`,
    bookNowTitle: "Varaa heti VaraaAissa",
    bookNowSub: "Näet vapaat ajat ja varaus vahvistuu heti, ilman puhelua.",
    bookNow: "Varaa aika",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `Muut salongit: ${p}`,
    allTitle: (p: string) => `Salongit: ${p}`,
    othersSub: "Tiedot ja hinnat on koottu salonkien omilta sivuilta ja avoimesta Overture Maps -aineistosta. Varaus tehdään salongin omassa varausjärjestelmässä.",
    othersOrder: "Ensin näytetään parhaiten arvioidut salongit (vähintään 3 arviota ja 4 tähteä), muut satunnaisessa järjestyksessä.",
    bookThere: "Varaa aika",
    details: "Katso tiedot",
    bookVia: (platform: string) => `Varaus: ${platform}`,
    website: "Verkkosivut",
    call: "Soita",
    noPrices: "Hinnat salongin sivuilla",
    priceSource: (date: string) => `Hinnat salongin omilta sivuilta, tarkistettu ${date}. Tarkista ajantasainen hinta salongilta.`,
    claim: "Onko tämä sinun salonkisi? Ota sivu ilmaiseksi haltuun ja ota varaukset vastaan suoraan, ilman välityspalkkioita.",
    claimCta: "Ota sivu haltuun",
    otherPlaces: "Muut alueet",
    otherServices: "Muut palvelut",
    otherCities: "Muut kaupungit",
    ownerTitle: "Salongin omistaja?",
    ownerBody: "VaraaAi on ilmainen ajanvaraus salongeille: oma varaussivu, muistutukset ja kanta-asiakaskortti. Ei provisiota asiakkaista, jotka löytävät sinut täältä.",
    ownerCta: "Aloita ilmaiseksi",
    faqTitle: "Usein kysyttyä",
    guidesTitle: "Hyödyllistä luettavaa ennen varausta",
    empty: "Tälle alueelle ei ole vielä lisätty muita salonkeja.",
    areaCount: (n: number) => `${n} salonkia`,
  },
  en: {
    crumb: "Salons",
    priceRange: (lo: string, hi: string) => `Prices about ${lo}–${hi}`,
    bookNowTitle: "Book instantly on VaraaAi",
    bookNowSub: "See free times and get your booking confirmed at once, no phone call needed.",
    bookNow: "Book now",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `More salons ${enIn(p)}`,
    allTitle: (p: string) => `Salons ${enIn(p)}`,
    othersSub: "Details and prices come from the salons' own pages and Overture Maps open data. Booking happens in the salon's own booking system.",
    othersOrder: "The best-rated salons come first (at least 3 reviews and 4 stars), the others in random order.",
    bookThere: "Book",
    details: "See details",
    bookVia: (platform: string) => `Booking: ${platform}`,
    website: "Website",
    call: "Call",
    noPrices: "Prices on the salon's website",
    priceSource: (date: string) => `Prices from the salon's own website, checked ${date}. Confirm the current price with the salon.`,
    claim: "Is this your salon? Claim this page for free and take bookings directly, with no commission.",
    claimCta: "Claim this page",
    otherPlaces: "Other areas",
    otherServices: "Other services",
    otherCities: "Other cities",
    ownerTitle: "Own a salon?",
    ownerBody: "VaraaAi is free booking software for salons: your own booking page, reminders and a loyalty card. No commission on customers who find you here.",
    ownerCta: "Start free",
    faqTitle: "Frequently asked questions",
    guidesTitle: "Good to read before you book",
    empty: "No other salons have been added for this area yet.",
    areaCount: (n: number) => `${n} salons`,
  },
  vi: {
    crumb: "Salon",
    priceRange: (lo: string, hi: string) => `Giá khoảng ${lo}–${hi}`,
    bookNowTitle: "Đặt ngay trên VaraaAi",
    bookNowSub: "Xem giờ trống và được xác nhận ngay, không cần gọi điện.",
    bookNow: "Đặt lịch",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `Các tiệm khác ở ${p}`,
    allTitle: (p: string) => `Các tiệm ở ${p}`,
    othersSub: "Thông tin và giá lấy từ trang chính thức của từng tiệm và dữ liệu mở Overture Maps. Bạn đặt lịch trực tiếp với tiệm đó.",
    othersOrder: "Tiệm được đánh giá tốt (từ 3 đánh giá và 4 sao) hiện trước, các tiệm khác theo thứ tự ngẫu nhiên.",
    bookThere: "Đặt lịch",
    details: "Xem thông tin",
    bookVia: (platform: string) => `Đặt qua: ${platform}`,
    website: "Website",
    call: "Gọi",
    noPrices: "Xem giá trên trang của tiệm",
    priceSource: (date: string) => `Giá lấy từ trang riêng của tiệm, kiểm tra ngày ${date}. Hãy hỏi tiệm giá mới nhất.`,
    claim: "Đây là tiệm của bạn? Nhận trang miễn phí và nhận lịch hẹn trực tiếp, không mất hoa hồng.",
    claimCta: "Nhận trang này",
    otherPlaces: "Khu vực khác",
    otherServices: "Dịch vụ khác",
    otherCities: "Thành phố khác",
    ownerTitle: "Bạn là chủ tiệm?",
    ownerBody: "VaraaAi là phần mềm đặt lịch miễn phí cho salon: trang đặt lịch riêng, nhắc lịch và thẻ tích điểm. Không thu hoa hồng khách tìm thấy bạn ở đây.",
    ownerCta: "Bắt đầu miễn phí",
    faqTitle: "Câu hỏi thường gặp",
    guidesTitle: "Nên đọc trước khi đặt lịch",
    empty: "Chưa có tiệm nào khác ở khu vực này.",
    areaCount: (n: number) => `${n} tiệm`,
  },
  de: {
    crumb: "Salons",
    priceRange: (lo: string, hi: string) => `Preise etwa ${lo}–${hi}`,
    bookNowTitle: "Sofort buchen bei VaraaAi",
    bookNowSub: "Sie sehen freie Termine und bekommen sofort eine Bestätigung, ganz ohne Anruf.",
    bookNow: "Termin buchen",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `Weitere Salons in ${p}`,
    allTitle: (p: string) => `Salons in ${p}`,
    othersSub: "Angaben und Preise stammen von den eigenen Seiten der Salons und aus den offenen Daten von Overture Maps. Gebucht wird direkt beim Salon.",
    othersOrder: "Zuerst kommen die am besten bewerteten Salons (mindestens 3 Bewertungen und 4 Sterne), die übrigen in zufälliger Reihenfolge.",
    bookThere: "Termin buchen",
    details: "Details ansehen",
    bookVia: (platform: string) => `Buchung: ${platform}`,
    website: "Website",
    call: "Anrufen",
    noPrices: "Preise auf der Website des Salons",
    priceSource: (date: string) => `Preise von der eigenen Website des Salons, geprüft am ${date}. Den aktuellen Preis erfahren Sie beim Salon.`,
    claim: "Ist das Ihr Salon? Übernehmen Sie diese Seite kostenlos und nehmen Sie Buchungen direkt an, ohne Provision.",
    claimCta: "Seite übernehmen",
    otherPlaces: "Weitere Stadtteile",
    otherServices: "Weitere Leistungen",
    otherCities: "Weitere Städte",
    ownerTitle: "Sie haben einen Salon?",
    ownerBody: "VaraaAi ist eine kostenlose Terminbuchung für Salons: eigene Buchungsseite, Erinnerungen und Treuekarte. Keine Provision für Kunden, die Sie hier finden.",
    ownerCta: "Kostenlos starten",
    faqTitle: "Häufige Fragen",
    guidesTitle: "Gut zu wissen vor dem Termin",
    empty: "Für diese Gegend sind noch keine weiteren Salons eingetragen.",
    areaCount: (n: number) => `${n} Salons`,
  },
  pl: {
    crumb: "Salony",
    priceRange: (lo: string, hi: string) => `Ceny około ${lo}–${hi}`,
    bookNowTitle: "Zarezerwuj od razu na VaraaAi",
    bookNowSub: "Widzisz wolne terminy i od razu dostajesz potwierdzenie, bez dzwonienia.",
    bookNow: "Umów wizytę",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `Inne salony: ${p}`,
    allTitle: (p: string) => `Salony: ${p}`,
    othersSub: "Dane i ceny pochodzą z własnych stron salonów oraz z otwartego zbioru Overture Maps. Wizytę umawiasz bezpośrednio w salonie.",
    othersOrder: "Najpierw pokazujemy najlepiej oceniane salony (co najmniej 3 opinie i 4 gwiazdki), pozostałe w losowej kolejności.",
    bookThere: "Umów wizytę",
    details: "Zobacz szczegóły",
    bookVia: (platform: string) => `Rezerwacja: ${platform}`,
    website: "Strona www",
    call: "Zadzwoń",
    noPrices: "Ceny na stronie salonu",
    priceSource: (date: string) => `Ceny z własnej strony salonu, sprawdzone ${date}. Aktualną cenę potwierdzisz w salonie.`,
    claim: "To Twój salon? Przejmij tę stronę bezpłatnie i przyjmuj rezerwacje bezpośrednio, bez prowizji.",
    claimCta: "Przejmij tę stronę",
    otherPlaces: "Inne dzielnice",
    otherServices: "Inne usługi",
    otherCities: "Inne miasta",
    ownerTitle: "Prowadzisz salon?",
    ownerBody: "VaraaAi to bezpłatny system rezerwacji dla salonów: własna strona rezerwacji, przypomnienia i karta stałego klienta. Bez prowizji od klientów, którzy znajdą Cię tutaj.",
    ownerCta: "Zacznij bezpłatnie",
    faqTitle: "Częste pytania",
    guidesTitle: "Warto przeczytać przed wizytą",
    empty: "Dla tej okolicy nie dodano jeszcze innych salonów.",
    areaCount: (n: number) => `${n} ${plSalons(n)}`,
  },
  cs: {
    crumb: "Salony krásy",
    priceRange: (lo: string, hi: string) => `Ceny přibližně ${lo}–${hi}`,
    bookNowTitle: "Rezervujte hned na VaraaAi",
    bookNowSub: "Vidíte volné termíny a potvrzení dostanete hned, bez telefonování.",
    bookNow: "Objednat se",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `Další salony: ${p}`,
    allTitle: (p: string) => `Salony: ${p}`,
    othersSub: "Údaje a ceny pocházejí z vlastních webů salonů a z otevřených dat Overture Maps. Objednáváte se přímo v salonu.",
    othersOrder: "Nejdřív ukazujeme nejlépe hodnocené salony (aspoň 3 recenze a 4 hvězdičky), ostatní v náhodném pořadí.",
    bookThere: "Objednat se",
    details: "Zobrazit podrobnosti",
    bookVia: (platform: string) => `Rezervace: ${platform}`,
    website: "Web",
    call: "Zavolat",
    noPrices: "Ceny na webu salonu",
    priceSource: (date: string) => `Ceny z vlastního webu salonu, ověřeno ${date}. Aktuální cenu vám potvrdí salon.`,
    claim: "Je to váš salon? Převezměte tuto stránku zdarma a přijímejte rezervace přímo, bez provize.",
    claimCta: "Převzít tuto stránku",
    otherPlaces: "Další čtvrti",
    otherServices: "Další služby",
    otherCities: "Další města",
    ownerTitle: "Máte salon?",
    ownerBody: "VaraaAi je bezplatný rezervační systém pro salony: vlastní rezervační stránka, připomenutí a věrnostní karta. Bez provize ze zákazníků, kteří vás najdou tady.",
    ownerCta: "Začít zdarma",
    faqTitle: "Časté dotazy",
    guidesTitle: "Dobré vědět před návštěvou",
    empty: "Pro toto místo jsme zatím nepřidali další salony.",
    areaCount: (n: number) => `${n} ${csSalons(n)}`,
  },
  th: {
    crumb: "ร้านเสริมสวย",
    priceRange: (lo: string, hi: string) => `ราคาประมาณ ${lo}–${hi}`,
    bookNowTitle: "จองทันทีบน VaraaAi",
    bookNowSub: "ดูคิวว่างและได้รับการยืนยันทันที ไม่ต้องโทร",
    bookNow: "จองคิว",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `ร้านอื่นใน${p}`,
    allTitle: (p: string) => `ร้านใน${p}`,
    othersSub: "ข้อมูลและราคามาจากหน้าเพจหรือเว็บไซต์ของร้านเอง และข้อมูลเปิดของ Overture Maps การจองทำกับร้านโดยตรง",
    othersOrder: "ร้านที่ได้คะแนนดี (อย่างน้อย 3 รีวิวและ 4 ดาว) แสดงก่อน ร้านอื่นเรียงแบบสุ่ม",
    bookThere: "จองคิว",
    details: "ดูข้อมูลร้าน",
    bookVia: (platform: string) => `จองผ่าน: ${platform}`,
    website: "เว็บไซต์",
    call: "โทร",
    noPrices: "ดูข้อมูลของร้าน",
    priceSource: (date: string) => `ราคาจากหน้าของร้านเอง ตรวจสอบเมื่อ ${date} กรุณาสอบถามราคาล่าสุดจากร้าน`,
    claim: "นี่คือร้านของคุณใช่ไหม รับหน้านี้ไปดูแลได้ฟรี และรับจองโดยตรงโดยไม่มีค่าคอมมิชชัน",
    claimCta: "รับหน้านี้",
    otherPlaces: "พื้นที่อื่น",
    otherServices: "บริการอื่น",
    otherCities: "เมืองอื่น",
    ownerTitle: "คุณเป็นเจ้าของร้านหรือไม่",
    ownerBody: "VaraaAi เป็นระบบจองคิวฟรีสำหรับร้านเสริมสวย มีหน้าจองของร้านเอง การแจ้งเตือน และบัตรสะสมแต้ม ไม่คิดค่าคอมมิชชันจากลูกค้าที่พบคุณที่นี่",
    ownerCta: "เริ่มใช้ฟรี",
    faqTitle: "คำถามที่พบบ่อย",
    guidesTitle: "ควรอ่านก่อนจอง",
    empty: "ยังไม่มีร้านอื่นในพื้นที่นี้",
    areaCount: (n: number) => `${n} ร้าน`,
  },
  ja: {
    crumb: "サロン",
    priceRange: (lo: string, hi: string) => `料金の目安 ${lo}〜${hi}`,
    bookNowTitle: "VaraaAiで今すぐ予約",
    bookNowSub: "空き時間を見て、その場で予約が確定します。お電話は不要です。",
    bookNow: "予約する",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `${p}のほかのサロン`,
    allTitle: (p: string) => `${p}のサロン`,
    othersSub: "情報と料金は、サロンの公式サイトや公式ページ、およびOverture Mapsのオープンデータに基づきます。予約はサロンへ直接お願いします。",
    othersOrder: "評価の高いサロン(口コミ3件以上、星4以上)を先に表示し、ほかは順不同です。",
    bookThere: "予約する",
    details: "サロンの詳細",
    bookVia: (platform: string) => `予約先:${platform}`,
    website: "公式サイト",
    call: "電話",
    noPrices: "サロンの情報を見る",
    priceSource: (date: string) => `サロンのページに掲載されている料金です。${date}確認。最新の料金はサロンへご確認ください。`,
    claim: "このサロンのオーナーの方へ:このページは無料で管理でき、手数料なしで直接予約を受けられます。",
    claimCta: "このページを管理する",
    otherPlaces: "ほかのエリア",
    otherServices: "ほかのメニュー",
    otherCities: "ほかの都市",
    ownerTitle: "サロンを経営していますか?",
    ownerBody: "VaraaAiは美容サロン向けの無料予約システムです。専用の予約ページ、リマインダー、ポイントカードが使えます。ここから来店したお客さまについて手数料はかかりません。",
    ownerCta: "無料で始める",
    faqTitle: "よくある質問",
    guidesTitle: "予約の前に読みたい記事",
    empty: "このエリアにはまだほかのサロンがありません。",
    areaCount: (n: number) => `${n}件`,
  },
} as const;

/** General, salon-independent answers — no prices claimed beyond the page's own data. */
export function listingFaq(m: Market, slug: string, place: string, lang: Lang, range: { lo: string; hi: string } | null): [string, string][] {
  const service = kindOf(m, slug);
  const p = placeName(m, place, lang);
  if (lang === "de")
    return [
      [`Was kostet ${serviceName(m, slug, lang)} in ${p}?`, range ? `In den Salons auf dieser Seite liegen die Preise bei etwa ${range.lo}–${range.hi}. Den aktuellen Preis erfahren Sie beim Salon.` : "Die Preise finden Sie oben oder auf den Websites der Salons."],
      ...FAQ_DE[service],
    ];
  if (lang === "pl")
    return [
      [`${serviceName(m, slug, lang)} ${plWhere(place, m.city, p)}: ile to kosztuje?`, range ? `W salonach na tej stronie ceny wynoszą około ${range.lo}–${range.hi}. Aktualną cenę potwierdzisz w salonie.` : "Ceny znajdziesz powyżej lub na stronach salonów."],
      ...FAQ_PL[service],
    ];
  if (lang === "cs")
    return [
      [`${serviceName(m, slug, lang)} ${csWhere(place, p)}: kolik to stojí?`, range ? `V salonech na této stránce se ceny pohybují přibližně v rozmezí ${range.lo}–${range.hi}. Aktuální cenu vám potvrdí salon.` : "Ceny najdete výše nebo na webech salonů."],
      ...FAQ_CS[service],
    ];
  if (lang === "ja")
    return [
      [`${p}の${serviceName(m, slug, lang)}の料金はどのくらいですか?`, range ? `このページで料金を公開しているサロンでは、およそ${range.lo}〜${range.hi}です。最新の料金はサロンへご確認ください。` : "このページのサロンの多くは料金を公開していません。サロンへ直接お問い合わせください。"],
      ...(service === "geelikynnet" ? FAQ_JA_NAILS : []),
    ];
  if (lang === "th")
    return [
      [`${serviceName(m, slug, lang)}ใน${p} ราคาเท่าไร`, range ? `ร้านในหน้านี้ที่ประกาศราคา มีราคาประมาณ ${range.lo}–${range.hi} กรุณาสอบถามราคาล่าสุดจากร้าน` : "ร้านส่วนใหญ่ในหน้านี้ไม่ได้ประกาศราคาไว้ กรุณาสอบถามร้านโดยตรง"],
      ...(service === "geelikynnet" ? FAQ_TH_NAILS : []),
    ];
  if (lang === "en" && m.currency === "GBP")
    return [
      [PRICE_FAQ_GB[service](p), range ? `At the salons on this page prices are about ${range.lo}–${range.hi}. Check the current price with the salon.` : "See the prices above or on the salons' own websites."],
      ...FAQ_GB[service],
    ];
  if (lang === "en" && m.currency === "AUD" && service === "geelikynnet")
    return [
      [`How much does a nail salon ${enIn(p)} charge?`, range ? `At the salons on this page prices are about ${range.lo}–${range.hi}, in Australian dollars. Check the current price with the salon.` : "See the prices above or on the salons' own websites."],
      ...NAIL_FAQ_AU,
    ];
  const extra = EXTRA_FAQ[service];
  if (extra) {
    const name = serviceName(m, slug, lang);
    const price: [string, string] =
      lang === "fi"
        ? [`${name} ${p}: paljonko se maksaa?`, range ? `Tämän sivun salongeissa hinnat ovat noin ${range.lo}–${range.hi}. Tarkista ajantasainen hinta salongilta.` : "Katso salonkien hinnat yltä tai salongin omilta sivuilta."]
        : lang === "en"
          ? [`${name} in ${p}: how much does it cost?`, range ? `At the salons on this page prices are about ${range.lo}–${range.hi}. Confirm the current price with the salon.` : "See the salons' prices above or on their own websites."]
          : [`${name} ở ${p} giá bao nhiêu?`, range ? `Ở các tiệm trên trang này giá khoảng ${range.lo}–${range.hi}. Hãy hỏi tiệm giá mới nhất.` : "Xem bảng giá của các tiệm ở trên hoặc trên website của tiệm."];
    return [price, ...extra[lang]];
  }
  if (service === "ripsienpidennykset") {
    if (lang === "fi")
      return [
        [`Paljonko ripsienpidennykset maksavat ${fiIn(place, p)}?`, range ? `Tämän sivun salongeissa ripsienpidennysten ja huoltojen hinnat ovat noin ${range.lo}–${range.hi}. Huolto on yleensä halvempi kuin uudet ripset.` : "Hinta riippuu tekniikasta (klassiset, hybridi, volyymi). Katso salonkien hinnat yltä."],
        ["Kuinka usein ripset huolletaan?", "Yleensä 2–4 viikon välein, kun luonnonripset vaihtuvat ja osa pidennyksistä irtoaa."],
        ["Mitä eroa on klassisilla ja volyymiripsillä?", "Klassisissa yksi pidennys kiinnitetään yhteen luonnonripseen. Volyymiripsissä yhteen ripseen kiinnitetään useampi kevyt kuitu, jolloin lopputulos on tuuheampi. Hybridi yhdistää molemmat."],
      ];
    if (lang === "en")
      return [
        [`How much do eyelash extensions cost in ${p}?`, range ? `At the salons on this page lash extensions and refills cost about ${range.lo}–${range.hi}. A refill is usually cheaper than a new set.` : "The price depends on the technique (classic, hybrid, volume). See the salons' prices above."],
        ["How often do lash extensions need a refill?", "Usually every 2–4 weeks, as natural lashes shed and some extensions come off."],
        ["What is the difference between classic and volume lashes?", "Classic lashes attach one extension to one natural lash. Volume lashes attach a fan of several light fibres to each lash for a fuller look. Hybrid mixes both."],
      ];
    return [
      [`Nối mi ở ${p} giá bao nhiêu?`, range ? `Ở các tiệm trên trang này, nối mi và dặm mi có giá khoảng ${range.lo}–${range.hi}. Dặm mi thường rẻ hơn làm mới.` : "Giá tùy kiểu mi (classic, hybrid, volume). Xem bảng giá của các tiệm ở trên."],
      ["Bao lâu thì phải dặm mi?", "Thường 2–4 tuần một lần, vì mi thật rụng dần và một phần mi nối bị rơi."],
      ["Mi classic và mi volume khác nhau thế nào?", "Mi classic gắn một sợi mi nối lên một sợi mi thật. Mi volume gắn một chùm nhiều sợi mảnh lên mỗi sợi mi thật nên dày hơn. Hybrid kết hợp cả hai."],
    ];
  }
  if (lang === "fi")
    return [
      [`Paljonko geelikynnet maksavat ${fiIn(place, p)}?`, range ? `Tämän sivun salongeissa hinnat ovat noin ${range.lo}–${range.hi}. Geelilakkaus on yleensä edullisempi kuin rakennekynnet.` : "Hinta riippuu siitä, onko kyseessä geelilakkaus vai rakennekynnet. Katso salonkien hinnat yltä."],
      ["Mitä eroa on geelilakkauksella ja rakennekynsillä?", "Geelilakkaus on kestävä lakka omien kynsien päälle. Rakennekynsillä kynsiä pidennetään tai vahvistetaan geelillä tai akryylillä."],
      ["Kuinka kauan geelikynnet kestävät?", "Yleensä 2–4 viikkoa, jonka jälkeen kynnet huolletaan tai lakka poistetaan."],
    ];
  if (lang === "en")
    return [
      [`How much do gel nails cost in ${p}?`, range ? `At the salons on this page prices are about ${range.lo}–${range.hi}. Gel polish is usually cheaper than extensions.` : "It depends on whether you want gel polish or extensions. See the salons' prices above."],
      ["What is the difference between gel polish and nail extensions?", "Gel polish is a long-lasting polish on your own nails. Extensions lengthen or strengthen the nails with gel or acrylic."],
      ["How long do gel nails last?", "Usually 2–4 weeks, then they are refilled or the polish is removed."],
    ];
  return [
    [`Làm móng gel ở ${p} giá bao nhiêu?`, range ? `Ở các tiệm trên trang này giá khoảng ${range.lo}–${range.hi}. Sơn gel thường rẻ hơn đắp móng.` : "Tùy sơn gel hay đắp móng. Xem bảng giá của các tiệm ở trên."],
    ["Sơn gel và đắp móng khác nhau thế nào?", "Sơn gel là lớp sơn bền trên móng thật. Đắp móng là nối dài hoặc làm cứng móng bằng gel hoặc bột acrylic."],
    ["Móng gel giữ được bao lâu?", "Thường 2–4 tuần, sau đó cần dặm lại hoặc tháo sơn."],
  ];
}

/** Two general questions per newer service; the price question is built from the page's own data. */
const EXTRA_FAQ: Partial<Record<ServiceSlug, Record<Exclude<Lang, "de" | "pl" | "cs" | "th" | "ja">, [string, string][]>>> = {
  hieronta: {
    fi: [
      ["Millainen hieronta kannattaa valita?", "Klassinen hieronta sopii lihasjännityksiin, urheiluhieronta palautumiseen ja rentouttava hieronta stressiin. Kerro toiveistasi varatessa."],
      ["Kuinka usein hierontaan kannattaa mennä?", "Moni käy 2–6 viikon välein. Jos lihakset ovat kipeät, käynnit voivat aluksi olla tiheämpiä."],
    ],
    en: [
      ["Which massage should I choose?", "Classic massage helps with muscle tension, sports massage with recovery and relaxing massage with stress. Mention what you need when booking."],
      ["How often should I get a massage?", "Many people go every 2–6 weeks. With sore muscles, visits can be more frequent at first."],
    ],
    vi: [
      ["Nên chọn kiểu massage nào?", "Massage cổ điển giúp giảm căng cơ, massage thể thao giúp phục hồi, massage thư giãn giúp giảm căng thẳng. Hãy nói nhu cầu khi đặt lịch."],
      ["Bao lâu nên đi massage một lần?", "Nhiều người đi 2–6 tuần một lần. Khi cơ đau nhiều, lúc đầu có thể đi dày hơn."],
    ],
  },
  kasvohoidot: {
    fi: [
      ["Mitä kasvohoito sisältää?", "Yleensä puhdistuksen, kuorinnan, naamion ja hieronnan. Sisältö valitaan ihotyypin ja toiveiden mukaan."],
      ["Kuinka usein kasvohoidossa kannattaa käydä?", "Noin 4–6 viikon välein, ihon uusiutumisen tahdissa."],
    ],
    en: [
      ["What does a facial include?", "Usually cleansing, exfoliation, a mask and a massage. The treatment is chosen to suit your skin type and wishes."],
      ["How often should I get a facial?", "About every 4–6 weeks, in step with the skin's renewal cycle."],
    ],
    vi: [
      ["Chăm sóc da mặt gồm những gì?", "Thường gồm làm sạch, tẩy tế bào chết, đắp mặt nạ và massage. Liệu trình được chọn theo loại da và mong muốn của bạn."],
      ["Bao lâu nên chăm sóc da mặt một lần?", "Khoảng 4–6 tuần một lần, theo chu kỳ tái tạo của da."],
    ],
  },
  kampaamo: {
    fi: [
      ["Miksi värjäyksen hinta vaihtelee?", "Hinta riippuu hiusten pituudesta ja tekniikasta (kokovärjäys, raidat, balayage). Siksi moni kampaamo ilmoittaa alkaen-hinnan."],
      ["Kuinka usein hiukset kannattaa leikata?", "Pitkät hiukset noin 8–12 viikon välein, lyhyet 4–6 viikon välein. Juurikasvu värjätään yleensä 6–8 viikon välein."],
    ],
    en: [
      ["Why do colouring prices vary?", "The price depends on hair length and technique (full colour, highlights, balayage), which is why many salons list a starting price."],
      ["How often should I get a haircut?", "Long hair about every 8–12 weeks, short hair every 4–6 weeks. Roots are usually coloured every 6–8 weeks."],
    ],
    vi: [
      ["Vì sao giá nhuộm tóc khác nhau nhiều?", "Giá tùy độ dài tóc và kỹ thuật (nhuộm toàn bộ, highlight, balayage), nên nhiều tiệm chỉ ghi giá khởi điểm."],
      ["Bao lâu nên cắt tóc một lần?", "Tóc dài khoảng 8–12 tuần, tóc ngắn 4–6 tuần. Chân tóc thường nhuộm lại sau 6–8 tuần."],
    ],
  },
  parturi: {
    fi: [
      ["Kuinka usein lyhyet hiukset kannattaa leikata?", "Noin 3–5 viikon välein, jotta muoto pysyy siistinä."],
      ["Voiko parturissa muotoilla parran?", "Useimmat parturit tekevät parran muotoilun ja ajon. Katso palvelut salongin omalta sivulta."],
    ],
    en: [
      ["How often should short hair be cut?", "About every 3–5 weeks to keep the shape tidy."],
      ["Can I get my beard done at a barber?", "Most barbers offer beard trims and shaves. Check the services on the salon's own page."],
    ],
    vi: [
      ["Tóc ngắn nên cắt bao lâu một lần?", "Khoảng 3–5 tuần một lần để giữ dáng tóc gọn."],
      ["Tiệm cắt tóc nam có tỉa râu không?", "Hầu hết tiệm có tỉa và cạo râu. Xem dịch vụ trên trang riêng của tiệm."],
    ],
  },
  meikkaus: {
    fi: [
      ["Kauanko meikkaus kestää?", "Juhlameikki vie yleensä noin 45–60 minuuttia. Hääkampaus ja -meikki vievät pidempään."],
      ["Kannattaako hääpäivää varten tehdä koemeikki?", "Kyllä. Koemeikissä tyyli sovitaan etukäteen, joten varaa se muutamaa viikkoa ennen häitä."],
    ],
    en: [
      ["How long does a make-up appointment take?", "Party make-up usually takes about 45–60 minutes. Bridal hair and make-up take longer."],
      ["Should I book a trial before my wedding?", "Yes. The trial settles the look in advance, so book it a few weeks before the wedding."],
    ],
    vi: [
      ["Trang điểm mất bao lâu?", "Trang điểm dự tiệc thường khoảng 45–60 phút. Làm tóc và trang điểm cô dâu lâu hơn."],
      ["Có nên trang điểm thử trước ngày cưới?", "Nên. Buổi thử giúp chốt kiểu trước, hãy đặt vài tuần trước đám cưới."],
    ],
  },
};

const FAQ_JA_NAILS: [string, string][] = [
  ["ジェルネイルと長さ出しの違いは?", "ジェルネイルは自爪にジェルを塗って仕上げる方法です。長さ出しは、ジェルやアクリルなどで爪の長さや強度を足す方法です。"],
  ["ジェルネイルはどのくらいもちますか?", "一般的には3〜4週間が目安です。その後は付け替え、またはオフをおすすめします。"],
];

const FAQ_TH_NAILS: [string, string][] = [
  ["ทาสีเจลกับต่อเล็บต่างกันอย่างไร", "ทาสีเจลคือการทาสีที่ติดทนบนเล็บจริง ส่วนการต่อเล็บคือการเพิ่มความยาวหรือความแข็งแรงของเล็บด้วยเจลหรืออะคริลิก"],
  ["เล็บเจลอยู่ได้นานแค่ไหน", "โดยทั่วไปประมาณ 2–4 สัปดาห์ หลังจากนั้นควรเติมหรือล้างสีเจลออก"],
];

const FAQ_DE: Record<ServiceSlug, [string, string][]> = {
  ripsienpidennykset: [
    ["Wie oft müssen Wimpernverlängerungen aufgefüllt werden?", "Meist alle 2–4 Wochen, weil die eigenen Wimpern ausfallen und sich einige Verlängerungen lösen."],
    ["Was ist der Unterschied zwischen 1:1-Technik und Volumenwimpern?", "Bei der 1:1-Technik wird eine Verlängerung an eine eigene Wimper geklebt. Bei Volumenwimpern ist es ein Fächer aus mehreren feinen Härchen, das wirkt dichter."],
  ],
  geelikynnet: [
    ["Was ist der Unterschied zwischen Shellac und Gelnägeln?", "Shellac ist ein haltbarer Lack auf den eigenen Nägeln. Bei Gelnägeln wird der Nagel mit Gel oder Acryl verstärkt oder verlängert."],
    ["Wie lange halten Gelnägel?", "Meist 2–4 Wochen, danach werden sie aufgefüllt oder der Lack wird entfernt."],
  ],
  hieronta: [
    ["Welche Massage passt zu mir?", "Eine klassische Massage hilft bei Verspannungen, eine Sportmassage bei der Erholung und eine Entspannungsmassage bei Stress. Nennen Sie Ihren Wunsch bei der Buchung."],
    ["Wie oft sollte man zur Massage gehen?", "Viele gehen alle 2–6 Wochen. Bei starken Verspannungen können die Termine anfangs enger liegen."],
  ],
  kasvohoidot: [
    ["Was gehört zu einer Gesichtsbehandlung?", "Meist Reinigung, Peeling, Maske und Massage. Die Behandlung wird auf Ihren Hauttyp abgestimmt."],
    ["Wie oft ist eine Gesichtsbehandlung sinnvoll?", "Etwa alle 4–6 Wochen, im Rhythmus der Hauterneuerung."],
  ],
  kampaamo: [
    ["Warum sind die Preise fürs Färben so unterschiedlich?", "Der Preis hängt von Haarlänge und Technik ab (Vollfarbe, Strähnen, Balayage). Deshalb nennen viele Salons einen Ab-Preis."],
    ["Wie oft sollte man die Haare schneiden lassen?", "Lange Haare etwa alle 8–12 Wochen, kurze alle 4–6 Wochen."],
  ],
  parturi: [
    ["Wie oft sollte man kurze Haare schneiden lassen?", "Etwa alle 3–5 Wochen, damit die Form sauber bleibt."],
    ["Macht der Barbershop auch den Bart?", "Die meisten bieten Bartschnitt und Rasur an. Die Leistungen stehen auf der Seite des Salons."],
  ],
  meikkaus: [
    ["Wie lange dauert ein Make-up-Termin?", "Ein Abend-Make-up dauert meist 45–60 Minuten. Brautfrisur und -Make-up dauern länger."],
    ["Lohnt sich ein Probetermin vor der Hochzeit?", "Ja. So steht der Look vorher fest. Buchen Sie den Termin einige Wochen vor der Hochzeit."],
  ],
};

const FAQ_PL: Record<ServiceSlug, [string, string][]> = {
  ripsienpidennykset: [
    ["Jak często trzeba uzupełniać rzęsy?", "Zwykle co 2–4 tygodnie, bo naturalne rzęsy wypadają, a część przedłużonych odpada razem z nimi."],
    ["Czym różni się metoda 1:1 od rzęs objętościowych?", "W metodzie 1:1 do jednej naturalnej rzęsy przykleja się jedną sztuczną. Przy rzęsach objętościowych jest to kępka kilku cieńszych włókien, więc efekt jest gęstszy."],
  ],
  geelikynnet: [
    ["Czym różni się manicure hybrydowy od paznokci żelowych?", "Hybryda to trwały lakier na własnych paznokciach. Żelem lub akrylem paznokcie wzmacnia się albo przedłuża."],
    ["Jak długo trzyma się hybryda?", "Zwykle 2–4 tygodnie. Potem lakier się zdejmuje i nakłada nowy, a paznokcie żelowe uzupełnia."],
  ],
  hieronta: [
    ["Jaki masaż wybrać?", "Masaż klasyczny pomaga na napięte mięśnie, sportowy w regeneracji, a relaksacyjny na stres. Powiedz o swoich potrzebach przy umawianiu wizyty."],
    ["Jak często chodzić na masaż?", "Wiele osób chodzi co 2–6 tygodni. Przy mocno napiętych mięśniach wizyty mogą być na początku częstsze."],
  ],
  kasvohoidot: [
    ["Na czym polega zabieg na twarz?", "Zwykle obejmuje oczyszczanie, peeling, maskę i masaż. Zabieg dobiera się do rodzaju cery i oczekiwań."],
    ["Jak często robić zabiegi na twarz?", "Mniej więcej co 4–6 tygodni, w rytmie odnowy skóry."],
  ],
  kampaamo: [
    ["Dlaczego ceny koloryzacji tak się różnią?", "Cena zależy od długości włosów i techniki (pełna koloryzacja, pasemka, balayage). Dlatego wiele salonów podaje cenę „od”."],
    ["Jak często obcinać włosy?", "Długie włosy mniej więcej co 8–12 tygodni, krótkie co 4–6 tygodni."],
  ],
  parturi: [
    ["Jak często strzyc krótkie włosy?", "Mniej więcej co 3–5 tygodni, żeby fryzura zachowała kształt."],
    ["Czy barber zajmuje się też brodą?", "Większość barberów przycina i goli brodę. Usługi znajdziesz na stronie salonu."],
  ],
  meikkaus: [
    ["Ile trwa makijaż?", "Makijaż wieczorowy zajmuje zwykle 45–60 minut. Fryzura i makijaż ślubny trwają dłużej."],
    ["Czy warto zrobić makijaż próbny przed ślubem?", "Tak. Dzięki temu wygląd jest ustalony wcześniej. Umów się kilka tygodni przed ślubem."],
  ],
};

const FAQ_CS: Record<ServiceSlug, [string, string][]> = {
  ripsienpidennykset: [
    ["Jak často se prodloužené řasy doplňují?", "Obvykle každé 2–4 týdny, protože přirozené řasy vypadávají a část prodloužených odpadne s nimi."],
    ["Jaký je rozdíl mezi metodou řasa na řasu a objemovými řasami?", "Při metodě řasa na řasu se na jednu přirozenou řasu lepí jedna umělá. U objemových řas je to vějířek několika tenčích vláken, takže výsledek je hustší."],
  ],
  geelikynnet: [
    ["Jaký je rozdíl mezi gel lakem a gelovými nehty?", "Gel lak je trvanlivý lak na vlastních nehtech. Gelem nebo akrylem se nehty zpevňují nebo prodlužují."],
    ["Jak dlouho gel lak vydrží?", "Obvykle 2–4 týdny. Potom se lak odstraní a nanese nový, gelové nehty se doplňují."],
  ],
  hieronta: [
    ["Jakou masáž si vybrat?", "Klasická masáž pomáhá na ztuhlé svaly, sportovní při regeneraci a relaxační od stresu. Co potřebujete, řekněte už při objednání."],
    ["Jak často chodit na masáž?", "Hodně lidí chodí jednou za 2–6 týdnů. Při velmi ztuhlých svalech může být zpočátku lepší chodit častěji."],
  ],
  kasvohoidot: [
    ["Co zahrnuje kosmetické ošetření pleti?", "Obvykle čištění, peeling, masku a masáž. Ošetření se volí podle typu pleti a vašich přání."],
    ["Jak často chodit na kosmetiku?", "Přibližně jednou za 4–6 týdnů, podle toho, jak se pokožka obnovuje."],
  ],
  kampaamo: [
    ["Proč se ceny barvení tolik liší?", "Cena závisí na délce vlasů a technice (celková barva, melír, balayage). Proto hodně salonů uvádí cenu „od“."],
    ["Jak často chodit na střih?", "Dlouhé vlasy přibližně jednou za 8–12 týdnů, krátké jednou za 4–6 týdnů."],
  ],
  parturi: [
    ["Jak často stříhat krátké vlasy?", "Přibližně jednou za 3–5 týdnů, aby si účes udržel tvar."],
    ["Upraví barber i vousy?", "Většina barberů vousy zastřihne i oholí. Služby najdete na stránce salonu."],
  ],
  meikkaus: [
    ["Jak dlouho líčení trvá?", "Večerní líčení zabere obvykle 45–60 minut. Svatební účes a líčení trvají déle."],
    ["Vyplatí se před svatbou zkušební líčení?", "Ano. Vzhled tak máte domluvený předem. Objednejte se několik týdnů před svatbou."],
  ],
};

const PRICE_FAQ_GB: Record<ServiceSlug, (p: string) => string> = {
  ripsienpidennykset: (p) => `How much do eyelash extensions cost in ${p}?`,
  geelikynnet: (p) => `How much does a nail salon in ${p} charge?`,
  hieronta: (p) => `How much does a massage cost in ${p}?`,
  kasvohoidot: (p) => `How much does a facial cost in ${p}?`,
  kampaamo: (p) => `How much does a hairdresser in ${p} charge?`,
  parturi: (p) => `How much does a haircut at a barber's cost in ${p}?`,
  meikkaus: (p) => `How much does a make-up artist charge in ${p}?`,
};
const FAQ_GB: Record<ServiceSlug, [string, string][]> = {
  ripsienpidennykset: [
    ["How often do eyelash extensions need infills?", "Usually every 2–3 weeks, because natural lashes shed and take some of the extensions with them."],
    ["Do I need a patch test?", "Many salons ask for a patch test at least 24 hours before your first appointment, to check for a reaction to the glue. Ask the salon when you book."],
    ["What is the difference between classic and Russian volume lashes?", "With classic lashes, one extension is attached to each natural lash. Russian volume uses a fan of several finer extensions on each lash, so the result looks fuller. Hybrid sets mix the two."],
  ],
  geelikynnet: [
    ["What is the difference between gel polish, BIAB and acrylics?", "Gel polish is a long-lasting colour on your own nails. BIAB (builder in a bottle) is a thicker gel that strengthens them. Acrylics are harder and are often used to make nails longer."],
    ["How long do gel nails last?", "Usually 2–3 weeks. Then the gel is taken off or, with BIAB and acrylics, infilled."],
  ],
  hieronta: [
    ["Which massage should I choose?", "A Swedish massage is gentle and relaxing, deep tissue works on tight muscles and a sports massage helps recovery. Tell the therapist what you need when you book."],
    ["How often should I have a massage?", "Many people go every 2–6 weeks. If your muscles are very tight, you may want to go more often at first."],
  ],
  kasvohoidot: [
    ["What does a facial include?", "Usually a cleanse, exfoliation, a mask and a massage. The beautician chooses the products to suit your skin."],
    ["How often should I have a facial?", "About every 4–6 weeks, which is roughly how long skin takes to renew itself."],
  ],
  kampaamo: [
    ["Why do prices for hair colour vary so much?", "The price depends on the length of your hair, the technique (full head, half head or balayage) and who does it: a senior stylist usually costs more."],
    ["How often should I have my hair cut?", "Long hair about every 8–12 weeks, short hair every 4–6 weeks."],
  ],
  parturi: [
    ["How often should I go to the barber?", "About every 3–5 weeks. A skin fade grows out faster, so many people go every 2–3 weeks."],
    ["Do barbers do beard trims?", "Most do, and many offer a hot towel shave too. Check the services on the barber's own page."],
  ],
  meikkaus: [
    ["How long does a make-up appointment take?", "Make-up for a party or other occasion usually takes 45–60 minutes. Bridal hair and make-up take longer."],
    ["Should I book a trial before my wedding?", "Yes. It settles the look in advance. Book it a few weeks or months before the wedding."],
  ],
};

const NAIL_FAQ_AU: [string, string][] = [
  ["What is the difference between shellac, SNS, BIAB and acrylics?", "Shellac is a gel polish: a long-lasting colour on your own nails. SNS is a dipping powder that adds a thin, stronger layer. BIAB (builder in a bottle) is a thicker gel that strengthens natural nails. Acrylics are the hardest and are used to add length."],
  ["How long do they last?", "Shellac usually lasts about 2 weeks, and SNS, BIAB and acrylics about 3–4 weeks. Then the set is taken off or, with BIAB and acrylics, infilled."],
  ["Do I need to book?", "Many nail salons take walk-ins when there is a free chair. For a full set, nail art or a Saturday, book ahead so that there is enough time."],
];

/** Directory city page for a VaraaAi category, for a visitor in `country`
 * (home page tiles); null when that market has no directory or no such service. */
export function directoryHrefForCategory(categorySlug: string, country: string | null): string | null {
  const m = country === "FI" ? MARKETS.fi : country === "VN" ? MARKETS.vn : country === "DE" ? MARKETS.berlin : country === "PL" ? MARKETS.warszawa : country === "CZ" ? MARKETS.praha : country === "GB" ? MARKETS.london : country === "AU" ? MARKETS["au-sydney"] : country === "TH" ? MARKETS.bangkok : country === "JP" ? MARKETS.tokyo : null;
  if (!m) return null;
  const slug = Object.keys(m.services).find((s) => SERVICE_CATEGORY[m.services[s]] === categorySlug);
  return slug ? pagePath(m, slug, m.city) : null;
}

const CITY_MATCH: Record<MarketId, RegExp> = {
  fi: /helsinki|helsingfors/i,
  espoo: /espoo|esbo/i,
  vantaa: /vantaa|vanda/i,
  tampere: /tampere|tammerfors/i,
  turku: /turku|^åbo/i,
  oulu: /\boulu\b|uleåborg/i,
  lahti: /\blahti\b|lahtis/i,
  kuopio: /kuopio/i,
  jyvaskyla: /jyv[aä]skyl[aä]/i,
  pori: /\bpori\b|bj[oö]rneborg/i,
  hameenlinna: /h[aä]meenlinna|tavastehus/i,
  rovaniemi: /rovaniemi/i,
  joensuu: /joensuu/i,
  seinajoki: /sein[aä]joki/i,
  vaasa: /\bvaasa\b|\bvasa\b/i,
  kokkola: /kokkola|karleby/i,
  kouvola: /kouvola/i,
  porvoo: /porvoo|borg[aå]/i,
  lappeenranta: /lappeenranta|villmanstrand/i,
  jarvenpaa: /j[aä]rvenp[aä][aä]|tr[aä]skända/i,
  hyvinkaa: /hyvink[aä][aä]|hyvinge/i,
  lohja: /lohja|\blojo\b/i,
  salo: /\bsalo\b/i,
  rauma: /\brauma\b|\braumo\b/i,
  mikkeli: /mikkeli/i,
  kotka: /\bkotka\b/i,
  kerava: /kerava|\bkervo\b/i,
  kirkkonummi: /kirkkonummi|kyrkslätt/i,
  tuusula: /tuusula|tusby/i,
  nurmijarvi: /nurmijärvi|nurmijarvi|klaukkala/i,
  vihti: /\bvihti\b|\bvichtis\b|nummela/i,
  riihimaki: /riihimäki|riihimaki/i,
  nokia: /\bnokia\b/i,
  ylojarvi: /ylöjärvi|ylojarvi/i,
  kangasala: /kangasala/i,
  sastamala: /sastamala|vammala/i,
  raisio: /raisio|\breso\b/i,
  forssa: /forssa/i,
  imatra: /imatra/i,
  savonlinna: /savonlinna|nyslott/i,
  kajaani: /kajaani|kajana/i,
  iisalmi: /iisalmi|idensalmi/i,
  kemi: /\bkemi\b/i,
  tornio: /\btornio\b|torneå/i,
  hn: /h[aà]\s*n[oộ]i|hanoi/i,
  dn: /[dđ][aà]\s*n[aẵ]ng/i,
  hp: /h[aả]i\s*ph[oò]ng/i,
  ct: /c[aầ]n\s*th[oơ]/i,
  hue: /(^|[\s,])hu[eế](?=$|[\s,])/i,
  vt: /v[uũ]ng\s*t[aà]u/i,
  nt: /nha\s*trang/i,
  bh: /bi[eê]n\s*h(òa|oà|oa)/i,
  ...(Object.fromEntries(ONE_PAGE_VN.map((id) => [id, VN_CITIES[id].match])) as Record<OnePageVn, RegExp>),
  ...(Object.fromEntries(DE_IDS.map((id) => [id, DE_CITIES[id].match])) as Record<DeCityId, RegExp>),
  ...(Object.fromEntries(PL_IDS.map((id) => [id, PL_CITIES[id].match])) as Record<PlCityId, RegExp>),
  ...(Object.fromEntries(CZ_IDS.map((id) => [id, CZ_CITIES[id].match])) as Record<CzCityId, RegExp>),
  ...(Object.fromEntries(GB_IDS.map((id) => [id, GB_CITIES[id].match])) as Record<GbCityId, RegExp>),
  ...(Object.fromEntries(TH_IDS.map((id) => [id, TH_CITIES[id].match])) as Record<ThCityId, RegExp>),
  ...(Object.fromEntries(JP_IDS.map((id) => [id, JP_CITIES[id].match])) as Record<JpCityId, RegExp>),
  ...(Object.fromEntries(AU_IDS.map((id) => [id, AU_CITIES[id].match])) as Record<AuCityId, RegExp>),
  vn: /h[oồ]\s*ch[ií]\s*minh|hcm|s[aà]i\s*g[oò]n/i,
};

/** "Perth WA", "Newcastle, Australia": says which country is meant. */
const AU_TEXT = /(^|[\s,])(australia|úc|nsw|new south wales|vic|victoria|qld|queensland|wa|western australia|sa|south australia|tas|tasmania|act|nt|northern territory)(?=$|[\s,])/i;
const isAu = (m: Market) => m.currency === "AUD";
/** The city named in a text. Newcastle, Perth and Ipswich are the British ones, unless
 * the visitor is in Australia or the text says so. */
function marketNamed(text: string, country?: string | null) {
  const all = Object.values(MARKETS).filter((mk) => CITY_MATCH[mk.id].test(text));
  return country === "AU" || AU_TEXT.test(text) ? (all.find(isAu) ?? all[0]) : all[0];
}

/** The directory page about the same city (or area) and service as /search?category=…&city=…, when it has enough
 * salons to be indexed (the sitemap's rule). Google is sent there: both kinds of page were competing for the same
 * searches, and the search page ranked lower (Search Console, 2026-12-13). */
export function directoryTwin(category: string | null | undefined, city: string | null | undefined, country?: string | null) {
  if (!category || !city) return null;
  const hit = matchArea(city, country);
  const m = hit?.market ?? marketNamed(city, country);
  if (!m) return null;
  const service = serviceSlugs(m).find((s) => SERVICE_CATEGORY[m.services[s]] === category);
  if (!service) return null;
  const place = hit?.area ?? m.city;
  if (listingsFor(m, service, place).length + varaaaiSlugsFor(m, place).length < 3) return null;
  return { market: m, path: pagePath(m, service, place) };
}
/** Canonical and hreflang of that page in this language; null when the page is not offered to Google in it.
 * `country`: the one named in the address (?country=AU), never where the visitor happens to be. */
export function directoryTwinSeo(category: string | null | undefined, city: string | null | undefined, locale: string, country?: string | null) {
  const twin = isDirectoryLocale(locale) ? directoryTwin(category, city, country) : null;
  if (!twin) return null;
  const seo = directorySeo(twin.market, twin.path, locale);
  return seo.robots.index ? { path: twin.path, alternates: seo.alternates } : null;
}

/** Directory salons to show on the /search map for a visitor in `country`:
 * same city (when one is searched) and same category (when one is picked).
 * Null when there is no directory for that country, city or category. */
export function directoryPins(opts: { country: string | null; city: string | null; category: string | null; lang?: Lang }) {
  const lang = opts.lang ?? "vi";
  // A searched area ("Kamppi", "Quận 1", "Q1") picks its market and narrows to it.
  const hit = opts.city ? matchArea(opts.city, opts.country) : null;
  // A searched city name ("Helsinki", "Hà Nội") picks its market whatever the visitor's country.
  const byCity = opts.city ? marketNamed(opts.city, opts.country) : undefined;
  const m =
    hit?.market ??
    byCity ??
    (opts.country === "FI"
      ? MARKETS.fi
      : opts.country === "VN"
        ? opts.city && CITY_MATCH.hn.test(opts.city)
          ? MARKETS.hn
          : opts.city && CITY_MATCH.dn.test(opts.city)
            ? MARKETS.dn
            : MARKETS.vn
        : opts.country === "DE"
          ? MARKETS.berlin
          : opts.country === "PL"
            ? MARKETS.warszawa
            : opts.country === "CZ"
              ? MARKETS.praha
              : opts.country === "GB"
                ? MARKETS.london
                : opts.country === "AU"
                  ? MARKETS["au-sydney"]
                  : opts.country === "TH"
                    ? MARKETS.bangkok
                    : opts.country === "JP"
                      ? MARKETS.tokyo
                      : null);
  if (!m) return null;
  if (opts.city && !hit && !CITY_MATCH[m.id].test(opts.city)) return null;
  const place = hit?.area ?? m.city;
  let service: string | null = null;
  if (opts.category) {
    service = Object.keys(m.services).find((s) => SERVICE_CATEGORY[m.services[s]] === opts.category) ?? null;
    if (!service) return null;
  }
  const list = service ? listingsFor(m, service, place) : m.listings.filter((l) => areasOf(m, place).includes(l.area));
  const others = list.map((l) => ({
    id: l.id,
    name: l.name,
    address: l.address,
    infoHref: profilePath(m, l.id),
    banner: bannerFor(m, l, lang, service),
  }));
  const pins = list
    .filter((l): l is Listing & { lat: number; lng: number } => typeof l.lat === "number" && typeof l.lng === "number")
    .map((l) => ({
      id: l.id,
      name: l.name,
      address: l.address,
      lat: l.lat,
      lng: l.lng,
      bookingUrl: null,
      infoHref: profilePath(m, l.id),
      banner: bannerFor(m, l, lang, service),
    }));
  return {
    pins,
    others,
    directoryHref: pagePath(m, service ?? Object.keys(m.services)[0], place),
    // VaraaAi salons of a searched area (their addresses don't name the area).
    varaaaiSlugs: hit ? varaaaiSlugsFor(m, hit.area) : [],
  };
}

/** A directory salon's own page on VaraaAi (prices, map, its booking page). */
export function profilePath(m: Market, id: string) {
  return `${m.profileBase}/${id}`;
}
export function findListing(m: Market, id: string) {
  return m.listings.find((l) => l.id === id) ?? null;
}
/** Other salons of the same area that share a service, for "nearby". */
export function nearbyListings(m: Market, l: Listing, max = 6) {
  return m.listings.filter((x) => x.id !== l.id && x.area === l.area && x.services.some((s) => l.services.includes(s))).slice(0, max);
}
export const PROFILE_STRINGS = {
  fi: {
    title: (n: string) => `${n} – hinnat ja ajanvaraus | VaraaAi`,
    notOnVaraaai: "Tämä salonki ei vielä ota varauksia VaraaAin kautta. Tiedot on koottu salongin omilta sivuilta.",
    bookTitle: (n: string) => `Varaa aika: ${n}`,
    bookVia: (p: string) => `Varaus tehdään salongin omassa varausjärjestelmässä (${p}).`,
    bookViaOwn: "Varaus tehdään salongin omalla varaussivulla.",
    openNewTab: "Avaa uuteen välilehteen",
    openBooking: "Avaa salongin varaussivu",
    noOnline: "Salongilla ei ole verkkovarausta. Varaa soittamalla tai salongin verkkosivuilla.",
    services: "Palvelut",
    prices: "Hinnat",
    location: "Sijainti",
    nearby: "Muut salongit lähellä",
    openMaps: "Avaa Google Mapsissa",
    mapHint: "Salonki ja muut lähellä olevat salongit hintoineen.",
  },
  en: {
    title: (n: string) => `${n} – prices & booking | VaraaAi`,
    notOnVaraaai: "This salon doesn't take bookings through VaraaAi yet. The details come from the salon's own pages.",
    bookTitle: (n: string) => `Book at ${n}`,
    bookVia: (p: string) => `Booking happens in the salon's own booking system (${p}).`,
    bookViaOwn: "Booking happens on the salon's own booking page.",
    openNewTab: "Open in a new tab",
    openBooking: "Open the salon's booking page",
    noOnline: "The salon has no online booking. Book by phone or on its website.",
    services: "Services",
    prices: "Prices",
    location: "Location",
    nearby: "Other salons nearby",
    openMaps: "Open in Google Maps",
    mapHint: "The salon and other salons nearby, with prices.",
  },
  vi: {
    title: (n: string) => `${n} – bảng giá & đặt lịch | VaraaAi`,
    notOnVaraaai: "Tiệm này chưa nhận lịch qua VaraaAi. Thông tin lấy từ trang riêng của tiệm.",
    bookTitle: (n: string) => `Đặt lịch tại ${n}`,
    bookVia: (p: string) => `Bạn đặt lịch trên hệ thống của chính tiệm (${p}).`,
    bookViaOwn: "Bạn đặt lịch trên trang đặt lịch của chính tiệm.",
    openNewTab: "Mở trong tab mới",
    openBooking: "Mở trang đặt lịch của tiệm",
    noOnline: "Tiệm chưa có đặt lịch online. Hãy gọi điện hoặc nhắn tin cho tiệm.",
    services: "Dịch vụ",
    prices: "Bảng giá",
    location: "Vị trí",
    nearby: "Tiệm khác gần đây",
    openMaps: "Mở Google Maps",
    mapHint: "Tiệm này và các tiệm khác gần đó, kèm giá.",
  },
  de: {
    title: (n: string) => `${n} – Preise & Termin buchen | VaraaAi`,
    notOnVaraaai: "Dieser Salon nimmt noch keine Buchungen über VaraaAi an. Die Angaben stammen von den eigenen Seiten des Salons.",
    bookTitle: (n: string) => `Termin buchen: ${n}`,
    bookVia: (p: string) => `Gebucht wird im eigenen Buchungssystem des Salons (${p}).`,
    bookViaOwn: "Gebucht wird auf der eigenen Buchungsseite des Salons.",
    openNewTab: "In neuem Tab öffnen",
    openBooking: "Buchungsseite des Salons öffnen",
    noOnline: "Der Salon hat keine Online-Buchung. Buchen Sie telefonisch oder auf seiner Website.",
    services: "Leistungen",
    prices: "Preise",
    location: "Lage",
    nearby: "Weitere Salons in der Nähe",
    openMaps: "In Google Maps öffnen",
    mapHint: "Dieser Salon und weitere in der Nähe, mit Preisen.",
  },
  pl: {
    title: (n: string) => `${n} – ceny i rezerwacja | VaraaAi`,
    notOnVaraaai: "Ten salon nie przyjmuje jeszcze rezerwacji przez VaraaAi. Dane pochodzą z własnych stron salonu.",
    bookTitle: (n: string) => `Umów wizytę: ${n}`,
    bookVia: (p: string) => `Wizytę umawiasz we własnym systemie rezerwacji salonu (${p}).`,
    bookViaOwn: "Wizytę umawiasz na własnej stronie rezerwacji salonu.",
    openNewTab: "Otwórz w nowej karcie",
    openBooking: "Otwórz stronę rezerwacji salonu",
    noOnline: "Salon nie ma rezerwacji online. Umów się telefonicznie lub przez jego stronę.",
    services: "Usługi",
    prices: "Cennik",
    location: "Lokalizacja",
    nearby: "Inne salony w pobliżu",
    openMaps: "Otwórz w Mapach Google",
    mapHint: "Ten salon i inne w pobliżu, z cenami.",
  },
  cs: {
    title: (n: string) => `${n} – ceny a rezervace | VaraaAi`,
    notOnVaraaai: "Salon zatím nepřijímá rezervace přes VaraaAi. Údaje pocházejí z vlastního webu salonu.",
    bookTitle: (n: string) => `Objednat se: ${n}`,
    bookVia: (p: string) => `Objednáváte se ve vlastním rezervačním systému salonu (${p}).`,
    bookViaOwn: "Objednáváte se na vlastní rezervační stránce salonu.",
    openNewTab: "Otevřít na nové kartě",
    openBooking: "Otevřít rezervační stránku salonu",
    noOnline: "Salon nemá online rezervaci. Objednejte se telefonicky nebo přes jeho web.",
    services: "Služby",
    prices: "Ceník",
    location: "Kde salon najdete",
    nearby: "Další salony v okolí",
    openMaps: "Otevřít v Mapách Google",
    mapHint: "Tento salon a další v okolí, i s cenami.",
  },
  th: {
    title: (n: string) => `${n} – ราคาและการจองคิว | VaraaAi`,
    notOnVaraaai: "ร้านนี้ยังไม่รับจองผ่าน VaraaAi ข้อมูลมาจากหน้าของร้านเอง",
    bookTitle: (n: string) => `จองคิวที่ ${n}`,
    bookVia: (p: string) => `การจองทำในระบบจองของร้านเอง (${p})`,
    bookViaOwn: "การจองทำในหน้าจองของร้านเอง",
    openNewTab: "เปิดในแท็บใหม่",
    openBooking: "เปิดหน้าจองของร้าน",
    noOnline: "ร้านยังไม่มีระบบจองออนไลน์ กรุณาโทรหรือส่งข้อความถึงร้าน",
    services: "บริการ",
    prices: "ราคา",
    location: "ที่ตั้ง",
    nearby: "ร้านอื่นใกล้เคียง",
    openMaps: "เปิดใน Google Maps",
    mapHint: "ร้านนี้และร้านอื่นใกล้เคียง พร้อมราคา",
  },
  ja: {
    title: (n: string) => `${n}|料金・アクセス・予約 | VaraaAi`,
    notOnVaraaai: "このサロンはまだVaraaAiでの予約に対応していません。情報はサロンの公式サイトに基づきます。",
    bookTitle: (n: string) => `${n}を予約する`,
    bookVia: (p: string) => `予約・お問い合わせは、サロンが利用しているサービス(${p})で行います。`,
    bookViaOwn: "予約はサロンの予約ページで行います。",
    openNewTab: "新しいタブで開く",
    openBooking: "サロンの予約ページを開く",
    noOnline: "オンライン予約はありません。お電話またはメッセージでサロンへお問い合わせください。",
    services: "メニュー",
    prices: "料金",
    location: "場所",
    nearby: "近くのほかのサロン",
    openMaps: "Googleマップで開く",
    mapHint: "このサロンと近くのサロンを料金とあわせて表示しています。",
  },
} as const;

/** The same kind of service in the other cities of the same country ("Other cities"). */
export function otherCityLinks(m: Market, service: string, lang: Lang) {
  const kind = kindOf(m, service);
  return Object.values(MARKETS)
    .filter((o) => o.id !== m.id && countryOf(o) === countryOf(m))
    .map((o) => {
      const s = Object.keys(o.services).find((x) => o.services[x] === kind) ?? Object.keys(o.services)[0];
      return { href: pagePath(o, s, o.city), label: pageHeading(o, s, o.city, lang) };
    });
}

export const FROM_LABEL: Record<Lang, string> = { fi: "alk.", en: "from", vi: "từ", de: "ab", pl: "od", cs: "od", th: "เริ่มต้น" , ja: "最安"};

/** What the drawn salon banner shows: area, service names and the lowest
 * price (of `service` when given, else of all its prices). A salon without
 * prices gets the typical price instead, labelled as such. */
export function bannerFor(m: Market, l: Listing, lang: Lang, service?: string | null) {
  const amounts = fullPrices(l, service).map((p) => p.amount);
  const refService = amounts.length ? undefined : (service ? [service] : l.services).find((s) => referencePrice(m, s, lang));
  return {
    area: placeInCity(m, l.area, lang),
    services: l.services.map((s) => serviceName(m, s, lang)),
    fromPrice: amounts.length ? fmtMoney(Math.min(...amounts), m.currency, lang) : null,
    fromLabel: FROM_LABEL[lang],
    refPrice: refService ? `${REFERENCE_STRINGS[lang].short} ${referencePrice(m, refService, lang)} (${serviceName(m, refService, lang)})` : null,
  };
}

function squash(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .replace(/ł/gi, "l")
    .toLowerCase()
    .replace(/[^a-z0-9\u0e00-\u0e7f\u3040-\u30ff\u4e00-\u9fff]/g, "");
}

/** Parts of London people search for → the borough whose page has them. */
const LONDON_PARTS: Record<string, string> = {
  soho: "westminster", mayfair: "westminster", marylebone: "westminster", paddington: "westminster", pimlico: "westminster", coventgarden: "westminster",
  chelsea: "kensington-and-chelsea", kensington: "kensington-and-chelsea", nottinghill: "kensington-and-chelsea", southkensington: "kensington-and-chelsea", earlscourt: "kensington-and-chelsea",
  fulham: "hammersmith-and-fulham", hammersmith: "hammersmith-and-fulham", shepherdsbush: "hammersmith-and-fulham",
  shoreditch: "hackney", dalston: "hackney", stokenewington: "hackney", camdentown: "camden", hampstead: "camden", kentishtown: "camden", holloway: "islington",
  canarywharf: "tower-hamlets", whitechapel: "tower-hamlets", bethnalgreen: "tower-hamlets", stratford: "newham", eastham: "newham",
  clapham: "lambeth", brixton: "lambeth", streatham: "lambeth", peckham: "southwark", dulwich: "southwark", battersea: "wandsworth", putney: "wandsworth", tooting: "wandsworth", balham: "wandsworth",
  wimbledon: "merton", mitcham: "merton", richmond: "richmond-upon-thames", twickenham: "richmond-upon-thames", kingston: "kingston-upon-thames", surbiton: "kingston-upon-thames",
  chiswick: "hounslow", acton: "ealing", wembley: "brent", uxbridge: "hillingdon", finchley: "barnet", tottenham: "haringey", woodgreen: "haringey", muswellhill: "haringey",
  walthamstow: "waltham-forest", leyton: "waltham-forest", ilford: "redbridge", romford: "havering", bexleyheath: "bexley", woolwich: "greenwich", catford: "lewisham", orpington: "bromley",
};

/** Well-known parts of Bangkok and Phuket → the district or area page they belong to. */
const TH_PARTS: Record<string, [ThCityId, string]> = {
  sukhumvit: ["bangkok", "watthana"], thonglor: ["bangkok", "watthana"], thonglo: ["bangkok", "watthana"], ekkamai: ["bangkok", "watthana"], asok: ["bangkok", "watthana"], asoke: ["bangkok", "watthana"], phromphong: ["bangkok", "watthana"],
  silom: ["bangkok", "bang-rak"], sathorn: ["bangkok", "sathon"], siam: ["bangkok", "pathum-wan"], pratunam: ["bangkok", "ratchathewi"], chinatown: ["bangkok", "samphanthawong"], yaowarat: ["bangkok", "samphanthawong"], onnut: ["bangkok", "suan-luang"],
  "ทองหล่อ": ["bangkok", "watthana"], "เอกมัย": ["bangkok", "watthana"], "อโศก": ["bangkok", "watthana"], "สีลม": ["bangkok", "bang-rak"], "สยาม": ["bangkok", "pathum-wan"], "ประตูน้ำ": ["bangkok", "ratchathewi"], "เยาวราช": ["bangkok", "samphanthawong"],
  patong: ["phuket", "patong-kathu"], kathu: ["phuket", "patong-kathu"], rawai: ["phuket", "rawai-chalong"], chalong: ["phuket", "rawai-chalong"], karon: ["phuket", "rawai-chalong"], kata: ["phuket", "rawai-chalong"], cherngtalay: ["phuket", "thalang"], "ป่าตอง": ["phuket", "patong-kathu"], "ราไวย์": ["phuket", "rawai-chalong"],
};

/** Well-known parts of Tokyo, Osaka, Nagoya, Fukuoka and Yokohama → the ward page they belong to. */
const JP_PARTS: Record<string, [JpCityId, string]> = {
  harajuku: ["tokyo", "shibuya"], omotesando: ["tokyo", "shibuya"], ebisu: ["tokyo", "shibuya"], daikanyama: ["tokyo", "shibuya"], yoyogi: ["tokyo", "shibuya"], hiroo: ["tokyo", "shibuya"],
  roppongi: ["tokyo", "minato"], azabu: ["tokyo", "minato"], azabujuban: ["tokyo", "minato"], aoyama: ["tokyo", "minato"], akasaka: ["tokyo", "minato"], shimbashi: ["tokyo", "minato"], shinagawastation: ["tokyo", "minato"],
  ginza: ["tokyo", "chuo"], nihonbashi: ["tokyo", "chuo"], kabukicho: ["tokyo", "shinjuku"], takadanobaba: ["tokyo", "shinjuku"], ikebukuro: ["tokyo", "toshima"], asakusa: ["tokyo", "taito"], ueno: ["tokyo", "taito"],
  jiyugaoka: ["tokyo", "meguro"], nakameguro: ["tokyo", "meguro"], gotanda: ["tokyo", "shinagawa"], kinshicho: ["tokyo", "sumida"], shimokitazawa: ["tokyo", "setagaya"], sangenjaya: ["tokyo", "setagaya"],
  shinsaibashi: ["osaka", "osaka-chuo"], namba: ["osaka", "osaka-chuo"], umeda: ["osaka", "osaka-kita"], tenjin: ["fukuoka", "fukuoka-chuo"], sakae: ["nagoya", "nagoya-naka"],
  "原宿": ["tokyo", "shibuya"], "表参道": ["tokyo", "shibuya"], "恵比寿": ["tokyo", "shibuya"], "代官山": ["tokyo", "shibuya"], "六本木": ["tokyo", "minato"], "麻布十番": ["tokyo", "minato"], "青山": ["tokyo", "minato"], "赤坂": ["tokyo", "minato"], "新橋": ["tokyo", "minato"],
  "銀座": ["tokyo", "chuo"], "日本橋": ["tokyo", "chuo"], "池袋": ["tokyo", "toshima"], "浅草": ["tokyo", "taito"], "上野": ["tokyo", "taito"], "自由が丘": ["tokyo", "meguro"], "中目黒": ["tokyo", "meguro"], "五反田": ["tokyo", "shinagawa"], "錦糸町": ["tokyo", "sumida"], "下北沢": ["tokyo", "setagaya"],
  "渋谷": ["tokyo", "shibuya"], "新宿": ["tokyo", "shinjuku"], "目黒": ["tokyo", "meguro"], "心斎橋": ["osaka", "osaka-chuo"], "難波": ["osaka", "osaka-chuo"], "なんば": ["osaka", "osaka-chuo"], "梅田": ["osaka", "osaka-kita"], "天神": ["fukuoka", "fukuoka-chuo"], "栄": ["nagoya", "nagoya-naka"],
};
const JP_PART = new Map(Object.entries(JP_PARTS).map(([k, v]) => [squash(k), v]));

/** An area typed in the search box ("Kamppi", "sörnäinen", "Quận 1", "Q.1",
 * "quan 1", "District 1", "Phú Nhuận") → its market and area slug. Suburbs like Richmond and
 * Paddington are in London and in Australia: the Australian ones come first for a visitor there. */
export function matchArea(text: string, country?: string | null): { market: Market; area: string } | null {
  const q = squash(text.replace(/,.*$/, ""));
  if (!q) return null;
  const au = () => matchAuArea(squash(text.replace(/,.*$/, "").replace(new RegExp(AU_TEXT, "gi"), " ")));
  if (country === "AU" || AU_TEXT.test(text)) {
    const hit = au();
    if (hit) return hit;
    // "Perth": the city itself, not a part of another country's city
    if (AU_IDS.some((id) => CITY_MATCH[id].test(text))) return null;
  }
  for (const m of Object.values(MARKETS)) {
    if (isAu(m)) continue;
    for (const area of m.areas) {
      const names = new Set([area, ...Object.values(m.placeNames[area] ?? {})].map(squash));
      const n = /^quan-(\d+)$/.exec(area)?.[1];
      if (n) ["q", "quan", "district", "d"].forEach((p) => names.add(`${p}${n}`));
      if (names.has(q)) return { market: m, area };
    }
  }
  const thai = Object.hasOwn(TH_PARTS, q) ? TH_PARTS[q] : null;
  if (thai && MARKETS[thai[0]].areas.includes(thai[1])) return { market: MARKETS[thai[0]], area: thai[1] };
  const japan = JP_PART.get(q);
  if (japan && MARKETS[japan[0]].areas.includes(japan[1])) return { market: MARKETS[japan[0]], area: japan[1] };
  const borough = Object.hasOwn(LONDON_PARTS, q) ? LONDON_PARTS[q] : null;
  if (borough && MARKETS.london.areas.includes(borough)) return { market: MARKETS.london, area: borough };
  return au();
}

/** An area of an Australian city, or a suburb where one of its salons is. */
function matchAuArea(q: string): { market: Market; area: string } | null {
  if (!q) return null;
  for (const id of AU_IDS) {
    const m = MARKETS[id];
    const area = m.areas.find((a) => q === squash(a) || q === squash(placeName(m, a, "en")));
    if (area) return { market: m, area };
  }
  const own = Object.hasOwn(AU_SUBURBS, q) ? AU_SUBURBS[q] : null;
  return own ? { market: MARKETS[own[0]], area: own[1] ?? MARKETS[own[0]].city } : null;
}

/** The place named inside a free-text search ("nagelstudio berlin", "paznokcie
 * kraków") and the words left over. The longest name wins ("berlin mitte" before "berlin"). */
export function placeInQuery(text: string, country?: string | null): { place: string; rest: string } | null {
  const words = text.trim().split(/\s+/).slice(0, 8);
  for (let n = Math.min(3, words.length); n > 0; n--) {
    const at = words.slice(0, words.length - n + 1).map((_, i) => ({ i, name: words.slice(i, i + n).join(" ") }));
    const hit =
      at.find(({ name }) => Object.values(CITY_MATCH).some((re) => re.exec(name)?.[0].length === name.length)) ??
      at.find(({ name }) => {
        const area = name.length > 2 ? matchArea(name, country) : null;
        // Australian suburbs carry everyday words, so only for someone looking there.
        return area && (!isAu(area.market) || country === "AU" || AU_TEXT.test(text));
      });
    if (hit) return { place: hit.name, rest: [...words.slice(0, hit.i), ...words.slice(hit.i + n)].join(" ") };
  }
  return null;
}

/** "Message on Zalo" (Vietnam) / "Message on WhatsApp" (elsewhere) for a
 * salon's mobile number, opening the app straight on that number. Landlines,
 * hotlines and service numbers get none: they can't be on either app. */
export function chatLink(m: Market, l: Listing): { app: "zalo" | "whatsapp"; href: string } | null {
  if (m.currency === "VND") {
    if (l.bookingUrl && /^https?:\/\/(www\.)?zalo\.me\//i.test(l.bookingUrl)) return { app: "zalo", href: l.bookingUrl };
    if (!l.phone) return null;
    let d = l.phone.replace(/\D/g, "");
    if (d.startsWith("84")) d = `0${d.slice(2)}`;
    return /^0[35789]\d{8}$/.test(d) ? { app: "zalo", href: `https://zalo.me/${d}` } : null;
  }
  // Salons in Thailand and Japan chat on LINE, which has no link from a phone number.
  if (!l.phone || countryOf(m) === "TH" || countryOf(m) === "JP") return null;
  if (countryOf(m) === "DE") {
    const n = l.phone.replace(/\D/g, "").replace(/^(0049|49|0)/, "");
    // German mobiles: 015…, 016…, 017…
    return /^1[567]\d{8,9}$/.test(n) ? { app: "whatsapp", href: `https://wa.me/49${n}` } : null;
  }
  if (countryOf(m) === "PL") {
    const n = l.phone.replace(/\D/g, "").replace(/^(0048|48)(?=\d{9}$)/, "");
    // Polish mobiles: 45, 50, 51, 53, 57, 60, 66, 69, 72, 73, 78, 79 and 88…
    return /^(45|5[0137]|6[069]|7[2389]|88)\d{7}$/.test(n) ? { app: "whatsapp", href: `https://wa.me/48${n}` } : null;
  }
  if (countryOf(m) === "CZ") {
    const n = l.phone.replace(/\D/g, "").replace(/^(00420|420)(?=\d{9}$)/, "");
    // Czech mobiles: 60, 70, 72, 73, 77 and 79…
    return /^(60|7[02379])\d{7}$/.test(n) ? { app: "whatsapp", href: `https://wa.me/420${n}` } : null;
  }
  if (countryOf(m) === "GB") {
    const n = l.phone.replace(/\D/g, "").replace(/^(0044|44|0)/, "");
    // British mobiles: 071…–075…, 077…–079… (070 and 076 are other services)
    return /^7[1-57-9]\d{8}$/.test(n) ? { app: "whatsapp", href: `https://wa.me/44${n}` } : null;
  }
  if (countryOf(m) === "AU") {
    const n = l.phone.replace(/\D/g, "").replace(/^(0061|61|0)/, "");
    // Australian mobiles: 04… (05 is not in public use)
    return /^4\d{8}$/.test(n) ? { app: "whatsapp", href: `https://wa.me/61${n}` } : null;
  }
  let d = l.phone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = `358${d.slice(1)}`;
  // Finnish mobiles: +358 4x… and +358 50…
  return /^358(4\d|50)\d{5,8}$/.test(d) ? { app: "whatsapp", href: `https://wa.me/${d}` } : null;
}

/** The salon's own website; a Facebook, TikTok or Instagram page isn't one (they have their own buttons). */
export function ownWebsite(l: Listing): string | null {
  return l.website && !/^https?:\/\/([a-z-]+\.)?(facebook|fb|tiktok|instagram)\.com\//i.test(l.website) ? l.website : null;
}

/** The salon's own TikTok and Instagram pages, with the address each can be embedded from. */
export function socialPages(l: Listing): { app: "tiktok" | "instagram"; href: string; embed: string }[] {
  const urls = [l.website ?? "", ...l.sourceUrls];
  const find = (re: RegExp) => urls.map((u) => re.exec(u)?.[1]).find(Boolean);
  const tiktok = find(/^https?:\/\/(?:www\.)?tiktok\.com\/@([\w.]+)/i);
  const instagram = find(/^https?:\/\/(?:www\.)?instagram\.com\/(?!(?:p|reel|reels|explore|stories)\/)([\w.]+)/i);
  return [
    ...(tiktok ? [{ app: "tiktok" as const, href: `https://www.tiktok.com/@${tiktok}`, embed: `https://www.tiktok.com/embed/@${tiktok}` }] : []),
    ...(instagram ? [{ app: "instagram" as const, href: `https://www.instagram.com/${instagram}/`, embed: `https://www.instagram.com/${instagram}/embed/` }] : []),
  ];
}

const referenceCache = new Map<string, [number, number] | null>();
/** A typical price for a service where the salon's own isn't known: the middle
 * 60 % of the lowest prices of the country's salons that publish theirs. */
export function referencePrice(m: Market, service: string, lang: Lang): string | null {
  const kind = kindOf(m, service);
  const key = `${countryOf(m)}-${kind}`;
  let range = referenceCache.get(key);
  if (range === undefined) {
    const lowest = Object.values(MARKETS)
      .filter((o) => countryOf(o) === countryOf(m))
      .flatMap((o) => o.listings.map((l) => fullPrices(l).filter((p) => kindOf(o, p.service) === kind).map((p) => p.amount)))
      .filter((a) => a.length > 0)
      .map((a) => Math.min(...a))
      .sort((a, b) => a - b);
    const step = m.currency === "VND" ? 10000 : m.currency === "JPY" ? 500 : m.currency === "PLN" ? 10 : m.currency === "CZK" || m.currency === "THB" ? 50 : 5;
    const at = (q: number) => Math.round(lowest[Math.floor(lowest.length * q)] / step) * step;
    range = lowest.length >= 10 ? [at(0.2), at(0.8)] : null;
    referenceCache.set(key, range);
  }
  return range && range[0] < range[1] ? `${fmtMoney(range[0], m.currency, lang)} – ${fmtMoney(range[1], m.currency, lang)}` : null;
}
export const REFERENCE_STRINGS: Record<Lang, { title: string; short: string; note: string }> = {
  vi: { title: "Giá tham khảo", short: "Giá tham khảo:", note: "Mức giá thường gặp của các tiệm có công bố giá trên VaraaAi, không phải giá của tiệm này. Hãy hỏi tiệm để biết giá chính xác." },
  en: { title: "Typical prices", short: "Typical price:", note: "What salons that publish their prices usually charge, not this salon's own prices. Ask the salon for the exact price." },
  fi: { title: "Tyypilliset hinnat", short: "Tyypillinen hinta:", note: "Hintansa julkaisseiden salonkien tavallinen hintataso, ei tämän salongin omat hinnat. Kysy tarkka hinta salongilta." },
  de: { title: "Übliche Preise", short: "Üblicher Preis:", note: "Das verlangen Salons, die ihre Preise veröffentlichen, normalerweise. Es sind nicht die Preise dieses Salons. Den genauen Preis erfahren Sie beim Salon." },
  pl: { title: "Typowe ceny", short: "Typowa cena:", note: "Tyle zwykle biorą salony, które publikują swoje ceny. To nie są ceny tego salonu. Dokładną cenę poznasz w salonie." }, cs: { title: "Obvyklé ceny", short: "Obvyklá cena:", note: "Tolik si obvykle účtují salony, které své ceny zveřejňují. Nejsou to ceny tohoto salonu. Přesnou cenu vám řekne salon." }, th: { title: "ราคาทั่วไป", short: "ราคาทั่วไป:", note: "เป็นราคาที่พบบ่อยในร้านที่ประกาศราคา ไม่ใช่ราคาของร้านนี้ กรุณาสอบถามราคาจากร้าน" }, ja: { title: "料金の目安", short: "料金の目安:", note: "料金を公開しているサロンでよくある価格帯です。このサロンの料金ではありません。正確な料金はサロンへご確認ください。" },
};

/** Where a map opened for this salon should center: the salon itself, else its area. */
export function mapFocus(m: Market, l: Listing): [number, number] {
  return typeof l.lat === "number" && typeof l.lng === "number" ? [l.lat, l.lng] : (m.centers[l.area] ?? m.centers[m.city]);
}

/** The Finnish cities besides Helsinki ("fi"). */
const OTHER_FI = ["espoo", "vantaa", "tampere", "turku", "oulu", ...ONE_PAGE_FI] as const;
type FiMarketId = "fi" | (typeof OTHER_FI)[number];

/** Which Finnish city a /salongit/… place slug belongs to. */
export function fiMarketForPlace(place: string): FiMarketId {
  return OTHER_FI.find((id) => places(MARKETS[id]).includes(place)) ?? "fi";
}
/** Which Finnish city a /salonki/… salon id belongs to. */
export function fiMarketForListing(listingId: string): FiMarketId {
  return OTHER_FI.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "fi";
}

/** The Vietnamese cities besides Ho Chi Minh City ("vn"). */
const OTHER_VN = ["hn", "dn", "hp", "ct", "hue", "vt", "nt", "bh", ...ONE_PAGE_VN] as const;
type VnMarketId = "vn" | (typeof OTHER_VN)[number];

/** Which Vietnamese city a /salon/… place slug belongs to. */
export function vnMarketForPlace(place: string): VnMarketId {
  return OTHER_VN.find((id) => places(MARKETS[id]).includes(place)) ?? "vn";
}
/** Which Vietnamese city a /tiem/… salon id belongs to. */
export function vnMarketForListing(listingId: string): VnMarketId {
  return OTHER_VN.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "vn";
}

/** Every directory salon of a city with coordinates, as map pins (home page map). */
export function cityPins(m: Market, lang: Lang) {
  return m.listings
    .filter((l): l is Listing & { lat: number; lng: number } => typeof l.lat === "number" && typeof l.lng === "number")
    .map((l) => ({
      id: l.id,
      name: l.name,
      address: l.address,
      lat: l.lat,
      lng: l.lng,
      bookingUrl: null,
      infoHref: profilePath(m, l.id),
      banner: bannerFor(m, l, lang, null),
    }));
}

/** Which German city a /salons/… place slug belongs to. */
export function deMarketForPlace(place: string): DeCityId {
  return DE_IDS.find((id) => places(MARKETS[id]).includes(place)) ?? "berlin";
}
/** Which German city a /studio/… salon id belongs to. */
export function deMarketForListing(listingId: string): DeCityId {
  return DE_IDS.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "berlin";
}

/** Which Polish city a /salony/… place slug belongs to. */
export function plMarketForPlace(place: string): PlCityId {
  return PL_IDS.find((id) => places(MARKETS[id]).includes(place)) ?? "warszawa";
}
/** Which Polish city a /salon-urody/… salon id belongs to. */
export function plMarketForListing(listingId: string): PlCityId {
  return PL_IDS.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "warszawa";
}

/** Which Czech city a /salony-krasy/… place slug belongs to. */
export function czMarketForPlace(place: string): CzCityId {
  return CZ_IDS.find((id) => places(MARKETS[id]).includes(place)) ?? "praha";
}
/** Which Czech city a /salon-krasy/… salon id belongs to. */
export function czMarketForListing(listingId: string): CzCityId {
  return CZ_IDS.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "praha";
}

/** Which British city a /beauty/… place slug belongs to. */
export function gbMarketForPlace(place: string): GbCityId {
  return GB_IDS.find((id) => places(MARKETS[id]).includes(place)) ?? "london";
}
/** Which British city a /beauty-salon/… salon id belongs to. */
export function gbMarketForListing(listingId: string): GbCityId {
  return GB_IDS.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "london";
}

/** Which Australian city an /australia/… place slug belongs to. */
export function auMarketForPlace(place: string): AuCityId {
  return AU_IDS.find((id) => places(MARKETS[id]).includes(place)) ?? "au-sydney";
}
/** Which Australian city a /nail-salon/… salon id belongs to. */
export function auMarketForListing(listingId: string): AuCityId {
  return AU_IDS.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "au-sydney";
}

/** Which Thai city a /thailand/nail-salons/… place slug belongs to. */
export function thMarketForPlace(place: string): ThCityId {
  return TH_IDS.find((id) => places(MARKETS[id]).includes(place)) ?? "bangkok";
}
/** Which Thai city a /thailand/salon/… salon id belongs to. */
export function thMarketForListing(listingId: string): ThCityId {
  return TH_IDS.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "bangkok";
}

/** Which Japanese city a /japan/nail-salons/… place slug belongs to. */
export function jpMarketForPlace(place: string): JpCityId {
  return JP_IDS.find((id) => places(MARKETS[id]).includes(place)) ?? "tokyo";
}
/** Which Japanese city a /japan/salon/… salon id belongs to. */
export function jpMarketForListing(listingId: string): JpCityId {
  return JP_IDS.find((id) => MARKETS[id].listings.some((l) => l.id === listingId)) ?? "tokyo";
}
