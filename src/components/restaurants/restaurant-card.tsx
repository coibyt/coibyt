import { BadgeCheck, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { OpenBadge } from "@/components/restaurants/open-badge";
import { RestaurantPhoto } from "@/components/restaurants/restaurant-photo";
import { TAGS, cityName, cuisine, districtName } from "@/lib/restaurants/names";
import { regionOf } from "@/lib/restaurants/regions";
import { foodText } from "@/lib/restaurants/strings";
import { auAddress, distance, money, moneyRange, placePath, runningSushi, type FoodLang, type Pin } from "@/lib/restaurants/types";

export function RestaurantCard({ p, lang, now, away }: { p: Pin; lang: FoodLang; now: Date | null; away?: number }) {
  const region = regionOf(p.id);
  const t = foodText(lang, region);
  const city = p.town ?? cityName(p.city, region, lang);
  const au = auAddress(p.address);
  const kind = cuisine(p.countries, lang);
  const tags = (p.tags ?? []).filter((x) => x !== "buffet" && x !== "vegetarian").slice(0, 3);
  return (
    <Link href={placePath(p)} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white transition-shadow hover:shadow-[0_18px_40px_-22px_rgba(47,37,68,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b08a3e]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <RestaurantPhoto src={p.photo} alt={t.photoAlt(p.name, 1)} name={p.name} country={p.countries[0]} />
        {(p.buffet || p.lunch) && <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary-800">{p.buffet ? (runningSushi(p) ? TAGS["running-sushi"][lang] : t.buffetTag) : t.lunchTag}{(p.buffet ? p.buffetPrice : p.lunchPrice) != null && ` ${money((p.buffet ? p.buffetPrice : p.lunchPrice)!, lang, region)}`}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm font-medium text-[#8a6a2a]">{lang === "vi" ? `Món ${kind}` : lang === "pl" ? `Kuchnia ${kind}` : lang === "fr" ? `Cuisine ${kind}` : kind.charAt(0).toUpperCase() + kind.slice(1) + (lang === "de" ? " Küche" : lang === "cs" ? " kuchyně" : "")}</p>
        <h3 className="mt-0.5 flex items-center gap-1.5 text-lg font-bold leading-snug text-ink-900 group-hover:text-primary-700">
          <span className="min-w-0 break-words">{p.name}</span>
          {p.checked && <BadgeCheck className="h-4 w-4 shrink-0 text-[#b08a3e]" aria-label={t.checked} />}
        </h3>
        <p className="mt-1 flex items-start gap-1.5 text-sm text-ink-500">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            {au ? `${au[1]}, ${au[2]}` : (p.address?.split(",")[0] ?? city)}
            {!au && p.address && `, ${region.base && p.district ? `${districtName(p.city, p.district, lang, region)}, ` : ""}${city}`}
            {away != null && <strong className="font-semibold text-ink-900"> · {distance(away, lang)}</strong>}
          </span>
        </p>
        <div className="mt-2">
          <OpenBadge place={p} now={now} lang={lang} region={region.id} />
        </div>
        {(tags.length > 0 || p.mains) && (
          <p className="mt-auto pt-3 text-sm text-ink-700">
            {[p.mains && `${t.mains} ${moneyRange(p.mains, lang, region)}`, ...tags.map((x) => TAGS[x][lang])].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
    </Link>
  );
}
