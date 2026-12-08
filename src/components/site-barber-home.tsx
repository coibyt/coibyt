import Image from "next/image";
import { ArrowRight, CalendarCheck, Scissors } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

/** The barber pole, as a moving stripe. */
function Pole({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block bg-[length:28px_28px] motion-safe:animate-[poleMove_1.6s_linear_infinite] ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(45deg, rgb(var(--lp-accent)) 0 7px, #f4efe6 7px 14px, #1e2a44 14px 21px, #f4efe6 21px 28px)" }}
    />
  );
}

function Head({ kicker, title, action }: { kicker: string; title: string; action?: React.ReactNode }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 border-b-2 border-lp-ink pb-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.35em] text-lp-accent">
          <Scissors className="h-4 w-4" /> {kicker}
        </p>
        <h2 className="mt-3 text-[2.6rem] font-black uppercase leading-[0.95] tracking-[-0.02em] text-lp-ink sm:text-7xl">{title}</h2>
      </div>
      {action}
    </Reveal>
  );
}

/** "Barber": a bold, old-school barbershop. A full-bleed dark photo hero with
 * a moving pole stripe and an "est." seal, the menu as a price board, a tight
 * black-and-white gallery and square team cards. */
export function BarberHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const all = p.services.groups.flatMap((g) => g.services.map((sv) => ({ ...sv, group: g.name })));

  return (
    <>
      <style>{`@keyframes poleMove{from{background-position:0 0}to{background-position:28px 0}}`}</style>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-lp-deep text-lp-deep-ink">
        {hero && <Image src={hero} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-55 grayscale-[40%]" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-lp-deep via-lp-deep/80 to-lp-deep/10" />
        <Pole className="absolute inset-x-0 top-0 h-2" />
        <div className="container grid min-h-[34rem] grid-cols-1 items-center gap-10 py-16 sm:min-h-[40rem] lg:grid-cols-[1fr_auto]">
          <Reveal className="min-w-0 max-w-3xl">
            {p.eyebrow && <p className="text-xs font-bold uppercase tracking-[0.4em] text-lp-gold">{p.eyebrow}</p>}
            <h1 className="mt-5 text-[3.2rem] font-black uppercase leading-[0.9] tracking-[-0.03em] sm:text-8xl">{p.title}</h1>
            {p.text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-lp-deep-ink/75">{p.text}</p>}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href={p.bookHref} className="inline-flex items-center gap-2 bg-lp-accent px-8 py-4 text-sm font-black uppercase tracking-[0.2em] text-lp-accent-ink transition-transform hover:-translate-y-0.5">
                <CalendarCheck className="h-5 w-5" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 border-2 border-lp-deep-ink/60 px-7 py-[14px] text-sm font-bold uppercase tracking-[0.2em] transition-colors hover:border-lp-gold hover:text-lp-gold">
                {s.viewAllServices} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-lp-deep-ink/70">
              {p.statusLabel && (
                <span className="inline-flex items-center gap-2 uppercase tracking-wider">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-400" : "bg-white/40"}`} />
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
          <Reveal delay={200} className="hidden lg:block">
            <div className="relative flex h-52 w-52 items-center justify-center rounded-full border-2 border-lp-gold/70 text-center motion-safe:animate-spin-slow">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
                <defs>
                  <path id="seal" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text className="fill-current text-[15px] font-bold uppercase tracking-[0.3em] text-lp-gold">
                  <textPath href="#seal">{`${p.name} ✦ ${p.name} ✦ `}</textPath>
                </text>
              </svg>
              <Scissors className="h-12 w-12 text-lp-gold" />
            </div>
          </Reveal>
        </div>
        <Pole className="absolute inset-x-0 bottom-0 h-2" />
      </section>

      {/* Price board */}
      {p.services.enabled && all.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Head
              kicker={s.servicesEyebrow}
              title={p.services.title || s.featuredServicesTitle}
              action={
                <a href={p.servicesHref} className="text-sm font-bold uppercase tracking-[0.2em] text-lp-accent">
                  {s.viewAllServices} ({p.services.total}) →
                </a>
              }
            />
            <div className="grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-2">
              {p.services.groups.map((g) => (
                <Reveal key={g.id} className="min-w-0">
                  <h3 className="mb-4 inline-block bg-lp-ink px-3 py-1 text-sm font-black uppercase tracking-[0.25em] text-lp-bg">{g.name}</h3>
                  <ul>
                    {g.services.map((sv) => (
                      <li key={sv.id}>
                        <a href={sv.href} className="group block border-b border-dashed border-lp-line py-4">
                          <span className="flex items-baseline gap-3">
                            <span className="text-lg font-extrabold uppercase tracking-tight text-lp-ink transition-colors group-hover:text-lp-accent">{sv.name}</span>
                            <span className="mb-1 flex-1 border-b-2 border-dotted border-lp-muted/40" />
                            <span className="font-mono text-lg font-bold text-lp-gold">{sv.price}</span>
                          </span>
                          <span className="mt-1 block text-sm text-lp-muted">{sv.meta}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Highlights: big outlined numbers */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="bg-lp-accent py-16 text-lp-accent-ink sm:py-20">
          <div className="container grid gap-10 md:grid-cols-3">
            {p.highlights.items.map((h, i) => (
              <Reveal key={h.id} delay={i * 120}>
                <span className="text-7xl font-black leading-none text-transparent [-webkit-text-stroke:2px_currentColor]">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-xl font-black uppercase">{h.title}</p>
                {h.description && <p className="mt-2 text-sm leading-relaxed opacity-85">{h.description}</p>}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {p.intro.image && (
              <Reveal className="relative">
                <div className="relative aspect-[4/3] overflow-hidden border-8 border-lp-card bg-lp-card shadow-2xl">
                  <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover grayscale-[30%]" />
                </div>
                <Pole className="absolute -bottom-3 left-6 right-6 h-3" />
              </Reveal>
            )}
            <Reveal delay={120} className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-lp-accent">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-4 text-4xl font-black uppercase leading-[0.95] text-lp-ink sm:text-5xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 bg-lp-ink px-7 py-3.5 text-sm font-black uppercase tracking-[0.2em] text-lp-bg">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Offers */}
      {p.offers.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Head kicker={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-none", title: "uppercase tracking-tight", pct: "rounded-none" }} />
          </div>
        </section>
      )}

      {/* Gallery: tight black and white grid */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-deep py-20 sm:py-28">
          <div className="container">
            <h2 className="mb-10 text-center text-4xl font-black uppercase tracking-tight text-lp-deep-ink sm:text-6xl">{p.gallery.title || s.galleryTitle}</h2>
          </div>
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-6">
            {p.gallery.images.map((url) => (
              <div key={url} className="group relative aspect-square overflow-hidden bg-black">
                <Image src={url} alt="" fill sizes="(min-width: 1024px) 17vw, 50vw" className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Team */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Head kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {p.team.members.map((m, i) => (
                <Reveal key={m.id} delay={i * 100} className="group border-2 border-lp-line bg-lp-card">
                  <div className="relative aspect-square overflow-hidden bg-lp-surface">
                    {m.avatar ? (
                      <Image src={m.avatar} alt="" fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-6xl font-black text-lp-accent">{m.name.charAt(0)}</span>
                    )}
                  </div>
                  <div className="border-t-4 border-lp-accent p-4">
                    <p className="text-xl font-black uppercase text-lp-ink">{m.name}</p>
                    {m.title && <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-lp-muted">{m.title}</p>}
                  </div>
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
            <Head kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-none", card: "border-l-4 border-l-lp-accent" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
