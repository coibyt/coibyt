// "Asian grocery stores nearby", at the end of a restaurant's page (/asian-restaurants) and of a store's own page.
import { Link } from "@/i18n/navigation";
import { StorePhoto } from "@/components/groceries/store-photo";
import { around, loadStores } from "@/lib/groceries/data";
import { SHOP_REGIONS, type ShopRegion } from "@/lib/groceries/regions";
import { SHOP } from "@/lib/groceries/strings";
import { storeName, storePath, type Lang, type Store } from "@/lib/groceries/types";
import { distance } from "@/lib/restaurants/types";

/** Stores as small cards; `note` is the line under the name. */
export function StoreTiles({ items, lang }: { items: { store: Store; note?: string }[]; lang: Lang }) {
  return (
    <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ store: s, note }) => (
        <li key={s.id} className="grid">
          <Link href={storePath(s)} className="overflow-hidden rounded-3xl border border-ink-100 bg-white hover:border-[#b08a3e]">
            <span className="block aspect-[16/9] overflow-hidden">
              <StorePhoto src={s.photos?.[0]} alt={SHOP[lang].photoAlt(storeName(s), 1)} name={storeName(s)} countries={s.countries} />
            </span>
            <span className="block p-4">
              <span className="block font-bold text-ink-900">{storeName(s)}</span>
              {note && <span className="block text-sm text-ink-500">{note}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function NearStores({ at, lang, not, region = SHOP_REGIONS.FI }: { at: { lat: number; lng: number }; lang: Lang; not?: string; region?: ShopRegion }) {
  const t = SHOP[lang];
  const near = around((await loadStores(region)).filter((s) => s.id !== not), at, 5, 4);
  if (!near.length) return null;
  return (
    <section className="lg:col-span-2">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{not ? t.otherStores : t.nearStores}</h2>
      <StoreTiles items={near.map(({ place, km }) => ({ store: place, note: t.away(distance(km, lang)) }))} lang={lang} />
    </section>
  );
}
