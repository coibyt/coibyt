// The written introduction on a directory salon's page, in the page's language. Every sentence is built
// from what is known about that salon (its own website and pages, open map data, visitors' reviews on
// VaraaAi): nothing is made up, and what the salon has not published (prices above all) is said to be
// unknown, never guessed. Text may carry two inline marks, **bold** and [label](/path), drawn by
// <SalonArticle>. Wording varies steadily per salon so that pages don't all read the same.
import { japaneseSalonArticle } from "./article-ja";
import { thaiSalonArticle } from "./article-th";
import {
  PLATFORM_NAME,
  countryOf,
  fmtDate,
  fmtMoney,
  ownWebsite,
  pagePath,
  placeName,
  referencePrice,
  serviceName,
  socialPages,
  type Lang,
  type Listing,
  type Market,
} from "./index";
import { enIn } from "./intro";

export type ArticleSection = { id: string; title: string; paragraphs: string[]; list?: string[] };
export type ArticleFaq = { q: string; a: string };
export type ArticleFacts = { reviews: { count: number; average: number } };

type Near = { name: string; km: number };
type Ctx = {
  name: string;
  area: string;
  city: string;
  /** "Kamppi, Helsinki" or just "Helsinki". */
  where: string;
  services: string[];
  links: string[];
  main: string;
  sameArea: number;
  sameCity: number;
  areaLink: string;
  cityLink: string;
  nearest: Near[];
  priceLines: { service: string; from: string; count: number }[];
  refPrices: { service: string; range: string }[];
  checked: string;
  platform: string | null;
  booking: boolean;
  phone: string | null;
  facebook: boolean;
  website: string | null;
  socials: string[];
  openData: boolean;
  approx: boolean;
  noPoint: boolean;
  address: string;
  reviews: { count: number; average: string };
};

/** A steady choice per salon. */
function pick<T>(id: string, salt: number, xs: T[]): T {
  let h = salt * 31;
  for (let i = 0; i < id.length; i++) h = (h * 33 + id.charCodeAt(i)) >>> 0;
  return xs[h % xs.length];
}

const AND: Record<Lang, string> = { vi: "và", en: "and", fi: "ja", de: "und", pl: "i", cs: "a", th: "และ" , ja: "と"};
function join(xs: string[], lang: Lang) {
  return xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${AND[lang]} ${xs[xs.length - 1]}`;
}
const km = (n: number, lang: Lang) => (n < 10 ? n.toFixed(1).replace(".", lang === "en" ? "." : ",") : String(Math.round(n)));
function distance(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const x = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}
const hasPoint = (l: Listing): l is Listing & { lat: number; lng: number } => typeof l.lat === "number" && typeof l.lng === "number";

function context(m: Market, l: Listing, lang: Lang, facts: ArticleFacts): Ctx {
  const area = placeName(m, l.area, lang);
  const city = placeName(m, m.city, lang);
  const first = l.services[0];
  const sameService = (x: Listing) => x.id !== l.id && x.services.includes(first);
  const nearest = hasPoint(l) && !l.approx
    ? m.listings
        .filter((x) => sameService(x) && hasPoint(x) && !x.approx)
        .map((x) => ({ name: x.name, km: distance(l, x as Listing & { lat: number; lng: number }) }))
        .filter((x) => x.km < 30)
        .sort((a, b) => a.km - b.km)
        .slice(0, 3)
    : [];
  const priceLines = l.services
    .map((sv) => {
      const own = l.prices.filter((p) => p.service === sv).map((p) => p.amount);
      return own.length ? { service: serviceName(m, sv, lang), from: fmtMoney(Math.min(...own), m.currency, lang), count: own.length } : null;
    })
    .filter((x): x is { service: string; from: string; count: number } => !!x);
  const refPrices = l.prices.length
    ? []
    : l.services
        .map((sv) => ({ service: serviceName(m, sv, lang), range: referencePrice(m, sv, lang) }))
        .filter((x): x is { service: string; range: string } => !!x.range);
  const services = l.services.map((sv) => serviceName(m, sv, lang));
  return {
    name: l.name,
    area,
    city,
    where: l.area === m.city ? city : `${area}, ${city}`,
    services,
    links: l.services.map((sv, i) => `[${lang === "de" ? services[i] : services[i].toLowerCase()}](${pagePath(m, sv, l.area)})`),
    main: (lang === "de" ? services[0] : services[0]?.toLowerCase()) ?? "",
    sameArea: m.listings.filter((x) => sameService(x) && x.area === l.area).length,
    sameCity: m.listings.filter(sameService).length,
    areaLink: pagePath(m, first, l.area),
    cityLink: pagePath(m, first, m.city),
    nearest,
    priceLines,
    refPrices,
    checked: fmtDate(l.checkedAt, lang),
    platform: l.bookingPlatform && PLATFORM_NAME[l.bookingPlatform] && l.bookingPlatform !== "own" ? PLATFORM_NAME[l.bookingPlatform] : null,
    booking: !!l.bookingUrl,
    phone: l.phone,
    facebook: !!l.facebook,
    website: ownWebsite(l)?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") ?? null,
    socials: socialPages(l).map((x) => (x.app === "tiktok" ? "TikTok" : "Instagram")),
    openData: !!l.openData,
    approx: !!l.approx,
    noPoint: !hasPoint(l),
    address: l.address,
    reviews: { count: facts.reviews.count, average: facts.reviews.average.toFixed(1).replace(".", lang === "en" ? "." : ",") },
  };
}

/* ------------------------------------------------------------------ */
/* One writer per language. Each returns the sections and the FAQ.     */
/* ------------------------------------------------------------------ */

type Writer = (c: Ctx, id: string) => { sections: ArticleSection[]; faq: ArticleFaq[] };

const vi: Writer = (c, id) => {
  const s: ArticleSection[] = [];
  const known = [c.phone && "số điện thoại", c.facebook && "trang Facebook", c.website && "website riêng", c.booking && "trang đặt lịch"].filter(Boolean) as string[];
  s.push({
    id: "gioi-thieu",
    title: `Giới thiệu ${c.name}`,
    paragraphs: [
      pick(id, 1, [
        `**${c.name}** là tiệm ${join(c.services.map((x) => x.toLowerCase()), "vi")} ở ${c.where}. Địa chỉ của tiệm: ${c.address}.`,
        `Nếu bạn đang tìm nơi ${c.main} ở ${c.where}, **${c.name}** là một địa chỉ có thông tin công khai. Tiệm ở ${c.address}.`,
        `**${c.name}** nằm ở ${c.address} (${c.where}), với các dịch vụ ${join(c.services.map((x) => x.toLowerCase()), "vi")}.`,
      ]),
      `Trang này gom lại những gì tiệm đã tự công bố${known.length ? `: ${join(known, "vi")}` : ""}${c.priceLines.length ? ", bảng giá" : ""}, vị trí trên bản đồ và nhận xét của khách. ${c.openData ? "Một phần thông tin lấy từ dữ liệu bản đồ mở Overture Maps." : `Thông tin được VaraaAi kiểm tra ngày ${c.checked}.`} VaraaAi không thu phí của khách: bạn đặt lịch thẳng với tiệm.`,
    ],
  });
  s.push({
    id: "dich-vu",
    title: `Dịch vụ của ${c.name}`,
    paragraphs: [
      `Theo trang của tiệm, ${c.name} làm ${join(c.links, "vi")}.`,
      c.sameArea > 0
        ? `Ở ${c.area} hiện có thêm ${c.sameArea} tiệm ${c.main} khác trong danh bạ VaraaAi, và ${c.sameCity} tiệm trên toàn ${c.city}. Xem [các tiệm ${c.main} ở ${c.area}](${c.areaLink}) để so sánh giá và vị trí.`
        : `Đây là một trong số ít tiệm ${c.main} ở ${c.area} trong danh bạ. Xem thêm [các tiệm ${c.main} ở ${c.city}](${c.cityLink}).`,
    ],
  });
  s.push({
    id: "gia",
    title: `Bảng giá ${c.name}`,
    paragraphs: c.priceLines.length
      ? [
          `Giá dưới đây lấy từ trang riêng của tiệm, VaraaAi đọc ngày ${c.checked}. Giá có thể đã thay đổi, nên hãy hỏi tiệm trước khi đến.`,
        ]
      : [
          `Tiệm **chưa công bố bảng giá** ở nơi VaraaAi đọc được, nên trang này không ghi giá thay tiệm.${c.refPrices.length ? " Để bạn dễ hình dung, đây là mức giá thường gặp ở các tiệm có công bố giá (không phải giá của tiệm này):" : ""}`,
        ],
    list: c.priceLines.length
      ? c.priceLines.map((p) => `**${p.service}:** từ ${p.from}${p.count > 1 ? ` (${p.count} mức giá)` : ""}`)
      : c.refPrices.map((p) => `**${p.service}:** ${p.range}`),
  });
  s.push({
    id: "dat-lich",
    title: `Cách đặt lịch ở ${c.name}`,
    paragraphs: [
      c.booking
        ? `Tiệm nhận đặt lịch online${c.platform ? ` qua ${c.platform}` : " trên trang riêng của tiệm"}. Bạn mở trang đặt lịch ngay trên trang này, chọn dịch vụ và giờ trống.`
        : c.phone
          ? `Tiệm chưa có đặt lịch online. Cách nhanh nhất là gọi số ${c.phone}${c.facebook ? " hoặc nhắn tin cho tiệm trên Facebook" : ""}.`
          : `Tiệm chưa có đặt lịch online. Hãy liên hệ tiệm qua các kênh bên dưới.`,
      `Khi đặt lịch, nên hỏi luôn: dịch vụ mất bao lâu, giá đã gồm những gì, và tiệm có thu phí khi hủy lịch muộn không.`,
    ],
  });
  const loc = [
    c.noPoint
      ? `Tiệm chưa có vị trí chính xác trên bản đồ. Hãy dùng địa chỉ ${c.address} để tìm đường.`
      : `Tiệm ở ${c.address}. Bản đồ bên dưới đánh dấu vị trí${c.approx ? " gần đúng trên đường này, nên hãy xem số nhà ở địa chỉ" : " của tiệm"}.`,
  ];
  if (c.nearest.length) loc.push(`Các tiệm ${c.main} gần nhất trong danh bạ: ${join(c.nearest.map((n) => `${n.name} (khoảng ${km(n.km, "vi")} km)`), "vi")}. Khoảng cách tính theo đường chim bay.`);
  s.push({ id: "vi-tri", title: `Địa chỉ và đường đến ${c.name}`, paragraphs: loc });
  const ch = [
    c.phone && `**Điện thoại:** ${c.phone}`,
    c.facebook && `**Facebook:** tiệm có trang riêng; bài đăng mới hiện trong mục “Xem trang của tiệm”.`,
    ...c.socials.map((x) => `**${x}:** tiệm có trang ${x} riêng.`),
    c.website && `**Website:** ${c.website}`,
  ].filter(Boolean) as string[];
  s.push({ id: "kenh", title: `Liên hệ ${c.name}`, paragraphs: [ch.length ? `Tiệm có ${ch.length} kênh liên hệ công khai:` : `Tiệm chưa công bố số điện thoại hay trang riêng.`], list: ch });
  s.push({
    id: "danh-gia-tom-tat",
    title: `Khách đánh giá ${c.name} thế nào`,
    paragraphs: [
      c.reviews.count
        ? `Hiện có ${c.reviews.count} đánh giá của khách trên VaraaAi, trung bình ${c.reviews.average} trên 5 sao. Các đánh giá hiện đầy đủ bên dưới.`
        : `Tiệm chưa có đánh giá nào trên VaraaAi. Nếu bạn đã đến ${c.name}, hãy để lại vài dòng bên dưới để người sau có thêm căn cứ.`,
    ],
  });
  const faq: ArticleFaq[] = [
    { q: `${c.name} ở đâu?`, a: `${c.name} ở ${c.address} (${c.where}).` },
    { q: `${c.name} có những dịch vụ gì?`, a: `Tiệm làm ${join(c.services.map((x) => x.toLowerCase()), "vi")}.` },
    {
      q: `Giá ở ${c.name} bao nhiêu?`,
      a: c.priceLines.length
        ? `Theo trang của tiệm (đọc ngày ${c.checked}): ${c.priceLines.map((p) => `${p.service.toLowerCase()} từ ${p.from}`).join("; ")}. Hãy hỏi tiệm giá mới nhất.`
        : `Tiệm chưa công bố bảng giá. Hãy hỏi tiệm để biết giá chính xác.`,
    },
    {
      q: `Đặt lịch ở ${c.name} thế nào?`,
      a: c.booking ? `Đặt online${c.platform ? ` qua ${c.platform}` : " trên trang của tiệm"}, có nút đặt lịch trên trang này.` : c.phone ? `Gọi ${c.phone}.` : `Liên hệ tiệm qua trang riêng của tiệm.`,
    },
  ];
  return { sections: s, faq };
};

const en: Writer = (c, id) => {
  const s: ArticleSection[] = [];
  const known = [c.phone && "phone number", c.facebook && "Facebook page", c.website && "website", c.booking && "booking page"].filter(Boolean) as string[];
  const lower = c.services.map((x) => x.toLowerCase());
  s.push({
    id: "gioi-thieu",
    title: `About ${c.name}`,
    paragraphs: [
      pick(id, 1, [
        `**${c.name}** offers ${join(lower, "en")} ${enIn(c.where)}. You'll find it at ${c.address}.`,
        `Looking for ${c.main} ${enIn(c.where)}? **${c.name}** at ${c.address} is one of the places with public information.`,
        `**${c.name}** is at ${c.address} (${c.where}) and offers ${join(lower, "en")}.`,
      ]),
      `This page brings together what the salon has published itself${known.length ? `: its ${join(known, "en")}` : ""}${c.priceLines.length ? ", its prices" : ""}, its place on the map and visitors' reviews. ${c.openData ? "Some details come from Overture Maps open data." : `VaraaAi checked the details on ${c.checked}.`} VaraaAi charges customers nothing: you book directly with the salon.`,
    ],
  });
  s.push({
    id: "dich-vu",
    title: `Services at ${c.name}`,
    paragraphs: [
      `According to its own pages, ${c.name} offers ${join(c.links, "en")}.`,
      c.sameArea > 0
        ? `VaraaAi's directory lists ${c.sameArea} other ${c.main} places ${enIn(c.area)} and ${c.sameCity} across ${c.city}. Compare prices and locations on [${c.main} ${enIn(c.area)}](${c.areaLink}).`
        : `It's one of few ${c.main} places ${enIn(c.area)} in the directory. See more [${c.main} ${enIn(c.city)}](${c.cityLink}).`,
    ],
  });
  s.push({
    id: "gia",
    title: `Prices at ${c.name}`,
    paragraphs: c.priceLines.length
      ? [`These prices come from the salon's own pages, read by VaraaAi on ${c.checked}. They may have changed, so check with the salon before you go.`]
      : [`The salon **hasn't published its prices** where VaraaAi could read them, so this page doesn't guess them.${c.refPrices.length ? " As a guide, this is what salons that publish prices usually charge (not this salon's own prices):" : ""}`],
    list: c.priceLines.length
      ? c.priceLines.map((p) => `**${p.service}:** from ${p.from}${p.count > 1 ? ` (${p.count} prices)` : ""}`)
      : c.refPrices.map((p) => `**${p.service}:** ${p.range}`),
  });
  s.push({
    id: "dat-lich",
    title: `How to book at ${c.name}`,
    paragraphs: [
      c.booking
        ? `The salon takes online bookings${c.platform ? ` through ${c.platform}` : " on its own booking page"}. Open it right on this page, pick a service and a free time.`
        : c.phone
          ? `The salon has no online booking. The quickest way is to call ${c.phone}${c.facebook ? " or message it on Facebook" : ""}.`
          : `The salon has no online booking. Contact it through the channels below.`,
      `When you book, it's worth asking how long the treatment takes, what the price includes and whether late cancellations cost anything.`,
    ],
  });
  const loc = [
    c.noPoint
      ? `The salon isn't on the map yet. Use the address, ${c.address}, to find it.`
      : `The salon is at ${c.address}. The map below shows ${c.approx ? "the street; check the address for the number" : "where it is"}.`,
  ];
  if (c.nearest.length) loc.push(`The nearest other ${c.main} places in the directory: ${join(c.nearest.map((n) => `${n.name} (about ${km(n.km, "en")} km)`), "en")}, in a straight line.`);
  s.push({ id: "vi-tri", title: `Address and directions`, paragraphs: loc });
  const ch = [
    c.phone && `**Phone:** ${c.phone}`,
    c.facebook && `**Facebook:** the salon has its own page; its latest posts show under “See the salon's pages”.`,
    ...c.socials.map((x) => `**${x}:** the salon has its own ${x} account.`),
    c.website && `**Website:** ${c.website}`,
  ].filter(Boolean) as string[];
  s.push({ id: "kenh", title: `Contact ${c.name}`, paragraphs: [ch.length ? `The salon has ${ch.length} public contact channel${ch.length > 1 ? "s" : ""}:` : `The salon hasn't published a phone number or pages of its own.`], list: ch });
  s.push({
    id: "danh-gia-tom-tat",
    title: `What visitors say about ${c.name}`,
    paragraphs: [
      c.reviews.count
        ? `${c.reviews.count} visitor review${c.reviews.count > 1 ? "s" : ""} on VaraaAi, ${c.reviews.average} stars out of 5 on average. All reviews are shown below.`
        : `No reviews on VaraaAi yet. If you've been to ${c.name}, leave a few lines below to help the next visitor.`,
    ],
  });
  const faq: ArticleFaq[] = [
    { q: `Where is ${c.name}?`, a: `${c.name} is at ${c.address} (${c.where}).` },
    { q: `What does ${c.name} offer?`, a: `${join(c.services, "en")}.` },
    {
      q: `How much does ${c.name} charge?`,
      a: c.priceLines.length
        ? `According to its own pages (read on ${c.checked}): ${c.priceLines.map((p) => `${p.service.toLowerCase()} from ${p.from}`).join("; ")}. Ask the salon for current prices.`
        : `The salon hasn't published its prices. Ask the salon for the exact price.`,
    },
    {
      q: `How do I book at ${c.name}?`,
      a: c.booking ? `Online${c.platform ? ` through ${c.platform}` : " on the salon's own page"}; the booking button is on this page.` : c.phone ? `Call ${c.phone}.` : `Contact the salon through its own pages.`,
    },
  ];
  return { sections: s, faq };
};

const fi: Writer = (c, id) => {
  const s: ArticleSection[] = [];
  const known = [c.phone && "puhelinnumero", c.facebook && "Facebook-sivu", c.website && "verkkosivut", c.booking && "varaussivu"].filter(Boolean) as string[];
  const lower = c.services.map((x) => x.toLowerCase());
  s.push({
    id: "gioi-thieu",
    title: `Tietoa: ${c.name}`,
    paragraphs: [
      pick(id, 1, [
        `**${c.name}** tarjoaa palveluja ${join(lower, "fi")} alueella ${c.where}. Osoite on ${c.address}.`,
        `Etsitkö palvelua ${c.main} alueelta ${c.where}? **${c.name}** (${c.address}) on yksi paikoista, joista on julkista tietoa.`,
        `**${c.name}** sijaitsee osoitteessa ${c.address} (${c.where}). Palvelut: ${join(lower, "fi")}.`,
      ]),
      `Tälle sivulle on koottu se, mitä salonki on itse julkaissut${known.length ? `: ${join(known, "fi")}` : ""}${c.priceLines.length ? ", hinnasto" : ""}, sijainti kartalla ja asiakkaiden arviot. ${c.openData ? "Osa tiedoista on avoimesta Overture Maps -aineistosta." : `VaraaAi tarkisti tiedot ${c.checked}.`} VaraaAi ei peri asiakkaalta maksua: varaat ajan suoraan salongista.`,
    ],
  });
  s.push({
    id: "dich-vu",
    title: `Palvelut`,
    paragraphs: [
      `Omien sivujensa mukaan ${c.name} tarjoaa palveluja: ${join(c.links, "fi")}.`,
      c.sameArea > 0
        ? `VaraaAin hakemistossa on alueella ${c.area} ${c.sameArea} muuta paikkaa samalle palvelulle ja koko kaupungissa ${c.sameCity}. Vertaa hintoja ja sijainteja: [${c.main}, ${c.area}](${c.areaLink}).`
        : `Hakemistossa on alueella ${c.area} vain vähän muita paikkoja samalle palvelulle. Katso lisää: [${c.main}, ${c.city}](${c.cityLink}).`,
    ],
  });
  s.push({
    id: "gia",
    title: `Hinnat`,
    paragraphs: c.priceLines.length
      ? [`Hinnat ovat salongin omilta sivuilta, ja VaraaAi luki ne ${c.checked}. Hinnat ovat voineet muuttua, joten tarkista ne salongilta.`]
      : [`Salonki **ei ole julkaissut hintojaan** paikassa, josta VaraaAi voi ne lukea, joten tällä sivulla niitä ei arvata.${c.refPrices.length ? " Suuntaa antavasti: näin paljon hintansa julkaisevat salongit tavallisesti veloittavat (ei tämän salongin hintoja):" : ""}`],
    list: c.priceLines.length
      ? c.priceLines.map((p) => `**${p.service}:** alk. ${p.from}${p.count > 1 ? ` (${p.count} hintaa)` : ""}`)
      : c.refPrices.map((p) => `**${p.service}:** ${p.range}`),
  });
  s.push({
    id: "dat-lich",
    title: `Ajanvaraus`,
    paragraphs: [
      c.booking
        ? `Salonki ottaa varauksia verkossa${c.platform ? ` (${c.platform})` : " omalla varaussivullaan"}. Voit avata varaussivun suoraan tällä sivulla ja valita palvelun ja vapaan ajan.`
        : c.phone
          ? `Salongilla ei ole verkkovarausta. Nopeimmin varaat soittamalla numeroon ${c.phone}${c.facebook ? " tai lähettämällä viestin Facebookissa" : ""}.`
          : `Salongilla ei ole verkkovarausta. Ota yhteyttä alla olevien kanavien kautta.`,
      `Varatessa kannattaa kysyä, kauanko käsittely kestää, mitä hintaan sisältyy ja maksaako myöhäinen peruutus.`,
    ],
  });
  const loc = [
    c.noPoint
      ? `Salonki ei ole vielä kartalla. Käytä osoitetta ${c.address}.`
      : `Salonki on osoitteessa ${c.address}. Kartta näyttää ${c.approx ? "kadun; tarkista numero osoitteesta" : "sijainnin"}.`,
  ];
  if (c.nearest.length) loc.push(`Lähimmät muut paikat hakemistossa: ${join(c.nearest.map((n) => `${n.name} (noin ${km(n.km, "fi")} km)`), "fi")}, linnuntietä.`);
  s.push({ id: "vi-tri", title: `Osoite ja sijainti`, paragraphs: loc });
  const ch = [
    c.phone && `**Puhelin:** ${c.phone}`,
    c.facebook && `**Facebook:** salongilla on oma sivu; uusimmat julkaisut näkyvät kohdassa ”Salongin omat sivut”.`,
    ...c.socials.map((x) => `**${x}:** salongilla on oma ${x}-tili.`),
    c.website && `**Verkkosivut:** ${c.website}`,
  ].filter(Boolean) as string[];
  s.push({ id: "kenh", title: `Yhteystiedot`, paragraphs: [ch.length ? `Salongilla on ${ch.length} julkista yhteyskanavaa:` : `Salonki ei ole julkaissut puhelinnumeroa tai omia sivuja.`], list: ch });
  s.push({
    id: "danh-gia-tom-tat",
    title: `Asiakkaiden arviot`,
    paragraphs: [
      c.reviews.count
        ? `VaraaAissa on ${c.reviews.count} asiakasarviota, keskimäärin ${c.reviews.average} tähteä viidestä. Kaikki arviot näkyvät alempana.`
        : `Salongista ei ole vielä arvioita VaraaAissa. Jos olet käynyt salongissa ${c.name}, kirjoita alle muutama rivi seuraavien avuksi.`,
    ],
  });
  const faq: ArticleFaq[] = [
    { q: `Missä ${c.name} sijaitsee?`, a: `${c.address} (${c.where}).` },
    { q: `Mitä palveluja ${c.name} tarjoaa?`, a: `${join(c.services, "fi")}.` },
    {
      q: `Paljonko palvelut maksavat?`,
      a: c.priceLines.length
        ? `Salongin omien sivujen mukaan (luettu ${c.checked}): ${c.priceLines.map((p) => `${p.service.toLowerCase()} alk. ${p.from}`).join("; ")}. Tarkista ajantasaiset hinnat salongilta.`
        : `Salonki ei ole julkaissut hintojaan. Kysy tarkka hinta salongilta.`,
    },
    {
      q: `Miten varaan ajan?`,
      a: c.booking ? `Verkossa${c.platform ? ` (${c.platform})` : " salongin omalla sivulla"}; varauspainike on tällä sivulla.` : c.phone ? `Soita numeroon ${c.phone}.` : `Ota yhteyttä salongin omien sivujen kautta.`,
    },
  ];
  return { sections: s, faq };
};

const de: Writer = (c, id) => {
  const s: ArticleSection[] = [];
  const known = [c.phone && "Telefonnummer", c.facebook && "Facebook-Seite", c.website && "Website", c.booking && "Buchungsseite"].filter(Boolean) as string[];
  s.push({
    id: "gioi-thieu",
    title: `Über ${c.name}`,
    paragraphs: [
      pick(id, 1, [
        `**${c.name}** in ${c.where} bietet ${join(c.services, "de")}. Die Adresse lautet ${c.address}.`,
        `Sie suchen ${c.services[0]} in ${c.where}? **${c.name}** (${c.address}) ist eine der Adressen mit öffentlichen Angaben.`,
        `Die Adresse von **${c.name}** (${c.where}) ist ${c.address}. Angebot: ${join(c.services, "de")}.`,
      ]),
      `Diese Seite fasst zusammen, was der Salon selbst veröffentlicht hat${known.length ? `: ${join(known, "de")}` : ""}${c.priceLines.length ? ", Preise" : ""}, dazu die Lage auf der Karte und Bewertungen von Besuchern. ${c.openData ? "Ein Teil der Angaben stammt aus den offenen Daten von Overture Maps." : `VaraaAi hat die Angaben am ${c.checked} geprüft.`} VaraaAi verlangt von Kunden nichts: Sie buchen direkt beim Salon.`,
    ],
  });
  s.push({
    id: "dich-vu",
    title: `Leistungen`,
    paragraphs: [
      `Laut seinen eigenen Seiten bietet ${c.name}: ${join(c.links, "de")}.`,
      c.sameArea > 0
        ? `Im Verzeichnis von VaraaAi stehen in ${c.area} ${c.sameArea} weitere Salons für ${c.services[0]} und in ganz ${c.city} ${c.sameCity}. Preise und Lage vergleichen: [${c.services[0]} in ${c.area}](${c.areaLink}).`
        : `In ${c.area} stehen nur wenige weitere Salons im Verzeichnis. Mehr unter [${c.services[0]} in ${c.city}](${c.cityLink}).`,
    ],
  });
  s.push({
    id: "gia",
    title: `Preise`,
    paragraphs: c.priceLines.length
      ? [`Die Preise stammen von den eigenen Seiten des Salons, gelesen von VaraaAi am ${c.checked}. Sie können sich geändert haben; fragen Sie vor dem Besuch nach.`]
      : [`Der Salon **hat keine Preise veröffentlicht**, die VaraaAi lesen konnte, deshalb schätzt diese Seite keine.${c.refPrices.length ? " Zur Orientierung: So viel verlangen Salons, die ihre Preise veröffentlichen, üblicherweise (nicht die Preise dieses Salons):" : ""}`],
    list: c.priceLines.length
      ? c.priceLines.map((p) => `**${p.service}:** ab ${p.from}${p.count > 1 ? ` (${p.count} Preise)` : ""}`)
      : c.refPrices.map((p) => `**${p.service}:** ${p.range}`),
  });
  s.push({
    id: "dat-lich",
    title: `Termin buchen`,
    paragraphs: [
      c.booking
        ? `Der Salon nimmt Online-Buchungen ${c.platform ? `über ${c.platform}` : "auf seiner eigenen Buchungsseite"} an. Sie können sie direkt auf dieser Seite öffnen und Leistung und freie Zeit wählen.`
        : c.phone
          ? `Der Salon hat keine Online-Buchung. Am schnellsten geht es telefonisch unter ${c.phone}${c.facebook ? " oder per Nachricht auf Facebook" : ""}.`
          : `Der Salon hat keine Online-Buchung. Nehmen Sie über die Kanäle unten Kontakt auf.`,
      `Bei der Buchung lohnt die Frage, wie lange die Behandlung dauert, was im Preis enthalten ist und ob eine späte Absage etwas kostet.`,
    ],
  });
  const loc = [
    c.noPoint
      ? `Der Salon ist noch nicht auf der Karte. Nutzen Sie die Adresse: ${c.address}.`
      : `Adresse des Salons: ${c.address}. Die Karte zeigt ${c.approx ? "die Straße; die Hausnummer steht in der Adresse" : "die Lage"}.`,
  ];
  if (c.nearest.length) loc.push(`Die nächsten weiteren Salons im Verzeichnis: ${join(c.nearest.map((n) => `${n.name} (etwa ${km(n.km, "de")} km)`), "de")}, Luftlinie.`);
  s.push({ id: "vi-tri", title: `Adresse und Anfahrt`, paragraphs: loc });
  const ch = [
    c.phone && `**Telefon:** ${c.phone}`,
    c.facebook && `**Facebook:** Der Salon hat eine eigene Seite; neue Beiträge erscheinen unter „Seiten des Salons“.`,
    ...c.socials.map((x) => `**${x}:** Der Salon hat ein eigenes ${x}-Konto.`),
    c.website && `**Website:** ${c.website}`,
  ].filter(Boolean) as string[];
  s.push({ id: "kenh", title: `Kontakt`, paragraphs: [ch.length ? `Der Salon hat ${ch.length} öffentliche Kontaktwege:` : `Der Salon hat weder Telefonnummer noch eigene Seiten veröffentlicht.`], list: ch });
  s.push({
    id: "danh-gia-tom-tat",
    title: `Bewertungen`,
    paragraphs: [
      c.reviews.count
        ? `Auf VaraaAi gibt es ${c.reviews.count} Bewertung${c.reviews.count > 1 ? "en" : ""}, im Schnitt ${c.reviews.average} von 5 Sternen. Alle stehen weiter unten.`
        : `Noch keine Bewertungen auf VaraaAi. Wenn Sie bei ${c.name} waren, schreiben Sie unten ein paar Zeilen für die nächsten Besucher.`,
    ],
  });
  const faq: ArticleFaq[] = [
    { q: `Wo ist ${c.name}?`, a: `${c.address} (${c.where}).` },
    { q: `Was bietet ${c.name} an?`, a: `${join(c.services, "de")}.` },
    {
      q: `Was kostet es bei ${c.name}?`,
      a: c.priceLines.length
        ? `Laut den eigenen Seiten (gelesen am ${c.checked}): ${c.priceLines.map((p) => `${p.service} ab ${p.from}`).join("; ")}. Aktuelle Preise erfahren Sie beim Salon.`
        : `Der Salon hat keine Preise veröffentlicht. Den genauen Preis erfahren Sie beim Salon.`,
    },
    {
      q: `Wie buche ich bei ${c.name}?`,
      a: c.booking ? `Online${c.platform ? ` über ${c.platform}` : " auf der Seite des Salons"}; der Buchungsknopf ist auf dieser Seite.` : c.phone ? `Telefonisch unter ${c.phone}.` : `Über die eigenen Seiten des Salons.`,
    },
  ];
  return { sections: s, faq };
};

const pl: Writer = (c, id) => {
  const s: ArticleSection[] = [];
  const known = [c.phone && "numer telefonu", c.facebook && "stronę na Facebooku", c.website && "stronę internetową", c.booking && "stronę rezerwacji"].filter(Boolean) as string[];
  const lower = c.services.map((x) => x.toLowerCase());
  s.push({
    id: "gioi-thieu",
    title: `O salonie ${c.name}`,
    paragraphs: [
      pick(id, 1, [
        `**${c.name}** (${c.where}) oferuje: ${join(lower, "pl")}. Adres: ${c.address}.`,
        `Szukasz usługi „${c.main}” w lokalizacji ${c.where}? **${c.name}** (${c.address}) to jedno z miejsc z publicznymi informacjami.`,
        `**${c.name}** mieści się pod adresem ${c.address} (${c.where}). Usługi: ${join(lower, "pl")}.`,
      ]),
      `Na tej stronie zebraliśmy to, co salon sam opublikował${known.length ? `: ${join(known, "pl")}` : ""}${c.priceLines.length ? ", cennik" : ""}, a także położenie na mapie i opinie klientów. ${c.openData ? "Część danych pochodzi z otwartego zbioru Overture Maps." : `VaraaAi sprawdziło dane ${c.checked}.`} VaraaAi nie pobiera opłat od klientów: rezerwujesz bezpośrednio w salonie.`,
    ],
  });
  s.push({
    id: "dich-vu",
    title: `Usługi`,
    paragraphs: [
      `Według własnych stron ${c.name} oferuje: ${join(c.links, "pl")}.`,
      c.sameArea > 0
        ? `W katalogu VaraaAi jest jeszcze ${c.sameArea} innych salonów tego typu w lokalizacji ${c.area} i ${c.sameCity} w całym mieście ${c.city}. Porównaj ceny i położenie: [${c.main}, ${c.area}](${c.areaLink}).`
        : `W tej okolicy katalog ma niewiele innych salonów tego typu. Zobacz więcej: [${c.main}, ${c.city}](${c.cityLink}).`,
    ],
  });
  s.push({
    id: "gia",
    title: `Cennik`,
    paragraphs: c.priceLines.length
      ? [`Ceny pochodzą z własnych stron salonu, odczytane przez VaraaAi ${c.checked}. Mogły się zmienić, więc zapytaj salon przed wizytą.`]
      : [`Salon **nie opublikował cen** w miejscu, które VaraaAi może odczytać, więc ta strona ich nie zgaduje.${c.refPrices.length ? " Orientacyjnie: tyle zwykle biorą salony publikujące ceny (to nie są ceny tego salonu):" : ""}`],
    list: c.priceLines.length
      ? c.priceLines.map((p) => `**${p.service}:** od ${p.from}${p.count > 1 ? ` (${p.count} pozycji)` : ""}`)
      : c.refPrices.map((p) => `**${p.service}:** ${p.range}`),
  });
  s.push({
    id: "dat-lich",
    title: `Jak się umówić`,
    paragraphs: [
      c.booking
        ? `Salon przyjmuje rezerwacje online${c.platform ? ` (przez ${c.platform})` : " na własnej stronie"}. Możesz otworzyć ją od razu na tej stronie i wybrać usługę oraz wolny termin.`
        : c.phone
          ? `Salon nie ma rezerwacji online. Najszybciej umówisz się telefonicznie: ${c.phone}${c.facebook ? ", albo napisz na Facebooku" : ""}.`
          : `Salon nie ma rezerwacji online. Skontaktuj się przez kanały poniżej.`,
      `Przy rezerwacji warto zapytać, ile trwa zabieg, co obejmuje cena i czy późne odwołanie wizyty jest płatne.`,
    ],
  });
  const loc = [
    c.noPoint
      ? `Salonu nie ma jeszcze na mapie. Skorzystaj z adresu: ${c.address}.`
      : `Salon mieści się pod adresem ${c.address}. Mapa pokazuje ${c.approx ? "ulicę; numer znajdziesz w adresie" : "jego położenie"}.`,
  ];
  if (c.nearest.length) loc.push(`Najbliższe inne salony w katalogu: ${join(c.nearest.map((n) => `${n.name} (ok. ${km(n.km, "pl")} km)`), "pl")}, w linii prostej.`);
  s.push({ id: "vi-tri", title: `Adres i dojazd`, paragraphs: loc });
  const ch = [
    c.phone && `**Telefon:** ${c.phone}`,
    c.facebook && `**Facebook:** salon ma własną stronę; nowe posty widać w sekcji „Strony salonu”.`,
    ...c.socials.map((x) => `**${x}:** salon ma własne konto ${x}.`),
    c.website && `**Strona www:** ${c.website}`,
  ].filter(Boolean) as string[];
  s.push({ id: "kenh", title: `Kontakt`, paragraphs: [ch.length ? `Publiczne kanały kontaktu salonu (${ch.length}):` : `Salon nie opublikował numeru telefonu ani własnych stron.`], list: ch });
  s.push({
    id: "danh-gia-tom-tat",
    title: `Opinie klientów`,
    paragraphs: [
      c.reviews.count
        ? `Opinie na VaraaAi: ${c.reviews.count}, średnio ${c.reviews.average} na 5 gwiazdek. Wszystkie są niżej.`
        : `Na VaraaAi nie ma jeszcze opinii. Jeśli byłeś w salonie ${c.name}, napisz poniżej kilka słów dla kolejnych klientów.`,
    ],
  });
  const faq: ArticleFaq[] = [
    { q: `Gdzie jest ${c.name}?`, a: `${c.address} (${c.where}).` },
    { q: `Jakie usługi oferuje ${c.name}?`, a: `${join(c.services, "pl")}.` },
    {
      q: `Ile kosztują usługi w ${c.name}?`,
      a: c.priceLines.length
        ? `Według własnych stron salonu (odczyt ${c.checked}): ${c.priceLines.map((p) => `${p.service.toLowerCase()} od ${p.from}`).join("; ")}. Aktualne ceny podaje salon.`
        : `Salon nie opublikował cen. Dokładną cenę poznasz w salonie.`,
    },
    {
      q: `Jak umówić wizytę w ${c.name}?`,
      a: c.booking ? `Online${c.platform ? ` przez ${c.platform}` : " na stronie salonu"}; przycisk rezerwacji jest na tej stronie.` : c.phone ? `Telefonicznie: ${c.phone}.` : `Przez własne strony salonu.`,
    },
  ];
  return { sections: s, faq };
};

const cs: Writer = (c, id) => {
  const s: ArticleSection[] = [];
  const known = [c.phone && "telefonní číslo", c.facebook && "stránku na Facebooku", c.website && "web", c.booking && "rezervační stránku"].filter(Boolean) as string[];
  const lower = c.services.map((x) => x.toLowerCase());
  s.push({
    id: "gioi-thieu",
    title: `O salonu ${c.name}`,
    paragraphs: [
      pick(id, 1, [
        `**${c.name}** (${c.where}) nabízí: ${join(lower, "cs")}. Adresa: ${c.address}.`,
        `Hledáte službu „${c.main}“ v lokalitě ${c.where}? **${c.name}** (${c.address}) je jedno z míst s veřejnými informacemi.`,
        `**${c.name}** najdete na adrese ${c.address} (${c.where}). Služby: ${join(lower, "cs")}.`,
      ]),
      `Na této stránce je shrnuto, co salon sám zveřejnil${known.length ? `: ${join(known, "cs")}` : ""}${c.priceLines.length ? ", ceník" : ""}, poloha na mapě a hodnocení zákazníků. ${c.openData ? "Část údajů pochází z otevřených dat Overture Maps." : `VaraaAi údaje ověřilo ${c.checked}.`} VaraaAi zákazníkům nic neúčtuje: objednáváte se přímo u salonu.`,
    ],
  });
  s.push({
    id: "dich-vu",
    title: `Služby`,
    paragraphs: [
      `Podle svých stránek ${c.name} nabízí: ${join(c.links, "cs")}.`,
      c.sameArea > 0
        ? `V katalogu VaraaAi je v lokalitě ${c.area} dalších ${c.sameArea} salonů tohoto typu a v celém městě ${c.city} ${c.sameCity}. Porovnejte ceny a polohu: [${c.main}, ${c.area}](${c.areaLink}).`
        : `V této lokalitě má katalog jen málo dalších salonů tohoto typu. Více: [${c.main}, ${c.city}](${c.cityLink}).`,
    ],
  });
  s.push({
    id: "gia",
    title: `Ceník`,
    paragraphs: c.priceLines.length
      ? [`Ceny pocházejí z vlastních stránek salonu, VaraaAi je přečetlo ${c.checked}. Mohly se změnit, proto se před návštěvou zeptejte.`]
      : [`Salon **nezveřejnil ceny** tam, kde je VaraaAi může přečíst, a tato stránka je proto neodhaduje.${c.refPrices.length ? " Pro představu: tolik si obvykle účtují salony, které ceny zveřejňují (nejsou to ceny tohoto salonu):" : ""}`],
    list: c.priceLines.length
      ? c.priceLines.map((p) => `**${p.service}:** od ${p.from}${p.count > 1 ? ` (${p.count} položek)` : ""}`)
      : c.refPrices.map((p) => `**${p.service}:** ${p.range}`),
  });
  s.push({
    id: "dat-lich",
    title: `Jak se objednat`,
    paragraphs: [
      c.booking
        ? `Salon přijímá rezervace online${c.platform ? ` (přes ${c.platform})` : " na vlastní stránce"}. Můžete ji otevřít přímo zde a vybrat službu a volný termín.`
        : c.phone
          ? `Salon nemá online rezervaci. Nejrychleji se objednáte na čísle ${c.phone}${c.facebook ? " nebo zprávou na Facebooku" : ""}.`
          : `Salon nemá online rezervaci. Kontaktujte ho přes kanály níže.`,
      `Při objednání se vyplatí zeptat, jak dlouho ošetření trvá, co zahrnuje cena a zda se platí pozdní zrušení.`,
    ],
  });
  const loc = [
    c.noPoint
      ? `Salon zatím není na mapě. Použijte adresu: ${c.address}.`
      : `Salon najdete na adrese ${c.address}. Mapa ukazuje ${c.approx ? "ulici; číslo domu je v adrese" : "jeho polohu"}.`,
  ];
  if (c.nearest.length) loc.push(`Nejbližší další salony v katalogu: ${join(c.nearest.map((n) => `${n.name} (asi ${km(n.km, "cs")} km)`), "cs")}, vzdušnou čarou.`);
  s.push({ id: "vi-tri", title: `Adresa a cesta`, paragraphs: loc });
  const ch = [
    c.phone && `**Telefon:** ${c.phone}`,
    c.facebook && `**Facebook:** salon má vlastní stránku; nové příspěvky jsou v části „Stránky salonu“.`,
    ...c.socials.map((x) => `**${x}:** salon má vlastní účet ${x}.`),
    c.website && `**Web:** ${c.website}`,
  ].filter(Boolean) as string[];
  s.push({ id: "kenh", title: `Kontakt`, paragraphs: [ch.length ? `Veřejné kontakty salonu (${ch.length}):` : `Salon nezveřejnil telefon ani vlastní stránky.`], list: ch });
  s.push({
    id: "danh-gia-tom-tat",
    title: `Hodnocení zákazníků`,
    paragraphs: [
      c.reviews.count
        ? `Hodnocení na VaraaAi: ${c.reviews.count}, v průměru ${c.reviews.average} z 5 hvězdiček. Všechna najdete níže.`
        : `Na VaraaAi zatím nejsou žádná hodnocení. Pokud jste salon ${c.name} navštívili, napište níže pár řádků pro další zákazníky.`,
    ],
  });
  const faq: ArticleFaq[] = [
    { q: `Kde je ${c.name}?`, a: `${c.address} (${c.where}).` },
    { q: `Jaké služby ${c.name} nabízí?`, a: `${join(c.services, "cs")}.` },
    {
      q: `Kolik stojí služby v salonu ${c.name}?`,
      a: c.priceLines.length
        ? `Podle vlastních stránek salonu (přečteno ${c.checked}): ${c.priceLines.map((p) => `${p.service.toLowerCase()} od ${p.from}`).join("; ")}. Aktuální ceny vám řekne salon.`
        : `Salon nezveřejnil ceny. Přesnou cenu vám řekne salon.`,
    },
    {
      q: `Jak se objednat do salonu ${c.name}?`,
      a: c.booking ? `Online${c.platform ? ` přes ${c.platform}` : " na stránce salonu"}; tlačítko rezervace je na této stránce.` : c.phone ? `Telefonicky: ${c.phone}.` : `Přes vlastní stránky salonu.`,
    },
  ];
  return { sections: s, faq };
};

/** Thai texts are for Thailand (article-th.ts); a salon elsewhere read in Thai gets this short version. */
const th: Writer = (c) => ({
  sections: [
    {
      id: "gioi-thieu",
      title: `เกี่ยวกับ ${c.name}`,
      paragraphs: [`**${c.name}** อยู่ที่ ${c.address} (${c.where}) บริการ: ${join(c.services, "th")}`, `ดูร้านอื่นได้ที่ [${c.services[0]} ${c.city}](${c.cityLink})`],
    },
    ...(c.priceLines.length
      ? [{ id: "gia", title: `ราคาของ ${c.name}`, paragraphs: [`ราคาจากหน้าของร้านเอง อ่านเมื่อ ${c.checked} กรุณาสอบถามราคาล่าสุดจากร้าน`], list: c.priceLines.map((p) => `**${p.service}:** เริ่มต้น ${p.from}`) }]
      : []),
  ],
  faq: [
    { q: `${c.name} อยู่ที่ไหน`, a: `${c.name} อยู่ที่ ${c.address}` },
    { q: `จองคิวที่ ${c.name} อย่างไร`, a: c.booking ? "จองออนไลน์ได้จากหน้านี้" : c.phone ? `โทร ${c.phone}` : "ติดต่อผ่านหน้าของร้านเอง" },
  ],
});

/** Japanese texts are for Japan (article-ja.ts); a salon elsewhere read in Japanese gets this short version. */
const ja: Writer = (c) => ({
  sections: [
    {
      id: "gioi-thieu",
      title: `${c.name}について`,
      paragraphs: [`**${c.name}**の住所は${c.address}(${c.where})です。メニュー:${c.services.join("、")}。`, `ほかのサロンは[${c.city}の${c.services[0]}](${c.cityLink})をご覧ください。`],
    },
    ...(c.priceLines.length
      ? [{ id: "gia", title: `${c.name}の料金`, paragraphs: [`サロンのページに掲載されている料金です(${c.checked}確認)。最新の料金はサロンへご確認ください。`], list: c.priceLines.map((p) => `**${p.service}:** ${p.from}から`) }]
      : []),
  ],
  faq: [
    { q: `${c.name}はどこにありますか?`, a: `${c.name}の住所は${c.address}です。` },
    { q: `${c.name}の予約方法は?`, a: c.booking ? "このページからオンラインで予約できます。" : c.phone ? `お電話(${c.phone})でお問い合わせください。` : "サロンのページからお問い合わせください。" },
  ],
});

const WRITERS: Record<Lang, Writer> = { vi, en, fi, de, pl, cs, th, ja };

export function salonArticle(m: Market, l: Listing, lang: Lang, facts: ArticleFacts) {
  if (countryOf(m) === "TH") return thaiSalonArticle(m, l, lang === "vi" || lang === "fi" || lang === "th" ? lang : "en", facts.reviews);
  if (countryOf(m) === "JP") return japaneseSalonArticle(m, l, lang === "vi" || lang === "fi" || lang === "ja" ? lang : "en", facts.reviews);
  return WRITERS[lang](context(m, l, lang, facts), l.id);
}

/** Headings over the article, per language. */
export const ARTICLE_STRINGS: Record<Lang, { faq: string }> = {
  vi: { faq: "Câu hỏi thường gặp" },
  en: { faq: "Frequently asked questions" },
  fi: { faq: "Usein kysyttyä" },
  de: { faq: "Häufige Fragen" },
  pl: { faq: "Najczęstsze pytania" },
  cs: { faq: "Časté otázky" },
  th: { faq: "คำถามที่พบบ่อย" },
  ja: { faq: "よくある質問" },
};

