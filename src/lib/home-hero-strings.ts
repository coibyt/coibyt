/** Text of the homepage hero and its search bar that isn't in the message
 * catalogues — Vietnamese, English, Finnish and German, with English for every
 * other language. */
const STRINGS = {
  vi: {
    eyebrow: "Đặt lịch online 24/7 · Miễn phí cho khách",
    serviceLabel: "Dịch vụ hoặc salon",
    areaLabel: "Khu vực",
    nearMe: "Gần tôi",
    locating: "Đang tìm…",
    locateFailed: "Không lấy được vị trí — hãy nhập thành phố.",
    allServices: "Tất cả dịch vụ",
    salonsIn: "salon tại Phần Lan, Đức và Việt Nam",
    getApp: "Tải app",
    featured: "Salon nổi bật",
    bookNow: "Đặt lịch",
    confirmed: "Đã xác nhận",
    confirmedDetail: "Hôm nay · 14:00",
    reminder: "Nhắc lịch trước 2 giờ",
  },
  en: {
    eyebrow: "Book online 24/7 · Free for customers",
    serviceLabel: "Service or salon",
    areaLabel: "Area",
    nearMe: "Near me",
    locating: "Locating…",
    locateFailed: "Couldn't get your location — type a city instead.",
    allServices: "All services",
    salonsIn: "salons in Finland, Germany and Vietnam",
    getApp: "Get the app",
    featured: "Featured salon",
    bookNow: "Book",
    confirmed: "Confirmed",
    confirmedDetail: "Today · 14:00",
    reminder: "Reminder 2 hours before",
  },
  fi: {
    eyebrow: "Varaa verkossa 24/7 · Ilmainen asiakkaille",
    serviceLabel: "Palvelu tai salonki",
    areaLabel: "Alue",
    nearMe: "Lähelläni",
    locating: "Paikannetaan…",
    locateFailed: "Sijaintia ei saatu — kirjoita kaupunki.",
    allServices: "Kaikki palvelut",
    salonsIn: "salonkia Suomessa, Saksassa ja Vietnamissa",
    getApp: "Lataa sovellus",
    featured: "Suosittu salonki",
    bookNow: "Varaa",
    confirmed: "Vahvistettu",
    confirmedDetail: "Tänään · 14:00",
    reminder: "Muistutus 2 tuntia ennen",
  },
  de: {
    eyebrow: "Online buchen rund um die Uhr · Für Kunden kostenlos",
    serviceLabel: "Leistung oder Salon",
    areaLabel: "Ort",
    nearMe: "In meiner Nähe",
    locating: "Standort wird gesucht…",
    locateFailed: "Standort nicht gefunden. Bitte geben Sie eine Stadt ein.",
    allServices: "Alle Leistungen",
    salonsIn: "Salons in Finnland, Deutschland und Vietnam",
    getApp: "App laden",
    featured: "Salon im Fokus",
    bookNow: "Buchen",
    confirmed: "Bestätigt",
    confirmedDetail: "Heute · 14:00",
    reminder: "Erinnerung 2 Stunden vorher",
  },
};

export type HomeHeroStrings = (typeof STRINGS)["en"];

export function homeHeroStrings(locale: string): HomeHeroStrings {
  return (STRINGS as Record<string, HomeHeroStrings>)[locale] ?? STRINGS.en;
}
