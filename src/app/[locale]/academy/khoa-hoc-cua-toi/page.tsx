import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { MyCourses, type MyCourse } from "@/components/academy/my-courses";
import { Link } from "@/i18n/navigation";
import { anyCourse, lessonsOfCourse, videoFor } from "@/lib/academy";
import { activatePaidCourse, activeGrants, getPaid } from "@/lib/academy/access";
import { courseImage } from "@/lib/academy/course-media";
import { courseSeoById } from "@/lib/academy/course-pages";
import { OFFER_IDS, covers } from "@/lib/academy/paid";
import { paidStrings } from "@/lib/academy/paid-strings";
import { pick } from "@/lib/academy/types";
import { getWheel } from "@/lib/wheel/server";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { title: `${paidStrings(locale).title} | VaraaAi`, robots: { index: false } };
}

/** "My courses": the signed-in learner's paid, won and given courses, gift codes, and buying. */
export default async function MyCoursesPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const q = await searchParams;
  const one = (k: string) => (typeof q[k] === "string" ? (q[k] as string) : "");
  const s = paidStrings(locale);
  const [config, wheel, session] = await Promise.all([getPaid(), getWheel(), auth()]);
  const admin = session?.user?.role === "ADMIN";
  if (!config.on && !wheel.on && !admin) notFound();
  const userId = session?.user?.id;
  const code = one("ma").slice(0, 40);
  const course = OFFER_IDS.includes(one("khoa")) ? one("khoa") : null;

  let paid: string | null = null;
  if (userId && one("paid")) paid = await activatePaidCourse(one("paid").slice(0, 120), userId).catch(() => "NOT_PAID");
  const grants = userId ? await activeGrants(userId) : [];
  const day = new Intl.DateTimeFormat("fi-FI", { timeZone: "Europe/Helsinki" });

  const courses: MyCourse[] = config.courses.map((c) => {
    // The grant that lasts longest is the one shown.
    const own = grants.filter((g) => covers(g.courseId, c.id)).sort((a, b) => (b.expiresAt?.getTime() ?? Infinity) - (a.expiresAt?.getTime() ?? Infinity))[0];
    const seo = courseSeoById(c.id);
    return {
      id: c.id,
      title: pick(anyCourse(c.id)!.title, locale),
      image: seo ? courseImage(seo.slug) : (videoFor(lessonsOfCourse(c.id)[0], locale)?.poster ?? ""),
      lessons: lessonsOfCourse(c.id).filter((l) => l.video).map((l) => l.slug),
      free: c.free,
      cents: c.cents,
      grant: own ? { source: own.source, until: own.expiresAt ? day.format(own.expiresAt) : null } : null,
    };
  });

  const back = `?callbackUrl=${encodeURIComponent(`/academy/khoa-hoc-cua-toi${code ? `?ma=${code}` : course ? `?khoa=${course}` : ""}`)}`;
  return (
    <div className="bg-mist-50/60">
      <div className="container max-w-5xl pb-20 pt-8 sm:pt-12">
        <h1 className="text-balance text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{s.title}</h1>
        <p className="mt-2 text-base text-ink-700">{s.intro}</p>
        {paid && paid !== "IGNORED" && <p className={`mt-5 rounded-2xl px-5 py-4 font-bold ${paid === "OPEN" ? "bg-emerald-50 text-emerald-900" : "bg-[#fbf4e2] text-ink-900"}`}>{paid === "OPEN" ? s.paid : s.paidWait}</p>}
        <div className="mt-8">
          {userId ? (
            <MyCourses courses={courses} bundleCents={config.bundleCents} notebookCents={config.notebookCents} sell={config.on && config.sell} locale={locale} initialCode={code} initialCourse={course} />
          ) : (
            <section className="max-w-xl rounded-3xl bg-[#2f2544] p-6 text-white sm:p-8">
              <h2 className="text-xl font-extrabold sm:text-2xl">{s.signInTitle}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#d9cdee]">{s.signInBody}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/auth/sign-in${back}`} className="inline-flex min-h-[48px] items-center rounded-full bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] px-6 font-extrabold text-[#2f2544]">
                  {s.signIn}
                </Link>
                <Link href={`/auth/sign-up${back}`} className="inline-flex min-h-[48px] items-center rounded-full px-6 font-bold ring-1 ring-white/40 hover:bg-white/10">
                  {s.signUp}
                </Link>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
