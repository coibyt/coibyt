import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ShopCard } from "@/components/academy/shop/course-card";
import type { ShopCourse } from "@/lib/academy/shop";

interface More {
  href: string;
  label: string;
}

export function ShelfHead({ title, more }: { title: string; more?: More }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-xl font-extrabold uppercase tracking-tight text-ink-900 sm:text-2xl">{title}</h2>
      {more && (
        <Link href={more.href} aria-label={`${more.label}: ${title}`} className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-sm font-semibold text-ink-400 hover:text-primary-600">
          {more.label}
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export const SHELF =
  "-mx-4 mt-3 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-4 sm:grid sm:snap-none sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden";
export const SHELF_ITEM = "w-[68%] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none";

/** One heading with its courses: a swipeable row on phones, four to a row on a computer. */
export function Shelf({ title, courses, locale, more }: { title: string; courses: ShopCourse[]; locale: string; more?: More }) {
  if (!courses.length) return null;
  return (
    <section>
      <ShelfHead title={title} more={more} />
      <ul className={SHELF}>
        {courses.map((c) => (
          <li key={c.id} className={SHELF_ITEM}>
            <ShopCard c={c} locale={locale} />
          </li>
        ))}
      </ul>
    </section>
  );
}
