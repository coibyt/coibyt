import { ChevronRight } from "lucide-react";
import { formatMoney } from "@/lib/money";
import { siteThemeStyle } from "@/lib/site-theme";
import { MOJA_THEME, mojaAttrs, mojaPlace } from "@/lib/moja-brand";
import { MojaFilm } from "@/components/moja/moja-film";

type Money = { priceCents: number; currency: string };
type Words = {
  invite: string;
  off: (p: number) => string;
  offLine: string;
  code: string;
  codeNote: string;
  book: string;
  all: string;
  min: string;
  film: string;
  newOnly: string;
  pick: (n: number) => string;
};

/** A friend's invite to Moja Beauty in the look of mojabeauty.fi. Same content and links as the
 * common invite page (src/app/r). */
export function MojaInvite({
  w,
  locale,
  lead,
  friend,
  code,
  service,
  clip,
  film,
  branches,
  allHref,
}: {
  w: Words;
  locale: string;
  lead: string;
  friend: number;
  code: string;
  service: (Money & { name: string; durationMin: number; photo: string | null }) | null;
  /** The salon's own short clip, when it isn't one of the usual films. */
  clip: string | null;
  film: string | null;
  branches: { id: string; name: string; address: string; href: string; price: Money | null }[];
  allHref: string;
}) {
  const several = branches.length > 1;
  return (
    <main {...mojaAttrs(locale)} style={siteThemeStyle(MOJA_THEME)} className="min-h-screen bg-lp-bg pb-10">
      <header className="border-b border-lp-line">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- a small static logo */}
          <img src="/moja/wordmark.png" alt="Moja Beauty" width={186} height={19} className="h-[19px] w-auto" />
          <span className="text-sm">{w.invite}</span>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-9 px-5 pt-8 lg:grid-cols-2 lg:items-start lg:gap-16 lg:pt-14">
        <div className="moja-hero-film lg:sticky lg:top-10">
          {service?.photo || clip ? (
            <div className="moja-arch">
              <div className="moja-arch-in">
                {service?.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- the salon's own upload, served by our API
                  <img src={service.photo} alt={service.name} />
                ) : (
                  <video src={clip!} autoPlay muted loop playsInline preload="auto" aria-hidden />
                )}
              </div>
            </div>
          ) : (
            <MojaFilm name={/rips|kulm/i.test(service?.name ?? "") ? "lash-result2" : "nails-pink"} eager />
          )}
          {friend > 0 && (
            <div className="moja-seal">
              <span className="moja-seal-n !text-[1.65rem]">{w.off(friend)}</span>
              <span className="max-w-[108px] text-[.74rem] leading-tight">{w.offLine}</span>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h1 className="moja-h2">{service?.name ?? "Moja Beauty"}</h1>
          {service && service.durationMin > 0 && (
            <p className="mt-2">
              {service.durationMin} {w.min}
            </p>
          )}
          <p className="mt-4 text-lg leading-relaxed">{lead}</p>
          {film && (
            <a href={film} target="_blank" rel="noopener noreferrer" className="moja-link mt-4 inline-block">
              {w.film}
            </a>
          )}

          {code && (
            <div className="mt-7 border-y border-[#b08d57] py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span>{w.code}</span>
                <strong className="font-serif text-3xl font-medium !tracking-[0.08em] text-lp-ink">{code}</strong>
              </div>
              <p className="mt-1.5 text-sm text-lp-muted">{w.codeNote}</p>
            </div>
          )}

          {several ? (
            <>
              <h2 className="mt-8 font-serif text-2xl font-medium leading-tight text-lp-ink">{w.pick(branches.length)}</h2>
              <ul className="mt-4 space-y-3">
                {branches.map((b) => (
                  <li key={b.id}>
                    <a href={b.href} className="flex items-center gap-4 rounded-[22px] bg-lp-deep px-5 py-4 text-lp-deep-ink transition-colors hover:bg-[#451a33]">
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-2xl font-medium leading-tight text-white">{mojaPlace(b.name) || b.name}</span>
                        <span className="mt-1 block text-sm opacity-85">{b.address}</span>
                      </span>
                      {b.price && b.price.priceCents > 0 && <span className="shrink-0 font-serif text-xl text-white">{formatMoney(b.price.priceCents, b.price.currency, locale)}</span>}
                      <ChevronRight className="h-5 w-5 shrink-0 opacity-70" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <a href={branches[0]?.href ?? allHref} className="moja-btn mt-8 w-full">
              {w.book}
            </a>
          )}
          {service && (
            <a href={allHref} className="moja-link mt-6 inline-block">
              {w.all}
            </a>
          )}
          {friend > 0 && <p className="mt-6 text-sm text-lp-muted">{w.newOnly}</p>}
        </div>
      </div>
    </main>
  );
}
