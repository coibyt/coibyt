"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, ExternalLink, Library, Loader2, Sparkles } from "lucide-react";
import type { LibraryCategory, LibraryParts, LibraryWebsite } from "@/lib/website-library";

const S = {
  vi: {
    regions: { vn: "Việt Nam", eu: "Châu Âu" },
    categories: { hair: "Tóc & barber", nails: "Nail", beauty: "Da, spa & massage", health: "Sức khỏe & mẹ bé", dining: "Nhà hàng & quán ăn", sports: "Sân thể thao & phòng", home: "Dịch vụ tại nhà", pets: "Thú cưng", learning: "Học & trải nghiệm", other: "Dịch vụ khác" } as Record<LibraryCategory, string>,
    hint: "Bấm vào một nhóm để xem các mẫu.",
    title: "Thư viện website mẫu",
    text: "Website hoàn chỉnh dựng sẵn: giao diện, chữ, ảnh, dịch vụ, sản phẩm và ưu đãi. Chọn một mẫu, tích phần bạn muốn lấy, rồi sửa lại theo tiệm mình. Tên mẫu được thay bằng tên tiệm của bạn.",
    preview: "Xem website",
    use: "Dùng mẫu này",
    services: "dịch vụ",
    products: "sản phẩm",
    offers: "ưu đãi",
    match: "Hợp với tiệm bạn",
    pick: "Chọn phần muốn lấy",
    design: "Màu sắc và bố cục",
    texts: "Chữ trên website (đầu trang, giới thiệu, điểm nổi bật)",
    photos: "Ảnh website (chỉ điền vào chỗ còn trống)",
    replacePhotos: "Thay luôn ảnh tôi đã tải lên",
    copyServices: "Dịch vụ và nhóm dịch vụ",
    copyProducts: "Sản phẩm kèm ảnh",
    copyOffers: "Trang ưu đãi (lưu nháp, chưa đăng)",
    otherCurrency: "Mẫu dùng tiền tệ khác nên không chép được giá",
    note: "Không xoá gì của tiệm: dịch vụ và sản phẩm trùng tên sẽ được bỏ qua. Dịch vụ mới cần gán thợ trước khi khách đặt được.",
    apply: "Áp dụng",
    cancel: "Đóng",
    done: (r: Result) => `Xong: ${r.photos} ảnh, ${r.services} dịch vụ, ${r.products} sản phẩm, ${r.offers} ưu đãi nháp${r.skipped ? `, bỏ qua ${r.skipped} mục trùng tên` : ""}.`,
    error: "Chưa áp dụng được, thử lại sau.",
  },
  en: {
    regions: { vn: "Vietnam", eu: "Europe" },
    categories: { hair: "Hair & barbers", nails: "Nails", beauty: "Skin, spa & massage", health: "Health & family", dining: "Restaurants & cafés", sports: "Courts & rooms", home: "At-home services", pets: "Pets", learning: "Classes & experiences", other: "Other services" } as Record<LibraryCategory, string>,
    hint: "Tap a group to see its templates.",
    title: "Website template library",
    text: "Complete ready-made websites: design, texts, photos, services, products and offers. Pick one, tick what you want to take, then edit it for your salon. The template's name is replaced with your salon's name.",
    preview: "View website",
    use: "Use this website",
    services: "services",
    products: "products",
    offers: "offers",
    match: "Fits your salon",
    pick: "Choose what to copy",
    design: "Colours and layout",
    texts: "Website texts (top, intro, highlights)",
    photos: "Website photos (empty places only)",
    replacePhotos: "Also replace photos I uploaded",
    copyServices: "Services and service groups",
    copyProducts: "Products with photos",
    copyOffers: "Offer pages (saved as drafts)",
    otherCurrency: "This template uses another currency, so prices can't be copied",
    note: "Nothing of yours is deleted: services and products with the same name are skipped. New services need a team member before customers can book them.",
    apply: "Apply",
    cancel: "Close",
    done: (r: Result) => `Done: ${r.photos} photos, ${r.services} services, ${r.products} products, ${r.offers} draft offers${r.skipped ? `, ${r.skipped} items with the same name skipped` : ""}.`,
    error: "Could not apply it. Try again later.",
  },
  fi: {
    regions: { vn: "Vietnam", eu: "Eurooppa" },
    categories: { hair: "Hiukset & parturit", nails: "Kynnet", beauty: "Iho, spa & hieronta", health: "Terveys & perhe", dining: "Ravintolat & kahvilat", sports: "Kentät & tilat", home: "Kotipalvelut", pets: "Lemmikit", learning: "Kurssit & elämykset", other: "Muut palvelut" } as Record<LibraryCategory, string>,
    hint: "Napauta ryhmää nähdäksesi sen pohjat.",
    title: "Valmiiden sivustojen kirjasto",
    text: "Valmiit kokonaiset sivustot: ulkoasu, tekstit, kuvat, palvelut, tuotteet ja tarjoukset. Valitse pohja, rastita mitä otat mukaan ja muokkaa omaksesi. Pohjan nimi vaihdetaan liikkeesi nimeksi.",
    preview: "Katso sivusto",
    use: "Käytä tätä sivustoa",
    services: "palvelua",
    products: "tuotetta",
    offers: "tarjousta",
    match: "Sopii liikkeellesi",
    pick: "Valitse mitä kopioidaan",
    design: "Värit ja asettelu",
    texts: "Sivuston tekstit (yläosa, esittely, nostot)",
    photos: "Sivuston kuvat (vain tyhjille paikoille)",
    replacePhotos: "Korvaa myös lataamani kuvat",
    copyServices: "Palvelut ja palveluryhmät",
    copyProducts: "Tuotteet kuvineen",
    copyOffers: "Tarjoussivut (luonnoksina)",
    otherCurrency: "Pohjassa on eri valuutta, joten hintoja ei voi kopioida",
    note: "Mitään omaasi ei poisteta: samannimiset palvelut ja tuotteet ohitetaan. Uusille palveluille pitää lisätä tekijä ennen kuin asiakkaat voivat varata.",
    apply: "Käytä",
    cancel: "Sulje",
    done: (r: Result) => `Valmis: ${r.photos} kuvaa, ${r.services} palvelua, ${r.products} tuotetta, ${r.offers} tarjousluonnosta${r.skipped ? `, ${r.skipped} samannimistä ohitettiin` : ""}.`,
    error: "Ei onnistunut. Yritä myöhemmin uudelleen.",
  },
};

type Result = { photos: number; services: number; products: number; offers: number; skipped: number };
type PartKey = keyof LibraryParts;

type Region = "vn" | "eu";
// Vietnamese demo websites for salons in Vietnam, the others for Europe.
const regionOf = (w: LibraryWebsite): Region => (w.locale === "vi" || w.currency === "VND" ? "vn" : "eu");

const CATEGORY_ORDER: LibraryCategory[] = ["hair", "nails", "beauty", "health", "pets", "learning", "other"];

const LOCALE_LABEL: Record<string, string> = { vi: "Tiếng Việt", en: "English", fi: "Suomi", de: "Deutsch", sv: "Svenska" };

export function WebsiteLibraryPicker({ locale, websites, salonCurrency }: { locale: string; websites: LibraryWebsite[]; salonCurrency: string }) {
  const s = S[locale as keyof typeof S] ?? S.en;
  const router = useRouter();
  const [open, setOpen] = useState<string | null>(null);
  const [shelf, setShelf] = useState<LibraryCategory | null>(null);
  // The salon's own region opens first; the other is one tap away.
  const [region, setRegion] = useState<Region>(salonCurrency === "VND" ? "vn" : "eu");
  const [parts, setParts] = useState<LibraryParts>({ design: true, texts: true, photos: true, replacePhotos: false, services: true, products: true, offers: true });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ slug: string; text: string } | null>(null);
  if (websites.length === 0) return null;

  const sorted = [...websites].sort((a, b) => Number(b.currency === salonCurrency) - Number(a.currency === salonCurrency));

  async function apply(w: LibraryWebsite) {
    setBusy(true);
    setMessage(null);
    const same = w.currency === salonCurrency;
    const res = await fetch("/api/business/landing/library", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: w.slug, parts: { ...parts, services: same && parts.services, products: same && parts.products, offers: same && parts.offers } }),
    }).catch(() => null);
    setBusy(false);
    if (res?.ok) {
      setMessage({ slug: w.slug, text: s.done((await res.json()) as Result) });
      setOpen(null);
      router.refresh();
    } else {
      setMessage({ slug: w.slug, text: s.error });
    }
  }

  const box = (k: PartKey, label: string, disabled = false) => (
    <label key={k} className={`flex items-start gap-2.5 text-sm ${disabled ? "text-ink-300" : "text-ink-700"}`}>
      <input
        type="checkbox"
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink-300 text-primary-600"
        checked={!disabled && parts[k]}
        disabled={disabled}
        onChange={(e) => setParts((p) => ({ ...p, [k]: e.target.checked }))}
      />
      {label}
    </label>
  );

  return (
    <section className="rounded-3xl border border-[#e8d3a6] bg-gradient-to-br from-[#fffaf0] to-white p-5 shadow-sm sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-ink-900">
        <Library className="h-5 w-5 text-[#b08a3e]" /> {s.title}
      </h2>
      <p className="mt-1.5 max-w-3xl text-sm text-ink-500">{s.text}</p>
      <div className="mt-4 inline-flex rounded-full bg-ink-50 p-1" role="tablist">
        {(["vn", "eu"] as const).map((r) => (
          <button
            key={r}
            type="button"
            role="tab"
            aria-selected={region === r}
            onClick={() => {
              setRegion(r);
              setShelf(null);
              setOpen(null);
            }}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${region === r ? "bg-white text-ink-900 shadow-sm" : "text-ink-500 hover:text-ink-700"}`}
          >
            {s.regions[r]}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-400">{s.hint}</p>
      <div className="mt-4 space-y-2.5">
        {CATEGORY_ORDER.map((cat) => {
          const items = sorted.filter((w) => w.category === cat && regionOf(w) === region);
          if (items.length === 0) return null;
          const isOpen = shelf === cat;
          return (
            <div key={cat} className={`overflow-hidden rounded-2xl bg-white ring-1 ${isOpen ? "ring-[#e8d3a6]" : "ring-ink-100"}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setShelf(isOpen ? null : cat)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-[#fffaf0]"
              >
                <span className="flex-1 font-semibold text-ink-900">{s.categories[cat]}</span>
                <span className="rounded-full bg-[#f6efe1] px-2.5 py-0.5 text-xs font-semibold text-[#8a6a2a]">{items.length}</span>
                <ChevronDown className={`h-5 w-5 text-ink-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="grid gap-4 border-t border-ink-100 p-3 sm:grid-cols-2 sm:p-4">
                  {items.map((w) => {
          const same = w.currency === salonCurrency;
          return (
            <div key={w.slug} className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink-100 shadow-sm">
              <div className="relative aspect-[16/9] bg-ink-50">
                {w.heroImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={w.heroImage} alt="" className="h-full w-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                {same && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#8a6a2a]">
                    <Sparkles className="h-3.5 w-3.5" /> {s.match}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-serif text-xl font-semibold leading-tight">{w.name}</p>
                  <p className="mt-1 text-xs opacity-85">
                    {LOCALE_LABEL[w.locale] ?? w.locale} · {w.currency} · {w.services} {s.services} · {w.products} {s.products} · {w.offers} {s.offers}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 p-4">
                <a
                  href={`/site/${w.slug}?locale=${w.locale}`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 hover:border-ink-300"
                >
                  <ExternalLink className="h-4 w-4" /> {s.preview}
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(open === w.slug ? null : w.slug)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
                >
                  {s.use}
                </button>
              </div>
              {message?.slug === w.slug && (
                <p className="mx-4 mb-4 flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" /> {message.text}
                </p>
              )}
              {open === w.slug && (
                <div className="border-t border-ink-100 bg-ink-50/50 p-4">
                  <p className="text-sm font-semibold text-ink-900">{s.pick}</p>
                  <div className="mt-3 space-y-2.5">
                    {box("design", s.design)}
                    {box("texts", s.texts)}
                    {box("photos", s.photos)}
                    {parts.photos && <div className="pl-6">{box("replacePhotos", s.replacePhotos)}</div>}
                    {box("services", s.copyServices, !same)}
                    {box("products", s.copyProducts, !same)}
                    {box("offers", s.copyOffers, !same)}
                    {!same && <p className="text-xs text-amber-700">{s.otherCurrency}</p>}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-ink-500">{s.note}</p>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => apply(w)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-60"
                    >
                      {busy && <Loader2 className="h-4 w-4 animate-spin" />} {s.apply}
                    </button>
                    <button type="button" onClick={() => setOpen(null)} className="rounded-full px-4 py-2 text-sm font-semibold text-ink-500 hover:text-ink-700">
                      {s.cancel}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
