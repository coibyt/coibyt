import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarCheck, Zap } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews, splitTitle } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

function Title({ kicker, title }: { kicker: string; title: string }) {
  const [head, tail] = splitTitle(title);
  return (
    <Reveal className="mb-10 sm:mb-14">
      <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em] text-lp-accent">
        <Zap className="h-3.5 w-3.5 fill-current" /> {kicker}
      </p>
      <h2 className="mt-3 text-[2.5rem] font-black uppercase italic leading-[1.08] tracking-tight text-lp-ink sm:text-7xl">
        {head} <span className="text-lp-accent">{tail}</span>
      </h2>
    </Reveal>
  );
}

/** "Sport": bold and high-contrast, for personal trainers, gyms, martial arts
 * and car care. A full-bleed dark hero with a huge italic headline, a
 * running ticker of services, image-backed service tiles, slanted number
 * blocks and an uppercase team. */
export function SportHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const services = p.services.groups.flatMap((g) => g.services);
  const ticker = services.map((sv) => sv.name);
  const team = p.team.enabled ? p.team.members : [];

  return (
    <>
      <style>{`@keyframes sportTicker{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>

      {/* Hero */}
      <section className="relative flex min-h-[min(calc(100svh-5rem),760px)] items-end overflow-hidden bg-lp-deep text-white">
        {hero && <Image src={hero} alt="" fill priority sizes="100vw" className="object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20 sm:bg-gradient-to-r sm:from-black/90 sm:via-black/55 sm:to-transparent" />
        <div className="absolute -right-24 top-0 hidden h-full w-72 -skew-x-12 bg-lp-accent/80 mix-blend-multiply lg:block" />
        <div className="container relative z-10 py-14 sm:py-24">
          <Reveal className="max-w-3xl">
            {p.eyebrow && (
              <p className="inline-flex -skew-x-12 items-center gap-2 bg-lp-accent px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-lp-accent-ink">
                <span className="skew-x-12">{p.eyebrow}</span>
              </p>
            )}
            <h1 className="mt-6 text-[3.2rem] font-black uppercase italic leading-[1.05] tracking-tight sm:text-[6.5rem]">{p.title}</h1>
            {p.text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{p.text}</p>}
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={p.bookHref} className="inline-flex items-center gap-2 bg-lp-accent px-8 py-4 text-sm font-black uppercase tracking-wider text-lp-accent-ink transition-transform hover:-translate-y-0.5">
                <CalendarCheck className="h-4 w-4" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 border-2 border-white/70 px-8 py-4 text-sm font-black uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black">
                {s.viewAllServices} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-white/80">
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
      </section>

      {/* Ticker */}
      {ticker.length > 0 && (
        <div className="overflow-hidden border-y-4 border-lp-ink bg-lp-accent py-4 text-lp-accent-ink">
          <div className="flex w-max gap-8 whitespace-nowrap text-xl font-black uppercase italic tracking-tight motion-safe:animate-[sportTicker_30s_linear_infinite] sm:text-2xl">
            {[0, 1].map((k) => (
              <span key={k} className="flex gap-8" aria-hidden={k === 1}>
                {[...ticker, ...ticker].map((t, i) => (
                  <span key={`${k}-${i}`} className="flex items-center gap-8">
                    {t} <Zap className="h-5 w-5 fill-current" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Why us: slanted numbers */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            {p.highlights.title && <Title kicker={p.eyebrow ?? s.aboutEyebrow} title={p.highlights.title} />}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {p.highlights.items.slice(0, 3).map((h, i) => (
                <Reveal key={h.id} delay={i * 90} className="relative overflow-hidden border-2 border-lp-ink bg-lp-card p-7">
                  <span className="absolute -right-3 -top-6 text-[7rem] font-black italic leading-none text-lp-accent/15">{i + 1}</span>
                  <h3 className="relative text-2xl font-black uppercase italic leading-tight text-lp-ink">{h.title}</h3>
                  {h.description && <p className="relative mt-3 leading-relaxed text-lp-muted">{h.description}</p>}
                  <span className="relative mt-5 block h-1.5 w-14 -skew-x-12 bg-lp-accent" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services as image tiles */}
      {p.services.enabled && services.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Title kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
              <a href={p.servicesHref} className="mb-10 inline-flex items-center gap-2 text-sm font-black uppercase tracking-wider text-lp-ink sm:mb-14">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.slice(0, 6).map((sv, i) => (
                <Reveal key={sv.id} delay={(i % 3) * 80}>
                  <a href={sv.href} className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden bg-lp-deep p-6 text-white">
                    {sv.image && <Image src={sv.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-50" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <span className="absolute right-4 top-4 -skew-x-12 bg-lp-accent px-3 py-1 text-sm font-black text-lp-accent-ink">
                      <span className="inline-block skew-x-12">{sv.price}</span>
                    </span>
                    <span className="relative text-2xl font-black uppercase italic leading-tight">{sv.name}</span>
                    <span className="relative mt-1 line-clamp-1 text-sm text-white/70">{sv.meta}</span>
                    <span className="relative mt-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-lp-accent">
                      {p.bookLabel} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-deep py-16 text-lp-deep-ink sm:py-24">
          <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
              {p.intro.image && <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
              <span className="absolute bottom-0 left-0 h-3 w-2/3 bg-lp-accent" />
            </Reveal>
            <Reveal delay={120}>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-lp-accent">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-3 text-[2.5rem] font-black uppercase italic leading-[1.08] sm:text-6xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-lp-deep-ink/75">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 bg-lp-accent px-8 py-4 text-sm font-black uppercase tracking-wider text-lp-accent-ink">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Team */}
      {team.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 80} className="group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-lp-surface">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover grayscale transition duration-500 group-hover:grayscale-0" />}
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-12">
                      <span className="block text-xl font-black uppercase italic text-white">{m.name}</span>
                      {m.title && <span className="block text-xs font-semibold uppercase tracking-wider text-lp-accent">{m.title}</span>}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Offers */}
      {p.offers.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title kicker={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-none", card: "border-2 border-lp-ink", pct: "rounded-none -skew-x-12", title: "uppercase italic font-black" }} />
          </div>
        </section>
      )}

      {/* Gallery */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-20">
          <div className="container">
            <Title kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {p.gallery.images.slice(0, 6).map((img, i) => (
                <Reveal key={img} delay={(i % 3) * 70} className={`relative overflow-hidden bg-lp-surface ${i === 0 ? "col-span-2 row-span-2 aspect-square sm:col-span-2" : "aspect-square"}`}>
                  <Image src={img} alt="" fill sizes={i === 0 ? "66vw" : "33vw"} className="object-cover transition-transform duration-700 hover:scale-105" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-none", card: "border-2 border-lp-ink" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
