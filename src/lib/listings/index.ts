// Salon directory pages: /salongit/<service>/<place> (e.g. /fi/salongit/ripsienpidennykset/kamppi).
// Each page puts the salons that take bookings on VaraaAi first, then the
// other salons of the area from src/content/listings (facts and prices
// copied from the salons' OWN websites, with source and date), each with a
// link to the salon's own booking page and a "claim this page" link.
import helsinki from "@/content/listings/helsinki.json";

export type ServiceSlug = "ripsienpidennykset" | "geelikynnet" | "hieronta" | "kasvohoidot" | "kampaamo" | "parturi" | "meikkaus";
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

export const SERVICES: ServiceSlug[] = ["ripsienpidennykset", "geelikynnet", "hieronta", "kasvohoidot", "kampaamo", "parturi", "meikkaus"];
export const AREAS: AreaSlug[] = ["kamppi", "hakaniemi", "sornainen"];
export const PLACES: PlaceSlug[] = ["helsinki", ...AREAS];

/** VaraaAi category each directory service belongs to. */
export const SERVICE_CATEGORY: Record<ServiceSlug, string> = {
  ripsienpidennykset: "eyebrows-lashes",
  geelikynnet: "nails",
  hieronta: "spa-massage",
  kasvohoidot: "skincare",
  kampaamo: "hair-salon",
  parturi: "barber",
  meikkaus: "makeup",
};

/** Which of a salon's own VaraaAi services count as this directory service. */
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
  hieronta: { fi: "Hieronta", en: "Massage", vi: "Massage" },
  kasvohoidot: { fi: "Kasvohoidot", en: "Facials", vi: "Chăm sóc da mặt" },
  kampaamo: { fi: "Kampaamo", en: "Hair salons", vi: "Làm tóc" },
  parturi: { fi: "Parturi", en: "Barbers", vi: "Cắt tóc nam" },
  meikkaus: { fi: "Meikkaus", en: "Make-up", vi: "Trang điểm" },
};
export function serviceName(service: ServiceSlug, lang: Lang) {
  return SERVICE_NAME[service][lang];
}

/** The service inside a sentence ("tekee ripsienpidennyksiä"). */
const SERVICE_PHRASE: Record<ServiceSlug, Record<Lang, string>> = {
  ripsienpidennykset: { fi: "ripsienpidennyksiä", en: "eyelash extensions", vi: "nối mi" },
  geelikynnet: { fi: "geelilakkauksia ja rakennekynsiä", en: "gel polish and nail extensions", vi: "sơn gel và đắp móng" },
  hieronta: { fi: "hierontaa", en: "massage", vi: "massage" },
  kasvohoidot: { fi: "kasvohoitoja", en: "facials", vi: "chăm sóc da mặt" },
  kampaamo: { fi: "hiustenleikkauksia ja värjäyksiä", en: "haircuts and colouring", vi: "cắt và nhuộm tóc" },
  parturi: { fi: "parturipalveluja", en: "men's haircuts", vi: "cắt tóc nam" },
  meikkaus: { fi: "meikkauksia", en: "make-up", vi: "trang điểm" },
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
  const extra = EXTRA_FAQ[service];
  if (extra) {
    const name = serviceName(service, lang);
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

/** Two general questions per newer service; the price question is built from the page's own data. */
const EXTRA_FAQ: Partial<Record<ServiceSlug, Record<Lang, [string, string][]>>> = {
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

/** Directory page for a VaraaAi category (home page tiles, for visitors in Finland). */
const CATEGORY_DIRECTORY: Record<string, ServiceSlug> = {
  "eyebrows-lashes": "ripsienpidennykset",
  nails: "geelikynnet",
  "spa-massage": "hieronta",
  skincare: "kasvohoidot",
  "hair-salon": "kampaamo",
  barber: "parturi",
  makeup: "meikkaus",
};
export function directoryHrefForCategory(categorySlug: string): string | null {
  const s = CATEGORY_DIRECTORY[categorySlug];
  return s ? `/salongit/${s}/helsinki` : null;
}
