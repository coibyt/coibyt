import Image from "next/image";
import { ArrowRight, CalendarCheck, Clock, Quote } from "lucide-react";
import { formatMoney } from "@/lib/money";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { offerPageStrings } from "@/lib/offers/strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { SiteServiceTabs, type ServiceTabGroup } from "@/components/site-service-tabs";
import { OfferCountdown } from "@/components/offers/offer-countdown";
import type { SiteOfferCard } from "@/components/offers/site-offer-cards";
import type { ShopProduct } from "@/components/shop-product-card";

type Contact = Parameters<typeof SiteSocialRow>[0]["contact"];

export type SereneHomeProps = {
  locale: string;
  slug: string;
  name: string;
  contact: Contact;
  eyebrow: string | null;
  title: string;
  text: string | null;
  bookHref: string;
  bookLabel: string;
  servicesHref: string;
  statusLabel: string | null;
  open: boolean;
  rating: number | null;
  reviewCount: number;
  heroSlides: string[];
  intro: { enabled: boolean; title: string | null; text: string | null; image: string | null; buttonLabel: string | null; buttonHref: string };
  services: { enabled: boolean; title: string | null; groups: ServiceTabGroup[]; total: number };
  offers: SiteOfferCard[];
  moreOffers: boolean;
  highlights: { enabled: boolean; title: string | null; items: { id: string; title: string; description: string | null }[] };
  gallery: { enabled: boolean; title: string | null; images: string[] };
  team: { enabled: boolean; members: { id: string; name: string; title: string | null; avatar: string | null }[] };
  reviews: { enabled: boolean; items: { id: string; comment: string | null; rating: number; name: string }[] };
  /** Products for designs that lead with the shop (only filled for SHOP). */
  shop?: { products: ShopProduct[]; groups: { id: string; name: string }[]; href: string };
  /** Products, gift cards and the closing call to action, rendered by the page. */
  tail: React.ReactNode;
};

function Ornament({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] ${light ? "text-lp-deep-ink/70" : "text-lp-gold"}`}>
      <span className="h-px w-6 bg-current opacity-60" />
      <span aria-hidden>✦</span>
      {children}
      <span aria-hidden>✦</span>
      <span className="h-px w-6 bg-current opacity-60" />
    </p>
  );
}

function Heading({ eyebrow, title, sub, light = false }: { eyebrow?: string; title: string; sub?: React.ReactNode; light?: boolean }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      {eyebrow && <Ornament light={light}>{eyebrow}</Ornament>}
      <h2 className={`mt-5 font-serif text-[2.4rem] font-medium italic leading-[1.1] sm:text-6xl ${light ? "text-lp-deep-ink" : "text-lp-ink"}`}>{title}</h2>
      {sub && <div className={`mt-5 text-base leading-relaxed ${light ? "text-lp-deep-ink/75" : "text-lp-muted"}`}>{sub}</div>}
    </Reveal>
  );
}

/** A slowly turning ring of text, like a stamp, for the hero. */
function TurningBadge({ text }: { text: string }) {
  // Short names go round twice; the text is stretched to fill the ring exactly.
  const label = text.length <= 11 ? `${text} ✦ ${text} ✦ ` : `${text} ✦ `;
  return (
    <div className="relative h-28 w-28 sm:h-36 sm:w-36">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow motion-reduce:animate-none" aria-hidden>
        <defs>
          <path id="serene-ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <circle cx="60" cy="60" r="59" className="fill-lp-card" />
        <text className="fill-lp-ink" style={{ fontSize: "9.5px", textTransform: "uppercase" }}>
          <textPath href="#serene-ring" textLength={286} lengthAdjust="spacing">
            {label}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lp-accent text-lp-accent-ink sm:h-14 sm:w-14">
          <CalendarCheck className="h-5 w-5" />
        </span>
      </span>
    </div>
  );
}

/** The "Serene" home page: soft, airy and slow, made for spas, skin care and
 * makeup studios. Same data as the classic design, different layout and
 * motion: arched photo triptych, a moving ribbon of treatments, a tabbed
 * treatment menu, a photo filmstrip and scroll-in reveals. */
export function SereneHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const os = offerPageStrings(p.locale);
  const [main, left, right] = [p.heroSlides[0], p.heroSlides[1] ?? p.gallery.images[0], p.heroSlides[2] ?? p.gallery.images[1]];
  const ribbon = [...p.services.groups.map((g) => g.name), ...p.highlights.items.map((h) => h.title)].filter(Boolean);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-lp-surface">
        <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-lp-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-lp-gold/20 blur-3xl" />
        <div className="container relative pb-14 pt-12 sm:pb-20 sm:pt-20">
          <Reveal className="mx-auto max-w-4xl text-center">
            {p.eyebrow && <Ornament>{p.eyebrow}</Ornament>}
            <h1 className="mt-6 font-serif text-[2.75rem] font-medium italic leading-[1.04] text-lp-ink sm:text-[5.25rem]">{p.title}</h1>
            {p.text && <p className="mx-auto mt-6 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <a
                href={p.bookHref}
                className="inline-flex items-center gap-2 rounded-full bg-lp-accent px-9 py-4 text-sm font-semibold text-lp-accent-ink shadow-[0_20px_44px_-16px_rgb(var(--lp-accent)/0.85)] transition-transform hover:-translate-y-0.5"
              >
                <CalendarCheck className="h-4 w-4" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="group inline-flex items-center gap-2 border-b border-lp-ink/30 pb-1 text-sm font-semibold text-lp-ink">
                {s.viewAllServices} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <SiteSocialRow contact={p.contact} className="mt-7 justify-center" />
          </Reveal>

          {main && (
            <div className="relative mx-auto mt-14 grid max-w-5xl grid-cols-[1fr_1.35fr_1fr] items-end gap-3 sm:mt-16 sm:gap-6">
              <Reveal delay={150} className="pb-10">
                {left && (
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[1.6rem] bg-lp-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] animate-float-y motion-reduce:animate-none">
                    <Image src={left} alt="" fill sizes="30vw" className="object-cover" />
                  </div>
                )}
              </Reveal>
              <Reveal className="relative">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-lp-card shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]">
                  <Image src={main} alt="" fill priority sizes="45vw" className="object-cover animate-kenburns motion-reduce:animate-none" />
                </div>
                <div className="absolute -right-6 -top-6 hidden sm:block lg:-right-12">
                  <TurningBadge text={p.name} />
                </div>
              </Reveal>
              <Reveal delay={300} className="pb-16">
                {right && (
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[1.6rem] bg-lp-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] animate-float-y [animation-delay:-3.5s] motion-reduce:animate-none">
                    <Image src={right} alt="" fill sizes="30vw" className="object-cover" />
                  </div>
                )}
              </Reveal>
            </div>
          )}

          {(p.statusLabel || p.rating) && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
              {p.statusLabel && (
                <span className="inline-flex items-center gap-2 rounded-full border border-lp-line bg-lp-card px-4 py-2 text-lp-ink">
                  <Clock className="h-4 w-4 text-lp-gold" />
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-muted/50"}`} />
                  {p.statusLabel}
                </span>
              )}
              {p.rating && (
                <span className="inline-flex items-center gap-2 rounded-full border border-lp-line bg-lp-card px-4 py-2 text-lp-ink">
                  <Stars rating={p.rating} size="h-3.5 w-3.5" />
                  <span className="font-semibold">{p.rating.toFixed(1)}</span>
                  <span className="text-lp-muted">({p.reviewCount})</span>
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Ribbon ---------- */}
      {ribbon.length > 0 && (
        <div className="overflow-hidden bg-lp-accent py-4 text-lp-accent-ink" aria-hidden>
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap pr-10 font-serif text-xl italic motion-reduce:animate-none sm:text-2xl">
            {[0, 1].map((k) => (
              <span key={k} className="flex gap-10">
                {[...ribbon, ...ribbon].map((t, i) => (
                  <span key={i} className="flex items-center gap-10">
                    {t}
                    <span className="text-base not-italic opacity-70">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ---------- About ---------- */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="overflow-hidden bg-lp-bg py-20 sm:py-28">
          <div className="container grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            {p.intro.image && (
              <Reveal className="relative mx-auto w-full max-w-sm sm:max-w-md">
                <div className="absolute -inset-4 rounded-full border border-dashed border-lp-gold/70 animate-spin-slow motion-reduce:animate-none" />
                <div className="relative aspect-square overflow-hidden rounded-full bg-lp-surface">
                  <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
                </div>
              </Reveal>
            )}
            <Reveal delay={120} className={p.intro.image ? "" : "mx-auto max-w-3xl text-center"}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-lp-gold">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-5 font-serif text-4xl font-medium italic leading-tight text-lp-ink sm:text-[3.4rem]">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line text-lg leading-[1.8] text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="group mt-9 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lp-ink">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-lp-ink/25 transition-colors group-hover:bg-lp-ink group-hover:text-lp-bg">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                  {p.intro.buttonLabel}
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* ---------- Treatment menu ---------- */}
      {p.services.enabled && p.services.groups.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <Heading eyebrow={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
            <Reveal>
              <SiteServiceTabs groups={p.services.groups} bookLabel={s.bookShort} />
            </Reveal>
            <div className="mt-12 text-center">
              <a
                href={p.servicesHref}
                className="inline-flex items-center gap-2 rounded-full bg-lp-ink px-8 py-4 text-sm font-semibold text-lp-bg transition-transform hover:-translate-y-0.5"
              >
                {s.viewAllServices} <span className="opacity-60">({p.services.total})</span> <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Offers ---------- */}
      {p.offers.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Heading eyebrow={x.offersEyebrow} title={x.runningTitle} sub={x.offersText} />
            <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-auto md:grid md:max-w-5xl md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0">
              {p.offers.map((o, i) => (
                <Reveal key={o.slug} delay={i * 120} className="w-[80%] shrink-0 snap-center md:w-auto">
                  <a href={`/site/${p.slug}/o/${o.slug}?locale=${p.locale}`} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-lp-surface">
                      {o.image && <Image src={o.image} alt="" fill sizes="(min-width: 768px) 40vw, 80vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-110" />}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      {o.pct > 0 && (
                        <span className="absolute right-5 top-[18%] flex h-16 w-16 items-center justify-center rounded-full bg-lp-card font-serif text-xl font-semibold italic text-lp-accent shadow-xl">
                          -{o.pct}%
                        </span>
                      )}
                      {o.endsAt && (
                        <span className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 text-white">
                          <Clock className="h-4 w-4 opacity-80" />
                          <OfferCountdown endsAt={o.endsAt} labels={os} size="sm" />
                        </span>
                      )}
                    </div>
                    <div className="px-2 pt-5 text-center">
                      <h3 className="font-serif text-2xl italic text-lp-ink">{o.title}</h3>
                      {o.offerCents !== null && o.priceCents !== null && (
                        <p className="mt-2 flex items-baseline justify-center gap-2">
                          <span className="font-serif text-2xl text-lp-accent">{formatMoney(o.offerCents, o.currency, p.locale)}</span>
                          {o.pct > 0 && <span className="text-sm text-lp-muted line-through">{formatMoney(o.priceCents, o.currency, p.locale)}</span>}
                        </p>
                      )}
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-lp-ink">
                        {x.viewOffer} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
            {p.moreOffers && (
              <div className="mt-10 text-center">
                <a href={`/site/${p.slug}/offers?locale=${p.locale}`} className="inline-flex items-center gap-2 border-b border-lp-gold pb-1 text-sm font-semibold text-lp-ink">
                  {x.allOffers} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- Highlights ---------- */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="relative overflow-hidden bg-lp-deep py-20 text-lp-deep-ink sm:py-28">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lp-accent/25 blur-3xl" />
          <div className="container relative">
            {p.highlights.title && <Heading title={p.highlights.title} light />}
            <div className="grid gap-10 md:grid-cols-3 md:gap-8">
              {p.highlights.items.map((h, i) => (
                <Reveal key={h.id} delay={i * 150} className="border-t border-lp-deep-ink/20 pt-7">
                  <span className="font-serif text-6xl italic text-transparent [-webkit-text-stroke:1px_rgb(var(--lp-gold))]">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-4 font-serif text-2xl">{h.title}</p>
                  {h.description && <p className="mt-3 text-sm leading-relaxed text-lp-deep-ink/70">{h.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Gallery filmstrip ---------- */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="overflow-hidden bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Heading eyebrow={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
          </div>
          <div className="group flex w-max animate-marquee-slow gap-4 hover:[animation-play-state:paused] motion-reduce:animate-none sm:gap-6">
            {[...p.gallery.images, ...p.gallery.images].map((url, i) => (
              <div
                key={i}
                className={`relative shrink-0 overflow-hidden bg-lp-surface ${
                  i % 3 === 0 ? "h-72 w-56 rounded-t-[999px] rounded-b-[1.6rem] sm:h-96 sm:w-72" : i % 3 === 1 ? "mt-10 h-56 w-56 rounded-full sm:h-72 sm:w-72" : "h-72 w-52 rounded-[1.6rem] sm:h-96 sm:w-64"
                }`}
              >
                <Image src={url} alt="" fill sizes="300px" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Team ---------- */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <Heading eyebrow={s.teamEyebrow} title={s.teamTitle} />
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-12">
              {p.team.members.map((m, i) => (
                <Reveal key={m.id} delay={i * 120} className="group w-[calc(50%-16px)] text-center sm:w-52">
                  <div className="relative mx-auto aspect-square w-full max-w-[13rem] rounded-full p-2 ring-1 ring-lp-gold/50 transition-transform duration-700 group-hover:rotate-3">
                    <div className="relative h-full w-full overflow-hidden rounded-full bg-lp-card">
                      {m.avatar ? (
                        <Image src={m.avatar} alt="" fill sizes="208px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center font-serif text-6xl italic text-lp-accent">{m.name.charAt(0)}</span>
                      )}
                    </div>
                  </div>
                  <p className="mt-5 font-serif text-2xl italic text-lp-ink">{m.name}</p>
                  {m.title && <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-lp-gold">{m.title}</p>}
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
            <Heading
              eyebrow={s.reviewsEyebrow}
              title={s.testimonialsTitle}
              sub={
                p.rating ? (
                  <span className="inline-flex items-center gap-3">
                    <span className="font-serif text-4xl text-lp-ink">{p.rating.toFixed(1)}</span>
                    <Stars rating={p.rating} />
                  </span>
                ) : undefined
              }
            />
            <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none]">
              {p.reviews.items.map((r) => (
                <figure key={r.id} className="flex w-[85%] shrink-0 snap-center flex-col items-center rounded-[2.5rem] bg-lp-surface px-8 py-10 text-center sm:w-[26rem]">
                  <Quote className="h-9 w-9 fill-lp-accent/15 text-lp-accent" strokeWidth={1} />
                  <blockquote className="mt-5 flex-1 font-serif text-xl italic leading-relaxed text-lp-ink">{r.comment}</blockquote>
                  <figcaption className="mt-6">
                    <Stars rating={r.rating} size="h-3.5 w-3.5" />
                    <span className="mt-2 block text-sm font-semibold text-lp-ink">{r.name}</span>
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
