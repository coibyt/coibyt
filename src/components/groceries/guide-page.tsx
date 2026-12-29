import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GuideSwitch } from "@/components/guide-switch";
import { GroceryListPage } from "@/components/groceries/list-page";
import { MarketPage } from "@/components/groceries/market-page";
import { StoreProfile } from "@/components/groceries/store-profile";
import { findShopPage } from "@/lib/groceries/route";

/** Any page of the Asian grocery guide, from its address (lib/groceries/route.ts). */
export async function ShopGuidePage({ locale, parts }: { locale: string; parts: string[] }) {
  setRequestLocale(locale);
  const f = await findShopPage(locale, parts);
  if (!f) notFound();
  const city = f.kind === "store" ? f.store.city : f.kind === "market" ? f.market.city : f.city;
  return (
    <>
      <GuideSwitch on="shops" region={f.region.food} city={city} locale={f.lang} />
      {f.kind === "store" ? (
        <StoreProfile p={f.store} lang={f.lang} />
      ) : f.kind === "market" ? (
        <MarketPage m={f.market} lang={f.lang} />
      ) : (
        <GroceryListPage region={f.region} city={f.city} suburb={f.suburb} lang={f.lang} />
      )}
    </>
  );
}
