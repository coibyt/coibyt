import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarCheck, Quote } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

function words(locale: string) {
  if (locale === "vi") return { services: "dịch vụ", experts: "chuyên gia", rating: "đánh giá", book: "Đặt lịch tư vấn", how: "Quy trình làm việc", team: "Đội ngũ chuyên gia" };
  if (locale === "fi") return { services: "palvelua", experts: "asiantuntijaa", rating: "arvosana", book: "Varaa aika", how: "Näin työskentelemme", team: "Asiantuntijamme" };
  return { services: "services", experts: "experts", rating: "rating", book: "Book a consultation", how: "How we work", team: "Our experts" };
}

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] ${light ? "text-lp-gold" : "text-lp-accent"}`}>
      <span className="h-px w-8 bg-current" /> {children}
    </p>
  );
}

/** "Pro": a professional office. A dark hero with key figures, a numbered
 * service index, the way of working as steps, the experts, one large
 * testimonial. For consultants, schools and training centres. */
export function ProHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const w = words(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const services = p.services.groups.flatMap((g) => g.services.map((sv) => ({ ...sv, group: g.name })));
  const team = p.team.enabled ? p.team.members : [];
  const stats = [
    { value: String(p.services.total), label: w.services },
    team.length > 0 && { value: String(team.length), label: w.experts },
    p.rating && { value: p.rating.toFixed(1), label: `${w.rating} (${p.reviewCount})` },
  ].filter((v): v is { value: string; label: string } => !!v);
  const quote = p.reviews.enabled ? p.reviews.items.find((r) => r.comment) : undefined;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lp-deep text-lp-deep-ink">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgb(255_255_255)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255)_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="container relative grid grid-cols-1 gap-12 pb-10 pt-14 sm:pt-20 lg:grid-cols-12 lg:pb-16">
          <Reveal className="lg:col-span-7">
            {p.eyebrow && <Kicker light>{p.eyebrow}</Kicker>}
            <h1 className="mt-6 text-[2.7rem] font-semibold leading-[1.04] tracking-tight sm:text-[4.2rem]">{p.title}</h1>
            {p.text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-lp-deep-ink/75">{p.text}</p>}
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-md bg-lp-gold px-7 py-4 text-sm font-bold text-lp-deep transition-transform hover:-translate-y-0.5">
                <CalendarCheck className="h-4 w-4" /> {p.bookLabel}
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-md border border-lp-deep-ink/30 px-7 py-4 text-sm font-bold transition-colors hover:bg-white/5">
                {s.viewAllServices} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <SiteSocialRow contact={p.contact} onDark className="mt-7" />
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-end lg:col-span-5">
            <div className="grid grid-cols-3 divide-x divide-lp-deep-ink/15 border-y border-lp-deep-ink/15">
              {stats.map((st) => (
                <div key={st.label} className="px-3 py-6 first:pl-0">
                  <p className="text-4xl font-semibold text-lp-gold sm:text-5xl">{st.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-lp-deep-ink/60">{st.label}</p>
                </div>
              ))}
            </div>
            {p.statusLabel && (
              <p className="mt-5 flex items-center gap-2 text-sm text-lp-deep-ink/70">
                <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-400" : "bg-white/40"}`} /> {p.statusLabel}
              </p>
            )}
          </Reveal>
        </div>
        {hero && (
          <div className="container relative">
            <div className="relative aspect-[16/7] overflow-hidden rounded-t-2xl">
              <Image src={hero} alt="" fill priority sizes="100vw" className="object-cover" />
            </div>
          </div>
        )}
      </section>

      {/* Service index */}
      {p.services.enabled && services.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <Kicker>{s.servicesEyebrow}</Kicker>
              <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-lp-ink sm:text-5xl">{p.services.title || s.featuredServicesTitle}</h2>
              <a href={p.servicesHref} className="mt-6 inline-flex items-center gap-2 border-b-2 border-lp-accent pb-1 text-sm font-bold text-lp-ink">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>
            <ol className="border-t border-lp-line lg:col-span-8">
              {services.slice(0, 8).map((sv, i) => (
                <Reveal key={sv.id} delay={(i % 4) * 60}>
                  <a href={sv.href} className="group grid grid-cols-[3rem_1fr_auto] items-start gap-4 border-b border-lp-line py-6 sm:grid-cols-[4rem_1fr_auto]">
                    <span className="text-sm font-semibold tabular-nums text-lp-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold text-lp-ink transition-colors group-hover:text-lp-accent sm:text-xl">{sv.name}</span>
                      <span className="mt-1 block text-sm text-lp-muted">{sv.meta}</span>
                    </span>
                    <span className="flex items-center gap-3 text-right">
                      <span className="text-sm font-bold text-lp-ink sm:text-base">{sv.price}</span>
                      <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-lp-line text-lp-ink transition-colors group-hover:border-lp-accent group-hover:bg-lp-accent group-hover:text-lp-accent-ink sm:flex">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* How we work */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Reveal className="mb-12 max-w-2xl">
              <Kicker>{w.how}</Kicker>
              <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-lp-ink sm:text-5xl">{p.highlights.title || w.how}</h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-lp-line bg-lp-line sm:grid-cols-3">
              {p.highlights.items.slice(0, 3).map((h, i) => (
                <Reveal key={h.id} delay={i * 90} className="bg-lp-card p-7 sm:p-9">
                  <p className="text-5xl font-semibold text-lp-accent/25">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-5 text-xl font-semibold text-lp-ink">{h.title}</h3>
                  {h.description && <p className="mt-2 leading-relaxed text-lp-muted">{h.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-lp-surface lg:col-span-5">
              {p.intro.image && <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />}
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7">
              <Kicker>{s.aboutEyebrow}</Kicker>
              {p.intro.title && <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-lp-ink sm:text-5xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 rounded-md bg-lp-ink px-7 py-4 text-sm font-bold text-lp-bg transition-transform hover:-translate-y-0.5">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Experts */}
      {team.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Reveal className="mb-12 max-w-2xl">
              <Kicker>{s.teamEyebrow}</Kicker>
              <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-lp-ink sm:text-5xl">{w.team}</h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 3) * 80} className="flex items-center gap-5 rounded-2xl border border-lp-line bg-lp-card p-5">
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-lp-surface">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="80px" className="object-cover" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold text-lp-ink">{m.name}</span>
                    {m.title && <span className="mt-0.5 block text-sm leading-snug text-lp-muted">{m.title}</span>}
                    <a href={p.bookHref} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-lp-accent">
                      {w.book} <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Offers */}
      {p.offers.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Reveal className="mb-12 max-w-2xl">
              <Kicker>{x.offersEyebrow}</Kicker>
              <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-lp-ink sm:text-5xl">{x.runningTitle}</h2>
            </Reveal>
            <HomeOffers p={p} tone={{ radius: "rounded-2xl" }} />
          </div>
        </section>
      )}

      {/* One big testimonial */}
      {quote && (
        <section className="bg-lp-deep py-16 text-lp-deep-ink sm:py-24">
          <Reveal className="container max-w-4xl text-center">
            <Quote className="mx-auto h-10 w-10 text-lp-gold" />
            <blockquote className="mt-6 text-2xl font-medium leading-snug sm:text-4xl">“{quote.comment}”</blockquote>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-lp-deep-ink/60">{quote.name}</p>
          </Reveal>
        </section>
      )}

      {/* Gallery */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-20">
          <div className="container grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {p.gallery.images.slice(0, 4).map((img, i) => (
              <Reveal key={img} delay={i * 70} className="relative aspect-square overflow-hidden rounded-xl bg-lp-surface">
                <Image src={img} alt="" fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
