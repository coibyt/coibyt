// The written introduction of a nail salon in Thailand (/thailand/salon/<id>), in Vietnamese, English,
// Finnish and Thai. Same rule as article.ts: every sentence comes from what is known about that salon
// (its own website, its public Facebook page, open map data). A part nothing is known about is left out,
// so a salon with little public information gets a short text.
import { fmtDate, fmtMoney, MARKETS, pagePath, placeInCity, profilePath, countryOf, type Lang, type Listing, type Market, type NailOffer } from "./index";
import type { ArticleFaq, ArticleSection } from "./article";

export type ThaiArticleLang = Extract<Lang, "vi" | "en" | "fi" | "th">;

/** What a salon says it does, in its name, on its Facebook page or on its website. */
export const OFFER_NAME: Record<NailOffer, Record<ThaiArticleLang, string>> = {
  nails: { vi: "làm móng", en: "nail care", fi: "kynsienhoito", th: "ทำเล็บ" },
  gel: { vi: "sơn gel", en: "gel polish", fi: "geelilakkaus", th: "ทาสีเจล" },
  extensions: { vi: "nối móng", en: "nail extensions", fi: "kynsien pidennykset", th: "ต่อเล็บ" },
  art: { vi: "vẽ và trang trí móng", en: "nail art", fi: "kynsikoristelu", th: "เพ้นท์เล็บ" },
  mani: { vi: "manicure và pedicure", en: "manicures and pedicures", fi: "manikyyri ja pedikyyri", th: "มานิเคียวและเพดิเคียว" },
  spa: { vi: "spa tay chân", en: "hand and foot spa", fi: "käsi- ja jalkahoidot", th: "สปามือสปาเท้า" },
  lashes: { vi: "nối mi", en: "eyelash extensions", fi: "ripsienpidennykset", th: "ต่อขนตา" },
  brows: { vi: "làm chân mày", en: "eyebrow treatments", fi: "kulmien käsittely", th: "ทำคิ้ว" },
  wax: { vi: "waxing", en: "waxing", fi: "vahaus", th: "แว็กซ์ขน" },
  hair: { vi: "làm tóc", en: "hair services", fi: "hiuspalvelut", th: "ทำผม" },
  massage: { vi: "massage", en: "massage", fi: "hieronta", th: "นวด" },
};
const AND: Record<ThaiArticleLang, string> = { vi: " và ", en: " and ", fi: " ja ", th: " และ " };
const list = (xs: string[], lang: ThaiArticleLang) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")}${AND[lang]}${xs[xs.length - 1]}`);

/** The other shops of the same chain in Thailand. */
export function branchesOf(m: Market, l: Listing): { m: Market; l: Listing }[] {
  if (!l.chain) return [];
  return Object.values(MARKETS)
    .filter((o) => countryOf(o) === countryOf(m))
    .flatMap((o) => o.listings.filter((x) => x.chain === l.chain && x.id !== l.id).map((x) => ({ m: o, l: x })));
}
export function directionsUrl(l: Listing): string {
  const to = typeof l.lat === "number" && typeof l.lng === "number" ? `${l.lat},${l.lng}` : encodeURIComponent(`${l.name}, ${l.address}`);
  return `https://www.google.com/maps/dir/?api=1&destination=${to}`;
}

function kilometres(a: Listing, b: Listing) {
  const r = Math.PI / 180;
  const [la, lo, lb, lp] = [a.lat as number, a.lng as number, b.lat as number, b.lng as number];
  const x = Math.sin(((lb - la) * r) / 2) ** 2 + Math.cos(la * r) * Math.cos(lb * r) * Math.sin(((lp - lo) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}

type Words = {
  about: (n: string) => string;
  intro: ((n: string, w: string, a: string) => string)[];
  offers: (n: string, o: string) => string;
  others: (count: number, w: string, href: string) => string;
  source: (site: boolean, fb: boolean, date: string) => string;
  prices: (n: string) => string;
  priceNote: (date: string) => string;
  noPrices: string;
  branches: (n: string, count: number) => string;
  branchText: (n: string, count: number) => string;
  way: (n: string) => string;
  wayText: (a: string) => string;
  directions: (href: string) => string;
  taxi: string;
  near: (xs: string) => string;
  book: (n: string) => string;
  bookOnline: string;
  bookPhone: (p: string, fb: boolean) => string;
  bookFacebook: string;
  ask: string;
  reviews: (n: string) => string;
  reviewed: (count: number, avg: string) => string;
  notReviewed: (n: string) => string;
  km: (n: string, d: string) => string;
  q: { where: (n: string) => string; what: (n: string) => string; price: (n: string) => string; book: (n: string) => string; branches: (n: string) => string };
  a: { where: (n: string, a: string) => string; from: (p: string, date: string) => string; noPrice: string; branches: (count: number, xs: string) => string };
};

const W: Record<ThaiArticleLang, Words> = {
  vi: {
    about: (n) => `Giới thiệu ${n}`,
    intro: [
      (n, w, a) => `**${n}** là tiệm nail ở ${w}, Thái Lan. Địa chỉ: ${a}.`,
      (n, w, a) => `Bạn đang tìm chỗ làm nail ở ${w}? **${n}** nằm tại ${a}.`,
      (n, w, a) => `Tiệm nail **${n}** có địa chỉ tại ${a}, thuộc khu vực ${w} của Thái Lan.`,
    ],
    offers: (n, o) => `Theo tên tiệm và các trang công khai của tiệm, ${n} có: ${o}.`,
    others: (c, w, h) => `Danh bạ VaraaAi có thêm ${c} tiệm nail khác trong khu vực này. Xem [các tiệm nail ở ${w}](${h}) để so sánh.`,
    source: (s, f, d) => `Thông tin lấy từ ${list([s && "website của tiệm", f && "trang Facebook của tiệm", "dữ liệu bản đồ mở Overture Maps"].filter((x): x is string => !!x), "vi")}, kiểm tra ngày ${d}.`,
    prices: (n) => `Bảng giá ${n}`,
    priceNote: (d) => `Giá do tiệm tự công bố, VaraaAi đọc ngày ${d}. Giá có thể đã thay đổi, bạn hãy hỏi lại tiệm.`,
    noPrices: "Chúng tôi chưa thấy tiệm công bố bảng giá, nên trang này không đoán giá thay tiệm. Bạn hãy nhắn tin hoặc gọi để hỏi.",
    branches: (n) => `Các chi nhánh của ${n}`,
    branchText: (n, c) => `${n} còn ${c} chi nhánh khác trong danh bạ:`,
    way: (n) => `Đường đến ${n}`,
    wayText: (a) => `Địa chỉ của tiệm là ${a}.`,
    directions: (h) => `Bấm [chỉ đường bằng Google Maps](${h}) để xem đường đi từ chỗ bạn.`,
    taxi: "Khi đi taxi, bạn nên đưa tài xế xem địa chỉ bằng tiếng Thái và số điện thoại của tiệm.",
    near: (x) => `Tiệm nail gần nhất trong danh bạ: ${x}, tính theo đường chim bay.`,
    book: (n) => `Đặt lịch ở ${n}`,
    bookOnline: "Tiệm có trang đặt lịch online, bạn mở được ngay trên trang này.",
    bookPhone: (p, f) => `Bạn gọi số ${p}${f ? " hoặc nhắn tin cho tiệm trên Facebook" : ""}. Từ nước ngoài, số này gọi được với mã +66 như trên.`,
    bookFacebook: "Bạn nhắn tin cho tiệm trên trang Facebook hoặc trang riêng của tiệm.",
    ask: "Trước khi đến, nên gửi ảnh mẫu móng bạn thích và hỏi giá, thời gian làm, và phí tháo gel cũ.",
    reviews: (n) => `Đánh giá của khách về ${n}`,
    reviewed: (c, a) => `Tiệm có ${c} đánh giá của khách trên VaraaAi, trung bình ${a} trên 5 sao.`,
    notReviewed: (n) => `Chưa có đánh giá nào trên VaraaAi. Nếu bạn đã đến ${n}, hãy viết vài dòng ở cuối trang cho người đến sau.`,
    km: (n, d) => `${n} (khoảng ${d} km)`,
    q: { where: (n) => `${n} ở đâu?`, what: (n) => `${n} có những dịch vụ gì?`, price: (n) => `Làm nail ở ${n} giá bao nhiêu?`, book: (n) => `Đặt lịch ở ${n} thế nào?`, branches: (n) => `${n} có mấy chi nhánh?` },
    a: { where: (n, a) => `${n} ở ${a}, Thái Lan.`, from: (p, d) => `Mức giá thấp nhất tiệm công bố là ${p} (đọc ngày ${d}).`, noPrice: "Tiệm chưa công bố bảng giá ở nơi chúng tôi đọc được. Bạn hãy hỏi trực tiếp tiệm.", branches: (c, x) => `Danh bạ có ${c} chi nhánh: ${x}.` },
  },
  en: {
    about: (n) => `About ${n}`,
    intro: [
      (n, w, a) => `**${n}** is a nail salon in ${w}, Thailand. The address is ${a}.`,
      (n, w, a) => `Looking for a nail salon in ${w}? You'll find **${n}** at ${a}.`,
      (n, w, a) => `**${n}** does nails at ${a}, in the ${w} area of Thailand.`,
    ],
    offers: (n, o) => `Going by its name and public pages, ${n} offers ${o}.`,
    others: (c, w, h) => `VaraaAi's directory has ${c} more nail salon${c > 1 ? "s" : ""} in this area. Compare the [nail salons in ${w}](${h}).`,
    source: (s, f, d) => `The details come from ${list([s && "the salon's website", f && "its Facebook page", "Overture Maps open data"].filter((x): x is string => !!x), "en")}, checked on ${d}.`,
    prices: (n) => `Prices at ${n}`,
    priceNote: (d) => `The salon published these prices itself, and VaraaAi read them on ${d}. They may have changed, so check with the salon.`,
    noPrices: "We haven't found prices published by the salon, so this page doesn't guess them. Message or call the salon to ask.",
    branches: (n) => `Other branches of ${n}`,
    branchText: (n, c) => `${n} has ${c} other branch${c > 1 ? "es" : ""} in the directory:`,
    way: (n) => `How to get to ${n}`,
    wayText: (a) => `The salon's address is ${a}.`,
    directions: (h) => `Open [directions in Google Maps](${h}) to see the way from where you are.`,
    taxi: "If you take a taxi, show the driver the address in Thai and the salon's phone number.",
    near: (x) => `The nearest other nail salons in the directory are ${x}, in a straight line.`,
    book: (n) => `How to book at ${n}`,
    bookOnline: "The salon has an online booking page, which you can open right here.",
    bookPhone: (p, f) => `Call ${p}${f ? " or message the salon on Facebook" : ""}. The number is written with Thailand's country code, so it also works from abroad.`,
    bookFacebook: "Message the salon through its Facebook page or its own pages.",
    ask: "Before you go, send a picture of the design you like and ask about the price, how long it takes and whether removing old gel costs extra.",
    reviews: (n) => `Reviews of ${n}`,
    reviewed: (c, a) => `The salon has ${c} visitor review${c > 1 ? "s" : ""} on VaraaAi, ${a} stars out of 5 on average.`,
    notReviewed: (n) => `There are no reviews on VaraaAi yet. If you've been to ${n}, leave a few lines at the bottom of the page for the next visitor.`,
    km: (n, d) => `${n} (about ${d} km)`,
    q: { where: (n) => `Where is ${n}?`, what: (n) => `What does ${n} offer?`, price: (n) => `How much does ${n} charge?`, book: (n) => `How do I book at ${n}?`, branches: (n) => `How many branches does ${n} have?` },
    a: { where: (n, a) => `${n} is at ${a}, Thailand.`, from: (p, d) => `The lowest price the salon publishes is ${p} (read on ${d}).`, noPrice: "We haven't found prices published by the salon. Ask the salon directly.", branches: (c, x) => `The directory lists ${c} branches: ${x}.` },
  },
  fi: {
    about: (n) => `Tietoa: ${n}`,
    intro: [
      (n, w, a) => `**${n}** on kynsistudio Thaimaassa (${w}). Osoite on ${a}.`,
      (n, w, a) => `Etsitkö kynsistudiota Thaimaasta (${w})? **${n}** löytyy osoitteesta ${a}.`,
      (n, w, a) => `Kynsistudio **${n}** sijaitsee osoitteessa ${a}. Alue: ${w}, Thaimaa.`,
    ],
    offers: (n, o) => `Nimensä ja julkisten sivujensa mukaan ${n} tarjoaa seuraavia palveluja: ${o}.`,
    others: (c, w, h) => `VaraaAin hakemistossa on tällä alueella ${c} muuta kynsistudiota. Vertaa: [kynsistudiot, ${w}](${h}).`,
    source: (s, f, d) => `Tietojen lähteet: ${list([s && "salongin verkkosivut", f && "salongin Facebook-sivu", "avoin Overture Maps -aineisto"].filter((x): x is string => !!x), "fi")}. Tarkistettu ${d}.`,
    prices: (n) => `Hinnat: ${n}`,
    priceNote: (d) => `Hinnat ovat salongin itse julkaisemia, ja VaraaAi luki ne ${d}. Ne ovat voineet muuttua, joten tarkista hinta salongilta.`,
    noPrices: "Emme ole löytäneet salongin julkaisemia hintoja, joten emme arvaa niitä. Kysy hinta viestillä tai soittamalla.",
    branches: (n) => `Muut toimipisteet: ${n}`,
    branchText: (n, c) => `Hakemistossa on ${c} muuta toimipistettä (${n}):`,
    way: (n) => `Näin löydät perille: ${n}`,
    wayText: (a) => `Salongin osoite on ${a}.`,
    directions: (h) => `Avaa [reittiohjeet Google Mapsissa](${h}), niin näet reitin omasta sijainnistasi.`,
    taxi: "Jos menet taksilla, näytä kuljettajalle osoite thaiksi ja salongin puhelinnumero.",
    near: (x) => `Lähimmät muut kynsistudiot hakemistossa linnuntietä: ${x}.`,
    book: (n) => `Ajanvaraus: ${n}`,
    bookOnline: "Salongilla on verkkovaraus, jonka voit avata tällä sivulla.",
    bookPhone: (p, f) => `Soita numeroon ${p}${f ? " tai lähetä salongille viesti Facebookissa" : ""}. Numerossa on Thaimaan maatunnus, joten se toimii myös ulkomailta.`,
    bookFacebook: "Lähetä salongille viesti Facebookissa tai sen omien sivujen kautta.",
    ask: "Lähetä etukäteen kuva mallista, josta pidät, ja kysy hinta, kesto ja vanhan geelin poiston hinta.",
    reviews: (n) => `Arviot: ${n}`,
    reviewed: (c, a) => `Salongilla on VaraaAissa kävijöiden arvioita ${c}, keskiarvo ${a}/5 tähteä.`,
    notReviewed: () => "VaraaAissa ei ole vielä arvioita tästä salongista. Jos olet käynyt siellä, kirjoita muutama rivi sivun alaosaan.",
    km: (n, d) => `${n} (noin ${d} km)`,
    q: { where: (n) => `Missä ${n} on?`, what: (n) => `Mitä palveluja ${n} tarjoaa?`, price: (n) => `${n}: paljonko palvelut maksavat?`, book: (n) => `${n}: miten varaan ajan?`, branches: (n) => `${n}: montako toimipistettä on?` },
    a: { where: (n, a) => `${n}, osoite: ${a}, Thaimaa.`, from: (p, d) => `Salongin edullisin julkaistu hinta on ${p} (luettu ${d}).`, noPrice: "Emme ole löytäneet salongin julkaisemia hintoja. Kysy hinta suoraan salongilta.", branches: (c, x) => `Hakemistossa on ${c} toimipistettä: ${x}.` },
  },
  th: {
    about: (n) => `เกี่ยวกับ ${n}`,
    intro: [
      (n, w, a) => `**${n}** เป็นร้านทำเล็บใน${w} ที่อยู่ร้าน: ${a}`,
      (n, w, a) => `กำลังหาร้านทำเล็บใน${w}อยู่ใช่ไหม **${n}** ตั้งอยู่ที่ ${a}`,
      (n, w, a) => `ร้านทำเล็บ **${n}** ตั้งอยู่ที่ ${a} (พื้นที่ ${w})`,
    ],
    offers: (n, o) => `จากชื่อร้านและหน้าเพจของร้าน ${n} มีบริการ ${o}`,
    others: (c, w, h) => `ในพื้นที่นี้ VaraaAi มีร้านทำเล็บอีก ${c} ร้าน ดู[ร้านทำเล็บใน${w}](${h})เพื่อเปรียบเทียบ`,
    source: (s, f, d) => `ข้อมูลมาจาก${list([s && "เว็บไซต์ของร้าน", f && "เพจ Facebook ของร้าน", "ข้อมูลแผนที่เปิด Overture Maps"].filter((x): x is string => !!x), "th")} ตรวจสอบเมื่อ ${d}`,
    prices: (n) => `ราคาของ ${n}`,
    priceNote: (d) => `ราคานี้ร้านเป็นผู้ประกาศเอง VaraaAi อ่านเมื่อ ${d} ราคาอาจเปลี่ยนแปลง กรุณาสอบถามร้านอีกครั้ง`,
    noPrices: "เรายังไม่พบราคาที่ร้านประกาศไว้ หน้านี้จึงไม่คาดเดาราคาแทนร้าน กรุณาส่งข้อความหรือโทรถามร้าน",
    branches: (n) => `สาขาอื่นของ ${n}`,
    branchText: (n, c) => `${n} มีอีก ${c} สาขาในรายชื่อของเรา:`,
    way: (n) => `การเดินทางไป ${n}`,
    wayText: (a) => `ที่อยู่ของร้านคือ ${a}`,
    directions: (h) => `เปิด[เส้นทางใน Google Maps](${h})เพื่อดูทางจากจุดที่คุณอยู่`,
    taxi: "หากหาร้านไม่เจอ โทรถามทางกับร้านได้โดยตรง",
    near: (x) => `ร้านทำเล็บที่ใกล้ที่สุดในรายชื่อของเรา: ${x} (วัดเป็นเส้นตรง)`,
    book: (n) => `วิธีจองคิวที่ ${n}`,
    bookOnline: "ร้านมีหน้าจองคิวออนไลน์ เปิดได้จากหน้านี้",
    bookPhone: (p, f) => `โทร ${p}${f ? " หรือส่งข้อความถึงร้านทาง Facebook" : ""}`,
    bookFacebook: "ส่งข้อความถึงร้านทาง Facebook หรือช่องทางของร้านเอง",
    ask: "ก่อนไปร้าน ควรส่งรูปแบบเล็บที่ชอบ แล้วถามราคา ระยะเวลา และค่าล้างสีเจลเก่า",
    reviews: (n) => `รีวิวของ ${n}`,
    reviewed: (c, a) => `ร้านนี้มี ${c} รีวิวบน VaraaAi เฉลี่ย ${a} จาก 5 ดาว`,
    notReviewed: (n) => `ยังไม่มีรีวิวบน VaraaAi หากคุณเคยใช้บริการที่ ${n} ช่วยเขียนรีวิวสั้น ๆ ด้านล่างให้ลูกค้าคนต่อไป`,
    km: (n, d) => `${n} (ประมาณ ${d} กม.)`,
    q: { where: (n) => `${n} อยู่ที่ไหน`, what: (n) => `${n} มีบริการอะไรบ้าง`, price: (n) => `ทำเล็บที่ ${n} ราคาเท่าไร`, book: (n) => `จองคิวที่ ${n} อย่างไร`, branches: (n) => `${n} มีกี่สาขา` },
    a: { where: (n, a) => `${n} อยู่ที่ ${a}`, from: (p, d) => `ราคาต่ำสุดที่ร้านประกาศคือ ${p} (อ่านเมื่อ ${d})`, noPrice: "เรายังไม่พบราคาที่ร้านประกาศไว้ กรุณาสอบถามร้านโดยตรง", branches: (c, x) => `ในรายชื่อของเรามี ${c} สาขา: ${x}` },
  },
};

/** A steady choice per salon, so that pages don't all begin the same way. */
function pick<T>(id: string, xs: T[]): T {
  let h = 7;
  for (let i = 0; i < id.length; i++) h = (h * 33 + id.charCodeAt(i)) >>> 0;
  return xs[h % xs.length];
}

export function thaiSalonArticle(m: Market, l: Listing, lang: ThaiArticleLang, reviews: { count: number; average: number }): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const w = W[lang];
  const where = placeInCity(m, l.area, lang);
  const date = fmtDate(l.checkedAt, lang);
  const money = (n: number) => fmtMoney(n, m.currency, lang);
  const dot = lang === "vi" || lang === "fi" ? "," : ".";
  const offers = list((l.offers ?? []).map((o) => OFFER_NAME[o][lang]), lang);
  const branches = branchesOf(m, l);
  const here = l.area === m.city ? m.listings : m.listings.filter((x) => x.area === l.area);
  const others = here.filter((x) => x.id !== l.id).length;
  const near =
    typeof l.lat === "number" && !l.approx
      ? m.listings
          .filter((x) => x.id !== l.id && typeof x.lat === "number" && !x.approx)
          .map((x) => ({ n: x.name, km: kilometres(l, x) }))
          .filter((x) => x.km < 15)
          .sort((a, b) => a.km - b.km)
          .slice(0, 3)
          .map((x) => w.km(x.n, Math.max(0.1, x.km).toFixed(1).replace(".", dot)))
      : [];
  const booking = l.bookingUrl ? w.bookOnline : l.phone ? w.bookPhone(l.phone, !!l.facebook) : w.bookFacebook;
  const cheapest = l.prices.length ? Math.min(...l.prices.map((p) => p.amount)) : null;

  const s: ArticleSection[] = [
    {
      id: "gioi-thieu",
      title: w.about(l.name),
      paragraphs: [
        pick(l.id, w.intro)(l.name, where, l.address),
        ...(offers ? [w.offers(l.name, offers)] : []),
        ...(others ? [w.others(others, where, pagePath(m, l.services[0], l.area))] : []),
        w.source(!!l.website, !!l.facebook, date),
      ],
    },
    {
      id: "gia",
      title: w.prices(l.name),
      paragraphs: [cheapest === null ? w.noPrices : w.priceNote(date)],
      ...(cheapest === null ? {} : { list: l.prices.slice(0, 12).map((p) => `**${p.label}:** ${money(p.amount)}${p.from ? "+" : ""}`) }),
    },
  ];
  if (branches.length)
    s.push({
      id: "chi-nhanh",
      title: w.branches(l.name, branches.length),
      paragraphs: [w.branchText(l.name, branches.length)],
      list: branches.slice(0, 30).map((b) => `[${b.l.name.replace(/[[\]]/g, "")}](${profilePath(b.m, b.l.id)}): ${b.l.address}`),
    });
  s.push({ id: "vi-tri", title: w.way(l.name), paragraphs: [`${w.wayText(l.address)} ${w.directions(directionsUrl(l))}`, w.taxi, ...(near.length ? [w.near(list(near, lang))] : [])] });
  s.push({ id: "dat-lich", title: w.book(l.name), paragraphs: [booking, w.ask] });
  s.push({ id: "danh-gia-tom-tat", title: w.reviews(l.name), paragraphs: [reviews.count ? w.reviewed(reviews.count, reviews.average.toFixed(1).replace(".", dot)) : w.notReviewed(l.name)] });

  const faq: ArticleFaq[] = [
    { q: w.q.where(l.name), a: w.a.where(l.name, l.address) },
    ...(offers ? [{ q: w.q.what(l.name), a: `${offers.charAt(0).toUpperCase()}${offers.slice(1)}${lang === "th" ? "" : "."}` }] : []),
    { q: w.q.price(l.name), a: cheapest === null ? w.a.noPrice : w.a.from(money(cheapest), date) },
    { q: w.q.book(l.name), a: booking },
    ...(branches.length ? [{ q: w.q.branches(l.name), a: w.a.branches(branches.length + 1, [l, ...branches.map((b) => b.l)].slice(0, 12).map((x) => `${x.name} (${x.address.split(", ").slice(-2).join(", ")})`).join("; ")) }] : []),
  ];
  return { sections: s, faq };
}
