import { ShoppingBasket, Sparkles, UtensilsCrossed } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { homeTabs, type homeGuides } from "@/lib/home-restaurants";

/** "Beauty | Restaurants | Groceries" in the home page's hero, for a country that has the guides. */
export function HomeTabs({ guides, locale }: { guides: NonNullable<ReturnType<typeof homeGuides>>; locale: string }) {
  const t = homeTabs(locale);
  const shops = guides.vietnam ? t.imports : t.shops;
  // Three long words only fit on a phone without their icons.
  const icon = guides.shops && (t.beauty + t.food + shops).length > 23 ? "hidden sm:block" : "max-[359px]:hidden";
  const tab = "inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-bold sm:gap-2 sm:px-5";
  const link = `${tab} text-white transition hover:bg-white/10 hover:text-[#e8d3a6]`;
  return (
    <nav aria-label={t.label} className="mt-8 inline-flex max-w-full rounded-full bg-white/10 p-1 ring-1 ring-white/15">
      <span aria-current="page" className={`${tab} bg-white text-primary-900`}>
        <Sparkles className={`h-4 w-4 text-[#b08a3e] ${icon}`} aria-hidden /> {t.beauty}
      </span>
      <Link href={guides.food} className={link}>
        <UtensilsCrossed className={`h-4 w-4 text-[#e8d3a6] ${icon}`} aria-hidden /> {t.food}
      </Link>
      {guides.shops && (
        <Link href={guides.shops} className={link}>
          <ShoppingBasket className={`h-4 w-4 text-[#e8d3a6] ${icon}`} aria-hidden /> {shops}
        </Link>
      )}
    </nav>
  );
}
