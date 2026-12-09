import Image from "next/image";
import { ArrowRight, Waves } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

/** A wave edge; `fill` is a Tailwind fill class of the section below. */
function Wave({ fill, flip = false, slow = false }: { fill: string; flip?: boolean; slow?: boolean }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 ${flip ? "top-0 rotate-180" : "bottom-0"} h-16 overflow-hidden sm:h-24`} aria-hidden>
      <svg viewBox="0 0 2400 100" preserveAspectRatio="none" className={`h-full w-[200%] ${fill} ${slow ? "motion-safe:animate-[waveSlide_18s_linear_infinite]" : "motion-safe:animate-[waveSlide_11s_linear_infinite]"}`}>
        <path d="M0 50C200 10 400 10 600 50s400 40 600 0 400-40 600 0 400 40 600 0v50H0Z" />
      </svg>
    </div>
  );
}

function Title({ kicker, title, light = false }: { kicker: string; title: string; light?: boolean }) {
  return (
    <Reveal className="mb-10 text-center sm:mb-14">
      <p className={`inline-flex items-center gap-2 text-sm font-bold ${light ? "text-lp-gold" : "text-lp-accent"}`}>
        <Waves className="h-4 w-4" /> {kicker}
      </p>
      <h2 className={`mt-2 text-4xl font-extrabold tracking-tight sm:text-6xl ${light ? "text-white" : "text-lp-ink"}`}>{title}</h2>
    </Reveal>
  );
}

/** "Wave": water all the way down. A deep-blue hero with drifting bubbles and
 * moving wave edges between sections, the menu as numbered swim lanes with
 * lane ropes, and porthole photos. For pools, swim schools, baby swimming,
 * aqua fitness and water spas. */
export function WaveHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const services = p.services.groups.flatMap((g) => g.services);
  const team = p.team.enabled ? p.team.members : [];
  const lane = p.locale === "vi" ? "Làn" : p.locale === "fi" ? "Rata" : "Lane";

  return (
    <>
      <style>{`@keyframes waveSlide{to{transform:translateX(-50%)}}@keyframes waveBubble{0%{transform:translateY(0);opacity:0}15%{opacity:.7}100%{transform:translateY(-110vh);opacity:0}}`}</style>

      {/* Hero */}
      <section className="relative overflow-hidden bg-lp-deep pb-24 text-white sm:pb-32">
        {hero && <Image src={hero} alt="" fill priority sizes="100vw" className="object-cover opacity-45 mix-blend-luminosity" />}
        <div className="absolute inset-0 bg-gradient-to-b from-lp-deep/40 via-lp-accent/40 to-lp-deep/90" />
        {[8, 22, 37, 55, 68, 81, 92].map((left, i) => (
          <span
            key={left}
            className="absolute bottom-0 rounded-full border border-white/60 bg-white/10 motion-safe:animate-[waveBubble_linear_infinite]"
            style={{ left: `${left}%`, width: 8 + (i % 3) * 8, height: 8 + (i % 3) * 8, animationDuration: `${9 + i * 1.7}s`, animationDelay: `${i * 1.3}s` }}
            aria-hidden
          />
        ))}
        <div className="container relative z-10 flex min-h-[min(calc(100svh-5rem),760px)] flex-col items-center justify-center py-16 text-center">
          <Reveal className="max-w-4xl">
            {p.eyebrow && <p className="mx-auto w-fit rounded-full bg-white/15 px-5 py-2 text-sm font-bold backdrop-blur">{p.eyebrow}</p>}
            <h1 className="mt-6 text-[3rem] font-extrabold leading-[1.02] tracking-tight sm:text-[5.5rem]">{p.title}</h1>
            {p.text && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{p.text}</p>}
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-full bg-lp-gold px-8 py-4 text-base font-extrabold text-lp-deep shadow-xl transition-transform hover:-translate-y-0.5">
                {p.bookLabel} <ArrowRight className="h-5 w-5" />
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-8 py-4 text-base font-bold transition-colors hover:bg-white hover:text-lp-deep">
                {s.viewAllServices}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/85">
              <SiteSocialRow contact={p.contact} onDark />
              {p.rating && (
                <span className="flex items-center gap-2">
                  <Stars rating={p.rating} size="h-3.5 w-3.5" /> <b className="text-white">{p.rating.toFixed(1)}</b> ({p.reviewCount})
                </span>
              )}
              {p.statusLabel && (
                <span className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-400" : "bg-white/40"}`} /> {p.statusLabel}
                </span>
              )}
            </div>
          </Reveal>
        </div>
        <Wave fill="fill-lp-bg/50" slow />
        <Wave fill="fill-lp-bg" />
      </section>

      {/* Swim lanes */}
      {p.services.enabled && services.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container max-w-5xl">
            <Title kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
            <div className="overflow-hidden rounded-[2rem] bg-lp-accent/10 p-2 sm:p-3">
              {services.slice(0, 7).map((sv, i) => (
                <Reveal key={sv.id} delay={i * 60}>
                  <a href={sv.href} className="group relative flex items-center gap-4 rounded-2xl px-4 py-5 transition-colors hover:bg-lp-card sm:gap-6 sm:px-6">
                    <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full bg-lp-accent text-lp-accent-ink">
                      <span className="text-[9px] font-bold uppercase leading-none opacity-80">{lane}</span>
                      <span className="text-lg font-extrabold leading-none">{i + 1}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-extrabold text-lp-ink sm:text-xl">{sv.name}</span>
                      <span className="block truncate text-sm text-lp-muted">{sv.meta}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-lp-gold px-4 py-1.5 text-sm font-extrabold text-lp-deep">{sv.price}</span>
                    {i < Math.min(services.length, 7) - 1 && (
                      <span
                        className="absolute inset-x-4 -bottom-px h-1 rounded-full opacity-70"
                        style={{ backgroundImage: "repeating-linear-gradient(90deg, rgb(var(--lp-accent)) 0 14px, rgb(var(--lp-gold)) 14px 28px, white 28px 34px)" }}
                        aria-hidden
                      />
                    )}
                  </a>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center">
              <a href={p.servicesHref} className="inline-flex items-center gap-2 font-bold text-lp-accent">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </p>
          </div>
        </section>
      )}

      {/* Highlights on deep water */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="relative overflow-hidden bg-lp-deep py-28 text-white sm:py-36">
          <Wave fill="fill-lp-bg" flip />
          <div className="container relative">
            {p.highlights.title && <Title kicker={s.aboutEyebrow} title={p.highlights.title} light />}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {p.highlights.items.slice(0, 3).map((h, i) => (
                <Reveal key={h.id} delay={i * 100} className="rounded-[2rem] bg-white/10 p-7 text-center backdrop-blur">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-lp-gold to-lp-accent text-2xl font-extrabold text-white shadow-lg">{i + 1}</span>
                  <h3 className="mt-5 text-xl font-extrabold">{h.title}</h3>
                  {h.description && <p className="mt-2 leading-relaxed text-white/75">{h.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
          <Wave fill="fill-lp-surface" />
        </section>
      )}

      {/* About with porthole */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <Reveal className="relative mx-auto aspect-square w-full max-w-md">
              <span className="absolute inset-0 rounded-full border-[14px] border-lp-gold/80" />
              <span className="absolute inset-[14px] overflow-hidden rounded-full bg-lp-bg">
                {p.intro.image && <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />}
              </span>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-sm font-bold text-lp-accent">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-2 text-4xl font-extrabold leading-tight text-lp-ink sm:text-5xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-5 whitespace-pre-line text-lg leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 rounded-full bg-lp-accent px-7 py-3.5 font-bold text-lp-accent-ink">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 80} className="text-center">
                  <div className="relative mx-auto aspect-square w-full max-w-[13rem] overflow-hidden rounded-full border-[6px] border-lp-accent/25 bg-lp-surface">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover" />}
                  </div>
                  <p className="mt-4 text-lg font-extrabold text-lp-ink">{m.name}</p>
                  {m.title && <p className="text-sm text-lp-accent">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.offers.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title kicker={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-[2rem]" }} />
          </div>
        </section>
      )}

      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              {p.gallery.images.slice(0, 6).map((img, i) => (
                <Reveal key={img} delay={(i % 3) * 70} className={`relative aspect-square overflow-hidden bg-lp-surface ${i % 2 ? "rounded-full" : "rounded-[2.5rem]"} ${i % 3 === 1 ? "sm:translate-y-8" : ""}`}>
                  <Image src={img} alt="" fill sizes="33vw" className="object-cover" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-[2rem]" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
