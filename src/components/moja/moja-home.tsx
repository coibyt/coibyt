import { prisma } from "@/lib/prisma";
import { formatServicePrice } from "@/lib/money";
import { MOJA_MENU, mojaPlace, mojaStrings } from "@/lib/moja-brand";
import { siteStrings } from "@/lib/site-content";
import { directionsUrl } from "@/lib/site-page";
import { SiteSocialRow } from "@/components/site-social";
import { HomeOffers, HomeReviews } from "@/components/site-home-kit";
import { MojaFilm } from "@/components/moja/moja-film";
import type { SereneHomeProps } from "@/components/site-serene-home";
import type { SiteBranch } from "@/components/site-footer";

type Row = { id: string; name: string; minutes: number; price: string; href: string };

/** The home page of a Moja Beauty salon, in the manner of mojabeauty.fi, with this salon's own prices. */
export async function MojaHome({ p, businessId, branches }: { p: SereneHomeProps; businessId: string; branches: SiteBranch[] }) {
  const t = mojaStrings(p.locale);
  const s = siteStrings(p.locale);
  const lang = p.locale === "fi" ? 0 : p.locale === "vi" ? 2 : 1;
  const services = await prisma.service.findMany({
    where: { businessId, active: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true, name: true, durationMin: true, priceCents: true, currency: true },
  });
  const rows = (kind: keyof typeof MOJA_MENU): Row[] =>
    MOJA_MENU[kind].flatMap((m) => {
      const sv = services.find((x) => m.find.test(x.name.trim()));
      return sv ? [{ id: sv.id, name: m.name[lang], minutes: sv.durationMin, price: formatServicePrice(sv.priceCents, sv.currency, p.locale).replace(/[.,]00(?=\D|$)/, ""), href: `/site/${p.slug}/book/${sv.id}?locale=${p.locale}` }] : [];
    });
  const nails = rows("nails");
  const lashes = rows("lashes");
  const feet = rows("feet");
  const seal = services.find((x) => MOJA_MENU.nails[0].find.test(x.name.trim())) ? nails[0] : null;

  const list = (items: Row[]) => (
    <ul className="moja-prices">
      {items.map((r) => (
        <li key={r.id}>
          <a href={r.href}>
            <span className="n">
              {r.name}
              <small>
                {r.minutes} {s.min}
              </small>
            </span>
            <span className="p">{r.price}</span>
          </a>
        </li>
      ))}
    </ul>
  );
  const reel = (names: string[]) => (
    <div className="moja-reel">
      {names.map((n) => (
        <MojaFilm key={n} name={n} />
      ))}
    </div>
  );
  const more = (
    <a href={p.servicesHref} className="moja-link mt-7 inline-block">
      {t.all}
    </a>
  );

  return (
    <>
      <section className="container grid items-center gap-9 pb-14 pt-9 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-20 lg:pt-14">
        <div>
          <h1 className="moja-h1">{t.title(mojaPlace(p.name))}</h1>
          <div className="mt-7 lg:hidden">
            <HeroFilm t={t} seal={seal} />
          </div>
          <p className="mt-7 max-w-[34em] text-lg leading-relaxed text-lp-ink/85">{t.lede}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={p.bookHref} className="moja-btn">
              {t.bookTitle}
            </a>
            <a href={p.servicesHref} className="moja-link">
              {t.prices}
            </a>
          </div>
          <SiteSocialRow contact={p.contact} className="mt-7" />
        </div>
        <div className="hidden lg:block">
          <HeroFilm t={t} seal={seal} />
        </div>
      </section>

      <section className="border-y border-lp-line">
        <ul className="container grid divide-y divide-lp-line sm:grid-cols-3 sm:divide-y-0">
          {t.facts.map(([a, b]) => (
            <li key={a} className="py-4 sm:py-6">
              <b className="block font-serif text-xl font-medium leading-tight text-lp-ink">{a}</b>
              {b}
            </li>
          ))}
        </ul>
      </section>

      {p.offers.length > 0 && (
        <section className="container py-16">
          <HomeOffers p={p} tone={{ radius: "rounded-[22px]", title: "font-serif !font-medium !text-xl" }} />
        </section>
      )}

      {nails.length > 0 && (
        <section className="container grid gap-x-16 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="moja-h2">{t.nails[0]}</h2>
            <p className="mt-4 max-w-[36em]">{t.nails[1]}</p>
            {list(nails)}
            {more}
          </div>
          <div className="min-w-0">
            {reel(["nails-white", "nails-nude", "nails-pink"])}
            <p className="mt-4 text-sm text-lp-muted">{t.reel}</p>
          </div>
        </section>
      )}

      {lashes.length > 0 && (
        <section className="bg-lp-deep text-lp-deep-ink">
          <div className="container grid gap-x-16 py-16 lg:grid-cols-2 lg:py-24">
            <div>
              <h2 className="moja-h2">{t.lashes[0]}</h2>
              <p className="mt-4 max-w-[36em]">{t.lashes[1]}</p>
              {list(lashes)}
              {more}
            </div>
            <div className="min-w-0">{reel(["lash-result2", "lash-work", "lash-result"])}</div>
          </div>
        </section>
      )}

      {feet.length > 0 && (
        <section className="bg-lp-surface">
          <div className="container py-16 lg:py-24">
            <h2 className="moja-h2">{t.feet[0]}</h2>
            <p className="mt-4 max-w-[36em]">{t.feet[1]}</p>
            {list(feet)}
            {more}
          </div>
        </section>
      )}

      <section className="container py-16 lg:py-24">
        <h2 className="moja-h2">{t.salons}</h2>
        <div className="mt-8 grid border-b border-lp-line lg:grid-cols-3 lg:gap-x-10">
          {branches.map((b) => (
            <div key={b.slug} className="border-t border-lp-line py-6">
              <h3 className="font-serif text-2xl font-medium text-lp-ink">{mojaPlace(b.name) || b.name}</h3>
              <p className="mt-1.5">{[b.addressLine, b.city].filter(Boolean).join(", ")}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={`/site/${b.slug}/booking?locale=${p.locale}`} className="moja-btn moja-btn-s">
                  {t.bookHere}
                </a>
                <a href={directionsUrl(b)} target="_blank" rel="noopener" className="moja-link">
                  {t.directions}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {p.reviews.enabled && p.reviews.items.length > 0 && (
        <section className="bg-lp-surface">
          <div className="container py-16 lg:py-24">
            <h2 className="moja-h2 mb-9">{s.testimonialsTitle}</h2>
            <HomeReviews p={p} tone={{ radius: "rounded-[22px]" }} />
          </div>
        </section>
      )}

      {p.tail}
    </>
  );
}

function HeroFilm({ t, seal }: { t: ReturnType<typeof mojaStrings>; seal: Row | null }) {
  return (
    <div className="moja-hero-film">
      <MojaFilm name="nails-hero" className="moja-top" eager />
      {seal && (
        <a href={seal.href} className="moja-seal">
          <span className="text-[.78rem]">{t.sealName}</span>
          <span className="moja-seal-n">{seal.price}</span>
          <span className="max-w-[104px] text-[.68rem] leading-tight opacity-85">{t.sealNote}</span>
        </a>
      )}
    </div>
  );
}

/** The top of the booking page: short, so the services come soon on a phone. */
export function MojaBookingHead({ locale }: { locale: string }) {
  const t = mojaStrings(locale);
  return (
    <section className="container flex max-w-4xl items-center gap-6 pt-7 sm:gap-12 sm:pt-12">
      <div className="min-w-0 flex-1">
        <h1 className="moja-h1">{t.bookTitle}</h1>
        <p className="mt-4 max-w-[30em] text-lg leading-relaxed">{t.bookText}</p>
      </div>
      <MojaFilm name="nails-pink" className="w-[34vw] max-w-[190px] shrink-0" eager />
    </section>
  );
}
