import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { RestaurantListPage, inScope, listLead, listTitle, scopePath } from "@/components/restaurants/list-page";
import { MIN_LIST, loadPlaces } from "@/lib/restaurants/data";
import { foodMeta } from "@/lib/restaurants/meta";
import { COUNTRIES, isCity } from "@/lib/restaurants/names";
import { foodLang } from "@/lib/restaurants/types";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; slug: string }> };

/** /asian-restaurants/buffet, /asian-restaurants/<country> or /asian-restaurants/<city> */
const scopeOf = (slug: string) => (slug === "buffet" ? { buffet: true } : Object.hasOwn(COUNTRIES, slug) ? { country: slug } : isCity(slug) ? { city: slug } : null);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang = foodLang(locale);
  const scope = scopeOf(slug);
  if (!scope) return {};
  const places = (await loadPlaces()).filter((p) => inScope(p, scope));
  return foodMeta({ title: listTitle(scope, lang), description: listLead(scope, places, lang), path: scopePath(scope), lang, index: places.length >= MIN_LIST });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const scope = scopeOf(slug);
  if (!scope || !(await loadPlaces()).some((p) => inScope(p, scope))) notFound();
  return <RestaurantListPage scope={scope} lang={foodLang(locale)} />;
}
