import { Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TrackLink } from "@/components/listings/track-link";
import type { LinkedSalon } from "@/lib/claims/public";
import type { ClaimStrings } from "@/lib/claims/strings";
import { formatServicePrice } from "@/lib/money";

const SHOWN = 8;

/** The VaraaAi salon its confirmed owner linked to a directory page: picture, services, prices, booking. */
export function LinkedSalonBooking({ listingId, salon, title, lang, t }: { listingId: string; salon: LinkedSalon; title: string; lang: string; t: ClaimStrings["page"] }) {
  const base = `${lang === "vi" ? "" : `/${lang}`}/b/${salon.slug}`;
  return (
    <section id="varaus" className="scroll-mt-20">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{title}</h2>
      <div className="mt-4 overflow-hidden rounded-3xl border border-[#e8d3a6] bg-white shadow-sm">
        {salon.coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- uploaded pictures and outside addresses, as on /b/…
          <img src={salon.coverUrl} alt={salon.name} loading="lazy" className="h-56 w-full object-cover sm:h-72" />
        )}
        <div className="p-5 sm:p-6">
          <h3 className="text-lg font-bold text-ink-900">{t.services}</h3>
          <ul className="mt-2 divide-y divide-ink-100">
            {salon.services.slice(0, SHOWN).map((s) => (
              <li key={s.id}>
                <Link href={`/b/${salon.slug}/book/${s.id}`} prefetch={false} className="flex min-h-[56px] items-center justify-between gap-4 py-3 hover:text-primary-700">
                  <span className="min-w-0 break-words font-semibold text-ink-900">
                    {s.name}
                    <span className="mt-0.5 flex items-center gap-1 text-sm font-normal text-ink-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden /> {t.minutes(s.durationMin)}
                    </span>
                  </span>
                  <span className="shrink-0 font-bold text-ink-900">{formatServicePrice(s.priceCents, s.currency, lang)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <TrackLink href={base} event={`out:${listingId}`} className="inline-flex min-h-[48px] items-center rounded-full bg-primary-600 px-7 font-bold text-white hover:bg-primary-700">
              {t.book}
            </TrackLink>
            {salon.services.length > SHOWN && (
              <a href={base} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary-700 hover:underline">
                {t.all} ({salon.services.length})
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
