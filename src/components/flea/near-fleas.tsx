// "Other places nearby", at the end of a page of the second-hand guide.
import { Link } from "@/i18n/navigation";
import { FleaPhoto } from "@/components/flea/flea-photo";
import { loadFleas } from "@/lib/flea/data";
import { KINDS } from "@/lib/flea/names";
import { FLEA } from "@/lib/flea/strings";
import { fleaName, fleaPath, onMap, type Lang } from "@/lib/flea/types";
import { around } from "@/lib/groceries/data";
import { distance } from "@/lib/restaurants/types";

export async function NearFleas({ at, lang, not }: { at: { lat: number; lng: number }; lang: Lang; not: string }) {
  const t = FLEA[lang];
  const near = around((await loadFleas()).filter(onMap).filter((s) => s.id !== not), at, 10, 4);
  if (!near.length) return null;
  return (
    <section className="lg:col-span-2">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.nearby}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {near.map(({ place: s, km }) => (
          <li key={s.id} className="grid">
            <Link href={fleaPath(s)} className="overflow-hidden rounded-3xl border border-ink-100 bg-white hover:border-[#b08a3e]">
              <span className="block aspect-[16/9] overflow-hidden">
                <FleaPhoto src={s.photos?.[0]} alt={t.photoAlt(fleaName(s), 1)} name={fleaName(s)} kind={s.kind} lang={lang} />
              </span>
              <span className="block p-4">
                <span className="block font-bold text-ink-900">{fleaName(s)}</span>
                <span className="block text-sm text-ink-500">
                  {KINDS[s.kind].name[lang]} · {t.away(distance(km, lang))}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
