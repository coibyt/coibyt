import Image from "next/image";
import { Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SaveHeart } from "@/components/academy/shop/save-heart";
import type { ShopCourse } from "@/lib/academy/shop";
import { shopStrings } from "@/lib/academy/shop-strings";

export function Stars({ value, className = "h-4 w-4" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${className} ${value >= i - 0.25 ? "fill-[#d9a441] text-[#d9a441]" : value >= i - 0.75 ? "fill-[#d9a441]/50 text-[#d9a441]" : "fill-ink-100 text-ink-100"}`} />
      ))}
    </span>
  );
}

/** A course in a shelf: picture, name, length, ratings or learners, price. */
export function ShopCard({ c, locale, sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 70vw" }: { c: ShopCourse; locale: string; sizes?: string }) {
  const s = shopStrings(locale);
  return (
    <article className="group relative flex h-full flex-col">
      <span className="relative block aspect-[16/9] overflow-hidden rounded-2xl bg-primary-50">
        <Image src={c.image} alt="" fill sizes={sizes} className="object-cover transition duration-500 group-hover:scale-105" />
        {c.isNew && <span className="absolute left-2.5 top-2.5 rounded-full bg-[#e8d3a6] px-2.5 py-0.5 text-xs font-extrabold text-primary-900">{s.isNew}</span>}
      </span>
      <h3 className="mt-3 line-clamp-2 text-[15px] font-extrabold leading-snug text-ink-900 sm:text-base">
        <Link href={`/academy/khoa-hoc/${c.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-primary-600">
          {c.name}
        </Link>
      </h3>
      <p className="mt-1 text-[13px] text-ink-400">
        {s.lessons(c.lessons.length)} · {c.time}
      </p>
      {c.rating ? (
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-ink-400">
          <Stars value={c.rating.average} className="h-3.5 w-3.5" />
          <span className="font-bold text-[#8a6a2a]">{c.rating.average.toFixed(1)}</span>({c.rating.count})
        </p>
      ) : (
        c.learners !== null && <p className="mt-0.5 text-[13px] text-ink-400">{s.learners(c.learners)}</p>
      )}
      <p className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
        <span className={`text-lg font-extrabold ${c.cents ? "text-primary-600" : "text-emerald-700"}`}>{c.price}</span>
        {c.cents > 0 && !!c.free && <span className="text-[13px] font-semibold text-ink-400">{s.tryN(c.free)}</span>}
      </p>
      <SaveHeart courseId={c.id} locale={locale} className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink-700 shadow-sm backdrop-blur transition hover:bg-white" />
    </article>
  );
}
