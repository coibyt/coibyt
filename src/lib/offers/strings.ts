// Interface text of the public offer page (/site/<slug>/o/<offer>). The offer's
// own text lives in OfferPage.content; these are the labels around it.

export interface OfferPageStrings {
  endsIn: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  was: string;
  now: string;
  save: string;
  chooseTime: string;
  chooseTimeSub: string;
  ended: string;
  endedText: string;
  seeServices: string;
  reviews: string;
  min: string;
  preview: string;
  offerLabel: string;
  directions: string;
  cookieText: string;
  cookieAccept: string;
  cookieDecline: string;
  poweredBy: string;
  spotsHint: string;
}

const vi: OfferPageStrings = {
  endsIn: "Ưu đãi kết thúc sau",
  days: "ngày",
  hours: "giờ",
  minutes: "phút",
  seconds: "giây",
  was: "Giá gốc",
  now: "Giá ưu đãi",
  save: "Tiết kiệm",
  chooseTime: "Chọn giờ của bạn",
  chooseTimeSub: "Giá ưu đãi được áp dụng tự động khi bạn đặt trên trang này.",
  ended: "Ưu đãi đã kết thúc",
  endedText: "Bạn vẫn có thể xem dịch vụ và đặt lịch với giá thường.",
  seeServices: "Xem dịch vụ và đặt lịch",
  reviews: "đánh giá",
  min: "phút",
  preview: "Xem trước — trang chưa xuất bản, khách chưa thấy được.",
  offerLabel: "Ưu đãi",
  directions: "Chỉ đường",
  cookieText: "Trang này dùng cookie quảng cáo (Meta, TikTok, Google) để đo hiệu quả quảng cáo nếu bạn đồng ý.",
  cookieAccept: "Đồng ý",
  cookieDecline: "Từ chối",
  poweredBy: "Đặt lịch qua",
  spotsHint: "Số suất có hạn mỗi ngày",
};

const en: OfferPageStrings = {
  endsIn: "Offer ends in",
  days: "days",
  hours: "hrs",
  minutes: "min",
  seconds: "sec",
  was: "Was",
  now: "Offer price",
  save: "You save",
  chooseTime: "Choose your time",
  chooseTimeSub: "The offer price is applied automatically when you book on this page.",
  ended: "This offer has ended",
  endedText: "You can still see our services and book at the regular price.",
  seeServices: "See services and book",
  reviews: "reviews",
  min: "min",
  preview: "Preview — this page isn't published yet, customers can't see it.",
  offerLabel: "Offer",
  directions: "Directions",
  cookieText: "With your permission this page uses advertising cookies (Meta, TikTok, Google) to measure our ads.",
  cookieAccept: "Accept",
  cookieDecline: "Decline",
  poweredBy: "Booking by",
  spotsHint: "Limited spots each day",
};

const fi: OfferPageStrings = {
  endsIn: "Tarjous päättyy",
  days: "pv",
  hours: "h",
  minutes: "min",
  seconds: "s",
  was: "Norm.",
  now: "Tarjoushinta",
  save: "Säästät",
  chooseTime: "Valitse aikasi",
  chooseTimeSub: "Tarjoushinta tulee automaattisesti, kun varaat tältä sivulta.",
  ended: "Tarjous on päättynyt",
  endedText: "Voit silti katsoa palvelut ja varata normaalihintaan.",
  seeServices: "Katso palvelut ja varaa",
  reviews: "arvostelua",
  min: "min",
  preview: "Esikatselu — sivua ei ole vielä julkaistu, asiakkaat eivät näe sitä.",
  offerLabel: "Tarjous",
  directions: "Reittiohjeet",
  cookieText: "Luvallasi sivu käyttää mainosevästeitä (Meta, TikTok, Google) mainonnan mittaamiseen.",
  cookieAccept: "Hyväksy",
  cookieDecline: "Hylkää",
  poweredBy: "Ajanvaraus:",
  spotsHint: "Rajoitetusti aikoja päivittäin",
};

const de: OfferPageStrings = {
  endsIn: "Angebot endet in",
  days: "Tage",
  hours: "Std",
  minutes: "Min",
  seconds: "Sek",
  was: "Statt",
  now: "Angebotspreis",
  save: "Du sparst",
  chooseTime: "Wähle deinen Termin",
  chooseTimeSub: "Der Angebotspreis gilt automatisch, wenn du auf dieser Seite buchst.",
  ended: "Dieses Angebot ist beendet",
  endedText: "Du kannst unsere Leistungen trotzdem ansehen und zum regulären Preis buchen.",
  seeServices: "Leistungen ansehen und buchen",
  reviews: "Bewertungen",
  min: "Min",
  preview: "Vorschau — diese Seite ist noch nicht veröffentlicht.",
  offerLabel: "Angebot",
  directions: "Route",
  cookieText: "Mit deiner Erlaubnis nutzt diese Seite Werbe-Cookies (Meta, TikTok, Google), um unsere Werbung zu messen.",
  cookieAccept: "Akzeptieren",
  cookieDecline: "Ablehnen",
  poweredBy: "Buchung über",
  spotsHint: "Begrenzte Termine pro Tag",
};

const STRINGS: Record<string, OfferPageStrings> = { vi, en, fi, de };

export function offerPageStrings(locale: string): OfferPageStrings {
  return STRINGS[locale] ?? en;
}
