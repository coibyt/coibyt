import { cityName, inCity, join } from "@/lib/restaurants/names";
import type { Lang, Text3 } from "./types";

const t = (vi: string, en: string, fi: string): Text3 => ({ vi, en, fi });

/** Kinds of places, in the order of the filter. `what` finishes "X is …". */
export const KINDS: Record<string, { name: Text3; what: Text3 }> = {
  selfservice: { name: t("Chợ đồ cũ tự phục vụ", "Self-service flea market", "Itsepalvelukirpputori"), what: t("chợ đồ cũ tự phục vụ, nơi người dân thuê quầy để bán đồ của mình", "a self-service flea market, where people rent a table to sell their own things", "itsepalvelukirpputori, jossa myyjät vuokraavat pöydän omille tavaroilleen") },
  charity: { name: t("Cửa hàng từ thiện", "Charity shop", "Hyväntekeväisyysmyymälä"), what: t("cửa hàng đồ cũ của một tổ chức từ thiện", "a second-hand shop run by a charity", "hyväntekeväisyysjärjestön second hand -myymälä") },
  recycling: { name: t("Trung tâm tái sử dụng", "Reuse centre", "Kierrätyskeskus"), what: t("trung tâm tái sử dụng, bán lại đồ người dân mang cho", "a reuse centre that sells donated goods", "kierrätyskeskus, joka myy lahjoitettuja tavaroita") },
  vintage: { name: t("Quần áo cũ, vintage", "Second-hand and vintage fashion", "Second hand- ja vintage-vaatteet"), what: t("cửa hàng quần áo cũ và đồ vintage", "a second-hand and vintage fashion shop", "second hand- ja vintage-vaatteiden myymälä") },
  shop: { name: t("Cửa hàng đồ cũ", "Second-hand shop", "Käytetyn tavaran kauppa"), what: t("cửa hàng đồ cũ", "a second-hand shop", "käytetyn tavaran kauppa") },
  tech: { name: t("Đồ điện tử cũ", "Used electronics", "Käytetty elektroniikka"), what: t("cửa hàng đồ điện tử đã qua sử dụng", "a shop for used electronics", "käytetyn elektroniikan myymälä") },
  outlet: { name: t("Outlet, hàng giảm giá", "Outlet", "Outlet ja poistomyymälä"), what: t("cửa hàng outlet bán hàng giảm giá", "an outlet with reduced prices", "outlet-myymälä, jossa on alennettuja tuotteita") },
  market: { name: t("Chợ đồ cũ họp theo ngày", "Flea market on certain days", "Kirppistapahtuma"), what: t("chợ đồ cũ họp vào một số ngày", "a flea market held on certain days", "tiettyinä päivinä pidettävä kirpputori") },
};

export const THINGS: Record<string, Text3> = {
  clothes: t("Quần áo", "Clothes", "Vaatteet"),
  furniture: t("Bàn ghế, giường tủ", "Furniture", "Huonekalut"),
  kitchen: t("Đồ bếp, bát đĩa", "Kitchenware", "Astiat ja keittiötavarat"),
  electronics: t("Đồ điện, điện tử", "Electronics", "Elektroniikka"),
  kids: t("Đồ trẻ em", "Children's things", "Lastentarvikkeet"),
  bikes: t("Xe đạp", "Bicycles", "Polkupyörät"),
  books: t("Sách", "Books", "Kirjat"),
  sports: t("Đồ thể thao", "Sports gear", "Urheiluvälineet"),
  toys: t("Đồ chơi", "Toys", "Lelut"),
  decor: t("Đồ trang trí", "Home decor", "Sisustustavarat"),
};
export const thingsText = (goods: string[], lang: Lang) => join(goods.map((g) => THINGS[g][lang].charAt(0).toLowerCase() + THINGS[g][lang].slice(1)), lang);
export { cityName, inCity, join };
