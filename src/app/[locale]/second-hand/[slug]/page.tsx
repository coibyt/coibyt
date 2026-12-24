import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { FleaListPage, fleaLead, fleaTitle } from "@/components/flea/list-page";
import { cityFleas, loadFleas } from "@/lib/flea/data";
import { FLEA_BASE } from "@/lib/flea/types";
import { foodMeta } from "@/lib/restaurants/meta";
import { foodLang } from "@/lib/restaurants/types";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; slug: string }> };

/** /second-hand/<town>, for towns with enough places */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang = foodLang(locale);
  const places = cityFleas(await loadFleas(), slug);
  if (!places) return {};
  return foodMeta({ title: fleaTitle(slug, lang), description: fleaLead(slug, places, lang), path: `${FLEA_BASE}/${slug}`, lang });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!cityFleas(await loadFleas(), slug)) notFound();
  return <FleaListPage city={slug} lang={foodLang(locale)} />;
}
