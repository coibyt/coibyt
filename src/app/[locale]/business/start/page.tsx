import type { Metadata } from "next";
import { ArrowRight, BookOpen, CheckCircle2, Mail } from "lucide-react";
import { auth } from "@/auth";
import { Link } from "@/i18n/navigation";
import { LessonCards } from "@/components/owner-start/lesson-cards";
import { EmailVerifyBanner } from "@/components/email-verify-banner";
import { PendingBanner } from "@/components/pending-banner";
import { openWaitingSalons } from "@/lib/approve-business";
import { START_DAYS, startLessons, startWeeks } from "@/lib/owner-start/lessons";
import { getsDailyVideos } from "@/lib/owner-start/setup";
import { startStrings } from "@/lib/owner-start/strings";
import { prisma } from "@/lib/prisma";
import { siteSerif } from "@/lib/site-fonts";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const S = startStrings((await params).locale);
  return { title: S.metaTitle, description: S.metaDescription, robots: { index: false, follow: true } };
}

/** The new salon owner's video series and guides: linked from the sign-up message and from every email of the series. */
export default async function OwnerStartPage({ params, searchParams }: { params: Params; searchParams: Promise<{ new?: string }> }) {
  const { locale } = await params;
  const isNew = (await searchParams).new === "1";
  const S = startStrings(locale);
  const session = await auth();
  if (session?.user) await openWaitingSalons(session.user.id);
  const [salon, user, daily] = session?.user
    ? await Promise.all([
        prisma.business.findFirst({ where: { ownerId: session.user.id }, orderBy: { createdAt: "asc" }, select: { status: true } }),
        prisma.user.findUnique({ where: { id: session.user.id }, select: { email: true, emailVerified: true } }),
        getsDailyVideos(session.user.id),
      ])
    : [null, null, false];
  const waiting = !!salon && salon.status !== "APPROVED";
  const weeks = startWeeks(locale);
  const minutes = Math.round(startLessons(locale).reduce((n, l) => n + l.seconds, 0) / 60);

  return (
    <div className={`${siteSerif.variable} bg-[#faf8f4] pb-20`}>
      <header className="bg-[#1a1326] text-white">
        <div className="container max-w-5xl py-12 sm:py-16">
          {isNew && salon ? (
            <p className="mb-5 flex items-start gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-[#e8d3a6]/40">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#e8d3a6]" />
              <span>
                <span className="block font-bold">{S.done}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-white/80">{waiting ? null : S.doneReady}</span>
              </span>
            </p>
          ) : (
            <p className="text-sm font-bold text-[#e8d3a6]">{S.eyebrow}</p>
          )}
          <h1 className="mt-3 max-w-2xl text-balance font-serif text-3xl leading-tight sm:text-5xl">{S.title}</h1>
          <p className="mt-4 max-w-xl text-white/75">{S.intro(START_DAYS, minutes)}</p>
          {salon?.status === "APPROVED" && (
            <Link href="/business/dashboard" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d9b25c] to-[#b9852d] px-6 py-3.5 font-bold text-white">
              {S.dashboard}
              <ArrowRight className="h-5 w-5" />
            </Link>
          )}
        </div>
      </header>

      <div className="container max-w-5xl">
        {salon?.status === "APPROVED" && user && !user.emailVerified && <EmailVerifyBanner locale={locale} email={user.email} className="mt-8" />}
        {waiting && (
          <div className="mt-8">
            <PendingBanner status={salon!.status} emailVerified={!!user?.emailVerified} />
          </div>
        )}
        {salon && daily && (
          <p className="mt-8 flex gap-3 rounded-2xl border border-[#e8d3a6] bg-white p-4 text-sm leading-relaxed text-ink-700">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#b08a3e]" />
            {S.daily}
          </p>
        )}
        {weeks.map((lessons, i) => (
          <section key={i} className="mt-12">
            <h2 className="mb-5 font-serif text-2xl text-ink-900 sm:text-3xl">{S.weeks[i]}</h2>
            <LessonCards lessons={lessons} S={S} />
          </section>
        ))}
        <section className="mt-14">
          <h2 className="mb-5 font-serif text-2xl text-ink-900 sm:text-3xl">{S.docs}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {S.docList.map(([title, body, href]) => (
              <li key={href}>
                <Link href={href} className="flex h-full items-start gap-4 rounded-2xl border border-[#eadfc8] bg-white p-5 transition hover:border-[#d9bd84]">
                  <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                  <span>
                    <span className="block font-bold text-ink-900">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-500">{body}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
