import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarCheck, Clock } from "lucide-react";
import { formatMoney } from "@/lib/money";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { offerPageStrings } from "@/lib/offers/strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { OfferCountdown } from "@/components/offers/offer-countdown";
import type { SereneHomeProps } from "@/components/site-serene-home";

/** Same data as the Serene design. */
export type AtelierHomeProps = SereneHomeProps;

const num = (i: number) => String(i + 1).padStart(2, "0");

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-lp-gold ${className}`}>
      <span className="h-px w-10 bg-current" />
      {children}
    </p>
  );
}

/** A heading whose last words switch to italic serif, like a magazine cover. */
function EditorialTitle({ text, className = "" }: { text: string; className?: string }) {
  const words = text.trim().split(/\s+/);
  const cut = words.length > 3 ? words.length - 2 : words.length > 1 ? words.length - 1 : words.length;
  const head = words.slice(0, cut).join(" ");
  const tail = words.slice(cut).join(" ");
  return (
    <span className={className}>
      {head}
      {tail && (
        <>
          {" "}
          <span className="font-serif font-normal normal-case italic tracking-normal text-lp-gold">{tail}</span>
        </>
      )}
    </span>
  );
}

function SectionHead({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: React.ReactNode }) {
  return (
    <Reveal className="mb-12 flex flex-col gap-6 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="mt-5 text-[2.3rem] font-bold uppercase leading-[1.1] tracking-[-0.02em] text-lp-ink sm:text-6xl">
          <EditorialTitle text={title} />
        </h2>
      </div>
      {action}
    </Reveal>
  );
}

/** The "Atelier" home page: an editorial, fashion-magazine layout for hair
 * studios, colour bars and brow and lash ateliers. Big uppercase type with
 * italic serif accents, a split hero, numbered service chapters, a lookbook
 * gallery and portrait team cards. */
export function AtelierHome(p: AtelierHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const os = offerPageStrings(p.locale);
  const [main, second] = [p.heroSlides[0], p.heroSlides[1] ?? p.gallery.images[0]];
  const ribbon = p.services.groups.map((g) => g.name).filter(Boolean);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-lp-bg">
        <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-lp-gold/10 blur-3xl" />
        <div className="container relative grid grid-cols-1 gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24 lg:pt-16">
          <Reveal className="relative z-10 min-w-0 lg:col-span-6">
            {p.eyebrow && <Eyebrow>{p.eyebrow}</Eyebrow>}
            <h1 className="mt-6 text-[2.9rem] font-bold uppercase leading-[1.08] tracking-[-0.03em] text-lp-ink sm:text-[4.6rem] xl:text-[5.4rem]">
              <EditorialTitle text={p.title} />
            </h1>
            {p.text && <p className="mt-7 max-w-xl whitespace-pre-line text-lg leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={p.bookHref}
                className="inline-flex items-center gap-2.5 rounded-full bg-lp-accent px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-lp-accent-ink shadow-[0_20px_44px_-18px_rgb(var(--lp-accent)/0.9)] transition-transform hover:-translate-y-0.5"
              >
                <CalendarCheck className="h-4 w-4" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-lp-ink">
                {s.viewAllServices}
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-lp-ink/25 transition-colors group-hover:border-lp-gold group-hover:text-lp-gold">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-lp-line pt-6 text-sm text-lp-muted">
              {p.statusLabel && (
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-400" : "bg-lp-muted/50"}`} />
                  {p.statusLabel}
                </span>
              )}
              {p.rating && (
                <span className="inline-flex items-center gap-2">
                  <Stars rating={p.rating} size="h-3.5 w-3.5" />
                  <span className="font-semibold text-lp-ink">{p.rating.toFixed(1)}</span>({p.reviewCount})
                </span>
              )}
              <SiteSocialRow contact={p.contact} />
            </div>
          </Reveal>

          {main && (
            <div className="relative lg:col-span-6">
              <Reveal className="relative ml-auto w-[88%] sm:w-[80%] lg:w-[86%]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-lp-surface shadow-[0_50px_90px_-40px_rgba(0,0,0,0.8)]">
                  <Image src={main} alt="" fill priority sizes="(min-width: 1024px) 45vw, 85vw" className="object-cover animate-kenburns motion-reduce:animate-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                </div>
                <span className="pointer-events-none absolute -right-3 top-8 hidden origin-top-right translate-x-full rotate-90 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.4em] text-lp-muted sm:block">
                  {p.name}
                </span>
              </Reveal>
              {second && (
                <Reveal delay={200} className="absolute -bottom-6 left-0 w-[42%] sm:w-[36%]">
                  <div className="relative aspect-square overflow-hidden rounded-[1rem] border-[6px] border-lp-bg bg-lp-surface shadow-2xl animate-float-y motion-reduce:animate-none">
                    <Image src={second} alt="" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
                  </div>
                </Reveal>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Ribbon of services, in outline type ---------- */}
      {ribbon.length > 0 && (
        <div className="overflow-hidden border-y border-lp-line bg-lp-bg py-6" aria-hidden>
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap pr-12 motion-reduce:animate-none">
            {[0, 1].map((k) => (
              <span key={k} className="flex gap-12">
                {[...ribbon, ...ribbon].map((t, i) => (
                  <span key={i} className="flex items-center gap-12 text-5xl font-bold uppercase tracking-[-0.02em] sm:text-7xl">
                    <span className={i % 2 ? "font-serif font-normal normal-case italic text-lp-gold" : "text-transparent [-webkit-text-stroke:1px_rgb(var(--lp-ink)/0.5)]"}>{t}</span>
                    <span className="text-2xl text-lp-gold">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ---------- Service chapters ---------- */}
      {p.services.enabled && p.services.groups.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <SectionHead
              eyebrow={s.servicesEyebrow}
              title={p.services.title || s.featuredServicesTitle}
              action={
                <a href={p.servicesHref} className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-lp-ink">
                  {s.viewAllServices} <span className="text-lp-muted">({p.services.total})</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              }
            />
            <div>
              {p.services.groups.map((g, gi) => {
                const cover = g.services.find((sv, k) => k > 0 && sv.image)?.image ?? g.services.find((sv) => sv.image)?.image ?? null;
                return (
                  <Reveal key={g.id} className="grid grid-cols-1 gap-8 border-t border-lp-line py-12 sm:py-16 lg:grid-cols-12 lg:gap-14">
                    {cover && (
                      <div className={`relative lg:col-span-5 ${gi % 2 ? "lg:order-2" : ""}`}>
                        <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-lp-card lg:aspect-[4/5]">
                          <Image src={cover} alt="" fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover grayscale-[35%] transition-all duration-[1200ms] group-hover:scale-105 group-hover:grayscale-0" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <span className="absolute bottom-4 left-5 font-serif text-7xl italic leading-none text-white/90">{num(gi)}</span>
                        </div>
                      </div>
                    )}
                    <div className={cover ? "lg:col-span-7" : "lg:col-span-12"}>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lp-gold">
                        {num(gi)} / {num(p.services.groups.length - 1)}
                      </p>
                      <h3 className="mt-3 text-3xl font-bold uppercase tracking-[-0.01em] text-lp-ink sm:text-4xl">{g.name}</h3>
                      <ul className="mt-8">
                        {g.services.map((sv) => (
                          <li key={sv.id}>
                            <a href={sv.href} className="group flex items-center gap-4 border-b border-lp-line py-4">
                              {sv.image && (
                                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-lp-card">
                                  <Image src={sv.image} alt="" fill sizes="56px" className="object-cover" />
                                </span>
                              )}
                              <span className="min-w-0 flex-1">
                                <span className="flex items-baseline gap-3">
                                  <span className="font-semibold text-lp-ink transition-colors group-hover:text-lp-gold">{sv.name}</span>
                                  <span className="mb-1 hidden flex-1 border-b border-dotted border-lp-muted/40 sm:block" />
                                  <span className="ml-auto shrink-0 font-serif text-lg italic text-lp-gold">{sv.price}</span>
                                </span>
                                <span className="mt-1 block truncate text-sm text-lp-muted">{sv.meta}</span>
                              </span>
                              <ArrowUpRight className="h-4 w-4 shrink-0 text-lp-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lp-gold" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ---------- About: photo with an overlapping card ---------- */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="overflow-hidden bg-lp-bg py-20 sm:py-28">
          <div className="container grid grid-cols-1 items-center lg:grid-cols-12">
            {p.intro.image && (
              <Reveal className="relative lg:col-span-8 lg:col-start-1 lg:row-start-1">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-lp-surface sm:aspect-[16/11]">
                  <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 60vw, 95vw" className="object-cover" />
                </div>
              </Reveal>
            )}
            <Reveal
              delay={150}
              className={`relative z-10 rounded-[1.25rem] border border-lp-line bg-lp-card p-8 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:p-12 ${
                p.intro.image ? "-mt-16 mx-3 sm:mx-10 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0" : "lg:col-span-8 lg:col-start-3"
              }`}
            >
              <Eyebrow>{s.aboutEyebrow}</Eyebrow>
              {p.intro.title && (
                <h2 className="mt-5 text-3xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-lp-ink sm:text-[2.6rem]">
                  <EditorialTitle text={p.intro.title} />
                </h2>
              )}
              {p.intro.text && <p className="mt-6 whitespace-pre-line leading-[1.85] text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="group mt-8 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-lp-ink">
                  {p.intro.buttonLabel}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lp-accent text-lp-accent-ink transition-transform group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* ---------- Offers ---------- */}
      {p.offers.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <SectionHead
              eyebrow={x.offersEyebrow}
              title={x.runningTitle}
              action={
                p.moreOffers ? (
                  <a href={`/site/${p.slug}/offers?locale=${p.locale}`} className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-lp-ink">
                    {x.allOffers} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                ) : (
                  <p className="max-w-sm text-sm leading-relaxed text-lp-muted">{x.offersText}</p>
                )
              }
            />
            <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0">
              {p.offers.map((o, i) => (
                <Reveal key={o.slug} delay={(i % 2) * 120} className="w-[85%] shrink-0 snap-center md:w-auto">
                  <a href={`/site/${p.slug}/o/${o.slug}?locale=${p.locale}`} className="group grid h-full grid-cols-1 overflow-hidden rounded-[1.25rem] border border-lp-line bg-lp-card sm:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative aspect-[4/3] overflow-hidden bg-lp-bg sm:aspect-auto sm:min-h-[16rem]">
                      {o.image && <Image src={o.image} alt="" fill sizes="(min-width: 768px) 22vw, 85vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-110" />}
                    </div>
                    <div className="flex flex-col p-6 sm:p-7">
                      {o.pct > 0 && (
                        <span className="font-serif text-6xl italic leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--lp-gold))]">-{o.pct}%</span>
                      )}
                      <h3 className="mt-4 text-lg font-bold uppercase leading-snug tracking-[-0.01em] text-lp-ink">{o.title}</h3>
                      {o.offerCents !== null && o.priceCents !== null && (
                        <p className="mt-2 flex items-baseline gap-2">
                          <span className="font-serif text-2xl italic text-lp-gold">{formatMoney(o.offerCents, o.currency, p.locale)}</span>
                          {o.pct > 0 && <span className="text-sm text-lp-muted line-through">{formatMoney(o.priceCents, o.currency, p.locale)}</span>}
                        </p>
                      )}
                      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                        {o.endsAt ? (
                          <span className="flex items-center gap-1.5 text-xs text-lp-muted">
                            <Clock className="h-3.5 w-3.5" />
                            <OfferCountdown endsAt={o.endsAt} labels={os} size="sm" />
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lp-accent text-lp-accent-ink transition-transform group-hover:rotate-45">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Highlights, on an accent band ---------- */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="bg-lp-accent py-20 text-lp-accent-ink sm:py-24">
          <div className="container">
            {p.highlights.title && (
              <Reveal>
                <h2 className="max-w-3xl text-[2.2rem] font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-5xl">{p.highlights.title}</h2>
              </Reveal>
            )}
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {p.highlights.items.map((h, i) => (
                <Reveal key={h.id} delay={i * 150} className="border-t border-lp-accent-ink/25 pt-6">
                  <span className="font-serif text-5xl italic opacity-60">{num(i)}</span>
                  <p className="mt-4 text-xl font-bold uppercase tracking-[-0.01em]">{h.title}</p>
                  {h.description && <p className="mt-3 text-sm leading-relaxed opacity-80">{h.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Lookbook ---------- */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <SectionHead eyebrow={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="columns-2 gap-3 sm:gap-5 lg:columns-3">
              {p.gallery.images.map((url, i) => (
                <Reveal key={url} delay={(i % 3) * 100} className="mb-3 break-inside-avoid sm:mb-5">
                  <div className={`group relative overflow-hidden rounded-[1rem] bg-lp-surface ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`}>
                    <Image src={url} alt="" fill sizes="(min-width: 1024px) 30vw, 48vw" className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Team portraits ---------- */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <SectionHead eyebrow={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {p.team.members.map((m, i) => (
                <Reveal key={m.id} delay={i * 120} className="group">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-lp-card">
                    {m.avatar ? (
                      <Image src={m.avatar} alt="" fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center font-serif text-7xl italic text-lp-gold">{m.name.charAt(0)}</span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <p className="text-xl font-bold uppercase tracking-[-0.01em] text-white sm:text-2xl">{m.name}</p>
                      {m.title && <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-lp-gold sm:text-[11px]">{m.title}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Reviews ---------- */}
      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <SectionHead
              eyebrow={s.reviewsEyebrow}
              title={s.testimonialsTitle}
              action={
                p.rating ? (
                  <span className="inline-flex items-center gap-3">
                    <span className="font-serif text-5xl italic text-lp-gold">{p.rating.toFixed(1)}</span>
                    <Stars rating={p.rating} />
                  </span>
                ) : undefined
              }
            />
            <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none]">
              {p.reviews.items.map((r) => (
                <figure key={r.id} className="flex w-[88%] shrink-0 snap-start flex-col rounded-[1.25rem] border border-lp-line bg-lp-card p-8 sm:w-[30rem] sm:p-10">
                  <span className="font-serif text-7xl leading-[0.6] text-lp-gold">&ldquo;</span>
                  <blockquote className="mt-4 flex-1 font-serif text-xl italic leading-relaxed text-lp-ink">{r.comment}</blockquote>
                  <figcaption className="mt-8 flex items-center justify-between gap-3 border-t border-lp-line pt-5">
                    <span className="text-sm font-bold uppercase tracking-[0.12em] text-lp-ink">{r.name}</span>
                    <Stars rating={r.rating} size="h-3.5 w-3.5" />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
