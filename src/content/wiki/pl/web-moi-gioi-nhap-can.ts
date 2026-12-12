import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-nhap-can/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "baza-ofert-nieruchomosci-w-telefonie",
  lesson: "web-moi-gioi-nhap-can",
  category: "website",
  title: "Baza ofert nieruchomości w telefonie: dodawanie ofert i zarządzanie zasobem biura, zdjęcia, dokumenty własności, zastrzeżenia, akceptacja i telefony do właścicieli",
  metaTitle: "Baza ofert nieruchomości: zarządzanie ofertami w telefonie",
  metaDescription:
    "Dodaj ofertę u właściciela w telefonie: zdjęcia, GPS, dokument własności i zlecenie, 3-miesięczne zastrzeżenie, kontrola duplikatów i przypomnienia.",
  keyword: "baza ofert nieruchomości",
  keywords: [
    "zarządzanie ofertami nieruchomości",
    "dodawanie oferty nieruchomości w telefonie",
    "program do zarządzania ofertami nieruchomości",
    "duplikaty ofert nieruchomości",
    "ukrywanie numeru telefonu właściciela",
    "premia za pozyskanie oferty",
  ],
  excerpt: "Agenci dodają oferty na miejscu u właściciela, menedżerowie je zatwierdzają i wypłacają premię, a system przypomina agentom o ponownym telefonie do właścicieli i ukrywa oferty, których nikt długo nie sprawdzał.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("nha-pho-4-tang-trong-hem-xe-hoi", 1200, 675),
    alt: "Nowo wybudowany czteropiętrowy dom szeregowy przy uliczce dla samochodów, z fasadą z drewna i szkła oraz zielonymi roślinami po obu stronach",
  },
  takeaways: [
    "Agenci dodają ofertę u właściciela w telefonie: **co najmniej 5 zdjęć domu**, lokalizację GPS, **zdjęcia obu stron dokumentu własności** i **formularz zlecenia** podpisany przez właściciela.",
    "Agent, który pozyskał ofertę, dostaje **3-miesięczne zastrzeżenie** (z możliwością zmiany przy każdej ofercie) i sam może je **przedłużyć**.",
    "System **oznacza duplikaty**, gdy numer telefonu właściciela, numer dokumentu własności lub adres pasują do innej oferty.",
    "Gdy menedżer kliknie **„Approve & publish”**, agent, który pozyskał dom, zarabia **100 000 VND premii** za ofertę. Dyrektor może zmienić kwotę.",
    "Po **7 dniach** bez telefonu do właściciela oferta pokazuje **„Call again”**. Po **30 dniach** bez telefonu sama ukrywa się na stronie.",
  ],
  intro: [
    "Baza ofert nieruchomości to największy majątek biura pośrednictwa. A jednak w wielu biurach jest rozproszona po telefonach agentów: zdjęcia w Zalo, numery właścicieli w kontaktach, stare ceny w pliku Excel. Gdy agent odchodzi, firma traci także jego oferty. Część szablonu strony biura VaraaAi do zarządzania ofertami nieruchomości trzyma każdy dom w jednym miejscu, z odpowiedzialną osobą, pełną historią i przypomnieniami, gdy oferta zostanie zapomniana.",
    "Ten poradnik idzie ścieżką jednego domu: od chwili, gdy agent siada u właściciela, przez zatwierdzenie przez menedżera i publikację na stronie, aż po regularne sprawdzanie telefonami. Zrzuty ekranu pochodzą z demo [An Cu Realty](/estate/agency/an-cu-realty).",
  ],
  sections: [
    {
      id: "dodaj-nowy-dom-na-miejscu-u-wlasciciela",
      title: "Dodaj nowy dom na miejscu u właściciela",
      blocks: [
        { p: "W „Staff area” kliknij kartę **„Add home”**. U góry strony widać premię za każdą zatwierdzoną ofertę. Agent wypełnia formularz od góry do dołu:" },
        {
          ul: [
            "**„Listing for”**: „Buy” lub „Rent”. **„Type”**: „Townhouse” lub „Apartment”.",
            "**„Headline”**, na przykład „4-piętrowy dom szeregowy przy uliczce dla samochodów”.",
            "**„House no. / floor”, „Street”, „Ward”, „District”**. Kliknij **„Use my location”**, żeby oznaczyć miejsce przez GPS, stojąc przy domu.",
            "Powierzchnia, piętra, sypialnie, łazienki, orientacja, front, uliczka lub droga i dokumenty.",
          ],
        },
        { img: { ...img("moi-gioi-form-nhap-can"), alt: "Formularz „Add a new home” z przyciskami „Buy” lub „Rent” oraz „Townhouse” lub „Apartment”, polem nagłówka, polami adresu i przyciskiem „Use my location”", caption: "Górna część formularza dodawania domu." } },
        { p: "Dolna część dotyczy ceny i danych właściciela:" },
        {
          ul: [
            "**„Asking price (VND)”** i **„Owner's lowest price”**. Najniższą cenę widzi tylko personel. Klienci nigdy jej nie widzą.",
            "**„Fee the owner pays”** (w procentach).",
            "**„Hold (months)”**, domyślnie 3.",
            "**„Owner's name”** i **„Owner's phone”**.",
            "**„Description”** domu.",
          ],
        },
      ],
    },
    {
      id: "zdjecia-domu-dokumentu-wlasnosci-i-formularza-zlecenia",
      title: "Zdjęcia domu, dokumentu własności i formularza zlecenia",
      blocks: [
        { p: "Na końcu formularza są trzy przyciski do zdjęć. Każdy otwiera aparat telefonu albo pozwala wybrać zdjęcia, które już masz:" },
        {
          table: {
            head: ["Przycisk", "Czego wymaga", "Kto to widzi"],
            rows: [
              ["„Take / pick photos”", "Co najmniej 5, najwyżej 15 zdjęć", "Klienci na stronie i personel"],
              ["„Photograph both sides of the title”", "Do 4 zdjęć", "Tylko agent, który pozyskał ofertę, i menedżerowie"],
              ["„Photograph the signed consignment form”", "Do 2 zdjęć", "Tylko agent, który pozyskał ofertę, i menedżerowie"],
            ],
          },
        },
        { img: { ...img("moi-gioi-anh-nhap-can"), alt: "Dolna część formularza dodawania domu z ceną ofertową, najniższą ceną, prowizją, 3-miesięcznym zastrzeżeniem, danymi właściciela, opisem i trzema przyciskami do zdjęć domu, dokumentu własności i formularza zlecenia", caption: "Cena, dane właściciela i trzy przyciski do zdjęć." } },
        { p: "Zdjęcia są zmniejszane przed wysłaniem, więc przechodzą nawet przy słabym zasięgu. Zdjęcia dokumentu własności i formularza zlecenia nigdy nie pojawiają się na stronie dla klientów. Kliknij **„Send for review”**, a dom dostanie kod, na przykład AC121, i będzie czekał ze statusem **„Pending”**." },
        { note: "Zdjęcia domu rób w świetle dziennym i obejmij front, salon, kuchnię, sypialnie, łazienkę i widok. Oferty z odpowiednią liczbą wyraźnych zdjęć są zatwierdzane szybciej, a klienci na stronie częściej o nie pytają.", kind: "tip", title: "Dobre zdjęcia przyspieszają zatwierdzenie" },
      ],
    },
    {
      id: "sprawdzanie-duplikatow-ofert",
      title: "Sprawdzanie duplikatów ofert",
      blocks: [
        { p: "Zdarza się często, że dwóch agentów przynosi ten sam dom, co zwykle prowadzi do sporów o prowizję. Gdy dom zostaje wysłany, system porównuje go z bazą według trzech rzeczy: **numeru telefonu właściciela**, **numeru dokumentu własności** i **adresu**. Numery telefonów są dopasowywane niezależnie od tego, czy zapisano je ze spacjami." },
        { p: "Jeśli oferta pasuje do domu już będącego w bazie, nowa oferta dostaje ostrzeżenie **„May be the same home as AC101. A manager will check when reviewing.”**. Menedżer otwiera obie oferty i porównuje je, zanim zdecyduje o zatwierdzeniu lub zwrocie. Firma powinna od początku uzgodnić zasadę dla duplikatów, na przykład że zostaje dom, którego formularz zlecenia podpisano wcześniej." },
      ],
    },
    {
      id: "zatwierdzanie-ofert-i-premia-za-oferte",
      title: "Zatwierdzanie ofert i premia za ofertę",
      blocks: [
        { p: "Liderzy zespołów i dyrektor widzą kartę **„Review”**. Każdy oczekujący dom pokazuje kod, agenta, który go pozyskał, czas wysłania, nagłówek, cenę, powierzchnię, dzielnicę, dokumenty i zdjęcia domu umieszczone przed zdjęciami dokumentu własności." },
        { img: { ...img("moi-gioi-duyet-can"), alt: "Karta „Review” z dwoma oczekującymi domami, AC118 i AC119, każdy ze zdjęciami, ceną, powierzchnią, przyciskiem zatwierdzenia i publikacji z premią 100 000 VND i przyciskiem zwrotu", caption: "Menedżer sprawdza ofertę, a premia widnieje na samym przycisku." } },
        {
          ul: [
            "**„Approve & publish (+100,000 VND)”**: dom trafia na stronę ze statusem **„For sale”**, a agent, który go pozyskał, ma zapisaną premię.",
            "**„Return”**: menedżer wpisuje powód, na przykład „brak zdjęcia kuchni”. Dom przechodzi do **„Returned”** i nie trafia na stronę. Agent dodaje go ponownie z kompletnymi danymi.",
          ],
        },
        { p: "Premie za oferty sumują się w karcie **„Commission”**. Dyrektor klika **„Pay bonus”**, gdy pieniądze zostaną wypłacone. Premię za ofertę ustawia dyrektor w **„Ustawienia”**, domyślnie 100 000 VND." },
      ],
    },
    {
      id: "zastrzezenie-oferty-kto-pozyska-dom-zarabia-udzial-za-pozysk",
      title: "Zastrzeżenie oferty: kto pozyska dom, zarabia udział za pozyskanie",
      blocks: [
        { p: "Agent, który pozyska dom, trzyma go przez okres wpisany przy dodawaniu, domyślnie 3 miesiące. Jeśli dom sprzeda się w tym czasie, udział **„Brought in”** w prowizji należy do niego, bez względu na to, kto dokona sprzedaży. Strona domu w „Staff area” pokazuje datę **„Held until”**." },
        { p: "Gdy zastrzeżenie dobiega końca, agent klika **„Extend hold”** i wybiera liczbę miesięcy. Jeśli wygaśnie bez przedłużenia, dom pokazuje **„Hold expired”**, żeby menedżerowie wiedzieli i mogli przekazać go komuś innemu pod opiekę. Dyrektor zmienia domyślne zastrzeżenie dla nowych ofert w **„Ustawienia”**." },
      ],
    },
    {
      id: "baza-ofert-telefony-do-wlascicieli-i-przypomnienia-o-ponowny",
      title: "Baza ofert, telefony do właścicieli i przypomnienia o ponownym telefonie",
      blocks: [
        { p: "Karta **„Stock”** ma wyszukiwarkę kodu, ulicy i dzielnicy oraz dwa filtry, **„All”** i **„Mine”**. Każdy dom pokazuje status, kod, cenę, dzielnicę, agenta, który go pozyskał, ostatni telefon do właściciela i właściciela." },
        { img: { ...img("moi-gioi-kho-hang"), alt: "Lista bazy ofert z wyszukiwarką, filtrami „All” i „Mine”, trzema domami ze statusem „For sale” lub „Pending” i częściowo ukrytym numerem właściciela", caption: "Pozostali agenci widzą numer właściciela częściowo ukryty." } },
        { p: "**Numer właściciela jest częściowo ukryty** przed agentami, którzy nie pozyskali domu, na przykład 0123 ••• 120. Klikają **„Call owner”**: system zapisuje, kto i kiedy zadzwonił, a potem otwiera połączenie. Agent, który pozyskał dom, i menedżerowie widzą pełny numer, a także najniższą cenę, prowizję, numer dokumentu własności, zdjęcia dokumentu i formularz zlecenia." },
        { img: { ...img("moi-gioi-goi-chu-nha"), alt: "Sekcja dla personelu na stronie oferty AC101 z agentem, który ją pozyskał, datą zastrzeżenia, ostatnim telefonem do właściciela, najniższą ceną i przyciskami „Call owner”, „Change price” i „Extend hold”", caption: "Sekcja dla personelu na stronie jednego domu." } },
        { note: "Gdy połączenie się otwiera, telefon agenta nadal pokazuje numer właściciela. Żeby całkowicie ukryć numer, potrzebna jest także usługa wirtualnej linii telefonicznej. Przycisk połączenia pokazuje dziś tylko, kto i kiedy kontaktował się z właścicielem.", kind: "warn", title: "Częściowo ukryty nie znaczy w pełni ukryty" },
        { p: "Po każdym telefonie kliknij **„Called, still for sale”**, **„Change price”**, dodaj **notatkę po rozmowie** albo **„Change status”** („Negotiating”, „Deposit paid”, „Sold”, „Paused”). Wszystko jest zapisywane w **„History”** domu." },
        { p: "Jeśli nikt nie dzwonił do właściciela przez **7 dni**, dom pojawia się w **„Owners to call again”** w karcie **„Today”** agenta, który go pozyskał. Jeśli nikt nie dzwoni przez **30 dni**, dom przechodzi do **„Needs check”** i sam ukrywa się na stronie, żeby klienci nie dzwonili w sprawie domu, który już sprzedano. Zadzwoń ponownie do właściciela i kliknij „Called, still for sale”, a dom wróci na stronę." },
        { img: { ...img("moi-gioi-viec-hom-nay"), alt: "Karta „Today” agenta z 104 mln VND prowizji w tym miesiącu, jednym nowym leadem czekającym na telefon i ofertą AC106, która po 9 dniach wymaga telefonu do właściciela", caption: "Karta „Today” zbiera leady czekające na telefon i właścicieli, do których trzeba zadzwonić ponownie." } },
      ],
    },
  ],
  howTo: {
    title: "Dodaj jeden dom od początku do publikacji na stronie",
    supplies: ["Telefon z aparatem i GPS", "Dokument własności i formularz zlecenia podpisany przez właściciela"],
    steps: [
      { name: "Otwórz „Add home”", text: "W „Staff area” kliknij kartę „Add home”." },
      { name: "Uzupełnij dane domu", text: "Wybierz „Buy” lub „Rent”, typ, nagłówek i adres, kliknij „Use my location”, potem wpisz powierzchnię i liczbę pokoi." },
      { name: "Uzupełnij cenę i dane właściciela", text: "Cena ofertowa, najniższa cena, prowizja, okres zastrzeżenia oraz imię i nazwisko i numer właściciela." },
      { name: "Zrób zdjęcia", text: "Co najmniej 5 zdjęć domu, obie strony dokumentu własności i formularz zlecenia." },
      { name: "Wyślij do akceptacji", text: "Kliknij „Send for review”. Dom dostaje kod i czeka na menedżera." },
      { name: "Menedżer zatwierdza", text: "Lider zespołu lub dyrektor klika „Approve & publish”. Dom trafia na stronę, a agent, który go pozyskał, zarabia premię." },
    ],
  },
  faq: [
    { q: "Czy klienci widzą zdjęcia dokumentu własności?", a: "Nie. Zdjęcia dokumentu własności, formularz zlecenia, najniższą cenę i numer właściciela widzą tylko agent, który pozyskał dom, i menedżerowie." },
    { q: "Co, jeśli dwóch agentów doda ten sam dom?", a: "System oznacza to jako możliwy duplikat według numeru właściciela, numeru dokumentu własności lub adresu. Menedżer ogląda go i decyduje podczas akceptacji." },
    { q: "Kto może zmienić cenę domu?", a: "Agent, który go pozyskał, i menedżerowie. Każda zmiana ceny jest zapisywana w historii domu." },
    { q: "Czy dom, który sam się ukrywa, jest stracony?", a: "Nie. Jest tylko ukryty przed klientami na stronie. Zadzwoń ponownie do właściciela i kliknij „Called, still for sale”, a znów się pokaże." },
    { q: "Czy mogę dodać ofertę do bazy ofert nieruchomości bez zasięgu?", a: "Połączenie jest potrzebne, gdy klikasz „Send for review”. Zdjęcia są zmniejszane, więc wysyłają się szybko nawet przy słabym zasięgu." },
    { q: "Gdzie zmienić liczbę dni, po których dom jest ukrywany?", a: "Dyrektor wchodzi w „Ustawienia”, do pola „Hide a listing if the owner wasn't called for (days)”." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;
