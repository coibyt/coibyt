import Image from "next/image";
import { ArrowRight, CalendarCheck, CheckCircle2, Clock, HeartPulse, ShieldCheck, Star } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

const ICONS = [ShieldCheck, HeartPulse, Clock];

function words(locale: string) {
  if (locale === "vi") return { online: "Đặt lịch online 24/7", fast: "Xác nhận ngay", from: "Giá", book: "Đặt lịch", team: "Đội ngũ của chúng tôi", rating: "đánh giá" };
  if (locale === "fi") return { online: "Varaa netissä 24/7", fast: "Vahvistus heti", from: "Hinta", book: "Varaa", team: "Tiimimme", rating: "arviota" };
  return { online: "Book online 24/7", fast: "Instant confirmation", from: "Price", book: "Book", team: "Meet the team", rating: "reviews" };
}

function Heading({ kicker, title, center = false }: { kicker: string; title: string; center?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-2xl sm:mb-14 ${center ? "mx-auto text-center" : ""}`}>
      <p className={`inline-flex items-center gap-2 rounded-full bg-lp-accent/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-lp-accent`}>
        <span className="h-1.5 w-1.5 rounded-full bg-lp-accent" /> {kicker}
      </p>
      <h2 className="mt-4 text-[2.1rem] font-bold leading-[1.12] tracking-tight text-lp-ink sm:text-5xl">{title}</h2>
    </Reveal>
  );
}

/** "Clinic": clean and trustworthy, for dental and medical practices and
 * home services. A bright split hero with a booking card, trust badges, the
 * price list grouped in tidy cards, the team as practitioner cards. */
export function ClinicHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const w = words(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const team = p.team.enabled ? p.team.members : [];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lp-bg">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-lp-accent/10 blur-3xl" />
        <div className="container relative grid grid-cols-1 items-center gap-12 py-12 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
          <Reveal className="min-w-0">
            {p.eyebrow && (
              <p className="inline-flex items-center gap-2 rounded-full border border-lp-line bg-lp-card px-4 py-1.5 text-sm font-semibold text-lp-accent shadow-sm">
                <HeartPulse className="h-4 w-4" /> {p.eyebrow}
              </p>
            )}
            <h1 className="mt-6 text-[2.7rem] font-bold leading-[1.05] tracking-tight text-lp-ink sm:text-[4rem]">{p.title}</h1>
            {p.text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-xl bg-lp-accent px-7 py-4 text-sm font-bold text-lp-accent-ink shadow-[0_18px_40px_-18px_rgb(var(--lp-accent)/0.9)] transition-transform hover:-translate-y-0.5">
                <CalendarCheck className="h-4 w-4" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-xl border border-lp-line bg-lp-card px-7 py-4 text-sm font-bold text-lp-ink transition-colors hover:border-lp-accent/50">
                {s.viewAllServices} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-lp-muted">
              {team.length > 0 && (
                <span className="flex items-center gap-3">
                  <span className="flex -space-x-2.5">
                    {team.slice(0, 4).map((m) => (
                      <span key={m.id} className="relative h-9 w-9 overflow-hidden rounded-full bg-lp-surface ring-2 ring-lp-bg">
                        {m.avatar && <Image src={m.avatar} alt="" fill sizes="36px" className="object-cover" />}
                      </span>
                    ))}
                  </span>
                  {p.rating ? (
                    <span>
                      <b className="text-lp-ink">{p.rating.toFixed(1)}</b> ★ · {p.reviewCount} {w.rating}
                    </span>
                  ) : null}
                </span>
              )}
              <SiteSocialRow contact={p.contact} />
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-lp-surface sm:aspect-[5/5] lg:aspect-[4/5]">
              {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />}
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-lp-line bg-lp-card/95 p-4 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.35)] backdrop-blur sm:-left-8 sm:right-auto sm:w-72">
              <p className="flex items-center gap-2 text-sm font-bold text-lp-ink">
                <CalendarCheck className="h-4 w-4 text-lp-accent" /> {w.online}
              </p>
              <p className="mt-1 flex items-center gap-2 text-xs text-lp-muted">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> {w.fast}
              </p>
              {p.statusLabel && (
                <p className="mt-1 flex items-center gap-2 text-xs text-lp-muted">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-muted/50"}`} /> {p.statusLabel}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust badges */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="bg-lp-bg pb-6 pt-14 sm:pt-16">
          <div className="container grid grid-cols-1 gap-4 sm:grid-cols-3">
            {p.highlights.items.slice(0, 3).map((h, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Reveal key={h.id} delay={i * 90} className="flex items-start gap-4 rounded-2xl border border-lp-line bg-lp-card p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lp-accent text-lp-accent-ink">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-bold text-lp-ink">{h.title}</span>
                    {h.description && <span className="mt-1 block text-sm leading-relaxed text-lp-muted">{h.description}</span>}
                  </span>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* Services */}
      {p.services.enabled && p.services.groups.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Heading kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
              <a href={p.servicesHref} className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-lp-accent sm:mb-14">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {p.services.groups.map((g, gi) => (
                <Reveal key={g.id} delay={(gi % 2) * 90} className="rounded-[1.6rem] border border-lp-line bg-lp-card p-6 sm:p-8">
                  <h3 className="flex items-center gap-3 text-lg font-bold text-lp-ink">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lp-accent/10 text-sm font-bold text-lp-accent">{gi + 1}</span>
                    {g.name}
                  </h3>
                  <ul className="mt-5 divide-y divide-lp-line">
                    {g.services.map((sv) => (
                      <li key={sv.id}>
                        <a href={sv.href} className="group flex items-center gap-4 py-4">
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold text-lp-ink transition-colors group-hover:text-lp-accent">{sv.name}</span>
                            <span className="mt-0.5 block truncate text-xs text-lp-muted">{sv.meta}</span>
                          </span>
                          <span className="shrink-0 text-right">
                            <span className="block text-sm font-bold text-lp-ink">{sv.price}</span>
                            <span className="text-xs font-semibold text-lp-accent">{w.book} →</span>
                          </span>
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

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative order-2 aspect-[5/4] overflow-hidden rounded-[2rem] bg-lp-card lg:order-1">
              {p.intro.image && <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
            </Reveal>
            <Reveal delay={120} className="order-1 lg:order-2">
              <Heading kicker={s.aboutEyebrow} title={p.intro.title ?? ""} />
              {p.intro.text && <p className="-mt-4 whitespace-pre-line text-lg leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.highlights.items.length > 0 && (
                <ul className="mt-7 space-y-3">
                  {p.highlights.items.map((h) => (
                    <li key={h.id} className="flex items-center gap-3 font-semibold text-lp-ink">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-lp-accent" /> {h.title}
                    </li>
                  ))}
                </ul>
              )}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-lp-ink px-7 py-4 text-sm font-bold text-lp-bg transition-transform hover:-translate-y-0.5">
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
            <Heading kicker={s.teamEyebrow} title={w.team} center />
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 80} className="overflow-hidden rounded-[1.6rem] border border-lp-line bg-lp-card">
                  <div className="relative aspect-[4/5] bg-lp-surface">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />}
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="font-bold text-lp-ink">{m.name}</p>
                    {m.title && <p className="mt-0.5 text-xs leading-snug text-lp-muted sm:text-sm">{m.title}</p>}
                    <a href={p.bookHref} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-lp-accent">
                      <CalendarCheck className="h-3.5 w-3.5" /> {w.book}
                    </a>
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
            <Heading kicker={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-[1.6rem]" }} />
          </div>
        </section>
      )}

      {/* Gallery */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Heading kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} center />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {p.gallery.images.slice(0, 6).map((img, i) => (
                <Reveal key={img} delay={(i % 3) * 70} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-lp-surface">
                  <Image src={img} alt="" fill sizes="(min-width: 640px) 33vw, 50vw" className="object-cover" />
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
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Heading kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
              {p.rating && (
                <p className="mb-10 flex items-center gap-2 text-sm text-lp-muted sm:mb-14">
                  <Star className="h-4 w-4 fill-lp-gold text-lp-gold" />
                  <b className="text-lp-ink">{p.rating.toFixed(1)}</b> · {p.reviewCount} {w.rating}
                  <Stars rating={p.rating} size="h-3.5 w-3.5" />
                </p>
              )}
            </div>
            <HomeReviews p={p} tone={{ radius: "rounded-[1.6rem]" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
