import type { Metadata } from "next";
import { GuidePage } from "@/components/restaurants/guide-page";
import { pageMeta } from "@/lib/restaurants/route";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; slug: string; sub: string; place: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, sub, place } = await params;
  return pageMeta(locale, [slug, sub, place]);
}

/** See lib/restaurants/route.ts for the addresses. */
export default async function Page({ params }: Props) {
  const { locale, slug, sub, place } = await params;
  return <GuidePage locale={locale} parts={[slug, sub, place]} />;
}
