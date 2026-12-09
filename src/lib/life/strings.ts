/** Text for VaraaAi Life (life.varaaai.com), in vi/en/fi. See docs/LIFE-PLAN.md. */

export const LIFE_LOCALES = ["vi", "en", "fi"] as const;
export type LifeLocale = (typeof LIFE_LOCALES)[number];

export function lifeLocale(param: string | undefined, acceptLanguage: string | null): LifeLocale {
  if (param && (LIFE_LOCALES as readonly string[]).includes(param)) return param as LifeLocale;
  const first = (acceptLanguage ?? "").toLowerCase().slice(0, 2);
  return first === "vi" ? "vi" : first === "fi" ? "fi" : "en";
}

export type LifeSectorKey = "dining" | "courts" | "petHotel" | "classes" | "atHome";
export const LIFE_SECTORS: LifeSectorKey[] = ["dining", "courts", "petHotel", "classes", "atHome"];

type LifeStrings = {
  metaTitle: string;
  metaDescription: string;
  nav: { sectors: string; how: string; business: string; guide: string; signIn: string };
  ui: {
    learnMore: string;
    bookTitle: string;
    stepsTitle: string;
    bizTitle: string;
    faqTitle: string;
    otherSectors: string;
    home: string;
    signUp: string;
    earlyTitle: string;
    earlyText: string;
  };
  hero: { eyebrow: string; title: string; titleAccent: string; text: string; explore: string; forBusiness: string };
  sectorsKicker: string;
  sectorsTitle: string;
  sectorsText: string;
  soon: string;
  sectors: Record<LifeSectorKey, { name: string; text: string; examples: string }>;
  howKicker: string;
  howTitle: string;
  steps: [string, string][];
  businessKicker: string;
  businessTitle: string;
  businessText: string;
  businessPoints: string[];
  businessCta: string;
  accountNote: string;
  beautyLink: string;
  footer: string;
};

const vi: LifeStrings = {
  metaTitle: "VaraaAi Life · Đặt bàn, đặt sân, gửi thú cưng, lớp học và dịch vụ tại nhà",
  metaDescription:
    "Đặt chỗ online cho nhà hàng, sân thể thao, phòng họp, khách sạn thú cưng, lớp nhóm và dịch vụ tại nhà. Một tài khoản VaraaAi cho mọi lịch hẹn.",
  nav: { sectors: "Các ngành", how: "Cách đặt", business: "Cho doanh nghiệp", guide: "Hướng dẫn", signIn: "Đăng nhập" },
  ui: {
    learnMore: "Xem chi tiết",
    bookTitle: "Bạn đặt được gì",
    stepsTitle: "Đặt như thế nào",
    bizTitle: "Cho chủ doanh nghiệp",
    faqTitle: "Câu hỏi thường gặp",
    otherSectors: "Các ngành khác trên Life",
    home: "Trang chủ Life",
    signUp: "Tạo tài khoản",
    earlyTitle: "Ngành này đang mở dần",
    earlyText: "Bạn có doanh nghiệp trong ngành này? Đăng ký sớm để được lên Life trước.",
  },
  hero: {
    eyebrow: "VaraaAi Life",
    title: "Đặt chỗ cho mọi việc",
    titleAccent: "trong cuộc sống",
    text: "Bàn ăn tối nay, sân cầu lông cuối tuần, chỗ gửi cún khi đi xa, lớp yoga buổi sáng hay người dọn nhà. Tất cả đặt online, xác nhận ngay.",
    explore: "Xem các ngành",
    forBusiness: "Đăng ký cho doanh nghiệp",
  },
  sectorsKicker: "Các ngành",
  sectorsTitle: "Những gì bạn sẽ đặt được trên Life",
  sectorsText: "Chúng tôi đang mở từng ngành, bắt đầu với các doanh nghiệp đăng ký sớm.",
  soon: "Đã mở đặt online",
  sectors: {
    dining: { name: "Nhà hàng & quán cà phê", text: "Chọn số người và giờ, nhà hàng nhận bàn ngay.", examples: "Nhà hàng · Quán cà phê · Quán bar" },
    courts: { name: "Sân thể thao & phòng họp", text: "Xem sân hoặc phòng còn trống và đặt theo giờ.", examples: "Cầu lông · Tennis · Pickleball · Phòng họp" },
    petHotel: { name: "Khách sạn thú cưng", text: "Chọn ngày gửi và ngày đón, biết ngay còn chuồng không.", examples: "Gửi chó mèo · Trông thú cưng theo ngày" },
    classes: { name: "Lớp nhóm & workshop", text: "Đặt chỗ trong lớp, xem còn bao nhiêu chỗ trống.", examples: "Yoga · Zumba · Pilates · Workshop gốm, nến" },
    atHome: { name: "Dịch vụ tại nhà", text: "Nhập địa chỉ, người làm đến tận nơi đúng giờ.", examples: "Dọn nhà · Sửa chữa · Nail, massage tại nhà" },
  },
  howKicker: "Cách đặt",
  howTitle: "Đặt chỗ trong một phút",
  steps: [
    ["Chọn nơi bạn muốn đến", "Tìm theo ngành, khu vực hoặc trên bản đồ."],
    ["Chọn giờ, số người hoặc ngày", "Chỉ hiện những chỗ còn trống thật."],
    ["Nhận xác nhận ngay", "Có email nhắc lịch, đổi hoặc hủy dễ dàng."],
  ],
  businessKicker: "Cho doanh nghiệp",
  businessTitle: "Nhận khách đặt chỗ 24/7, không cần nghe điện thoại",
  businessText: "Đăng ký sớm để được mở trước, kèm website đặt chỗ riêng cho doanh nghiệp của bạn.",
  businessPoints: [
    "Lịch theo bàn, sân, phòng hoặc chuồng, không chỉ theo nhân viên",
    "Giới hạn số chỗ mỗi ca cho lớp nhóm",
    "Website riêng với mẫu thiết kế theo ngành",
    "Nhắc lịch tự động, giảm khách bỏ hẹn",
  ],
  businessCta: "Đăng ký sớm",
  accountNote: "Một tài khoản VaraaAi dùng chung cho Life và làm đẹp.",
  beautyLink: "Đặt lịch làm đẹp trên VaraaAi",
  footer: "VaraaAi Life là một phần của VaraaAi.",
};

const en: LifeStrings = {
  metaTitle: "VaraaAi Life · Book tables, courts, pet stays, classes and home services",
  metaDescription:
    "Book restaurants, sports courts, meeting rooms, pet hotels, group classes and at-home services online. One VaraaAi account for every booking.",
  nav: { sectors: "Categories", how: "How it works", business: "For businesses", guide: "Guide", signIn: "Sign in" },
  ui: {
    learnMore: "Learn more",
    bookTitle: "What you can book",
    stepsTitle: "How booking works",
    bizTitle: "For business owners",
    faqTitle: "Frequently asked questions",
    otherSectors: "Other categories on Life",
    home: "Life home",
    signUp: "Create an account",
    earlyTitle: "This category is opening step by step",
    earlyText: "Run a business in this category? Join early to go live on Life first.",
  },
  hero: {
    eyebrow: "VaraaAi Life",
    title: "Book everything",
    titleAccent: "in everyday life",
    text: "A table for tonight, a court for the weekend, a place for your dog while you travel, a morning yoga class or someone to clean your home. Book online, confirmed instantly.",
    explore: "See categories",
    forBusiness: "Join as a business",
  },
  sectorsKicker: "Categories",
  sectorsTitle: "What you will be able to book on Life",
  sectorsText: "We are opening one category at a time, starting with the businesses that join early.",
  soon: "Book online now",
  sectors: {
    dining: { name: "Restaurants & cafés", text: "Pick the party size and time, and your table is confirmed.", examples: "Restaurants · Cafés · Bars" },
    courts: { name: "Courts & meeting rooms", text: "See which court or room is free and book by the hour.", examples: "Badminton · Tennis · Padel · Meeting rooms" },
    petHotel: { name: "Pet hotels", text: "Choose drop-off and pick-up dates and see free places instantly.", examples: "Dog & cat boarding · Day care" },
    classes: { name: "Group classes & workshops", text: "Book a spot in a class and see how many places are left.", examples: "Yoga · Zumba · Pilates · Pottery & candle workshops" },
    atHome: { name: "At-home services", text: "Enter your address and the pro comes to you on time.", examples: "Cleaning · Repairs · Nails & massage at home" },
  },
  howKicker: "How it works",
  howTitle: "Book in a minute",
  steps: [
    ["Find a place", "Search by category, area or on the map."],
    ["Pick the time, party size or dates", "Only truly free spots are shown."],
    ["Get instant confirmation", "Reminders by email, easy to change or cancel."],
  ],
  businessKicker: "For businesses",
  businessTitle: "Take bookings 24/7 without answering the phone",
  businessText: "Join early to be among the first, with your own booking website included.",
  businessPoints: [
    "Calendars by table, court, room or kennel, not just by staff",
    "Seat limits per class",
    "Your own website with industry templates",
    "Automatic reminders that cut no-shows",
  ],
  businessCta: "Join early",
  accountNote: "One VaraaAi account works for both Life and beauty.",
  beautyLink: "Book beauty services on VaraaAi",
  footer: "VaraaAi Life is part of VaraaAi.",
};

const fi: LifeStrings = {
  metaTitle: "VaraaAi Life · Varaa pöytä, kenttä, lemmikkihoitola, tunnit ja kotipalvelut",
  metaDescription:
    "Varaa ravintolat, urheilukentät, kokoustilat, lemmikkihoitolat, ryhmätunnit ja kotipalvelut netissä. Yksi VaraaAi-tili kaikkiin varauksiin.",
  nav: { sectors: "Kategoriat", how: "Näin varaat", business: "Yrityksille", guide: "Ohjeet", signIn: "Kirjaudu" },
  ui: {
    learnMore: "Lue lisää",
    bookTitle: "Mitä voit varata",
    stepsTitle: "Näin varaus toimii",
    bizTitle: "Yrittäjille",
    faqTitle: "Usein kysyttyä",
    otherSectors: "Muut kategoriat Lifessa",
    home: "Life-etusivu",
    signUp: "Luo tili",
    earlyTitle: "Kategoria avautuu vähitellen",
    earlyText: "Onko sinulla tämän alan yritys? Liity ajoissa, niin pääset Lifeen ensimmäisten joukossa.",
  },
  hero: {
    eyebrow: "VaraaAi Life",
    title: "Varaa kaikki",
    titleAccent: "arjen menot",
    text: "Pöytä tälle illalle, kenttä viikonlopuksi, hoitopaikka koiralle matkan ajaksi, aamujooga tai siivooja kotiin. Varaa netissä, vahvistus heti.",
    explore: "Katso kategoriat",
    forBusiness: "Liity yrityksenä",
  },
  sectorsKicker: "Kategoriat",
  sectorsTitle: "Mitä Lifessa voi pian varata",
  sectorsText: "Avaamme kategorian kerrallaan, ensin aikaisin liittyneille yrityksille.",
  soon: "Varattavissa nyt",
  sectors: {
    dining: { name: "Ravintolat & kahvilat", text: "Valitse henkilömäärä ja aika, pöytä vahvistetaan heti.", examples: "Ravintolat · Kahvilat · Baarit" },
    courts: { name: "Kentät & kokoustilat", text: "Näe vapaat kentät ja tilat ja varaa tunneittain.", examples: "Sulkapallo · Tennis · Padel · Kokoustilat" },
    petHotel: { name: "Lemmikkihoitolat", text: "Valitse tuonti- ja hakupäivä ja näe vapaat paikat heti.", examples: "Koira- ja kissahoitola · Päivähoito" },
    classes: { name: "Ryhmätunnit & työpajat", text: "Varaa paikka tunnilta ja näe montako paikkaa on jäljellä.", examples: "Jooga · Zumba · Pilates · Keramiikka- ja kynttiläpajat" },
    atHome: { name: "Kotipalvelut", text: "Anna osoitteesi, ja tekijä tulee luoksesi ajallaan.", examples: "Siivous · Korjaukset · Kynnet ja hieronta kotona" },
  },
  howKicker: "Näin varaat",
  howTitle: "Varaus minuutissa",
  steps: [
    ["Löydä paikka", "Hae kategorian, alueen tai kartan mukaan."],
    ["Valitse aika, henkilömäärä tai päivät", "Näet vain oikeasti vapaat ajat."],
    ["Saat vahvistuksen heti", "Muistutukset sähköpostiin, helppo muuttaa tai perua."],
  ],
  businessKicker: "Yrityksille",
  businessTitle: "Ota varauksia vastaan 24/7 ilman puhelinta",
  businessText: "Liity ajoissa ja pääset ensimmäisten joukkoon, oma varaussivusto mukana.",
  businessPoints: [
    "Kalenterit pöydän, kentän, tilan tai hoitopaikan mukaan",
    "Paikkarajat ryhmätunneille",
    "Oma verkkosivu alan pohjilla",
    "Automaattiset muistutukset vähentävät peruuttamattomia poisjääntejä",
  ],
  businessCta: "Liity ajoissa",
  accountNote: "Sama VaraaAi-tili toimii sekä Lifessa että kauneuspalveluissa.",
  beautyLink: "Varaa kauneuspalvelut VaraaAista",
  footer: "VaraaAi Life on osa VaraaAita.",
};

export function lifeStrings(locale: LifeLocale): LifeStrings {
  return locale === "vi" ? vi : locale === "fi" ? fi : en;
}
