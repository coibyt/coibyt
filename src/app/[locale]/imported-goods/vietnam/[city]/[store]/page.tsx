import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GuideSwitch } from "@/components/guide-switch";
import { ImportProfile } from "@/components/imports/profile";
import { findImport, importIndexable } from "@/lib/imports/data";
import { importMeta } from "@/lib/imports/meta";
import { CHAINS, CITIES, KINDS, areaName, importName } from "@/lib/imports/names";
import { importLang, importPath } from "@/lib/imports/types";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; city: string; store: string }> };

/** /imported-goods/vietnam/<city>/<store> */
const find = async (city: string, id: string) => {
  const p = await findImport(id);
  return p?.city === city ? p : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, city, store } = await params;
  const lang = importLang(locale);
  const p = await find(city, store);
  if (!p) return {};
  const title = `${importName(p)}: ${KINDS[CHAINS[p.chain].kind].name[lang]}, ${areaName(p.area, lang)}, ${CITIES[p.city].name[lang]}`;
  return importMeta({ title, description: `${importName(p)}, ${p.address.split("; ")[0]}. ${CHAINS[p.chain].story[lang]}`, path: importPath(p), lang, index: importIndexable(p) });
}

export default async function Page({ params }: Props) {
  const { locale, city, store } = await params;
  setRequestLocale(locale);
  const p = await find(city, store);
  if (!p) notFound();
  return (
    <>
      <GuideSwitch on="shops" region="VN" city={city} locale={importLang(locale)} />
      <ImportProfile p={p} lang={importLang(locale)} />
    </>
  );
}
