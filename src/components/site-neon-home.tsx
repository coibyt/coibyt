import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

const GLOW = { textShadow: "0 0 18px rgb(var(--lp-accent) / 0.85), 0 0 46px rgb(var(--lp-accent) / 0.45)" };
const GLASS = "border border-white/10 bg-white/[0.05] backdrop-blur-xl";

function Title({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-10 text-center sm:mb-14">
      <p className="text-xs font-bold uppercase tracking-[0.5em] text-lp-gold">{kicker}</p>
      <h2 className="mt-4 text-4xl font-black uppercase tracking-tight text-lp-ink sm:text-6xl" style={GLOW}>
        {title}
      </h2>
    </Reveal>
  );
}

/** "Neon": a night-club flyer. Dark, glowing type, blurred colour orbs,
 * frosted-glass cards, a hero photo in a glowing ring and the menu as a
 * line-up with times. For dance schools, pole studios, bars, karaoke and
 * night-time leisure. */
export function NeonHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const services = p.services.groups.flatMap((g) => g.services);
  const team = p.team.enabled ? p.team.members : [];

  return (
    <div className="relative overflow-hidden bg-lp-bg">
      <style>{`@keyframes neonFloat{0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-40px)}}@keyframes neonFlicker{0%,92%,100%{opacity:1}94%{opacity:.55}96%{opacity:1}97%{opacity:.7}}`}</style>
      <div className="pointer-events-none absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-lp-accent/30 blur-[120px] motion-safe:animate-[neonFloat_14s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute -right-40 top-[30rem] h-[30rem] w-[30rem] rounded-full bg-lp-gold/25 blur-[120px] motion-safe:animate-[neonFloat_18s_ease-in-out_infinite_reverse]" />

      {/* Hero */}
      <section className="relative">
        <div className="container grid min-h-[min(calc(100svh-5rem),820px)] grid-cols-1 items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            {p.eyebrow && (
              <p className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-lp-gold ${GLASS}`}>
                <span className="h-2 w-2 rounded-full bg-lp-gold shadow-[0_0_10px_rgb(var(--lp-gold))]" /> {p.eyebrow}
              </p>
            )}
            <h1 className="mt-7 text-[3.3rem] font-black uppercase leading-[0.92] tracking-tight text-lp-ink motion-safe:animate-[neonFlicker_6s_linear_infinite] sm:text-[6rem]" style={GLOW}>
              {p.title}
            </h1>
            {p.text && <p className="mt-7 max-w-xl text-lg leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-full bg-lp-accent px-8 py-4 text-sm font-bold uppercase tracking-wider text-lp-accent-ink shadow-[0_0_30px_rgb(var(--lp-accent)/0.7)] transition-shadow hover:shadow-[0_0_50px_rgb(var(--lp-accent))]">
                {p.bookLabel} <ArrowRight className="h-4 w-4" />
              </a>
              <a href={p.servicesHref} className={`inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wider text-lp-ink ${GLASS}`}>
                <Play className="h-4 w-4 fill-current" /> {s.viewAllServices}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-lp-muted">
              <SiteSocialRow contact={p.contact} onDark />
              {p.rating && (
                <span className="flex items-center gap-2">
                  <Stars rating={p.rating} size="h-3.5 w-3.5" /> <b className="text-lp-ink">{p.rating.toFixed(1)}</b> ({p.reviewCount})
                </span>
              )}
              {p.statusLabel && (
                <span className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-white/30"}`} /> {p.statusLabel}
                </span>
              )}
            </div>
          </Reveal>
          <Reveal delay={150} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-lp-accent via-transparent to-lp-gold opacity-80 blur-md" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2.2rem] border-2 border-lp-accent/70">
              {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />}
              <div className="absolute inset-0 bg-gradient-to-t from-lp-bg via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 text-2xl font-black uppercase leading-none text-white" style={GLOW}>
                {p.name}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Line-up */}
      {p.services.enabled && services.length > 0 && (
        <section className="relative py-16 sm:py-24">
          <div className="container max-w-4xl">
            <Title kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
            <div className="space-y-3">
              {services.slice(0, 8).map((sv, i) => (
                <Reveal key={sv.id} delay={(i % 4) * 60}>
                  <a href={sv.href} className={`group flex items-center gap-4 rounded-2xl p-4 transition-all hover:border-lp-accent/60 hover:shadow-[0_0_30px_rgb(var(--lp-accent)/0.35)] sm:gap-6 sm:p-5 ${GLASS}`}>
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-lp-surface sm:h-20 sm:w-20">
                      {sv.image ? <Image src={sv.image} alt="" fill sizes="80px" className="object-cover" /> : <span className="flex h-full items-center justify-center text-2xl font-black text-lp-accent">{i + 1}</span>}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-lg font-bold uppercase text-lp-ink sm:text-2xl">{sv.name}</span>
                      <span className="mt-0.5 block truncate text-sm text-lp-gold">{sv.meta}</span>
                    </span>
                    <span className="shrink-0 rounded-full border border-lp-accent/50 px-4 py-1.5 text-sm font-bold text-lp-ink">{sv.price}</span>
                  </a>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center">
              <a href={p.servicesHref} className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-lp-accent" style={GLOW}>
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </p>
          </div>
        </section>
      )}

      {/* Highlights */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="relative py-16 sm:py-24">
          <div className="container">
            {p.highlights.title && <Title kicker={s.aboutEyebrow} title={p.highlights.title} />}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {p.highlights.items.slice(0, 3).map((h, i) => (
                <Reveal key={h.id} delay={i * 100} className={`rounded-3xl p-7 ${GLASS}`}>
                  <span className="text-5xl font-black text-transparent [-webkit-text-stroke:1.5px_rgb(var(--lp-accent))]">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold uppercase text-lp-ink">{h.title}</h3>
                  {h.description && <p className="mt-2 leading-relaxed text-lp-muted">{h.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="relative py-16 sm:py-24">
          <div className={`container grid grid-cols-1 items-center gap-10 rounded-[2.5rem] p-6 sm:p-10 lg:grid-cols-2 ${GLASS}`}>
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              {p.intro.image && <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
            </Reveal>
            <Reveal delay={120}>
              <p className="text-xs font-bold uppercase tracking-[0.5em] text-lp-gold">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-4 text-4xl font-black uppercase leading-tight text-lp-ink sm:text-5xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-5 whitespace-pre-line text-lg leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 rounded-full bg-lp-gold px-7 py-3.5 text-sm font-bold uppercase text-black shadow-[0_0_24px_rgb(var(--lp-gold)/0.6)]">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="relative py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 80} className="group text-center">
                  <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full border-2 border-lp-accent/60 shadow-[0_0_30px_rgb(var(--lp-accent)/0.35)]">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />}
                  </div>
                  <p className="mt-4 text-lg font-bold uppercase text-lp-ink">{m.name}</p>
                  {m.title && <p className="text-sm text-lp-gold">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.offers.length > 0 && (
        <section className="relative py-16 sm:py-24">
          <div className="container">
            <Title kicker={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-3xl", card: GLASS }} />
          </div>
        </section>
      )}

      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="relative py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none]">
              {p.gallery.images.slice(0, 6).map((img, i) => (
                <div key={img} className={`relative aspect-[3/4] w-[62%] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/10 sm:w-[30%] ${i % 2 ? "mt-10" : ""}`}>
                  <Image src={img} alt="" fill sizes="(min-width: 640px) 30vw, 62vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="relative py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-3xl", card: GLASS }} />
          </div>
        </section>
      )}

      {p.tail}
    </div>
  );
}
