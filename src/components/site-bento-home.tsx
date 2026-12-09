import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarCheck, Clock, Star } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

const TILE = "overflow-hidden rounded-[1.75rem] border border-lp-line";

function Title({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
      <div>
        <p className="text-sm font-semibold text-lp-accent">{kicker}</p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight text-lp-ink sm:text-5xl">{title}</h2>
      </div>
    </Reveal>
  );
}

/** "Bento": the page as an app-like grid of tiles. The hero itself is a
 * bento board (headline, photo, rating, opening status, booking, menu size);
 * services and highlights continue the grid with tiles of mixed sizes. For
 * golf, padel and court rental, climbing, simulators and tech-forward gyms. */
export function BentoHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const second = p.heroSlides[1] ?? p.gallery.images[1];
  const services = p.services.groups.flatMap((g) => g.services);
  const team = p.team.enabled ? p.team.members : [];
  const svcWord = p.locale === "vi" ? "dịch vụ" : p.locale === "fi" ? "palvelua" : "services";

  return (
    <>
      {/* Bento hero */}
      <section className="bg-lp-bg py-5 sm:py-8">
        <div className="container grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(9rem,auto))]">
          <Reveal className={`${TILE} col-span-2 row-span-2 flex flex-col justify-between bg-lp-card p-6 sm:p-9`}>
            {p.eyebrow && <p className="w-fit rounded-full bg-lp-surface px-3 py-1 text-xs font-semibold text-lp-accent">{p.eyebrow}</p>}
            <div>
              <h1 className="mt-6 text-[2.6rem] font-bold leading-[1.02] tracking-tight text-lp-ink sm:text-6xl">{p.title}</h1>
              {p.text && <p className="mt-4 max-w-lg text-base leading-relaxed text-lp-muted sm:text-lg">{p.text}</p>}
            </div>
            <div className="mt-6">
              <SiteSocialRow contact={p.contact} />
            </div>
          </Reveal>
          <Reveal delay={80} className={`${TILE} relative col-span-2 row-span-2 min-h-[18rem] bg-lp-surface`}>
            {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
            <span className="absolute bottom-4 left-4 rounded-full bg-lp-card/90 px-4 py-2 text-sm font-semibold text-lp-ink backdrop-blur">{p.name}</span>
          </Reveal>
          <Reveal delay={120} className="col-span-1">
            <a href={p.bookHref} className={`${TILE} group flex h-full min-h-[9rem] flex-col justify-between border-transparent bg-lp-accent p-5 text-lp-accent-ink`}>
              <CalendarCheck className="h-7 w-7" />
              <span className="flex items-end justify-between gap-2 text-lg font-bold leading-tight">
                {p.bookLabel} <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </span>
            </a>
          </Reveal>
          <Reveal delay={160} className={`${TILE} col-span-1 flex min-h-[9rem] flex-col justify-between bg-lp-deep p-5 text-lp-deep-ink`}>
            <Star className="h-7 w-7 fill-lp-gold text-lp-gold" />
            {p.rating ? (
              <span>
                <span className="block text-4xl font-bold">{p.rating.toFixed(1)}</span>
                <span className="text-sm opacity-70">{p.reviewCount} ★</span>
              </span>
            ) : (
              <span className="text-base font-bold leading-tight">{p.highlights.items[0]?.title ?? p.name}</span>
            )}
          </Reveal>
          <Reveal delay={200} className={`${TILE} col-span-1 flex min-h-[9rem] flex-col justify-between bg-lp-card p-5`}>
            <Clock className="h-7 w-7 text-lp-accent" />
            <span className="flex items-center gap-2 text-base font-semibold text-lp-ink">
              <span className={`h-2.5 w-2.5 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-line"}`} /> {p.statusLabel ?? "—"}
            </span>
          </Reveal>
          <Reveal delay={240} className="col-span-1">
            <a href={p.servicesHref} className={`${TILE} relative flex h-full min-h-[9rem] flex-col justify-end bg-lp-surface p-5`}>
              {second && <Image src={second} alt="" fill sizes="25vw" className="object-cover opacity-40" />}
              <span className="relative text-4xl font-bold text-lp-ink">{p.services.total}</span>
              <span className="relative flex items-center gap-1 text-sm font-semibold text-lp-ink">
                {svcWord} <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Highlights as stat tiles */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="bg-lp-bg py-10 sm:py-16">
          <div className="container">
            {p.highlights.title && <Title kicker={s.aboutEyebrow} title={p.highlights.title} />}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
              {p.highlights.items.slice(0, 3).map((h, i) => (
                <Reveal key={h.id} delay={i * 80} className={`${TILE} p-6 ${i === 0 ? "bg-lp-gold/15" : "bg-lp-card"}`}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-lp-accent text-sm font-bold text-lp-accent-ink">{i + 1}</span>
                  <h3 className="mt-5 text-xl font-bold text-lp-ink">{h.title}</h3>
                  {h.description && <p className="mt-2 leading-relaxed text-lp-muted">{h.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services bento */}
      {p.services.enabled && services.length > 0 && (
        <section className="bg-lp-surface py-14 sm:py-20">
          <div className="container">
            <Title kicker={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
            <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {services.slice(0, 7).map((sv, i) => {
                const big = i === 0 || i === 5;
                const pics = p.gallery.images;
                const img = sv.image ?? (big && pics.length > 0 ? pics[(i === 0 ? 2 : 3) % pics.length] : null);
                return (
                  <Reveal key={sv.id} delay={(i % 4) * 60} className={big ? "col-span-2 row-span-2" : "col-span-1"}>
                    <a href={sv.href} className={`${TILE} group relative flex h-full flex-col justify-end bg-lp-card p-5 ${img && big ? "text-white" : "text-lp-ink"}`}>
                      {img && big && (
                        <>
                          <Image src={img} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                        </>
                      )}
                      <span className={`absolute right-4 top-4 rounded-full px-3 py-1 text-sm font-bold ${big ? "bg-lp-card text-lp-ink" : "bg-lp-surface text-lp-ink"}`}>{sv.price}</span>
                      <span className={`relative font-bold leading-tight ${big ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"}`}>{sv.name}</span>
                      <span className={`relative mt-1 line-clamp-1 text-xs ${img && big ? "text-white/75" : "text-lp-muted"}`}>{sv.meta}</span>
                    </a>
                  </Reveal>
                );
              })}
              <Reveal className="col-span-1">
                <a href={p.servicesHref} className={`${TILE} flex h-full flex-col justify-between border-transparent bg-lp-ink p-5 text-lp-bg`}>
                  <ArrowUpRight className="h-7 w-7" />
                  <span className="font-bold leading-tight">
                    {s.viewAllServices} ({p.services.total})
                  </span>
                </a>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-bg py-14 sm:py-20">
          <div className="container grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-5">
            <Reveal className={`${TILE} relative min-h-[18rem] bg-lp-surface lg:col-span-2`}>
              {p.intro.image && <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />}
            </Reveal>
            <Reveal delay={100} className={`${TILE} flex flex-col justify-center bg-lp-deep p-7 text-lp-deep-ink sm:p-10 lg:col-span-3`}>
              <p className="text-sm font-semibold text-lp-gold">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-4 whitespace-pre-line leading-relaxed opacity-80">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-lp-gold px-6 py-3 text-sm font-bold text-lp-deep">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="bg-lp-surface py-14 sm:py-20">
          <div className="container">
            <Title kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 70} className={`${TILE} bg-lp-card p-3`}>
                  <div className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-lp-surface">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />}
                  </div>
                  <p className="mt-3 px-1 font-bold text-lp-ink">{m.name}</p>
                  {m.title && <p className="px-1 pb-1 text-sm text-lp-muted">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.offers.length > 0 && (
        <section className="bg-lp-bg py-14 sm:py-20">
          <div className="container">
            <Title kicker={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-[1.75rem]" }} />
          </div>
        </section>
      )}

      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-14 sm:py-20">
          <div className="container">
            <Title kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:grid-cols-4">
              {p.gallery.images.slice(0, 6).map((img, i) => (
                <Reveal key={img} delay={(i % 4) * 60} className={`${TILE} relative bg-lp-surface ${["col-span-2 row-span-2", "", "row-span-2", "", "col-span-2 lg:col-span-1", ""][i]}`}>
                  <Image src={img} alt="" fill sizes="(min-width: 1024px) 40vw, 50vw" className="object-cover" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-surface py-14 sm:py-20">
          <div className="container">
            <Title kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-[1.75rem]" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
