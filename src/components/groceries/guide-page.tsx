import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GroceryListPage } from "@/components/groceries/list-page";
import { MarketPage } from "@/components/groceries/market-page";
import { StoreProfile } from "@/components/groceries/store-profile";
import { findShopPage } from "@/lib/groceries/route";

/** Any page of the Asian grocery guide, from its address (lib/groceries/route.ts). */
export async function ShopGuidePage({ locale, parts }: { locale: string; parts: string[] }) {
  setRequestLocale(locale);
  const f = await findShopPage(locale, parts);
  if (!f) notFound();
  if (f.kind === "store") return <StoreProfile p={f.store} lang={f.lang} />;
  if (f.kind === "market") return <MarketPage m={f.market} lang={f.lang} />;
  return <GroceryListPage region={f.region} city={f.city} suburb={f.suburb} lang={f.lang} />;
}
