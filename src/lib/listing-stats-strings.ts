import type { STAT_KINDS } from "@/lib/listings/stat-kinds";

type Strings = { title: string; note: string; month: string; all: string; failed: string } & Record<(typeof STAT_KINDS)[number], string>;

const STRINGS: Record<"vi" | "en" | "fi", Strings> = {
  vi: {
    title: "Hiệu quả của tiệm",
    note: "Chỉ admin thấy. Lượt xem và lượt gọi điện được đếm từ 4.12.2026.",
    month: "30 ngày",
    all: "Tất cả",
    failed: "Chưa tải được số liệu. Bạn tải lại trang nhé.",
    view: "Lượt xem trang",
    tel: "Bấm gọi điện",
    wa: "Bấm WhatsApp",
    zalo: "Bấm Zalo",
    fb: "Bấm Facebook",
    ig: "Bấm Instagram",
    tt: "Bấm TikTok",
    out: "Bấm website",
    newtab: "Mở trang đặt lịch",
  },
  en: {
    title: "Salon results",
    note: "Only admins see this. Views and phone taps are counted from 4 Dec 2026.",
    month: "30 days",
    all: "All time",
    failed: "The numbers couldn't be loaded. Please reload the page.",
    view: "Page views",
    tel: "Phone taps",
    wa: "WhatsApp taps",
    zalo: "Zalo taps",
    fb: "Facebook taps",
    ig: "Instagram taps",
    tt: "TikTok taps",
    out: "Website taps",
    newtab: "Booking page opened",
  },
  fi: {
    title: "Salongin tulokset",
    note: "Näkyy vain ylläpidolle. Katselut ja puhelut lasketaan 4.12.2026 alkaen.",
    month: "30 päivää",
    all: "Yhteensä",
    failed: "Lukuja ei voitu ladata. Lataa sivu uudelleen.",
    view: "Sivun katselut",
    tel: "Soita-painallukset",
    wa: "WhatsApp-painallukset",
    zalo: "Zalo-painallukset",
    fb: "Facebook-painallukset",
    ig: "Instagram-painallukset",
    tt: "TikTok-painallukset",
    out: "Verkkosivun avaukset",
    newtab: "Varaussivun avaukset",
  },
};

export function listingStatsStrings(locale: string): Strings {
  return locale === "vi" || locale === "fi" ? STRINGS[locale] : STRINGS.en;
}
