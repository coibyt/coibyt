import { BookingFrame } from "@/components/claims/booking-frame";
import { TrackLink } from "@/components/listings/track-link";
import type { LinkedSalon } from "@/lib/claims/public";
import type { ClaimStrings } from "@/lib/claims/strings";

/** The VaraaAi booking page of the salon its confirmed owner has: services, prices and free times, right here. */
export function LinkedSalonBooking({ listingId, salon, title, lang, t }: { listingId: string; salon: LinkedSalon; title: string; lang: string; t: ClaimStrings["page"] }) {
  return (
    <section id="varaus" className="scroll-mt-20">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{title}</h2>
      <div className="mt-4 overflow-hidden rounded-3xl border border-[#e8d3a6] bg-white shadow-sm">
        <BookingFrame src={`/embed/${salon.slug}?locale=${lang}`} title={title} />
      </div>
      <TrackLink href={`${lang === "vi" ? "" : `/${lang}`}/b/${salon.slug}`} event={`out:${listingId}`} className="mt-3 inline-flex min-h-[44px] items-center text-sm font-semibold text-primary-700 hover:underline">
        {t.all} ({salon.services.length}) →
      </TrackLink>
    </section>
  );
}
