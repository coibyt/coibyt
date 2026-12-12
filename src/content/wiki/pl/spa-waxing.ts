import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-waxing/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "depilacja-nog-woskiem-krok-po-kroku",
  lesson: "spa-waxing",
  category: "spa",
  title: "Depilacja nóg woskiem krok po kroku: 14 etapów, także pachy i brwi, z woskiem miękkim i twardym",
  metaTitle: "Depilacja nóg woskiem krok po kroku: 14 etapów zabiegu",
  metaDescription:
    "Depilacja nóg woskiem krok po kroku: przygotowanie, wywiad, test temperatury, wosk miękki na podudziu, zerwanie, wosk twardy na pachy i brwi.",
  keyword: "depilacja nóg woskiem krok po kroku",
  keywords: [
    "depilacja nóg woskiem jaka długość włosów",
    "depilacja nóg woskiem twardym",
    "depilacja pach woskiem krok po kroku",
    "depilacja woskiem pach",
    "depilacja brwi woskiem",
    "jak zrywać pasek z woskiem",
  ],
  excerpt: "Trzy popularne miejsca depilowane krok po kroku: podudzie woskiem miękkim, pachy woskiem twardym i uporządkowanie brwi. Z testem temperatury, nabieraniem wosku, zerwaniem i pięcioma częstymi błędami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuan-bi-wax-long-chan-cho-khach-tai-spa"),
    alt: "Kosmetyczka w czarnych rękawiczkach stoi obok podgrzewacza do wosku i słoika z drewnianymi szpatułkami, a klientka leży na leżance pod białym ręcznikiem z odkrytymi obiema nogami; w tle łukowe okno",
  },
  takeaways: [
    "Sprawdź wosk **świeżą szpatułką** po wewnętrznej stronie własnego nadgarstka, a potem na małym miejscu na skórze klientki, zanim zaczniesz go rozprowadzać.",
    "Wosk miękki nakładaj bardzo cienko, zgodnie z kierunkiem wzrostu włosa, pasem długości mniej więcej dłoni. Zbyt gruby zbija się w grudki, boli i zostawia włoski.",
    "Zrywaj szybko, **pod włos**, nisko i prawie równolegle do skóry, a drugą dłonią napinaj skórę. Zaraz potem przyłóż dłoń.",
    "Wosk twardy na pachy i brwi: nieco grubszy, z grubym brzegiem do chwycenia, zostawiony do zastygnięcia (już się nie lepi, ale jest jeszcze elastyczny), zanim zerwiesz.",
    "Szpatułka, która dotknęła klientki, nigdy nie wraca do pojemnika. Każde zanurzenie to świeża szpatułka.",
  ],
  intro: [
    "Depilacji nóg woskiem krok po kroku można się nauczyć w jedno popołudnie: rozprowadzić wosk, zerwać, posprzątać. Żeby klientka czuła mniej bólu, a skóra nie miała siniaków ani otarć, trzeba kilku dodatkowych nawyków: sprawdzać temperaturę przed każdą klientką, oceniać kierunek wzrostu włosów, zanim nałożysz wosk, i zawsze napinać skórę jedną dłonią.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Depilacja woskiem krok po kroku” z kursu Spa i pielęgnacja skóry. Lekcja obejmuje trzy miejsca: podudzie woskiem miękkim, pachę woskiem twardym i uporządkowanie brwi. Po lekturze wykonasz wszystkie trzy w czternastu etapach, od włączenia podgrzewacza po uporządkowanie leżanki. Temperatura, czas i produkty zawsze zależą od instrukcji producenta wosku i procedury twojego salonu. Depilacja miejsc intymnych nie jest tu omawiana.",
  ],
  sections: [
    {
      id: "zanim-zaczniesz-depilowac-rozloz-wszystko-i-jeszcze-raz-prze",
      title: "Zanim zaczniesz depilować: rozłóż wszystko i jeszcze raz przeczytaj kartę konsultacji",
      blocks: [
        { p: "Gdy masz już rękawiczki i ciepłą szpatułkę w dłoni, nie możesz szukać pęsety ani otwierać szafki po paski. Wszystko musi leżeć na wózku, zanim klientka się położy, razem z zamykanym koszem na zużyte szpatułki." },
        { img: { src: img("dung-cu-wax-long-noi-sap-que-go-giay-wax"), alt: "Marmurowy blat wózka z pojemnikiem żółtego wosku miękkiego, pojemnikiem różowego wosku twardego, słoikiem drewnianych szpatułek, stosem pasków do depilacji, czarnymi rękawiczkami, butelką oliwki, słoiczkiem balsamu, watą, pęsetą i małymi nożyczkami", caption: "Dwa pojemniki z woskiem, czyste szpatułki, paski, rękawiczki, oliwka po depilacji, balsam łagodzący, pęseta i małe nożyczki." } },
        { p: "Wywiadu nie pomija się nigdy, nawet u stałych klientek, bo leki, które przyjmują, mogły się zmienić od ostatniego razu. Kogo nie depilować, dlaczego pytasz o leki na trądzik i dlaczego kierunek zerwania ma znaczenie, opisuje artykuł [Wosk twardy czy miękki i kogo nie depilować](lesson:spa-waxing-hieu-dung)." },
      ],
    },
    {
      id: "wosk-miekki-i-twardy-gdzie-technika-sie-rozni",
      title: "Wosk miękki i twardy: gdzie technika się różni",
      blocks: [
        { p: "Kierunek jest taki sam w obu przypadkach: nakładaj zgodnie z kierunkiem wzrostu włosa, zrywaj pod włos, nisko nad skórą. Różnice zebrano w tabeli poniżej." },
        {
          table: {
            head: ["Etap", "Wosk miękki (podudzie)", "Wosk twardy (pachy, brwi)"],
            rows: [
              ["Przed nałożeniem", "Wiele marek stosuje bardzo cienką warstwę pudru", "Niektóre marki stosują bardzo cienką warstwę oliwki"],
              ["Grubość", "Bardzo cienka i równa", "Nieco grubsza, z grubym brzegiem na końcu"],
              ["Zdejmowany", "Paskiem do depilacji, z zostawionym końcem do chwycenia", "Własnym brzegiem wosku"],
              ["Kiedy zrywać", "Po kilkukrotnym dociśnięciu paska", "Gdy wosk zastygnie: już się nie lepi, ale jest jeszcze elastyczny"],
            ],
          },
        },
        { p: "Puder lub oliwka mają jedno zadanie: sprawić, żeby wosk przylegał do włosa, a nie do skóry. To, czy ich używasz, zależy od instrukcji producenta wosku. Przy wosku twardym nie czekaj za długo: zostawiony na zbyt długo staje się kruchy, łamie się i trudno go zdjąć." },
      ],
    },
    {
      id: "trudniejsze-miejsca-kolana-kostki-przedramiona-i-pachy",
      title: "Trudniejsze miejsca: kolana, kostki, przedramiona i pachy",
      blocks: [
        {
          ul: [
            "**Kolana i kostki.** Skóra się fałduje, a kości wystają, więc używaj mniejszych pasków i ostrożniej napinaj skórę.",
            "**Przedramiona.** Tak jak podudzie, ale najpierw dokładnie sprawdź kierunek włosów, bo każdy jest inny.",
            "**Pachy.** Włosy rosną w kilku kierunkach, więc podziel okolicę na małe odcinki i depiluj każdy zgodnie z jego własnym kierunkiem wzrostu.",
            "**Brwi.** Najpierw uzgodnij kształt z klientką, użyj tylko odrobiny wosku, daleko od oka.",
          ],
        },
        { note: "Wiele kosmetyczek prosi klientkę, żeby wzięła wdech, i zrywa dokładnie na jej wydechu. Wtedy jest łatwiej.", kind: "tip", title: "Z praktyki zawodowej" },
      ],
    },
    {
      id: "piec-czestych-bledow-w-depilacji-woskiem",
      title: "Pięć częstych błędów w depilacji woskiem",
      blocks: [
        {
          table: {
            head: ["Błąd", "Skutek", "Zrób zamiast tego"],
            rows: [
              ["Nakładanie wosku grubo w przekonaniu, że gruby lepiej łapie", "Bardziej boli i zostają włoski", "Cienka, równa warstwa"],
              ["Zrywanie powoli albo do góry", "Skóra jest ciągnięta, łatwo o siniaki i otarcia", "Zrywaj szybko, nisko i prawie równolegle do skóry"],
              ["Zapomnienie o napięciu skóry", "Więcej bólu, skóra jedzie razem z paskiem", "Druga dłoń tuż obok paska, napinająca skórę"],
              ["Wielokrotne przechodzenie po tym samym miejscu", "Skóra się czerwieni", "Najwyżej dwa przejścia; zbłąkane włoski usuń pęsetą"],
              ["Ponowne zanurzanie zużytej szpatułki", "Pojemnik zostaje zanieczyszczony dla kolejnych klientek", "Świeża szpatułka przy każdym zanurzeniu"],
            ],
          },
        },
      ],
    },
    {
      id: "po-depilacji-zalecenia-dla-klientki-i-notatki-na-nastepny-ra",
      title: "Po depilacji: zalecenia dla klientki i notatki na następny raz",
      blocks: [
        { p: "Zanim klientka wyjdzie, powiedz jej wyraźnie, co jest normalne, a czego unikać:" },
        {
          ul: [
            "Pewne zaczerwienienie i kilka małych grudek jest normalne.",
            "Przez mniej więcej pierwszą dobę: unikaj słońca, sauny, bardzo gorącej wody i perfumowanych kosmetyków, także dezodorantu.",
            "Po kilku dniach: delikatny peeling i krem nawilżający pomagają zapobiegać wrastaniu włosków.",
          ],
        },
        { p: "Jeśli skóra klientki w salonie bardzo się zaczerwieni i zacznie boleć albo pojawi się wysypka, przyłóż chłodny ręcznik i zanotuj użyty produkt, tak jak w lekcji [Incydenty w salonie](lesson:xu-ly-su-co)." },
        { p: "W VaraaAi w notatkach wewnętrznych przy klientce na [liście klientów](lesson:khach-hang) zapisujesz użyty wosk, depilowane miejsca i reakcję skóry. Kolejną wizytę możesz zarezerwować od razu w [kalendarzu wizyt](lesson:lich-hen) salonu, gdy klientka jeszcze stoi przy recepcji." },
        { note: "Klientki przyjmującej izotretynoinę się nie depiluje. Przepisy dotyczące usług kosmetycznych różnią się w zależności od kraju; ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Dwie przypominajki" },
      ],
    },
  ],
  howTo: {
    title: "Depilacja woskiem krok po kroku: podudzie, pacha i brwi",
    id: "depilacja-woskiem-krok-po-kroku-podudzie-pacha-i-brwi",
    after: "zanim-zaczniesz-depilowac-rozloz-wszystko-i-jeszcze-raz-prze",
    lead: "Czternaście etapów idzie w kolejności z filmu w lekcji: najpierw podudzie woskiem miękkim, potem pacha woskiem twardym, a na końcu brwi.",
    supplies: [
      "Pojemnik z woskiem miękkim i pojemnik z woskiem twardym, włączone wcześniej, żeby wosk równomiernie płynął",
      "Czyste drewniane szpatułki w słoiku oraz małe do brwi",
      "Jednorazowe paski do depilacji",
      "Rękawiczki, świeża rolka papieru na leżankę i duży ręcznik do przykrycia klientki",
      "Preparat oczyszczający przed depilacją; puder lub oliwka, jeśli zaleca je producent wosku",
      "Oliwka po depilacji, balsam łagodzący, pęseta i małe nożyczki",
      "Zamykany kosz",
    ],
    steps: [
      {
        name: "Przygotuj podgrzewacz, leżankę i narzędzia",
        text: "Włącz podgrzewacz do wosku wcześniej, żeby wosk płynął równomiernie. Zdezynfekuj leżankę i rozłóż świeżą rolkę papieru. Przygotuj czyste szpatułki w słoiku, paski, rękawiczki, preparat oczyszczający przed depilacją, oliwkę po depilacji, balsam łagodzący, pęsetę i małe nożyczki, a zamykany kosz na zużyte szpatułki postaw w zasięgu ręki.",
      },
      {
        name: "Przeprowadź wywiad, także u stałych klientek",
        text: "Przeczytaj kartę konsultacji i zapytaj jeszcze raz: czy klientka przyjmuje leki na trądzik, używa kremów z retinoidami, czy miała niedawno peeling, laser albo opalanie, czy ma alergie i jak wyglądała ostatnia depilacja. Obejrzyj skórę do depilacji: omijaj uszkodzoną skórę, oparzenia słoneczne i żylaki. Uprzedź ją, że trochę zaszczypie, i poproś, żeby powiedziała, jeśli będzie niekomfortowo.",
      },
      {
        name: "Przykryj klientkę, umyj ręce, załóż rękawiczki",
        text: "Klientka przebiera się w odosobnieniu, kładzie się na leżance, a ty przykrywasz ją dużym ręcznikiem. Odkryj tylko miejsce do depilacji i starannie podwiń ręcznik. Potem umyj i osusz ręce i załóż rękawiczki, tak jak w lekcji [Mycie rąk i rękawiczki](lesson:rua-tay-gang-tay).",
      },
      {
        name: "Sprawdź kierunek włosów i oczyść skórę",
        text: "Na podudziu włosy zwykle rosną w dół, w stronę kostki. Bardzo długie włosy przytnij. Oczyść skórę preparatem przed depilacją i poczekaj, aż będzie całkiem sucha. Przy wosku miękkim wiele marek zaleca bardzo cienką warstwę pudru, żeby wosk przylegał do włosa, a nie do skóry.",
      },
      {
        name: "Sprawdź temperaturę wosku",
        text: "Nabierz odrobinę wosku świeżą szpatułką i sprawdź go po wewnętrznej stronie własnego nadgarstka: ciepły i komfortowy jest w sam raz. Potem sprawdź małe miejsce na skórze klientki i zapytaj ją o odczucia. Rób to przy każdej klientce, nawet jeśli pojemnik był właśnie używany dla poprzedniej.",
      },
      {
        name: "Nabierz wosk świeżą szpatułką",
        text: "Zanurz szpatułkę, obróć ją delikatnie, a potem zgarnij spód na brzegu pojemnika, żeby na wierzchu została tylko cienka warstwa i nic nie kapało. Szpatułka, która dotknęła skóry klientki, nigdy nie wraca do pojemnika; każde zanurzenie to świeża szpatułka.",
        image: { src: img("gat-que-sap-vao-mep-noi"), alt: "Dłoń w czarnej rękawiczce wyjmuje drewnianą szpatułkę z pojemnika z żółtym woskiem i zgarnia jej spód na brzegu, obok stoi słoik z czystymi szpatułkami", caption: "Zgarnij spód szpatułki na brzegu pojemnika, żeby wosk nie kapał." },
      },
      {
        name: "Nałóż wosk miękki na podudzie",
        text: "Zacznij od góry podudzia. Trzymaj szpatułkę nisko i rozprowadź bardzo cienką warstwę zgodnie z kierunkiem wzrostu włosa: jeden pas szeroki jak szpatułka i długi mniej więcej na dłoń. Cienka, równa warstwa schodzi czysto. Zbyt gruby wosk zbija się w grudki, boli i zostawia włoski.",
        image: { src: img("thoa-sap-mem-mong-theo-chieu-long-moc"), alt: "Kosmetyczka w czarnych rękawiczkach rozprowadza drewnianą szpatułką cienki pas żółtego wosku na podudziu klientki, a drugą dłoń trzyma przy kolanie", caption: "Szpatułka trzymana nisko, jeden cienki pas zgodnie z kierunkiem wzrostu." },
      },
      {
        name: "Połóż pasek i dociśnij go",
        text: "Połóż pasek na wosku, zostawiając na końcu kawałek do chwycenia. Mocno dociśnij go kilka razy zgodnie z kierunkiem wzrostu, żeby pasek przylgnął do wosku.",
        image: { src: img("dat-giay-wax-len-lop-sap-o-cang-chan"), alt: "Dwie dłonie w czarnych rękawiczkach wygładzają biały pasek do depilacji leżący na podudziu klientki, z wolnym końcem przy kostce" },
      },
      {
        name: "Napnij skórę i zerwij",
        text: "Połóż drugą dłoń tuż obok końca paska i napnij skórę. Chwyć wolny koniec i zerwij bardzo szybko, pod włos, nisko nad skórą i prawie równolegle do nogi; nigdy prosto w górę. Natychmiast przyłóż dłoń do zdepilowanego miejsca na kilka sekund. Kontynuuj pas po pasie, każdy obok poprzedniego, aż podudzie będzie gotowe. Najwyżej dwa przejścia w jednym miejscu; zbłąkane włoski usuń pęsetą.",
        image: { src: img("giu-cang-da-giat-giay-wax-nguoc-chieu-long"), alt: "Jedna dłoń w rękawiczce przyciska skórę przy kolanie klientki, a druga trzyma koniec paska z woskiem i zrywa go od strony kostki tuż nad skórą", caption: "Jedna dłoń napina skórę, druga zrywa nisko pod włos." },
      },
      {
        name: "Przygotuj pachę do wosku twardego",
        text: "Klientka leży na plecach z uniesionym ramieniem przy głowie, a klatka piersiowa pozostaje przykryta. Skóra musi być bardzo sucha. Niektóre marki zalecają najpierw bardzo cienką warstwę oliwki, żeby wosk twardy nie przylegał do skóry; stosuj się do instrukcji producenta. Włosy w pasze rosną w kilku kierunkach, więc podziel je na małe odcinki.",
        image: { src: img("thoa-sap-cung-wax-nach"), alt: "Klientka leży na plecach z jedną ręką uniesioną przy głowie i klatką piersiową przykrytą białym ręcznikiem, a kosmetyczka drewnianą szpatułką rozprowadza różowy wosk twardy na pasze" },
      },
      {
        name: "Nałóż wosk twardy, poczekaj, aż zastygnie, i zerwij",
        text: "Rozprowadź wosk twardy zgodnie z kierunkiem wzrostu w danym odcinku, nieco grubiej niż miękki, z grubym brzegiem na końcu do chwycenia. Poczekaj, aż zastygnie: już się nie lepi, ale jest jeszcze elastyczny. Napnij skórę, chwyć brzeg i zerwij szybko pod włos, nisko nad skórą, a potem od razu przyłóż dłoń. Następnie przejdź do kolejnego odcinka.",
        image: { src: img("giat-sap-cung-o-nach-sat-da"), alt: "Jedna dłoń w czarnej rękawiczce napina skórę pachy klientki, a druga chwyta brzeg zastygłego kawałka różowego wosku twardego i zaczyna go zrywać tuż nad skórą", caption: "Zastygły wosk twardy: chwyć gruby brzeg, napnij skórę, zrywaj nisko nad skórą." },
      },
      {
        name: "Uporządkuj brwi",
        text: "Zanim zaczniesz, uzgodnij z klientką kształt brwi. Nabierz małą szpatułką tylko odrobinę wosku twardego i nałóż na zbłąkane włoski pod łukiem brwiowym, daleko od oka, gdy klientka ma zamknięte oczy. Napnij skórę, zerwij szybko i delikatnie przyłóż dłoń. Resztę usuń pęsetą.",
        image: { src: img("wax-chan-may-bang-sap-cung-luong-nho"), alt: "Widok od strony wezgłowia leżanki: dłoń w rękawiczce napina skórę czoła klientki z zamkniętymi oczami, a druga maleńką szpatułką nakłada cienką linię różowego wosku pod brwią", caption: "Odrobina wosku pod brwią, daleko od oka, przy napiętej skórze." },
      },
      {
        name: "Usuń resztki, ukój skórę i udziel zaleceń",
        text: "Delikatnie usuń resztki wosku oliwką po depilacji, bez mocnego pocierania, a potem nałóż balsam łagodzący. Powiedz klientce, że pewne zaczerwienienie i kilka małych grudek jest normalne, a przez mniej więcej pierwszą dobę powinna unikać słońca, sauny, bardzo gorącej wody i perfumowanych kosmetyków, także dezodorantu. Po kilku dniach delikatny peeling i krem nawilżający pomagają zapobiegać wrastaniu włosków.",
      },
      {
        name: "Zrób notatki i posprzątaj",
        text: "Zanotuj w karcie klientki użyty wosk, depilowane miejsca i reakcję skóry. Szpatułki, paski i rękawiczki wrzuć do zamykanego kosza. Przetrzyj zewnętrzną stronę pojemnika z woskiem, zdezynfekuj leżankę, wymień rolkę papieru, a potem umyj ręce.",
      },
    ],
  },
  faq: [
    {
      q: "Jak depilować nogi woskiem miękkim?",
      a: "Oczyść skórę i poczekaj, aż wyschnie, sprawdź temperaturę wosku, a potem rozprowadź bardzo cienką warstwę zgodnie z kierunkiem wzrostu włosa pasem długości mniej więcej dłoni. Połóż na wierzchu pasek do depilacji i kilka razy dociśnij go zgodnie z kierunkiem wzrostu. Jedna dłoń napina skórę, druga zrywa szybko pod włos, nisko i prawie równolegle do skóry, a zaraz potem przyłóż dłoń.",
    },
    {
      q: "W którą stronę zrywać pasek z woskiem, żeby mniej bolało?",
      a: "Pod włos, bardzo szybko, nisko nad skórą i prawie równolegle do niej, podczas gdy druga dłoń napina skórę. Nigdy nie zrywaj prosto w górę, bo skóra jedzie razem z paskiem i łatwo o siniaki i otarcia. Przyłożenie dłoni do zdepilowanego miejsca na kilka sekund łagodzi pieczenie.",
    },
    {
      q: "Czy na pachy lepszy jest wosk miękki, czy twardy?",
      a: "Lekcja stosuje na pachy wosk twardy. Włosy w pasze rosną w kilku kierunkach, więc okolicę dzieli się na małe odcinki; każdy dostaje wosk zgodnie z własnym kierunkiem wzrostu, nieco grubszy niż wosk miękki, z grubym brzegiem do chwycenia. Gdy wosk zastygnie, już się nie lepi, ale jest jeszcze elastyczny, napnij skórę i zerwij szybko pod włos.",
    },
    {
      q: "Jak długo trzymać wosk twardy, zanim się go zerwie?",
      a: "Nie ma jednej liczby, bo każda marka wosku jest inna. Znakiem jest to, że wosk zastygł: nie lepi się już przy dotyku, ale jest jeszcze elastyczny. Zostawiony za długo staje się kruchy, łamie się i trudno go zdjąć.",
    },
    {
      q: "Ile razy można depilować to samo miejsce?",
      a: "Przy wosku miękkim najwyżej dwa przejścia w jednym miejscu. Jeśli zostało kilka włosków, usuń je pęsetą zamiast nakładać wosk jeszcze raz, bo wielokrotne przechodzenie po tym samym miejscu powoduje zaczerwienienie skóry.",
    },
    {
      q: "Dlaczego nigdy nie wolno ponownie zanurzać szpatułki z woskiem?",
      a: "Szpatułka, która dotknęła skóry klientki, po powrocie do pojemnika wnosi do wosku bakterie, a z tego pojemnika korzystają kolejne klientki. Dlatego każde zanurzenie to świeża szpatułka, a wosk, który został nabrany, nigdy nie wraca do pojemnika.",
    },
  ],
  related: ["spa-waxing-hieu-dung", "khi-nao-khong-lam", "rua-tay-gang-tay", "xu-ly-su-co"],
};

export default article;
