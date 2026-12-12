import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-facial/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "oczyszczanie-twarzy-krok-po-kroku",
  lesson: "spa-facial",
  category: "spa",
  title: "Oczyszczanie twarzy krok po kroku: 14 etapów podstawowego zabiegu, od demakijażu po krem z filtrem",
  metaTitle: "Oczyszczanie twarzy krok po kroku: 14 etapów zabiegu",
  metaDescription:
    "Oczyszczanie twarzy krok po kroku: leżanka i wózek, demakijaż oczu, drugie mycie, ocena skóry, peeling, ciepły ręcznik, maska, krem, zalecenia i sprzątanie.",
  keyword: "oczyszczanie twarzy krok po kroku",
  keywords: [
    "oczyszczanie twarzy krok po kroku u kosmetyczki",
    "podstawowy zabieg na twarz",
    "prawidłowe oczyszczanie twarzy krok po kroku",
    "oczyszczanie manualne twarzy krok po kroku",
    "jak zmyć makijaż oczu u kosmetyczki",
    "czego nie robić po zabiegu na twarz",
  ],
  excerpt: "Podstawowy zabieg na twarz od początku do końca: czternaście etapów, od przetarcia leżanki po wpis do karty klientki, z momentami, w których trzeba działać delikatniej, pominąć etap albo przerwać.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-dap-mat-na-cham-soc-da-mat-tai-spa"),
    alt: "Kosmetyczka w kremowej tunice trzyma miseczkę i pędzel i nakłada maskę klientce, która leży z wacikami na oczach w gabinecie spa z łukowymi oknami",
  },
  takeaways: [
    "Rozłóż wszystko na wózku **zanim klientka się położy**, w kolejności użycia, żeby nigdy nie zostawiać jej leżącej, gdy czegoś szukasz.",
    "Makijaż oczu: przyłóż wacik do zamkniętej powieki na kilka sekund, a potem zbierz makijaż delikatnym ruchem w dół. Bez pocierania, bez naciągania skóry, bez produktu w oku.",
    "Po drugim myciu szybko obejrzyj skórę i porównaj ją z kartą konsultacji. Jeśli coś cię niepokoi, przerwij zabieg.",
    "Każdy produkt zostaje na skórze tyle, ile podaje producent. Jeśli klientka czuje pieczenie albo skóra szybko się czerwieni, zmyj preparat od razu.",
    "Ekstrakcja **tylko po przeszkoleniu** i tylko jeśli salon na nią pozwala. Jeśli nie, pomiń ten etap i zanotuj to w karcie.",
  ],
  intro: [
    "Oczyszczanie twarzy krok po kroku wygląda w każdym salonie podobnie: demakijaż, mycie, peeling, maska, krem. Różnica tkwi w tym, jak wykonujesz każdy etap: jak lekki jest dotyk, jak długo preparat zostaje na skórze i kiedy dany etap się pomija. Sprawny zabieg, w którym klientka nie leży i nie czeka, zaczyna się od wózka przygotowanego, zanim ona wejdzie do gabinetu.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Podstawowy zabieg na twarz krok po kroku” z kursu Spa i pielęgnacja skóry. Lekcja pokazuje zabieg na klientce ze skórą mieszaną, lekko odwodnioną. Po lekturze wykonasz cały podstawowy zabieg w czternastu etapach, będziesz wiedzieć, gdzie pracować delikatnie, i uporządkujesz stanowisko oraz uzupełnisz kartę klientki po jej wyjściu.",
  ],
  sections: [
    {
      id: "zanim-klientka-sie-polozy-lezanka-wozek-i-gabinet",
      title: "Zanim klientka się położy: leżanka, wózek i gabinet",
      blocks: [
        { p: "W trakcie zabiegu na twarz twoje dłonie prawie nie odrywają się od twarzy klientki. Za każdym razem, gdy odwracasz się do szafki czy szuflady, klientka leży i czeka, a ty dotykasz rzeczy, które mogą nie być czyste. Dlatego całe przygotowanie kończysz, zanim klientka wejdzie." },
        { img: { src: img("giuong-spa-va-xe-day-chuan-bi-truoc-khi-facial"), alt: "Leżanka kosmetyczna zaścielona czystą białą pościelą i ręcznikami w kremowym kamiennym gabinecie, obok wózek z kamiennym blatem z miseczkami, pędzlami, drewnianymi szpatułkami i butelkami kosmetyków", caption: "Świeża pościel i ręczniki na leżance; waciki, miseczki, pędzle, szpatułki i kosmetyki rozłożone na wózku." } },
        { note: "Rozłóż wózek w kolejności użycia: najpierw płyn do demakijażu, na końcu krem z filtrem. Klientka nie czeka, a ty w trakcie zabiegu nie dotykasz szafek ani szuflad.", kind: "tip", title: "Z praktyki zawodowej" },
        { p: "Kosmetyki na wózku to te, które wybierasz po analizie skóry i wywiadzie, a nie stały zestaw dla każdej klientki. Jeśli przed startem chcesz zrozumieć, dlaczego etapy idą właśnie w tej kolejności, przeczytaj [Na czym polega oczyszczanie twarzy i po co jest każdy etap](lesson:spa-facial-hieu-dung)." },
      ],
    },
    {
      id: "kiedy-dzialac-delikatniej-pominac-etap-albo-przerwac-zabieg",
      title: "Kiedy działać delikatniej, pominąć etap albo przerwać zabieg",
      blocks: [
        { p: "Czternaście etapów to rama. To skóra klientki decyduje, czy przejdziesz przez wszystkie, czy część pominiesz. W tabeli zebrano sytuacje wymienione w lekcji." },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Podczas oceny skóry widać zaczerwienienie, bolesność, uszkodzoną skórę albo cokolwiek niepokojącego", "Przerwij i sprawdź lekcję [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)"],
              ["Podczas peelingu klientka czuje pieczenie albo skóra szybko się czerwieni", "Od razu zmyj preparat, nie czekaj do końca czasu"],
              ["Skóra wrażliwa lub zaczerwieniona", "Pomiń ciepły ręcznik i parę"],
              ["Nie masz przeszkolenia w ekstrakcji", "Pomiń ten etap i zanotuj to w karcie dla osoby z uprawnieniami"],
              ["Jakieś miejsce jest bardzo czerwone po zdjęciu maski", "Zanotuj to i wybierz bardzo łagodny krem nawilżający"],
              ["Skóra reaguje w trakcie zabiegu", "Postępuj według lekcji [Incydenty w salonie](lesson:xu-ly-su-co)"],
            ],
          },
        },
        { note: "Ekstrakcję wykonuj tylko wtedy, gdy masz przeszkolenie i pozwalają na to przepisy tam, gdzie pracujesz; ekstraktory muszą być wysterylizowane. Przepisy różnią się w zależności od kraju. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "O ekstrakcji" },
      ],
    },
    {
      id: "drobne-bledy-ktore-czesto-zdarzaja-sie-przy-oczyszczaniu-twa",
      title: "Drobne błędy, które często zdarzają się przy oczyszczaniu twarzy",
      blocks: [
        { p: "Większość błędów w oczyszczaniu twarzy nie ma nic wspólnego z kosmetykami. Biorą się z kilku nawyków, które wyrabia się, żeby oszczędzić czas." },
        {
          table: {
            head: ["Błąd", "Dlaczego nie", "Zrób zamiast tego"],
            rows: [
              ["Pocieranie wacikiem w tę i z powrotem po oku", "Skóra wokół oka jest bardzo cienka", "Przyłóż wacik na kilka sekund, żeby zmiękczyć tusz, a potem zbierz makijaż delikatnym ruchem w dół"],
              ["Kładzenie ciepłego ręcznika bez sprawdzenia", "Może być gorący, a nie ciepły", "Najpierw sprawdź go na własnym nadgarstku"],
              ["Zanurzanie palca w słoiczku z kremem", "Cały słoiczek zostaje zanieczyszczony dla kolejnych klientek", "Weź czystą szpatułkę i połóż krem na wierzchu dłoni"],
              ["Wyciskanie paznokciami aż do skutku", "Uszkadza skórę i zostawia ślady", "Owiń opuszki palców chusteczką, naciskaj bardzo delikatnie, a to, co nie wychodzi, zostaw"],
              ["Zdejmowanie maski w pośpiechu", "Maska zostaje przy linii włosów, pod brodą i obok nosa", "Zdejmuj strefa po strefie ciepłymi gąbkami, a potem sprawdź te trzy miejsca"],
              ["Zostawianie klientki samej na długo, gdy maska działa", "Nikt nie obserwuje skóry ani klientki", "Zostań w gabinecie; możesz delikatnie masować jej dłonie lub ramiona"],
            ],
          },
        },
      ],
    },
    {
      id: "czego-nie-robic-po-zabiegu-na-twarz-i-umowienie-kolejnej-wiz",
      title: "Czego nie robić po zabiegu na twarz i umówienie kolejnej wizyty",
      blocks: [
        { p: "Pomóż klientce powoli usiąść, a zanim wyjdzie z gabinetu, podaj jej cztery krótkie zalecenia:" },
        {
          ol: [
            "Przez kilka następnych dni nie rób peelingu w domu.",
            "Unikaj słońca.",
            "Codziennie rano nakładaj krem z filtrem.",
            "Jeśli zaczerwienienie, pieczenie lub swędzenie nie ustępuje, od razu skontaktuj się z salonem.",
          ],
        },
        { p: "Kolejną wizytę umów przy recepcji, gdy klientka jeszcze jest w salonie. W VaraaAi otwierasz [kalendarz wizyt](lesson:lich-hen) i kilkoma dotknięciami rezerwujesz dla niej termin, więc nie musi pamiętać, żeby napisać do ciebie później." },
        { img: { src: img("dat-lich-cham-soc-da-lan-sau-tai-quay"), alt: "Kosmetyczka z tabletem stoi przy kremowej kamiennej recepcji i uśmiechnięta rozmawia z blondwłosą klientką w kremowym swetrze", caption: "Umów kolejną wizytę, gdy klientka jeszcze stoi przy recepcji." } },
      ],
    },
    {
      id: "uzupelnij-karte-klientki-uzyte-produkty-i-reakcja-skory",
      title: "Uzupełnij kartę klientki: użyte produkty i reakcja skóry",
      blocks: [
        { p: "Ostatnie zadanie w trakcie zabiegu to kilka linijek notatek: jakich produktów użyto dziś, jak zareagowała skóra i jakie padły zalecenia. Podczas następnej wizyty ty albo ktoś z zespołu otworzy te notatki i będzie wiedzieć, co powtórzyć, a czego unikać." },
        { p: "W VaraaAi te linijki wpisujesz w notatkach wewnętrznych przy każdej klientce na [liście klientów](lesson:khach-hang)." },
      ],
    },
  ],
  howTo: {
    title: "Oczyszczanie twarzy krok po kroku: 14 etapów po kolei",
    id: "oczyszczanie-twarzy-krok-po-kroku-14-etapow-po-kolei",
    after: "zanim-klientka-sie-polozy-lezanka-wozek-i-gabinet",
    lead: "Czternaście etapów idzie w kolejności z filmu w lekcji. Czas działania każdego produktu na skórze zawsze zależy od instrukcji producenta.",
    supplies: [
      "Czysta pościel, ręczniki i opaska na włosy dla nowej klientki",
      "Waciki, gąbki kosmetyczne, miseczki, pędzle i szpatułki do kremu",
      "Płyn do demakijażu, preparat myjący, peeling, maska, tonik, krem nawilżający i krem z filtrem dobrane po analizie skóry",
      "Ciepłe ręczniki albo parownica z wodą",
      "Lampa z lupą",
      "Rękawiczki i miękkie chusteczki; ekstraktory nadal w woreczku sterylizacyjnym, jeśli możesz wykonywać ten etap",
    ],
    steps: [
      {
        name: "Przygotuj leżankę i wózek",
        text: "Przetrzyj i zdezynfekuj leżankę, a potem połóż świeżą pościel, ręczniki i opaskę dla nowej klientki. Na wózku rozłóż waciki, ręczniki, miseczki, pędzle, szpatułki i wybrane kosmetyki. Sprawdź, czy w parownicy jest woda, czy ciepłe ręczniki są gotowe i czy w gabinecie jest dość ciepło.",
      },
      {
        name: "Ułóż klientkę i umyj ręce",
        text: "Klientka leży na plecach pod ręcznikiem i kocem, widać tylko twarz, szyję i ramiona, a opaska odgarnia włosy. Zapytaj, czy jest jej ciepło i czy poduszka jest dobrze ustawiona. Jeśli nosi soczewki kontaktowe, poproś, żeby je zdjęła, zanim zaczniesz pracować przy oczach. Potem umyj ręce mydłem i osusz je, tak jak w lekcji [Mycie rąk i rękawiczki](lesson:rua-tay-gang-tay).",
      },
      {
        name: "Zmyj makijaż oczu i ust, a potem twarzy",
        text: "Zacznij od oczu: przyłóż na kilka sekund do zamkniętej powieki wacik nasączony płynem do demakijażu, żeby tusz zmiękł, a potem zbierz go delikatnym ruchem w dół. Nie pocieraj, nie naciągaj skóry i nie dopuść, żeby produkt dostał się do oka. Następnie bardzo delikatnie przetrzyj usta i dopiero potem zmyj makijaż z całej twarzy.",
      },
      {
        name: "Umyj twarz po raz drugi",
        text: "Weź preparat myjący na dłonie, ogrzej go, a potem nakładaj na twarz i szyję małymi kółkami, od brody przez policzki w górę do czoła. Naciskaj lekko i równomiernie, obiema dłońmi lustrzanie, z dala od oczu. Zmywaj ciepłymi, wilgotnymi gąbkami, aż na skórze nie zostanie żaden preparat.",
        image: { src: img("rua-mat-lan-hai-bang-vong-tron-nho"), alt: "Widok z góry: dwie dłonie kosmetyczki rozprowadzają preparat myjący po obu policzkach klientki w białej opasce", caption: "Obie dłonie pracują lustrzanie, małymi kółkami, z lekkim i równym naciskiem." },
      },
      {
        name: "Szybko obejrzyj skórę pod lampą z lupą",
        text: "Na świeżo umytej skórze rzuć okiem pod lampą z lupą i porównaj z kartą konsultacji: czy coś się zmieniło, czy dziś widać zaczerwienienie, bolesność albo uszkodzoną skórę? Jak sprawdzić każdą strefę, opisuje lekcja [Jak wykonać analizę skóry](lesson:spa-soi-da). Jeśli coś cię niepokoi, zatrzymaj się tutaj.",
        image: { src: img("soi-da-nhanh-duoi-den-lup"), alt: "Kosmetyczka pochyla się, żeby obejrzeć policzek klientki przez okrągłą lampę z lupą i białym światłem; klientka leży na leżance z wacikami na oczach" },
      },
      {
        name: "Zrób peeling",
        text: "Rodzaj wybierz na podstawie oceny skóry; dla lekko odwodnionej skóry z lekcji oznacza to peeling łagodny. Połóż waciki na oczy i nałóż pędzlem cienką warstwę, omijając oczy i usta. Zostaw dokładnie na tyle, ile podaje producent, i przez cały czas obserwuj skórę. Jeśli klientka czuje pieczenie albo skóra szybko się czerwieni, zmyj preparat od razu. Potem spłucz ciepłymi gąbkami.",
      },
      {
        name: "Ogrzej skórę ręcznikiem albo parą",
        text: "Sprawdź ciepło ręcznika na własnym nadgarstku, potem połóż go na twarzy klientki, zostawiając wolny nos i usta, żeby mogła swobodnie oddychać, i przytrzymaj krótko. Jeśli używasz pary, ustaw parownicę dość daleko od twarzy i trzymaj parę tylko chwilę. Skóra wrażliwa lub zaczerwieniona: pomiń ten etap.",
        image: { src: img("dap-khan-am-len-mat-chua-mui-mieng"), alt: "Klientka leży na leżance z ciepłym białym ręcznikiem owiniętym wokół czoła i boków twarzy, a dłonie kosmetyczki lekko go przytrzymują na policzkach", caption: "Ręcznik jest ciepły, nie gorący, i nigdy nie zasłania nosa ani ust." },
      },
      {
        name: "Wykonaj ekstrakcję, tylko jeśli ci wolno",
        text: "Załóż rękawiczki, owiń miękką chusteczką opuszki dwóch palców i bardzo delikatnie naciśnij po obu stronach zaskórnika. Jeśli wyjdzie, dobrze; jeśli nie, zostaw. Żadnych paznokci, żadnego mocnego wyciskania, a całość ma być krótka. Potem przetrzyj miejsce preparatem łagodzącym, zgodnie z zaleceniem producenta. Każdy ekstraktor musi być wysterylizowany i wyjęty z zamkniętego woreczka. Jeśli nie masz przeszkolenia, pomiń ten etap i zanotuj to w karcie.",
        image: { src: img("lay-nhan-mun-bang-khan-giay-va-gang-tay"), alt: "Dwie dłonie w czarnych rękawiczkach, z opuszkami owiniętymi białą chusteczką, delikatnie naciskają po obu stronach zmiany na brodzie klientki z zamkniętymi oczami" },
      },
      {
        name: "Nałóż maskę dobraną do skóry",
        text: "Rozprowadź ją pędzlem równomiernie od szyi w górę, na brodę, policzki, nos i czoło, omijając oczy, nozdrza i usta. Zostaw na czas podany przez producenta. W tym czasie możesz delikatnie masować dłonie lub ramiona klientki i nie zostawiaj jej samej na zbyt długo.",
      },
      {
        name: "Zdejmij maskę ciepłymi gąbkami",
        text: "Zdejmuj ją delikatnie, strefa po strefie, ciepłymi, wilgotnymi gąbkami, bez mocnego pocierania. Sprawdź linię włosów, okolicę pod brodą i miejsce obok nosa, gdzie często zostają resztki maski. Potem jeszcze raz przyjrzyj się skórze: zanotuj miejsca, które bardzo się zaczerwieniły, i wybierz bardzo łagodny krem nawilżający.",
        image: { src: img("go-mat-na-bang-mut-am"), alt: "Kosmetyczka zmywa okrągłą gąbką zieloną maskę z glinki z twarzy klientki; jedna połowa twarzy jest już czysta, a druga jeszcze pokryta" },
      },
      {
        name: "Nałóż tonik",
        text: "Nasącz wacik tonikiem i delikatnie przetrzyj całą twarz. To krótki etap, bez naciskania i pocierania.",
      },
      {
        name: "Nałóż krem nawilżający i krem z filtrem",
        text: "Weź krem ze słoiczka czystą szpatułką i połóż go na wierzchu dłoni; palce nigdy nie trafiają do słoiczka. Nakładaj lekkimi ruchami, w górę i na zewnątrz. W ciągu dnia krem z filtrem to ostatni etap.",
        image: { src: img("thoa-kem-duong-am-vuot-len-va-ra-ngoai"), alt: "Dłonie kosmetyczki rozprowadzają krem nawilżający po obu policzkach klientki ruchami w górę i na zewnątrz, a klientka odpoczywa z zamkniętymi oczami", caption: "Lekkie ruchy, w górę i na zewnątrz." },
      },
      {
        name: "Podaj zalecenia i umów kolejną wizytę",
        text: "Pomóż klientce powoli usiąść. Poradź jej, żeby przez kilka dni nie robiła peelingu w domu, unikała słońca, codziennie rano nakładała krem z filtrem i od razu skontaktowała się z salonem, jeśli zaczerwienienie, pieczenie lub swędzenie nie mija. Potem umów kolejną wizytę przy recepcji.",
      },
      {
        name: "Posprzątaj, uzupełnij kartę i umyj ręce",
        text: "Załóż rękawiczki. Ręczniki, opaskę i pościel wrzuć do zamykanego kosza na pranie; waciki, chusteczki i jednorazowe szpatułki do zamykanego kosza na odpady. Pędzle i miseczki umyj i zdezynfekuj; ekstraktory oddaj do umycia i sterylizacji, tak jak w lekcji [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu). Na koniec zapisz w karcie klientki użyte produkty, reakcję skóry i udzielone zalecenia, a potem umyj ręce.",
        image: { src: img("don-dep-sau-buoi-cham-soc-da-mat"), alt: "Kosmetyczka w czarnych rękawiczkach wrzuca zużyte ręczniki do zamykanego wiklinowego kosza na pranie, a waciki do kosza na pedał; taca ze zużytymi pędzlami stoi osobno na wózku" },
      },
    ],
  },
  faq: [
    {
      q: "Jakie są etapy oczyszczania twarzy w gabinecie?",
      a: "Podstawowe oczyszczanie twarzy obejmuje przygotowanie leżanki i narzędzi, ułożenie klientki, demakijaż oczu, ust i twarzy, drugie mycie, szybką ocenę skóry, peeling, ciepły ręcznik lub parę, ekstrakcję, jeśli kosmetyczka ma przeszkolenie, nałożenie i zdjęcie maski, tonik, krem nawilżający i w ciągu dnia krem z filtrem. Potem następują zalecenia, umówienie kolejnej wizyty i sprzątanie.",
    },
    {
      q: "Jak prawidłowo zmyć makijaż oczu podczas zabiegu na twarz?",
      a: "Przyłóż wacik nasączony płynem do demakijażu do zamkniętej powieki na kilka sekund, żeby tusz zmiękł, a potem zbierz go delikatnym ruchem w dół. Nie pocieraj, nie naciągaj skóry i nie dopuść, żeby produkt dostał się do oka, bo skóra wokół oka jest bardzo cienka. Klientki z soczewkami kontaktowymi poproś, żeby najpierw je zdjęły.",
    },
    {
      q: "Jak długo trzymać maskę i peeling na twarzy?",
      a: "Dokładnie tyle, ile podaje producent na opakowaniu, ani chwili dłużej. Kosmetyczka przez cały czas obserwuje skórę. Przy peelingu, jeśli klientka czuje pieczenie albo skóra szybko się czerwieni, preparat zmywa się od razu, nie czekając do końca czasu.",
    },
    {
      q: "Czy bez przeszkolenia można robić ekstrakcję zaskórników?",
      a: "Nie. Źle wykonana ekstrakcja uszkadza skórę i zostawia ślady, dlatego robi ją tylko osoba przeszkolona, tam gdzie pozwalają na to przepisy. Jeśli nie masz przeszkolenia, pomiń ten etap i zanotuj to w karcie, żeby mogła go wykonać osoba z uprawnieniami.",
    },
    {
      q: "Czego nie robić po zabiegu na twarz?",
      a: "Przez kilka dni nie rób peelingu w domu, unikaj słońca i codziennie rano nakładaj krem z filtrem. Jeśli zaczerwienienie, pieczenie lub swędzenie nie mija, od razu skontaktuj się z salonem, w którym wykonano zabieg.",
    },
    {
      q: "Dlaczego krem ze słoiczka bierze się szpatułką, a nie palcami?",
      a: "Palec włożony do słoiczka zanieczyszcza cały słoiczek dla każdej kolejnej klientki. Prawidłowo bierze się krem czystą szpatułką, kładzie na wierzchu dłoni i stamtąd nakłada na twarz klientki.",
    },
  ],
  related: ["spa-facial-hieu-dung", "spa-soi-da", "spa-massage-mat", "ve-sinh-dung-cu"],
};

export default article;
