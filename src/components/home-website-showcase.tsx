import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { listLibraryWebsites, type LibraryWebsite } from "@/lib/website-library";
import { industryCopy } from "@/lib/template-seo";

/** Home page: the free website templates, so owners find /website (owner, 2026-12-09). */
const L = {
  vi: {
    eyebrow: "Website cho tiệm",
    title: "Làm website đẹp cho tiệm, khách đặt lịch online. Miễn phí.",
    body: "Hơn 80 mẫu dựng sẵn cho spa, nail, salon tóc, nhà hàng, phòng khám… Chọn mẫu, gõ tên tiệm, 5 phút là có website riêng.",
    points: ["Đặt lịch online 24/7", "Cửa hàng và trang ưu đãi", "Sửa ngay trên điện thoại"],
    cta: "Chọn mẫu website",
    price: "Xem bảng giá",
    view: "Xem chi tiết",
  },
  en: {
    eyebrow: "Websites for businesses",
    title: "A beautiful website with online booking. Free.",
    body: "80+ ready-made templates for spas, nails, hair salons, restaurants, clinics… Pick one, type your business name, live in 5 minutes.",
    points: ["Online booking 24/7", "Shop and offer pages", "Edit it from your phone"],
    cta: "Pick a template",
    price: "See pricing",
    view: "See details",
  },
  fi: {
    eyebrow: "Kotisivut yrityksille",
    title: "Tyylikäs kotisivu ajanvarauksella. Ilmaiseksi.",
    body: "Yli 80 valmista pohjaa kauneushoitoloille, kynsistudioille, kampaamoille, ravintoloille… Valitse, kirjoita yrityksen nimi, valmis 5 minuutissa.",
    points: ["Ajanvaraus 24/7", "Verkkokauppa ja tarjoussivut", "Muokkaa puhelimella"],
    cta: "Valitse pohja",
    price: "Katso hinnat",
    view: "Katso tiedot",
  },
} as const;

const PICK: LibraryWebsite["category"][] = ["spa", "nails", "hair", "dining"];

export async function HomeWebsiteShowcase({ locale, country }: { locale: string; country: string | null }) {
  const s = L[locale as keyof typeof L] ?? L.en;
  const vn = country ? country === "VN" : locale === "vi";
  const all = (await listLibraryWebsites().catch(() => [])).filter((t) => (t.currency === "VND") === vn && t.preview);
  const shown: LibraryWebsite[] = [];
  for (const cat of PICK) {
    const t = all.find((x) => x.category === cat && !shown.includes(x));
    if (t) shown.push(t);
  }
  for (const t of all) if (shown.length < 4 && !shown.includes(t)) shown.push(t);

  return (
    <section className="relative overflow-hidden bg-[#faf6ee]">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#e8d3a6]/40 blur-[100px]" />
      <div className="container relative py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b08a3e]">{s.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl">{s.title}</h2>
            <p className="mt-3 leading-relaxed text-ink-600">{s.body}</p>
            <ul className="mt-5 space-y-2">
              {s.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm font-semibold text-ink-800">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#e8d3a6] bg-white text-[#b08a3e]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/website#mau" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-700 px-7 py-3.5 font-bold text-white shadow-lg shadow-primary-900/20 transition hover:bg-primary-800">
                <Sparkles className="h-4 w-4" /> {s.cta}
              </Link>
              <Link href="/website#gia" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-ink-900 ring-1 ring-ink-200 transition hover:ring-primary-300">
                {s.price} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0">
            {shown.map((t) => {
              const c = industryCopy(t.category, locale);
              return (
                <Link
                  key={t.slug}
                  href={`/website/mau/${t.slug}`}
                  className="group w-[72%] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={t.preview!}
                      alt={`${t.name}${c ? `: ${c.kw}` : ""}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-[object-position] duration-[4000ms] ease-in-out group-hover:object-bottom"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3.5">
                    <div className="min-w-0">
                      <p className="truncate font-bold text-ink-900">{t.name}</p>
                      {c && (
                        <p className="truncate text-xs font-semibold text-[#b08a3e]">
                          {c.emoji} {c.label}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-primary-700">
                      {s.view} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
