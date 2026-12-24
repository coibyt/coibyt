import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GroceryListPage, groceryLead, groceryTitle } from "@/components/groceries/list-page";
import { cityStores, loadStores } from "@/lib/groceries/data";
import { SHOP_BASE } from "@/lib/groceries/types";
import { foodMeta } from "@/lib/restaurants/meta";
import { foodLang } from "@/lib/restaurants/types";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; slug: string }> };

/** /asian-groceries/<town>, for towns with enough stores */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang = foodLang(locale);
  const stores = cityStores(await loadStores(), slug);
  if (!stores) return {};
  return foodMeta({ title: groceryTitle(slug, lang), description: groceryLead(slug, stores, lang), path: `${SHOP_BASE}/${slug}`, lang });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!cityStores(await loadStores(), slug)) notFound();
  return <GroceryListPage city={slug} lang={foodLang(locale)} />;
}
