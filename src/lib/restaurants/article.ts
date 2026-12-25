// The written introduction of a restaurant, put together only from what is known about it. What is
// unknown is left out, so the length differs. Drawn by components/listings/salon-article.tsx.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { groupHours } from "./hours";
import { articleCs } from "./article-cs";
import { articleDe } from "./article-de";
import { articleFr } from "./article-fr";
import { articlePl } from "./article-pl";
import { kitchenOf } from "./kitchens";
import { COUNTRIES, TAGS, cityName, cuisine, inCity, join } from "./names";
import { regionOf } from "./regions";
import { DAYS, DAYS_SHORT } from "./strings";
import { distance, hasBuffet, money, placePath, regionBase, type FoodLang, type Place } from "./types";

import { vnWords } from "./vietnam-texts";

/** The same place always gets the same wording. */
export function pick<T>(id: string, salt: string, variants: T[]): T {
  let h = 7;
  for (const c of id + salt) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return variants[h % variants.length];
}
const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const D = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
/** "Mo-Fr 11:00-14:00" in words: "ma–pe 11:00–14:00". */
export const osmHours = (h: string, lang: FoodLang) => h.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su)\b/g, (d) => DAYS_SHORT[lang][D.indexOf(d)]).replace(/-/g, "–");
export const showHours = (h: string) => h.replace(/-/g, "–").replace(/,/g, ", ");

export function hoursText(p: Pick<Place, "hours">, lang: FoodLang) {
  if (!p.hours) return null;
  const closed = { vi: "nghỉ", en: "closed", fi: "suljettu", pl: "zamknięte", fr: "fermé", de: "geschlossen", cs: "zavřeno" }[lang];
  return groupHours(p.hours)
    .map(([a, b, h]) => {
      const day = a === 0 && b === 6 ? { vi: "mỗi ngày", en: "every day", fi: "joka päivä", pl: "codziennie", fr: "tous les jours", de: "täglich", cs: "denně" }[lang] : a === b ? DAYS_SHORT[lang][a] : `${DAYS_SHORT[lang][a]}–${DAYS_SHORT[lang][b]}`;
      return `${day} ${h ? showHours(h) : closed}`;
    })
    .join("; ");
}

export function restaurantArticle(p: Place, lang: FoodLang, near: { place: Place; km: number }[]): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  // Each further language has a file of its own.
  if (lang === "pl") return articlePl(p, near);
  if (lang === "de") return articleDe(p, near);
  if (lang === "fr") return articleFr(p, near);
  if (lang === "cs") return articleCs(p, near);
  const region = regionOf(p.id);
  const base = regionBase(region);
  const euro = (n: number, l: FoodLang) => money(n, l, region);
  const inRegion = region.in[lang];
  const L = <T,>(vi: T, en: T, fi: T): T => ({ vi, en, fi })[lang];
  const n = p.name;
  const kind = cuisine(p.countries, lang);
  const city = cityName(p.city, region, lang);
  const at = inCity(p.city, lang, region);
  const c0 = p.countries[0];
  const vn = region.id === "VN";
  const cityLink = `[${L(`nhà hàng ${vn ? "món nước ngoài" : "châu Á"} ở ${city}`, `${vn ? "international" : "Asian"} restaurants in ${city}`, `aasialaiset ravintolat ${at}`)}](${base}/${p.city})`;
  const countryLink = `[${L(`nhà hàng ${COUNTRIES[c0].adj.vi} ${inRegion}`, `${COUNTRIES[c0].adj.en} restaurants ${inRegion}`, `${COUNTRIES[c0].adj.fi} ruoka ${inRegion}`)}](${base}/${c0})`;
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[], list?: string[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length || list?.length) sections.push({ id, title, paragraphs: ps, ...(list?.length ? { list } : {}) });
  };

  // About
  const street = p.address?.replace(new RegExp(`, ${region.postcode.source} `), ", ");
  const spot = street ? L(`tại ${street}`, `at ${street}`, `osoitteessa ${street}`) : at;
  add(
    "gioi-thieu",
    L(`${n}: quán ăn ${kind} ở ${city}`, `${n}: ${kind} food in ${city}`, `${n}: ${kind} ravintola ${at}`),
    [
      pick(p.id, "lead", [
        L(`**${n}** là quán ăn ${kind} ${spot}.`, `**${n}** is ${/^[AI]/.test(kind) ? "an" : "a"} ${kind} restaurant ${spot}.`, `**${n}** on ${kind} ravintola ${spot}.`),
        L(`Tìm món ${kind}, bạn có thể ghé **${n}** ${spot}.`, `If you are looking for ${kind} food, **${n}** is ${spot}.`, `Jos ${kind} ruoka maistuu, **${n}** on ravintola ${spot}.`),
      ]),
      p.story?.[lang],
      !p.story?.[lang] && kitchenOf(c0, lang, region).text,
      L(`Bạn có thể xem thêm các ${countryLink} hoặc ${cityLink}.`, `See more ${countryLink} or ${cityLink}.`, `Katso myös ${countryLink} ja ${cityLink}.`),
    ],
  );

  // Dishes and prices
  const dishTags = (p.tags ?? []).filter((x) => !["buffet", "vegan", "vegetarian"].includes(x)).map((x) => TAGS[x][lang]);
  const priced = p.dishes?.some((d) => d.price != null);
  add(
    "mon-an",
    L(`Món ăn${priced || p.mains ? " và giá" : ""} tại ${n}`, `Dishes${priced || p.mains ? " and prices" : ""} at ${n}`, `Ruoat${priced || p.mains ? " ja hinnat" : ""}: ${n}`),
    [
      p.mains && (p.mains[0] === p.mains[1] ? L(`Món chính trên website có giá khoảng **${euro(p.mains[0], lang)}**.`, `Main courses on the website cost about **${euro(p.mains[0], lang)}**.`, `Pääruoat maksavat verkkosivujen mukaan noin **${euro(p.mains[0], lang)}**.`)
        : L(`Món chính trên website có giá từ **${euro(p.mains[0], lang)}** đến **${euro(p.mains[1], lang)}**.`, `Main courses on the website cost from **${euro(p.mains[0], lang)}** to **${euro(p.mains[1], lang)}**.`, `Pääruoat maksavat verkkosivujen mukaan **${euro(p.mains[0], lang)}–${euro(p.mains[1], lang)}**.`)),
      p.per100g != null && L(`Quán tính tiền theo cân: **${euro(p.per100g, lang)}** cho 100 g.`, `Food is sold by weight: **${euro(p.per100g, lang)}** per 100 g.`, `Ruoka hinnoitellaan painon mukaan: **${euro(p.per100g, lang)}** / 100 g.`),
      dishTags.length > 0 && L(`Quán được biết đến với: ${join(dishTags, lang).toLowerCase()}.`, `Known for: ${join(dishTags, lang)}.`, `Tarjolla muun muassa: ${join(dishTags, lang).toLowerCase()}.`),
      p.dishes && L("Một số món trên thực đơn:", "Some dishes from the menu:", "Poimintoja ruokalistalta:"),
    ],
    p.dishes?.map((d) => `**${d.name}**${d.note?.[lang] ? `: ${d.note[lang]}` : ""}${d.price != null ? `, ${euro(d.price, lang)}` : ""}`),
  );

  // Nothing known about the menu: what this kitchen usually serves, said as such.
  if (!p.dishes && !p.story?.[lang]) {
    const adj = COUNTRIES[c0].adj[lang];
    add("mon-thuong-gap", L(`Món ${adj} thường gặp`, `Common ${adj} dishes`, `Tavallisia ruokia: ${adj} keittiö`), [
      L(`Chúng tôi chưa có thực đơn của ${n}. Ở các quán ăn ${adj}, bạn thường gặp những món sau:`, `We don't have the menu of ${n} yet. These dishes are common in ${adj} restaurants:`, `Ravintolan omaa ruokalistaa meillä ei vielä ole. Nämä ruoat ovat tavallisia tässä keittiössä:`),
    ], kitchenOf(c0, lang, region).dishes.map(([d, text]) => `**${d}**: ${text}`));
  }

  // Lunch
  const l = p.lunch;
  if (l || p.allDayBuffet || p.buffet) {
    const lunch = l?.buffet ? L("buffet trưa", "a lunch buffet", "lounasbuffet") : L("suất ăn trưa", "lunch", "lounas");
    add("bua-trua", vn && !l ? "Buffet" : region.id === "FI" || hasBuffet(p) ? L("Bữa trưa và buffet", "Lunch and buffet", "Lounas ja buffet") : L("Bữa trưa", "Lunch", "Lounas"), [
      l && L(`${n} có **${lunch}**${l.hours ? ` (${osmHours(l.hours, lang)})` : ""}${l.price != null ? `, giá ${euro(l.price, lang)}` : ""}.`, `${n} serves **${lunch}**${l.hours ? ` (${osmHours(l.hours, lang)})` : ""}${l.price != null ? ` for ${euro(l.price, lang)}` : ""}.`, `Tarjolla on **${lunch}**${l.hours ? ` (${osmHours(l.hours, lang)})` : ""}${l.price != null ? `, hinta ${euro(l.price, lang)}` : ""}.`),
      vn && hasBuffet(p) && L(`Quán có buffet${p.buffetPrice ? `, giá từ ${euro(p.buffetPrice, lang)} một người lớn` : ""}.`, `The restaurant has a buffet${p.buffetPrice ? `, from ${euro(p.buffetPrice, lang)} per adult` : ""}.`, ""),
      !vn && p.allDayBuffet && L(`Buffet phục vụ cả ngoài giờ trưa${p.buffetPrice ? `, giá ${euro(p.buffetPrice, lang)} một người` : ""}.`, `The buffet is also served outside lunch hours${p.buffetPrice ? `, at ${euro(p.buffetPrice, lang)} per person` : ""}.`, `Buffet on tarjolla myös lounasajan ulkopuolella${p.buffetPrice ? `, hinta ${euro(p.buffetPrice, lang)} hengeltä` : ""}.`),
      p.buffet && L("Theo OpenStreetMap, quán có buffet. Bạn hỏi quán về giá và giờ trước khi đến nhé.", "OpenStreetMap says this restaurant has a buffet. Ask them about the price and hours before you go.", "OpenStreetMapin mukaan ravintolassa on buffet. Kysy hinta ja ajat ravintolasta ennen kuin lähdet."),
    ]);
  }

  // Location, hours, branches
  const h = hoursText(p, lang);
  add(
    "vi-tri",
    p.branches ? L("Vị trí, giờ mở cửa và chi nhánh", "Location, hours and branches", "Sijainti, aukioloajat ja toimipisteet") : L("Vị trí và giờ mở cửa", "Location and hours", "Sijainti ja aukioloajat"),
    [
      p.address ? L(`Địa chỉ: **${p.address}**.`, `Address: **${p.address}**.`, `Osoite: **${p.address}**.`) : L(`Quán nằm ở ${city}; vị trí chính xác có trên bản đồ của trang này.`, `The restaurant is in ${city}; its exact position is on the map on this page.`, `Ravintola sijaitsee ${at}; tarkka paikka näkyy tämän sivun kartalla.`),
      h && L(`Giờ mở cửa: ${h}.`, `Opening hours: ${h}.`, `Aukioloajat: ${h}.`),
      near.length > 0 && L(`Quanh đây còn có ${join(near.map((x) => `[${x.place.name.replace(/[[\]()]/g, "")}](${placePath(x.place)}) (${distance(x.km, lang)})`), lang)}.`, `Also nearby: ${join(near.map((x) => `[${x.place.name.replace(/[[\]()]/g, "")}](${placePath(x.place)}) (${distance(x.km, lang)})`), lang)}.`, `Lähellä ovat myös ${join(near.map((x) => `[${x.place.name.replace(/[[\]()]/g, "")}](${placePath(x.place)}) (${distance(x.km, lang)})`), lang)}.`),
      p.branches && L("Các địa điểm khác theo website của quán:", "Other locations according to the website:", "Muut toimipisteet verkkosivujen mukaan:"),
    ],
    p.branches?.map((b) => `**${b.name}**${b.address && b.address !== b.name ? `: ${b.address}` : ""}`),
  );

  // Who it suits
  const suits: (string | false | undefined)[] = [
    p.groups && L(`Nhóm bạn và tiệc: quán nhận đặt chỗ theo nhóm${p.groups.seats ? `, có ${p.groups.seats} chỗ ngồi` : ""}${p.groups.room ? `, có phòng riêng${typeof p.groups.room === "number" ? ` cho ${p.groups.room} người` : ""}` : ""}.`, `Groups and parties: group bookings are welcome${p.groups.seats ? `, ${p.groups.seats} seats` : ""}${p.groups.room ? `, with a private room${typeof p.groups.room === "number" ? ` for ${p.groups.room}` : ""}` : ""}.`, `Ryhmät ja juhlat: ryhmävaraukset onnistuvat${p.groups.seats ? `, paikkoja on ${p.groups.seats}` : ""}${p.groups.room ? `, käytössä on yksityistila${typeof p.groups.room === "number" ? ` ${p.groups.room} hengelle` : ""}` : ""}.`),
    p.kids && L("Gia đình có con nhỏ: có món hoặc giá riêng cho trẻ em.", "Families: there are children's dishes or prices.", "Lapsiperheet: lapsille on omia annoksia tai hintoja."),
    p.tags?.includes("vegan") ? L("Người ăn chay và thuần chay: có món phù hợp.", "Vegetarians and vegans: there are suitable dishes.", "Kasvissyöjät ja vegaanit: sopivia annoksia on listalla.") : p.tags?.includes("vegetarian") && L("Người ăn chay: có món phù hợp.", "Vegetarians: there are suitable dishes.", "Kasvissyöjät: sopivia annoksia on listalla."),
    (p.takeaway || p.delivery) && L(`Khách bận rộn: có ${join([p.takeaway && "mang về", p.delivery && "giao hàng"].filter(Boolean) as string[], lang)}.`, `People in a hurry: ${join([p.takeaway && "takeaway", p.delivery && "delivery"].filter(Boolean) as string[], lang)} available.`, `Kiireisille: ${join([p.takeaway && "noutoruoka", p.delivery && "kotiinkuljetus"].filter(Boolean) as string[], lang)}.`),
    p.catering && L("Công ty và sự kiện: quán nhận nấu tiệc.", "Companies and events: catering is available.", "Yritykset ja tapahtumat: ravintola tekee cateringia."),
    p.alcohol && L("Bữa tối thong thả: có đồ uống có cồn.", "A longer evening: alcoholic drinks are served.", "Pidempi ilta: tarjolla on alkoholijuomia."),
    p.wheelchair && L("Người dùng xe lăn: OpenStreetMap ghi nhận lối vào thuận tiện.", "Wheelchair users: OpenStreetMap lists it as accessible.", "Pyörätuolilla liikkuvat: OpenStreetMapin mukaan esteetön."),
    p.vietnamese && L("Khách Việt: website của quán có tiếng Việt.", "Vietnamese speakers: the restaurant's website is also in Vietnamese.", "Vietnaminkieliset: verkkosivut ovat myös vietnamiksi."),
  ];
  add("phu-hop", L("Quán hợp với ai?", "Who is it good for?", "Kenelle ravintola sopii?"), [], suits.filter((x): x is string => !!x));

  // The company
  add("cong-ty", L("Chủ quán và câu chuyện công ty", "Ownership and company", "Omistajat ja yritys"), [
    !!p.since && L(`Hoạt động từ năm **${p.since}**.`, `In business since **${p.since}**.`, `Toiminta alkoi vuonna **${p.since}**.`),
    p.owner?.[lang] && L(`Về chủ quán, website cho biết: ${p.owner.vi}.`, `About the ownership, the website says: ${p.owner.en}.`, `Omistajista verkkosivut kertovat: ${p.owner.fi}.`),
    p.branches && L(`Quán có thêm ${p.branches.length} địa điểm khác ngoài địa chỉ này.`, `The business lists ${p.branches.length} other location${p.branches.length > 1 ? "s" : ""} besides this one.`, `Yrityksellä on tämän lisäksi ${p.branches.length} muu${p.branches.length > 1 ? "ta toimipistettä" : " toimipiste"}.`),
  ]);

  // Questions people ask; answers only from the data
  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? L(" theo OpenStreetMap", " according to OpenStreetMap", " OpenStreetMapin mukaan") : p.hoursFrom === "social" ? L(" theo trang Facebook của quán", " according to its Facebook page", " ravintolan Facebook-sivun mukaan") : "";
  faq.push({ q: L(`${n} ở đâu?`, `Where is ${n}?`, `Missä ${n} sijaitsee?`), a: p.address ? L(`${n} ở ${p.address}.`, `${n} is at ${p.address}.`, `Osoite on ${p.address}.`) : L(`${n} ở ${city}, xem vị trí trên bản đồ.`, `${n} is in ${city}; see the map for its position.`, `${n} sijaitsee ${at}; katso paikka kartalta.`) });
  if (p.hours) {
    faq.push({ q: L(`${n} mở cửa mấy giờ?`, `When is ${n} open?`, `Milloin ${n} on auki?`), a: upper(`${h}${src}.`) });
    const su = p.hours[6];
    faq.push({ q: L(`${n} có mở Chủ nhật không?`, `Is ${n} open on Sundays?`, `Onko ${n} auki sunnuntaisin?`), a: su ? L(`Có, ${DAYS.vi[6]} mở ${showHours(su)}${src}.`, `Yes, on Sundays ${showHours(su)}${src}.`, `Kyllä, sunnuntaisin ${showHours(su)}${src}.`) : L(`Không, quán nghỉ Chủ nhật${src}.`, `No, it is closed on Sundays${src}.`, `Ei, sunnuntaisin suljettu${src}.`) });
  }
  if (l?.buffet) faq.push({ q: L(`${n} có buffet trưa không?`, `Does ${n} have a lunch buffet?`, `Onko ravintolassa lounasbuffet?`), a: L(`Có${l.price != null ? `, giá ${euro(l.price, lang)}` : ""}${l.hours ? `, ${osmHours(l.hours, lang)}` : ""}.`, `Yes${l.price != null ? `, for ${euro(l.price, lang)}` : ""}${l.hours ? `, ${osmHours(l.hours, lang)}` : ""}.`, `Kyllä${l.price != null ? `, hinta ${euro(l.price, lang)}` : ""}${l.hours ? `, ${osmHours(l.hours, lang)}` : ""}.`) });
  if (p.mains) faq.push({ q: L(`Ăn ở ${n} hết bao nhiêu tiền?`, `How much does it cost to eat at ${n}?`, `Paljonko syöminen maksaa?`), a: L(`Món chính khoảng ${euro(p.mains[0], lang)} đến ${euro(p.mains[1], lang)} theo website của quán.`, `Main courses are about ${euro(p.mains[0], lang)} to ${euro(p.mains[1], lang)} according to the restaurant's website.`, `Pääruoat maksavat noin ${euro(p.mains[0], lang)}–${euro(p.mains[1], lang)} ravintolan verkkosivujen mukaan.`) });
  if (p.tags?.includes("vegan") || p.tags?.includes("vegetarian")) faq.push({ q: L(`${n} có món chay không?`, `Does ${n} have vegetarian food?`, `Onko tarjolla kasvisruokaa?`), a: p.tags.includes("vegan") ? L("Có, cả món chay và thuần chay.", "Yes, both vegetarian and vegan dishes.", "Kyllä, sekä kasvis- että vegaaniruokia.") : L("Có, quán có món chay.", "Yes, there are vegetarian dishes.", "Kyllä, kasvisruokia on tarjolla.") });
  if (p.halal) faq.push({ q: vnWords(lang).halalQ(n), a: p.halal === "site" ? vnWords(lang).halalSite : vnWords(lang).halalOsm });
  if (p.phone) faq.push({ q: L(`Liên hệ ${n} bằng cách nào?`, `How can I contact ${n}?`, `Miten ravintolaan saa yhteyden?`), a: L(`Gọi số ${p.phone}${p.website ? " hoặc xem website của quán" : ""}.`, `Call ${p.phone}${p.website ? " or see the restaurant's website" : ""}.`, `Soita numeroon ${p.phone}${p.website ? " tai katso ravintolan verkkosivut" : ""}.`) });
  return { sections, faq };
}
