import { ArrowRight, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/money";
import { contentFor, readContent } from "@/lib/offers/types";
import { offerImageUrl } from "@/lib/offers";
import { offerPageStrings } from "@/lib/offers/strings";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { OfferCountdown } from "@/components/offers/offer-countdown";

export type SiteOfferCard = {
  slug: string;
  title: string;
  subtitle: string;
  image: string | null;
  pct: number;
  endsAt: string | null;
  serviceName: string | null;
  priceCents: number | null;
  offerCents: number | null;
  currency: string;
};

/** The salon's published, not yet ended offers, newest end date first. */
export async function getRunningOffers(businessId: string, locale: string, take?: number): Promise<SiteOfferCard[]> {
  const now = new Date();
  const offers = await prisma.offerPage.findMany({
    where: { businessId, published: true, OR: [{ endsAt: null }, { endsAt: { gt: now } }] },
    include: { image: { select: { updatedAt: true } } },
    orderBy: [{ endsAt: "asc" }, { createdAt: "desc" }],
    take,
  });
  const serviceIds = offers.map((o) => o.serviceId).filter((x): x is string => !!x);
  const services = serviceIds.length
    ? await prisma.service.findMany({
        where: { id: { in: serviceIds }, businessId, active: true },
        select: { id: true, name: true, priceCents: true, currency: true },
      })
    : [];
  const byId = new Map(services.map((s) => [s.id, s]));
  return offers.flatMap((o) => {
    const c = contentFor(readContent(o.content), locale, o.defaultLocale);
    if (!c) return [];
    const sv = o.serviceId ? byId.get(o.serviceId) : undefined;
    const pct = Math.min(90, Math.max(0, o.discountPercent));
    return [
      {
        slug: o.slug,
        title: c.title,
        subtitle: c.subtitle,
        image: offerImageUrl(o),
        pct,
        endsAt: o.endsAt?.toISOString() ?? null,
        serviceName: sv?.name ?? null,
        priceCents: sv?.priceCents ?? null,
        offerCents: sv ? Math.round(sv.priceCents * (1 - pct / 100)) : null,
        currency: sv?.currency ?? "EUR",
      },
    ];
  });
}

/** Photo cards with the discount badge, prices and a live countdown. */
export function SiteOfferCards({ offers, slug, locale }: { offers: SiteOfferCard[]; slug: string; locale: string }) {
  const s = offerPageStrings(locale);
  const x = siteExtraStrings(locale);
  return (
    <div className={`grid gap-6 ${offers.length === 1 ? "mx-auto max-w-xl" : offers.length === 4 ? "mx-auto max-w-5xl sm:grid-cols-2" : offers.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {offers.map((o) => (
        <a
          key={o.slug}
          href={`/site/${slug}/o/${o.slug}?locale=${locale}`}
          className="group flex flex-col overflow-hidden rounded-[2rem] border border-lp-line bg-lp-card shadow-[0_30px_70px_-45px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-1"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-lp-surface">
            {o.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            {o.pct > 0 && (
              <span className="absolute left-4 top-4 flex h-[4.5rem] w-[4.5rem] rotate-[-8deg] flex-col items-center justify-center rounded-full bg-lp-accent text-lp-accent-ink shadow-xl ring-4 ring-white/70">
                <span className="font-serif text-2xl font-bold leading-none">-{o.pct}%</span>
              </span>
            )}
            {o.endsAt && (
              <span className="absolute inset-x-4 bottom-4 flex items-center gap-2 text-white">
                <Clock className="h-4 w-4 shrink-0 opacity-80" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-80">{x.endsIn}</span>
                <OfferCountdown endsAt={o.endsAt} labels={s} size="sm" />
              </span>
            )}
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-serif text-2xl font-medium leading-snug text-lp-ink">{o.title}</h3>
            {o.subtitle && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-lp-muted">{o.subtitle}</p>}
            <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
              {o.priceCents !== null && o.offerCents !== null ? (
                <div>
                  {o.serviceName && <p className="line-clamp-1 text-xs text-lp-muted">{o.serviceName}</p>}
                  <p className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl font-semibold text-lp-accent sm:text-3xl">{formatMoney(o.offerCents, o.currency, locale)}</span>
                    {o.pct > 0 && <span className="text-sm text-lp-muted line-through">{formatMoney(o.priceCents, o.currency, locale)}</span>}
                  </p>
                </div>
              ) : (
                <span />
              )}
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-lp-accent px-4 py-2.5 text-sm font-semibold text-lp-accent-ink">
                {x.viewOffer}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
