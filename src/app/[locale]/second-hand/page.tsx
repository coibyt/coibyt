import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FleaListPage, fleaLead, fleaTitle } from "@/components/flea/list-page";
import { loadFleas } from "@/lib/flea/data";
import { FLEA_BASE } from "@/lib/flea/types";
import { foodMeta } from "@/lib/restaurants/meta";
import { foodLang } from "@/lib/restaurants/types";

export const revalidate = 3600;
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = foodLang((await params).locale);
  return foodMeta({ title: fleaTitle(undefined, lang), description: fleaLead(undefined, await loadFleas(), lang), path: FLEA_BASE, lang });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <FleaListPage lang={foodLang(locale)} />;
}
