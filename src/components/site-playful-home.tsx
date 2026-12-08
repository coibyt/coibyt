import Image from "next/image";
import { ArrowRight, Heart, PawPrint, Sparkles } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

const BLOBS = ["60% 40% 55% 45% / 50% 60% 40% 50%", "45% 55% 40% 60% / 55% 45% 60% 40%", "55% 45% 60% 40% / 40% 55% 45% 60%"];

/** A soft wave between two sections; `fill` is the colour of the next one. */
function Wave({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className={`block h-10 w-full sm:h-14 ${flip ? "rotate-180" : ""}`} aria-hidden>
      <path d="M0 30C180 60 360 0 540 20s360 40 540 20 270-40 360-30v50H0Z" className={fill} />
    </svg>
  );
}

function Title({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-lp-gold/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-lp-gold">
        <PawPrint className="h-3.5 w-3.5" /> {kicker}
      </span>
      <h2 className="mt-4 text-[2.3rem] font-extrabold leading-tight tracking-tight text-lp-ink sm:text-6xl">{title}</h2>
    </Reveal>
  );
}

/** "Playful": a cheerful pet spa. Blob-shaped photos, wavy dividers, a menu
 * of rounded sticker cards in rotating colours, polaroid-style gallery and
 * paw prints. */
export function PlayfulHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const second = p.heroSlides[1] ?? p.gallery.images[1];
  const tints = ["bg-lp-accent/10", "bg-lp-gold/10", "bg-lp-deep/10"];

  return (
    <>
      <style>{`@keyframes blobFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-10px) rotate(2deg)}}`}</style>

      {/* Hero */}
      <section className="relative overflow-hidden bg-lp-bg">
        <PawPrint aria-hidden className="absolute left-[6%] top-10 h-10 w-10 rotate-[-20deg] text-lp-accent/15" />
        <PawPrint aria-hidden className="absolute bottom-16 left-[42%] h-8 w-8 rotate-12 text-lp-gold/20" />
        <div className="container grid grid-cols-1 items-center gap-12 py-14 sm:py-20 lg:grid-cols-2">
          <Reveal className="min-w-0">
            {p.eyebrow && (
              <span className="inline-flex items-center gap-2 rounded-full bg-lp-card px-4 py-2 text-sm font-bold text-lp-accent shadow-sm">
                <Sparkles className="h-4 w-4" /> {p.eyebrow}
              </span>
            )}
            <h1 className="mt-6 text-[2.9rem] font-extrabold leading-[1.02] tracking-tight text-lp-ink sm:text-7xl">{p.title}</h1>
            {p.text && <p className="mt-6 max-w-lg text-lg leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-full bg-lp-accent px-8 py-4 text-base font-extrabold text-lp-accent-ink shadow-[0_6px_0_rgb(var(--lp-ink)/0.18)] transition-transform hover:-translate-y-0.5">
                <PawPrint className="h-5 w-5" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-full border-2 border-lp-ink/15 bg-lp-card px-7 py-[14px] font-bold text-lp-ink transition-colors hover:border-lp-accent">
                {s.viewAllServices} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-lp-muted">
              {p.statusLabel && (
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-muted/50"}`} />
                  {p.statusLabel}
                </span>
              )}
              {p.rating && (
                <span className="inline-flex items-center gap-1.5">
                  <Stars rating={p.rating} size="h-4 w-4" /> {p.rating.toFixed(1)} ({p.reviewCount})
                </span>
              )}
              <SiteSocialRow contact={p.contact} />
            </div>
          </Reveal>
          <Reveal delay={150} className="relative mx-auto w-full max-w-lg">
            <div aria-hidden className="absolute -inset-4 bg-lp-gold/25" style={{ borderRadius: BLOBS[1] }} />
            <div className="relative aspect-square overflow-hidden bg-lp-surface shadow-2xl motion-safe:animate-[blobFloat_8s_ease-in-out_infinite]" style={{ borderRadius: BLOBS[0] }}>
              {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 42vw, 92vw" className="object-cover" />}
            </div>
            {second && (
              <div className="absolute -bottom-4 -left-2 h-32 w-32 overflow-hidden border-[6px] border-lp-card shadow-xl sm:h-40 sm:w-40" style={{ borderRadius: BLOBS[2] }}>
                <Image src={second} alt="" fill sizes="160px" className="object-cover" />
              </div>
            )}
            <span className="absolute -right-1 top-6 inline-flex rotate-6 items-center gap-1.5 rounded-2xl bg-lp-card px-4 py-2.5 text-sm font-extrabold text-lp-ink shadow-lg">
              <Heart className="h-4 w-4 fill-lp-accent text-lp-accent" /> {p.name}
            </span>
          </Reveal>
        </div>
      </section>

      <Wave fill="fill-lp-surface" />

      {/* Menu: sticker cards */}
      {p.services.enabled && p.services.groups.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
            <div className="space-y-12">
              {p.services.groups.map((g, gi) => (
                <div key={g.id}>
                  <h3 className="mb-5 flex items-center gap-2 text-2xl font-extrabold text-lp-ink">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full ${tints[gi % 3]}`}>
                      <PawPrint className="h-4 w-4 text-lp-accent" />
                    </span>
                    {g.name}
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {g.services.map((sv, i) => (
                      <Reveal key={sv.id} delay={(i % 3) * 80}>
                        <a
                          href={sv.href}
                          className={`group flex h-full flex-col rounded-[1.75rem] border-2 border-lp-card bg-lp-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-lp-accent/40 hover:shadow-lg ${i % 2 ? "sm:rotate-[0.6deg]" : "sm:-rotate-[0.6deg]"}`}
                        >
                          <span className="text-lg font-extrabold leading-snug text-lp-ink">{sv.name}</span>
                          <span className="mt-1 text-sm font-semibold text-lp-muted">{sv.meta}</span>
                          <span className="mt-auto flex items-center justify-between pt-5">
                            <span className={`rounded-full px-4 py-1.5 text-base font-extrabold text-lp-ink ${tints[i % 3]}`}>{sv.price}</span>
                            <ArrowRight className="h-5 w-5 text-lp-accent transition-transform group-hover:translate-x-1" />
                          </span>
                        </a>
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-full bg-lp-ink px-7 py-3.5 font-bold text-lp-bg">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      <Wave fill="fill-lp-bg" flip />

      {/* Highlights */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-20">
          <div className="container grid gap-6 md:grid-cols-3">
            {p.highlights.items.map((h, i) => (
              <Reveal key={h.id} delay={i * 120} className={`rounded-[2rem] p-7 ${tints[i % 3]}`}>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lp-card text-2xl shadow-sm">{["🛁", "✂️", "💛", "🐾", "🌿", "⭐"][i] ?? "🐾"}</span>
                <p className="mt-5 text-xl font-extrabold text-lp-ink">{h.title}</p>
                {h.description && <p className="mt-2 text-sm leading-relaxed text-lp-muted">{h.description}</p>}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-bg pb-20 sm:pb-28">
          <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {p.intro.image && (
              <Reveal className="relative mx-auto w-full max-w-md">
                <div className="relative aspect-square overflow-hidden shadow-xl" style={{ borderRadius: BLOBS[2] }}>
                  <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
                </div>
              </Reveal>
            )}
            <Reveal delay={120} className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-lp-accent/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-lp-accent">{s.aboutEyebrow}</span>
              {p.intro.title && <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-lp-ink sm:text-5xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 rounded-full bg-lp-accent px-7 py-3.5 font-bold text-lp-accent-ink">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Offers */}
      {p.offers.length > 0 && (
        <>
          <Wave fill="fill-lp-surface" />
          <section className="bg-lp-surface py-16 sm:py-24">
            <div className="container">
              <Title kicker={x.offersEyebrow} title={x.runningTitle} />
              <HomeOffers p={p} tone={{ radius: "rounded-[2rem]", title: "font-extrabold", card: "border-2 border-lp-card shadow-sm" }} />
            </div>
          </section>
          <Wave fill="fill-lp-bg" flip />
        </>
      )}

      {/* Gallery: polaroids */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-8">
              {p.gallery.images.map((url, i) => (
                <Reveal key={url} delay={(i % 3) * 90}>
                  <div className={`bg-lp-card p-2.5 pb-8 shadow-lg transition-transform hover:rotate-0 hover:scale-[1.03] sm:p-3 sm:pb-10 ${["-rotate-2", "rotate-2", "-rotate-1", "rotate-1"][i % 4]}`}>
                    <div className="relative aspect-square overflow-hidden bg-lp-surface">
                      <Image src={url} alt="" fill sizes="(min-width: 640px) 30vw, 46vw" className="object-cover" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {p.team.members.map((m, i) => (
                <Reveal key={m.id} delay={i * 100} className="text-center">
                  <div className="relative mx-auto aspect-square w-full max-w-[13rem] overflow-hidden border-[5px] border-lp-card bg-lp-surface shadow-lg" style={{ borderRadius: BLOBS[i % 3] }}>
                    {m.avatar ? (
                      <Image src={m.avatar} alt="" fill sizes="(min-width: 1024px) 18vw, 44vw" className="object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-5xl font-extrabold text-lp-accent">{m.name.charAt(0)}</span>
                    )}
                  </div>
                  <p className="mt-4 text-lg font-extrabold text-lp-ink">{m.name}</p>
                  {m.title && <p className="mt-0.5 text-sm font-semibold text-lp-muted">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <>
          <Wave fill="fill-lp-surface" />
          <section className="bg-lp-surface py-16 sm:py-24">
            <div className="container">
              <Title kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
              <HomeReviews p={p} tone={{ radius: "rounded-[2rem]", card: "border-2 border-lp-card shadow-sm" }} />
            </div>
          </section>
        </>
      )}

      {p.tail}
    </>
  );
}
