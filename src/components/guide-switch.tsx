import { ShoppingBasket, UtensilsCrossed } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cityStores, loadStores } from "@/lib/groceries/data";
import { SHOP_REGIONS, shopBase, type ShopRegion } from "@/lib/groceries/regions";
import { homeTabs } from "@/lib/home-restaurants";
import { CITIES } from "@/lib/imports/names";
import { IMPORT_BASE } from "@/lib/imports/types";
import { sumsOf } from "@/lib/restaurants/data";
import { REGIONS, type Region } from "@/lib/restaurants/regions";
import { regionBase } from "@/lib/restaurants/types";

/** The grocery guide's page for a country and town of the restaurant guide. Where the country has no stores: the list of countries. */
async function shopsAt(region: Region, city?: string) {
  if (region.id === "VN") return city && Object.hasOwn(CITIES, city) ? `${IMPORT_BASE}/${city}` : IMPORT_BASE;
  const shops: ShopRegion | undefined = (SHOP_REGIONS as Partial<Record<string, ShopRegion>>)[region.id];
  const all = shops ? await loadStores(shops) : [];
  if (!shops || !all.length) return "/asian-groceries#countries";
  return city && cityStores(all, city) ? `${shopBase(shops)}/${city}` : shopBase(shops);
}
async function foodAt(region: Region, city?: string) {
  return city && (await sumsOf(region)).cities[city] ? `${regionBase(region)}/${city}` : regionBase(region);
}

/** "Restaurants | Groceries" on top of every page of the two guides (owner, 2026-12-29). It stays under the
 * menu while scrolling and leads to the same country, and the same town where the other guide has it. */
export async function GuideSwitch({ on, region, city, locale }: { on: "food" | "shops"; region: Region | "VN"; city?: string; locale: string }) {
  const r = region === "VN" ? REGIONS.VN : region;
  const t = homeTabs(locale);
  const [food, shops] = await Promise.all([foodAt(r, on === "food" ? undefined : city), shopsAt(r, on === "shops" ? undefined : city)]);
  const tab = (active: boolean) =>
    `flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-2 text-[15px] font-bold transition ${active ? "bg-[#e8d3a6] text-primary-900" : "text-white ring-1 ring-inset ring-[#e8d3a6]/40 hover:bg-white/10"}`;
  return (
    <nav aria-label={t.label} className="sticky top-16 z-30 border-b border-white/10 bg-primary-900">
      <div className="container flex gap-2 py-2 sm:justify-center [&>a]:sm:max-w-[16rem]">
        <Link href={food} aria-current={on === "food" ? "true" : undefined} className={tab(on === "food")}>
          <UtensilsCrossed className="h-[18px] w-[18px] shrink-0" aria-hidden /> {t.food}
        </Link>
        <Link href={shops} aria-current={on === "shops" ? "true" : undefined} className={tab(on === "shops")}>
          <ShoppingBasket className="h-[18px] w-[18px] shrink-0" aria-hidden /> {r.id === "VN" ? t.imports : t.shops}
        </Link>
      </div>
    </nav>
  );
}
