import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import type { SereneHomeProps } from "@/components/site-serene-home";

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="border-b-2 border-lp-ink pb-2 text-[11px] font-bold uppercase tracking-[0.35em] text-lp-ink">{children}</p>;
}

/** "Magazine": the home page as a printed magazine. A cover with a giant
 * masthead and cover lines, a contents page for the menu (dotted leaders,
 * prices as page numbers), an editorial spread with a drop cap, contributors
 * and pull-quote reviews. For yoga, pilates, meditation and wellness. */
export function MagazineHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const cover = p.heroSlides[0] ?? p.gallery.images[0];
  const services = p.services.groups.flatMap((g) => g.services);
  const team = p.team.enabled ? p.team.members : [];
  const lines = p.highlights.enabled ? p.highlights.items.slice(0, 3) : [];
  const issue = p.locale === "vi" ? "Số" : p.locale === "fi" ? "Nro" : "Issue";
  const contents = p.locale === "vi" ? "Mục lục" : p.locale === "fi" ? "Sisällys" : "Contents";
  const gallery = p.gallery.enabled ? p.gallery.images.slice(0, 5) : [];

  return (
    <>
      {/* Cover */}
      <section className="bg-lp-bg px-3 pt-3 sm:px-5 sm:pt-5">
        <div className="relative min-h-[min(calc(100svh-6rem),860px)] overflow-hidden bg-lp-deep text-white">
          {cover && <Image src={cover} alt="" fill priority sizes="100vw" className="object-cover" />}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />
          <div className="relative flex min-h-[min(calc(100svh-6rem),860px)] flex-col p-5 sm:p-9">
            <div className="flex items-center justify-between border-b border-white/50 pb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/85">
              <span>{issue} 01</span>
              <span className="hidden sm:inline">{p.eyebrow}</span>
              <span>{p.statusLabel ?? ""}</span>
            </div>
            <p className="mt-2 break-words font-serif text-[17vw] font-semibold uppercase leading-[0.82] tracking-tighter sm:text-[12vw] lg:text-[10.5rem]">{p.name}</p>
            <div className="mt-auto grid grid-cols-1 items-end gap-8 pt-10 lg:grid-cols-[1fr_20rem]">
              <Reveal className="max-w-2xl">
                <h1 className="font-serif text-4xl italic leading-[1.05] sm:text-6xl">{p.title}</h1>
                {p.text && <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">{p.text}</p>}
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a href={p.bookHref} className="inline-flex items-center gap-2 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.25em] text-black transition-colors hover:bg-lp-accent hover:text-lp-accent-ink">
                    {p.bookLabel} <ArrowRight className="h-4 w-4" />
                  </a>
                  <SiteSocialRow contact={p.contact} onDark />
                </div>
              </Reveal>
              {lines.length > 0 && (
                <ul className="space-y-4 border-l border-white/50 pl-5">
                  {lines.map((h, i) => (
                    <li key={h.id}>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">0{i + 1}</span>
                      <p className="font-serif text-xl leading-tight">{h.title}</p>
                    </li>
                  ))}
                  {p.rating && (
                    <li className="flex items-center gap-2 pt-1 text-sm">
                      <Stars rating={p.rating} size="h-3.5 w-3.5" /> {p.rating.toFixed(1)} · {p.reviewCount}
                    </li>
                  )}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contents page */}
      {p.services.enabled && services.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container grid grid-cols-1 gap-10 lg:grid-cols-[18rem_1fr] lg:gap-20">
            <Reveal>
              <Kicker>{contents}</Kicker>
              <h2 className="mt-6 font-serif text-5xl leading-none text-lp-ink sm:text-7xl">{p.services.title || s.featuredServicesTitle}</h2>
              <a href={p.servicesHref} className="mt-8 inline-flex items-center gap-2 border-b border-lp-ink pb-1 text-xs font-bold uppercase tracking-[0.25em] text-lp-ink">
                {s.viewAllServices} ({p.services.total}) <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
            <div className="space-y-12">
              {p.services.groups.map((g) => (
                <Reveal key={g.id}>
                  <p className="font-serif text-lg italic text-lp-accent">{g.name}</p>
                  <ol className="mt-3">
                    {g.services.map((sv) => (
                      <li key={sv.id}>
                        <a href={sv.href} className="group flex items-baseline gap-3 border-b border-lp-line py-4">
                          <span className="font-serif text-2xl text-lp-ink transition-colors group-hover:text-lp-accent sm:text-3xl">{sv.name}</span>
                          <span className="mb-1.5 hidden flex-1 border-b-2 border-dotted border-lp-line sm:block" />
                          <span className="ml-auto shrink-0 text-sm font-bold tabular-nums text-lp-ink">{sv.price}</span>
                        </a>
                        <p className="-mt-2 pb-3 text-xs uppercase tracking-[0.2em] text-lp-muted">{sv.meta}</p>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Editorial spread */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="border-y-2 border-lp-ink bg-lp-surface py-16 sm:py-24">
          <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Kicker>{s.aboutEyebrow}</Kicker>
              {p.intro.title && <h2 className="mt-6 font-serif text-4xl italic leading-[1.05] text-lp-ink sm:text-6xl">{p.intro.title}</h2>}
              {p.intro.image && (
                <div className="relative mt-8 aspect-[3/4] overflow-hidden">
                  <Image src={p.intro.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
              )}
            </Reveal>
            <Reveal delay={120} className="lg:col-span-6 lg:col-start-7 lg:pt-24">
              {p.intro.text && (
                <p className="whitespace-pre-line text-lg leading-[1.85] text-lp-ink first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[5.5rem] first-letter:leading-[0.8] first-letter:text-lp-accent sm:columns-2 sm:gap-10 sm:text-base">
                  {p.intro.text}
                </p>
              )}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-10 inline-flex items-center gap-2 bg-lp-ink px-7 py-3.5 text-xs font-bold uppercase tracking-[0.25em] text-lp-bg">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
              {lines.length > 0 && p.highlights.title && (
                <blockquote className="mt-14 border-l-4 border-lp-accent pl-6 font-serif text-3xl italic leading-snug text-lp-ink">“{p.highlights.title}”</blockquote>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Photo story */}
      {gallery.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Kicker>{p.gallery.title || s.galleryTitle}</Kicker>
            <div className="mt-8 grid grid-cols-6 gap-3 sm:gap-4">
              {gallery.map((img, i) => (
                <Reveal
                  key={img}
                  delay={(i % 3) * 80}
                  className={`relative overflow-hidden bg-lp-surface ${["col-span-6 aspect-[16/9] sm:col-span-4 sm:aspect-auto sm:row-span-2", "col-span-3 aspect-square sm:col-span-2", "col-span-3 aspect-square sm:col-span-2", "col-span-3 aspect-[3/4] sm:col-span-3 sm:aspect-[4/3]", "col-span-3 aspect-[3/4] sm:col-span-3 sm:aspect-[4/3]"][i]}`}
                >
                  <Image src={img} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute bottom-2 left-2 bg-lp-bg px-2 py-0.5 text-[10px] font-bold tracking-[0.2em] text-lp-ink">P. {String(i + 2).padStart(2, "0")}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contributors */}
      {team.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Kicker>{s.teamTitle}</Kicker>
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 80}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-lp-bg">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover grayscale" />}
                  </div>
                  <p className="mt-3 font-serif text-2xl text-lp-ink">{m.name}</p>
                  {m.title && <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-lp-muted">{m.title}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.offers.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Kicker>{x.offersEyebrow}</Kicker>
            <h2 className="mb-10 mt-6 font-serif text-4xl text-lp-ink sm:text-6xl">{x.runningTitle}</h2>
            <HomeOffers p={p} tone={{ radius: "rounded-none", title: "font-serif text-2xl font-normal" }} />
          </div>
        </section>
      )}

      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-deep py-16 text-lp-deep-ink sm:py-24">
          <div className="container">
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-lp-deep-ink/70">{s.reviewsEyebrow}</p>
            <h2 className="mb-10 mt-4 font-serif text-4xl italic sm:text-6xl">{s.testimonialsTitle}</h2>
            <HomeReviews p={p} tone={{ radius: "rounded-none", card: "border-none !bg-transparent font-serif text-xl italic [&_blockquote]:!text-lp-deep-ink" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
