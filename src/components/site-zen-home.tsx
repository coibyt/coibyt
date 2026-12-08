import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.45em] ${light ? "text-lp-deep-ink/60" : "text-lp-muted"}`}>
      <Leaf className="h-3.5 w-3.5 text-lp-accent" /> {children}
    </p>
  );
}

/** "Zen": a quiet head spa / relaxation design. An arched photo beside a lot
 * of white space, a slow breathing ring, the menu as a calm two-column list,
 * a single wide image band and an arched gallery. */
export function ZenHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const band = p.heroSlides[1] ?? p.gallery.images[1];

  return (
    <>
      <style>{`@keyframes zenBreath{0%,100%{transform:scale(.92);opacity:.45}50%{transform:scale(1.06);opacity:.9}}`}</style>

      {/* Hero */}
      <section className="relative overflow-hidden bg-lp-bg">
        <div className="container grid grid-cols-1 items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal className="order-2 min-w-0 lg:order-1">
            {p.eyebrow && <Kicker>{p.eyebrow}</Kicker>}
            <h1 className="mt-7 font-serif text-[2.8rem] font-light leading-[1.08] text-lp-ink sm:text-7xl">{p.title}</h1>
            {p.text && <p className="mt-7 max-w-md text-lg font-light leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a href={p.bookHref} className="rounded-full bg-lp-deep px-9 py-4 text-sm font-medium tracking-[0.15em] text-lp-deep-ink transition-opacity hover:opacity-90">
                {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="group inline-flex items-center gap-2 text-sm tracking-[0.15em] text-lp-ink">
                <span className="border-b border-lp-ink/30 pb-1 transition-colors group-hover:border-lp-accent">{s.viewAllServices}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-lp-line pt-6 text-sm text-lp-muted">
              {p.statusLabel && (
                <span className="inline-flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-muted/50"}`} />
                  {p.statusLabel}
                </span>
              )}
              {p.rating && (
                <span className="inline-flex items-center gap-1.5">
                  <Stars rating={p.rating} size="h-3.5 w-3.5" /> {p.rating.toFixed(1)} · {p.reviewCount}
                </span>
              )}
              <SiteSocialRow contact={p.contact} />
            </div>
          </Reveal>
          <Reveal delay={150} className="relative order-1 mx-auto w-full max-w-md lg:order-2">
            <span aria-hidden className="absolute -inset-6 rounded-t-full border border-lp-accent/40 motion-safe:animate-[zenBreath_7s_ease-in-out_infinite]" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-lp-surface">
              {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Highlights: three quiet columns */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="border-y border-lp-line bg-lp-surface py-16 sm:py-20">
          <div className="container grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-lp-line">
            {p.highlights.items.map((h, i) => (
              <Reveal key={h.id} delay={i * 120} className="text-center md:px-10">
                <span className="font-serif text-sm italic text-lp-accent">{["一", "二", "三", "四", "五", "六"][i] ?? i + 1}</span>
                <p className="mt-3 font-serif text-2xl font-light text-lp-ink">{h.title}</p>
                {h.description && <p className="mt-3 text-sm font-light leading-relaxed text-lp-muted">{h.description}</p>}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Menu */}
      {p.services.enabled && p.services.groups.length > 0 && (
        <section className="bg-lp-bg py-24 sm:py-32">
          <div className="container max-w-5xl">
            <Reveal className="mb-16 text-center">
              <div className="flex justify-center">
                <Kicker>{s.servicesEyebrow}</Kicker>
              </div>
              <h2 className="mt-6 font-serif text-[2.4rem] font-light text-lp-ink sm:text-6xl">{p.services.title || s.featuredServicesTitle}</h2>
            </Reveal>
            <div className="space-y-16">
              {p.services.groups.map((g) => (
                <Reveal key={g.id}>
                  <h3 className="mb-6 text-center text-xs font-medium uppercase tracking-[0.4em] text-lp-accent">{g.name}</h3>
                  <ul className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
                    {g.services.map((sv) => (
                      <li key={sv.id}>
                        <a href={sv.href} className="group flex items-baseline justify-between gap-6 border-b border-lp-line py-5">
                          <span className="min-w-0">
                            <span className="block font-serif text-xl text-lp-ink transition-colors group-hover:text-lp-accent">{sv.name}</span>
                            <span className="mt-1 block text-xs tracking-wider text-lp-muted">{sv.meta}</span>
                          </span>
                          <span className="shrink-0 text-sm tracking-wider text-lp-ink">{sv.price}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
            <div className="mt-14 text-center">
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-full border border-lp-ink/25 px-8 py-3.5 text-sm tracking-[0.15em] text-lp-ink transition-colors hover:border-lp-accent hover:text-lp-accent">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Wide image band with the about text */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="relative isolate overflow-hidden bg-lp-deep py-24 text-lp-deep-ink sm:py-36">
          {(p.intro.image ?? band) && <Image src={(p.intro.image ?? band)!} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-40" />}
          <div className="absolute inset-0 -z-10 bg-lp-deep/50" />
          <Reveal className="container max-w-3xl text-center">
            <div className="flex justify-center">
              <Kicker light>{s.aboutEyebrow}</Kicker>
            </div>
            {p.intro.title && <h2 className="mt-6 font-serif text-4xl font-light leading-tight sm:text-6xl">{p.intro.title}</h2>}
            {p.intro.text && <p className="mx-auto mt-7 max-w-2xl whitespace-pre-line font-light leading-relaxed text-lp-deep-ink/80">{p.intro.text}</p>}
            {p.intro.buttonLabel && (
              <a href={p.intro.buttonHref} className="mt-10 inline-flex rounded-full border border-lp-deep-ink/40 px-8 py-3.5 text-sm tracking-[0.15em] transition-colors hover:bg-lp-deep-ink hover:text-lp-deep">
                {p.intro.buttonLabel}
              </a>
            )}
          </Reveal>
        </section>
      )}

      {/* Offers */}
      {p.offers.length > 0 && (
        <section className="bg-lp-surface py-24 sm:py-32">
          <div className="container">
            <Reveal className="mb-12 text-center">
              <div className="flex justify-center">
                <Kicker>{x.offersEyebrow}</Kicker>
              </div>
              <h2 className="mt-6 font-serif text-4xl font-light text-lp-ink sm:text-5xl">{x.runningTitle}</h2>
            </Reveal>
            <HomeOffers p={p} tone={{ radius: "rounded-t-[10rem] rounded-b-3xl", title: "font-serif font-normal text-xl", card: "border-0 shadow-sm" }} />
          </div>
        </section>
      )}

      {/* Gallery: arches */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-24 sm:py-32">
          <div className="container">
            <h2 className="mb-14 text-center font-serif text-4xl font-light text-lp-ink sm:text-5xl">{p.gallery.title || s.galleryTitle}</h2>
            <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-6">
              {p.gallery.images.map((url, i) => (
                <Reveal key={url} delay={i * 80} className={`w-[60%] shrink-0 snap-center md:w-auto ${i % 2 ? "lg:mt-16" : ""}`}>
                  <div className="relative aspect-[2/3] overflow-hidden rounded-t-full bg-lp-surface">
                    <Image src={url} alt="" fill sizes="(min-width: 1024px) 15vw, 60vw" className="object-cover transition-transform duration-[1500ms] hover:scale-105" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-surface py-24 sm:py-32">
          <div className="container">
            <Reveal className="mb-14 text-center">
              <div className="flex justify-center">
                <Kicker>{s.teamEyebrow}</Kicker>
              </div>
              <h2 className="mt-6 font-serif text-4xl font-light text-lp-ink sm:text-5xl">{s.teamTitle}</h2>
            </Reveal>
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
              {p.team.members.map((m, i) => (
                <Reveal key={m.id} delay={i * 100} className="text-center">
                  <div className="relative mx-auto aspect-[3/4] w-full max-w-[14rem] overflow-hidden rounded-t-full bg-lp-card">
                    {m.avatar ? (
                      <Image src={m.avatar} alt="" fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center font-serif text-5xl text-lp-accent">{m.name.charAt(0)}</span>
                    )}
                  </div>
                  <p className="mt-5 font-serif text-xl text-lp-ink">{m.name}</p>
                  {m.title && <p className="mt-1 text-xs tracking-[0.2em] text-lp-muted">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-bg py-24 sm:py-32">
          <div className="container">
            <Reveal className="mb-12 text-center">
              <div className="flex justify-center">
                <Kicker>{s.reviewsEyebrow}</Kicker>
              </div>
              <h2 className="mt-6 font-serif text-4xl font-light text-lp-ink sm:text-5xl">{s.testimonialsTitle}</h2>
            </Reveal>
            <HomeReviews p={p} tone={{ radius: "rounded-3xl", card: "border-0 bg-lp-surface font-serif text-lg font-light" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
