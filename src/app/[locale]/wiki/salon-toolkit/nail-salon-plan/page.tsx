import type { Metadata } from "next";
import { OpeningPlan } from "@/components/toolkit/opening-plan";
import { ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { PLAN_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { PLAN_CHECKED } from "@/lib/toolkit/plan";
import { PLAN_TEXT } from "@/lib/toolkit/plan-strings";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const x = PLAN_TEXT[toolkitLang(locale)];
  return toolkitMetadata(locale, PLAN_PATH, x.metaTitle, x.meta);
}

export default async function NailSalonPlanPage({ params }: Props) {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const x = PLAN_TEXT[lang];
  return (
    <ToolkitShell locale={locale} path={PLAN_PATH} name={x.name} title={x.title} lead={x.lead} date checkedOn={PLAN_CHECKED}>
      <OpeningPlan lang={lang} />
    </ToolkitShell>
  );
}
