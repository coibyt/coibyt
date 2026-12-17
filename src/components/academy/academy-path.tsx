import { AcademyHub } from "@/components/academy/academy-hub";
import { AcademyShareLinks } from "@/components/academy/academy-share-links";
import { AcademyBar } from "@/components/academy/shop/academy-bar";
import { bridgeCards, courseCards } from "@/lib/academy";
import { getPaid } from "@/lib/academy/access";
import { shopCourses } from "@/lib/academy/shop-server";
import { shopStrings } from "@/lib/academy/shop-strings";
import type { Audience } from "@/lib/academy/types";
import { localizedUrl } from "@/lib/seo";

/** The learning path with progress, badges and the certificate (/academy/lo-trinh, and the shared /academy?tab=… links). */
export async function AcademyPath({ locale, tab }: { locale: string; tab?: Audience }) {
  const s = shopStrings(locale);
  const [courses, config] = await Promise.all([shopCourses(locale), getPaid()]);
  return (
    <div className="overflow-x-clip bg-white">
      <AcademyBar courses={courses} locale={locale} mine={config.on} />
      <div className="container pb-16 pt-6 sm:pt-8">
        <h1 className="text-balance text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{s.pathTitle}</h1>
        <p className="mb-6 mt-1.5 max-w-2xl text-[15px] text-ink-700">{s.pathBody}</p>
        <AcademyHub courses={courseCards(locale)} bridge={bridgeCards(locale)} locale={locale} defaultAudience={tab} embedded />
        {/* Everyone can share the three tabs (owner, 2026-11-19). */}
        <AcademyShareLinks locale={locale} baseUrl={localizedUrl(locale, "/academy")} />
      </div>
    </div>
  );
}
