// The written introduction of a store in Polish (see article.ts: only what is known, the rest is
// left out). Names are never inflected.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, showHours } from "@/lib/restaurants/article";
import { distance, placePath, regionBase, type Place } from "@/lib/restaurants/types";
import { weekHours } from "./article";
import type { Market } from "./markets";
import { SHOP_COUNTRIES, goodsText, inCity, join } from "./names";
import { shopBase, shopRegionOf } from "./regions";
import { storeName, type Store } from "./types";

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function storeArticlePl(p: Store, nearFood: { place: Place; km: number }[], hasCityPage: boolean, market?: Market): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const region = shopRegionOf(p.id);
  const base = shopBase(region);
  const n = storeName(p);
  const at = inCity(p.city, "pl", region);
  const h = hoursText(weekHours(p) as unknown as Place, "pl");
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length) sections.push({ id, title, paragraphs: ps });
  };

  add("gioi-thieu", `${n}: o sklepie`, [
    `**${n}** to sklep z azjatycką żywnością ${at}${p.address ? `, pod adresem ${p.address.split(",")[0]}` : ""}.`,
    p.story?.pl,
    p.countries.length > 0 && `Produkty z krajów: ${join(p.countries.map((c) => SHOP_COUNTRIES[c].name.pl), "pl")}.`,
    !!p.goods?.length && `Według naszych informacji kupisz tu: ${goodsText(p.goods, "pl")}.`,
    !!p.since && `Sklep działa od **${p.since}** roku.`,
    !!p.owner?.pl && `${upper(p.owner.pl).replace(/\.$/, "")}.`,
  ]);
  add("mua-online", "Dostawa i zakupy online", [p.deliveryNote?.pl]);
  add("vi-tri", "W okolicy", [
    nearFood.length > 0 && `Gdzie zjeść w pobliżu: ${join(nearFood.map((x) => `[${x.place.name.replace(/[[\]()]/g, "")}](${placePath(x.place)}) (${distance(x.km, "pl")})`), "pl")}.`,
    market && `Sklep znajduje się na terenie: [${market.name}](${base}/${market.slug}).`,
    hasCityPage ? `Zobacz wszystkie [sklepy azjatyckie ${at}](${base}/${p.city}).` : `Zobacz wszystkie [sklepy azjatyckie ${region.food.in.pl}](${base}) i [restauracje azjatyckie](${regionBase(region.food)}).`,
  ]);

  // Answers only from the data
  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? " (według OpenStreetMap)" : "";
  if (p.address) faq.push({ q: `Gdzie znajduje się ${n}?`, a: `Adres: ${p.address}.` });
  if (p.hours && h) {
    const su = p.hours[6];
    faq.push({ q: `W jakich godzinach otwarty jest sklep ${n}?`, a: upper(`${h}${src}.`) });
    faq.push({ q: `Czy sklep ${n} jest otwarty w niedziele?`, a: su ? (p.tradingSundays ? `Tylko w niedziele handlowe, w godzinach ${showHours(su)}${src}. W pozostałe niedziele jest zamknięty.` : `Tak, w niedziele w godzinach ${showHours(su)}${src}.`) : `Nie, w niedziele jest zamknięty${src}.` });
  }
  if (p.onlineShop) faq.push({ q: `Czy ${n} ma sklep internetowy?`, a: `Tak, pod adresem ${new URL(p.onlineShop).host.replace(/^www\./, "")}.` });
  if (p.phone) faq.push({ q: `Jak skontaktować się ze sklepem ${n}?`, a: `Zadzwoń pod numer ${p.phone}.` });
  return { sections, faq };
}
