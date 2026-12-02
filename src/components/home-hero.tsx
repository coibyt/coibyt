import { ArrowRight, BellRing, CalendarCheck, Check, Star } from "lucide-react";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { Link } from "@/i18n/navigation";
import { categoryName } from "@/lib/category-names";
import { fill } from "@/lib/shop-strings";
import { homeHeroStrings } from "@/lib/home-hero-strings";
import { SearchBarHero } from "@/components/search-bar";


/** Salons for the hero's visual: approved, with a cover photo, most
 * reviewed first — from the visitor's own country when it's known. */
async function featuredSalons() {
  const country = (await cookies()).get("varaaai-country")?.value?.toUpperCase();
  const pick = (where: object) =>
    prisma.business.findMany({
      where: { status: "APPROVED", coverUrl: { not: null }, ...where },
      select: {
        id: true,
        slug: true,
        name: true,
        city: true,
        coverUrl: true,
        logoUrl: true,
        categories: { select: { category: { select: { nameVi: true, nameEn: true } } }, take: 1 },
      },
      orderBy: [{ reviews: { _count: "desc" } }, { createdAt: "asc" }],
      take: 2,
    });
  let salons = country ? await pick({ country }) : [];
  if (salons.length === 0) salons = await pick({});
  const ratings = await prisma.review.groupBy({
    by: ["businessId"],
    where: { businessId: { in: salons.map((s) => s.id) }, status: "APPROVED" },
    _avg: { rating: true },
    _count: { _all: true },
  });
  return salons.map((s) => {
    const r = ratings.find((x) => x.businessId === s.id);
    return { ...s, rating: r?._avg.rating ?? null, reviews: r?._count._all ?? 0 };
  });
}

async function platformStats() {
  const [salons, bookings, reviews] = await Promise.all([
    prisma.business.count({ where: { status: "APPROVED" } }),
    prisma.booking.count({ where: { status: { not: "CANCELLED" } } }),
    prisma.review.aggregate({ where: { status: "APPROVED" }, _avg: { rating: true }, _count: { _all: true } }),
  ]);
  return { salons, bookings, rating: reviews._avg.rating, reviews: reviews._count._all };
}

/** Rounds a count down to a friendly "1,200+" style figure. */
function roundDown(n: number) {
  if (n < 20) return String(n);
  const step = n < 100 ? 10 : n < 1000 ? 50 : 100;
  return `${Math.floor(n / step) * step}+`;
}

/** The homepage hero (redesigned 2026-12-02 for a calmer, more premium
 * look): a serif headline, the search bar, one line of real platform
 * numbers and a quiet link for salon owners; on large screens a featured
 * salon with one floating booking confirmation. Category shortcuts live in
 * the "Services" section right below. */
export async function HomeHero({
  locale,
  title,
  subtitle,
  ownerLink,
}: {
  locale: string;
  title: string;
  subtitle: string;
  /** "Own a salon? …" — a quiet link to /business. */
  ownerLink: string;
}) {
  const H = homeHeroStrings(locale);
  const [stats, salons] = await Promise.all([platformStats(), featuredSalons()]);
  const [firstLine, ...rest] = title.split("\n");
  const secondLine = rest.join(" ");
  const main = salons[0];

  return (
    <section className="relative isolate overflow-hidden bg-[#1c1228]">
      {/* One soft plum glow and a gold one, nothing louder. */}
      <div className="pointer-events-none absolute -left-40 -top-48 -z-10 h-[34rem] w-[34rem] rounded-full bg-primary-500/30 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-[-14rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-[#b08a3e]/20 blur-[140px]" />

      <div className="container relative grid items-center gap-12 pb-16 pt-14 sm:pb-24 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#e8d3a6]">{H.eyebrow}</p>

          <h1 className="mt-5 font-serif text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-[4.25rem]">
            {firstLine}
            {secondLine && (
              <>
                <br />
                <span className="italic text-[#e8d3a6]">{secondLine}</span>
              </>
            )}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">{subtitle}</p>

          <div className="mt-9 w-full">
            <SearchBarHero />
          </div>

          {(stats.salons > 0 || stats.reviews > 0) && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60 lg:justify-start">
              {stats.salons > 0 && (
                <span>
                  <span className="font-semibold text-white">{roundDown(stats.salons)}</span> {H.salons}
                </span>
              )}
              {stats.bookings > 0 && (
                <span>
                  <span className="font-semibold text-white">{roundDown(stats.bookings)}</span> {H.bookings}
                </span>
              )}
              {stats.reviews > 0 && stats.rating && (
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-[#e8d3a6] text-[#e8d3a6]" />
                  <span className="font-semibold text-white">{stats.rating.toFixed(1)}</span>
                  {fill(H.reviewsFrom, { n: stats.reviews })}
                </span>
              )}
            </div>
          )}

          <Link
            href="/business"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#e8d3a6] underline-offset-4 hover:underline"
          >
            {ownerLink}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Visual (large screens): a real featured salon with one floating booking confirmation. */}
        <div className="relative mx-auto hidden w-full max-w-md lg:block">
          {main ? (
            <Link
              href={`/b/${main.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-primary-900 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-[#e8d3a6]/30"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={main.coverUrl!} alt={main.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1228] via-[#1c1228]/25 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-[#1c1228]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e8d3a6] ring-1 ring-[#e8d3a6]/40 backdrop-blur">
                {H.featured}
              </span>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-serif text-2xl font-semibold text-white">{main.name}</p>
                  <p className="mt-1 flex items-center gap-2 text-sm text-white/70">
                    {main.reviews > 0 && main.rating && (
                      <span className="inline-flex items-center gap-1 font-semibold text-white">
                        <Star className="h-3.5 w-3.5 fill-[#e8d3a6] text-[#e8d3a6]" />
                        {main.rating.toFixed(1)}
                        <span className="font-normal text-white/60">({main.reviews})</span>
                      </span>
                    )}
                    <span className="truncate">
                      {[main.categories[0] ? categoryName(locale, main.categories[0].category) : null, main.city].filter(Boolean).join(" · ")}
                    </span>
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#e8d3a6] px-4 py-2 text-sm font-bold text-[#1c1228] shadow-lg transition group-hover:bg-white">
                  <CalendarCheck className="h-4 w-4" />
                  {H.bookNow}
                </span>
              </div>
            </Link>
          ) : (
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-primary-700 to-[#1c1228] ring-1 ring-[#e8d3a6]/30">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icons/icon-512.png" alt="" className="h-40 w-40 rounded-[2.5rem] opacity-90 shadow-2xl" />
              </div>
            </div>
          )}

          {/* What a customer gets right after booking. */}
          <div className="absolute -left-12 top-14 w-60 rounded-2xl bg-white/95 p-3.5 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)] ring-1 ring-white backdrop-blur" aria-hidden>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-800 text-[#e8d3a6]">
                <Check className="h-5 w-5" strokeWidth={3} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-ink-900">{H.confirmed}</p>
                <p className="truncate text-xs text-ink-400">{H.confirmedDetail}</p>
              </div>
            </div>
            <p className="mt-2.5 flex items-center gap-1.5 rounded-xl bg-[#faf7f2] px-2.5 py-1.5 text-[11px] font-semibold text-ink-700">
              <BellRing className="h-3.5 w-3.5 text-[#b08a3e]" />
              {H.reminder}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
