// Copy for /search landing pages (category and/or city). Each category gets
// its own service vocabulary so "nails in Helsinki" and "lashes in Helsinki"
// read as genuinely different pages to search engines, not one template.

type Lang = "vi" | "en" | "fi" | "de" | "pl" | "cs";

const HIGHLIGHTS: Record<string, Record<Lang, string>> = {
  nails: {
    vi: "sơn gel, nối móng, vẽ móng nghệ thuật, chăm sóc móng tay và móng chân",
    en: "gel polish, nail extensions, nail art, manicures and pedicures",
    fi: "geelilakkaukset, rakennekynnet, kynsitaide, manikyyrit ja pedikyyrit",
    de: "Gellack, Nagelverlängerung, Nail Art, Maniküre und Pediküre",
    pl: "manicure hybrydowy, przedłużanie paznokci, zdobienia, manicure i pedicure", cs: "gel lak, gelové nehty, zdobení nehtů, manikúra a pedikúra",
  },
  "eyebrows-lashes": {
    vi: "nối mi classic, volume, hybrid, uốn mi, nhuộm và tạo dáng chân mày",
    en: "classic, volume and hybrid lash extensions, lash lifts, brow tinting and shaping",
    fi: "klassiset, volyymi- ja hybridiripsienpidennykset, ripsien kestotaivutus sekä kulmien värjäys ja muotoilu",
    de: "Wimpernverlängerung (klassisch, Volumen und Hybrid), Wimpernlifting, Augenbrauen färben und formen",
    pl: "przedłużanie rzęs (1:1, objętościowe i hybrydowe), lifting rzęs, henna i regulacja brwi", cs: "prodloužení řas (řasa na řasu, objemové i hybridní), lash lifting, barvení a úprava obočí",
  },
  "hair-salon": {
    vi: "cắt tóc, nhuộm, uốn, duỗi, phục hồi tóc và tạo kiểu",
    en: "haircuts, colouring, perms, hair treatments and styling",
    fi: "hiustenleikkaukset, värjäykset, permanentit, hiushoidot ja kampaukset",
    de: "Haarschnitte, Farbe, Dauerwelle, Haarpflege und Styling",
    pl: "strzyżenie, koloryzacja, trwała, pielęgnacja i stylizacja włosów", cs: "střih, barvení, trvalá, péče o vlasy a styling",
  },
  barber: {
    vi: "cắt tóc nam, fade, cạo râu và tỉa râu",
    en: "men's haircuts, fades, shaves and beard trims",
    fi: "miesten hiustenleikkaukset, häivytykset, parranajot ja partojen muotoilut",
    de: "Herrenhaarschnitte, Fades, Rasuren und Bartpflege",
    pl: "strzyżenie męskie, fade, golenie i pielęgnacja brody", cs: "pánský střih, fade, holení a úprava vousů",
  },
  "spa-massage": {
    vi: "massage toàn thân, massage chân, xông hơi và các liệu trình thư giãn",
    en: "full-body massage, foot massage, sauna and relaxing treatments",
    fi: "kokovartalohieronnat, jalkahieronnat, sauna ja rentouttavat hoidot",
    de: "Ganzkörpermassagen, Fußmassagen, Sauna und Entspannung",
    pl: "masaż całego ciała, masaż stóp, sauna i zabiegi relaksacyjne", cs: "masáž celého těla, masáž nohou, sauna a relaxace",
  },
  skincare: {
    vi: "chăm sóc da mặt, trị mụn, peel da và cấp ẩm chuyên sâu",
    en: "facials, acne treatments, peels and deep hydration",
    fi: "kasvohoidot, aknehoidot, kuorinnat ja kosteuttavat hoidot",
    de: "Gesichtsbehandlungen, Aknebehandlungen, Peelings und intensive Feuchtigkeitspflege",
    pl: "zabiegi na twarz, kuracje przeciwtrądzikowe, peelingi i głębokie nawilżanie", cs: "ošetření pleti, péče o aknózní pleť, peelingy a hloubková hydratace",
  },
  makeup: {
    vi: "trang điểm cô dâu, dự tiệc và sự kiện",
    en: "bridal, party and event makeup",
    fi: "hää-, juhla- ja tapahtumameikit",
    de: "Braut-Make-up und Make-up für Feiern und Events",
    pl: "makijaż ślubny, wieczorowy i okolicznościowy", cs: "svatební, večerní a slavnostní líčení",
  },
  wellness: {
    vi: "các liệu trình chăm sóc sức khoẻ và thư giãn",
    en: "wellness and relaxation treatments",
    fi: "hyvinvointi- ja rentoutushoidot",
    de: "Wellness- und Entspannungsbehandlungen",
    pl: "zabiegi wellness i relaksacyjne", cs: "wellness a relaxační procedury",
  },
};

const GENERIC: Record<Lang, string> = {
  vi: "làm nail, nối mi, cắt tóc, spa, massage và chăm sóc da",
  en: "nails, lashes, hair, spa, massage and skincare",
  fi: "kynnet, ripset, hiukset, spa, hieronta ja ihonhoito",
  de: "Nägel, Wimpern, Haare, Spa, Massage und Hautpflege",
  pl: "paznokcie, rzęsy, włosy, spa, masaż i pielęgnacja skóry", cs: "nehty, řasy, vlasy, spa, masáže a péče o pleť",
};

export interface SearchSeo {
  title: string;
  description: string;
  h1: string;
  intro: string;
  faq: { q: string; a: string }[];
  /** Free-text searches are thin, endless pages — keep them out of the index;
   * category/city landing pages are the ones meant to rank. */
  indexable: boolean;
}

export function searchSeo(params: {
  locale: string;
  categoryName: string | null;
  categorySlug: string | null;
  city: string | null;
  q: string | null;
  resultCount: number;
  fromPrice: string | null;
}): SearchSeo {
  const lang: Lang = params.locale === "vi" || params.locale === "fi" || params.locale === "de" || params.locale === "pl" || params.locale === "cs" ? params.locale : "en";
  const cat = params.categoryName;
  const city = params.city;
  const hl = (params.categorySlug && HIGHLIGHTS[params.categorySlug]?.[lang]) || GENERIC[lang];
  const indexable = !params.q;

  if (lang === "vi") {
    const where = city ? ` tại ${city}` : "";
    const subject = cat ? cat.toLowerCase() : "salon làm đẹp";
    const h1 = params.q ? `Kết quả cho “${params.q}”${where}` : cat ? `${cat}${where}` : city ? `Salon & spa tại ${city}` : "Tìm salon & spa gần bạn";
    return {
      indexable,
      h1,
      title: params.q
        ? `Kết quả cho “${params.q}”${where} | VaraaAi`
        : `${cat ?? "Salon, spa & làm đẹp"}${where} – So sánh giá & đặt lịch online | VaraaAi`,
      description: `Tìm ${subject} tốt nhất${where}: ${hl}. Xem bảng giá, đánh giá thật từ khách và đặt lịch 24/7 trên VaraaAi.`,
      intro: `Khám phá ${params.resultCount > 0 ? params.resultCount + " " : ""}${cat ? "salon " + subject : "salon và spa"}${where} trên VaraaAi — ${hl}. So sánh bảng giá, đọc đánh giá từ những khách đã thực sự đặt lịch, chọn nhân viên và giờ trống phù hợp rồi đặt lịch chỉ trong vài chạm, kể cả ngoài giờ mở cửa.`,
      faq: [
        {
          q: `Làm sao đặt lịch ${subject}${where} trên VaraaAi?`,
          a: "Chọn salon trong danh sách, chọn dịch vụ, nhân viên và giờ trống, điền thông tin rồi xác nhận. Bạn nhận email xác nhận ngay và có thể tự huỷ lịch trong tài khoản theo chính sách huỷ của salon.",
        },
        {
          q: `Giá ${subject}${where} khoảng bao nhiêu?`,
          a: params.fromPrice
            ? `Trên VaraaAi, giá dịch vụ bắt đầu từ khoảng ${params.fromPrice}, tuỳ salon và loại dịch vụ. Mỗi salon hiển thị bảng giá đầy đủ trước khi bạn đặt lịch.`
            : "Giá tuỳ salon và loại dịch vụ. Mỗi salon hiển thị bảng giá đầy đủ trước khi bạn đặt lịch.",
        },
        {
          q: "Có phải trả tiền trước khi đặt lịch không?",
          a: "Phần lớn salon cho phép thanh toán trực tiếp tại salon. Các hình thức thanh toán của từng salon được hiển thị rõ ở bước đặt lịch.",
        },
      ],
    };
  }

  if (lang === "fi") {
    const where = city ? ` – ${city}` : "";
    const subject = cat ? cat.toLowerCase() : "kauneushoitolat";
    const h1 = params.q ? `Hakutulokset: “${params.q}”${where}` : cat ? `${cat}${where}` : city ? `Salongit ja spat – ${city}` : "Löydä salonki tai spa läheltäsi";
    return {
      indexable,
      h1,
      title: params.q
        ? `Hakutulokset: “${params.q}”${where} | VaraaAi`
        : `${cat ?? "Kauneushoitolat ja spat"}${where} – vertaa hintoja ja varaa netistä | VaraaAi`,
      description: `Löydä parhaat palvelut${city ? " kaupungissa " + city : ""}: ${hl}. Katso hinnat ja oikeiden asiakkaiden arvostelut ja varaa aika 24/7 VaraaAissa.`,
      intro: `Selaa ${cat ? subject : "salonkeja ja spoja"}${city ? " kaupungissa " + city : ""} VaraaAissa — ${hl}. Vertaa hintoja, lue arvosteluja asiakkailta, jotka ovat oikeasti käyneet, valitse tekijä ja vapaa aika ja varaa muutamalla napautuksella myös aukioloaikojen ulkopuolella.`,
      faq: [
        {
          q: "Miten varaan ajan VaraaAissa?",
          a: "Valitse salonki listalta, valitse palvelu, tekijä ja vapaa aika, täytä tietosi ja vahvista. Saat vahvistuksen sähköpostiisi heti ja voit perua ajan itse tililtäsi salongin peruutusehtojen mukaisesti.",
        },
        {
          q: "Paljonko palvelut maksavat?",
          a: params.fromPrice
            ? `VaraaAissa hinnat alkavat noin ${params.fromPrice}, salongista ja palvelusta riippuen. Jokainen salonki näyttää koko hinnaston ennen varausta.`
            : "Hinnat riippuvat salongista ja palvelusta. Jokainen salonki näyttää koko hinnaston ennen varausta.",
        },
        {
          q: "Pitääkö maksaa etukäteen?",
          a: "Useimmissa salongeissa voit maksaa paikan päällä. Salongin maksutavat näkyvät selkeästi varausvaiheessa.",
        },
      ],
    };
  }

  if (lang === "de") {
    const where = city ? ` in ${city}` : "";
    const h1 = params.q ? `Ergebnisse für „${params.q}“${where}` : cat ? `${cat}${where}` : city ? `Salons und Spas in ${city}` : "Finden Sie einen Salon oder ein Spa in Ihrer Nähe";
    return {
      indexable,
      h1,
      title: params.q
        ? `Ergebnisse für „${params.q}“${where} | VaraaAi`
        : `${cat ?? "Salons, Spas und Beauty"}${where} – Preise vergleichen & online buchen | VaraaAi`,
      description: `Salons und Spas${where} finden: ${hl}. Sehen Sie Preise und Bewertungen echter Kunden und buchen Sie rund um die Uhr auf VaraaAi.`,
      intro: `Entdecken Sie Salons und Spas${where} auf VaraaAi: ${hl}. Vergleichen Sie Preislisten, lesen Sie Bewertungen von Kunden, die wirklich gebucht haben, und wählen Sie Mitarbeiter und freie Zeit. Gebucht ist mit wenigen Klicks, auch außerhalb der Öffnungszeiten.`,
      faq: [
        {
          q: `Wie buche ich einen Termin${where} auf VaraaAi?`,
          a: "Wählen Sie einen Salon aus der Liste, dann Leistung, Mitarbeiter und eine freie Zeit. Geben Sie Ihre Daten ein und bestätigen Sie. Die Bestätigung kommt sofort per E-Mail. Absagen können Sie selbst in Ihrem Konto, nach den Stornobedingungen des Salons.",
        },
        {
          q: `Was kostet ein Termin${where}?`,
          a: params.fromPrice
            ? `Auf VaraaAi beginnen die Preise bei etwa ${params.fromPrice}, je nach Salon und Behandlung. Jeder Salon zeigt seine vollständige Preisliste vor der Buchung.`
            : "Die Preise hängen vom Salon und von der Behandlung ab. Jeder Salon zeigt seine vollständige Preisliste vor der Buchung.",
        },
        {
          q: "Muss ich im Voraus bezahlen?",
          a: "In den meisten Salons können Sie vor Ort bezahlen. Die Zahlungsarten des Salons sehen Sie bei der Buchung.",
        },
      ],
    };
  }

  if (lang === "pl") {
    // The city stays in its basic form ("Paznokcie: Warszawa"), since every Polish name has its own ending.
    const where = city ? `: ${city}` : "";
    const h1 = params.q ? `Wyniki dla „${params.q}”${where}` : cat ? `${cat}${where}` : city ? `Salony i spa: ${city}` : "Znajdź salon lub spa w pobliżu";
    return {
      indexable,
      h1,
      title: params.q ? `Wyniki dla „${params.q}”${where} | VaraaAi` : `${cat ?? "Salony, spa i uroda"}${where} – porównaj ceny i rezerwuj online | VaraaAi`,
      description: `Salony i spa${where}. Znajdziesz tu: ${hl}. Sprawdź ceny i opinie prawdziwych klientów i rezerwuj o każdej porze na VaraaAi.`,
      intro: `Salony i spa na VaraaAi${where}. Znajdziesz tu: ${hl}. Porównaj cenniki, przeczytaj opinie klientów, którzy naprawdę byli na wizycie, i wybierz pracownika oraz wolny termin. Rezerwacja zajmuje kilka kliknięć, także poza godzinami otwarcia.`,
      faq: [
        {
          q: "Jak umówić wizytę na VaraaAi?",
          a: "Wybierz salon z listy, a potem usługę, pracownika i wolny termin. Wpisz swoje dane i potwierdź. Potwierdzenie przyjdzie od razu e-mailem. Wizytę możesz odwołać na swoim koncie, zgodnie z zasadami salonu.",
        },
        {
          q: "Ile kosztuje wizyta?",
          a: params.fromPrice
            ? `Na VaraaAi ceny zaczynają się od około ${params.fromPrice}, zależnie od salonu i zabiegu. Każdy salon pokazuje pełny cennik przed rezerwacją.`
            : "Ceny zależą od salonu i zabiegu. Każdy salon pokazuje pełny cennik przed rezerwacją.",
        },
        {
          q: "Czy trzeba płacić z góry?",
          a: "W większości salonów zapłacisz na miejscu. Metody płatności danego salonu zobaczysz podczas rezerwacji.",
        },
      ],
    };
  }

  if (lang === "cs") {
    // The city stays in its basic form ("Nehty: Praha"), since every Czech name has its own ending.
    const where = city ? `: ${city}` : "";
    const h1 = params.q ? `Výsledky pro „${params.q}“${where}` : cat ? `${cat}${where}` : city ? `Salony a spa: ${city}` : "Najděte salon nebo spa ve svém okolí";
    return {
      indexable,
      h1,
      title: params.q ? `Výsledky pro „${params.q}“${where} | VaraaAi` : `${cat ?? "Salony, spa a krása"}${where} – srovnejte ceny a rezervujte online | VaraaAi`,
      description: `Salony a spa${where}. Najdete tu: ${hl}. Podívejte se na ceny a recenze skutečných zákazníků a rezervujte kdykoli na VaraaAi.`,
      intro: `Salony a spa na VaraaAi${where}. Najdete tu: ${hl}. Srovnejte ceníky, přečtěte si recenze zákazníků, kteří v salonu opravdu byli, a vyberte si pracovníka i volný termín. Rezervace zabere pár klepnutí, i mimo otevírací dobu.`,
      faq: [
        {
          q: "Jak se na VaraaAi objednat?",
          a: "Vyberte salon ze seznamu a potom službu, pracovníka a volný termín. Vyplňte své údaje a potvrďte. Potvrzení přijde hned e-mailem. Rezervaci můžete zrušit ve svém účtu podle podmínek salonu.",
        },
        {
          q: "Kolik návštěva stojí?",
          a: params.fromPrice
            ? `Ceny na VaraaAi začínají přibližně na ${params.fromPrice} podle salonu a služby. Každý salon ukazuje celý ceník ještě před rezervací.`
            : "Ceny závisejí na salonu a službě. Každý salon ukazuje celý ceník ještě před rezervací.",
        },
        {
          q: "Musím platit předem?",
          a: "Ve většině salonů zaplatíte na místě. Způsoby platby daného salonu uvidíte při rezervaci.",
        },
      ],
    };
  }

  const where = city ? ` in ${city}` : "";
  const subject = cat ? cat.toLowerCase() : "beauty salons";
  const h1 = params.q ? `Results for “${params.q}”${where}` : cat ? `${cat}${where}` : city ? `Salons & spas in ${city}` : "Find a salon or spa near you";
  return {
    indexable,
    h1,
    title: params.q
      ? `Results for “${params.q}”${where} | VaraaAi`
      : `${cat ?? "Salons, spas & beauty"}${where} – compare prices & book online | VaraaAi`,
    description: `Find the best ${subject}${where}: ${hl}. See prices and reviews from real clients, and book 24/7 on VaraaAi.`,
    intro: `Browse ${params.resultCount > 0 ? params.resultCount + " " : ""}${cat ? subject : "salons and spas"}${where} on VaraaAi — ${hl}. Compare price lists, read reviews from people who actually booked, pick your stylist and a free time, and book in a few taps, even after opening hours.`,
    faq: [
      {
        q: `How do I book ${subject}${where} on VaraaAi?`,
        a: "Pick a salon from the list, choose the service, staff member and a free time, fill in your details and confirm. You get a confirmation email right away and can cancel yourself from your account within the salon's cancellation policy.",
      },
      {
        q: `How much does it cost${where}?`,
        a: params.fromPrice
          ? `On VaraaAi, services start from around ${params.fromPrice}, depending on the salon and treatment. Every salon shows its full price list before you book.`
          : "Prices depend on the salon and treatment. Every salon shows its full price list before you book.",
      },
      {
        q: "Do I have to pay in advance?",
        a: "Most salons let you pay at the salon. Each salon's payment options are shown clearly during booking.",
      },
    ],
  };
}
