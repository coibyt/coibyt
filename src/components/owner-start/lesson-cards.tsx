import { Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { clock, type StartLesson } from "@/lib/owner-start/lessons";
import type { StartStrings } from "@/lib/owner-start/strings";

/** How-to videos: picture, length, title. Rows on a phone, cards on wider
 * screens (rows everywhere when compact). Each opens its Academy lesson. */
export function LessonCards({ lessons, S, compact = false }: { lessons: StartLesson[]; S: StartStrings; compact?: boolean }) {
  return (
    <ul className={compact ? "space-y-3" : "grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"}>
      {lessons.map((l) => (
        <li key={l.slug}>
          <Link
            href={`/academy/${l.slug}`}
            className={`group flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-[#eadfc8] bg-white p-3 text-left transition hover:border-[#d9bd84] hover:shadow-[0_18px_40px_-28px_rgba(31,24,45,0.6)] ${compact ? "" : "sm:flex-col sm:items-stretch sm:gap-0 sm:p-0"}`}
          >
            <span className={`relative block aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-[#1a1326] ${compact ? "sm:w-40" : "sm:w-full sm:rounded-none"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-[#1a1326]/90 py-1 pl-1.5 pr-2 text-xs font-semibold tabular-nums text-white">
                <Play className="h-3 w-3 fill-current" />
                {clock(l.seconds)}
              </span>
            </span>
            <span className={`block min-w-0 flex-1 ${compact ? "" : "sm:p-4"}`}>
              <span className="block text-xs font-bold text-[#8a6a2c]">{S.video(l.day)}</span>
              <span className="mt-0.5 block font-bold leading-snug text-ink-900">{l.title}</span>
              {!compact && <span className="mt-1.5 hidden text-sm leading-relaxed text-ink-500 sm:block">{l.summary}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
