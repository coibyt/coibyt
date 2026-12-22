/** Moja Beauty's own look (mojabeauty.fi) for its three salons' websites and invites: the "MOJA"
 * colour theme switches it on. Kept out of the pickers other salons see. */

export const MOJA_THEME = "MOJA";
export const isMojaTheme = (theme: string | null | undefined) => theme === MOJA_THEME;

/** Attributes for the element around a page in Moja's look (styles in src/app/moja.css).
 * Bodoni Moda and Jost lack Vietnamese and other letters: those languages keep the site's own fonts. */
export function mojaAttrs(locale: string) {
  return { "data-brand": "moja", ...(["fi", "en", "de"].includes(locale) ? { "data-moja-type": "" } : {}) };
}

/** "Kamppi" from "Moja Beauty Kamppi". */
export const mojaPlace = (name: string) => name.replace(/^moja beauty\s*/i, "").trim();

const IN_PLACE: Record<string, string> = { Kamppi: "Kampissa", Hakaniemi: "Hakaniemessä", Sörnäinen: "Sörnäisissä" };

const FI = {
  title: (p: string) => `Rakennekynnet ja ripsien\u00adpidennykset ${IN_PLACE[p] ?? "Helsingissä"}`,
  lede: "Tekijöillämme on vuosien kokemus, ja kaikilla palveluilla on viikon takuu.",
  prices: "Katso hinnat",
  sealName: "Rakennekynnet",
  sealNote: "sis. yksivärisen geelilakan",
  facts: [["Kolme salonkia", "Kamppi, Hakaniemi ja Sörnäinen"], ["Viikon takuu", "kaikista palveluista"], ["Varaus verkossa", "mihin aikaan tahansa"]],
  nails: ["Kynnet", "Kestävät rakennekynnet ja huolellinen geelilakkaus. Kuviot ja koristeet hinnoitellaan erikseen."],
  lashes: ["Ripsienpidennykset", "Klassiset, volyymi- ja hybridiripset valitaan silmiesi muodon ja toiveidesi mukaan. Varaa käyntiin noin 90 minuuttia."],
  feet: ["Jalat", "Jalkahoito ja kestolakkaus varpaankynsille."],
  all: "Kaikki palvelut ja hinnat",
  salons: "Salongit",
  bookHere: "Varaa tähän salonkiin",
  directions: "Reittiohjeet",
  reel: "Videot on kuvattu omissa salongeissamme.",
  bookTitle: "Varaa aika",
  bookText: "Valitse palvelu ja sinulle sopiva aika. Saat vahvistuksen heti.",
  aboutTitle: "Kolme salonkia, sama huolellisuus",
  aboutText: "Moja Beauty on kolmen salongin kauneushoitola Helsingin keskustassa. Teemme kynnet, ripset ja jalkahoidot.\n\nTekijöillämme on vuosien kokemus, ja kaikilla palveluilla on viikon takuu. Tervetuloa!",
};

const EN: typeof FI = {
  title: (p) => `Nail and lash extensions in ${p || "Helsinki"}`,
  lede: "Our technicians have years of experience, and every service comes with a one-week guarantee.",
  prices: "See prices",
  sealName: "Nail extensions",
  sealNote: "incl. gel polish in one colour",
  facts: [["Three salons", "Kamppi, Hakaniemi and Sörnäinen"], ["One-week guarantee", "on every service"], ["Online booking", "at any hour"]],
  nails: ["Nails", "Durable nail extensions and careful gel polish. Designs and decorations are priced separately."],
  lashes: ["Lash extensions", "Classic, volume and hybrid lashes, chosen to suit the shape of your eyes and the look you want. Allow about 90 minutes."],
  feet: ["Feet", "Pedicures and gel polish for your toes."],
  all: "All services and prices",
  salons: "Salons",
  bookHere: "Book at this salon",
  directions: "Directions",
  reel: "All videos were filmed in our own salons.",
  bookTitle: "Book a time",
  bookText: "Choose a service and a time that suits you. You get a confirmation straight away.",
  aboutTitle: "Three salons, the same care",
  aboutText: "Moja Beauty is a beauty salon with three locations in central Helsinki. We do nails, lashes and pedicures.\n\nOur technicians have years of experience, and every service comes with a one-week guarantee. Welcome!",
};

const VI: typeof FI = {
  title: (p) => `Nối móng và nối mi ở ${p || "Helsinki"}`,
  lede: "Thợ của tiệm có nhiều năm kinh nghiệm, và mọi dịch vụ đều được bảo hành một tuần.",
  prices: "Xem bảng giá",
  sealName: "Nối móng",
  sealNote: "đã gồm sơn gel một màu",
  facts: [["Ba tiệm", "Kamppi, Hakaniemi và Sörnäinen"], ["Bảo hành một tuần", "cho mọi dịch vụ"], ["Đặt lịch online", "bất cứ lúc nào"]],
  nails: ["Móng", "Móng nối bền và sơn gel kỹ lưỡng. Vẽ và đính trang trí tính giá riêng."],
  lashes: ["Nối mi", "Mi classic, volume và hybrid, chọn theo dáng mắt và ý thích của bạn. Mỗi lần làm khoảng 90 phút."],
  feet: ["Chân", "Chăm sóc chân và sơn gel móng chân."],
  all: "Tất cả dịch vụ và giá",
  salons: "Các tiệm",
  bookHere: "Đặt lịch ở tiệm này",
  directions: "Chỉ đường",
  reel: "Các video đều được quay tại tiệm của chúng tôi.",
  bookTitle: "Đặt lịch hẹn",
  bookText: "Chọn dịch vụ và giờ phù hợp với bạn. Bạn nhận xác nhận ngay.",
  aboutTitle: "Ba tiệm, cùng một sự chăm chút",
  aboutText: "Moja Beauty có ba tiệm ở trung tâm Helsinki, chuyên làm móng, mi và chăm sóc chân.\n\nThợ của tiệm có nhiều năm kinh nghiệm, và mọi dịch vụ đều được bảo hành một tuần. Hẹn gặp bạn!",
};

export const mojaStrings = (locale: string) => (locale === "fi" ? FI : locale === "vi" ? VI : EN);

/** The home page's price list: the salon's own service found by name, under a short name. */
type Pick = { find: RegExp; name: [fi: string, en: string, vi: string] };
export const MOJA_MENU: Record<"nails" | "lashes" | "feet", Pick[]> = {
  nails: [
    { find: /^rakennekynnet uudet.*sis/i, name: ["Rakennekynnet, uudet", "Nail extensions, new set", "Nối móng, bộ mới"] },
    { find: /^rakennekynnet huolto.*sis/i, name: ["Rakennekynnet, huolto", "Nail extensions, refill", "Nối móng, dặm lại"] },
    { find: /^rakennekynnet uudet luonnollinen/i, name: ["Rakennekynnet, luonnollinen pinkki", "Nail extensions, natural pink", "Nối móng, hồng tự nhiên"] },
    { find: /^rakennekynnet uudet.*chrome/i, name: ["Rakennekynnet, chrome", "Nail extensions, chrome", "Nối móng, chrome"] },
    { find: /^geelilakkaus uudet$/i, name: ["Geelilakkaus", "Gel polish", "Sơn gel"] },
    { find: /^geelilakkaus huolto$/i, name: ["Geelilakkaus, huolto", "Gel polish, removal and new polish", "Sơn gel, tháo và sơn mới"] },
  ],
  lashes: [
    { find: /^ripsienpidennys klassinen 1:1/i, name: ["Klassinen 1:1", "Classic 1:1", "Classic 1:1"] },
    { find: /^ripsienpidennys volyymi 3d/i, name: ["Volyymi 3D", "Volume 3D", "Volume 3D"] },
    { find: /^ripsienpidennys hybridi/i, name: ["Hybridi", "Hybrid", "Hybrid"] },
    { find: /^ripsienpidennys mega volyymi/i, name: ["Mega volyymi 10D", "Mega volume 10D", "Mega volume 10D"] },
    { find: /^ripsienpidennys volyymi.*wispy/i, name: ["Wispy / Kim K", "Wispy / Kim K", "Wispy / Kim K"] },
    { find: /^ripsien kestotaivutus$/i, name: ["Ripsien kestotaivutus", "Lash lift", "Uốn mi"] },
  ],
  feet: [
    { find: /^perus jalkahoito/i, name: ["Perusjalkahoito", "Basic pedicure", "Chăm sóc chân cơ bản"] },
    { find: /^spa-jalkahoito \( 60/i, name: ["Spa-jalkahoito", "Spa pedicure", "Chăm sóc chân spa"] },
    { find: /^varpaankynsien kestolakkaus/i, name: ["Varpaankynsien kestolakkaus", "Gel polish for toes", "Sơn gel móng chân"] },
    { find: /^varpaankynsien geelilakkaus huolto/i, name: ["Varpaankynsien lakkaus, huolto", "Toes, removal and new polish", "Móng chân, tháo và sơn mới"] },
    { find: /^rakennekynnet uudet varpaisiin/i, name: ["Rakennekynnet varpaisiin", "Toenail extensions", "Nối móng chân"] },
  ],
};
