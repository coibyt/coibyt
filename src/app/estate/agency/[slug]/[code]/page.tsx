import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Compass, FileCheck2, Layers, MapPin, Maximize2, Phone, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { currentActor, isManager, isMember, loadFirm, seesOwner } from "@/lib/agency/server";
import { agencyLocale, agencyStrings } from "@/lib/agency/strings";
import { agencyBase, daysSince, fullAddress, imageSrc, maskPhone, priceLabel, publicAddress, withLocale } from "@/lib/agency/format";
import { fullMoney } from "@/lib/estate/money";
import { PUBLIC_STATUSES, type ListingStatus } from "@/lib/agency/types";
import { AgencyHeader, DemoBar, ListingCard, StatusPill } from "@/components/estate/agency/parts";
import { ActButton, ActForm, CallButton, Gallery, LeadForm, LoanCalc } from "@/components/estate/agency/client";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string; code: string }>; searchParams: Promise<{ locale?: string }> };

async function load(slug: string, code: string) {
  const firm = await loadFirm(slug);
  if (!firm) return null;
  const listing = await prisma.brokerListing.findFirst({
    where: { firmId: firm.id, code: code.toUpperCase() },
    include: { images: { orderBy: [{ kind: "asc" }, { sortOrder: "asc" }], select: { id: true, url: true, kind: true } } },
  });
  return listing ? { firm, listing } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, code } = await params;
  const r = await load(slug, code);
  if (!r) return {};
  const photo = r.listing.images.find((i) => i.kind === "PHOTO");
  return {
    title: `${r.listing.title} · ${r.firm.name}`,
    description: r.listing.description.slice(0, 160),
    robots: r.firm.isDemo || !PUBLIC_STATUSES.includes(r.listing.status as ListingStatus) ? { index: false, follow: true } : undefined,
    openGraph: { images: photo ? [imageSrc(photo)] : [] },
  };
}

export default async function ListingPage({ params, searchParams }: Props) {
  const { slug, code } = await params;
  const locale = agencyLocale((await searchParams).locale);
  const s = agencyStrings(locale);
  const r = await load(slug, code);
  if (!r) notFound();
  const { firm, listing: l } = r;
  const actor = await currentActor(firm);
  const member = isMember(actor);
  if (!PUBLIC_STATUSES.includes(l.status as ListingStatus) && !member) notFound();
  const base = agencyBase(slug);
  const path = `${base}/${l.code}`;
  const photos = l.images.filter((i) => i.kind === "PHOTO").map(imageSrc);
  const papers = l.images.filter((i) => i.kind !== "PHOTO");
  const owner = seesOwner(actor, l);
  const manager = isManager(actor);
  const isSource = actor.memberId === l.sourceId;

  const [similar, source, logs, members] = await Promise.all([
    prisma.brokerListing.findMany({
      where: { firmId: firm.id, id: { not: l.id }, deal: l.deal, kind: l.kind, status: { in: ["ACTIVE", "DEAL"] } },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { id: true, code: true, status: true, deal: true, kind: true, title: true, district: true, street: true, area: true, bedrooms: true, bathrooms: true, floors: true, price: true, images: { where: { kind: "PHOTO" }, orderBy: { sortOrder: "asc" }, take: 1, select: { id: true, url: true } } },
    }),
    member ? prisma.brokerMember.findUnique({ where: { id: l.sourceId }, select: { name: true } }) : null,
    member ? prisma.brokerLog.findMany({ where: { listingId: l.id }, orderBy: { createdAt: "desc" }, take: 30 }) : [],
    manager ? prisma.brokerMember.findMany({ where: { firmId: firm.id, active: true }, orderBy: { name: "asc" }, select: { id: true, name: true } }) : [],
  ]);

  const facts: [React.ComponentType<{ className?: string }>, string, string][] = [
    [Maximize2, s.area, `${l.area} m²`],
    ...(l.kind === "HOUSE" ? ([[Layers, s.floors, String(l.floors)]] as [React.ComponentType<{ className?: string }>, string, string][]) : []),
    [Layers, s.bedrooms, String(l.bedrooms)],
    [Layers, s.bathrooms, String(l.bathrooms)],
    ...(l.facing ? ([[Compass, s.facing, s.facings[l.facing] ?? l.facing]] as [React.ComponentType<{ className?: string }>, string, string][]) : []),
    ...(l.frontage ? ([[Maximize2, s.frontage, `${l.frontage} m`]] as [React.ComponentType<{ className?: string }>, string, string][]) : []),
    ...(l.alley ? ([[MapPin, s.alley, `${l.alley} m`]] as [React.ComponentType<{ className?: string }>, string, string][]) : []),
    [FileCheck2, s.legal, s.legals[l.legal as keyof typeof s.legals] ?? l.legal],
  ];
  const checkedDays = daysSince(l.checkedAt);
  const holdLeft = l.holdUntil ? l.holdUntil.getTime() - Date.now() : 0;
  const tel = firm.settings.hotline.replace(/\s/g, "");
  const mapQuery = encodeURIComponent(publicAddress(l));
  const box = "rounded-3xl bg-white p-5 ring-1 ring-ink-100";

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-24 lg:pb-0">
      {firm.isDemo && <DemoBar locale={locale} />}
      <AgencyHeader name={firm.name} slug={slug} locale={locale} path={path} hotline={firm.settings.hotline} />
      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        <Link href={withLocale(member ? `${base}/team?tab=stock` : base, locale)} className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-ink-600">
          <ArrowLeft className="h-4 w-4" /> {s.back}
        </Link>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0 space-y-5">
            <Gallery photos={photos} alt={l.title} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill status={l.status} deal={l.deal} locale={locale} />
                <span className="text-xs font-semibold text-ink-500">
                  {s.code} {l.code}
                </span>
              </div>
              <h1 className="mt-2 font-serif text-2xl font-bold leading-snug text-ink-900 sm:text-3xl">{l.title}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-600">
                <MapPin className="h-4 w-4 text-[#b08a3e]" /> {owner ? fullAddress(l) : publicAddress(l)}
              </p>
              <p className="mt-3 text-3xl font-bold text-ink-900">{priceLabel(l, locale, s.perMonth)}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {facts.map(([Icon, k, v]) => (
                <div key={k} className="rounded-2xl bg-white p-3 ring-1 ring-ink-100">
                  <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-ink-500">
                    <Icon className="h-3.5 w-3.5" /> {k}
                  </p>
                  <p className="mt-1 font-semibold text-ink-900">{v}</p>
                </div>
              ))}
            </div>
            <section className={box}>
              <h2 className="font-semibold text-ink-900">{s.description}</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">{l.description}</p>
            </section>
            <section className={box}>
              <h2 className="font-semibold text-ink-900">{s.location}</h2>
              <p className="mt-1 text-sm text-ink-600">{publicAddress(l)}</p>
              {!owner && <p className="mt-1 text-xs text-ink-500">{s.addressHidden}</p>}
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8a6a2c] underline underline-offset-2">
                <MapPin className="h-4 w-4" /> {s.openMap}
              </a>
            </section>
            {l.deal === "SALE" && (
              <section className={box}>
                <h2 className="mb-3 font-semibold text-ink-900">{s.loanTitle}</h2>
                <LoanCalc price={Number(l.price)} locale={locale} />
              </section>
            )}
          </div>

          <aside className="space-y-4">
            {member && (
              <section className="rounded-3xl bg-ink-900 p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e8d3a6]">{s.teamLink}</p>
                {l.dupOf && <p className="mt-2 rounded-xl bg-amber-400/20 p-2 text-xs text-amber-100">{s.dupWarn(l.dupOf)}</p>}
                {l.rejectNote && <p className="mt-2 rounded-xl bg-rose-500/20 p-2 text-xs text-rose-100">{l.rejectNote}</p>}
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/60">{s.source}</dt>
                    <dd className="font-semibold">{source?.name}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/60">{s.holdUntil}</dt>
                    <dd className={`font-semibold ${holdLeft < 0 ? "text-rose-300" : ""}`}>{l.holdUntil ? (holdLeft < 0 ? s.holdExpired : l.holdUntil.toLocaleDateString("vi-VN")) : "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/60">{s.lastCheck}</dt>
                    <dd className={`font-semibold ${checkedDays >= firm.settings.recheckDays ? "text-amber-300" : ""}`}>{s.daysAgo(checkedDays)}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/60">{s.owner}</dt>
                    <dd className="text-right font-semibold">{owner ? `${l.ownerName} · ${l.ownerPhone}` : `${l.ownerName} · ${maskPhone(l.ownerPhone)}`}</dd>
                  </div>
                  {owner && l.minPrice !== null && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-white/60">{s.minPrice}</dt>
                      <dd className="font-semibold">{fullMoney(Number(l.minPrice))}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/60">{s.feePct}</dt>
                    <dd className="font-semibold">{l.feePct}%</dd>
                  </div>
                  {owner && l.bookNo && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-white/60">{s.bookNo}</dt>
                      <dd className="font-semibold">{l.bookNo}</dd>
                    </div>
                  )}
                </dl>
                {!owner && <p className="mt-2 text-xs text-white/50">{s.ownerHidden}</p>}
                <div className="mt-4 flex flex-wrap gap-2 [&_button]:text-ink-900">
                  <CallButton slug={slug} locale={locale} body={{ action: "callOwner", listingId: l.id }} label={s.callOwner} dark={false} />
                  <ActButton slug={slug} body={{ action: "check", listingId: l.id }} label={s.confirmStill} />
                </div>
                <div className="mt-2 flex flex-wrap gap-2 [&_button]:text-ink-900">
                  <ActForm slug={slug} locale={locale} label={s.addNote.replace("…", "")} base={{ action: "note", listingId: l.id }} fields={[{ name: "text", label: s.addNote, type: "textarea", required: true }]} />
                  {(owner || isSource) && (
                    <>
                      <ActForm slug={slug} locale={locale} label={s.changePrice} base={{ action: "price", listingId: l.id }} fields={[{ name: "price", label: s.newPrice, type: "number", value: String(l.price), required: true }]} />
                      <ActForm slug={slug} locale={locale} label={s.extendHold} base={{ action: "hold", listingId: l.id }} fields={[{ name: "months", label: s.holdMonths, type: "number", value: String(firm.settings.holdMonths), required: true }]} />
                    </>
                  )}
                  {(manager || isSource) && !["PENDING", "REJECTED"].includes(l.status) && (
                    <ActForm
                      slug={slug}
                      locale={locale}
                      label={s.setStatus}
                      base={{ action: "status", listingId: l.id }}
                      fields={[{ name: "status", label: s.setStatus, type: "select", value: l.status, options: (manager ? ["ACTIVE", "DEAL", "DEPOSIT", "PAUSED", "SOLD"] : ["ACTIVE", "DEAL", "PAUSED"]).map((v) => ({ value: v, label: s.status[v as ListingStatus] })) }]}
                    />
                  )}
                </div>
                {manager && l.status === "PENDING" && (
                  <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3 [&_button]:text-ink-900">
                    <ActButton slug={slug} body={{ action: "approve", listingId: l.id }} label={`${s.approve} (+${firm.settings.intakeBonus.toLocaleString("vi-VN")} ₫)`} tone="gold" />
                    <ActForm slug={slug} locale={locale} label={s.reject} base={{ action: "reject", listingId: l.id }} fields={[{ name: "note", label: s.rejectNote, type: "textarea" }]} />
                  </div>
                )}
                {manager && ["ACTIVE", "DEAL"].includes(l.status) && (
                  <div className="mt-3 border-t border-white/10 pt-3 [&_button]:text-ink-900">
                    <ActForm
                      slug={slug}
                      locale={locale}
                      label={s.closeDeal}
                      tone="gold"
                      base={{ action: "deal", listingId: l.id }}
                      fields={[
                        { name: "price", label: s.dealPrice, type: "number", value: String(l.price), required: true },
                        { name: "closerId", label: s.closer, type: "select", options: members.map((m) => ({ value: m.id, label: m.name })) },
                        { name: "buyerName", label: s.buyer },
                      ]}
                    />
                  </div>
                )}
                {owner && papers.length > 0 && (
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-white/70">
                      <ShieldCheck className="h-4 w-4" /> {s.bookPhotos} · {s.consignPhoto}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {papers.map((p) => (
                        <a key={p.id} href={imageSrc(p)} target="_blank" rel="noopener noreferrer">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={imageSrc(p)} alt={p.kind} className="aspect-[4/3] w-full rounded-lg bg-white object-cover" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                {logs.length > 0 && (
                  <details className="mt-4 border-t border-white/10 pt-3">
                    <summary className="cursor-pointer text-xs font-semibold text-white/70">
                      {s.history} ({logs.length})
                    </summary>
                    <ul className="mt-2 space-y-1.5 text-xs">
                      {logs.map((g) => (
                        <li key={g.id} className="text-white/80">
                          <span className="text-white/50">{g.createdAt.toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" })}</span> · <b>{g.actor}</b> · {g.type}
                          {g.detail ? `: ${g.detail}` : ""}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </section>
            )}
            <section id="book" className={`${box} lg:sticky lg:top-20`}>
              <h2 className="font-serif text-xl font-bold text-ink-900">{s.contactTitle}</h2>
              <p className="mb-4 mt-1 text-sm text-ink-600">{s.contactText}</p>
              <LeadForm slug={slug} locale={locale} listingId={l.id} />
            </section>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif text-2xl font-bold text-ink-900">{s.similar}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {similar.map((x) => (
                <ListingCard key={x.id} l={x} slug={slug} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-ink-100 bg-white/95 p-3 backdrop-blur lg:hidden">
        {tel && (
          <a href={`tel:${tel}`} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink-900 py-3 text-sm font-bold text-white">
            <Phone className="h-4 w-4" /> {s.call}
          </a>
        )}
        <a href="#book" className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-[#b08a3e] to-[#cfae6a] py-3 text-sm font-bold text-white">
          {s.contactTitle}
        </a>
      </div>
    </div>
  );
}
