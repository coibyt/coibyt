import { ArrowRight, LocateFixed, Map as MapIcon, MapPin, Megaphone, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { businessMapStrings } from "@/lib/business-landing/map-strings";
import { HomeMap } from "@/components/listings/home-map";
import { MAP_START, mapCountryFor } from "@/lib/listings/map-country";
import { homeCities } from "@/lib/listings/home-cities";
import { langOf } from "@/lib/listings";
import { visitorCountry } from "@/lib/visitor-country";

const POINT_ICONS = [MapPin, LocateFixed, Users, Megaphone];

/** The salon-owner page's search-map pitch: why being on VaraaAi's map
 * brings customers, next to VaraaAi's real map of the salons (owner, 2026-12-07). */
export async function BusinessMapShowcase({ locale }: { locale: string }) {
  const M = businessMapStrings(locale);
  const country = await visitorCountry();

  return (
    <section id="search-map" className="relative isolate scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-primary-50/40 to-white py-14 sm:py-20">
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-coral-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-primary-200/40 blur-3xl" />

      <div className="container grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-700">
            <MapIcon className="h-3.5 w-3.5" />
            {M.eyebrow}
          </span>
          <h2 className="mt-4 font-serif text-[1.75rem] font-bold leading-[1.15] tracking-tight text-ink-900 sm:text-4xl">
            {M.title}{" "}
            <span className="bg-gradient-to-r from-primary-600 via-coral-500 to-coral-400 bg-clip-text text-transparent">{M.titleAccent}</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-700 sm:text-base">{M.body}</p>

          <ul className="mt-6 grid gap-2.5">
            {M.points.map((p, i) => {
              const Icon = POINT_ICONS[i];
              return (
                <li key={p.title} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-ink-900 sm:text-base">{p.title}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center">
            <a
              href="#quick-signup"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral-400 to-coral-500 px-7 py-4 text-base font-bold text-white shadow-[0_12px_32px_-8px_rgba(236,106,71,0.8)] transition-transform hover:scale-[1.02]"
            >
              <MapPin className="h-5 w-5" />
              {M.cta}
            </a>
            <Link
              href="/search?view=map"
              className="inline-flex items-center justify-center gap-1.5 self-center px-2 py-2 text-sm font-semibold text-primary-700 underline-offset-4 hover:underline sm:self-auto"
            >
              {M.seeMap}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* The real map: the salons already on VaraaAi in the visitor's city. */}
        <div className="w-full min-w-0">
          <HomeMap
            bare
            locale={locale}
            initial={MAP_START[mapCountryFor(country, locale) ?? "VN"]}
            country={mapCountryFor(country)}
            cities={homeCities(langOf(locale))}
          />
        </div>
      </div>
    </section>
  );
}
