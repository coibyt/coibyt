import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { GuideSwitch } from "@/components/guide-switch";
import { ImportListPage, importLead, importTitle } from "@/components/imports/list-page";
import { loadImports } from "@/lib/imports/data";
import { importMeta } from "@/lib/imports/meta";
import { IMPORT_BASE, importLang } from "@/lib/imports/types";

export const revalidate = 3600;
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = importLang((await params).locale);
  return importMeta({ title: importTitle(undefined, lang), description: importLead(undefined, await loadImports(), lang), path: IMPORT_BASE, lang });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <GuideSwitch on="shops" region="VN" locale={importLang(locale)} />
      <ImportListPage lang={importLang(locale)} />
    </>
  );
}
