import Image from "next/image";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

/** A lotus drawn in thin lines. */
function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden>
      <path d="M32 36C26 28 26 14 32 4c6 10 6 24 0 32Z" />
      <path d="M32 36c-6-4-14-6-20-4 2-8 10-14 18-12" />
      <path d="M32 36c6-4 14-6 20-4-2-8-10-14-18-12" />
      <path d="M32 36c-10 0-22-2-30-8 6-4 16-4 24 0" />
      <path d="M32 36c10 0 22-2 30-8-6-4-16-4-24 0" />
    </svg>
  );
}

function Title({ kicker, title, light = false }: { kicker: string; title: string; light?: boolean }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      <Lotus className={`mx-auto h-8 w-12 ${light ? "text-lp-gold" : "text-lp-accent"}`} />
      <p className={`mt-4 text-[11px] font-semibold uppercase tracking-[0.4em] ${light ? "text-lp-gold" : "text-lp-accent"}`}>{kicker}</p>
      <h2 className={`mt-4 font-serif text-[2.4rem] leading-tight sm:text-6xl ${light ? "text-lp-deep-ink" : "text-lp-ink"}`}>{title}</h2>
    </Reveal>
  );
}

/** A thin repeating border, like a woven temple cloth. */
function Band() {
  return (
    <div
      aria-hidden
      className="h-3 bg-lp-deep"
      style={{ backgroundImage: "linear-gradient(135deg, rgb(var(--lp-gold)) 25%, transparent 25%), linear-gradient(225deg, rgb(var(--lp-gold)) 25%, transparent 25%)", backgroundSize: "12px 12px", opacity: 0.9 }}
    />
  );
}

/** "Orient": warm Thai and Vietnamese massage. A centred hero inside a
 * temple arch, lotus ornaments, the menu as arched cards with the duration in
 * front, a woven border and a three-arch gallery. */
export function OrientHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const side = [p.heroSlides[1], p.heroSlides[2]].filter(Boolean) as string[];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lp-bg">
        <div className="container py-12 sm:py-16">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_1.3fr_1fr]">
            {side[0] && (
              <Reveal className="hidden lg:block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border-4 border-lp-card shadow-lg">
                  <Image src={side[0]} alt="" fill sizes="22vw" className="object-cover" />
                </div>
              </Reveal>
            )}
            <Reveal className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border-[6px] border-lp-card bg-lp-surface shadow-2xl sm:aspect-[3/4]">
                {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 36vw, 92vw" className="object-cover" />}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-lp-deep via-lp-deep/70 to-transparent px-6 pb-8 pt-24 text-center text-lp-deep-ink">
                  {p.eyebrow && <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-lp-gold">{p.eyebrow}</p>}
                  <h1 className="mt-3 font-serif text-[2.3rem] leading-[1.05] sm:text-5xl">{p.title}</h1>
                </div>
              </div>
            </Reveal>
            {side[1] && (
              <Reveal delay={150} className="hidden lg:block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border-4 border-lp-card shadow-lg">
                  <Image src={side[1]} alt="" fill sizes="22vw" className="object-cover" />
                </div>
              </Reveal>
            )}
          </div>
          <Reveal delay={200} className="mx-auto mt-10 max-w-2xl text-center">
            <Lotus className="mx-auto h-7 w-11 text-lp-accent" />
            {p.text && <p className="mt-5 text-lg leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-full bg-lp-accent px-8 py-4 text-sm font-semibold text-lp-accent-ink shadow-lg shadow-lp-accent/25 transition-transform hover:-translate-y-0.5">
                <CalendarCheck className="h-5 w-5" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-full border border-lp-ink/20 px-7 py-4 text-sm font-semibold text-lp-ink transition-colors hover:border-lp-accent hover:text-lp-accent">
                {s.viewAllServices} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-lp-muted">
              {p.statusLabel && (
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-muted/50"}`} />
                  {p.statusLabel}
                </span>
              )}
              {p.rating && (
                <span className="inline-flex items-center gap-1.5">
                  <Stars rating={p.rating} size="h-3.5 w-3.5" /> {p.rating.toFixed(1)} ({p.reviewCount})
                </span>
              )}
              <SiteSocialRow contact={p.contact} />
            </div>
          </Reveal>
        </div>
      </section>

      <Band />

      {/* Menu: arched cards */}
      {p.services.enabled && p.services.groups.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <Title kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
            <div className="space-y-14">
              {p.services.groups.map((g) => (
                <div key={g.id}>
                  <Reveal className="mb-6 flex items-center gap-4">
                    <span className="h-px flex-1 bg-lp-line" />
                    <h3 className="font-serif text-2xl text-lp-ink sm:text-3xl">{g.name}</h3>
                    <span className="h-px flex-1 bg-lp-line" />
                  </Reveal>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {g.services.map((sv, i) => (
                      <Reveal key={sv.id} delay={(i % 3) * 90}>
                        <a href={sv.href} className="group flex h-full flex-col items-center rounded-t-[6rem] rounded-b-2xl border border-lp-line bg-lp-card px-6 pb-6 pt-10 text-center transition-all hover:-translate-y-1 hover:border-lp-accent/50 hover:shadow-xl">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-lp-accent">{sv.meta}</span>
                          <span className="mt-3 font-serif text-2xl leading-snug text-lp-ink">{sv.name}</span>
                          <span className="mt-auto pt-5 text-lg font-bold text-lp-gold">{sv.price}</span>
                        </a>
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a href={p.servicesHref} className="inline-flex items-center gap-2 font-semibold text-lp-accent">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* About + highlights on the deep colour */}
      {(p.intro.enabled && (p.intro.title || p.intro.text)) || (p.highlights.enabled && p.highlights.items.length > 0) ? (
        <section className="bg-lp-deep py-20 text-lp-deep-ink sm:py-28">
          <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {p.intro.image && (
              <Reveal className="relative mx-auto w-full max-w-md">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border-[6px] border-lp-gold/40">
                  <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
                </div>
                <Lotus className="absolute -bottom-6 left-1/2 h-12 w-20 -translate-x-1/2 bg-lp-deep px-2 text-lp-gold" />
              </Reveal>
            )}
            <Reveal delay={120} className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-lp-gold">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line leading-relaxed text-lp-deep-ink/80">{p.intro.text}</p>}
              {p.highlights.enabled && p.highlights.items.length > 0 && (
                <ul className="mt-8 space-y-5">
                  {p.highlights.items.map((h) => (
                    <li key={h.id} className="flex gap-4">
                      <Lotus className="mt-1 h-5 w-8 shrink-0 text-lp-gold" />
                      <span>
                        <span className="block font-semibold">{h.title}</span>
                        {h.description && <span className="mt-1 block text-sm leading-relaxed text-lp-deep-ink/70">{h.description}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-9 inline-flex items-center gap-2 rounded-full bg-lp-gold px-7 py-3.5 text-sm font-semibold text-lp-deep">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      ) : null}

      <Band />

      {/* Offers */}
      {p.offers.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Title kicker={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-t-[5rem] rounded-b-2xl", title: "font-serif font-normal text-xl" }} />
          </div>
        </section>
      )}

      {/* Gallery */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <Title kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              {p.gallery.images.map((url, i) => (
                <Reveal key={url} delay={(i % 3) * 100}>
                  <div className={`relative overflow-hidden bg-lp-card ${i % 3 === 1 ? "aspect-[3/4] rounded-t-full" : "aspect-square rounded-3xl"}`}>
                    <Image src={url} alt="" fill sizes="(min-width: 640px) 30vw, 46vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Title kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {p.team.members.map((m, i) => (
                <Reveal key={m.id} delay={i * 100} className="text-center">
                  <div className="relative mx-auto aspect-square w-full max-w-[12rem] overflow-hidden rounded-full border-4 border-lp-card bg-lp-surface shadow-lg ring-1 ring-lp-gold/50">
                    {m.avatar ? (
                      <Image src={m.avatar} alt="" fill sizes="(min-width: 1024px) 16vw, 42vw" className="object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center font-serif text-5xl text-lp-accent">{m.name.charAt(0)}</span>
                    )}
                  </div>
                  <p className="mt-4 font-serif text-xl text-lp-ink">{m.name}</p>
                  {m.title && <p className="mt-1 text-sm text-lp-muted">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <Title kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-t-[4rem] rounded-b-2xl", card: "text-center items-center" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
