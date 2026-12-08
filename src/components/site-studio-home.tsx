import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-lp-muted">
      <span className="text-lp-accent">{n}</span>
      <span className="h-px w-8 bg-lp-line" />
      {children}
    </p>
  );
}

/** "Studio": precise permanent makeup / brow & lip studio. A split hero with
 * a fine grid, numbered sections, the menu as an exact table, the highlights
 * as a step-by-step process line and a clean, gap-free gallery. */
export function StudioHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const small = p.heroSlides[1] ?? p.gallery.images[1];

  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-lp-bg"
        style={{ backgroundImage: "linear-gradient(rgb(var(--lp-line)/.6) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--lp-line)/.6) 1px, transparent 1px)", backgroundSize: "56px 56px" }}
      >
        <div className="container grid min-h-[36rem] grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0">
            {p.eyebrow && <Label n="01">{p.eyebrow}</Label>}
            <h1 className="mt-6 text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.035em] text-lp-ink sm:text-7xl">{p.title}</h1>
            {p.text && <p className="mt-6 max-w-lg text-lg leading-relaxed text-lp-muted">{p.text}</p>}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-md bg-lp-ink px-7 py-4 text-sm font-semibold text-lp-bg transition-opacity hover:opacity-90">
                {p.bookLabel} <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 rounded-md border border-lp-ink/20 bg-lp-card px-6 py-4 text-sm font-semibold text-lp-ink transition-colors hover:border-lp-accent">
                {s.viewAllServices}
              </a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-2 border-y border-lp-line text-sm">
              <div className="border-r border-lp-line py-4 pr-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-lp-muted">{p.locale === "vi" ? "Đánh giá" : p.locale === "fi" ? "Arvio" : "Rating"}</dt>
                <dd className="mt-1 flex items-center gap-1.5 font-semibold text-lp-ink">
                  {p.rating ? (
                    <>
                      <Stars rating={p.rating} size="h-3.5 w-3.5" /> {p.rating.toFixed(1)}
                    </>
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
              <div className="py-4 pl-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-lp-muted">{p.locale === "vi" ? "Hôm nay" : p.locale === "fi" ? "Tänään" : "Today"}</dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold text-lp-ink">
                  <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-muted/50"}`} />
                  {p.statusLabel ?? "—"}
                </dd>
              </div>
            </dl>
            <div className="mt-6">
              <SiteSocialRow contact={p.contact} />
            </div>
          </Reveal>
          <Reveal delay={150} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-lp-surface shadow-2xl">
              {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />}
            </div>
            {small && (
              <div className="absolute -bottom-6 -left-4 hidden w-40 overflow-hidden rounded-md border-4 border-lp-card shadow-xl sm:block">
                <div className="relative aspect-square">
                  <Image src={small} alt="" fill sizes="160px" className="object-cover" />
                </div>
              </div>
            )}
            <span className="absolute right-4 top-4 rounded-sm bg-lp-card/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-lp-ink backdrop-blur">{p.name}</span>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="border-y border-lp-line bg-lp-surface py-20 sm:py-24">
          <div className="container">
            <Reveal className="mb-12">
              <Label n="02">{p.highlights.title || s.aboutEyebrow}</Label>
            </Reveal>
            <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              <span aria-hidden className="absolute left-0 right-0 top-5 hidden h-px bg-lp-line md:block" />
              {p.highlights.items.map((h, i) => (
                <Reveal key={h.id} delay={i * 120} className="relative">
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-lp-accent bg-lp-card font-mono text-sm text-lp-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-5 text-xl font-semibold tracking-tight text-lp-ink">{h.title}</p>
                  {h.description && <p className="mt-2 text-sm leading-relaxed text-lp-muted">{h.description}</p>}
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Menu table */}
      {p.services.enabled && p.services.groups.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Label n="03">{s.servicesEyebrow}</Label>
                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-lp-ink sm:text-6xl">{p.services.title || s.featuredServicesTitle}</h2>
              </div>
              <a href={p.servicesHref} className="inline-flex items-center gap-2 text-sm font-semibold text-lp-accent">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>
            <div className="overflow-hidden rounded-md border border-lp-line bg-lp-card">
              {p.services.groups.map((g) => (
                <div key={g.id}>
                  <div className="border-b border-lp-line bg-lp-surface px-5 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-lp-muted">{g.name}</div>
                  <ul>
                    {g.services.map((sv) => (
                      <li key={sv.id} className="border-b border-lp-line last:border-b-0">
                        <a href={sv.href} className="group grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-5 transition-colors hover:bg-lp-surface sm:grid-cols-[1fr_10rem_8rem_2rem]">
                          <span className="font-semibold text-lp-ink">{sv.name}</span>
                          <span className="hidden font-mono text-xs text-lp-muted sm:block">{sv.meta}</span>
                          <span className="text-right font-semibold text-lp-ink">{sv.price}</span>
                          <ArrowUpRight className="hidden h-4 w-4 text-lp-muted transition-colors group-hover:text-lp-accent sm:block" />
                          <span className="col-span-2 -mt-3 font-mono text-xs text-lp-muted sm:hidden">{sv.meta}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {p.intro.image && (
              <Reveal className="relative aspect-square overflow-hidden rounded-md bg-lp-card">
                <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
              </Reveal>
            )}
            <Reveal delay={120} className="min-w-0">
              <Label n="04">{s.aboutEyebrow}</Label>
              {p.intro.title && <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-lp-ink sm:text-5xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 rounded-md bg-lp-accent px-6 py-3.5 text-sm font-semibold text-lp-accent-ink">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Gallery */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Reveal className="mb-10">
              <Label n="05">{p.gallery.title || s.galleryTitle}</Label>
            </Reveal>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-lp-line bg-lp-line md:grid-cols-3">
              {p.gallery.images.map((url, i) => (
                <div key={url} className="group relative aspect-square overflow-hidden bg-lp-card">
                  <Image src={url} alt="" fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute bottom-3 left-3 rounded-sm bg-lp-card/90 px-2 py-1 font-mono text-[10px] text-lp-ink">{String(i + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Offers */}
      {p.offers.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <Reveal className="mb-10">
              <Label n="06">{x.offersEyebrow}</Label>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-lp-ink sm:text-5xl">{x.runningTitle}</h2>
            </Reveal>
            <HomeOffers p={p} tone={{ radius: "rounded-md", pct: "rounded-sm font-mono" }} />
          </div>
        </section>
      )}

      {/* Team */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-bg py-20 sm:py-28">
          <div className="container">
            <Reveal className="mb-10">
              <Label n="07">{s.teamEyebrow}</Label>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-lp-ink sm:text-5xl">{s.teamTitle}</h2>
            </Reveal>
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {p.team.members.map((m, i) => (
                <Reveal key={m.id} delay={i * 100}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-lp-surface">
                    {m.avatar ? (
                      <Image src={m.avatar} alt="" fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-5xl font-semibold text-lp-accent">{m.name.charAt(0)}</span>
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2 border-b border-lp-line pb-3">
                    <p className="font-semibold text-lp-ink">{m.name}</p>
                    <span className="font-mono text-[10px] text-lp-muted">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  {m.title && <p className="mt-2 text-sm text-lp-muted">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-surface py-20 sm:py-28">
          <div className="container">
            <Reveal className="mb-10">
              <Label n="08">{s.reviewsEyebrow}</Label>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-lp-ink sm:text-5xl">{s.testimonialsTitle}</h2>
            </Reveal>
            <HomeReviews p={p} tone={{ radius: "rounded-md" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
