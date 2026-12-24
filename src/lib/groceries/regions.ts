// The countries of the Asian grocery guide. Finland came first and keeps its addresses
// (/asian-groceries/<town>); every other country has its own part: /asian-groceries/poland/…
//
// To add a country:
//  1. an entry in SHOP_REGIONS (the country itself, its towns, time zone and holidays come from the restaurant guide),
//  2. its language in `Lang` (types.ts), if it is new; TypeScript then lists every text that is missing
//     (names.ts, strings-<lang>.ts, article-<lang>.ts and the shared forms in components/listings),
//  3. src/content/groceries/<code>.json with ids "<code>-<slug>-<town>". Without that file, or while it is empty, the country has no pages.
// The rest (pages, map, filters, sitemap, llms.txt, forms, admin pages) follows by itself. Big markets with
// a page of their own are in markets.ts.
import { REGIONS, type City, type Region } from "@/lib/restaurants/regions";
import type { Lang, ShopText } from "./types";

export type ShopRegionId = "FI" | "PL" | "DE" | "AU" | "CZ";

export interface ShopRegion {
  id: ShopRegionId;
  /** The same country in the restaurant guide: names, towns, time zone, holidays, postcode. */
  food: Region;
  /** Address part after /asian-groceries; "" for Finland. */
  path: string;
  /** Start of every store id; "" for Finland. */
  prefix: string;
  /** src/content/groceries/<file>.json */
  file: string;
  /** The country's own language first. A page exists in these; other visitors get English. */
  langs: Lang[];
  /** The day the OpenStreetMap data and the websites were read. */
  day: string;
  /** Towns that the restaurant guide doesn't have. */
  towns?: Record<string, City>;
  /** Where the law closes most shops on Sundays: the Sundays on which they may open, for every year that is known. */
  openSundays?: string[];
  /** What the country's Sunday and holiday rules mean for visitors, where there is no list of open Sundays. */
  sundayRule?: ShopText;
  /** Hundreds of stores: the front page comes with the best known ones, and the browser fetches the rest when they are needed. */
  lazyPins?: boolean;
  /** Open data besides OpenStreetMap: [name, address]. */
  credits?: [string, string][];
  /** Address of the salon directory's page for a city, which has the same city names. */
  salons?: { base: string; cities: string[]; langs: Lang[]; label: ShopText };
}

/** The cities of lib/listings/au-cities.ts (AU_IDS without "au-"); that file would bring its salons to the browser. */
const AU_NAIL_CITIES = ["sydney", "melbourne", "brisbane", "perth", "adelaide", "gold-coast", "sunshine-coast", "central-coast", "canberra", "newcastle", "wollongong", "geelong", "hobart", "darwin", "moreton-bay", "mornington-peninsula", "mandurah", "cairns", "mackay", "bundaberg", "mildura", "traralgon", "albury-wodonga", "maitland", "coffs-harbour", "port-stephens", "tamworth", "byron-bay", "tweed-heads", "launceston", "albany", "nowra"];

export const SHOP_REGIONS: Record<ShopRegionId, ShopRegion> = {
  FI: { id: "FI", food: REGIONS.FI, path: "", prefix: "", file: "stores", langs: ["fi", "en", "vi"], day: "2026-12-24" },
  PL: {
    id: "PL", food: REGIONS.PL, path: "poland", prefix: "pl-", file: "pl", langs: ["pl", "en", "vi", "fi"], day: "2026-12-24",
    openSundays: ["2026-12-06", "2026-12-13", "2026-12-20", "2027-01-31", "2027-03-21", "2027-04-25", "2027-06-27", "2027-08-29", "2027-12-05", "2027-12-12", "2027-12-19"],
  },
  DE: {
    id: "DE", food: REGIONS.DE, path: "germany", prefix: "de-", file: "de", langs: ["de", "en", "vi"], day: "2026-12-24",
    sundayRule: {
      de: "In Deutschland bleiben die meisten Läden an Sonntagen und gesetzlichen Feiertagen geschlossen. Ausnahmen gibt es zum Beispiel an Bahnhöfen. Welche Feiertage gelten, hängt vom Bundesland ab.",
      en: "In Germany most shops stay closed on Sundays and public holidays. There are exceptions, for example at railway stations. Which holidays apply depends on the state.",
      vi: "Ở Đức, phần lớn cửa hàng nghỉ Chủ nhật và ngày lễ. Một số nơi vẫn được mở, ví dụ ở nhà ga. Mỗi bang có ngày lễ riêng.",
    },
  },
  AU: {
    id: "AU", food: REGIONS.AU, path: "australia", prefix: "au-", file: "au", langs: ["en", "vi"], day: "2026-12-25", lazyPins: true,
    sundayRule: {
      en: "Most Asian grocery stores in Australia open on Sundays, some with shorter hours. Public holidays are different: larger shops have to close on days such as Good Friday and Christmas Day, while small shops may often open. The rules and some of the holidays depend on the state, so call before you go on a holiday.",
      vi: "Phần lớn siêu thị châu Á ở Úc mở cửa Chủ nhật, có nơi đóng sớm hơn. Ngày lễ thì khác: tiệm lớn phải nghỉ vào những ngày như Thứ Sáu Tuần Thánh và Giáng sinh, còn tiệm nhỏ thường vẫn được mở. Mỗi bang có quy định và một số ngày lễ riêng, nên bạn gọi trước khi đi vào ngày lễ.",
    },
    credits: [["Overture Maps", "https://overturemaps.org/"], ["Australian Bureau of Statistics (CC BY 4.0)", "https://www.abs.gov.au/"]],
    salons: {
      base: "/australia/nail-salons", langs: ["en", "vi"], label: { en: "Nail salons", vi: "Tiệm nail" },
      cities: AU_NAIL_CITIES,
    },
  },
  CZ: {
    id: "CZ", food: REGIONS.CZ, path: "czechia", prefix: "cz-", file: "cz", langs: ["cs", "en", "vi"], day: "2026-12-25",
    // Act 223/2016: shops over 200 m².
    sundayRule: {
      cs: "Zákon v Česku nedělní prodej nezakazuje, otevírací doba záleží na obchodě. Prodejny nad 200 m² ale musí mít zavřeno 1. ledna, na Velikonoční pondělí, 8. května, 28. září, 28. října, 25. a 26. prosince a 24. prosince od 12 hodin. Menší obchody a prodejny na nádražích a letištích mohou mít otevřeno.",
      en: "Czech law does not ban Sunday shopping, so it depends on the store. But shops larger than 200 m² must close on 1 January, Easter Monday, 8 May, 28 September, 28 October, 25 and 26 December, and from 12:00 on 24 December. Smaller shops and those at stations and airports may open.",
      vi: "Luật Séc không cấm bán hàng ngày Chủ nhật, nên tùy từng cửa hàng. Nhưng cửa hàng trên 200 m² phải nghỉ ngày 1/1, thứ Hai Phục sinh, 8/5, 28/9, 28/10, 25 và 26/12, và từ 12 giờ trưa ngày 24/12. Cửa hàng nhỏ hơn và cửa hàng ở nhà ga, sân bay được mở.",
    },
  },
};
export const SHOP_REGION_LIST = Object.values(SHOP_REGIONS);
export const shopRegionByPath = (path: string) => SHOP_REGION_LIST.find((r) => r.path && r.path === path) ?? null;
/** The country of a store, from its id. */
export const shopRegionOf = (id: string) => SHOP_REGION_LIST.find((r) => r.prefix && id.startsWith(r.prefix)) ?? SHOP_REGIONS.FI;
/** The page's language: the visitor's when the country's part is written in it, else English. */
export const shopLangIn = (locale: string, r: ShopRegion): Lang => r.langs.find((l) => l === locale) ?? "en";
export const shopBase = (r: ShopRegion) => (r.path ? `/asian-groceries/${r.path}` : "/asian-groceries");
