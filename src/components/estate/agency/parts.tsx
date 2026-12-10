import Link from "next/link";
import { Bath, BedDouble, Building, Home, Maximize2, Phone } from "lucide-react";
import { LangSwitch } from "@/components/estate/estate-chrome";
import { agencyStrings } from "@/lib/agency/strings";
import { agencyBase, imageSrc, priceLabel, withLocale } from "@/lib/agency/format";
import type { AgencyLocale } from "@/lib/agency/types";

export type CardListing = {
  id: string;
  code: string;
  status: string;
  deal: string;
  kind: string;
  title: string;
  district: string;
  street: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  price: bigint;
  images: { id: string; url: string | null }[];
};

export function AgencyLogo({ name, slug, locale }: { name: string; slug: string; locale: AgencyLocale }) {
  return (
    <Link href={withLocale(agencyBase(slug), locale)} className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900">
        <Home className="h-4 w-4 text-[#e8d3a6]" />
      </span>
      <span className="font-serif text-lg font-bold leading-tight text-ink-900">{name}</span>
    </Link>
  );
}

export function AgencyHeader({ name, slug, locale, path, hotline }: { name: string; slug: string; locale: AgencyLocale; path: string; hotline: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-100/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <AgencyLogo name={name} slug={slug} locale={locale} />
        <div className="flex items-center gap-2">
          {hotline && (
            <a href={`tel:${hotline.replace(/\s/g, "")}`} className="hidden items-center gap-1.5 rounded-full bg-ink-900 px-3.5 py-2 text-sm font-semibold text-white sm:flex">
              <Phone className="h-4 w-4" /> {hotline}
            </a>
          )}
          <LangSwitch locale={locale} path={path} />
        </div>
      </div>
    </header>
  );
}

export function DemoBar({ locale }: { locale: AgencyLocale }) {
  const s = agencyStrings(locale);
  return (
    <div className="bg-gradient-to-r from-[#b08a3e] to-[#cfae6a] px-4 py-2 text-center text-xs font-semibold text-white">
      {s.demoBadge} · <span className="font-normal opacity-90">{s.demoNote}</span>
    </div>
  );
}

const STATUS_TONE: Record<string, string> = {
  ACTIVE: "bg-emerald-600",
  DEAL: "bg-amber-500",
  DEPOSIT: "bg-[#b08a3e]",
  SOLD: "bg-ink-900",
  PENDING: "bg-sky-600",
  PAUSED: "bg-ink-400",
  REJECTED: "bg-rose-600",
  STALE: "bg-rose-500",
};

export function StatusPill({ status, deal, locale }: { status: string; deal?: string; locale: AgencyLocale }) {
  const s = agencyStrings(locale);
  const label = status === "SOLD" && deal === "RENT" ? s.rented : s.status[status as keyof typeof s.status];
  return <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold text-white ${STATUS_TONE[status] ?? "bg-ink-500"}`}>{label}</span>;
}

export function ListingCard({ l, slug, locale, href }: { l: CardListing; slug: string; locale: AgencyLocale; href?: string }) {
  const s = agencyStrings(locale);
  const photo = l.images[0];
  const Icon = l.kind === "APARTMENT" ? Building : Home;
  return (
    <Link href={href ?? withLocale(`${agencyBase(slug)}/${l.code}`, locale)} className="group block overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[3/2] overflow-hidden bg-ink-100">
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageSrc(photo)} alt={l.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        )}
        <span className="absolute left-3 top-3 flex gap-1.5">
          <StatusPill status={l.status} deal={l.deal} locale={locale} />
          {l.deal === "RENT" && <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-ink-900">{s.rent}</span>}
        </span>
        <span className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3 py-1.5 text-lg font-bold text-ink-900 shadow">{priceLabel(l, locale, s.perMonth)}</span>
      </div>
      <div className="p-4">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#8a6a2c]">
          <Icon className="h-3.5 w-3.5" /> {s.kinds[l.kind as keyof typeof s.kinds]} · {l.district}
          <span className="ml-auto text-ink-400">{l.code}</span>
        </p>
        <h3 className="mt-1 line-clamp-2 font-semibold leading-snug text-ink-900">{l.title}</h3>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-600">
          <span className="flex items-center gap-1">
            <Maximize2 className="h-3.5 w-3.5" /> {l.area} m²
          </span>
          {l.bedrooms > 0 && (
            <span className="flex items-center gap-1">
              <BedDouble className="h-3.5 w-3.5" /> {l.bedrooms}
            </span>
          )}
          {l.bathrooms > 0 && (
            <span className="flex items-center gap-1">
              <Bath className="h-3.5 w-3.5" /> {l.bathrooms}
            </span>
          )}
          {l.kind === "HOUSE" && l.floors > 1 && <span>{l.floors} {s.floors.toLowerCase()}</span>}
        </p>
      </div>
    </Link>
  );
}
