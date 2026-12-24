import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { GroceryListPage, groceryLead, groceryTitle } from "@/components/groceries/list-page";
import { loadStores } from "@/lib/groceries/data";
import { SHOP_BASE } from "@/lib/groceries/types";
import { foodMeta } from "@/lib/restaurants/meta";
import { foodLang } from "@/lib/restaurants/types";

export const revalidate = 3600;
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = foodLang((await params).locale);
  return foodMeta({ title: groceryTitle(undefined, lang), description: groceryLead(undefined, await loadStores(), lang), path: SHOP_BASE, lang });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GroceryListPage lang={foodLang(locale)} />;
}
