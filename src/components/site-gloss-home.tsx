import Image from "next/image";
import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews, splitTitle } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

/** Polish swatches along the hero, purely decorative. */
const SWATCHES = ["#f6d6da", "#e9a7b5", "#c9536e", "#8e1f3c", "#f3e6dc", "#d9b08c", "#ffffff", "#2b1b22"];

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-lp-accent/25 bg-lp-card/80 px-4 py-1.5 text-xs font-semibold text-lp-accent backdrop-blur">{children}</span>;
}

function Head({ eyebrow, title, action }: { eyebrow: string; title: string; action?: React.ReactNode }) {
  const [a, b] = splitTitle(title);
  return (
    <Reveal className="mb-10 flex flex-col items-center gap-5 text-center sm:mb-14">
      <Pill>
        <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
      </Pill>
      <h2 className="max-w-3xl text-[2.2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-lp-ink sm:text-5xl">
        {a} <span className="bg-gradient-to-r from-lp-accent to-lp-gold bg-clip-text font-serif font-normal italic text-transparent">{b}</span>
      </h2>
      {action}
    </Reveal>
  );
}

/** "Gloss": a bright, glossy nail-studio home. Pill-shaped photo trio in the
 * hero, a strip of polish swatches, the menu as soft rounded cards, an
 * Instagram-style inspiration grid and round team portraits. */
export function GlossHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const [t1, t2] = splitTitle(p.title, 2);
  const pics = [p.heroSlides[0], p.heroSlides[1] ?? p.gallery.images[0], p.heroSlides[2] ?? p.gallery.images[1]].filter(Boolean) as string[];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lp-bg">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-lp-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-lp-gold/20 blur-3xl" />
        <div className="container relative grid grid-cols-1 items-center gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-2 lg:pb-20">
          <Reveal className="min-w-0 text-center lg:text-left">
            {p.eyebrow && <Pill>{p.eyebrow}</Pill>}
            <h1 className="mt-6 text-[2.8rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-lp-ink sm:text-6xl xl:text-7xl">
              {t1}{" "}
              <span className="bg-gradient-to-r from-lp-accent via-lp-gold to-lp-accent bg-clip-text font-serif font-normal italic text-transparent">{t2}</span>
            </h1>
            {p.text && <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-lp-muted lg:mx-0">{p.text}</p>}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-full bg-lp-accent px-8 py-4 font-bold text-lp-accent-ink shadow-[0_18px_40px_-16px_rgb(var(--lp-accent)/0.9)] transition-transform hover:-translate-y-0.5">
                <CalendarCheck className="h-5 w-5" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-full border border-lp-line bg-lp-card px-7 py-4 font-semibold text-lp-ink transition-colors hover:border-lp-accent">
                {s.viewAllServices} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-lp-muted lg:justify-start">
              {p.statusLabel && (
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-400" : "bg-lp-muted/50"}`} />
                  {p.statusLabel}
                </span>
              )}
              {p.rating && (
                <span className="inline-flex items-center gap-1.5">
                  <Stars rating={p.rating} size="h-3.5 w-3.5" /> <b className="text-lp-ink">{p.rating.toFixed(1)}</b> ({p.reviewCount})
                </span>
              )}
              <SiteSocialRow contact={p.contact} />
            </div>
          </Reveal>

          <div className="relative mx-auto flex w-full max-w-xl items-end justify-center gap-3 sm:gap-4">
            {pics.map((src, i) => (
              <Reveal key={src} delay={i * 150} className={`relative w-1/3 ${i === 1 ? "-translate-y-8" : ""}`}>
                <div className="relative aspect-[9/16] overflow-hidden rounded-full border-[5px] border-lp-card bg-lp-surface shadow-[0_30px_60px_-30px_rgb(var(--lp-accent)/0.7)]">
                  <Image src={src} alt="" fill priority={i === 0} sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
            <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-lp-card px-3 py-2 shadow-lg">
              {SWATCHES.slice(0, 6).map((c) => (
                <span key={c} className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: c }} />
              ))}
            </span>
          </div>
        </div>
      </section>

      {/* Swatch ribbon with the menu's groups */}
      <div className="overflow-hidden border-y border-lp-line bg-lp-surface py-4" aria-hidden>
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap pr-8 motion-reduce:animate-none">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className="flex items-center gap-8">
              {p.services.groups.map((g, i) => (
                <span key={g.id} className="flex items-center gap-8 text-lg font-bold text-lp-ink">
                  {g.name}
                  <span className="h-5 w-5 rounded-full" style={{ background: SWATCHES[(i + k) % SWATCHES.length], boxShadow: "inset 0 -3px 6px rgba(0,0,0,.15)" }} />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Menu as cards */}
      {p.services.enabled && p.services.groups.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-24">
          <div className="container">
            <Head
              eyebrow={s.servicesEyebrow}
              title={p.services.title || s.featuredServicesTitle}
              action={
                <a href={p.servicesHref} className="text-sm font-bold text-lp-accent">
                  {s.viewAllServices} ({p.services.total}) →
                </a>
              }
            />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {p.services.groups.map((g, gi) => (
                <Reveal key={g.id} delay={gi * 120} className="min-w-0 rounded-[2rem] border border-lp-line bg-lp-card p-6 shadow-[0_30px_60px_-45px_rgb(var(--lp-accent)/0.8)] sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="h-10 w-10 shrink-0 rounded-full" style={{ background: `linear-gradient(135deg, ${SWATCHES[gi * 2 % SWATCHES.length]}, ${SWATCHES[(gi * 2 + 1) % SWATCHES.length]})` }} />
                    <h3 className="text-xl font-extrabold text-lp-ink">{g.name}</h3>
                  </div>
                  <ul className="mt-5 space-y-1">
                    {g.services.map((sv) => (
                      <li key={sv.id}>
                        <a href={sv.href} className="group flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-lp-surface">
                          {sv.image && (
                            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                              <Image src={sv.image} alt="" fill sizes="48px" className="object-cover" />
                            </span>
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-semibold text-lp-ink">{sv.name}</span>
                            <span className="block truncate text-xs text-lp-muted">{sv.meta}</span>
                          </span>
                          <span className="shrink-0 rounded-full bg-lp-surface px-3 py-1 text-sm font-bold text-lp-accent group-hover:bg-lp-accent group-hover:text-lp-accent-ink">{sv.price}</span>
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

      {/* Offers */}
      {p.offers.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-24">
          <div className="container">
            <Head eyebrow={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-[2rem]", card: "shadow-[0_30px_60px_-45px_rgb(var(--lp-accent)/0.8)]" }} />
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-bg py-20 sm:py-24">
          <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {p.intro.image && (
              <Reveal className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[3rem] rounded-tl-[8rem] bg-lp-surface">
                  <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
                </div>
              </Reveal>
            )}
            <Reveal delay={120} className="min-w-0">
              <Pill>{s.aboutEyebrow}</Pill>
              {p.intro.title && <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.02em] text-lp-ink sm:text-4xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-5 whitespace-pre-line leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.highlights.enabled && p.highlights.items.length > 0 && (
                <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                  {p.highlights.items.map((h) => (
                    <li key={h.id} className="rounded-3xl bg-lp-surface p-4">
                      <p className="font-bold text-lp-ink">{h.title}</p>
                      {h.description && <p className="mt-1 text-xs leading-relaxed text-lp-muted">{h.description}</p>}
                    </li>
                  ))}
                </ul>
              )}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 rounded-full bg-lp-accent px-7 py-3.5 font-bold text-lp-accent-ink">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Inspiration grid */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-24">
          <div className="container">
            <Head eyebrow={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {p.gallery.images.map((url, i) => (
                <Reveal key={url} delay={(i % 3) * 90} className="group relative aspect-square overflow-hidden rounded-[1.75rem] bg-lp-card">
                  <Image src={url} alt="" fill sizes="(min-width: 640px) 30vw, 48vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-lp-accent/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-24">
          <div className="container">
            <Head eyebrow={s.teamEyebrow} title={s.teamTitle} />
            <div className="flex flex-wrap justify-center gap-8 sm:gap-12">
              {p.team.members.map((m, i) => (
                <Reveal key={m.id} delay={i * 100} className="w-36 text-center sm:w-44">
                  <div className="relative mx-auto aspect-square overflow-hidden rounded-full bg-lp-surface p-1 ring-2 ring-lp-accent/40 ring-offset-4 ring-offset-lp-bg">
                    {m.avatar ? (
                      <Image src={m.avatar} alt="" fill sizes="176px" className="rounded-full object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-4xl font-bold text-lp-accent">{m.name.charAt(0)}</span>
                    )}
                  </div>
                  <p className="mt-4 text-lg font-extrabold text-lp-ink">{m.name}</p>
                  {m.title && <p className="text-xs font-semibold text-lp-accent">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-24">
          <div className="container">
            <Head eyebrow={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-[2rem]" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
