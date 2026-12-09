import Image from "next/image";
import { ArrowRight, Heart, PawPrint } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

const PAPER = {
  backgroundImage: "radial-gradient(rgb(var(--lp-line)) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
};
const TILTS = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"];
const NOTES = ["bg-[#fff3a8]", "bg-[#ffd6e0]", "bg-[#c9f0e4]"];

function Tape({ className = "" }: { className?: string }) {
  return <span className={`absolute left-1/2 top-0 z-10 h-6 w-20 -translate-x-1/2 -translate-y-1/2 -rotate-3 bg-lp-gold/45 shadow-sm ${className}`} aria-hidden />;
}

function Polaroid({ src, caption, tilt, sizes, priority = false }: { src: string; caption?: string; tilt: string; sizes: string; priority?: boolean }) {
  return (
    <figure className={`relative bg-white p-3 pb-12 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] ${tilt}`}>
      <Tape />
      <div className="relative aspect-square overflow-hidden bg-lp-surface">
        <Image src={src} alt="" fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
      {caption && <figcaption className="absolute inset-x-3 bottom-3 truncate text-center font-serif text-lg italic text-neutral-700">{caption}</figcaption>}
    </figure>
  );
}

function Title({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-12 text-center sm:mb-16">
      <p className="mx-auto w-fit -rotate-2 bg-lp-accent px-4 py-1 text-sm font-bold text-lp-accent-ink">{kicker}</p>
      <h2 className="mt-4 font-serif text-4xl font-bold italic text-lp-ink sm:text-6xl">{title}</h2>
    </Reveal>
  );
}

/** "Collage": a scrapbook pinned to a dotted board. Taped polaroids, sticky
 * notes for the reasons to choose you, services as stamped tickets with a
 * round price stamp, a handwritten feel. For dog training, pet care, kids'
 * classes, crafts and anything warm and personal. */
export function CollageHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const photos = [...p.heroSlides, ...p.gallery.images].filter((v, i, a) => a.indexOf(v) === i);
  const services = p.services.groups.flatMap((g) => g.services);
  const team = p.team.enabled ? p.team.members : [];

  return (
    <div className="bg-lp-bg" style={PAPER}>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="container grid min-h-[min(calc(100svh-5rem),800px)] grid-cols-1 items-center gap-14 py-14 lg:grid-cols-2">
          <Reveal className="relative">
            {p.eyebrow && (
              <p className="inline-flex -rotate-2 items-center gap-2 bg-[#fff3a8] px-4 py-2 font-serif text-lg italic text-neutral-800 shadow-md">
                <PawPrint className="h-4 w-4" /> {p.eyebrow}
              </p>
            )}
            <h1 className="mt-6 font-serif text-[3rem] font-bold leading-[1.02] text-lp-ink sm:text-[5rem]">{p.title}</h1>
            <svg viewBox="0 0 300 20" className="-mt-1 h-4 w-64 text-lp-accent" aria-hidden>
              <path d="M2 14C60 4 120 4 180 10s90 6 116-2" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            </svg>
            {p.text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href={p.bookHref} className="inline-flex -rotate-1 items-center gap-2 rounded-xl border-2 border-lp-ink bg-lp-accent px-7 py-4 font-bold text-lp-accent-ink shadow-[4px_4px_0_0_rgb(var(--lp-ink))] transition-transform hover:rotate-0">
                {p.bookLabel} <ArrowRight className="h-4 w-4" />
              </a>
              <a href={p.servicesHref} className="font-serif text-lg italic text-lp-ink underline decoration-lp-accent decoration-wavy underline-offset-4">
                {s.viewAllServices}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-lp-muted">
              <SiteSocialRow contact={p.contact} />
              {p.rating && (
                <span className="flex items-center gap-2">
                  <Stars rating={p.rating} size="h-3.5 w-3.5" /> <b className="text-lp-ink">{p.rating.toFixed(1)}</b> ({p.reviewCount})
                </span>
              )}
              {p.statusLabel && (
                <span className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-line"}`} /> {p.statusLabel}
                </span>
              )}
            </div>
          </Reveal>
          <Reveal delay={120} className="relative mx-auto h-[26rem] w-full max-w-lg sm:h-[32rem]">
            {photos[0] && (
              <div className="absolute left-0 top-4 w-[62%]">
                <Polaroid src={photos[0]} caption={p.name} tilt="-rotate-6" sizes="(min-width: 1024px) 25vw, 60vw" priority />
              </div>
            )}
            {photos[1] && (
              <div className="absolute right-0 top-0 w-[48%]">
                <Polaroid src={photos[1]} tilt="rotate-6" sizes="(min-width: 1024px) 20vw, 45vw" />
              </div>
            )}
            {photos[2] && (
              <div className="absolute bottom-0 right-[12%] w-[46%]">
                <Polaroid src={photos[2]} tilt="-rotate-2" sizes="(min-width: 1024px) 20vw, 45vw" />
              </div>
            )}
            <Heart className="absolute bottom-10 left-4 h-14 w-14 rotate-12 fill-lp-accent text-lp-accent" aria-hidden />
          </Reveal>
        </div>
      </section>

      {/* Sticky notes */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container">
            {p.highlights.title && <Title kicker={s.aboutEyebrow} title={p.highlights.title} />}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {p.highlights.items.slice(0, 3).map((h, i) => (
                <Reveal key={h.id} delay={i * 100} className={`relative p-7 pt-9 text-neutral-800 shadow-[0_14px_24px_-12px_rgba(0,0,0,0.35)] ${NOTES[i]} ${TILTS[i]}`}>
                  <span className="absolute left-1/2 top-3 h-4 w-4 -translate-x-1/2 rounded-full bg-lp-accent shadow" aria-hidden />
                  <h3 className="font-serif text-2xl font-bold italic leading-tight">{h.title}</h3>
                  {h.description && <p className="mt-3 leading-relaxed text-neutral-700">{h.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ticket stubs */}
      {p.services.enabled && services.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {services.slice(0, 6).map((sv, i) => (
                <Reveal key={sv.id} delay={(i % 2) * 80}>
                  <a href={sv.href} className={`group relative flex items-stretch overflow-hidden rounded-2xl border-2 border-dashed border-lp-ink/40 bg-lp-card transition-transform hover:-translate-y-1 ${i % 2 ? "md:rotate-1" : "md:-rotate-1"}`}>
                    {sv.image && (
                      <span className="relative hidden w-28 shrink-0 sm:block">
                        <Image src={sv.image} alt="" fill sizes="112px" className="object-cover" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1 p-5">
                      <span className="block font-serif text-2xl font-bold leading-tight text-lp-ink">{sv.name}</span>
                      <span className="mt-1 block text-sm text-lp-muted">{sv.meta}</span>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-lp-accent">
                        {p.bookLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </span>
                    <span className="relative flex w-28 shrink-0 items-center justify-center border-l-2 border-dashed border-lp-ink/40 bg-lp-surface">
                      <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-lp-bg" />
                      <span className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-lp-bg" />
                      <span className="flex h-20 w-20 -rotate-12 items-center justify-center rounded-full border-[3px] border-double border-lp-accent p-1 text-center text-sm font-black leading-tight text-lp-accent">{sv.price}</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-center">
              <a href={p.servicesHref} className="font-serif text-xl italic text-lp-ink underline decoration-lp-accent decoration-wavy underline-offset-4">
                {s.viewAllServices} ({p.services.total})
              </a>
            </p>
          </div>
        </section>
      )}

      {/* About: letter with a photo */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="py-16 sm:py-24">
          <div className="container grid grid-cols-1 items-center gap-14 lg:grid-cols-[2fr_3fr]">
            {p.intro.image && (
              <Reveal className="mx-auto w-full max-w-sm">
                <Polaroid src={p.intro.image} tilt="rotate-3" sizes="(min-width: 1024px) 30vw, 80vw" />
              </Reveal>
            )}
            <Reveal delay={120} className="relative rounded-sm bg-lp-card p-8 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] sm:p-12" >
              <span className="absolute inset-y-0 left-10 w-px bg-lp-accent/30" aria-hidden />
              <div className="pl-6">
                <p className="text-sm font-bold text-lp-accent">{s.aboutEyebrow}</p>
                {p.intro.title && <h2 className="mt-2 font-serif text-4xl font-bold italic leading-tight text-lp-ink">{p.intro.title}</h2>}
                {p.intro.text && (
                  <p className="mt-5 whitespace-pre-line text-lg leading-[2rem] text-lp-muted" style={{ backgroundImage: "linear-gradient(transparent calc(2rem - 1px), rgb(var(--lp-line)) 1px)", backgroundSize: "100% 2rem" }}>
                    {p.intro.text}
                  </p>
                )}
                {p.intro.buttonLabel && (
                  <a href={p.intro.buttonHref} className="mt-7 inline-flex items-center gap-2 rounded-xl border-2 border-lp-ink bg-[#fff3a8] px-6 py-3 font-bold text-neutral-800 shadow-[3px_3px_0_0_rgb(var(--lp-ink))]">
                    {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {team.map((m, i) =>
                m.avatar ? (
                  <Reveal key={m.id} delay={(i % 4) * 80}>
                    <Polaroid src={m.avatar} caption={m.name} tilt={TILTS[i % TILTS.length]} sizes="(min-width: 1024px) 22vw, 45vw" />
                    {m.title && <p className="mt-3 text-center text-sm text-lp-muted">{m.title}</p>}
                  </Reveal>
                ) : (
                  <Reveal key={m.id} className={`p-6 text-center ${NOTES[i % 3]} ${TILTS[i % TILTS.length]}`}>
                    <p className="font-serif text-xl font-bold italic text-neutral-800">{m.name}</p>
                    {m.title && <p className="text-sm text-neutral-700">{m.title}</p>}
                  </Reveal>
                ),
              )}
            </div>
          </div>
        </section>
      )}

      {p.offers.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container">
            <Title kicker={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-2xl", card: "border-2 border-dashed border-lp-ink/40", title: "font-serif text-xl italic" }} />
          </div>
        </section>
      )}

      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-10">
              {p.gallery.images.slice(0, 6).map((img, i) => (
                <Reveal key={img} delay={(i % 3) * 70}>
                  <Polaroid src={img} tilt={TILTS[i]} sizes="(min-width: 640px) 30vw, 45vw" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-sm", card: "!border-0 !bg-[#fff3a8] text-neutral-800 shadow-md odd:-rotate-1 even:rotate-1 [&_blockquote]:!text-neutral-800 [&_blockquote]:font-serif [&_blockquote]:text-lg [&_blockquote]:italic" }} />
          </div>
        </section>
      )}

      {p.tail}
    </div>
  );
}
