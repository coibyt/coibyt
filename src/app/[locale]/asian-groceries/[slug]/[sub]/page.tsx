import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { StoreProfile } from "@/components/groceries/store-profile";
import { loadStores, storeIndexable } from "@/lib/groceries/data";
import { cityName, inCity } from "@/lib/groceries/names";
import { storeName, storePath } from "@/lib/groceries/types";
import { foodMeta } from "@/lib/restaurants/meta";
import { foodLang } from "@/lib/restaurants/types";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; slug: string; sub: string }> };

/** /asian-groceries/<town>/<store> */
const find = async (city: string, slug: string) => (await loadStores()).find((p) => p.city === city && p.slug === slug) ?? null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, sub } = await params;
  const lang = foodLang(locale);
  const p = await find(slug, sub);
  if (!p) return {};
  const what = { vi: `siêu thị châu Á ${inCity(p.city, lang)}`, en: `Asian grocery store ${inCity(p.city, lang)}`, fi: `aasialainen ruokakauppa, ${cityName(p.city)}` }[lang];
  const end = { vi: "Giờ mở cửa, hàng có bán, đường đi và đánh giá.", en: "Opening hours, goods, directions and reviews.", fi: "Aukioloajat, valikoima, reittiohjeet ja arvostelut." }[lang];
  return foodMeta({ title: `${storeName(p)}: ${what}`, description: p.story?.[lang] ?? `${storeName(p)}, ${what}${p.address ? `, ${p.address}` : ""}. ${end}`, path: storePath(p), lang, index: storeIndexable(p) });
}

export default async function Page({ params }: Props) {
  const { locale, slug, sub } = await params;
  setRequestLocale(locale);
  const p = await find(slug, sub);
  if (!p) notFound();
  return <StoreProfile p={p} lang={foodLang(locale)} />;
}
