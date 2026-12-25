import { ArrowRight, Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LessonCards } from "@/components/owner-start/lesson-cards";
import { START_DAYS, startLessons } from "@/lib/owner-start/lessons";
import { startStrings } from "@/lib/owner-start/strings";

/** Under "check your email" right after sign-up: the first videos and the way to all of them. */
export function SignedUpVideos({ locale, daily }: { locale: string; daily: boolean }) {
  const S = startStrings(locale);
  return (
    <section className="mt-6 rounded-3xl border border-[#e8d3a6] bg-[#fdfaf3] p-5 sm:p-6">
      <h2 className="text-lg font-bold text-ink-900">{S.first}</h2>
      <div className="mt-4">
        <LessonCards lessons={startLessons(locale).slice(0, 3)} S={S} compact />
      </div>
      <Link href="/business/start" className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-3.5 text-center font-bold text-white transition hover:bg-primary-700">
        {S.all(START_DAYS)}
        <ArrowRight className="h-5 w-5 shrink-0" />
      </Link>
      {daily && (
        <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-ink-500">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#b08a3e]" />
          {S.daily(START_DAYS)}
        </p>
      )}
    </section>
  );
}
