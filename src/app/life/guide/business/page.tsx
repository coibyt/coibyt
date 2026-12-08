import type { Metadata } from "next";
import { GuideView, guideMetadata } from "@/components/life/guide-view";
import { resolveLifeLocale } from "@/components/life/life-chrome";

type Props = { searchParams: Promise<{ locale?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return guideMetadata(await resolveLifeLocale(searchParams), "business");
}

export default async function LifeGuideBusiness({ searchParams }: Props) {
  return <GuideView locale={await resolveLifeLocale(searchParams)} audience="business" />;
}
