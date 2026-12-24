import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { RestaurantListPage, inScope, listLead, listTitle, scopePath } from "@/components/restaurants/list-page";
import { RestaurantProfile } from "@/components/restaurants/restaurant-profile";
import { MIN_LIST, indexable, loadPlaces } from "@/lib/restaurants/data";
import { foodMeta } from "@/lib/restaurants/meta";
import { COUNTRIES, cityName, cuisine } from "@/lib/restaurants/names";
import { foodLang, placePath } from "@/lib/restaurants/types";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; slug: string; sub: string }> };

/** /asian-restaurants/<country or "buffet">/<city> (a list) or /asian-restaurants/<city>/<restaurant> */
async function find(slug: string, sub: string) {
  const all = await loadPlaces();
  if (slug !== "buffet" && !Object.hasOwn(COUNTRIES, slug)) return { place: all.find((p) => p.city === slug && p.slug === sub) ?? null, scope: null, places: [] };
  const scope = slug === "buffet" ? { buffet: true, city: sub } : { country: slug, city: sub };
  const places = all.filter((p) => inScope(p, scope));
  return { place: null, scope: places.length ? scope : null, places };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, sub } = await params;
  const lang = foodLang(locale);
  const { place: p, scope, places } = await find(slug, sub);
  if (scope) return foodMeta({ title: listTitle(scope, lang), description: listLead(scope, places, lang), path: scopePath(scope), lang, index: places.length >= MIN_LIST });
  if (!p) return {};
  const kind = cuisine(p.countries, lang);
  const city = cityName(p.city);
  const what = { vi: `quán ăn ${kind} ở ${city}`, en: `${kind} restaurant in ${city}`, fi: `${kind} ravintola, ${city}` }[lang];
  const end = { vi: "Giờ mở cửa, món ăn, giá, đường đi và đánh giá.", en: "Opening hours, dishes, prices, directions and reviews.", fi: "Aukioloajat, ruoat, hinnat, reittiohjeet ja arvostelut." }[lang];
  return foodMeta({ title: `${p.name}: ${what}`, description: p.story?.[lang] ?? `${p.name}, ${what}${p.address ? `, ${p.address}` : ""}. ${end}`, path: placePath(p), lang, index: indexable(p) });
}

export default async function Page({ params }: Props) {
  const { locale, slug, sub } = await params;
  setRequestLocale(locale);
  const { place, scope } = await find(slug, sub);
  if (scope) return <RestaurantListPage scope={scope} lang={foodLang(locale)} />;
  if (!place) notFound();
  return <RestaurantProfile p={place} lang={foodLang(locale)} />;
}
