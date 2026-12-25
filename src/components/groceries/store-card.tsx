import { BadgeCheck, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { StoreBadge } from "@/components/groceries/store-badge";
import { StorePhoto } from "@/components/groceries/store-photo";
import { GOODS, cityName, originText } from "@/lib/groceries/names";
import { shopRegionOf } from "@/lib/groceries/regions";
import { SHOP } from "@/lib/groceries/strings";
import { storeName, storePath, type Lang, type StorePin } from "@/lib/groceries/types";
import { distance } from "@/lib/restaurants/types";

export function StoreCard({ p, lang, now, away }: { p: StorePin; lang: Lang; now: Date | null; away?: number }) {
  const t = SHOP[lang];
  const town = p.town ?? cityName(p.city, shopRegionOf(p.id), lang);
  const goods = (p.goods ?? []).slice(0, 4);
  return (
    <Link href={storePath(p)} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white transition-shadow hover:shadow-[0_18px_40px_-22px_rgba(47,37,68,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b08a3e]">
      <div className="aspect-[16/9] overflow-hidden">
        <StorePhoto src={p.photo} alt={t.photoAlt(storeName(p), 1)} name={storeName(p)} countries={p.countries} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm font-medium text-[#8a6a2a]">{originText(p.countries.slice(0, 3), lang)}</p>
        <h3 className="mt-0.5 flex items-center gap-1.5 text-lg font-bold leading-snug text-ink-900 group-hover:text-primary-700">
          <span className="min-w-0 break-words">{storeName(p)}</span>
          {p.checked && <BadgeCheck className="h-4 w-4 shrink-0 text-[#b08a3e]" aria-label={t.checked} />}
        </h3>
        <p className="mt-1 flex items-start gap-1.5 text-sm text-ink-500">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            {p.suburb ? (p.address ?? (p.suburb === town ? town : `${p.suburb}, ${town}`)) : p.address ? `${p.address.split(",")[0]}, ${town}` : town}
            {away != null && <strong className="font-semibold text-ink-900"> · {distance(away, lang)}</strong>}
          </span>
        </p>
        <div className="mt-2">
          <StoreBadge p={p} now={now} lang={lang} />
        </div>
        {(goods.length > 0 || p.delivery) && <p className="mt-auto pt-3 text-sm text-ink-700">{[...goods.map((x) => GOODS[x][lang]), p.delivery && t.delivers].filter(Boolean).join(" · ")}</p>}
      </div>
    </Link>
  );
}
