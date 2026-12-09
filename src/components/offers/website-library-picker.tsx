"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { AlertTriangle, Check, ChevronDown, ExternalLink, Library, Loader2, RotateCcw, Sparkles } from "lucide-react";
import type { LibraryCategory, LibraryParts, LibraryWebsite } from "@/lib/website-library";
import { LIBRARY_GROUP } from "@/lib/website-library-groups";

const S = {
  vi: {
    regions: { vn: "Việt Nam", eu: "Châu Âu" },
    categories: { hair: "Tóc & barber", nails: "Nail", beauty: "Mi, mày & chăm sóc da", spa: "Spa, massage & gội đầu", health: "Nha khoa, y tế & mẹ bé", fitness: "Gym & huấn luyện viên", sports: "Sân thể thao & cho thuê phòng", dining: "Nhà hàng & quán ăn", pets: "Thú cưng", home: "Dịch vụ tại nhà", education: "Học viện & đào tạo nghề", consulting: "Du học & tư vấn", workshop: "Workshop & trải nghiệm", auto: "Ô tô & rửa xe", creative: "Chụp ảnh & studio", fashion: "Trang sức & phụ kiện", other: "Dịch vụ khác" } as Record<LibraryCategory, string>,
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
    ownShelf: "Ngành của bạn",
    yourIndustry: "Hợp với ngành của bạn",
    otherIndustry: "Mẫu của ngành khác: nên chỉ lấy giao diện. Nếu bạn mở thêm một ngành kinh doanh mới, hãy tạo doanh nghiệp mới để không lẫn dịch vụ và khách hàng.",
    newBusiness: "Tạo doanh nghiệp mới",
    keepNote: "Website của bạn đã có nội dung, nên mặc định chỉ đổi màu sắc và bố cục. Chữ và ảnh của bạn giữ nguyên.",
    overwrite: "Chữ bạn đã viết (đầu trang, giới thiệu, điểm nổi bật) sẽ được thay bằng chữ của mẫu.",
    overwritePhotos: "Ảnh bạn đã tải lên sẽ được thay bằng ảnh của mẫu.",
    backupNote: "Bản hiện tại được tự lưu lại, bạn có thể quay lại bất cứ lúc nào.",
    undoText: (d: string) => `Bạn đã đổi mẫu lúc ${d}. Không ưng ý?`,
    undo: "Quay lại bản trước",
    undoConfirm: "Đưa website về như trước khi đổi mẫu? Dịch vụ và sản phẩm đã thêm vẫn được giữ.",
    undone: "Đã đưa website về bản trước.",
  },
  en: {
    regions: { vn: "Vietnam", eu: "Europe" },
    categories: { hair: "Hair & barbers", nails: "Nails", beauty: "Lashes, brows & skin", spa: "Spa, massage & head spa", health: "Dental, health & family", fitness: "Gym & personal training", sports: "Courts & room rental", dining: "Restaurants & cafés", pets: "Pets", home: "At-home services", education: "Academies & training", consulting: "Study abroad & consulting", workshop: "Workshops & experiences", auto: "Cars & car wash", creative: "Photo & studio", fashion: "Jewellery & accessories", other: "Other services" } as Record<LibraryCategory, string>,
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
    ownShelf: "Your industry",
    yourIndustry: "Fits your industry",
    otherIndustry: "A template from another industry: best to take only its design. Opening a new kind of business? Create a new business so services and clients don't get mixed up.",
    newBusiness: "Create a new business",
    keepNote: "Your website already has content, so by default only colours and layout change. Your texts and photos stay.",
    overwrite: "The texts you wrote (top, intro, highlights) will be replaced with the template's.",
    overwritePhotos: "Photos you uploaded will be replaced with the template's.",
    backupNote: "Your current version is saved automatically, so you can go back any time.",
    undoText: (d: string) => `You changed template on ${d}. Not happy with it?`,
    undo: "Go back to the previous version",
    undoConfirm: "Put your website back the way it was before the template? Services and products that were added stay.",
    undone: "Your website is back to the previous version.",
  },
  fi: {
    regions: { vn: "Vietnam", eu: "Eurooppa" },
    categories: { hair: "Hiukset & parturit", nails: "Kynnet", beauty: "Ripset, kulmat & iho", spa: "Spa, hieronta & päähoidot", health: "Hammashoito, terveys & perhe", fitness: "Kuntosali & personal training", sports: "Kentät & tilavuokraus", dining: "Ravintolat & kahvilat", pets: "Lemmikit", home: "Kotipalvelut", education: "Akatemiat & koulutus", consulting: "Opiskelu ulkomailla & neuvonta", workshop: "Työpajat & elämykset", auto: "Autot & autopesu", creative: "Kuvaus & studio", fashion: "Korut & asusteet", other: "Muut palvelut" } as Record<LibraryCategory, string>,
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
    ownShelf: "Oma alasi",
    yourIndustry: "Sopii alallesi",
    otherIndustry: "Toisen alan malli: ota siitä mieluiten vain ulkoasu. Avaatko uudenlaisen yrityksen? Luo uusi yritys, ettei palvelut ja asiakkaat sekoitu.",
    newBusiness: "Luo uusi yritys",
    keepNote: "Sivustollasi on jo sisältöä, joten oletuksena vain värit ja asettelu vaihtuvat. Tekstisi ja kuvasi säilyvät.",
    overwrite: "Kirjoittamasi tekstit (yläosa, esittely, nostot) korvataan mallin teksteillä.",
    overwritePhotos: "Lataamasi kuvat korvataan mallin kuvilla.",
    backupNote: "Nykyinen versio tallennetaan automaattisesti, joten voit palata siihen milloin vain.",
    undoText: (d: string) => `Vaihdoit mallin ${d}. Etkö ole tyytyväinen?`,
    undo: "Palaa edelliseen versioon",
    undoConfirm: "Palautetaanko sivusto sellaiseksi kuin se oli ennen mallia? Lisätyt palvelut ja tuotteet säilyvät.",
    undone: "Sivusto on palautettu edelliseen versioon.",
  },
};

type Result = { photos: number; services: number; products: number; offers: number; skipped: number };
type PartKey = keyof LibraryParts;

type Region = "vn" | "eu";
// Vietnamese demo websites for salons in Vietnam, the others for Europe.
const regionOf = (w: LibraryWebsite): Region => (w.locale === "vi" || w.currency === "VND" ? "vn" : "eu");

// Same order as LIBRARY_CATEGORIES (that file is server-only).
const CATEGORY_ORDER: LibraryCategory[] = ["hair", "nails", "beauty", "spa", "health", "fitness", "sports", "dining", "pets", "home", "education", "consulting", "workshop", "auto", "creative", "fashion", "other"];

const LOCALE_LABEL: Record<string, string> = { vi: "Tiếng Việt", en: "English", fi: "Suomi", de: "Deutsch", sv: "Svenska" };

export function WebsiteLibraryPicker({
  locale,
  websites,
  salonCurrency,
  hasOwnContent = false,
  undoAt = null,
  ownGroup = null,
}: {
  locale: string;
  websites: LibraryWebsite[];
  salonCurrency: string;
  /** The website already has words or photos: a new template then only
   * changes the design unless the owner ticks more. */
  hasOwnContent?: boolean;
  /** When the last template was applied, if it can still be undone. */
  undoAt?: string | null;
  /** The salon's broad industry (LIBRARY_GROUP), if known. */
  ownGroup?: string | null;
}) {
  const s = S[locale as keyof typeof S] ?? S.en;
  const router = useRouter();
  const [open, setOpen] = useState<string | null>(null);
  const [shelf, setShelf] = useState<LibraryCategory | null>(null);
  // The salon's own region opens first; the other is one tap away.
  const [region, setRegion] = useState<Region>(salonCurrency === "VND" ? "vn" : "eu");
  const sameIndustry = (w: LibraryWebsite) => !ownGroup || LIBRARY_GROUP[w.category] === ownGroup;
  // Design only when the website already has content, or when the template
  // is from another industry (its services would mix with the salon's).
  const defaults = (w?: LibraryWebsite): LibraryParts =>
    hasOwnContent || (w && !sameIndustry(w))
      ? { design: true, texts: false, photos: false, replacePhotos: false, services: false, products: false, offers: false }
      : { design: true, texts: true, photos: true, replacePhotos: false, services: true, products: true, offers: true };
  const [parts, setParts] = useState<LibraryParts>(defaults());
  const [undoing, setUndoing] = useState(false);
  const [undoMsg, setUndoMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ slug: string; text: string } | null>(null);
  if (websites.length === 0) return null;

  async function undo() {
    if (!window.confirm(s.undoConfirm)) return;
    setUndoing(true);
    const res = await fetch("/api/business/landing/library", { method: "DELETE" }).catch(() => null);
    setUndoing(false);
    if (res?.ok) {
      setUndoMsg(s.undone);
      router.refresh();
    } else setUndoMsg(s.error);
  }
  const undoDate = undoAt
    ? new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(undoAt))
    : null;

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
      {undoDate && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-primary-100 bg-white p-4">
          <p className="flex-1 text-sm text-ink-700">{s.undoText(undoDate)}</p>
          <button
            type="button"
            onClick={undo}
            disabled={undoing}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50 disabled:opacity-60"
          >
            {undoing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCcw className="h-4 w-4" />}
            {s.undo}
          </button>
        </div>
      )}
      {undoMsg && <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{undoMsg}</p>}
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
        {[...CATEGORY_ORDER].sort((a, b) => Number(LIBRARY_GROUP[b] === ownGroup) - Number(LIBRARY_GROUP[a] === ownGroup)).map((cat) => {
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
                <span className="flex-1 font-semibold text-ink-900">
                  {s.categories[cat]}
                  {ownGroup && LIBRARY_GROUP[cat] === ownGroup && (
                    <span className="ml-2 rounded-full bg-primary-50 px-2 py-0.5 align-middle text-[11px] font-semibold text-primary-700">{s.ownShelf}</span>
                  )}
                </span>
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
                {same && sameIndustry(w) && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#8a6a2a]">
                    <Sparkles className="h-3.5 w-3.5" /> {ownGroup ? s.yourIndustry : s.match}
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
                  onClick={() => {
                    if (open !== w.slug) setParts(defaults(w));
                    setOpen(open === w.slug ? null : w.slug);
                  }}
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
                  {hasOwnContent && <p className="mt-1 text-xs leading-relaxed text-ink-500">{s.keepNote}</p>}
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
                  {hasOwnContent && (parts.texts || (parts.photos && parts.replacePhotos)) && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl bg-coral-50 p-3 text-xs leading-relaxed text-coral-700">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        {parts.texts && <span className="block font-semibold">{s.overwrite}</span>}
                        {parts.photos && parts.replacePhotos && <span className="block font-semibold">{s.overwritePhotos}</span>}
                        {s.backupNote}
                      </span>
                    </div>
                  )}
                  {!sameIndustry(w) && (
                    <div className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
                      {s.otherIndustry}
                      <Link href="/business/apply?branch=1" className="mt-2 block font-semibold text-primary-700 underline">
                        {s.newBusiness} →
                      </Link>
                    </div>
                  )}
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
