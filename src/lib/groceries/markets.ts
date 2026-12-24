// Big markets and trade centres with a page of their own, /asian-groceries/<country>/<slug>, next to the towns
// (so a slug must not be a town's). A store names its market in `market`. Texts: only from the listed sources.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import type { ShopRegionId } from "./regions";
import { CZ_MARKETS } from "./markets-cs";
import { DE_MARKETS } from "./markets-de";
import { PL_MARKETS } from "./markets-pl";
import type { Lang, ShopText } from "./types";

export interface Market {
  slug: string;
  region: ShopRegionId;
  /** Slug of the municipality. */
  city: string;
  name: string;
  title: ShopText;
  lead: ShopText;
  address: string;
  lat: number;
  lng: number;
  /** [part of the market, its hours in words] */
  hours?: [ShopText, ShopText][];
  text: Partial<Record<Lang, { sections: ArticleSection[]; faq: ArticleFaq[] }>>;
  sources: string[];
  checked: string;
}

export const MARKETS: Market[] = [...PL_MARKETS, ...DE_MARKETS, ...CZ_MARKETS];
export const marketsOf = (region: ShopRegionId) => MARKETS.filter((m) => m.region === region);
