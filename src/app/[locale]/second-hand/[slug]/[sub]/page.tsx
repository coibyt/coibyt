import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { FleaProfile } from "@/components/flea/flea-profile";
import { loadFleas, fleaIndexable } from "@/lib/flea/data";
import { KINDS, cityName } from "@/lib/flea/names";
import { fleaName, fleaPath } from "@/lib/flea/types";
import { foodMeta } from "@/lib/restaurants/meta";
import { foodLang } from "@/lib/restaurants/types";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; slug: string; sub: string }> };

/** /second-hand/<town>/<place> */
const find = async (city: string, slug: string) => (await loadFleas()).find((p) => p.city === city && p.slug === slug) ?? null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, sub } = await params;
  const lang = foodLang(locale);
  const p = await find(slug, sub);
  if (!p) return {};
  const what = `${KINDS[p.kind].name[lang]}, ${cityName(p.city)}`;
  const end = { vi: "Giờ mở cửa, đồ có bán, đường đi và đánh giá.", en: "Opening hours, what it sells, directions and reviews.", fi: "Aukioloajat, valikoima, reittiohjeet ja arvostelut." }[lang];
  return foodMeta({ title: `${fleaName(p)}: ${what}`, description: p.story?.[lang] ?? `${fleaName(p)}, ${what}${p.address ? `, ${p.address}` : ""}. ${end}`, path: fleaPath(p), lang, index: fleaIndexable(p) });
}

export default async function Page({ params }: Props) {
  const { locale, slug, sub } = await params;
  setRequestLocale(locale);
  const p = await find(slug, sub);
  if (!p) notFound();
  return <FleaProfile p={p} lang={foodLang(locale)} />;
}
