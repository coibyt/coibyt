/** "Làm đẹp theo khu vực" posts: one service in one directory area, queued and
 * published on the admin's schedule (src/lib/wiki-areas/schedule.ts). */
import type { WikiSection } from "@/lib/wiki/types";

export type AreaLocale = "vi" | "en" | "fi";

/** The stored text of a post (WikiAreaPost.body). The salons themselves are not
 * stored: they are read from the directory when the page is shown, so a closed
 * salon never stays in an article. */
export interface WikiAreaBody {
  /** Opening paragraph under the title. */
  intro: string;
  sections: WikiSection[];
  faq: [string, string][];
}

/** URL of the section per language: /wiki/<slug>. Must not be a wiki chapter or article slug. */
export const AREA_HUB_SLUG: Record<AreaLocale, string> = { vi: "khu-vuc", en: "areas", fi: "alueet" };

export const AREA_STRINGS: Record<AreaLocale, { name: string; title: string; intro: string; metaTitle: string; posts: (n: number) => string; salons: string; book: string; seeAll: (n: number) => string; from: string; online: string; faq: string; published: string; latest: string; more: string; checked: string }> = {
  vi: {
    name: "Làm đẹp theo khu vực",
    title: "Làm đẹp theo khu vực: giá, tiệm và cách đặt lịch online",
    intro:
      "Mỗi bài viết tập trung vào một dịch vụ ở một khu vực: giá thực tế lấy từ bảng giá của các tiệm, những điều nên biết trước khi đi làm và cách đặt lịch online trên VaraaAi. Danh sách tiệm trong bài luôn lấy từ danh bạ salon mới nhất.",
    metaTitle: "Làm đẹp theo khu vực: giá và tiệm đặt lịch online",
    posts: (n) => `${n} bài viết`,
    salons: "Tiệm trong khu vực",
    book: "Xem tất cả và đặt lịch",
    seeAll: (n) => `Xem ${n} tiệm và đặt lịch`,
    from: "từ",
    online: "Đặt online trên VaraaAi",
    faq: "Câu hỏi thường gặp",
    published: "Đăng ngày",
    latest: "Bài mới về làm đẹp theo khu vực",
    more: "Xem tất cả bài theo khu vực",
    checked: "Giá lấy từ trang của từng tiệm, có thể đã thay đổi.",
  },
  en: {
    name: "Beauty by area",
    title: "Beauty by area: prices, salons and online booking",
    intro:
      "Each article covers one service in one area: real prices from the salons' own price lists, what to know before you go and how to book online with VaraaAi. The salons in each article always come from the latest salon directory.",
    metaTitle: "Beauty by area: prices and salons to book online",
    posts: (n) => `${n} articles`,
    salons: "Salons in the area",
    book: "See all and book",
    seeAll: (n) => `See ${n} salons and book`,
    from: "from",
    online: "Book online on VaraaAi",
    faq: "Frequently asked questions",
    published: "Published",
    latest: "New articles on beauty by area",
    more: "All articles by area",
    checked: "Prices come from each salon's own site and may have changed.",
  },
  fi: {
    name: "Kauneus alueittain",
    title: "Kauneus alueittain: hinnat, salongit ja ajanvaraus netissä",
    intro:
      "Jokainen artikkeli käsittelee yhtä palvelua yhdellä alueella: oikeat hinnat salonkien omista hinnastoista, mitä kannattaa tietää ennen käyntiä ja miten ajan varaa netissä VaraaAi:ssa. Artikkelien salongit tulevat aina uusimmasta salonkihakemistosta.",
    metaTitle: "Kauneus alueittain: hinnat ja salongit, varaa netissä",
    posts: (n) => `${n} artikkelia`,
    salons: "Alueen salongit",
    book: "Katso kaikki ja varaa",
    seeAll: (n) => `Katso ${n} salonkia ja varaa`,
    from: "alk.",
    online: "Varaa netissä VaraaAi:ssa",
    faq: "Usein kysytyt kysymykset",
    published: "Julkaistu",
    latest: "Uusimmat artikkelit alueittain",
    more: "Kaikki artikkelit alueittain",
    checked: "Hinnat ovat salonkien omilta sivuilta ja voivat muuttua.",
  },
};

/** The language whose section has this URL slug (a visitor reading in another language still gets the post). */
export const hubLocale = (slug: string) => (Object.keys(AREA_HUB_SLUG) as AreaLocale[]).find((l) => AREA_HUB_SLUG[l] === slug) ?? null;

export const areaLocale = (locale: string): AreaLocale => (locale === "fi" || locale === "en" ? locale : "vi");
