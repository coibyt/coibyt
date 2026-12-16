import { Lock as LockIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Lock } from "@/lib/academy/access";
import { paidStrings } from "@/lib/academy/paid-strings";

/** Shown in place of a locked lesson or the rest of a locked article: what it costs and how to open it. */
export function LockedPanel({ lock, locale, kind, path }: { lock: Lock; locale: string; kind: "lesson" | "article"; path: string }) {
  const s = paidStrings(locale);
  const buy = `/academy/khoa-hoc-cua-toi?khoa=${lock.courseId}`;
  return (
    <section className="relative rounded-3xl bg-[#2f2544] px-5 py-9 text-center text-white shadow-[0_40px_80px_-30px_rgba(31,24,45,0.85)] ring-1 ring-[#e8d3a6]/40 sm:px-10 sm:py-12">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] text-[#2f2544]">
        <LockIcon className="h-6 w-6" aria-hidden />
      </span>
      <h2 className="mt-4 text-balance text-xl font-extrabold leading-tight sm:text-2xl">{s.lockTitle}</h2>
      <p className="mx-auto mt-2 max-w-[52ch] text-[15px] leading-relaxed text-[#d9cdee]">{kind === "lesson" ? s.lockLesson(lock.free) : s.lockArticle}</p>
      <div className="mx-auto mt-6 flex max-w-md flex-col gap-3">
        {lock.price && (
          <Link href={`${buy}#mua`} className="flex min-h-[50px] items-center justify-center rounded-full bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] px-6 py-3 text-base font-extrabold text-[#2f2544] transition hover:brightness-105">
            {s.lockCta(lock.price)}
          </Link>
        )}
        <Link
          href={buy}
          className={`flex min-h-[48px] items-center justify-center rounded-full px-6 font-bold transition ${lock.price ? "text-white ring-1 ring-white/40 hover:bg-white/10" : "bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] text-[#2f2544]"}`}
        >
          {s.lockCode}
        </Link>
      </div>
      {lock.notebook && <p className="mt-4 text-sm font-semibold text-[#e8d3a6]">{s.lockNotebook(lock.notebook)}</p>}
      {lock.bundle && <p className={lock.notebook ? "mt-1 text-sm font-semibold text-[#e8d3a6]" : "mt-4 text-sm font-semibold text-[#e8d3a6]"}>{s.lockBundle(lock.bundle)}</p>}
      {lock.price && <p className="mt-1 text-sm text-[#d9cdee]">{s.onceNote}</p>}
      {!lock.signedIn && (
        <Link href={`/auth/sign-in?callbackUrl=${encodeURIComponent(path)}`} className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-white underline underline-offset-4">
          {s.lockSignIn}
        </Link>
      )}
    </section>
  );
}
