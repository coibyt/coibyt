/** Labels for the salon website's Offers and Shop pages, the social row and
 * the phone's action bar. Kept apart from site-content.ts so those many
 * languages don't all need new keys at once: missing languages use English. */
type ExtraStrings = {
  navOffers: string;
  offersEyebrow: string;
  offersTitle: string;
  offersText: string;
  noOffers: string;
  noOffersCta: string;
  viewOffer: string;
  endsIn: string;
  off: string;
  shopEyebrow: string;
  shopTitle: string;
  shopText: string;
  featuredTitle: string;
  viewShop: string;
  runningTitle: string;
  allOffers: string;
  book: string;
  call: string;
  chat: string;
};

const vi: ExtraStrings = {
  navOffers: "Ưu đãi",
  offersEyebrow: "Ưu đãi có hạn",
  offersTitle: "Ưu đãi đang diễn ra",
  offersText: "Giá tốt trong thời gian ngắn. Đặt lịch ngay trên trang, giá ưu đãi tự áp dụng.",
  noOffers: "Hiện chưa có ưu đãi nào. Quay lại sau nhé!",
  noOffersCta: "Xem dịch vụ",
  viewOffer: "Xem ưu đãi",
  endsIn: "Còn",
  off: "Giảm",
  shopEyebrow: "Cửa hàng",
  shopTitle: "Sản phẩm tiệm dùng và tin chọn",
  shopText: "Mua online, nhận tại tiệm hoặc giao tận nơi.",
  featuredTitle: "Sản phẩm nổi bật",
  viewShop: "Xem cửa hàng",
  runningTitle: "Ưu đãi tuần này",
  allOffers: "Tất cả ưu đãi",
  book: "Đặt lịch",
  call: "Gọi",
  chat: "Nhắn tin",
};

const en: ExtraStrings = {
  navOffers: "Offers",
  offersEyebrow: "Limited time",
  offersTitle: "Current offers",
  offersText: "Good prices for a short time. Book right on the page and the offer price applies automatically.",
  noOffers: "No offers right now. Check back soon!",
  noOffersCta: "See services",
  viewOffer: "See offer",
  endsIn: "Ends in",
  off: "Save",
  shopEyebrow: "Shop",
  shopTitle: "Products we use and trust",
  shopText: "Order online and pick up at the salon or have it delivered.",
  featuredTitle: "Featured products",
  viewShop: "Visit the shop",
  runningTitle: "This week's offers",
  allOffers: "All offers",
  book: "Book now",
  call: "Call",
  chat: "Message",
};

const fi: ExtraStrings = {
  navOffers: "Tarjoukset",
  offersEyebrow: "Rajoitetun ajan",
  offersTitle: "Voimassa olevat tarjoukset",
  offersText: "Hyvät hinnat lyhyen aikaa. Varaa suoraan sivulta, tarjoushinta tulee automaattisesti.",
  noOffers: "Juuri nyt ei ole tarjouksia. Katso pian uudelleen!",
  noOffersCta: "Katso palvelut",
  viewOffer: "Katso tarjous",
  endsIn: "Päättyy",
  off: "Säästä",
  shopEyebrow: "Kauppa",
  shopTitle: "Tuotteet, joita käytämme ja suosittelemme",
  shopText: "Tilaa verkosta, nouda liikkeestä tai tilaa kotiin.",
  featuredTitle: "Suosikkituotteet",
  viewShop: "Siirry kauppaan",
  runningTitle: "Viikon tarjoukset",
  allOffers: "Kaikki tarjoukset",
  book: "Varaa aika",
  call: "Soita",
  chat: "Viesti",
};

const de: ExtraStrings = {
  navOffers: "Angebote",
  offersEyebrow: "Nur für kurze Zeit",
  offersTitle: "Aktuelle Angebote",
  offersText: "Gute Preise für kurze Zeit. Direkt auf der Seite buchen, der Angebotspreis gilt automatisch.",
  noOffers: "Gerade keine Angebote. Schau bald wieder vorbei!",
  noOffersCta: "Leistungen ansehen",
  viewOffer: "Zum Angebot",
  endsIn: "Endet in",
  off: "Spare",
  shopEyebrow: "Shop",
  shopTitle: "Produkte, die wir nutzen und empfehlen",
  shopText: "Online bestellen, im Salon abholen oder liefern lassen.",
  featuredTitle: "Beliebte Produkte",
  viewShop: "Zum Shop",
  runningTitle: "Angebote der Woche",
  allOffers: "Alle Angebote",
  book: "Termin buchen",
  call: "Anrufen",
  chat: "Nachricht",
};

const sv: ExtraStrings = {
  navOffers: "Erbjudanden",
  offersEyebrow: "Under begränsad tid",
  offersTitle: "Aktuella erbjudanden",
  offersText: "Bra priser under kort tid. Boka direkt på sidan så gäller erbjudandet automatiskt.",
  noOffers: "Inga erbjudanden just nu. Titta in snart igen!",
  noOffersCta: "Se tjänster",
  viewOffer: "Se erbjudandet",
  endsIn: "Slutar om",
  off: "Spara",
  shopEyebrow: "Butik",
  shopTitle: "Produkter vi använder och litar på",
  shopText: "Beställ online och hämta i salongen eller få det levererat.",
  featuredTitle: "Utvalda produkter",
  viewShop: "Till butiken",
  runningTitle: "Veckans erbjudanden",
  allOffers: "Alla erbjudanden",
  book: "Boka tid",
  call: "Ring",
  chat: "Meddelande",
};

const ALL: Record<string, ExtraStrings> = { vi, en, fi, de, sv };

export function siteExtraStrings(locale: string): ExtraStrings {
  return ALL[locale] ?? en;
}
