import type { Metadata } from "next";
import { PremisesTool } from "@/components/toolkit/premises-tool";
import { ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { PREMISES_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { PREMISES_CHECKED } from "@/lib/toolkit/premises";
import { PREMISES_TEXT } from "@/lib/toolkit/premises-strings";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const x = PREMISES_TEXT[toolkitLang(locale)];
  return toolkitMetadata(locale, PREMISES_PATH, x.metaTitle, x.meta);
}

export default async function PremisesPage({ params }: Props) {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const x = PREMISES_TEXT[lang];
  return (
    <ToolkitShell locale={locale} path={PREMISES_PATH} name={x.name} title={x.title} lead={x.lead} date checkedOn={PREMISES_CHECKED}>
      <PremisesTool lang={lang} />
    </ToolkitShell>
  );
}
