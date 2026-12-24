import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { RestaurantListPage, listLead, listTitle } from "@/components/restaurants/list-page";
import { loadPlaces } from "@/lib/restaurants/data";
import { foodMeta } from "@/lib/restaurants/meta";
import { BASE, foodLang } from "@/lib/restaurants/types";

export const revalidate = 3600;
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = foodLang((await params).locale);
  return foodMeta({ title: listTitle({}, lang), description: listLead({}, await loadPlaces(), lang), path: BASE, lang });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <RestaurantListPage scope={{}} lang={foodLang(locale)} />;
}
