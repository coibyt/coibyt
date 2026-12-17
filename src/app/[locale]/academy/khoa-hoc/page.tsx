import type { Metadata } from "next";
import { Suspense } from "react";
import { AcademyBar } from "@/components/academy/shop/academy-bar";
import { CourseList } from "@/components/academy/shop/course-list";
import { getPaid } from "@/lib/academy/access";
import { academyMainImage } from "@/lib/academy/og";
import { shopCourses } from "@/lib/academy/shop-server";
import { shopStrings } from "@/lib/academy/shop-strings";
import { alternatesFor, localizedUrl } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export const revalidate = 600;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const s = shopStrings(locale);
  const title = `${s.listTitle} | ${s.academy}`;
  return {
    title,
    description: s.listMeta,
    alternates: alternatesFor("/academy/khoa-hoc", locale),
    openGraph: { title, description: s.listMeta, url: localizedUrl(locale, "/academy/khoa-hoc"), siteName: "VaraaAi", type: "website", images: [academyMainImage(locale, title)] },
  };
}

/** Every course of the Academy in one list, with search, filters and sorting. */
export default async function CourseListPage({ params }: { params: Params }) {
  const { locale } = await params;
  const [courses, config] = await Promise.all([shopCourses(locale), getPaid()]);
  return (
    <div className="bg-white">
      <AcademyBar courses={courses} locale={locale} mine={config.on} />
      <Suspense fallback={<div className="min-h-screen" />}>
        <CourseList courses={courses} locale={locale} />
      </Suspense>
    </div>
  );
}
