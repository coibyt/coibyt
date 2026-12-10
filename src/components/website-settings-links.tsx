import { BookOpen, Bot, Brush, Clock, CreditCard, Gift, Globe, Mail, Phone, Store, Users, type LucideIcon } from "lucide-react";
import { categorySlug, wikiCategory } from "@/lib/wiki";

type Lang = "vi" | "en" | "fi";
type Item = { icon: LucideIcon; path: string; pro?: boolean; text: Record<Lang, [string, string]> };

/** Settings that change what the website shows, reachable from the
 * "Pages of your website" card so owners don't have to hunt for them
 * (owner's request, 2026-12-10). Paths are dashboard pages or their sections. */
const ITEMS: Item[] = [
  { icon: Store, path: "/business/dashboard/settings#profile", text: { vi: ["Thông tin tiệm", "Tên, logo, ảnh bìa, địa chỉ"], en: ["Business details", "Name, logo, cover photo, address"], fi: ["Yrityksen tiedot", "Nimi, logo, kansikuva, osoite"] } },
  { icon: Phone, path: "/business/dashboard/settings#contact", text: { vi: ["Liên hệ & mạng xã hội", "Số điện thoại, Facebook, bản đồ"], en: ["Contact & social", "Phone, Facebook, map link"], fi: ["Yhteystiedot ja some", "Puhelin, Facebook, kartta"] } },
  { icon: Clock, path: "/business/dashboard/hours", text: { vi: ["Giờ mở cửa", "Giờ trống khách thấy khi đặt lịch"], en: ["Opening hours", "The times clients can book"], fi: ["Aukioloajat", "Ajat, jotka asiakas voi varata"] } },
  { icon: Users, path: "/business/dashboard/staff", text: { vi: ["Nhân viên", "Ảnh, tên, dịch vụ và ca làm"], en: ["Staff", "Photos, names, services and shifts"], fi: ["Työntekijät", "Kuvat, nimet, palvelut ja vuorot"] } },
  { icon: Brush, path: "/business/dashboard/website#giao-dien", text: { vi: ["Giao diện", "Kiểu trang chủ, màu và chữ"], en: ["Look", "Home page style, colours and fonts"], fi: ["Ulkoasu", "Etusivun tyyli, värit ja fontit"] } },
  { icon: Bot, path: "/business/dashboard/messages", pro: true, text: { vi: ["Chat AI", "Trợ lý AI trả lời khách trên web"], en: ["AI chat", "An AI assistant answers visitors"], fi: ["AI-chat", "AI-avustaja vastaa kävijöille"] } },
  { icon: Mail, path: "/business/dashboard/marketing", pro: true, text: { vi: ["Marketing", "Email gửi khách, tiếp thị liên kết"], en: ["Marketing", "Client emails, affiliate links"], fi: ["Markkinointi", "Sähköpostit, kumppanilinkit"] } },
  { icon: CreditCard, path: "/business/dashboard/loyalty", text: { vi: ["Thẻ tích điểm", "Khách quen làm đủ lần được thưởng"], en: ["Loyalty card", "Rewards for regulars"], fi: ["Kanta-asiakaskortti", "Palkinto vakioasiakkaille"] } },
  { icon: Gift, path: "/business/dashboard/gift-cards", text: { vi: ["Thẻ quà tặng", "Bán thẻ quà tặng trên web"], en: ["Gift cards", "Sell gift cards on your site"], fi: ["Lahjakortit", "Myy lahjakortteja sivuilla"] } },
  { icon: Globe, path: "/business/dashboard/website#ten-mien", pro: true, text: { vi: ["Tên miền riêng", "Ví dụ tentiem.com"], en: ["Own domain", "For example yoursalon.com"], fi: ["Oma verkkotunnus", "Esimerkiksi salonkisi.fi"] } },
];

const T: Record<Lang, [string, string, string]> = {
  vi: ["Cài đặt liên quan", "Những phần này hiện trên website. Bấm để sửa.", "Hướng dẫn từng bước"],
  en: ["Related settings", "These show on your website. Tap one to change it.", "Step-by-step guide"],
  fi: ["Asiaan liittyvät asetukset", "Nämä näkyvät sivuillasi. Napauta muokataksesi.", "Vaiheittainen opas"],
};

export function WebsiteSettingsLinks({ locale }: { locale: string }) {
  const lang: Lang = locale === "vi" || locale === "fi" ? locale : "en";
  const [title, hint, guide] = T[lang];
  return (
    <div className="mt-6 border-t border-ink-100 pt-5">
      <h3 className="text-base font-bold text-ink-900">{title}</h3>
      <p className="mt-0.5 text-sm text-ink-500">{hint}</p>
      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {ITEMS.map(({ icon: Icon, path, pro, text }) => (
          <li key={path}>
            <a href={`/${lang}${path}`} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 ring-1 ring-ink-100 transition hover:bg-mist-50 hover:ring-primary-200">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                  {text[lang][0]}
                  {pro && <span className="rounded-full bg-[#fbf6ea] px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-[#8a6a2a] ring-1 ring-[#e8d3a6]">Pro</span>}
                </span>
                <span className="block truncate text-xs text-ink-500">{text[lang][1]}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a
        href={`${lang === "vi" ? "" : `/${lang}`}/wiki/${categorySlug(wikiCategory("website"), lang)}`}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8a6a2a] hover:underline"
      >
        <BookOpen className="h-4 w-4" />
        {guide}
      </a>
    </div>
  );
}
