import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { RestaurantListPage } from "@/components/restaurants/list-page";
import { RestaurantProfile } from "@/components/restaurants/restaurant-profile";
import { findPage } from "@/lib/restaurants/route";

/** Any page of the Asian restaurant guide, from its address (lib/restaurants/route.ts). */
export async function GuidePage({ locale, parts }: { locale: string; parts: string[] }) {
  setRequestLocale(locale);
  const f = await findPage(locale, parts);
  if (!f) notFound();
  return f.scope ? <RestaurantListPage scope={f.scope} lang={f.lang} /> : <RestaurantProfile p={f.place} lang={f.lang} />;
}
