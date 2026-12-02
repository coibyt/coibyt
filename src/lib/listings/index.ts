// Salon directory pages: /salongit/<service>/<place> (e.g. /fi/salongit/ripsienpidennykset/kamppi).
// Each page puts the salons that take bookings on VaraaAi first, then the
// other salons of the area from src/content/listings (facts and prices
// copied from the salons' OWN websites, with source and date), each with a
// link to the salon's own booking page and a "claim this page" link.
import helsinki from "@/content/listings/helsinki.json";

export type ServiceSlug = "ripsienpidennykset" | "geelikynnet";
export type AreaSlug = "kamppi" | "hakaniemi" | "sornainen";
export type PlaceSlug = AreaSlug | "helsinki";
export type Lang = "vi" | "en" | "fi";

export interface ListingPrice {
  service: ServiceSlug;
  label: string;
  eur: number;
  from?: boolean;
}

export interface Listing {
  id: string;
  name: string;
  area: AreaSlug;
  address: string;
  services: ServiceSlug[];
  website: string | null;
  bookingUrl: string | null;
  bookingPlatform: string | null;
  phone: string | null;
  prices: ListingPrice[];
  priceSourceUrl: string | null;
  sourceUrls: string[];
  checkedAt: string;
}

export const LISTINGS = helsinki as Listing[];
export const LISTING_IDS = new Set(LISTINGS.map((l) => l.id));

export const SERVICES: ServiceSlug[] = ["ripsienpidennykset", "geelikynnet"];
export const AREAS: AreaSlug[] = ["kamppi", "hakaniemi", "sornainen"];
export const PLACES: PlaceSlug[] = ["helsinki", ...AREAS];

/** VaraaAi category each directory service belongs to. */
export const SERVICE_CATEGORY: Record<ServiceSlug, string> = {
  ripsienpidennykset: "eyebrows-lashes",
  geelikynnet: "nails",
};

/** Which of a salon's own VaraaAi services count as this directory service. */
export const SERVICE_MATCH: Record<ServiceSlug, RegExp> = {
  ripsienpidennykset: /ripsienpidenn|ripset|ripsi|lash|nối mi|noi mi|\bmi\b/i,
  geelikynnet: /geeli|rakenne|kynn|kynsi|gel|nail|móng|mong|akryyli|acryl/i,
};

/** Services that match the words above but are not the service itself
 * (removal, tint, lift, brows, a single-nail repair) — kept out of the list and the price range. */
export const SERVICE_EXCLUDE: Record<ServiceSlug, RegExp> = {
  ripsienpidennykset: /poisto|värj|kestotaivut|kulm|removal|tint|lift|brow|tháo|nhuộm|uốn|chân mày/i,
  geelikynnet: /poisto|removal|tháo|korjaus|repair|kynnen|one nail|varpa|jalka|pedi|toe/i,
};

/** VaraaAi salons (Business.slug) shown first in each area. */
export const VARAAAI_SALONS: Record<AreaSlug, string[]> = {
  kamppi: ["moja-beauty"],
  hakaniemi: ["moja-beauty-hakaniemi"],
  sornainen: ["moja-beauty-sornainen"],
};

export function isService(s: string): s is ServiceSlug {
  return (SERVICES as string[]).includes(s);
}
export function isPlace(s: string): s is PlaceSlug {
  return (PLACES as string[]).includes(s);
}
export function areasOf(place: PlaceSlug): AreaSlug[] {
  return place === "helsinki" ? AREAS : [place];
}
export function listingsFor(service: ServiceSlug, place: PlaceSlug) {
  const areas = areasOf(place);
  return LISTINGS.filter((l) => areas.includes(l.area) && l.services.includes(service));
}
export function langOf(locale: string): Lang {
  return locale === "fi" || locale === "en" ? locale : "vi";
}

export const PLACE_NAME: Record<PlaceSlug, string> = {
  helsinki: "Helsinki",
  kamppi: "Kamppi",
  hakaniemi: "Hakaniemi",
  sornainen: "Sörnäinen",
};

const SERVICE_NAME: Record<ServiceSlug, Record<Lang, string>> = {
  ripsienpidennykset: { fi: "Ripsienpidennykset", en: "Eyelash extensions", vi: "Nối mi" },
  geelikynnet: { fi: "Geelikynnet", en: "Gel nails", vi: "Làm móng gel" },
};
export function serviceName(service: ServiceSlug, lang: Lang) {
  return SERVICE_NAME[service][lang];
}

/** The service inside a sentence ("tekee ripsienpidennyksiä"). */
const SERVICE_PHRASE: Record<ServiceSlug, Record<Lang, string>> = {
  ripsienpidennykset: { fi: "ripsienpidennyksiä", en: "eyelash extensions", vi: "nối mi" },
  geelikynnet: { fi: "geelilakkauksia ja rakennekynsiä", en: "gel polish and nail extensions", vi: "sơn gel và đắp móng" },
};
export function servicePhrase(service: ServiceSlug, lang: Lang) {
  return SERVICE_PHRASE[service][lang];
}

export const PLATFORM_NAME: Record<string, string> = {
  timma: "Timma",
  booksalon: "Booksalon",
  fresha: "Fresha",
  varaaheti: "Varaaheti",
};

/** "Ripsienpidennykset Kamppi" / "Eyelash extensions in Kamppi, Helsinki" / "Nối mi tại Kamppi, Helsinki". */
export function pageHeading(service: ServiceSlug, place: PlaceSlug, lang: Lang) {
  const s = serviceName(service, lang);
  const p = PLACE_NAME[place];
  const full = place === "helsinki" ? p : `${p}, Helsinki`;
  if (lang === "fi") return `${s} ${p}`;
  if (lang === "en") return `${s} in ${full}`;
  return `${s} tại ${full}`;
}

export function fmtEur(n: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "fi" ? "fi-FI" : lang === "en" ? "en-IE" : "vi-VN", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: n % 1 ? 2 : 0,
  }).format(n);
}

export function fmtDate(iso: string, lang: Lang) {
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : lang === "en" ? "en-GB" : "vi-VN", { day: "numeric", month: "numeric", year: "numeric" }).format(d);
}

export const LISTING_STRINGS = {
  fi: {
    crumb: "Salongit",
    intro: (s: string, p: string, n: number) =>
      `${n} salonkia alueella ${p} tekee ${s}. Vertaa hintoja ja sijaintia ja varaa aika suoraan.`,
    priceRange: (lo: string, hi: string) => `Hinnat noin ${lo}–${hi}`,
    bookNowTitle: "Varaa heti VaraaAissa",
    bookNowSub: "Näet vapaat ajat ja varaus vahvistuu heti, ilman puhelua.",
    bookNow: "Varaa aika",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `Muut salongit: ${p}`,
    othersSub: "Tiedot ja hinnat on koottu salonkien omilta verkkosivuilta. Varaus tehdään salongin omassa varausjärjestelmässä.",
    bookThere: "Varaa salongin sivulla",
    bookVia: (platform: string) => `Varaus: ${platform}`,
    website: "Verkkosivut",
    call: "Soita",
    noPrices: "Hinnat salongin sivuilla",
    priceSource: (date: string) => `Hinnat salongin omilta sivuilta, tarkistettu ${date}. Tarkista ajantasainen hinta salongilta.`,
    claim: "Onko tämä sinun salonkisi? Ota sivu ilmaiseksi haltuun ja ota varaukset vastaan suoraan, ilman välityspalkkioita.",
    claimCta: "Ota sivu haltuun",
    otherPlaces: "Muut alueet",
    otherServices: "Muut palvelut",
    ownerTitle: "Salongin omistaja?",
    ownerBody: "VaraaAi on ilmainen ajanvaraus salongeille: oma varaussivu, muistutukset ja kanta-asiakaskortti. Ei provisiota asiakkaista, jotka löytävät sinut täältä.",
    ownerCta: "Aloita ilmaiseksi",
    faqTitle: "Usein kysyttyä",
    empty: "Tälle alueelle ei ole vielä lisätty muita salonkeja.",
    areaCount: (n: number) => `${n} salonkia`,
  },
  en: {
    crumb: "Salons",
    intro: (s: string, p: string, n: number) =>
      `${n} salons in ${p} offering ${s}. Compare prices and locations, then book directly.`,
    priceRange: (lo: string, hi: string) => `Prices about ${lo}–${hi}`,
    bookNowTitle: "Book instantly on VaraaAi",
    bookNowSub: "See free times and get your booking confirmed at once, no phone call needed.",
    bookNow: "Book now",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `More salons in ${p}`,
    othersSub: "Details and prices come from each salon's own website. Booking happens in the salon's own booking system.",
    bookThere: "Book on the salon's page",
    bookVia: (platform: string) => `Booking: ${platform}`,
    website: "Website",
    call: "Call",
    noPrices: "Prices on the salon's website",
    priceSource: (date: string) => `Prices from the salon's own website, checked ${date}. Confirm the current price with the salon.`,
    claim: "Is this your salon? Claim this page for free and take bookings directly, with no commission.",
    claimCta: "Claim this page",
    otherPlaces: "Other areas",
    otherServices: "Other services",
    ownerTitle: "Own a salon?",
    ownerBody: "VaraaAi is free booking software for salons: your own booking page, reminders and a loyalty card. No commission on customers who find you here.",
    ownerCta: "Start free",
    faqTitle: "Frequently asked questions",
    empty: "No other salons have been added for this area yet.",
    areaCount: (n: number) => `${n} salons`,
  },
  vi: {
    crumb: "Salon",
    intro: (s: string, p: string, n: number) =>
      `${n} tiệm ở ${p} làm ${s}. So sánh giá, vị trí và đặt lịch trực tiếp.`,
    priceRange: (lo: string, hi: string) => `Giá khoảng ${lo}–${hi}`,
    bookNowTitle: "Đặt ngay trên VaraaAi",
    bookNowSub: "Xem giờ trống và được xác nhận ngay, không cần gọi điện.",
    bookNow: "Đặt lịch",
    rating: (avg: string, n: number) => `${avg} ★ (${n})`,
    othersTitle: (p: string) => `Các tiệm khác ở ${p}`,
    othersSub: "Thông tin và giá lấy từ website riêng của từng tiệm. Bạn đặt lịch trên hệ thống đặt lịch của chính tiệm đó.",
    bookThere: "Đặt trên trang của tiệm",
    bookVia: (platform: string) => `Đặt qua: ${platform}`,
    website: "Website",
    call: "Gọi",
    noPrices: "Xem giá trên website của tiệm",
    priceSource: (date: string) => `Giá lấy từ website của tiệm, kiểm tra ngày ${date}. Hãy hỏi tiệm giá mới nhất.`,
    claim: "Đây là tiệm của bạn? Nhận trang miễn phí và nhận lịch hẹn trực tiếp, không mất hoa hồng.",
    claimCta: "Nhận trang này",
    otherPlaces: "Khu vực khác",
    otherServices: "Dịch vụ khác",
    ownerTitle: "Bạn là chủ tiệm?",
    ownerBody: "VaraaAi là phần mềm đặt lịch miễn phí cho salon: trang đặt lịch riêng, nhắc lịch và thẻ tích điểm. Không thu hoa hồng khách tìm thấy bạn ở đây.",
    ownerCta: "Bắt đầu miễn phí",
    faqTitle: "Câu hỏi thường gặp",
    empty: "Chưa có tiệm nào khác ở khu vực này.",
    areaCount: (n: number) => `${n} tiệm`,
  },
} as const;

/** General, salon-independent answers — no prices claimed beyond the page's own data. */
export function listingFaq(service: ServiceSlug, place: PlaceSlug, lang: Lang, range: { lo: string; hi: string } | null): [string, string][] {
  const p = PLACE_NAME[place];
  if (service === "ripsienpidennykset") {
    if (lang === "fi")
      return [
        [`Paljonko ripsienpidennykset maksavat: ${p}?`, range ? `Tämän sivun salongeissa ripsienpidennysten ja huoltojen hinnat ovat noin ${range.lo}–${range.hi}. Huolto on yleensä halvempi kuin uudet ripset.` : "Hinta riippuu tekniikasta (klassiset, hybridi, volyymi). Katso salonkien hinnat yltä."],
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
      [`Paljonko geelikynnet maksavat: ${p}?`, range ? `Tämän sivun salongeissa hinnat ovat noin ${range.lo}–${range.hi}. Geelilakkaus on yleensä edullisempi kuin rakennekynnet.` : "Hinta riippuu siitä, onko kyseessä geelilakkaus vai rakennekynnet. Katso salonkien hinnat yltä."],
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
