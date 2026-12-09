import Image from "next/image";
import { ArrowRight, CalendarCheck, Check, Plus } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

function Block({ n, kicker, title, children }: { n: number; kicker: string; title?: string | null; children: React.ReactNode }) {
  return (
    <section className="border-t border-lp-line px-5 py-14 sm:px-10 sm:py-20 lg:px-14">
      <Reveal>
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-lp-muted">
          <span className="text-lp-accent">{String(n).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-lp-line" /> {kicker}
        </p>
        {title && <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-lp-ink sm:text-[2.6rem]">{title}</h2>}
      </Reveal>
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  );
}

/** "Split": the screen cut in two. On wide screens a large photo stays fixed
 * on the left while every section scrolls past on the right, numbered like
 * chapters; on phones the photo opens the page. For clinics, vets, therapists
 * and anyone whose single strong photo tells the story. */
export function SplitHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const services = p.services.groups.flatMap((g) => g.services);
  const team = p.team.enabled ? p.team.members : [];
  let n = 0;

  return (
    <>
      <div className="bg-lp-bg lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        {/* Fixed photo */}
        <div className="relative h-[62svh] lg:sticky lg:top-0 lg:h-[100svh]">
          {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white sm:bottom-8 sm:left-8 sm:right-8">
            <span className="text-sm font-semibold uppercase tracking-[0.25em]">{p.name}</span>
            {p.rating && (
              <span className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm backdrop-blur">
                <Stars rating={p.rating} size="h-3.5 w-3.5" /> {p.rating.toFixed(1)} ({p.reviewCount})
              </span>
            )}
          </div>
        </div>

        {/* Scrolling column */}
        <div className="min-w-0">
          <section className="px-5 py-12 sm:px-10 sm:py-20 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:px-14">
            <Reveal>
              {p.eyebrow && <p className="text-sm font-semibold text-lp-accent">{p.eyebrow}</p>}
              <h1 className="mt-4 text-[2.7rem] font-semibold leading-[1.04] tracking-tight text-lp-ink sm:text-6xl">{p.title}</h1>
              {p.text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-lp-muted">{p.text}</p>}
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-full bg-lp-accent px-7 py-4 text-sm font-semibold text-lp-accent-ink transition-transform hover:-translate-y-0.5">
                  <CalendarCheck className="h-4 w-4" /> {p.bookLabel}
                </a>
                <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-full border border-lp-line bg-lp-card px-7 py-4 text-sm font-semibold text-lp-ink">
                  {s.viewAllServices} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-6 text-sm text-lp-muted">
                <SiteSocialRow contact={p.contact} />
                {p.statusLabel && (
                  <span className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-line"}`} /> {p.statusLabel}
                  </span>
                )}
              </div>
              {p.highlights.enabled && p.highlights.items.length > 0 && (
                <ul className="mt-12 grid gap-3 sm:grid-cols-3">
                  {p.highlights.items.slice(0, 3).map((h) => (
                    <li key={h.id} className="flex items-start gap-2 text-sm font-semibold text-lp-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lp-gold/20 text-lp-gold">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {h.title}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </section>

          {p.services.enabled && services.length > 0 && (
            <Block n={++n} kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle}>
              {p.services.groups.map((g) => (
                <div key={g.id} className="mb-8 last:mb-0">
                  <p className="mb-2 text-sm font-semibold text-lp-accent">{g.name}</p>
                  <ul className="divide-y divide-lp-line border-y border-lp-line">
                    {g.services.map((sv) => (
                      <li key={sv.id}>
                        <a href={sv.href} className="group flex items-center gap-4 py-4">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-lp-line text-lp-muted transition-colors group-hover:border-lp-accent group-hover:bg-lp-accent group-hover:text-lp-accent-ink">
                            <Plus className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold text-lp-ink">{sv.name}</span>
                            <span className="block truncate text-sm text-lp-muted">{sv.meta}</span>
                          </span>
                          <span className="shrink-0 font-semibold tabular-nums text-lp-ink">{sv.price}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Block>
          )}

          {p.highlights.enabled && p.highlights.items.length > 0 && (
            <Block n={++n} kicker={s.aboutEyebrow} title={p.highlights.title}>
              <div className="space-y-6">
                {p.highlights.items.slice(0, 4).map((h, i) => (
                  <Reveal key={h.id} delay={i * 70} className="grid grid-cols-[3rem_1fr] gap-4">
                    <span className="text-3xl font-light text-lp-gold">{i + 1}</span>
                    <span>
                      <span className="block text-lg font-semibold text-lp-ink">{h.title}</span>
                      {h.description && <span className="mt-1 block leading-relaxed text-lp-muted">{h.description}</span>}
                    </span>
                  </Reveal>
                ))}
              </div>
            </Block>
          )}

          {p.intro.enabled && (p.intro.title || p.intro.text) && (
            <Block n={++n} kicker={s.aboutEyebrow} title={p.intro.title}>
              {p.intro.image && (
                <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-2xl bg-lp-surface">
                  <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              )}
              {p.intro.text && <p className="whitespace-pre-line text-lg leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-7 inline-flex items-center gap-2 font-semibold text-lp-accent">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Block>
          )}

          {team.length > 0 && (
            <Block n={++n} kicker={s.teamEyebrow} title={s.teamTitle}>
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
                {team.map((m) => (
                  <div key={m.id}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-lp-surface">
                      {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />}
                    </div>
                    <p className="mt-3 font-semibold text-lp-ink">{m.name}</p>
                    {m.title && <p className="text-sm text-lp-muted">{m.title}</p>}
                  </div>
                ))}
              </div>
            </Block>
          )}

          {p.offers.length > 0 && (
            <Block n={++n} kicker={x.offersEyebrow} title={x.runningTitle}>
              <HomeOffers p={p} tone={{ radius: "rounded-2xl" }} />
            </Block>
          )}

          {p.gallery.enabled && p.gallery.images.length > 0 && (
            <Block n={++n} kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle}>
              <div className="grid grid-cols-2 gap-3">
                {p.gallery.images.slice(0, 6).map((img, i) => (
                  <div key={img} className={`relative overflow-hidden rounded-2xl bg-lp-surface ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"}`}>
                    <Image src={img} alt="" fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </Block>
          )}

          {p.reviews.enabled && p.reviews.items.length > 0 && (
            <Block n={++n} kicker={s.reviewsEyebrow} title={s.testimonialsTitle}>
              <HomeReviews p={p} tone={{ radius: "rounded-2xl" }} />
            </Block>
          )}
        </div>
      </div>

      {p.tail}
    </>
  );
}
