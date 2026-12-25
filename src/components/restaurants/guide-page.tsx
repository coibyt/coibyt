import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { RestaurantListPage } from "@/components/restaurants/list-page";
import { RestaurantProfile } from "@/components/restaurants/restaurant-profile";
import type { Region } from "@/lib/restaurants/regions";
import { findPage } from "@/lib/restaurants/route";

/** Any page of the Asian restaurant guide, from its address (lib/restaurants/route.ts). */
export async function GuidePage({ locale, parts, region }: { locale: string; parts: string[]; region?: Region }) {
  setRequestLocale(locale);
  const f = await findPage(locale, parts, region);
  if (!f) notFound();
  return f.scope ? <RestaurantListPage scope={f.scope} lang={f.lang} /> : <RestaurantProfile p={f.place} lang={f.lang} />;
}
