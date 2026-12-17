import type { Metadata } from "next";
import { AcademyPath } from "@/components/academy/academy-path";
import { shopStrings } from "@/lib/academy/shop-strings";
import { alternatesFor } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export const revalidate = 600;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const s = shopStrings(locale);
  return { title: `${s.pathTitle} | VaraaAi`, description: s.pathBody, alternates: alternatesFor("/academy/lo-trinh", locale) };
}

export default async function LearningPathPage({ params }: { params: Params }) {
  const { locale } = await params;
  return <AcademyPath locale={locale} />;
}
