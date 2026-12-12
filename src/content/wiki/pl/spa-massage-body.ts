import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-body/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "masaz-relaksacyjny-calego-ciala-krok-po-kroku",
  lesson: "spa-massage-body",
  category: "spa",
  title: "Masaż relaksacyjny całego ciała krok po kroku: 13 etapów dla pleców, barków, nóg i ramion",
  metaTitle: "Masaż relaksacyjny całego ciała krok po kroku: 13 etapów",
  metaDescription:
    "Masaż relaksacyjny całego ciała krok po kroku w spa: wywiad, okrywanie, ruchy na plecach, ugniatanie barków, łopatki, nogi, obracanie się, ramiona i sprzątanie.",
  keyword: "masaż relaksacyjny całego ciała krok po kroku",
  keywords: [
    "masaż relaksacyjny ciała",
    "masaż relaksacyjny całego ciała na czym polega",
    "jak zrobić masaż pleców",
    "okrywanie klientki ręcznikiem podczas masażu",
    "masaż nóg w stronę serca",
    "masaż ciała dla początkujących",
  ],
  excerpt: "Podstawowy masaż relaksacyjny pleców, barków, nóg i ramion krok po kroku: jak okrywać każdą część ciała, kierunek ruchów, miejsca, których nigdy się nie uciska, i sześć błędów, które klienci długo pamiętają.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("massage-body-thu-gian-vuot-lung-cho-khach"),
    alt: "Masażystka pochyla się, a jej obie dłonie suną po plecach klientki leżącej na brzuchu pod białym ręcznikiem, obok łukowego okna z widokiem na cyprysy",
  },
  takeaways: [
    "Przez całą sesję obowiązują trzy zasady: **pytaj, zanim zaczniesz pracę**, odkrywaj tylko ten fragment ciała, nad którym pracujesz, i utrzymuj komfortowy nacisk, nigdy bolesny.",
    "Wypompuj olejek na dłonie i ogrzej go; nigdy nie wylewaj go prosto na plecy klientki. Od pierwszego dotyku zawsze trzymaj jedną dłoń na klientce.",
    "Plecy głaszcz od odcinka lędźwiowego w górę **po obu stronach kręgosłupa**, około trzech do pięciu razy, stopniowo zwiększając nacisk. Nigdy nie uciskaj samego kręgosłupa.",
    "Nogi i ramiona: głaszcz w stronę serca, odkrywając jedną nogę lub jedno ramię naraz. Omijaj dół podkolanowy, widoczne żyły i pachę.",
    "Przy napiętym mięśniu zwolnij i zostań w tym miejscu trochę dłużej; nigdy nie naciskaj mocniej, niż klientka uważa za komfortowe.",
  ],
  intro: [
    "Masaż relaksacyjny całego ciała krok po kroku w spa sprowadza się do garstki etapów: ruchów na plecach, ugniatania barków, kółek wokół łopatek, nóg i ramion. To, dzięki czemu klientka pamięta masaż, tkwi w szczegółach wokół tych ruchów: czy dłonie były ciepłe, czy ręcznik był mocno podwinięty i czy padło pytanie o nacisk.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Podstawy masażu ciała krok po kroku” z kursu Spa i pielęgnacja skóry, czyli na masażu relaksacyjnym skupionym na plecach, barkach i nogach. Po lekturze przeprowadzisz całą sesję w trzynastu etapach, okryjesz każdą część ciała i będziesz znać miejsca, których nigdy się nie uciska. Dokładny czas i kolejność zależą od zabiegu w twoim salonie.",
  ],
  sections: [
    {
      id: "trzy-zasady-kazdego-masazu-ciala",
      title: "Trzy zasady każdego masażu ciała",
      blocks: [
        {
          ol: [
            "**Pytaj, zanim zaczniesz pracę.** Zdrowie, leki, alergie, miejsca, których klientka nie chce masować, a potem nacisk w trakcie pracy.",
            "**Odkrywaj tylko ten fragment ciała, nad którym pracujesz.** Reszta ciała zawsze zostaje pod ręcznikiem.",
            "**Komfortowy nacisk, nigdy ból.**",
          ],
        },
        { p: "Gabinet też jest częścią masażu. Musi być ciepły i cichy, bo zimne mięśnie trudno się rozluźniają. Leżanka, podgłówek z otworem na twarz i ręczniki są gotowe, zanim klientka wejdzie." },
        { img: { src: img("phong-massage-chuan-bi-giuong-khan-va-dau"), alt: "Gabinet masażu z kremowymi kamiennymi ścianami i leżanką zaścieloną na biało z podgłówkiem z otworem na twarz, obok mały stolik ze stosem białych ręczników i szklaną butelką olejku z pompką", caption: "Czyste prześcieradła, świeża osłonka na podgłówek, duży ręcznik, wałek i olejek w butelce z pompką." } },
        { p: "Ten artykuł to część praktyczna. Powody każdej zasady, przypadki, w których odmawiasz, i objawy zakrzepu w łydce opisuje [Na czym polega masaż szwedzki i kiedy nie masować](lesson:spa-massage-body-hieu-dung). Przeczytaj go przed pierwszą klientką." },
      ],
    },
    {
      id: "okrywanie-recznikiem-podczas-masazu-technika-dla-kazdej-czes",
      title: "Okrywanie ręcznikiem podczas masażu: technika dla każdej części ciała",
      blocks: [
        { p: "Okrycie zmienia się zależnie od miejsca, nad którym pracujesz, a zasada zostaje ta sama: odkryj tylko tyle, ile trzeba, mocno podwiń brzegi, a po skończeniu przykryj miejsce z powrotem, zanim odkryjesz coś innego." },
        {
          table: {
            head: ["Miejsce", "Jak odkryć"],
            rows: [
              ["Plecy", "Złóż ręcznik do talii, odkryj tylko plecy, mocno podwiń po obu stronach"],
              ["Tył nóg", "Tylko jedna noga, od kostki do tuż nad kolanem. Druga noga zostaje przykryta"],
              ["Obracanie się", "Unieś ręcznik tylko tyle, ile trzeba, przytrzymaj jedną stronę przy leżance, klientka obraca się pod nim"],
              ["Przód nóg", "Jak tył: jedna noga naraz"],
              ["Ramiona", "Odkryj jedno ramię i połóż je na ręczniku. Przykryj je z powrotem, zanim odkryjesz drugie"],
            ],
          },
        },
        { img: { src: img("chi-mo-khan-mot-chan-khi-massage"), alt: "Klientka leży na brzuchu, w całości przykryta białym ręcznikiem, z wyjątkiem jednej nogi odkrytej od kostki do tuż nad kolanem, a dłonie masażystki spoczywają na tej łydce", caption: "Odkryta jest tylko jedna noga; druga noga i reszta ciała zostają pod ręcznikiem." } },
      ],
    },
    {
      id: "gdzie-nigdy-nie-uciskac-a-gdzie-pracowac-delikatnie",
      title: "Gdzie nigdy nie uciskać, a gdzie pracować delikatnie",
      blocks: [
        {
          table: {
            head: ["Miejsce", "Jak pracować"],
            rows: [
              ["Kręgosłup", "Nigdy go nie uciskaj. Pracuj tylko po obu jego stronach"],
              ["Odcinek lędźwiowy nad nerkami", "Tylko lekkie głaskanie, bez uderzania i mocnego oklepywania"],
              ["Kark", "Zawsze lżej niż na plecach. Bez nacisku na przód szyi, bez skręcania, bez trzaskania"],
              ["Dół podkolanowy", "Omijaj"],
              ["Widoczne żyły na nogach", "Nie uciskaj ich"],
              ["Kość piszczelowa", "Nie uciskaj jej"],
              ["Wewnętrzna strona uda, pacha", "Omijaj"],
            ],
          },
        },
        { note: "Jeśli jedna łydka jest opuchnięta, czerwona i ciepła, nie masuj i poradź klientce, żeby od razu poszła do lekarza. Skręcanie lub trzaskanie szyi klientki nie ma miejsca w masażu relaksacyjnym. Przepisy i nazwy zawodów dotyczące masażu różnią się w zależności od kraju; ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Granice masażu relaksacyjnego" },
      ],
    },
    {
      id: "szesc-bledow-ktore-klientki-dlugo-pamietaja",
      title: "Sześć błędów, które klientki długo pamiętają",
      blocks: [
        {
          table: {
            head: ["Błąd", "Zrób zamiast tego"],
            rows: [
              ["Wylewanie zimnego olejku prosto na plecy", "Wypompuj olejek na dłonie i ogrzej go, zanim dotkniesz"],
              ["Gwałtowne unoszenie obu dłoni i kładzenie ich z powrotem", "Zawsze trzymaj jedną dłoń na klientce przy zmianie ruchu"],
              ["Odkrywanie więcej niż miejsca, nad którym pracujesz", "Odkryj tylko tyle, ile trzeba, i mocno podwiń brzegi"],
              ["Uciskanie kręgosłupa", "Pracuj tylko po obu jego stronach"],
              ["Ciągłe rozmawianie, gdy klientka chce odpocząć", "Zapytaj o to, o co trzeba, a potem pozwól jej odpoczywać"],
              ["Zapominanie o pytaniu o nacisk", "Zapytaj po pierwszych ruchach na plecach i jeszcze raz przy ugniataniu barków"],
            ],
          },
        },
        { p: "Unikaj tych sześciu, a klientka od razu uzna cię za prawdziwego profesjonalistę." },
      ],
    },
    {
      id: "po-masazu-zalecenia-i-notatki-na-nastepny-raz",
      title: "Po masażu: zalecenia i notatki na następny raz",
      blocks: [
        { p: "Zalecenia po masażu są krótkie i szczere: następnego dnia może pojawić się lekka tkliwość, zwłaszcza po mocnym nacisku. Prawdziwy ból lub siniaki klientka powinna zgłosić salonowi." },
        { p: "Zanim posprzątasz gabinet, zanotuj trzy rzeczy: nacisk, który lubi klientka, miejsca do ominięcia i użyty olejek. W VaraaAi wpisujesz je w notatkach wewnętrznych klientki na [liście klientów](lesson:khach-hang). Kolejną wizytę możesz zarezerwować, gdy klientka jeszcze jest przy recepcji, od razu w [kalendarzu wizyt](lesson:lich-hen) salonu." },
      ],
    },
  ],
  howTo: {
    title: "Etapy masażu ciała po kolei",
    id: "etapy-masazu-ciala-po-kolei",
    after: "trzy-zasady-kazdego-masazu-ciala",
    lead: "Trzynaście etapów idzie w kolejności z filmu w lekcji: najpierw klientka leży na brzuchu na plecy, barki i nogi, a potem obraca się na ramiona i barki.",
    supplies: [
      "Leżanka do masażu z regulowaną wysokością i podgłówkiem z otworem na twarz",
      "Czyste prześcieradła, świeża osłonka na podgłówek, duży ręcznik i wałek",
      "Olejek do masażu w butelce z pompką",
      "Karta konsultacji",
      "Woda do picia dla klientki po masażu",
      "Zamykany kosz na pranie i środek do dezynfekcji powierzchni",
    ],
    steps: [
      {
        name: "Przygotuj gabinet",
        text: "Zadbaj, żeby w gabinecie było ciepło i cicho. Przetrzyj i zdezynfekuj leżankę i podgłówek, rozłóż czyste prześcieradła i świeżą osłonkę na podgłówek oraz przygotuj duży ręcznik i wałek. Ustaw wysokość leżanki tak, żeby można było pracować bez schylania się.",
        image: { src: img("lau-khu-khuan-giuong-massage"), alt: "Masażystka w czarnych rękawiczkach przeciera leżankę ręcznikiem papierowym i środkiem ze spryskiwacza, a za nią koleżanka wyciąga świeżą rolkę papieru na leżankę" },
      },
      {
        name: "Przeprowadź wywiad przed rozpoczęciem",
        text: "Zapytaj o zdrowie, leki, alergie na olejki i orzechy, niedawne urazy lub operacje oraz miejsca, których klientka nie chce masować. Żylaków nigdy się nie uciska; jeśli jedna łydka jest opuchnięta, czerwona i ciepła, nie masuj i poradź jej, żeby od razu poszła do lekarza. Potem wyjaśnij, jak będzie okryta, jaki będzie nacisk i że w każdej chwili może poprosić o przerwanie masażu.",
      },
      {
        name: "Pozwól klientce rozebrać się samej",
        text: "Wyjdź z gabinetu. Poproś klientkę, żeby położyła się na brzuchu z twarzą w otworze podgłówka i dużym ręcznikiem do ramion; może zostać w bieliźnie. Zapukaj i poczekaj na odpowiedź, zanim wrócisz. Umyj ręce mydłem, osusz je i rozgrzej je, pocierając.",
      },
      {
        name: "Okryj klientkę, odkrywając tylko plecy",
        text: "Złóż ręcznik do talii i mocno podwiń go po obu stronach. Jeśli klientka woli, połóż mały wałek pod kostkami dla wygody. Zapytaj, czy jest jej ciepło, bo mięśnie trudno się rozluźniają, gdy ciało marznie.",
      },
      {
        name: "Weź olejek i wykonaj pierwszy dotyk",
        text: "Wypompuj odrobinę olejku na dłonie i ogrzej go; nigdy nie wylewaj go prosto na plecy klientki. Połóż obie dłonie bardzo lekko na jej plecach i na chwilę znieruchom. Od tej chwili, ilekroć zmieniasz ruch, trzymaj jedną dłoń na klientce.",
        image: { src: img("dat-hai-tay-len-lung-khach-truoc-khi-vuot"), alt: "Masażystka kładzie obie dłonie lekko na środku pleców klientki leżącej na brzuchu z twarzą w podgłówku, biały ręcznik przykrywa ją od talii", caption: "Pierwszy dotyk: obie dłonie spoczywają lekko i na chwilę pozostają w bezruchu." },
      },
      {
        name: "Wykonaj głaskanie pleców",
        text: "Obie dłonie suną od odcinka lędźwiowego w górę po obu stronach kręgosłupa do barków, na boki i lekko z powrotem w dół. Pracuj powoli, około trzech do pięciu razy, stopniowo zwiększając nacisk, żeby mięśnie się rozgrzały, zanim przejdziesz głębiej. Stań z jedną stopą z przodu, a drugą z tyłu, wykorzystuj ciężar ciała i trzymaj proste plecy. Potem zapytaj, czy nacisk jest dobry.",
      },
      {
        name: "Ugnieć barki i pogłaszcz kark",
        text: "Mięsień na szczycie barków, między szyją a ramieniem, jest zwykle najbardziej napięty. Delikatnie unieś go między kciukiem a palcami i ugniataj powoli i równo, bez mocnego ściskania i szczypania, i jeszcze raz zapytaj o nacisk. Na karku głaszcz lekko opuszkami palców od linii włosów w dół do barków, po obu stronach kręgosłupa szyjnego, lżej niż na plecach. Bez nacisku na przód szyi i nigdy nie skręcaj ani nie trzaskaj szyi klientki.",
        image: { src: img("nhao-co-vai-khi-massage-body"), alt: "Dłonie masażystki delikatnie chwytają mięsień między szyją a barkiem klientki leżącej na brzuchu, z odkrytymi plecami i ręcznikiem okrywającym ją od talii", caption: "Ugniatanie szczytu barków: unoś delikatnie i powoli, bez ściskania i szczypania." },
      },
      {
        name: "Kółka kciukami wokół łopatek i obok kręgosłupa",
        text: "Wykonuj małe kółka kciukami wokół łopatek i wzdłuż obu stron kręgosłupa, nigdy na samym kręgosłupie. Nad okolicą nerek w odcinku lędźwiowym używaj tylko lekkiego głaskania. Przy napiętym miejscu zwolnij i zostań trochę dłużej, bez naciskania mocniej, niż klientka uważa za komfortowe. Zakończ lekkim oklepywaniem, jeśli klientka to lubi, i kilkoma długimi pociągnięciami, a potem z powrotem przykryj plecy.",
        image: { src: img("xoa-vong-quanh-xuong-ba-vai"), alt: "Widok z góry: dwie dłonie masażystki spoczywają wokół łopatek na plecach klientki leżącej na brzuchu, po obu stronach kręgosłupa" },
      },
      {
        name: "Wymasuj tył nóg",
        text: "Odkryj tylko jedną nogę, od kostki do tuż nad kolanem, mocno podwijając ręcznik. Głaszcz od kostki w górę w stronę kolana, czyli w stronę serca, a potem delikatnie ugniataj łydkę, obie dłonie na zmianę unoszą mięsień i go puszczają. Omijaj dół podkolanowy i nie uciskaj widocznych żył. Przykryj nogę z powrotem, zanim odkryjesz drugą.",
        image: { src: img("vuot-bap-chan-tu-co-chan-len-goi"), alt: "Zbliżenie: dwie dłonie masażystki obejmują łydkę klientki leżącej na brzuchu i głaszczą od kostki w stronę kolana, a biały ręcznik jest mocno owinięty nad kolanem", caption: "Głaszcz od kostki do kolana, w stronę serca." },
      },
      {
        name: "Pomóż klientce się obrócić",
        text: "Unieś ręcznik tylko tyle, ile trzeba, mocno przytrzymując jedną stronę przy leżance, i patrz w stronę twarzy klientki. Poproś, żeby obróciła się na plecy pod ręcznikiem, tak żeby przez cały czas była przykryta. Połóż wałek pod jej kolana, jeśli lubi. Jeśli zabieg obejmuje przód nóg, pracuj tak jak na tyle: jedna noga naraz, od kostki do kolana, bez nacisku na kość piszczelową, i omijaj wewnętrzną stronę uda.",
      },
      {
        name: "Wymasuj ramiona i barki",
        text: "Odkryj jedno ramię klientki i połóż je na ręczniku. Jedną dłonią lekko przytrzymaj nadgarstek, a drugą głaszcz od nadgarstka w górę do łokcia, w stronę serca, omijając pachę. Przykryj je z powrotem i zrób drugie ramię. Potem przejdź do wezgłowia leżanki, połóż obie dłonie na jej barkach i delikatnie dociśnij w dół na kilka oddechów.",
        image: { src: img("vuot-canh-tay-tu-co-tay-len-khuyu"), alt: "Klientka leży na plecach, przykryta białym ręcznikiem do obojczyków, z jednym ramieniem wyłożonym na wierzch, a masażystka podtrzymuje jej nadgarstek i głaszcze przedramię" },
      },
      {
        name: "Zakończ masaż",
        text: "Zostaw dłonie w bezruchu na jej barkach na chwilę, a potem łagodnie powiedz, że masaż dobiegł końca. Wyjdź, żeby klientka mogła powoli usiąść i się ubrać. Podaj szklankę wody, zapytaj, jak się czuje, i wspomnij, że następnego dnia możliwa jest lekka tkliwość, a prawdziwy ból lub siniaki trzeba zgłosić salonowi. Zanotuj nacisk, który lubi, miejsca do ominięcia i użyty olejek.",
      },
      {
        name: "Posprzątaj",
        text: "Wrzuć prześcieradła, ręczniki i osłonkę na podgłówek do zamykanego kosza na pranie. Przetrzyj i zdezynfekuj leżankę i podgłówek, przetrzyj butelkę z olejkiem, a potem [umyj ręce](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Jakie są etapy masażu relaksacyjnego ciała?",
      a: "Przygotuj gabinet i leżankę, przeprowadź wywiad, pozwól klientce się rozebrać i położyć na brzuchu, okryj tak, żeby odkryte były tylko plecy, weź olejek, wykonaj głaskanie pleców, ugnieć barki i pogłaszcz kark, rób kółka kciukami wokół łopatek, wymasuj tył nóg, pomóż się obrócić, wymasuj ramiona i barki, a potem zakończ i posprzątaj. Dokładny czas i kolejność zależą od zabiegu w danym salonie.",
    },
    {
      q: "W którą stronę głaszcze się plecy w masażu pleców?",
      a: "Obie dłonie suną od odcinka lędźwiowego w górę po obu stronach kręgosłupa do barków, na boki i lekko z powrotem w dół. Pracuj powoli, około trzech do pięciu razy, stopniowo zwiększając nacisk, żeby mięśnie się rozgrzały. Nigdy nie uciskaj samego kręgosłupa, a nad okolicą nerek w odcinku lędźwiowym używaj tylko lekkiego głaskania.",
    },
    {
      q: "Czy nogi i ramiona masuje się w górę, czy w dół?",
      a: "W stronę serca: na nogach od kostki do kolana, na ramionach od nadgarstka do łokcia. Na nogach omijaj dół podkolanowy i nie uciskaj widocznych żył ani kości piszczelowej. Na ramionach omijaj pachę.",
    },
    {
      q: "Czy na napiętym, zwęzłym mięśniu trzeba naciskać mocniej?",
      a: "Nie. Przy napiętym miejscu masażysta zwalnia i zostaje trochę dłużej, ale nie naciska mocniej, niż klientka uważa za komfortowe. W masażu relaksacyjnym nacisk jest komfortowy, nigdy bolesny.",
    },
    {
      q: "Jak prawidłowo okrywać klientkę podczas masażu ciała?",
      a: "Klientka leży pod dużym ręcznikiem i odkryte jest tylko to miejsce, nad którym się pracuje. Przy plecach ręcznik składa się do talii i mocno podwija po obu stronach; przy nogach odkrywa się jedną nogę naraz, od kostki do tuż nad kolanem. Gdy klientka się obraca, ręcznik unosi się tylko tyle, żeby mogła obrócić się pod nim, cały czas pozostając przykryta.",
    },
    {
      q: "Czy to normalne, że po masażu ciała boli?",
      a: "Następnego dnia może pojawić się lekka tkliwość, zwłaszcza po mocnym nacisku. Prawdziwy ból lub siniaki należy zgłosić salonowi, w którym wykonano masaż.",
    },
  ],
  related: ["spa-massage-body-hieu-dung", "spa-massage-mat", "spa-tay-chan", "rua-tay-gang-tay"],
};

export default article;
