// "Làm website hộ" — the packages VaraaAi sells to salons that want their
// website built for them. Prices are set here (one-time + monthly), in EUR for
// Europe and VND for Vietnam.

export const WEBSITE_PACKAGES = ["START", "PRO", "ADS"] as const;
export type WebsitePackage = (typeof WEBSITE_PACKAGES)[number];

export const PACKAGE_PRICES: Record<WebsitePackage, { EUR: [number, number]; VND: [number, number] }> = {
  START: { EUR: [149, 19], VND: [2_500_000, 290_000] },
  PRO: { EUR: [299, 29], VND: [5_000_000, 490_000] },
  ADS: { EUR: [499, 99], VND: [8_000_000, 1_500_000] },
};

type PackageText = { name: string; tagline: string; features: string[] };

const TEXT: Record<string, Record<WebsitePackage, PackageText>> = {
  vi: {
    START: {
      name: "Khởi đầu",
      tagline: "Website đẹp, có đặt lịch, làm xong trong 3 ngày",
      features: ["Dựng website từ mẫu theo ngành", "Viết nội dung 2 ngôn ngữ", "Ảnh đẹp cho từng phần", "Lịch hẹn VaraaAi có sẵn trong trang", "1 trang ưu đãi chạy quảng cáo"],
    },
    PRO: {
      name: "Chuyên nghiệp",
      tagline: "Tên miền riêng và trang ưu đãi để chạy quảng cáo",
      features: ["Mọi thứ của gói Khởi đầu", "Gắn tên miền riêng của tiệm", "Nội dung tới 4 ngôn ngữ", "3 trang ưu đãi mỗi tháng", "Gắn mã Facebook, TikTok, Google Ads"],
    },
    ADS: {
      name: "Trọn gói quảng cáo",
      tagline: "Chúng tôi chạy quảng cáo, bạn chỉ việc làm khách",
      features: ["Mọi thứ của gói Chuyên nghiệp", "Lên và chạy quảng cáo Facebook/TikTok hằng tháng", "Video và ảnh quảng cáo mới mỗi tháng", "Báo cáo: bao nhiêu khách, tốn bao nhiêu", "Tiền quảng cáo trả riêng cho Facebook/TikTok"],
    },
  },
  en: {
    START: {
      name: "Start",
      tagline: "A beautiful website with online booking, ready in 3 days",
      features: ["Website built from an industry template", "Text in 2 languages", "Good photos for every section", "VaraaAi booking built in", "1 ad landing page"],
    },
    PRO: {
      name: "Pro",
      tagline: "Your own domain and offer pages for your ads",
      features: ["Everything in Start", "Your own domain connected", "Text in up to 4 languages", "3 offer pages a month", "Facebook, TikTok and Google Ads tracking set up"],
    },
    ADS: {
      name: "Full ads",
      tagline: "We run your ads, you take care of the clients",
      features: ["Everything in Pro", "Facebook/TikTok ads set up and run every month", "New ad videos and photos monthly", "Report: how many clients, at what cost", "Ad budget paid to Facebook/TikTok separately"],
    },
  },
  fi: {
    START: {
      name: "Aloitus",
      tagline: "Kaunis verkkosivu ajanvarauksella, valmis 3 päivässä",
      features: ["Sivusto alan pohjasta", "Tekstit 2 kielellä", "Hyvät kuvat joka osioon", "VaraaAi-ajanvaraus sivulla", "1 mainosten laskeutumissivu"],
    },
    PRO: {
      name: "Pro",
      tagline: "Oma verkkotunnus ja tarjoussivut mainoksille",
      features: ["Kaikki Aloitus-paketista", "Oma verkkotunnus käyttöön", "Tekstit jopa 4 kielellä", "3 tarjoussivua kuukaudessa", "Facebook-, TikTok- ja Google Ads -seuranta"],
    },
    ADS: {
      name: "Mainospaketti",
      tagline: "Me hoidamme mainokset, sinä asiakkaat",
      features: ["Kaikki Pro-paketista", "Facebook/TikTok-mainokset joka kuukausi", "Uudet mainosvideot ja -kuvat kuukausittain", "Raportti: montako asiakasta ja millä hinnalla", "Mainosbudjetti maksetaan erikseen"],
    },
  },
};

export function packageText(locale: string) {
  return TEXT[locale] ?? TEXT.en;
}

/** Vietnamese visitors see VND, everyone else EUR. */
export function packageCurrency(locale: string): "EUR" | "VND" {
  return locale === "vi" ? "VND" : "EUR";
}
