import { ArrowRight, Globe, MapPin } from "lucide-react";
import type { LifePlace } from "@/lib/life/places";
import type { LifeLocale } from "@/lib/life/strings";
import { mainSite } from "@/components/life/life-chrome";

const T = {
  vi: { book: "Đặt ngay", site: "Website", demo: "Mẫu", empty: "Chưa có địa điểm nào trong ngành này. Bạn là chủ doanh nghiệp? Hãy là người đầu tiên." },
  en: { book: "Book now", site: "Website", demo: "Sample", empty: "No places in this category yet. Own a business? Be the first one." },
  fi: { book: "Varaa nyt", site: "Verkkosivu", demo: "Esimerkki", empty: "Tällä alalla ei ole vielä paikkoja. Omistatko yrityksen? Ole ensimmäinen." },
};

/** Cards of bookable Life places, linking to their booking page and website. */
export function LifePlaces({ places, locale, sectorName }: { places: LifePlace[]; locale: LifeLocale; sectorName?: (p: LifePlace) => string }) {
  const t = T[locale] ?? T.en;
  if (places.length === 0) return <p className="rounded-3xl border border-dashed border-ink-100 bg-white p-8 text-center text-ink-400">{t.empty}</p>;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {places.map((p) => (
        <article key={p.slug} className="group overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-[0_20px_50px_-30px_rgba(31,24,45,0.35)]">
          <a href={`${mainSite(locale)}/b/${p.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-[#f6efe1]">
            {p.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            )}
            {p.isDemo && (
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#8a6a2c]">{t.demo}</span>
            )}
            {sectorName && (
              <span className="absolute bottom-3 left-3 rounded-full bg-primary-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{sectorName(p)}</span>
            )}
          </a>
          <div className="p-5">
            <h3 className="text-lg font-semibold leading-snug">{p.name}</h3>
            {p.city && (
              <p className="mt-1 flex items-center gap-1 text-sm text-ink-400">
                <MapPin className="h-3.5 w-3.5" />
                {p.city}
              </p>
            )}
            {p.services.length > 0 && <p className="mt-3 line-clamp-2 text-sm text-ink-500">{p.services.join(" · ")}</p>}
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={`${mainSite(locale)}/b/${p.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-primary-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-900">
                {t.book}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              {p.hasWebsite && (
                <a href={`https://varaaai.com/site/${p.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-ink-100 px-4 py-2 text-sm font-semibold text-ink-700 hover:text-ink-900">
                  <Globe className="h-3.5 w-3.5" />
                  {t.site}
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
