import { Link } from "@/i18n/navigation";
import { RestaurantPhoto } from "@/components/restaurants/restaurant-photo";
import { SHOP } from "@/lib/groceries/strings";
import type { Lang } from "@/lib/groceries/types";
import { cuisine } from "@/lib/restaurants/names";
import { distance, placePath, type Place } from "@/lib/restaurants/types";

/** "Asian restaurants nearby", at the end of a store's or market's page. */
export function NearRestaurants({ near, lang }: { near: { place: Place; km: number }[]; lang: Lang }) {
  if (!near.length) return null;
  const t = SHOP[lang];
  return (
    <section className="lg:col-span-2">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.nearRestaurants}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {near.map(({ place, km }) => (
          <li key={place.id} className="grid">
            <Link href={placePath(place)} className="overflow-hidden rounded-3xl border border-ink-100 bg-white hover:border-[#b08a3e]">
              <span className="block aspect-[16/9] overflow-hidden">
                <RestaurantPhoto src={place.photos?.[0]} alt="" name={place.name} country={place.countries[0]} />
              </span>
              <span className="block p-4">
                <span className="block font-bold text-ink-900">{place.name}</span>
                <span className="block text-sm text-ink-500">{[cuisine(place.countries, lang), t.away(distance(km, lang))].join(" · ")}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
