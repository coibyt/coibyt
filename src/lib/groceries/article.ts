// The written introduction of a store, put together only from what is known about it. What is
// unknown is left out, so many are short. Drawn by components/listings/salon-article.tsx.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, showHours } from "@/lib/restaurants/article";
import { BASE, distance, placePath, type Place } from "@/lib/restaurants/types";
import { SHOP_COUNTRIES, cityName, goodsText, inCity, join } from "./names";
import { SHOP_BASE, storeName, type Lang, type Store } from "./types";

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function storeArticle(p: Store, lang: Lang, nearFood: { place: Place; km: number }[], hasCityPage: boolean): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const L = <T,>(vi: T, en: T, fi: T): T => ({ vi, en, fi })[lang];
  const n = storeName(p);
  const city = cityName(p.city);
  const at = inCity(p.city, lang);
  const spot = p.address ? L(`tại ${p.address.replace(/, \d{5} /, ", ")}`, `at ${p.address.replace(/, \d{5} /, ", ")}`, `osoitteessa ${p.address.replace(/, \d{5} /, ", ")}`) : at;
  const from = p.countries.length ? join(p.countries.map((c) => SHOP_COUNTRIES[c].name[lang]), lang) : null;
  const h = hoursText(p as unknown as Place, lang);
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length) sections.push({ id, title, paragraphs: ps });
  };

  add("gioi-thieu", L(`Giới thiệu ${n}`, `About ${n}`, `Tietoa kaupasta ${n}`), [
    L(`**${n}** là cửa hàng thực phẩm châu Á ${spot}.`, `**${n}** is an Asian grocery store ${spot}.`, `**${n}** on aasialainen ruokakauppa ${spot}.`),
    p.story?.[lang],
    from && L(`Cửa hàng có hàng từ: ${from}.`, `Goods from: ${from}.`, `Tuotteita muun muassa näistä maista: ${from}.`),
    !!p.goods?.length && L(`Theo thông tin đã có, ở đây bán ${goodsText(p.goods, lang)}.`, `What we know is sold here: ${goodsText(p.goods, lang)}.`, `Valikoimaan kuuluu tietojemme mukaan: ${goodsText(p.goods, lang)}.`),
    !!p.since && L(`Hoạt động từ năm **${p.since}**.`, `In business since **${p.since}**.`, `Toiminta alkoi vuonna **${p.since}**.`),
    p.owner && `${upper(p.owner[lang]).replace(/\.$/, "")}.`,
  ]);
  add("mua-online", L("Giao hàng và mua online", "Delivery and online shop", "Toimitus ja verkkokauppa"), [p.deliveryNote?.[lang]]);
  add("vi-tri", L("Quanh cửa hàng", "Around the store", "Kaupan lähellä"), [
    nearFood.length > 0 &&
      ((links) => L(`Đi chợ xong, bạn có thể ăn ở ${links}.`, `Places to eat nearby: ${links}.`, `Lähellä voi syödä näissä: ${links}.`))(
        join(nearFood.map((x) => `[${x.place.name.replace(/[[\]()]/g, "")}](${placePath(x.place)}) (${distance(x.km, lang)})`), lang),
      ),
    hasCityPage
      ? L(`Xem thêm [siêu thị châu Á ở ${city}](${SHOP_BASE}/${p.city}).`, `See all [Asian grocery stores in ${city}](${SHOP_BASE}/${p.city}).`, `Katso kaikki [aasialaiset ruokakaupat ${at}](${SHOP_BASE}/${p.city}).`)
      : L(`Xem thêm [siêu thị châu Á ở Phần Lan](${SHOP_BASE}) và [nhà hàng châu Á](${BASE}).`, `See all [Asian grocery stores in Finland](${SHOP_BASE}) and [Asian restaurants](${BASE}).`, `Katso kaikki [aasialaiset ruokakaupat Suomessa](${SHOP_BASE}) ja [aasialaiset ravintolat](${BASE}).`),
  ]);

  // Answers only from the data
  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? L(" theo OpenStreetMap", " according to OpenStreetMap", " OpenStreetMapin mukaan") : "";
  if (p.address) faq.push({ q: L(`${n} ở đâu?`, `Where is ${n}?`, `Missä ${n} sijaitsee?`), a: L(`${n} ở ${p.address}.`, `${n} is at ${p.address}.`, `Osoite on ${p.address}.`) });
  if (p.hours && h) {
    faq.push({ q: L(`${n} mở cửa mấy giờ?`, `When is ${n} open?`, `Milloin ${n} on auki?`), a: upper(`${h}${src}.`) });
    const su = p.hours[6];
    faq.push({ q: L(`${n} có mở Chủ nhật không?`, `Is ${n} open on Sundays?`, `Onko ${n} auki sunnuntaisin?`), a: su ? L(`Có, Chủ nhật mở ${showHours(su)}${src}.`, `Yes, on Sundays ${showHours(su)}${src}.`, `Kyllä, sunnuntaisin ${showHours(su)}${src}.`) : L(`Không, cửa hàng nghỉ Chủ nhật${src}.`, `No, it is closed on Sundays${src}.`, `Ei, sunnuntaisin suljettu${src}.`) });
  }
  if (p.onlineShop) faq.push({ q: L(`${n} có bán online không?`, `Does ${n} have an online shop?`, `Onko kaupalla verkkokauppa?`), a: L(`Có, tại ${new URL(p.onlineShop).host.replace(/^www\./, "")}.`, `Yes, at ${new URL(p.onlineShop).host.replace(/^www\./, "")}.`, `Kyllä, osoitteessa ${new URL(p.onlineShop).host.replace(/^www\./, "")}.`) });
  if (p.phone) faq.push({ q: L(`Liên hệ ${n} bằng cách nào?`, `How can I contact ${n}?`, `Miten kauppaan saa yhteyden?`), a: L(`Gọi số ${p.phone}.`, `Call ${p.phone}.`, `Soita numeroon ${p.phone}.`) });
  return { sections, faq };
}
