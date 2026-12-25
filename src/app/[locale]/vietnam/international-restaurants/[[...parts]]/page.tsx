import type { Metadata } from "next";
import { GuidePage } from "@/components/restaurants/guide-page";
import { REGIONS } from "@/lib/restaurants/regions";
import { pageMeta } from "@/lib/restaurants/route";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; parts?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, parts = [] } = await params;
  return pageMeta(locale, parts, REGIONS.VN);
}

/** Foreign food in Vietnam (lib/restaurants/vietnam.ts); lib/restaurants/route.ts tells what each address shows. */
export default async function Page({ params }: Props) {
  const { locale, parts = [] } = await params;
  return <GuidePage locale={locale} parts={parts} region={REGIONS.VN} />;
}
