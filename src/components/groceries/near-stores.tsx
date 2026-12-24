// "Asian grocery stores nearby", at the end of a restaurant's page (/asian-restaurants) and of a store's own page.
import { Link } from "@/i18n/navigation";
import { StorePhoto } from "@/components/groceries/store-photo";
import { around, loadStores } from "@/lib/groceries/data";
import { SHOP } from "@/lib/groceries/strings";
import { storeName, storePath, type Lang } from "@/lib/groceries/types";
import { distance } from "@/lib/restaurants/types";

export async function NearStores({ at, lang, not }: { at: { lat: number; lng: number }; lang: Lang; not?: string }) {
  const t = SHOP[lang];
  const near = around((await loadStores()).filter((s) => s.id !== not), at, 5, 4);
  if (!near.length) return null;
  return (
    <section className="lg:col-span-2">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{not ? t.otherStores : t.nearStores}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {near.map(({ place: s, km }) => (
          <li key={s.id} className="grid">
            <Link href={storePath(s)} className="overflow-hidden rounded-3xl border border-ink-100 bg-white hover:border-[#b08a3e]">
              <span className="block aspect-[16/9] overflow-hidden">
                <StorePhoto src={s.photos?.[0]} alt={t.photoAlt(storeName(s), 1)} name={storeName(s)} countries={s.countries} />
              </span>
              <span className="block p-4">
                <span className="block font-bold text-ink-900">{storeName(s)}</span>
                <span className="block text-sm text-ink-500">{t.away(distance(km, lang))}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
