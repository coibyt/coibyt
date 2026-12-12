import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-hoa-hong/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "prowizja-agenta-nieruchomosci-podzial",
  lesson: "web-moi-gioi-hoa-hong",
  category: "website",
  title: "Prowizja agenta nieruchomości: automatyczny podział prowizji i rozdzielanie leadów w biurze, z rotacją leadów, transakcjami, stawkami podziału i pracownikami",
  metaTitle: "Prowizja agenta nieruchomości: podział i rozdzielanie leadów",
  metaDescription:
    "Rozdzielaj leady między agentów po kolei, przekazuj dalej po 15 minutach bez telefonu, twórz transakcje, dziel prowizję 20/40/5/35 i zapraszaj pracowników.",
  keyword: "prowizja agenta nieruchomości",
  keywords: [
    "prowizja biura nieruchomości",
    "podział prowizji w biurze nieruchomości",
    "rozdzielanie leadów między agentów",
    "zarządzanie leadami w biurze nieruchomości",
    "zarządzanie zespołem w biurze nieruchomości",
  ],
  excerpt: "Klienci, którzy zostawią numer, są przydzielani agentom po kolei, a jeśli nikt nie zadzwoni w ciągu 15 minut, lead przechodzi dalej. Po zamknięciu transakcji prowizja jest automatycznie dzielona między agenta, który pozyskał dom, agenta, który go sprzedał, lidera zespołu i firmę.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("van-phong-cong-ty-moi-gioi-bat-dong-san", 1200, 675),
    alt: "Biuro agencji nieruchomości z pracownikami przy komputerach i szklanymi oknami z widokiem na wysokie budynki",
  },
  takeaways: [
    "Klienci, którzy zostawią numer na stronie, są **przydzielani po kolei** agentom, którzy pracują.",
    "Jeśli nikt nie kliknie połączenia w ciągu **15 minut**, lead **przechodzi** do następnej osoby.",
    "Po zamknięciu transakcji menedżer tworzy **transakcję**. Prowizja, którą otrzymuje firma, jest dzielona: **20% dla agenta, który pozyskał dom, 40% dla agenta, który go sprzedał, 5% dla lidera zespołu i 35% dla firmy**.",
    "Prowizja przechodzi przez trzy statusy: **„Deposit · pending”**, **„Earned”** i **„Paid”**. Każdy agent widzi tylko swój udział.",
    "Dyrektor zmienia podział, premie i czas, po którym lead przechodzi dalej, oraz dodaje pracowników w **„Ustawienia”**.",
  ],
  intro: [
    "Dwie rzeczy, które w biurze pośrednictwa powodują najwięcej tarć, to rozdzielanie leadów i podział prowizji. Klient, który wypełni formularz na stronie i nigdy nie dostanie telefonu, jest straconym klientem. Jeśli leady trafiają tylko do kilku osób, pozostałe odchodzą. A gdy prowizję agenta nieruchomości liczy się ręcznie, pod koniec miesiąca zawsze ktoś ma pytania. Szablon strony biura pośrednictwa VaraaAi rozwiązuje oba problemy jasnymi zasadami, które każdy widzi.",
    "Ten poradnik omawia karty **„Leads”**, **„Commission”** i **„Ustawienia”** w „Staff area”. Zrzuty ekranu pochodzą z demo [An Cu Realty](/estate/agency/an-cu-realty/team). Jeśli nie znasz jeszcze przeglądu, przeczytaj najpierw poradnik o [stronie internetowej dla agencji nieruchomości](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "leady-sa-rozdzielane-miedzy-agentow-po-kolei",
      title: "Leady są rozdzielane między agentów po kolei",
      blocks: [
        { p: "Gdy klient wyśle na stronie formularz **„Book a viewing”**, system od razu wybiera, kto dostanie lead: spośród agentów sprzedaży i liderów zespołów, którzy pracują, dostaje go ten, kto **najdłużej nie miał leada**. Działa to dalej po kolei, więc leady rozdzielają się równo, a nikt nie musi ich przydzielać." },
        { p: "Agent widzi lead w karcie **„Today”** w sekcji **„New leads to call”** oraz w karcie **„Leads”**. Każdy lead ma imię, numer telefonu, źródło („Web”, „Facebook”, „Zalo”, „Referral”, „Walk-in”), dom, którym klient jest zainteresowany, i to, czego potrzebuje." },
        { img: { ...img("moi-gioi-khach-duoc-chia"), alt: "Karta „Leads” z „My leads” i „All leads”, leadem z internetu pani My zainteresowanej ofertą AC110, oznaczonym „Not called”, z przyciskami „Call lead”, „Change status” i „Give to”", caption: "Każdy lead ma źródło, wybrany dom, odpowiedzialnego agenta i przycisk połączenia." } },
        { p: "Agent klika **„Call lead”**, żeby otworzyć połączenie. Od tej chwili lead należy do tego agenta. Po rozmowie klika **„Change status”**: „Called”, „Viewed”, „Won” lub „Lost”." },
        { p: "Dla klientów z Facebooka, Zalo, z polecenia albo takich, którzy przyszli do biura bez umówienia, agent klika **„+ Add lead”**, żeby wpisać ich ręcznie. Dzięki temu każdy klient jest w systemie, a nie tylko w telefonie jednej osoby." },
      ],
    },
    {
      id: "brak-telefonu-po-15-minutach-lead-przechodzi-do-kogos-innego",
      title: "Brak telefonu po 15 minutach: lead przechodzi do kogoś innego",
      blocks: [
        { p: "Osoby szukające domu często pytają kilka agencji naraz i zwykle wybierają tę, która oddzwoni pierwsza. Dlatego każdy nowy lead pokazuje wiersz z informacją, **ile minut zostało, zanim trafi do kogoś innego**. Jeśli minie 15 minut, a agent nie kliknął „Call lead”, lead automatycznie przechodzi do następnej osoby na liście." },
        { p: "Liderzy zespołów i dyrektor widzą **„All leads”** i mogą w każdej chwili przekazać lead komuś innemu przyciskiem **„Give to”**, na przykład gdy agent jest na urlopie." },
        { note: "Agenci powinni włączyć powiadomienia i trzymać „Staff area” na ekranie głównym telefonu. 15 minut mija bardzo szybko, gdy pokazujesz inny dom innemu klientowi.", kind: "tip", title: "Nie pozwól, żeby leady przechodziły dalej" },
        { p: "Dyrektor zmienia liczbę minut w **„Ustawienia”**, w polu **„Pass a lead on if not called after (min)”**." },
      ],
    },
    {
      id: "zamkniecie-sprzedazy-i-utworzenie-transakcji",
      title: "Zamknięcie sprzedaży i utworzenie transakcji",
      blocks: [
        { p: "Gdy klient wpłaca zaliczkę, lider zespołu lub dyrektor otwiera dom w „Staff area” i klika **„Close a deal”**. Wypełnia:" },
        {
          ul: [
            "**„Sale price (VND)”**. Prowizja dla firmy jest liczona automatycznie jako cena sprzedaży razy procent prowizji, który właściciel zgodził się zapłacić i który wpisano przy dodawaniu domu.",
            "**„Sold by”**: agent, który pokazał dom i zamknął sprzedaż.",
            "**„Buyer's name”** oraz **„From lead”**, jeśli kupujący pochodzi z karty „Leads”.",
          ],
        },
        { p: "Kliknij **„Create deal”**. System od razu oblicza udział każdej osoby, zapisuje transakcję ze statusem **„Deposit · pending”** i przenosi dom do **„Deposit paid”**, żeby nikt nie przyprowadzał do niego innych klientów." },
      ],
    },
    {
      id: "jak-dziala-podzial-prowizji-agenta-nieruchomosci-20-40-5-35",
      title: "Jak działa podział prowizji agenta nieruchomości: 20/40/5/35",
      blocks: [
        { p: "Prowizja, którą otrzymuje firma, jest dzielona na cztery udziały według stawek ustawionych przez dyrektora. Domyślnie:" },
        {
          table: {
            head: ["Udział", "Stawka", "Przykład: dom za 9,5 mld VND, prowizja 190 mln VND"],
            rows: [
              ["Agent, który pozyskał dom", "20%", "38 mln VND"],
              ["Agent, który go sprzedał", "40%", "76 mln VND"],
              ["Lider zespołu sprzedającego", "5%", "9,5 mln VND"],
              ["Firma", "35%", "66,5 mln VND"],
            ],
          },
        },
        { p: "Jeśli jedna osoba i pozyskała dom, i go sprzedała, dostaje oba udziały. Jeśli zespół nie ma lidera, udział lidera trafia do firmy." },
        { img: { ...img("moi-gioi-hoa-hong"), alt: "Karta „Commission” dyrektora z 210 mln VND oczekujących, 312 mln VND zarobionych, jeszcze niczym wypłaconym i transakcją AC103 podzieloną między agenta, który pozyskał ofertę, agenta, który ją sprzedał, lidera zespołu i firmę", caption: "Dyrektor widzi każdą transakcję i udział każdej osoby." } },
        { p: "Transakcja przechodzi przez trzy statusy, a dyrektor przesuwa ją dalej kliknięciem:" },
        {
          ol: [
            "**„Deposit · pending”**: klient wpłacił zaliczkę, pieniądze jeszcze nie wpłynęły.",
            "**„Earned”**: kliknij **„Notarised & fee received”**, gdy firma otrzyma swoją prowizję.",
            "**„Paid”**: kliknij **„Paid to staff”**, gdy prowizja zostanie wypłacona.",
          ],
        },
        { p: "Każdy agent widzi tylko **„My commission”**: sumy „Pending”, „Earned” i „Paid” oraz każdą transakcję, w której ma udział. Karta **„Today”** pokazuje jego łączną prowizję w tym miesiącu i **„This month's ranking”** według liczby pozyskanych ofert i zamkniętych transakcji." },
        { img: { ...img("moi-gioi-hoa-hong-nhan-vien"), alt: "Karta „My commission” agenta z 125 mln VND zarobionych i transakcją AC109, w której udział sprzedającego 124,8 mln VND jest wyróżniony pogrubieniem", caption: "Agenci widzą swój udział wyróżniony pogrubieniem." } },
      ],
    },
    {
      id: "ustawienia-i-zasady-prowizji",
      title: "Ustawienia i zasady prowizji",
      blocks: [
        { p: "Kartę **„Ustawienia”** widzi tylko dyrektor. Zawiera ona:" },
        {
          ul: [
            "**„Commission split (% of the firm's fee)”**: cztery pola procentowe. Muszą dawać razem 100%.",
            "**„Bonus per approved listing (VND)”**, domyślnie 100 000.",
            "**„Default hold (months)”**, domyślnie 3.",
            "**„Pass a lead on if not called after (min)”**, domyślnie 15.",
            "**„Hide a listing if the owner wasn't called for (days)”**, domyślnie 30.",
          ],
        },
        { img: { ...img("moi-gioi-cai-dat-hoa-hong"), alt: "Ustawienia prowizji i zasad z czterema polami podziału: 20, 40, 5 i 35 procent, razem 100 procent, premią 100000 za ofertę i 3-miesięcznym okresem wstrzymania", caption: "Dyrektor ustawia podział i zasady." } },
        { note: "Nowy podział dotyczy tylko transakcji utworzonych po zapisaniu. Starsze transakcje zachowują już obliczone kwoty, więc nikomu nie zmienia się prowizja po zamknięciu sprzedaży.", kind: "info" },
      ],
    },
    {
      id: "dodawanie-pracownikow-przez-link-zapraszajacy",
      title: "Dodawanie pracowników przez link zapraszający",
      blocks: [
        { p: "Na dole karty **„Ustawienia”** jest lista **„Staff”**. Dyrektor klika **„Add staff”** i wpisuje imię i nazwisko osoby, numer telefonu, rolę („Director”, „Team leader”, „Sales agent”) i zespół." },
        { img: { ...img("moi-gioi-them-nhan-vien"), alt: "Lista pracowników z przyciskiem „Add staff”, dyrektorem Tran Minh Quan, liderem zespołu Le Thu Ha i agentem sprzedaży Pham Van Tai z przyciskiem „Deactivate”", caption: "Lista pracowników w „Ustawienia”." } },
        { p: "System tworzy osobisty **link zapraszający**. Kliknij **„Copy”** i wyślij go przez Zalo. Osoba loguje się do VaraaAi, otwiera link i klika **„Join”**, żeby wejść do „Staff area”. Każdy link działa tylko raz. Lista wyraźnie pokazuje, kto **„Joined”**, a kto **„Not joined”**." },
        { p: "Gdy ktoś odchodzi, kliknij **„Deactivate”**. Taka osoba nie może już wejść i nie dostaje nowych leadów, ale dodane przez nią domy i historia transakcji zostają w firmie. Kliknij **„Reactivate”**, jeśli wróci." },
      ],
    },
  ],
  howTo: {
    title: "Skonfiguruj nową firmę w 10 minut",
    steps: [
      { name: "Otwórz „Ustawienia”", text: "Zaloguj się jako dyrektor i kliknij kartę „Ustawienia”." },
      { name: "Ustaw podział", text: "Wpisz procenty dla agenta, który pozyskuje dom, agenta, który go sprzedaje, lidera zespołu i firmy tak, żeby dawały razem 100%." },
      { name: "Ustaw zasady", text: "Premia za ofertę, okres wstrzymania, liczba minut, po których lead przechodzi dalej, i liczba dni, po których oferta jest ukrywana. Kliknij „Save”." },
      { name: "Dodaj pracowników", text: "Kliknij „Add staff” i wpisz imię i nazwisko, numer telefonu, rolę i zespół." },
      { name: "Wyślij linki zapraszające", text: "Kliknij „Copy” i wyślij link każdej osobie przez Zalo." },
      { name: "Sprawdź, czy działa", text: "Poczekaj, aż na liście pojawi się „Joined”, a potem wyślij na stronie testowe zgłoszenie oglądania, żeby zobaczyć rozdzielanie leada." },
    ],
  },
  faq: [
    { q: "Czy podział prowizji agenta nieruchomości 20/40/5/35 jest obowiązkowy?", a: "Nie. To ustawienie domyślne. Dyrektor zmienia je w „Ustawienia”, o ile suma wynosi 100%." },
    { q: "Kto może utworzyć transakcję?", a: "Liderzy zespołów i dyrektor. Tylko dyrektor przenosi transakcję do „Earned” i „Paid”." },
    { q: "Czy agenci widzą prowizję innych osób?", a: "Nie. Agenci widzą tylko transakcje, w których mają udział. Dyrektor widzi wszystkie." },
    { q: "Czy dyrektor dostaje leady?", a: "Nie. Leady są rozdzielane tylko między agentów sprzedaży i liderów zespołów, którzy pracują." },
    { q: "Co, jeśli pracownik zgubi link zapraszający?", a: "Dyrektor ponownie kopiuje link z listy pracowników, o ile osoba jeszcze nie dołączyła." },
    { q: "Czy leady dodane ręcznie przez agenta przechodzą dalej po 15 minutach?", a: "Lead dodany ręcznie przez agenta należy do tego agenta. Nadal musi on kliknąć „Call lead” w ciągu 15 minut, bo inaczej lead przejdzie dalej tak samo jak lead z internetu. Leady dodane przez menedżera są rozdzielane po kolei." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
