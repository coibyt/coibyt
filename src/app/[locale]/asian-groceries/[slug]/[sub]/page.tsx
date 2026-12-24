import type { Metadata } from "next";
import { ShopGuidePage } from "@/components/groceries/guide-page";
import { shopPageMeta } from "@/lib/groceries/route";

export const revalidate = 3600;
export const generateStaticParams = () => [];
type Props = { params: Promise<{ locale: string; slug: string; sub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, sub } = await params;
  return shopPageMeta(locale, [slug, sub]);
}

/** See lib/groceries/route.ts for the addresses. */
export default async function Page({ params }: Props) {
  const { locale, slug, sub } = await params;
  return <ShopGuidePage locale={locale} parts={[slug, sub]} />;
}
