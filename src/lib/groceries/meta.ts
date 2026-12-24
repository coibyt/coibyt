import { foodMeta } from "@/lib/restaurants/meta";
import type { ShopRegion } from "./regions";
import type { Lang } from "./types";

/** The restaurant guide's rules, with the languages of the country's grocery part. */
export const shopMeta = ({ region, ...o }: { title: string; description: string; path: string; lang: Lang; index?: boolean; region: ShopRegion }) =>
  foodMeta({ ...o, region: { ...region.food, langs: region.langs } });
