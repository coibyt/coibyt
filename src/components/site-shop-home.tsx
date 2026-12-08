import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarCheck, Gift, ShieldCheck, ShoppingBag, Sparkles, Truck } from "lucide-react";
import { siteStrings } from "@/lib/site-content";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { Reveal } from "@/components/site-reveal";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import { SiteShopGrid } from "@/components/site-shop-grid";
import { EmbedProviders } from "@/app/embed/providers";
import type { SereneHomeProps } from "@/components/site-serene-home";

const TRUST_ICONS = [Truck, ShieldCheck, Gift, Sparkles];

function words(locale: string) {
  if (locale === "vi")
    return { shopNow: "Mua sắm ngay", all: "Tất cả", services: "Dịch vụ tại cửa hàng", servicesSub: "Đặt lịch online, đến là được phục vụ ngay.", bookThis: "Đặt lịch", seeAll: "Xem tất cả" };
  if (locale === "fi")
    return { shopNow: "Osta nyt", all: "Kaikki", services: "Palvelut myymälässä", servicesSub: "Varaa netissä, palvelemme heti kun saavut.", bookThis: "Varaa", seeAll: "Näytä kaikki" };
  return { shopNow: "Shop now", all: "All", services: "In-store services", servicesSub: "Book online and we're ready when you arrive.", bookThis: "Book", seeAll: "See all" };
}

function Title({ kicker, title, sub, href, linkLabel }: { kicker: string; title: string; sub?: string; href?: string; linkLabel?: string }) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-12">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-lp-gold">{kicker}</p>
        <h2 className="mt-3 text-[2.2rem] font-semibold leading-[1.08] tracking-tight text-lp-ink sm:text-5xl">{title}</h2>
        {sub && <p className="mt-3 text-base leading-relaxed text-lp-muted">{sub}</p>}
      </div>
      {href && linkLabel && (
        <a href={href} className="group inline-flex items-center gap-2 border-b border-lp-ink pb-1 text-sm font-semibold text-lp-ink">
          {linkLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      )}
    </Reveal>
  );
}

/** "Shop": a store first, services second. A running announcement bar, an
 * editorial hero with a photo collage, trust badges, the product grid with
 * group tabs, then offers, the story, in-store services, gallery and reviews. */
export function ShopHome(p: SereneHomeProps) {
  const s = siteStrings(p.locale);
  const x = siteExtraStrings(p.locale);
  const w = words(p.locale);
  const shop = p.shop;
  const shopHref = shop?.href ?? p.servicesHref;
  const [main, side1, side2] = [p.heroSlides[0] ?? p.gallery.images[0], p.heroSlides[1] ?? p.gallery.images[1], p.heroSlides[2] ?? p.gallery.images[2]];
  const marquee = p.highlights.items.length ? p.highlights.items.map((h) => h.title) : [x.shopText];
  const services = p.services.groups.flatMap((g) => g.services).slice(0, 6);

  return (
    <>
      <style>{`@keyframes shopMarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>

      {/* Announcement bar */}
      <div className="overflow-hidden bg-lp-deep py-2.5 text-lp-deep-ink">
        <div className="flex w-max gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] motion-safe:animate-[shopMarquee_32s_linear_infinite]">
          {[0, 1].map((k) => (
            <span key={k} className="flex gap-10" aria-hidden={k === 1}>
              {Array.from({ length: 3 }).flatMap((_, r) =>
                marquee.map((m, i) => (
                  <span key={`${r}-${i}`} className="flex items-center gap-10">
                    {m} <span className="text-lp-gold">✦</span>
                  </span>
                )),
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="bg-lp-bg">
        <div className="container grid grid-cols-1 gap-5 py-6 sm:py-10 lg:grid-cols-12">
          <div className="relative min-h-[30rem] overflow-hidden rounded-[2rem] bg-lp-surface lg:col-span-8 lg:min-h-[38rem]">
            {main && <Image src={main} alt="" fill priority sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent sm:bg-gradient-to-r sm:from-black/70 sm:via-black/25" />
            <div className="relative flex h-full min-h-[30rem] flex-col justify-end p-7 text-white sm:p-12 lg:min-h-[38rem]">
              {p.eyebrow && (
                <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
                  <ShoppingBag className="h-3.5 w-3.5" /> {p.eyebrow}
                </span>
              )}
              <h1 className="max-w-xl text-[2.8rem] font-semibold leading-[1.02] tracking-tight sm:text-7xl">{p.title}</h1>
              {p.text && <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">{p.text}</p>}
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={shopHref} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-neutral-900 transition-transform hover:-translate-y-0.5">
                  <ShoppingBag className="h-4 w-4" /> {w.shopNow}
                </a>
                <a href={p.bookHref} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-4 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/10">
                  <CalendarCheck className="h-4 w-4" /> {p.bookLabel}
                </a>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5 lg:col-span-4 lg:grid-cols-1">
            {[side1, side2].map((img, i) => (
              <a key={i} href={i === 0 ? shopHref : p.servicesHref} className="group relative min-h-[13rem] overflow-hidden rounded-[2rem] bg-lp-surface lg:min-h-0">
                {img && <Image src={img} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute inset-x-5 bottom-5 flex items-center justify-between text-sm font-bold text-white sm:text-base">
                  {i === 0 ? x.shopEyebrow : s.servicesEyebrow}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-900 transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="container flex flex-wrap items-center justify-between gap-4 pb-6 text-sm text-lp-muted">
          <SiteSocialRow contact={p.contact} />
          <div className="flex flex-wrap items-center gap-5">
            {p.rating && (
              <span className="flex items-center gap-2">
                <Stars rating={p.rating} size="h-3.5 w-3.5" />
                <b className="text-lp-ink">{p.rating.toFixed(1)}</b> ({p.reviewCount})
              </span>
            )}
            {p.statusLabel && (
              <span className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${p.open ? "bg-emerald-500" : "bg-lp-muted/50"}`} />
                {p.statusLabel}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Trust badges */}
      {p.highlights.enabled && p.highlights.items.length > 0 && (
        <section className="border-y border-lp-line bg-lp-card">
          <div className={`container grid grid-cols-1 divide-y divide-lp-line sm:divide-x sm:divide-y-0 ${p.highlights.items.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {p.highlights.items.slice(0, 3).map((h, i) => {
              const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
              return (
                <Reveal key={h.id} delay={i * 80} className="flex items-start gap-4 px-2 py-6 sm:px-8 sm:py-8">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lp-accent/10 text-lp-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-lp-ink">{h.title}</span>
                    {h.description && <span className="mt-1 block text-sm leading-relaxed text-lp-muted">{h.description}</span>}
                  </span>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* Products */}
      {shop && shop.products.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title kicker={x.shopEyebrow} title={x.shopTitle} sub={x.shopText} href={shopHref} linkLabel={x.viewShop} />
            <EmbedProviders requestedLocale={p.locale}>
              <SiteShopGrid products={shop.products} groups={shop.groups} slug={p.slug} locale={p.locale} allLabel={w.all} />
            </EmbedProviders>
          </div>
        </section>
      )}

      {/* Offers */}
      {p.offers.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title kicker={x.offersEyebrow} title={x.runningTitle} href={p.moreOffers ? `/site/${p.slug}/offers?locale=${p.locale}` : undefined} linkLabel={x.allOffers} />
            <HomeOffers p={p} tone={{ radius: "rounded-[1.6rem]" }} />
          </div>
        </section>
      )}

      {/* Story */}
      {p.intro.enabled && (p.intro.title || p.intro.text) && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-lp-surface sm:aspect-[5/4] lg:aspect-[4/5]">
              {(p.intro.image ?? side2) && <Image src={(p.intro.image ?? side2)!} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
            </Reveal>
            <Reveal delay={120}>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-lp-gold">{s.aboutEyebrow}</p>
              {p.intro.title && <h2 className="mt-3 text-[2.2rem] font-semibold leading-[1.08] tracking-tight text-lp-ink sm:text-5xl">{p.intro.title}</h2>}
              {p.intro.text && <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-lp-muted">{p.intro.text}</p>}
              {p.intro.buttonLabel && (
                <a href={p.intro.buttonHref} className="mt-8 inline-flex items-center gap-2 rounded-full bg-lp-ink px-7 py-4 text-sm font-bold text-lp-bg transition-transform hover:-translate-y-0.5">
                  {p.intro.buttonLabel} <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* In-store services */}
      {p.services.enabled && services.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.servicesEyebrow} title={p.services.title || w.services} sub={w.servicesSub} href={p.servicesHref} linkLabel={`${s.viewAllServices} (${p.services.total})`} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((sv, i) => (
                <Reveal key={sv.id} delay={(i % 3) * 80}>
                  <a href={sv.href} className="group flex h-full items-center gap-4 rounded-[1.4rem] border border-lp-line bg-lp-card p-3 pr-5 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]">
                    <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-lp-surface">
                      {sv.image ? (
                        <Image src={sv.image} alt="" fill sizes="80px" className="object-cover" />
                      ) : (
                        <Sparkles className="absolute inset-0 m-auto h-6 w-6 text-lp-gold/60" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-lp-ink">{sv.name}</span>
                      <span className="mt-0.5 block truncate text-xs text-lp-muted">{sv.meta}</span>
                      <span className="mt-1.5 block text-sm font-bold text-lp-accent">{sv.price}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-lp-ink px-3.5 py-2 text-xs font-bold text-lp-bg transition-transform group-hover:-translate-y-0.5">{w.bookThis}</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {p.gallery.enabled && p.gallery.images.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.galleryEyebrow} title={p.gallery.title || s.galleryTitle} />
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {p.gallery.images.slice(0, 8).map((img, i) => (
                <Reveal key={img} delay={(i % 4) * 70} className={`relative overflow-hidden rounded-[1.4rem] bg-lp-surface ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}>
                  <Image src={img} alt="" fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover transition-transform duration-[1400ms] hover:scale-105" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      {p.team.enabled && p.team.members.length > 0 && (
        <section className="bg-lp-surface py-16 sm:py-20">
          <div className="container">
            <Title kicker={s.teamEyebrow} title={s.teamTitle} />
            <div className="flex flex-wrap justify-center gap-8 sm:gap-12">
              {p.team.members.map((m) => (
                <div key={m.id} className="w-36 text-center">
                  <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full bg-lp-card ring-4 ring-lp-card">
                    {m.avatar && <Image src={m.avatar} alt={m.name} fill sizes="112px" className="object-cover" />}
                  </div>
                  <p className="mt-4 font-semibold text-lp-ink">{m.name}</p>
                  {m.title && <p className="text-xs text-lp-muted">{m.title}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-bg py-16 sm:py-24">
          <div className="container">
            <Title kicker={s.reviewsEyebrow} title={s.testimonialsTitle} />
            <HomeReviews p={p} tone={{ radius: "rounded-[1.6rem]" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}
