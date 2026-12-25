import { MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { KindIcon } from "@/components/imports/kind-icon";
import { OpenBadge } from "@/components/imports/open-badge";
import { CHAINS, CITIES, KINDS, ORIGINS, areaName, importName } from "@/lib/imports/names";
import { importPath, type ImportPin, type Lang } from "@/lib/imports/types";
import { distance } from "@/lib/restaurants/types";

export function ImportCard({ p, lang, now, away, city }: { p: ImportPin; lang: Lang; now: Date | null; away?: number; city: boolean }) {
  const chain = CHAINS[p.chain];
  return (
    <Link href={importPath(p)} prefetch={false} className="group flex h-full flex-col rounded-3xl border border-ink-100 bg-white p-5 transition-shadow hover:shadow-[0_18px_40px_-22px_rgba(47,37,68,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b08a3e]">
      <span className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary-800">
          <KindIcon kind={chain.kind} className="h-5 w-5 text-[#e8d3a6]" />
        </span>
        <span className="text-sm font-medium leading-snug text-[#8a6a2a]">{KINDS[chain.kind].name[lang]}</span>
      </span>
      <h3 className="mt-3 break-words text-lg font-bold leading-snug text-ink-900 group-hover:text-primary-700">{importName(p)}</h3>
      <p className="mt-1 flex items-start gap-1.5 text-sm text-ink-600">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span className="min-w-0 break-words">
          {p.address}
          {away != null && <strong className="font-semibold text-ink-900"> · {p.approx ? "≈ " : ""}{distance(away, lang)}</strong>}
        </span>
      </p>
      <div className="mt-2">
        <OpenBadge hours={p.hours} now={now} lang={lang} />
      </div>
      <p className="mt-auto flex flex-wrap gap-1.5 pt-4 text-xs font-medium text-ink-700">
        <span className="rounded-full bg-mist-50 px-2.5 py-1 ring-1 ring-ink-100">{city ? `${areaName(p.area, lang)}, ${CITIES[p.city].name[lang]}` : areaName(p.area, lang)}</span>
        {chain.origins.slice(0, 3).map((o) => (
          <span key={o} className="rounded-full bg-[#fdfaf2] px-2.5 py-1 ring-1 ring-[#eadfc6]">{ORIGINS[o][lang]}</span>
        ))}
        {chain.origins.length > 3 && <span className="rounded-full bg-[#fdfaf2] px-2.5 py-1 ring-1 ring-[#eadfc6]">+{chain.origins.length - 3}</span>}
      </p>
    </Link>
  );
}
