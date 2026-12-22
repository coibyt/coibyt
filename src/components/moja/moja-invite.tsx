import { formatMoney } from "@/lib/money";
import { siteThemeStyle } from "@/lib/site-theme";
import { MOJA_THEME, mojaAttrs, mojaPlace } from "@/lib/moja-brand";

type Money = { priceCents: number; currency: string };
type Words = { invite: string; code: string; codeNote: string; book: string; all: string; min: string; film: string; newOnly: string };

const MORE = {
  fi: { off: "alennus ensikäynnistäsi", where: "Valitse salonki", now: "Hinta sinulle" },
  en: { off: "off your first visit", where: "Choose your salon", now: "Your price" },
  vi: { off: "ưu đãi cho lần đầu bạn đến", where: "Chọn tiệm gần bạn", now: "Giá của bạn" },
};

/** A friend's invite to Moja Beauty, set like a printed invitation: the salon's own film or photo, a card
 * with the discount and code, and the salons with the price the friend pays. Same content and links
 * as the common invite page (src/app/r). */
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
  service: { name: string; durationMin: number; photo: string | null } | null;
  /** The salon's own short clip, when it isn't one of the usual films. */
  clip: string | null;
  film: string | null;
  branches: { id: string; name: string; address: string; href: string; price: Money | null }[];
  allHref: string;
}) {
  const m = MORE[locale as keyof typeof MORE] ?? MORE.en;
  const own = /rips|kulm/i.test(service?.name ?? "") ? "lash-result2" : "nails-pink";
  return (
    <main {...mojaAttrs(locale)} style={siteThemeStyle(MOJA_THEME)} className="moja-invite">
      <div className="moja-invite-art">
        {service?.photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- the salon's own upload, served by our API
          <img src={service.photo} alt={service.name} />
        ) : (
          <video src={clip ?? `/moja/${own}.mp4`} poster={clip ? undefined : `/moja/${own}.jpg`} autoPlay muted loop playsInline preload="auto" aria-hidden />
        )}
      </div>

      <div className="moja-invite-side">
        <section className="moja-invite-card">
          {/* eslint-disable-next-line @next/next/no-img-element -- a small static logo */}
          <img src="/moja/wordmark.png" alt="Moja Beauty" width={186} height={19} className="mx-auto h-[19px] w-auto" />
          <p className="mt-6 font-serif text-[1.45rem] leading-tight text-lp-ink">{w.invite}</p>
          {friend > 0 ? (
            <h1>
              <span className="moja-invite-n">
                {friend}
                <i>%</i>
              </span>
              <span className="block text-[1.05rem]">{m.off}</span>
            </h1>
          ) : (
            <h1 className="mt-4 text-lg">{lead}</h1>
          )}
          {code && (
            <div className="mx-auto mt-6 max-w-[17rem] border-t border-[#b08d57]/60 pt-5">
              <p className="text-sm text-lp-muted">{w.code}</p>
              <p className="mt-1 font-serif text-[1.7rem] leading-none !tracking-[0.1em] text-lp-ink">{code}</p>
              <p className="mt-2.5 text-sm leading-snug text-lp-muted">{w.codeNote}</p>
            </div>
          )}
        </section>

        <section className="mt-10">
          {service && (
            <div className="mb-7 text-center">
              <h2 className="font-serif text-[1.9rem] font-medium leading-tight text-lp-ink">{service.name}</h2>
              <p className="mt-1.5 text-lp-muted">
                {service.durationMin > 0 && `${service.durationMin} ${w.min}`}
                {film && (
                  <>
                    {service.durationMin > 0 && <span className="mx-2.5">·</span>}
                    <a href={film} target="_blank" rel="noopener noreferrer" className="moja-link text-lp-ink">
                      {w.film}
                    </a>
                  </>
                )}
              </p>
            </div>
          )}
          {branches.length > 1 && <h3 className="sr-only">{m.where}</h3>}
          <ul className="border-t border-lp-line">
            {branches.map((b) => {
              const full = b.price && b.price.priceCents > 0 ? b.price : null;
              // Rounded as the booking does it.
              const pays = full && friend > 0 ? full.priceCents - Math.round((full.priceCents * friend) / 100) : null;
              return (
                <li key={b.id} className="border-b border-lp-line">
                  <a href={b.href} className="group flex items-center gap-4 py-5">
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-[1.6rem] font-medium leading-tight text-lp-ink">{mojaPlace(b.name) || b.name}</span>
                      <span className="mt-0.5 block text-[.95rem] text-lp-muted">{b.address}</span>
                      {full && (
                        <span className="mt-2 flex flex-wrap items-baseline gap-x-2.5">
                          <span className="sr-only">{m.now}</span>
                          <b className="text-[1.15rem] font-semibold text-lp-accent">{formatMoney(pays ?? full.priceCents, full.currency, locale)}</b>
                          {pays !== null && <s className="text-[.95rem] text-lp-muted">{formatMoney(full.priceCents, full.currency, locale)}</s>}
                        </span>
                      )}
                    </span>
                    <span className="moja-btn moja-btn-s shrink-0 group-hover:bg-[#a3134e]">{w.book}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-7 text-center">
            {service && (
              <a href={allHref} className="moja-link">
                {w.all}
              </a>
            )}
            {friend > 0 && <p className="mt-5 text-sm text-lp-muted">{w.newOnly}</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
