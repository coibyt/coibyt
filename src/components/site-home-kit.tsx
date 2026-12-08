import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { formatMoney } from "@/lib/money";
import { offerPageStrings } from "@/lib/offers/strings";
import { Stars } from "@/components/site-shell";
import { Reveal } from "@/components/site-reveal";
import { OfferCountdown } from "@/components/offers/offer-countdown";
import type { SereneHomeProps } from "@/components/site-serene-home";

/** Shared pieces of the template-library home designs (Gloss, Barber, Zen,
 * Orient, Studio, Playful). Each design brings its own hero, menu and
 * gallery; offers and reviews only change their dress through `tone`. */

export type Tone = {
  /** Card corners, e.g. "rounded-[2rem]". */
  radius: string;
  /** Extra classes on each card. */
  card?: string;
  /** Big discount number. */
  pct?: string;
  /** Title text. */
  title?: string;
};

export function HomeOffers({ p, tone }: { p: SereneHomeProps; tone: Tone }) {
  const os = offerPageStrings(p.locale);
  if (p.offers.length === 0) return null;
  return (
    <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
      {p.offers.slice(0, 3).map((o, i) => (
        <Reveal key={o.slug} delay={i * 100} className="w-[82%] shrink-0 snap-center md:w-auto">
          <a href={`/site/${p.slug}/o/${o.slug}?locale=${p.locale}`} className={`group flex h-full flex-col overflow-hidden border border-lp-line bg-lp-card ${tone.radius} ${tone.card ?? ""}`}>
            <div className="relative aspect-[4/3] overflow-hidden bg-lp-surface">
              {o.image && <Image src={o.image} alt="" fill sizes="(min-width: 768px) 30vw, 82vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-110" />}
              {o.pct > 0 && <span className={`absolute left-4 top-4 rounded-full bg-lp-accent px-3 py-1 text-sm font-extrabold text-lp-accent-ink ${tone.pct ?? ""}`}>-{o.pct}%</span>}
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className={`text-lg font-bold leading-snug text-lp-ink ${tone.title ?? ""}`}>{o.title}</h3>
              {o.offerCents !== null && o.priceCents !== null && (
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="text-xl font-extrabold text-lp-accent">{formatMoney(o.offerCents, o.currency, p.locale)}</span>
                  {o.pct > 0 && <span className="text-sm text-lp-muted line-through">{formatMoney(o.priceCents, o.currency, p.locale)}</span>}
                </p>
              )}
              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                {o.endsAt ? (
                  <span className="flex items-center gap-1.5 text-xs text-lp-muted">
                    <Clock className="h-3.5 w-3.5" />
                    <OfferCountdown endsAt={o.endsAt} labels={os} size="sm" />
                  </span>
                ) : (
                  <span />
                )}
                <ArrowUpRight className="h-5 w-5 shrink-0 text-lp-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function HomeReviews({ p, tone }: { p: SereneHomeProps; tone: Tone }) {
  if (!p.reviews.enabled || p.reviews.items.length === 0) return null;
  return (
    <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none]">
      {p.reviews.items.map((r) => (
        <figure key={r.id} className={`flex w-[85%] shrink-0 snap-start flex-col border border-lp-line bg-lp-card p-7 sm:w-[26rem] ${tone.radius} ${tone.card ?? ""}`}>
          <Stars rating={r.rating} size="h-4 w-4" />
          <blockquote className="mt-4 flex-1 leading-relaxed text-lp-ink">{r.comment}</blockquote>
          <figcaption className="mt-6 text-sm font-bold text-lp-muted">{r.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Splits a title so its last word(s) can take an accent. */
export function splitTitle(text: string, tailWords = 1): [string, string] {
  const words = text.trim().split(/\s+/);
  if (words.length <= tailWords) return ["", text];
  return [words.slice(0, -tailWords).join(" "), words.slice(-tailWords).join(" ")];
}
