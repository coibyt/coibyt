import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/son-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-nakladac-hybryde-krok-po-kroku",
  lesson: "son-gel",
  category: "nail",
  title: "Jak nakładać hybrydę krok po kroku: 10 etapów od przygotowania paznokcia do topu",
  metaTitle: "Jak nakładać hybrydę krok po kroku: 10 etapów, 2–3 tygodnie",
  metaDescription:
    "Jak nakładać hybrydę krok po kroku: kontrola paznokci, skórki na sucho, baza, dwie warstwy koloru, top, czasy w lampie LED i UV oraz przyczyny odchodzenia.",
  keyword: "jak nakładać hybrydę krok po kroku",
  keywords: ["jak nakładać hybrydę żeby nie odchodziła", "jak nakładać hybrydę na paznokcie", "jak prawidłowo nakładać hybrydę", "hybryda odchodzi przy skórkach", "ile utwardzać hybrydę w lampie LED", "dlaczego hybryda się marszczy"],
  excerpt: "Cała rutyna hybrydy dla stylistek i osób robiących ją w domu: dziesięć kroków, czasy utwardzania i drobne błędy w przygotowaniu, przez które zestaw odchodzi po kilku dniach.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-son-gel-cho-khach-tai-salon"),
    alt: "Stylistka paznokci w czarnych rękawiczkach maluje czerwoną hybrydą paznokcie klientki przy marmurowym stoliku w eleganckim salonie",
  },
  takeaways: [
    "Większość odchodzenia bierze się z **przygotowania paznokcia**, przede wszystkim z cienkiej błonki naskórka zostawionej przy skórkach, a nie z buteleczki.",
    "Pracuj na sucho, bez namaczania: paznokieć, który chłonie wodę, puchnie, a potem po pomalowaniu kurczy się i odrywa żel.",
    "Każda warstwa żelu jest **cienka**, nie dotyka skóry i przed utwardzeniem jest zabezpieczona wzdłuż wolnego brzegu.",
    "Utwardzaj przez czas podany przez markę żelu, w lampie, którą ona wskazuje: LED zwykle 30–60 sekund, UV około 2 minut.",
    "Wykonany prawidłowo manicure hybrydowy pozostaje błyszczący przez 2 do 3 tygodni.",
  ],
  intro: [
    "Jak nakładać hybrydę krok po kroku? Na papierze to proste: baza, kolor, top, utwardzenie. A jednak z tą samą buteleczką jedna stylistka odsyła klientkę z paznokciami, które wytrzymują trzy tygodnie, a u innej hybryda odchodzi przy skórkach po czterech dniach. Różnica tkwi w tym, co dzieje się, zanim otworzysz buteleczkę.",
    "Artykuł przeprowadza przez całą rutynę z lekcji VaraaAi Academy „Hybryda: praktyka krok po kroku od A do Z” z kursu dla stylistek paznokci: od chwili, gdy klientka siada, do ostatniej kropli oliwki do skórek, z czasami utwardzania i poprawkami najczęstszych błędów początkujących. Możesz obejrzeć film z lekcji poniżej, a potem przejść przez kroki jeden po drugim.",
  ],
  sections: [
    {
      id: "dlaczego-przygotowanie-paznokcia-decyduje-o-tym-jak-dlugo-tr",
      title: "Dlaczego przygotowanie paznokcia decyduje o tym, jak długo trzyma hybryda",
      blocks: [
        { p: "Żel przywiera do płytki czystej, suchej i lekko zmatowionej. Nie przywiera do skóry, nie przywiera do tłuszczu i słabo przywiera do paznokcia, który dopiero co był namoczony. Te trzy fakty tłumaczą prawie każdy przypadek odchodzenia, na który trafia początkująca stylistka." },
        {
          ul: [
            "**Cienka błonka naskórka na płytce.** U nasady paznokcia zawsze jest cienka, przezroczysta warstwa skóry przyklejona do płytki, trudna do zauważenia gołym okiem. Jeśli ją pomalujesz, hybryda odejdzie w tym miejscu po kilku dniach.",
            "**Paznokieć nasiąknięty wodą.** Namoczony paznokieć puchnie. Po pomalowaniu wysycha i kurczy się, a warstwa żelu nie kurczy się razem z nim. Dlatego przy hybrydzie skórki opracowuje się na sucho, bez namaczania.",
            "**Tłuszcz ze skóry.** Gdy paznokieć jest już przemyty cleanerem, wystarczy jedno dotknięcie palcem, żeby zostawić tłuszcz. Stylistka nie dotyka płytki i przypomina klientce, żeby też jej nie dotykała.",
          ],
        },
        { note: "Jeśli klientka wraca z hybrydą odchodzącą przy skórkach, nie spiesz się ze zmianą marki. Przyjrzyj się jeszcze raz temu, jak usuwasz cienką błonkę naskórka i jak dokładnie najpierw matowisz okolicę skórek.", kind: "tip", title: "Z doświadczenia" },
      ],
    },
    {
      id: "czasy-utwardzania-hybrydy-w-lampie-led-i-uv",
      title: "Czasy utwardzania hybrydy w lampie LED i UV",
      blocks: [
        { p: "Hybryda nie schnie na powietrzu jak zwykły lakier. Twardnieje dopiero wtedy, gdy była pod lampą dość długo i pod lampą takiego typu, jakiego wymaga marka żelu. Poniższe liczby są typowe; właściwa dla twojego żelu jest ta z opakowania." },
        {
          table: {
            head: ["Lampa", "Zwykły czas na warstwę", "Uwaga"],
            rows: [
              ["LED", "30–60 sekund", "Top zwykle wymaga pełnych 60 sekund"],
              ["UV", "Około 2 minut", "Wolniej niż LED, nadal potrzebuje pełnego czasu"],
            ],
          },
        },
        { p: "Niedoutwardzony żel nie jest utwardzony na wylot. Powierzchnia może być twarda, ale warstwa łatwo odchodzi, a nieutwardzony żel pod spodem zwiększa ryzyko alergii. Dłuższe utwardzanie nie wynagradza użycia niewłaściwej lampy." },
        { img: { src: img("ho-den-led-son-gel"), alt: "Dłoń klientki leży płasko w lampie LED do żelu, cztery palce obok siebie w fioletowym świetle", caption: "Najpierw maluj i utwardzaj cztery palce. Kciuki robi się osobno, żeby leżały płasko w lampie." } },
      ],
    },
    {
      id: "dlaczego-hybryda-odchodzi-marszczy-sie-albo-splywa",
      title: "Dlaczego hybryda odchodzi, marszczy się albo spływa",
      blocks: [
        { p: "Prawie każdy problem z manicure hybrydowym wynika z jednego pospiesznie wykonanego kroku. Tabela zbiera te, które początkujące spotykają najczęściej, i krok, któremu warto przyjrzeć się jeszcze raz." },
        {
          table: {
            head: ["Co widzisz", "Zwykła przyczyna", "Poprawka"],
            rows: [
              ["Odchodzenie przy skórkach", "Na płytce została błonka naskórka albo żel dotykał skóry", "Usuń błonkę podczas pracy ze skórkami; przy skórkach zostaw cieniutką, jak włos, szczelinę"],
              ["Odchodzenie na końcówce", "Wolny brzeg nie został zabezpieczony", "Przeciągnij pędzelek po wolnym brzegu przy bazie, kolorze i topie"],
              ["Pomarszczony żel, miękki pod spodem", "Warstwa za gruba, żeby lampa utwardziła ją na wylot", "Maluj cienko; jeśli kolor jest plamisty, dołóż jeszcze jedną cienką warstwę"],
              ["Żel spływa na bok", "Kciuk przechylony w lampie", "Najpierw zrób cztery palce, potem każdy kciuk osobno, leżący płasko"],
              ["Żel nie przywiera, schodzi płatami", "Na paznokciu został połysk, pył albo tłuszcz od dotknięcia", "Zmatów lekko do matu, przemyj cleanerem, potem nie dotykaj płytki palcami"],
            ],
          },
        },
      ],
    },
    {
      id: "bezpieczenstwo-pracy-z-hybryda-alergia-i-tpo",
      title: "Bezpieczeństwo pracy z hybrydą: alergia i TPO",
      blocks: [
        { p: "Pierwsza zasada pracy z żelem brzmi: **nieutwardzony żel nigdy nie dotyka skóry**. Żel na skórze sprawia, że hybryda odchodzi, a powtarzający się kontakt może później prowadzić do alergii, u klientki i u stylistki. Jeśli trochę dostanie się na skórę, zetrzyj go drewnianym patyczkiem, zanim dłoń trafi do lampy; nigdy nie utwardzaj go, żeby potem go oderwać." },
        {
          ul: [
            "Zanim zaczniesz, zapytaj, czy żel kiedykolwiek wywołał u klientki swędzenie, zaczerwienienie albo odklejanie się paznokci. Jeśli tak, może to być objaw alergii i nie należy kontynuować.",
            "Jeśli podczas zabiegu klientka poczuje swędzenie, zaczerwienienie albo obrzęk wokół paznokci, przerwij.",
            "Noś rękawiczki, żeby chronić własną skórę, bo z żelem masz do czynienia każdego dnia pracy.",
            "Zielone lub żółte, pogrubiałe albo kruszące się paznokcie, zaczerwieniona obrzęknięta skóra, ropa albo otwarta rana: nie wykonuj zabiegu i zaproponuj klientce wizytę u lekarza.",
          ],
        },
        { note: "Od 1 września 2025 roku Unia Europejska zakazała TPO w produktach do paznokci. Jeśli pracujesz w Europie, przeczytaj skład żeli, które masz na półce. Przepisy różnią się w zależności od kraju, więc sprawdź te, które obowiązują tam, gdzie pracujesz.", kind: "warn", title: "Sprawdź skład swojego żelu" },
        { p: "Więcej o alergiach na chemikalia w salonie znajdziesz w lekcji [Alergie i chemikalia](lesson:di-ung-hoa-chat) z kursu o higienie i bezpieczeństwie." },
      ],
    },
    {
      id: "pielegnacja-po-hybrydzie-co-powiedziec-klientce",
      title: "Pielęgnacja po hybrydzie: co powiedzieć klientce",
      blocks: [
        { p: "Piękny zestaw w chwili, gdy klientka wstaje z fotela, to tylko połowa pracy. Drugą połową są trzy krótkie rady, dawane podczas masażu oliwką:" },
        { img: { src: img("nho-dau-duong-quanh-mong-sau-khi-son-gel"), alt: "Stylistka paznokci kładzie kroplę złotej oliwki do skórek na skórę u nasady paznokcia pomalowanego czerwoną hybrydą" } },
        {
          ol: [
            "Do zmywania i sprzątania noś rękawiczki.",
            "Codziennie używaj oliwki do skórek wokół paznokci.",
            "Nigdy nie odrywaj hybrydy. Wróć do salonu po 2–3 tygodniach, żeby ją zdjąć i zrobić od nowa.",
          ],
        },
        { img: { src: img("bo-mong-son-gel-do-hoan-thien"), alt: "Obie dłonie klientki z dziesięcioma błyszczącymi czerwonymi paznokciami hybrydowymi i równymi, czystymi liniami przy skórkach", caption: "Gotowy manicure hybrydowy: gładka, szklista powierzchnia, równa linia przy skórkach i brak żelu na skórze." } },
        { p: "Gdy klientka wyjdzie, stół nadal na ciebie czeka. Metalowe narzędzia myje się, dezynfekuje i sterylizuje; jednorazowe rzeczy trafiają do kosza; stół i lampę przeciera się, zanim usiądzie następna klientka. Tę rutynę opisuje lekcja [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "wpisz-manicure-hybrydowy-na-strone-rezerwacji-swojego-salonu",
      title: "Wpisz manicure hybrydowy na stronę rezerwacji swojego salonu",
      blocks: [
        { p: "Gdy rutyna stanie się naturalna, pozwól klientkom rezerwować hybrydę online, zamiast wymieniać wiadomości. W VaraaAi [dodajesz usługę](lesson:dich-vu) z dokładnym czasem, który zajmuje ci jeden zestaw, razem ze sprzątaniem stołu, a potem [tworzysz cennik](lesson:bang-gia), który wyświetlasz w salonie. Oprogramowanie jest bezpłatne dla właścicieli salonów: [zobacz VaraaAi dla salonów](/business)." },
      ],
    },
  ],
  howTo: {
    title: "Jak nakładać hybrydę, krok po kroku",
    id: "jak-nakladac-hybryde-krok-po-kroku",
    after: "dlaczego-przygotowanie-paznokcia-decyduje-o-tym-jak-dlugo-tr",
    lead: "Dziesięć kroków idzie w kolejności filmu z lekcji. Pierwsze sześć to przygotowanie i to tam opłaca się zwolnić.",
    supplies: [
      "Kopytko i cążki, wysterylizowane i wciąż zapakowane w torebkę",
      "Pilnik 180 i delikatna polerka, nowe dla każdej klientki",
      "Bezpyłowe waciki i cleaner do paznokci",
      "Baza, kolor i top żelowy",
      "Lampa LED lub UV takiego typu, jakiego wymaga marka żelu",
      "Drewniane patyczki, oliwka do skórek, rękawiczki",
    ],
    steps: [
      {
        name: "Umyj, zdezynfekuj i sprawdź paznokcie",
        text: "Umyj i zdezynfekuj dłonie swoje i klientki, a potem dokładnie obejrzyj paznokcie i skórę wokół nich. Zielone lub żółte, pogrubiałe albo kruszące się paznokcie, zaczerwieniona obrzęknięta skóra, ropa albo otwarta rana oznaczają brak zabiegu i propozycję wizyty u lekarza. Zapytaj też, czy żel kiedykolwiek wywołał swędzenie, zaczerwienienie albo odklejanie się paznokci.",
      },
      {
        name: "Rozłóż narzędzia",
        text: "Miej wszystko na stole, zanim zaczniesz, żeby nigdy nie musieć wstawać w trakcie zabiegu w rękawiczkach pełnych żelu. Metalowe narzędzia zostają w torebce sterylizacyjnej do tej chwili; pilnik i polerka są nowe dla każdej klientki.",
        image: { src: img("dung-cu-son-gel-can-chuan-bi"), alt: "Narzędzia do hybrydy rozłożone na marmurowym stole: torebka sterylizacyjna z cążkami i kopytkiem, pilnik, polerka, baza, kolor i top, lampa LED, oliwka i rękawiczki" },
      },
      {
        name: "Nadaj paznokciom kształt",
        text: "Trzymaj pilnik pod lekkim kątem pod wolnym brzegiem i piłuj w jednym kierunku, od boku w stronę środka. Nie piłuj w tę i z powrotem: paznokieć się nagrzewa i może zacząć się rozdwajać na warstwy. Wszystkie dziesięć paznokci uformuj równo w kształt, który wybrała klientka.",
      },
      {
        name: "Opracuj skórki na sucho, bez namaczania",
        text: "Trzymaj kopytko pod kątem około 45 stopni i delikatnie odsuń skórę u nasady paznokcia, a potem zeskrob cienką, przezroczystą błonkę, która wciąż przylega do płytki. Cążkami usuń tylko luźny martwy naskórek, biały i suchy. Nigdy nie tnij żywej skóry: głębokie cięcie krwawi i otwiera drogę zakażeniu.",
        image: { src: img("day-da-chan-mong-truoc-khi-son-gel"), alt: "Stylistka paznokci trzyma kopytko pod kątem 45 stopni i delikatnie odsuwa skórki na naturalnym paznokciu klientki", caption: "Kopytko jest ustawione pod kątem i porusza się delikatnie w stronę stawu, bez nacisku na płytkę." },
      },
      {
        name: "Zmatów bardzo lekko",
        text: "Przesuń delikatną polerką po całej płytce tylko tak długo, aż zniknie połysk. Zwróć uwagę na okolicę skórek i obie boczne ścianki, które łatwo pominąć. Nie poleruj mocno: cieńszy paznokieć jest słabszy i boli.",
        image: { src: img("cha-nham-mat-mong-bang-phao-min"), alt: "Stylistka paznokci przyciska płaską stronę białej polerki do naturalnego paznokcia, żeby zdjąć połysk" },
      },
      {
        name: "Oczyść płytkę",
        text: "Zmieć cały pył, a potem dokładnie przetrzyj każdy paznokieć bezpyłowym wacikiem z cleanerem, razem z bokami i wolnym brzegiem. Od tej chwili nikt nie dotyka płytki. Jeśli twój system żelowy zawiera bonder albo primer, nałóż go teraz, dokładnie tak, jak podaje instrukcja marki.",
      },
      {
        name: "Nałóż bardzo cienką bazę",
        text: "Weź na pędzelek bardzo mało żelu. Połóż go pośrodku paznokcia, podsuń blisko skóry, zostawiając szczelinę cienką jak włos, a potem pociągnij prosto w dół do końcówki. Zrób boki, potem przeciągnij pędzelek po wolnym brzegu, żeby go zabezpieczyć. Każdy żel na skórze zetrzyj drewnianym patyczkiem przed utwardzeniem.",
        image: { src: img("son-lop-base-gel-mong"), alt: "Pędzelek z przezroczystą bazą żelową spoczywa pośrodku paznokcia przy skórkach; pomalowana część wygląda na mokrą i błyszczącą, reszta jest jeszcze matowa" },
      },
      {
        name: "Utwardź przez odpowiedni czas",
        text: "Do lampy: LED zwykle 30–60 sekund, UV około 2 minut, i zawsze czas podany na produkcie. Najpierw maluj i utwardzaj cztery palce, potem kciuki osobno, żeby leżały płasko w lampie. Przechylony kciuk sprawia, że żel spływa na bok.",
      },
      {
        name: "Nałóż dwie cienkie warstwy koloru",
        text: "Trzy pociągnięcia na warstwę: środek, lewa strona, prawa strona. Zabezpiecz wolny brzeg i utwardź. Plamista pierwsza warstwa jest normalna, więc nie próbuj jej zakryć grubą: gruby żel marszczy się i nie utwardza na wylot. Drugą warstwę zrób tak samo. Bardzo ciemne lub bardzo jasne odcienie mogą wymagać cienkiej trzeciej warstwy.",
        image: { src: img("son-lop-mau-gel-ba-duong-co"), alt: "Stylistka paznokci prowadzi pasek czerwonego żelu przez środek paznokcia, boki są jeszcze gołe, a przy skórkach zostaje cienka szczelina", caption: "Pierwsze pociągnięcie idzie przez środek; następne dwa pokrywają boki." },
      },
      {
        name: "Zamknij topem i zakończ oliwką",
        text: "Pokryj cały kolor topem, razem z wolnym brzegiem, żeby go zamknąć. Top może być odrobinę grubszy niż warstwy koloru, dla gładkiego, szklistego wykończenia. Utwardzaj przez pełny czas, zwykle 60 sekund w lampie LED. Jeśli top zostawia lepką warstwę, zetrzyj ją cleanerem; top bez przemywania nie wymaga niczego. Na koniec nałóż kroplę oliwki do skórek wokół każdego paznokcia i delikatnie wymasuj.",
        image: { src: img("phu-lop-top-gel-bong"), alt: "Stylistka paznokci nakłada pędzelkiem przezroczysty top na czerwony paznokieć hybrydowy, świeżo pokryty paznokieć błyszczy jak lustro" },
      },
    ],
  },
  faq: [
    {
      q: "Jak długo trzyma hybryda?",
      a: "Nałożony według pełnej rutyny manicure hybrydowy pozostaje błyszczący i nienaruszony przez 2 do 3 tygodni. Do tego czasu paznokieć odrasta i widać bazę, więc klientka wraca do salonu, żeby zdjąć go i zrobić od nowa, zamiast odrywać go w domu.",
    },
    {
      q: "Dlaczego moja hybryda odchodzi przy skórkach po kilku dniach?",
      a: "Najczęstszą przyczyną jest cienka, przezroczysta błonka naskórka pozostawiona na płytce albo żel dotykający skóry podczas nakładania. Żel nie przywiera do skóry. Zeskrob błonkę podczas pracy ze skórkami i podczas malowania zostaw cieniutką, jak włos, szczelinę przy skórkach.",
    },
    {
      q: "Ile utwardzać hybrydę w lampie LED?",
      a: "Zwykle 30–60 sekund na warstwę w lampie LED i około 2 minut w lampie UV. Marki się różnią, więc właściwy czas to ten, który jest wydrukowany na produkcie, w lampie takiego typu, jakiego wymaga marka. Niedoutwardzony żel łatwo odchodzi i częściej wywołuje alergię.",
    },
    {
      q: "Dlaczego moja hybryda się marszczy?",
      a: "Warstwa jest za gruba. Światło lampy nie dociera do żelu pod spodem, więc góra kurczy się i marszczy, a środek zostaje miękki. Maluj cienkie warstwy, a jeśli kolor jest nadal plamisty, dołóż jeszcze jedną cienką warstwę zamiast jednej grubej.",
    },
    {
      q: "Czy przed manicure hybrydowym trzeba namaczać paznokcie?",
      a: "Nie. Paznokieć, który wchłonie wodę, puchnie, a potem po pomalowaniu kurczy się i hybryda łatwo odchodzi. Przy hybrydzie skórki opracowuje się na sucho kopytkiem i cążkami.",
    },
    {
      q: "Czy robienie hybrydy w domu różni się od manicure w salonie?",
      a: "Kroki są dokładnie te same. Gdy robisz ją sama, najbardziej uważaj, żeby nieutwardzony żel nie dotykał skóry, używaj lampy, którą wskazuje marka żelu, i utwardzaj przez pełny czas. Jeśli zauważysz swędzenie, zaczerwienienie lub obrzęk wokół paznokci, przestań używać produktu.",
    },
  ],
  related: ["gel-hieu-dung", "thao-gel", "builder-gel", "ve-sinh-dung-cu"],
};

export default article;
