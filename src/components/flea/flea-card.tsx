import { BadgeCheck, GraduationCap, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FleaPhoto } from "@/components/flea/flea-photo";
import { KindIcon } from "@/components/flea/kind-icon";
import { OpenBadge } from "@/components/restaurants/open-badge";
import { KINDS, THINGS, cityName } from "@/lib/flea/names";
import { FLEA } from "@/lib/flea/strings";
import { fleaName, fleaPath, type FleaPin, type Lang } from "@/lib/flea/types";
import { distance } from "@/lib/restaurants/types";

export function FleaCard({ p, lang, now, away }: { p: FleaPin; lang: Lang; now: Date | null; away?: number }) {
  const t = FLEA[lang];
  const name = fleaName(p);
  return (
    <Link href={fleaPath(p)} prefetch={false} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white transition-shadow hover:shadow-[0_18px_40px_-22px_rgba(47,37,68,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b08a3e]">
      {p.photo ? (
        <div className="aspect-[16/9] overflow-hidden">
          <FleaPhoto src={p.photo} alt={t.photoAlt(name, 1)} name={name} kind={p.kind} lang={lang} />
        </div>
      ) : (
        <div aria-hidden className="flex h-16 items-center bg-gradient-to-r from-[#2e1a47] via-[#4a2a72] to-[#6b3fa0] px-4">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-[#e8d3a6]/50 bg-[#2e1a47]/60">
            <KindIcon kind={p.kind} className="h-5 w-5 text-[#e8d3a6]" />
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm font-medium text-[#8a6a2a]">{KINDS[p.kind].name[lang]}</p>
        <h3 className="mt-0.5 flex items-center gap-1.5 text-lg font-bold leading-snug text-ink-900 group-hover:text-primary-700">
          <span className="min-w-0 break-words">{name}</span>
          {p.checked && <BadgeCheck className="h-4 w-4 shrink-0 text-[#b08a3e]" aria-label={t.checked} />}
        </h3>
        <p className="mt-1 flex items-start gap-1.5 text-sm text-ink-500">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            {p.address ? `${p.address.split(",")[0]}, ${cityName(p.city)}` : cityName(p.city)}
            {away != null && <strong className="font-semibold text-ink-900"> · {distance(away, lang)}</strong>}
          </span>
        </p>
        <div className="mt-2">{p.season ? <span className="block text-sm font-medium text-[#7a5c22]">{t.seasonBadge}</span> : <OpenBadge place={p} now={now} lang={lang} holiday={t.holiday} />}</div>
        {p.student && (
          <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-primary-700">
            <GraduationCap className="h-4 w-4 shrink-0" aria-hidden /> {t.studentChip}
          </p>
        )}
        {!!p.goods?.length && <p className="mt-auto pt-3 text-sm text-ink-700">{p.goods.slice(0, 4).map((x) => THINGS[x][lang]).join(" · ")}</p>}
      </div>
    </Link>
  );
}
