import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GuideSwitch } from "@/components/guide-switch";
import { ImportListPage, importLead, importTitle } from "@/components/imports/list-page";
import { cityImports } from "@/lib/imports/data";
import { importMeta } from "@/lib/imports/meta";
import { CITIES } from "@/lib/imports/names";
import { IMPORT_BASE, importLang, type CityId } from "@/lib/imports/types";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; city: string }> };
const isCity = (c: string): c is CityId => Object.hasOwn(CITIES, c);

/** /imported-goods/vietnam/<city> */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, city } = await params;
  if (!isCity(city)) return {};
  const lang = importLang(locale);
  return importMeta({ title: importTitle(city, lang), description: importLead(city, await cityImports(city), lang), path: `${IMPORT_BASE}/${city}`, lang });
}

export default async function Page({ params }: Props) {
  const { locale, city } = await params;
  setRequestLocale(locale);
  if (!isCity(city)) notFound();
  return (
    <>
      <GuideSwitch on="shops" region="VN" city={city} locale={importLang(locale)} />
      <ImportListPage city={city} lang={importLang(locale)} />
    </>
  );
}
