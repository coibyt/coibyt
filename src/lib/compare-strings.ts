/** Text and prices of the comparison page (/ajanvarausjarjestelma-vertailu): VaraaAi next to the booking
 * systems salons in Finland use most. Every price comes from the provider's own price page (`source`) on
 * CHECKED_AT. When one changes, update the numbers here and the date. */

export const CHECKED_AT = "2026-12-12";

export const COMPARE_PATH = "/ajanvarausjarjestelma-vertailu";

export type ProviderId = "varaaai" | "timma" | "fresha" | "vello" | "booksalon";

export const PROVIDERS: { id: ProviderId; name: string; source: string | null }[] = [
  { id: "varaaai", name: "VaraaAi", source: null },
  { id: "timma", name: "Timma", source: "https://timma.fi/pro/pricing" },
  { id: "fresha", name: "Fresha", source: "https://www.fresha.com/pricing" },
  { id: "vello", name: "Vello", source: "https://www.vello.fi/en/compare-plans" },
  { id: "booksalon", name: "Booksalon", source: "https://pro.booksalon.fi/hinnat" },
];

/** Monthly cost in euros for a team of n, from the list prices. */
export const MONTHLY: Record<ProviderId, (n: number) => number> = {
  varaaai: () => 0,
  // 22 € a user, nothing extra above five users.
  timma: (n) => 22 * Math.min(n, 5),
  // Independent 12,95 € / Team 8,95 € a bookable team member.
  fresha: (n) => (n === 1 ? 12.95 : 8.95 * n),
  // Basic, 12-month billing, one calendar a person.
  vello: (n) => 7.9 * n,
  // Basic 20 € a user, Pro 39 € for any number of users.
  booksalon: (n) => Math.min(20 * n, 39),
};
export const TEAM_SIZES = [1, 3, 5] as const;

type RowKey = "price" | "commission" | "limits" | "reminders" | "terminal" | "marketplace" | "website";

export interface CompareStrings {
  metaTitle: string;
  metaDescription: string;
  crumbBusiness: string;
  crumb: string;
  h1: string;
  lead: string;
  disclosure: string;
  checked: string;
  shortTitle: string;
  short: string[];
  costTitle: string;
  costLead: string;
  people: (n: number) => string;
  perMonth: string;
  costNote: string;
  tableTitle: string;
  priceList: string;
  rowLabels: Record<RowKey, string>;
  cells: Record<ProviderId, Record<RowKey, string>>;
  choose: Record<ProviderId, string>;
  lackTitle: string;
  lackLead: string;
  lack: string[];
  askTitle: string;
  ask: string[];
  faqTitle: string;
  faq: [string, string][];
  ctaTitle: string;
  ctaBody: string;
  cta: string;
  sourcesTitle: string;
  sourcesNote: string;
  footerLink: string;
}

const fi: CompareStrings = {
  metaTitle: "Ajanvarausjärjestelmän vertailu 2026 salongille | VaraaAi",
  metaDescription: "Timma, Fresha, Vello, Booksalon ja VaraaAi vertailussa: kuukausihinnat, provisiot, tekstiviestit ja ilmaisen version rajat. Hinnat tarkistettu 12.12.2026.",
  crumbBusiness: "Salongeille",
  crumb: "Vertailu",
  h1: "Ajanvarausjärjestelmän vertailu salongille",
  lead: "Mitä Timma, Fresha, Vello, Booksalon ja VaraaAi maksavat kampaamolle, kynsistudiolle tai kauneushoitolalle, ja mitä hinnalla saa.",
  disclosure: "Me teemme VaraaAita, joten emme ole puolueettomia. Siksi jokaisen palvelun kohdalla on linkki sen omaan hinnastoon, ja kerromme myös, mitä VaraaAista puuttuu.",
  checked: "Hinnat tarkistettu 12.12.2026",
  shortTitle: "Lyhyesti",
  short: [
    "**Edullisin:** VaraaAi maksaa 0 € kuussa, eikä varauksista peritä provisiota. Vellolla on myös ilmainen versio, jossa on 1 kalenteri, 5 palvelua ja 50 asiakasta.",
    "**Uusia asiakkaita markkinapaikalta:** Timma ja Fresha tuovat asiakkaita omilta markkinapaikoiltaan, mutta ottavat uudesta asiakkaasta maksun. Timmalla se on 20 % ensimmäisen varauksen hinnasta.",
    "**Kassa ja maksupääte samasta paikasta:** katso Timmaa, Booksalonia, Freshaa tai Vellon Premiumia. VaraaAilla ei ole omaa maksupäätettä.",
    "**Isompi tiimi:** Booksalonin PRO maksaa 39 € kuussa käyttäjien määrästä riippumatta, ja Timman hinta ei nouse viiden käyttäjän jälkeen.",
  ],
  costTitle: "Paljonko se maksaa kuussa?",
  costLead: "Laskettu listahinnoista tiimin koon mukaan, ilman maksuliikenteen kuluja ja lisäpalveluita.",
  people: (n) => (n === 1 ? "1 tekijä" : `${n} tekijää`),
  perMonth: "/ kk",
  costNote: "Timma: 22 € / käyttäjä. Fresha: 12,95 € yksin, 8,95 € / tekijä tiimille. Vello: Basic 12 kuukauden laskutuksella, yksi kalenteri tekijää kohti; kuukausi kerrallaan hinta on korkeampi. Booksalon: BASIC 20 € / käyttäjä tai PRO 39 €. Timman, Vellon ja Booksalonin hintoihin lisätään arvonlisävero.",
  tableTitle: "Palvelut ja kenelle ne sopivat",
  priceList: "Hinnasto",
  rowLabels: {
    price: "Kuukausihinta",
    commission: "Maksu uudesta asiakkaasta",
    limits: "Rajat",
    reminders: "Muistutukset",
    terminal: "Maksupääte",
    marketplace: "Markkinapaikka",
    website: "Kotisivut",
  },
  cells: {
    varaaai: {
      price: "0 €",
      commission: "Ei maksua",
      limits: "Ei rajaa varauksille, palveluille tai tekijöille",
      reminders: "Sähköpostilla, ilmaiseksi. Ei tekstiviestejä.",
      terminal: "Ei. Asiakas maksaa salongissa.",
      marketplace: "Kyllä, uusi ja vielä pieni",
      website: "Ilmaiset kotisivut. Oma verkkotunnus kuuluu Pro-versioon, 15 € / kk.",
    },
    timma: {
      price: "Alkaen 22 € / käyttäjä",
      commission: "20 % ensimmäisestä varauksesta, kun asiakas löytää salongin markkinapaikalta",
      limits: "Ei lisäkuluja yli 5 käyttäjästä",
      reminders: "Tekstiviesti 0,08 € / kpl",
      terminal: "Timma Pay 19 € / kk + 0,95 % + 0,04 €",
      marketplace: "Kyllä, suuri Suomessa",
      website: "Timma Genie +20 € / kk",
    },
    fresha: {
      price: "12,95 € yksin, 8,95 € / tekijä tiimille",
      commission: "Kertamaksu uudesta markkinapaikan asiakkaasta",
      limits: "Yhden hengen paketissa 1 kalenteri",
      reminders: "20 viestiä kuussa, sitten 0,12 € / tekstiviesti. Sähköposti ilmainen.",
      terminal: "Alkaen 7,95 € / kk + 1,29 % + 0,20 €",
      marketplace: "Kyllä, kansainvälinen",
      website: "Varauslinkki ja profiilisivu",
    },
    vello: {
      price: "0 € tai alkaen 7,90 € / kalenteri",
      commission: "Ei mainita hinnastossa",
      limits: "Ilmaisversio: 1 kalenteri, 5 palvelua, 50 asiakasta",
      reminders: "125 ilmaista tekstiviestiä, sitten 0,08 € / kpl",
      terminal: "Premium- ja Pro-paketeissa, 0,9 % + 0,25 €",
      marketplace: "Kyllä",
      website: "Oma varaus- ja yrityssivu",
    },
    booksalon: {
      price: "20 € / käyttäjä tai 39 € koko salongille",
      commission: "Ei mainita hinnastossa",
      limits: "PRO: rajattomasti käyttäjiä",
      reminders: "PRO: tekstiviesti 0,10 € / kpl",
      terminal: "Kyllä, PRO-paketista alkaen",
      marketplace: "Kyllä",
      website: "Omat kotisivut saatavilla",
    },
  },
  choose: {
    varaaai: "Sopii, jos haluat ottaa varauksia vastaan ilman kuukausimaksua ja provisiota, tai jos asiakkaasi ja tekijäsi puhuvat eri kieliä: palvelu toimii 35 kielellä.",
    timma: "Sopii, jos haluat uusia asiakkaita Suomessa tunnetulta markkinapaikalta ja hyväksyt 20 prosentin maksun ensimmäisestä käynnistä.",
    fresha: "Sopii, jos haluat kansainvälisen palvelun, jossa on maksupääte ja sovellus asiakkaille.",
    vello: "Sopii, jos teet terveydenhuollon töitä ja tarvitset potilastiedot tai Kanta-yhteyden, tai aloitat yksin muutamalla palvelulla.",
    booksalon: "Sopii, jos salongissa on monta tekijää tai yritystä ja haluat kassan, maksupäätteen ja lahjakortit samasta paikasta.",
  },
  lackTitle: "Mitä VaraaAista puuttuu",
  lackLead: "Jos jokin näistä on sinulle välttämätön, valitse toinen palvelu.",
  lack: [
    "Tekstiviestimuistutukset. Muistutukset lähtevät sähköpostilla.",
    "Oma maksupääte. Voit käyttää nykyistä päätettäsi, mutta summa näppäillään siihen erikseen.",
    "Suuri markkinapaikka. VaraaAi on uusi, joten suurin osa varauksista tulee alussa omasta linkistäsi, Instagramista ja Google-profiilista.",
  ],
  askTitle: "Kysy nämä ennen kuin valitset",
  ask: [
    "Maksanko provision asiakkaasta, joka löysi minut Googlesta tai Instagramista?",
    "Mitä tekstiviestit maksavat, jos varauksia on 200 kuussa?",
    "Nouseeko hinta, kun palkkaan toisen tekijän?",
    "Saanko asiakasrekisterin mukaani, jos vaihdan palvelua?",
    "Onko sopimus kuukausi kerrallaan vai vuodeksi?",
  ],
  faqTitle: "Usein kysyttyä",
  faq: [
    ["Mikä on paras ilmainen ajanvarausjärjestelmä salongille?", "VaraaAin ajanvaraus on ilmainen ilman rajaa varauksille, palveluille tai tekijöille. Vellon ilmaisversio sopii yhdelle tekijälle, jolla on enintään 5 palvelua ja 50 asiakasta. Jos tarvitset tekstiviestit ja maksupäätteen, maksullinen palvelu sopii paremmin."],
    ["Paljonko Timma maksaa?", "Timma Pro maksaa Timman hinnaston mukaan alkaen 22 € kuussa käyttäjää kohti + alv, eikä yli viidestä käyttäjästä tule lisäkuluja. Markkinapaikalta tulleesta uudesta asiakkaasta peritään 20 % ensimmäisen varauksen hinnasta. Hinta on tarkistettu 12.12.2026."],
    ["Mikä on hyvä vaihtoehto Timmalle ilman provisiota?", "VaraaAi ei peri provisiota eikä kuukausimaksua. Timman markkinapaikka on kuitenkin paljon suurempi, joten salonki voi pitää molemmat: Timman uusia asiakkaita varten ja oman varauslinkin vakioasiakkaille."],
    ["Miten VaraaAi voi olla ilmainen?", "Ajanvaraus, kalenteri, muistutukset ja kanta-asiakaskortit ovat ilmaisia. Tuloja tuo vapaaehtoinen kotisivujen Pro-versio (15 € kuussa), johon kuuluvat oma verkkotunnus, sähköpostimarkkinointi ja AI-chat."],
    ["Kuinka kauan vaihtaminen kestää?", "VaraaAihin rekisteröityminen vie noin viisi minuuttia, ja palvelut ja tekijät lisätään sen jälkeen. Voit käyttää vanhaa ja uutta järjestelmää rinnakkain, kunnes vanhat varaukset on hoidettu."],
  ],
  ctaTitle: "Kokeile ilmaista ajanvarausta",
  ctaBody: "Ei luottokorttia, ei provisiota. Autamme salongin käyttöönotossa.",
  cta: "Rekisteröi salonki ilmaiseksi",
  sourcesTitle: "Lähteet",
  sourcesNote: "Hinnat ovat palveluiden omista hinnastoista ja voivat muuttua. Huomasitko vanhentuneen tiedon? Kerro meille tukikeskuksessa, niin korjaamme sen. Tuotenimet kuuluvat omistajilleen.",
  footerLink: "Ajanvarausjärjestelmien vertailu",
};

const en: CompareStrings = {
  metaTitle: "Salon Booking Software in Finland Compared 2026 | VaraaAi",
  metaDescription: "Timma, Fresha, Vello, Booksalon and VaraaAi side by side: monthly prices, commissions, text messages and free plan limits. Prices checked 12 December 2026.",
  crumbBusiness: "For salons",
  crumb: "Comparison",
  h1: "Salon booking software in Finland, compared",
  lead: "What Timma, Fresha, Vello, Booksalon and VaraaAi cost a hair salon, nail studio or beauty salon, and what you get for the price.",
  disclosure: "We make VaraaAi, so we are not neutral. That is why every service has a link to its own price list, and why we also say what VaraaAi lacks.",
  checked: "Prices checked 12 December 2026",
  shortTitle: "In short",
  short: [
    "**Lowest price:** VaraaAi costs €0 a month and takes no commission on bookings. Vello also has a free plan, with 1 calendar, 5 services and 50 customers.",
    "**New customers from a marketplace:** Timma and Fresha bring customers from their own marketplaces, but charge a fee for a new one. At Timma it is 20% of the first booking.",
    "**Till and card terminal in one place:** look at Timma, Booksalon, Fresha or Vello Premium. VaraaAi has no card terminal of its own.",
    "**Larger teams:** Booksalon PRO costs €39 a month for any number of users, and Timma's price stops rising after five users.",
  ],
  costTitle: "What does it cost a month?",
  costLead: "Worked out from list prices by team size, without payment fees or add-ons.",
  people: (n) => (n === 1 ? "1 person" : `${n} people`),
  perMonth: "/ month",
  costNote: "Timma: €22 per user. Fresha: €12.95 alone, €8.95 per team member. Vello: Basic with 12-month billing, one calendar per person; paying month by month costs more. Booksalon: BASIC €20 per user or PRO €39. VAT is added to the prices of Timma, Vello and Booksalon.",
  tableTitle: "The services, and whom they suit",
  priceList: "Price list",
  rowLabels: {
    price: "Monthly price",
    commission: "Fee for a new customer",
    limits: "Limits",
    reminders: "Reminders",
    terminal: "Card terminal",
    marketplace: "Marketplace",
    website: "Website",
  },
  cells: {
    varaaai: {
      price: "€0",
      commission: "No fee",
      limits: "No limit on bookings, services or staff",
      reminders: "By email, free. No text messages.",
      terminal: "No. Customers pay at the salon.",
      marketplace: "Yes, new and still small",
      website: "Free website. An own domain is part of Pro, €20 a month.",
    },
    timma: {
      price: "From €22 per user",
      commission: "20% of the first booking when the customer finds the salon on the marketplace",
      limits: "No extra cost above 5 users",
      reminders: "Text message €0.08 each",
      terminal: "Timma Pay €19 a month + 0.95% + €0.04",
      marketplace: "Yes, large in Finland",
      website: "Timma Genie +€20 a month",
    },
    fresha: {
      price: "€12.95 alone, €8.95 per team member",
      commission: "One-time fee for a new marketplace customer",
      limits: "1 calendar in the one-person plan",
      reminders: "20 messages a month, then €0.12 per text. Email free.",
      terminal: "From €7.95 a month + 1.29% + €0.20",
      marketplace: "Yes, international",
      website: "Booking link and profile page",
    },
    vello: {
      price: "€0 or from €7.90 per calendar",
      commission: "Not mentioned in the price list",
      limits: "Free plan: 1 calendar, 5 services, 50 customers",
      reminders: "125 free text messages, then €0.08 each",
      terminal: "In Premium and Pro, 0.9% + €0.25",
      marketplace: "Yes",
      website: "Own booking and company page",
    },
    booksalon: {
      price: "€20 per user or €39 for the whole salon",
      commission: "Not mentioned in the price list",
      limits: "PRO: unlimited users",
      reminders: "PRO: text message €0.10 each",
      terminal: "Yes, from the PRO plan",
      marketplace: "Yes",
      website: "Own website available",
    },
  },
  choose: {
    varaaai: "Suits you if you want to take bookings with no monthly fee and no commission, or if your customers and staff speak different languages: it works in 35.",
    timma: "Suits you if you want new customers from a marketplace well known in Finland and accept a 20% fee on the first visit.",
    fresha: "Suits you if you want an international service with a card terminal and an app for customers.",
    vello: "Suits you if you work in health care and need patient records or the Kanta connection, or are starting alone with a few services.",
    booksalon: "Suits you if your salon has many staff members or businesses and you want the till, card terminal and gift cards in one place.",
  },
  lackTitle: "What VaraaAi lacks",
  lackLead: "If you can't do without one of these, choose another service.",
  lack: [
    "Text message reminders. Reminders go out by email.",
    "A card terminal of its own. You can use your current one, but you type in the amount yourself.",
    "A large marketplace. VaraaAi is new, so at first most bookings come from your own link, Instagram and Google profile.",
  ],
  askTitle: "Ask these before you choose",
  ask: [
    "Do I pay commission for a customer who found me on Google or Instagram?",
    "What do text messages cost with 200 bookings a month?",
    "Does the price go up when I hire a second person?",
    "Can I take my customer list with me if I switch?",
    "Is the contract monthly or for a year?",
  ],
  faqTitle: "Frequently asked questions",
  faq: [
    ["What is the best free booking system for a salon?", "Booking with VaraaAi is free, with no limit on bookings, services or staff. Vello's free plan suits one person with up to 5 services and 50 customers. If you need text messages and a card terminal, a paid service is the better choice."],
    ["How much does Timma cost?", "Timma Pro costs from €22 a month per user plus VAT according to Timma's price list, with no extra cost above five users. For a new customer from the marketplace Timma charges 20% of the first booking. Checked on 12 December 2026."],
    ["What is a good alternative to Timma without commission?", "VaraaAi takes no commission and has no monthly fee. Timma's marketplace is much larger, though, so a salon can keep both: Timma for new customers and its own booking link for regulars."],
    ["How can VaraaAi be free?", "Booking, the calendar, reminders and loyalty cards are free. Income comes from the optional Pro version of the website (€20 a month), which includes an own domain, email marketing and an AI chat."],
    ["How long does switching take?", "Signing up to VaraaAi takes about five minutes, and you then add your services and staff. You can run the old and new systems side by side until the old bookings are done."],
  ],
  ctaTitle: "Try free online booking",
  ctaBody: "No credit card, no commission. We help you set your salon up.",
  cta: "Register your salon free",
  sourcesTitle: "Sources",
  sourcesNote: "Prices come from the providers' own price lists and may change. Found something out of date? Tell us in the Help Centre and we will correct it. Product names belong to their owners.",
  footerLink: "Booking software compared",
};

const vi: CompareStrings = {
  metaTitle: "So sánh phần mềm đặt lịch salon ở Phần Lan 2026 | VaraaAi",
  metaDescription: "So sánh Timma, Fresha, Vello, Booksalon và VaraaAi: giá mỗi tháng, phí hoa hồng, tin nhắn SMS và giới hạn của bản miễn phí. Giá kiểm tra ngày 12/12/2026.",
  crumbBusiness: "Dành cho salon",
  crumb: "So sánh",
  h1: "So sánh phần mềm đặt lịch cho salon ở Phần Lan",
  lead: "Timma, Fresha, Vello, Booksalon và VaraaAi tốn bao nhiêu tiền với một tiệm nail, tiệm tóc hay tiệm làm đẹp, và bạn nhận được gì.",
  disclosure: "Chúng tôi làm ra VaraaAi nên không phải bên trung lập. Vì vậy mỗi dịch vụ đều có link đến bảng giá của chính hãng đó, và chúng tôi nói rõ cả những gì VaraaAi còn thiếu.",
  checked: "Giá kiểm tra ngày 12/12/2026",
  shortTitle: "Tóm tắt",
  short: [
    "**Rẻ nhất:** VaraaAi 0 € mỗi tháng và không thu hoa hồng. Vello cũng có bản miễn phí, giới hạn 1 lịch, 5 dịch vụ và 50 khách.",
    "**Cần khách mới từ sàn:** Timma và Fresha có sàn riêng đem khách về, nhưng thu phí khách mới. Timma thu 20% giá lần hẹn đầu tiên.",
    "**Cần máy quẹt thẻ và thu ngân chung một chỗ:** xem Timma, Booksalon, Fresha hoặc Vello Premium. VaraaAi không có máy quẹt thẻ riêng.",
    "**Tiệm đông thợ:** Booksalon PRO 39 € mỗi tháng, không giới hạn người dùng. Timma không tính thêm tiền từ người thứ sáu.",
  ],
  costTitle: "Mỗi tháng tốn bao nhiêu?",
  costLead: "Tính từ bảng giá công khai theo số người trong tiệm, chưa gồm phí thanh toán và dịch vụ mua thêm.",
  people: (n) => `${n} người`,
  perMonth: "/ tháng",
  costNote: "Timma: 22 € mỗi người dùng. Fresha: 12,95 € nếu làm một mình, 8,95 € mỗi thợ nếu có nhóm. Vello: gói Basic trả theo 12 tháng, mỗi người một lịch; trả từng tháng thì đắt hơn. Booksalon: BASIC 20 € mỗi người dùng hoặc PRO 39 €. Giá của Timma, Vello và Booksalon chưa gồm thuế VAT.",
  tableTitle: "Từng dịch vụ và ai nên chọn",
  priceList: "Bảng giá",
  rowLabels: {
    price: "Giá mỗi tháng",
    commission: "Phí khách mới",
    limits: "Giới hạn",
    reminders: "Nhắc lịch",
    terminal: "Máy quẹt thẻ",
    marketplace: "Sàn tìm khách",
    website: "Website",
  },
  cells: {
    varaaai: {
      price: "0 €",
      commission: "Không thu",
      limits: "Không giới hạn lịch hẹn, dịch vụ hay số thợ",
      reminders: "Qua email, miễn phí. Không có SMS.",
      terminal: "Không. Khách trả tiền tại tiệm.",
      marketplace: "Có, còn mới và nhỏ",
      website: "Website miễn phí. Tên miền riêng thuộc gói Pro, 15 € mỗi tháng.",
    },
    timma: {
      price: "Từ 22 € mỗi người dùng",
      commission: "20% lần hẹn đầu nếu khách tìm thấy tiệm trên sàn",
      limits: "Không tính thêm tiền từ người thứ sáu",
      reminders: "SMS 0,08 € mỗi tin",
      terminal: "Timma Pay 19 € mỗi tháng + 0,95% + 0,04 €",
      marketplace: "Có, lớn ở Phần Lan",
      website: "Timma Genie +20 € mỗi tháng",
    },
    fresha: {
      price: "12,95 € một mình, 8,95 € mỗi thợ nếu có nhóm",
      commission: "Thu một lần cho khách mới từ sàn",
      limits: "Gói một người: 1 lịch",
      reminders: "20 tin mỗi tháng, sau đó 0,12 € mỗi SMS. Email miễn phí.",
      terminal: "Từ 7,95 € mỗi tháng + 1,29% + 0,20 €",
      marketplace: "Có, quốc tế",
      website: "Link đặt lịch và trang hồ sơ",
    },
    vello: {
      price: "0 € hoặc từ 7,90 € mỗi lịch",
      commission: "Bảng giá không nhắc đến",
      limits: "Bản miễn phí: 1 lịch, 5 dịch vụ, 50 khách",
      reminders: "125 SMS miễn phí, sau đó 0,08 € mỗi tin",
      terminal: "Có ở gói Premium và Pro, 0,9% + 0,25 €",
      marketplace: "Có",
      website: "Trang đặt lịch và giới thiệu riêng",
    },
    booksalon: {
      price: "20 € mỗi người dùng hoặc 39 € cả tiệm",
      commission: "Bảng giá không nhắc đến",
      limits: "PRO: không giới hạn người dùng",
      reminders: "PRO: SMS 0,10 € mỗi tin",
      terminal: "Có, từ gói PRO",
      marketplace: "Có",
      website: "Có thể làm website riêng",
    },
  },
  choose: {
    varaaai: "Hợp nếu bạn muốn nhận lịch online mà không mất phí tháng và hoa hồng, hoặc khách và thợ nói nhiều thứ tiếng: VaraaAi có 35 ngôn ngữ.",
    timma: "Hợp nếu bạn muốn có khách mới từ sàn nổi tiếng ở Phần Lan và chấp nhận mất 20% lần hẹn đầu.",
    fresha: "Hợp nếu bạn muốn một dịch vụ quốc tế có máy quẹt thẻ và ứng dụng cho khách.",
    vello: "Hợp nếu bạn làm về y tế, cần hồ sơ bệnh nhân hoặc kết nối Kanta, hoặc mới làm một mình với vài dịch vụ.",
    booksalon: "Hợp nếu tiệm có nhiều thợ hoặc nhiều công ty cùng làm, cần thu ngân, máy quẹt thẻ và thẻ quà tặng chung một chỗ.",
  },
  lackTitle: "VaraaAi còn thiếu gì",
  lackLead: "Nếu bạn bắt buộc phải có một trong những thứ này, hãy chọn dịch vụ khác.",
  lack: [
    "Nhắc lịch bằng SMS. VaraaAi nhắc qua email.",
    "Máy quẹt thẻ riêng. Bạn vẫn dùng máy đang có, nhưng phải tự bấm số tiền.",
    "Sàn lớn. VaraaAi còn mới, nên lúc đầu phần lớn lịch hẹn đến từ link của bạn, Instagram và Google Maps.",
  ],
  askTitle: "Nên hỏi trước khi chọn",
  ask: [
    "Khách tìm thấy tôi trên Google hay Instagram thì tôi có mất hoa hồng không?",
    "Mỗi tháng có 200 lịch hẹn thì tiền SMS là bao nhiêu?",
    "Thuê thêm một thợ thì giá có tăng không?",
    "Đổi sang dịch vụ khác, tôi có lấy được danh sách khách không?",
    "Hợp đồng theo tháng hay theo năm?",
  ],
  faqTitle: "Câu hỏi thường gặp",
  faq: [
    ["Phần mềm đặt lịch miễn phí nào tốt nhất cho salon?", "Đặt lịch bằng VaraaAi miễn phí, không giới hạn lịch hẹn, dịch vụ hay số thợ. Bản miễn phí của Vello hợp với người làm một mình, tối đa 5 dịch vụ và 50 khách. Nếu cần SMS và máy quẹt thẻ, bạn nên chọn dịch vụ trả phí."],
    ["Timma giá bao nhiêu?", "Theo bảng giá của Timma, Timma Pro từ 22 € mỗi tháng cho một người dùng, chưa gồm VAT, và không tính thêm tiền từ người thứ sáu. Khách mới đến từ sàn thì Timma thu 20% giá lần hẹn đầu. Giá kiểm tra ngày 12/12/2026."],
    ["Có dịch vụ nào thay Timma mà không thu hoa hồng?", "VaraaAi không thu hoa hồng và không có phí tháng. Nhưng sàn của Timma lớn hơn nhiều, nên tiệm có thể dùng cả hai: Timma để có khách mới, link đặt lịch riêng cho khách quen."],
    ["Vì sao VaraaAi miễn phí được?", "Đặt lịch, quản lý lịch, nhắc hẹn và thẻ khách quen đều miễn phí. VaraaAi có doanh thu từ gói Pro tùy chọn cho website (15 € mỗi tháng), gồm tên miền riêng, email marketing và chat AI."],
    ["Chuyển sang VaraaAi mất bao lâu?", "Đăng ký mất khoảng 5 phút, sau đó bạn thêm dịch vụ và thợ. Bạn có thể dùng song song hai hệ thống cho đến khi làm xong các lịch hẹn cũ."],
  ],
  ctaTitle: "Thử nhận lịch online miễn phí",
  ctaBody: "Không cần thẻ tín dụng, không hoa hồng. Chúng tôi giúp bạn cài đặt tiệm.",
  cta: "Đăng ký salon miễn phí",
  sourcesTitle: "Nguồn",
  sourcesNote: "Giá lấy từ bảng giá của chính các hãng và có thể thay đổi. Bạn thấy thông tin đã cũ? Hãy báo ở Trung tâm trợ giúp, chúng tôi sẽ sửa. Tên sản phẩm thuộc về chủ sở hữu của chúng.",
  footerLink: "So sánh phần mềm đặt lịch",
};

export function compareStrings(locale: string): CompareStrings {
  return locale === "vi" ? vi : locale === "fi" ? fi : en;
}
