import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Camera, Clock, MapPin, Phone, Search, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { loadFirm } from "@/lib/agency/server";
import { agencyLocale, agencyStrings } from "@/lib/agency/strings";
import { agencyBase, withLocale } from "@/lib/agency/format";
import { DEMO_HERO, DEMO_TEAM_PHOTO } from "@/lib/agency/demo";
import { PUBLIC_STATUSES } from "@/lib/agency/types";
import { AgencyHeader, DemoBar, ListingCard } from "@/components/estate/agency/parts";
import { LeadForm } from "@/components/estate/agency/client";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = agencyStrings(agencyLocale((await searchParams).locale));
  const firm = await loadFirm(slug);
  if (!firm) return {};
  return {
    title: `${firm.name} · ${s.heroTitle}`,
    description: s.heroText,
    robots: firm.isDemo ? { index: false, follow: true } : undefined,
    openGraph: { images: firm.isDemo ? [DEMO_HERO] : [] },
  };
}

const SALE_BANDS: [number, number][] = [
  [0, 3e9],
  [3e9, 7e9],
  [7e9, 15e9],
  [15e9, 1e15],
];
const RENT_BANDS: [number, number][] = [
  [0, 10e6],
  [10e6, 20e6],
  [20e6, 1e12],
];

export default async function AgencyHome({ params, searchParams }: Props) {
  const { slug } = await params;
  const q = await searchParams;
  const locale = agencyLocale(q.locale);
  const s = agencyStrings(locale);
  const firm = await loadFirm(slug);
  if (!firm) notFound();
  const base = agencyBase(slug);

  const deal = q.deal === "RENT" ? "RENT" : "SALE";
  const kind = q.kind === "HOUSE" || q.kind === "APARTMENT" ? q.kind : "";
  const district = q.district ?? "";
  const bands = deal === "RENT" ? RENT_BANDS : SALE_BANDS;
  const band = bands[Number(q.band)] as [number, number] | undefined;
  const beds = Number(q.beds) || 0;
  const searching = !!(q.deal || kind || district || band || beds);

  const select = { id: true, code: true, status: true, deal: true, kind: true, title: true, district: true, street: true, area: true, bedrooms: true, bathrooms: true, floors: true, price: true, images: { where: { kind: "PHOTO" }, orderBy: { sortOrder: "asc" as const }, take: 1, select: { id: true, url: true } } };
  const [listings, districts, featured] = await Promise.all([
    prisma.brokerListing.findMany({
      where: {
        firmId: firm.id,
        status: { in: PUBLIC_STATUSES },
        deal,
        ...(kind ? { kind } : {}),
        ...(district ? { district } : {}),
        ...(band ? { price: { gte: BigInt(band[0]), lt: BigInt(band[1]) } } : {}),
        ...(beds ? { bedrooms: { gte: beds } } : {}),
      },
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      select,
      take: 60,
    }),
    prisma.brokerListing.findMany({ where: { firmId: firm.id, status: { in: PUBLIC_STATUSES } }, distinct: ["district"], select: { district: true } }),
    searching ? Promise.resolve([]) : prisma.brokerListing.findMany({ where: { firmId: firm.id, featured: true, status: { in: ["ACTIVE", "DEAL", "DEPOSIT"] } }, orderBy: { createdAt: "desc" }, select, take: 4 }),
  ]);
  // Sold homes last: they prove the firm sells, but buyers want what's open.
  const ordered = [...listings.filter((l) => l.status !== "SOLD"), ...listings.filter((l) => l.status === "SOLD")];
  const sel = "w-full rounded-xl border border-ink-100 bg-white px-3 py-2.5 text-sm text-ink-800 outline-none";
  const hero = firm.isDemo ? DEMO_HERO : null;
  const team = firm.isDemo ? DEMO_TEAM_PHOTO : null;
  const tel = firm.settings.hotline.replace(/\s/g, "");

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      {firm.isDemo && <DemoBar locale={locale} />}
      <AgencyHeader name={firm.name} slug={slug} locale={locale} path={base} hotline={firm.settings.hotline} />

      <section className="relative overflow-hidden">
        {hero && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/55 to-ink-900/80" />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pb-16 sm:pt-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8d3a6]">{firm.settings.city}</p>
          <h1 className="mt-3 max-w-2xl font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">{s.heroTitle}</h1>
          <p className="mt-3 max-w-xl text-sm text-white/85 sm:text-base">{s.heroText}</p>

          <form action={base} className="mt-7 rounded-3xl bg-white/95 p-3 shadow-2xl sm:p-4">
            {locale !== "vi" && <input type="hidden" name="locale" value={locale} />}
            <div className="mb-3 flex gap-1 rounded-2xl bg-ink-50 p-1">
              {(["SALE", "RENT"] as const).map((d) => (
                <label key={d} className="flex-1">
                  <input type="radio" name="deal" value={d} defaultChecked={deal === d} className="peer sr-only" />
                  <span className="block cursor-pointer rounded-xl py-2 text-center text-sm font-bold text-ink-500 peer-checked:bg-ink-900 peer-checked:text-white">{d === "SALE" ? s.buy : s.rent}</span>
                </label>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              <select name="kind" defaultValue={kind} className={sel}>
                <option value="">{s.allKinds}</option>
                <option value="HOUSE">{s.kinds.HOUSE}</option>
                <option value="APARTMENT">{s.kinds.APARTMENT}</option>
              </select>
              <select name="district" defaultValue={district} className={sel}>
                <option value="">{s.allDistricts}</option>
                {districts
                  .map((d) => d.district)
                  .sort()
                  .map((d) => (
                    <option key={d}>{d}</option>
                  ))}
              </select>
              <select name="band" defaultValue={q.band ?? ""} className={sel}>
                <option value="">{s.anyPrice}</option>
                {(deal === "RENT" ? s.rentBands : s.priceBands).map((b, i) => (
                  <option key={b} value={i}>
                    {b}
                  </option>
                ))}
              </select>
              <select name="beds" defaultValue={q.beds ?? ""} className={sel}>
                <option value="">{s.anyBeds}</option>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {s.beds(n)}+
                  </option>
                ))}
              </select>
              <button className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b08a3e] to-[#cfae6a] py-2.5 text-sm font-bold text-white sm:col-span-1">
                <Search className="h-4 w-4" /> {s.search}
              </button>
            </div>
          </form>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {featured.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-bold text-ink-900">{s.featured}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((l) => (
                <ListingCard key={l.id} l={l} slug={slug} locale={locale} />
              ))}
            </div>
          </section>
        )}

        <section id="list">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-serif text-2xl font-bold text-ink-900">{searching ? s.results(ordered.length) : s.latest}</h2>
            {searching && (
              <Link href={withLocale(base, locale)} className="text-sm font-semibold text-[#8a6a2c] underline underline-offset-2">
                {s.back}
              </Link>
            )}
          </div>
          {ordered.length ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ordered.map((l) => (
                <ListingCard key={l.id} l={l} slug={slug} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-ink-100">
              <p className="mb-4 text-sm text-ink-700">{s.noResults}</p>
              <div className="max-w-sm">
                <LeadForm slug={slug} locale={locale} />
              </div>
            </div>
          )}
        </section>

        <section className="mt-14 grid gap-3 sm:grid-cols-3">
          <h2 className="font-serif text-2xl font-bold text-ink-900 sm:col-span-3">{s.whyTitle}</h2>
          {s.why.map(([t, d], i) => {
            const Icon = [BadgeCheck, Camera, Clock][i];
            return (
              <div key={t} className="rounded-3xl bg-white p-5 ring-1 ring-ink-100">
                <Icon className="h-6 w-6 text-[#b08a3e]" />
                <p className="mt-3 font-semibold text-ink-900">{t}</p>
                <p className="mt-1 text-sm text-ink-600">{d}</p>
              </div>
            );
          })}
        </section>

        <section className="mt-14 grid overflow-hidden rounded-[2rem] bg-ink-900 text-white sm:grid-cols-2">
          {team && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={team} alt="" className="h-56 w-full object-cover sm:h-full" />
          )}
          <div className="p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold">{s.contactTitle}</h2>
            <p className="mt-2 text-sm text-white/75">{s.contactText}</p>
            <div className="mt-5 rounded-2xl bg-white p-4 text-ink-900">
              <LeadForm slug={slug} locale={locale} />
            </div>
            {tel && (
              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <a href={`tel:${tel}`} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 font-semibold">
                  <Phone className="h-4 w-4" /> {firm.settings.hotline}
                </a>
                {firm.settings.zalo && (
                  <a href={`https://zalo.me/${firm.settings.zalo.replace(/\D/g, "")}`} className="rounded-full bg-[#0068ff] px-3.5 py-2 font-semibold">
                    {s.zalo}
                  </a>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-ink-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-ink-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-[#b08a3e]" /> {[firm.settings.address, firm.settings.city].filter(Boolean).join(", ")}
          </p>
          <div className="flex items-center gap-4">
            <Link href={withLocale(`${base}/team`, locale)} className="flex items-center gap-1.5 font-semibold text-ink-900">
              <Users className="h-4 w-4" /> {s.teamLink}
            </Link>
            <Link href="/estate" className="text-xs text-ink-400">
              {s.footer}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
