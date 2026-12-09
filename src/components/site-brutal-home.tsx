import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews, splitTitle } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

const LINE = "border-[3px] border-lp-ink";
const BOX = `${LINE} shadow-[6px_6px_0_0_rgb(var(--lp-ink))]`;
const BOX_S = `${LINE} shadow-[3px_3px_0_0_rgb(var(--lp-ink))]`;

function Title({ title, tag }: { title: string; tag: string }) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <span className={`inline-block -rotate-2 bg-lp-gold px-3 py-1 text-xs font-black uppercase tracking-widest text-white ${BOX_S}`}>{tag}</span>
      <h2 className="mt-5 text-[2.6rem] font-black uppercase leading-[0.95] tracking-tighter text-lp-ink sm:text-7xl">{title}</h2>
    </Reveal>
  );
}

/** "Brutal": neo-brutalist. Thick black borders, hard offset shadows, heavy
 * uppercase type, flat blocks of acid colour, a tilted photo and a rotating
 * sticker. Services are a numbered board that inverts on hover. For boxing,
 * martial arts, CrossFit and any gym that wants to shout. */
export function BrutalHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const hero = p.heroSlides[0] ?? p.gallery.images[0];
  const services = p.services.groups.flatMap((g) => g.services);
  const team = p.team.enabled ? p.team.members : [];
  const [head, tail] = splitTitle(p.title);

  return (
    <>
      <style>{`@keyframes brutalSpin{to{transform:rotate(360deg)}}@keyframes brutalRun{to{transform:translateX(-50%)}}`}</style>

      {/* Hero */}
      <section className="overflow-hidden border-b-[3px] border-lp-ink bg-lp-bg">
        <div className="container grid grid-cols-1 items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            {p.eyebrow && <p className={`inline-block bg-lp-accent px-3 py-1.5 text-xs font-black uppercase tracking-widest text-lp-accent-ink ${BOX_S}`}>{p.eyebrow}</p>}
            <h1 className="mt-6 text-[3.4rem] font-black uppercase leading-[1] tracking-tighter text-lp-ink sm:text-[6.5rem]">
              {head} <span className="bg-lp-accent px-2 [box-decoration-break:clone]">{tail}</span>
            </h1>
            {p.text && <p className="mt-7 max-w-xl text-lg font-medium leading-relaxed text-lp-ink">{p.text}</p>}
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={p.bookHref} className={`inline-flex items-center gap-2 bg-lp-ink px-7 py-4 text-sm font-black uppercase tracking-wider text-lp-bg transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 ${LINE} shadow-[6px_6px_0_0_rgb(var(--lp-accent))]`}>
                {p.bookLabel} <ArrowRight className="h-4 w-4" />
              </a>
              <a href={p.servicesHref} className={`inline-flex items-center gap-2 bg-lp-card px-7 py-4 text-sm font-black uppercase tracking-wider text-lp-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 ${BOX}`}>
                {s.viewAllServices}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm font-bold text-lp-ink">
              <SiteSocialRow contact={p.contact} />
              {p.statusLabel && (
                <span className="flex items-center gap-2 uppercase">
                  <span className={`h-3 w-3 border-2 border-lp-ink ${p.open ? "bg-emerald-400" : "bg-lp-line"}`} /> {p.statusLabel}
                </span>
              )}
            </div>
          </Reveal>
          <Reveal delay={120} className="relative mx-2 sm:mx-8">
            <div className={`relative aspect-[4/5] rotate-2 overflow-hidden bg-lp-surface ${LINE} shadow-[12px_12px_0_0_rgb(var(--lp-ink))]`}>
              {hero && <Image src={hero} alt="" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />}
            </div>
            {p.rating && (
              <div className="absolute -left-4 -top-6 flex h-28 w-28 items-center justify-center rounded-full border-[3px] border-lp-ink bg-lp-accent text-lp-accent-ink sm:-left-10 sm:h-32 sm:w-32">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full motion-safe:animate-[brutalSpin_14s_linear_infinite]" aria-hidden>
                  <defs>
                    <path id="brutal-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
                  </defs>
                  <text className="fill-current text-[10px] font-black uppercase tracking-[0.2em]">
                    <textPath href="#brutal-circle">{`★ ${p.reviewCount} ★ ${p.name} `}</textPath>
                  </text>
                </svg>
                <span className="text-3xl font-black">{p.rating.toFixed(1)}</span>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Running band */}
      {services.length > 0 && (
        <div className="overflow-hidden border-b-[3px] border-lp-ink bg-lp-gold py-3 text-white">
          <div className="flex w-max gap-6 whitespace-nowrap text-2xl font-black uppercase tracking-tighter motion-safe:animate-[brutalRun_26s_linear_infinite] sm:text-3xl">
            {[0, 1].map((k) => (
              <span key={k} className="flex gap-6" aria-hidden={k === 1}>
                {[...services, ...services].map((sv, i) => (
                  <span key={`${k}-${i}`}>{sv.name} ✕</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Why us: colour blocks */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            {p.highlights.title && <Title tag={s.aboutEyebrow} title={p.highlights.title} />}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {p.highlights.items.slice(0, 3).map((h, i) => (
                <Reveal key={h.id} delay={i * 90} className={`p-7 ${BOX} ${["bg-lp-accent text-lp-accent-ink", "bg-lp-card text-lp-ink", "bg-lp-ink text-lp-bg"][i]} ${i === 1 ? "sm:translate-y-8" : ""}`}>
                  <span className="text-6xl font-black leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-2xl font-black uppercase leading-tight">{h.title}</h3>
                  {h.description && <p className="mt-3 font-medium leading-relaxed opacity-80">{h.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services board */}
      {p.services.enabled && services.length > 0 && (
        <section className="border-y-[3px] border-lp-ink bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title tag={s.servicesEyebrow} title={p.services.title || s.featuredServicesTitle} />
            <div className={`bg-lp-card ${BOX}`}>
              {services.slice(0, 8).map((sv, i) => (
                <a key={sv.id} href={sv.href} className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 border-b-[3px] border-lp-ink px-4 py-5 transition-colors last:border-b-0 hover:bg-lp-ink hover:text-lp-bg sm:grid-cols-[5rem_1fr_auto_auto] sm:px-6">
                  <span className="text-3xl font-black text-lp-gold sm:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-xl font-black uppercase leading-tight sm:text-2xl">{sv.name}</span>
                    <span className="mt-1 block text-sm font-medium opacity-70">{sv.meta}</span>
                  </span>
                  <span className="border-[3px] border-current px-3 py-1 text-base font-black">{sv.price}</span>
                  <ArrowUpRight className="hidden h-8 w-8 transition-transform group-hover:rotate-45 sm:block" />
                </a>
              ))}
            </div>
            <a href={p.servicesHref} className="mt-8 inline-flex items-center gap-2 text-sm font-black uppercase tracking-wider text-lp-ink underline decoration-[3px] underline-offset-4">
              {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      )}

      {/* About */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-ink py-16 text-lp-bg sm:py-24">
          <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <Reveal className={`relative aspect-square -rotate-2 overflow-hidden border-[3px] border-lp-bg bg-lp-surface shadow-[10px_10px_0_0_rgb(var(--lp-accent))]`}>
              {p.intro.image && <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
            </Reveal>
            <Reveal delay={120}>
              <p className="text-xs font-black uppercase tracking-widest text-lp-accent">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-4 text-[2.6rem] font-black uppercase leading-[0.95] tracking-tighter sm:text-6xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line text-lg font-medium leading-relaxed opacity-80">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 border-[3px] border-lp-bg bg-lp-accent px-7 py-4 text-sm font-black uppercase text-lp-accent-ink shadow-[6px_6px_0_0_rgb(var(--lp-bg))]">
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
            <Title tag={s.teamEyebrow} title={s.teamTitle} />
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 80} className={`bg-lp-card ${BOX} ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
                  <div className="relative aspect-square overflow-hidden border-b-[3px] border-lp-ink bg-lp-surface">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />}
                  </div>
                  <div className="p-4">
                    <p className="text-lg font-black uppercase leading-tight text-lp-ink">{m.name}</p>
                    {m.title && <p className="text-xs font-bold uppercase text-lp-muted">{m.title}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.offers.length > 0 && (
        <section className="border-t-[3px] border-lp-ink bg-lp-accent py-16 sm:py-24">
          <div className="container">
            <Title tag={x.offersEyebrow} title={x.runningTitle} />
            <HomeOffers p={p} tone={{ radius: "rounded-none", card: BOX, pct: "rounded-none border-2 border-lp-ink", title: "uppercase font-black" }} />
          </div>
        </section>
      )}

      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="border-t-[3px] border-lp-ink bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title tag={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
              {p.gallery.images.slice(0, 6).map((img, i) => (
                <Reveal key={img} delay={(i % 3) * 70} className={`relative aspect-square overflow-hidden bg-lp-bg ${BOX} ${["-rotate-1", "rotate-2", "-rotate-2", "rotate-1", "-rotate-1", "rotate-2"][i]}`}>
                  <Image src={img} alt="" fill sizes="33vw" className="object-cover" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="border-t-[3px] border-lp-ink bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title tag={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-none", card: `${BOX} font-medium` }} />
            {p.rating && (
              <p className="mt-6 flex items-center gap-2 font-black text-lp-ink">
                <Stars rating={p.rating} size="h-4 w-4" /> {p.rating.toFixed(1)} / 5 · {p.reviewCount}
              </p>
            )}
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
