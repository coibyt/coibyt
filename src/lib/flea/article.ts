// The written introduction of a place, put together only from what is known about it. What is
// unknown is left out, so many are short. Drawn by components/listings/salon-article.tsx.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, showHours } from "@/lib/restaurants/article";
import type { Place } from "@/lib/restaurants/types";
import { KINDS, cityName, inCity, thingsText } from "./names";
import { FLEA_BASE, fleaName, type Flea, type Lang } from "./types";

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const stop = (s: string) => `${s.replace(/\.$/, "")}.`;

export function fleaArticle(p: Flea, lang: Lang, hasCityPage: boolean): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const L = <T,>(vi: T, en: T, fi: T): T => ({ vi, en, fi })[lang];
  const n = fleaName(p);
  const at = inCity(p.city, lang);
  const short = p.address?.replace(/, \d{5} /, ", ");
  const spot = short ? L(`tại ${short}`, `at ${short}`, `osoitteessa ${short}`) : at;
  const what = KINDS[p.kind].what[lang];
  const h = hoursText(p as unknown as Place, lang);
  const src = p.hoursFrom === "osm" ? L(" theo OpenStreetMap", " according to OpenStreetMap", " OpenStreetMapin mukaan") : "";

  const paragraphs = [
    lang === "fi" ? `**${n}** on ${what}. Osoite: ${short ?? cityName(p.city)}.` : L(`**${n}** là ${what} ${spot}.`, `**${n}** is ${what}, ${spot}.`, ""),
    p.story?.[lang],
    !!p.goods?.length && L(`Đồ có ở đây: ${thingsText(p.goods, lang)}.`, `What is sold here: ${thingsText(p.goods, lang)}.`, `Täältä löytyy: ${thingsText(p.goods, lang)}.`),
    p.price && stop(p.price[lang]),
    p.student && stop(p.student[lang]),
    !!p.since && L(`Hoạt động từ năm **${p.since}**.`, `In business since **${p.since}**.`, `Toiminta alkoi vuonna **${p.since}**.`),
    hasCityPage
      ? L(`Xem thêm [chợ đồ cũ và đồ giảm giá ở ${cityName(p.city)}](${FLEA_BASE}/${p.city}).`, `See all [flea markets and second-hand shops in ${cityName(p.city)}](${FLEA_BASE}/${p.city}).`, `Katso kaikki [kirpputorit ja second hand -kaupat ${at}](${FLEA_BASE}/${p.city}).`)
      : L(`Xem thêm [chợ đồ cũ và đồ giảm giá ở Phần Lan](${FLEA_BASE}).`, `See all [flea markets and second-hand shops in Finland](${FLEA_BASE}).`, `Katso kaikki [kirpputorit ja second hand -kaupat Suomessa](${FLEA_BASE}).`),
  ].filter((x): x is string => !!x);

  // Answers only from the data
  const faq: ArticleFaq[] = [];
  if (p.address) faq.push({ q: L(`${n} ở đâu?`, `Where is ${n}?`, `Missä ${n} sijaitsee?`), a: L(`${n} ở ${p.address}.`, `${n} is at ${p.address}.`, `Osoite on ${p.address}.`) });
  if (p.hours && h) {
    faq.push({ q: L(`${n} mở cửa mấy giờ?`, `When is ${n} open?`, `Milloin ${n} on auki?`), a: upper(`${h}${src}.`) });
    const su = p.hours[6];
    faq.push({ q: L(`${n} có mở Chủ nhật không?`, `Is ${n} open on Sundays?`, `Onko ${n} auki sunnuntaisin?`), a: su ? L(`Có, Chủ nhật mở ${showHours(su)}${src}.`, `Yes, on Sundays ${showHours(su)}${src}.`, `Kyllä, sunnuntaisin ${showHours(su)}${src}.`) : L(`Không, nơi này nghỉ Chủ nhật${src}.`, `No, it is closed on Sundays${src}.`, `Ei, sunnuntaisin suljettu${src}.`) });
  }
  if (p.student) faq.push({ q: L(`${n} có giảm giá cho sinh viên không?`, `Does ${n} have a student discount?`, `Onko opiskelija-alennusta?`), a: stop(p.student[lang]) });
  return { sections: [{ id: "gioi-thieu", title: L(`Giới thiệu ${n}`, `About ${n}`, `Tietoa: ${n}`), paragraphs }], faq };
}
