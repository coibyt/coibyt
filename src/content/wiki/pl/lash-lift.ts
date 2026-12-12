import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lash-lift/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-zrobic-lifting-rzes-krok-po-kroku",
  lesson: "lash-lift",
  category: "lash",
  title: "Jak zrobić lifting rzęs z farbowaniem: 12 kroków od wyboru wałka do pielęgnacji",
  metaTitle: "Jak zrobić lifting rzęs z farbowaniem: 12 kroków w salonie",
  metaDescription:
    "Lifting rzęs krok po kroku: próba uczuleniowa, odtłuszczenie, wałek przy linii rzęs, układanie rzęs, dwa preparaty, farbowanie i pielęgnacja po zabiegu.",
  keyword: "jak zrobić lifting rzęs",
  keywords: [
    "lifting rzęs krok po kroku",
    "lifting rzęs przebieg zabiegu",
    "jak przykleić wałek do liftingu rzęs",
    "jak nakładać preparat do liftingu rzęs",
    "farbowanie rzęs po liftingu",
    "lifting rzęs dla początkujących",
    "pielęgnacja po liftingu rzęs",
  ],
  excerpt: "Dwanaście kroków liftingu rzęs z farbowaniem: wałek przy linii rzęs, każda rzęsa równo na wałku, preparat tylko na dolną część rzęsy i czasy z tabeli producenta.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-uon-mi-lash-lift-cho-khach-tai-studio"),
    alt: "Stylistka rzęs z wysokim koczkiem, w kremowej bluzce i czarnych rękawiczkach pochyla się nad klientką leżącą na leżance, obok stoi tacka z różowymi silikonowymi wałkami",
  },
  takeaways: [
    "Przez cały zabieg obowiązują trzy zasady: oczy klientki pozostają zamknięte, **preparat nigdy nie dotyka skóry ani nie dostaje się do oka**, a czas zawsze wynika z instrukcji producenta.",
    "Rzęsy muszą być odtłuszczone i **całkowicie suche**, zanim trafią na wałek: tłuszcz sprawia, że preparat działa nierówno, a mokre rzęsy się nie przykleją.",
    "Wałek leży **tuż przy linii rzęs** i podąża za łukiem oka. Wałek przyklejony dalej od linii rzęs załamuje rzęsy.",
    "Na układanie rzęs na wałku poświęć najwięcej czasu: rzęsa ułożona krzywo na wałku zostanie krzywa także po zabiegu.",
    "Farbuj dopiero po jednoznacznie negatywnej **próbie uczuleniowej**. Jeśli klientka czuje pieczenie lub szczypanie, od razu zetrzyj preparat, przemyj czystą wodą i przerwij zabieg.",
  ],
  intro: [
    "Jak zrobić lifting rzęs? W tym zabiegu nie ma tak precyzyjnych ruchów jak izolowanie rzęs czy robienie wachlarzy, ale każdy błąd odbija się wprost na naturalnych rzęsach klientki i nie da się go od razu poprawić. Dobry lifting zależy od czterech rzeczy: wałka, ułożenia każdej rzęsy na nim, miejsca nałożenia preparatu i czasu.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Lifting i farbowanie rzęs krok po kroku” z kursu o rzęsach: dwanaście kroków od wywiadu po notatki na następną wizytę. Nie podajemy tu czasów działania ani proporcji mieszania, bo te znajdziesz w instrukcji używanego produktu. Najpierw obejrzyj film poniżej, potem przeczytaj każdy krok jeszcze raz.",
  ],
  sections: [
    {
      id: "przed-liftingiem-rzes-trzy-zasady-na-caly-zabieg",
      title: "Przed liftingiem rzęs: trzy zasady na cały zabieg",
      blocks: [
        {
          ul: [
            "Oczy klientki pozostają zamknięte.",
            "Preparat nigdy nie dotyka skóry ani nie dostaje się do oka.",
            "Czas zawsze wynika z instrukcji producenta.",
          ],
        },
        { p: "Co preparat do liftingu robi z rzęsą, dla kogo jest ten zabieg i dlaczego przeprocesowanie daje przesuszone, napuszone rzęsy, wyjaśnia artykuł [czym jest lifting rzęs](lesson:lash-lift-hieu-dung). Jeśli jeszcze go nie czytasz, zrób to, zanim sięgniesz po patyczek." },
        { img: { src: img("bo-dung-cu-uon-mi-lash-lift-khuon-va-thuoc"), alt: "Marmurowa tacka ze złotym obrzeżem, a na niej rząd różowych silikonowych wałków od małego do dużego, saszetki z preparatami, dwie małe buteleczki, szczoteczka do rzęs, narzędzie do układania rzęs i wata", caption: "Zestaw do liftingu rzęs: wałki w kilku rozmiarach, preparaty, narzędzie do układania rzęs, szczoteczka i wata." } },
        { note: "Jeśli preparat dostanie się do oka, od razu przepłucz je dużą ilością czystej wody; jeśli oko nadal boli, jest czerwone lub widzi się nieostro, zgłoś się do lekarza. Czasy działania, proporcje mieszania, rozmiary wałków i próba uczuleniowa zawsze wynikają z instrukcji produktu. Przepisy różnią się w zależności od kraju, a ten artykuł jest pomocą szkoleniową, nie uprawnieniem.", kind: "warn", title: "Bezpieczeństwo" },
      ],
    },
    {
      id: "jak-dobrac-walek-do-liftingu-rzes-i-sprawdzic-dopasowanie",
      title: "Jak dobrać wałek do liftingu rzęs i sprawdzić dopasowanie",
      blocks: [
        { p: "Najpierw przyjrzyj się naturalnym rzęsom: długie czy krótkie, cienkie czy grube. O rozmiarze wałka decyduje długość, a o czasie z tabeli producenta grubość i sztywność rzęs." },
        {
          table: {
            head: ["Czego chcesz", "Wałek"],
            rows: [
              ["Lifting krótkich rzęs", "Mały wałek"],
              ["Lifting długich rzęs", "Większy wałek"],
              ["Mocniejszy skręt", "O rozmiar mniejszy"],
              ["Delikatniejszy skręt", "O rozmiar większy"],
            ],
          },
        },
        { p: "Zanim przykleisz wałek, sprawdź dopasowanie: lekko przeczesz rzęsy na wałku i zobacz, dokąd sięgają końcówki. Wielu producentów podaje, że końcówki powinny sięgać gdzieś od połowy wałka do jego górnej krawędzi, zależnie od pożądanego skrętu. Kieruj się tabelą marki, której używasz." },
      ],
    },
    {
      id: "gdzie-nakladac-preparaty-do-liftingu-rzes-i-farbe",
      title: "Gdzie nakładać preparaty do liftingu rzęs i farbę",
      blocks: [
        {
          table: {
            head: ["Produkt", "Gdzie go nałożyć", "Jak go zdjąć"],
            rows: [
              ["Preparat nr 1 (zmiękczający)", "Cienka warstwa na dolną część rzęs, od okolic nasady mniej więcej do połowy długości", "Suchym patyczkiem z waty, od nasady do końcówek"],
              ["Preparat nr 2 (utrwalający)", "Dokładnie w to samo miejsce co pierwszy", "Suchym patyczkiem z waty, tak samo jak poprzednio"],
              ["Farba", "Tylko na rzęsy leżące na wałku, nigdy na skórę", "Wilgotnym wacikiem, aż przestanie schodzić kolor"],
            ],
          },
        },
        { p: "Preparat do liftingu nie trafia ani na skórę powiek, ani na same końcówki. Końcówki są cienkie i łatwo je uszkodzić, a cienka warstwa na dolnej części rzęsy wystarczy, żeby przyjęła kształt wałka." },
      ],
    },
    {
      id: "najczestsze-bledy-w-liftingu-rzes-i-jak-ich-uniknac",
      title: "Najczęstsze błędy w liftingu rzęs i jak ich uniknąć",
      blocks: [
        {
          table: {
            head: ["Błąd", "Co się dzieje", "Jak tego uniknąć"],
            rows: [
              ["Rzęsy jeszcze wilgotne w chwili układania na wałku", "Klej nie trzyma i rzęsy się zsuwają", "Poczekaj, aż będą całkiem suche"],
              ["Na rzęsach został tusz lub tłuszcz", "Preparat działa nierówno", "Oczyść rzęsy produktem bez olejów"],
              ["Wałek przyklejony daleko od linii rzęs", "Rzęsy się załamują", "Przyklej go jak najbliżej linii rzęs"],
              ["Rzęsy skrzyżowane lub krzywe na wałku", "Po liftingu zostają krzywe", "Przeczesuj małe pasma tak, żeby każda rzęsa leżała równo i osobno"],
              ["Preparat trzymany dłużej, niż wskazuje tabela", "Rzęsy napuszone i łamliwe", "Używaj timera i nigdy nie dodawaj minut na własną rękę"],
              ["Farba niedokładnie zdjęta", "Może zabarwić skórę i podrażnić", "Przecieraj wilgotnym wacikiem, aż przestanie schodzić kolor"],
            ],
          },
        },
      ],
    },
    {
      id: "jesli-klientka-czuje-pieczenie-podczas-dzialania-preparatu",
      title: "Jeśli klientka czuje pieczenie podczas działania preparatu",
      blocks: [
        { p: "Gdy preparat działa, pytaj klientkę, czy coś ją szczypie, piecze albo jest niekomfortowe. Szczypanie lub pieczenie oznacza, że preparat dotknął skóry, jest zbyt blisko oka albo skóra reaguje. Nigdy nie mów, żeby wytrzymała do końca czasu: od razu zetrzyj preparat, przemyj czystą wodą i przerwij zabieg." },
        { p: "To samo dotyczy końca zabiegu, gdy klientka otwiera oczy. Jeśli oczy pieką lub łzawią, poproś, żeby je zamknęła, przemyj czystą wodą i obserwuj ją. Co robić, gdy substancja chemiczna dostanie się do oka, opisuje lekcja [Incydenty](lesson:xu-ly-su-co), a przypadki, w których należy odmówić zabiegu już na wywiadzie, znajdziesz w lekcji [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "po-liftingu-rzes-pielegnacja-notatki-i-sprzatanie",
      title: "Po liftingu rzęs: pielęgnacja, notatki i sprzątanie",
      blocks: [
        { p: "Powiedz klientce, żeby rzęsy były suche przez czas wskazany przez producenta, często jeden dzień. W tym czasie bez tuszu, bez pary i bez pocierania. Efekt zwykle utrzymuje się około 6–8 tygodni. Nie powtarzaj liftingu wcześniej, niż zaleca producent, a kolejną wizytę umów, gdy odrośnie sporo nowych rzęs." },
        { note: "W notatkach w [profilu klientki](lesson:khach-hang) w VaraaAi zapisz rozmiar wałka, czas każdego preparatu, odcień farby i datę próby uczuleniowej. Jeśli efekt był piękny, następnym razem powtórz go dokładnie; jeśli nie, wiesz, co dokładnie zmienić.", kind: "tip", title: "Nawyk wart zachowania" },
        { p: "Po wyjściu klientki patyczki, waciki, folię i resztki wymieszanego produktu wyrzucasz, nigdy ich nie przechowujesz. Wałki i narzędzia wielokrotnego użytku czyść i dezynfekuj tak, jak opisuje lekcja [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
        { p: "Jeśli salon przyjmuje rezerwacje przez VaraaAi, ustaw w [usługach](lesson:dich-vu) realistyczny czas liftingu rzęs, razem z farbowaniem. Przy farbowaniu najpierw trzeba wykonać próbę uczuleniową, więc [wizytę](lesson:lich-hen) na lifting rezerwuj po terminie próby." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić lifting rzęs z farbowaniem, krok po kroku",
    id: "jak-zrobic-lifting-rzes-z-farbowaniem-krok-po-kroku",
    after: "przed-liftingiem-rzes-trzy-zasady-na-caly-zabieg",
    lead: "Dwanaście kroków w kolejności z filmu lekcji. Czasu działania każdego preparatu nie podajemy: weź go z tabeli producenta.",
    supplies: [
      "Silikonowe wałki do liftingu rzęs w kilku rozmiarach i klej do liftingu",
      "Preparat nr 1 (zmiękczający) i preparat nr 2 (utrwalający)",
      "Farba do rzęs i brwi, jeśli rzęsy będą farbowane",
      "Środek do oczyszczania rzęs bez olejów",
      "Płatki pod oczy i folia spożywcza",
      "Narzędzie do układania rzęs, patyczki z waty, wilgotne waciki",
      "Serum do rzęs, jeśli system je zawiera",
    ],
    steps: [
      {
        name: "Przeprowadź wywiad i zrób próbę uczuleniową",
        text: "Zapytaj o oczy, alergie i ostatni lifting. Klientka z przedłużonymi rzęsami musi je najpierw zdjąć, jak w artykule [uzupełnianie i zdejmowanie rzęs](lesson:mi-dam-thao). Jeśli rzęsy mają być farbowane, wykonaj próbę uczuleniową zgodnie z instrukcją producenta, często 48 godzin przed wizytą, a datę i wynik zapisz w karcie klientki.",
      },
      {
        name: "Oczyść rzęsy i poczekaj, aż całkiem wyschną",
        text: "Użyj środka bez olejów. Resztki tuszu lub tłuszczu sprawiają, że preparat działa nierówno. Dokładnie osusz rzęsy i poczekaj, aż będą całkiem suche, bo mokre rzęsy się nie przykleją i zsuną się z wałka.",
      },
      {
        name: "Załóż płatki pod oczy",
        text: "Ułóż klientkę wygodnie z zamkniętymi oczami, po czym załóż płatki zakrywające wszystkie dolne rzęsy. Płatki odsuwają dolne rzęsy od wałka i chronią skórę pod okiem przed preparatem. Połóż je płasko, nie dotykając oka.",
      },
      {
        name: "Dobierz wałek i przyklej go przy linii rzęs",
        text: "Dobierz rozmiar wałka do długości rzęs i oczekiwanego skrętu, a dopasowanie sprawdź według tabeli producenta. Przyklej wałek na powiece górnej jak najbliżej linii rzęs, wzdłuż łuku oka od wewnętrznego do zewnętrznego kącika. Wałek leży tylko na skórze powieki i nigdy nie dotyka oka.",
        image: { src: img("dan-khuon-uon-mi-sat-chan-mi"), alt: "Palec w czarnej rękawiczce dociska różowy silikonowy wałek do górnej powieki klientki, krawędź wałka leży tuż przy linii rzęs, a pod okiem jest biały płatek" },
      },
      {
        name: "Ułóż rzęsy na wałku",
        text: "Nanieś na wałek bardzo cienką warstwę kleju do liftingu. Narzędziem do układania rzęs przeczesuj małe pasma rzęs ku górze na wałek, od wewnętrznego do zewnętrznego kącika. Każda rzęsa leży prosto i osobno, nie krzyżuje się z innymi, jej nasada opiera się o krawędź wałka i żadna dolna rzęsa nie jest złapana. Ten krok wykonuj powoli.",
        image: { src: img("chai-mi-len-khuon-bang-que-tach-mi"), alt: "Metalowe narzędzie do układania rzęs w dłoni w czarnej rękawiczce przeczesuje naturalne rzęsy prosto na różowy silikonowy wałek, każda rzęsa leży osobno" },
      },
      {
        name: "Nałóż preparat nr 1",
        text: "Małym patyczkiem z waty nałóż bardzo cienką warstwę preparatu zmiękczającego na dolną część rzęs, od okolic nasady mniej więcej do połowy długości. Nie na skórę powieki. Nie aż do końcówek, bo są cienkie i łatwo je uszkodzić.",
        image: { src: img("boi-thuoc-uon-mi-o-phan-duoi-soi-mi"), alt: "Mały patyczek z waty w dłoni w czarnej rękawiczce rozprowadza cienką białą warstwę preparatu do liftingu na dolnej części rzęs leżących na silikonowym wałku" },
      },
      {
        name: "Przykryj, ustaw czas i obserwuj klientkę",
        text: "Połóż cienki kawałek folii spożywczej na wałku, żeby zatrzymać ciepło i wilgoć, i ustaw timer według tabeli producenta oraz typu rzęs klientki. Nie zostawiaj preparatu dłużej „na wszelki wypadek”: przeprocesowane rzęsy są napuszone i łamliwe. W trakcie czekania pytaj, czy coś szczypie lub piecze; jeśli tak, od razu zetrzyj preparat, przemyj czystą wodą i przerwij zabieg.",
        image: { src: img("phu-mang-boc-len-khuon-khi-cho-thuoc-uon-mi"), alt: "Kawałek przezroczystej folii spożywczej przykrywa rzęsy i silikonowy wałek na zamkniętym oku klientki, jego brzeg opiera się na białym płatku" },
      },
      {
        name: "Zdejmij preparat nr 1",
        text: "Suchym patyczkiem z waty delikatnie przesuwaj od nasady do końcówek, aż nie zostanie preparatu. Rzęsy muszą zostać na wałku, więc przecieraj bardzo lekko i zawsze w tym samym kierunku.",
        image: { src: img("lau-thuoc-uon-mi-bang-que-bong-kho"), alt: "Suchy patyczek z waty w dłoni w czarnej rękawiczce delikatnie przesuwa się od nasady do końcówek po rzęsach leżących na różowym silikonowym wałku" },
      },
      {
        name: "Nałóż preparat nr 2",
        text: "Preparat utrwalający nakładasz dokładnie w to samo miejsce co pierwszy. Przykryj folią, ustaw czas według producenta, a potem zdejmij suchym patyczkiem z waty, tak jak poprzednio.",
      },
      {
        name: "Zafarbuj rzęsy",
        text: "Farbuj dopiero po jednoznacznie negatywnej próbie uczuleniowej. Odcień dobierz do brwi i włosów klientki, a farbę wymieszaj dokładnie według producenta tuż przed użyciem. Nakładaj ją na rzęsy leżące na wałku, tylko na rzęsy i nigdy na skórę, a czas ustaw według producenta. Potem dokładnie przecieraj wilgotnym wacikiem, aż przestanie schodzić kolor.",
        image: { src: img("lau-sach-thuoc-nhuom-mi-bang-bong-am"), alt: "Wilgotny wacik w dłoni w czarnej rękawiczce przeciera świeżo zafarbowane czarne rzęsy na wałku, na wacie widać ciemną smugę farby" },
      },
      {
        name: "Zdejmij rzęsy z wałka",
        text: "Nałóż trochę wody lub płynu do zdejmowania od producenta na patyczek z waty i delikatnie odklejaj rzęsy od wałka. Bez ciągnięcia i szarpania. Potem zdejmij wałek i oczyść powiekę.",
        image: { src: img("go-mi-khoi-khuon-uon-mi-nhe-nhang"), alt: "Mały wilgotny patyczek z waty w dłoni w czarnej rękawiczce delikatnie odchyla podkręcone rzęsy od silikonowego wałka na powiece klientki" },
      },
      {
        name: "Odżyw, porównaj oczy i omów pielęgnację",
        text: "Jeśli system zawiera serum do rzęs, przeczesz rzęsy cienką warstwą. Porównaj oboje oczu pod kątem równego skrętu i koloru. Zdejmij płatki, poproś klientkę, żeby powoli otworzyła oczy, przypomnij, że rzęsy mają pozostać suche przez czas wskazany przez producenta, i zapisz wizytę w jej profilu.",
        image: { src: img("chai-serum-duong-mi-sau-khi-uon"), alt: "Widok od strony wezgłowia: szczoteczka do rzęs w dłoni w czarnej rękawiczce przeczesuje podkręcone rzęsy klientki, pod obojgiem oczu wciąż są białe płatki" },
      },
    ],
  },
  faq: [
    {
      q: "Jakie są etapy liftingu rzęs?",
      a: "Wywiad i próba uczuleniowa, jeśli rzęsy będą farbowane, oczyszczenie i osuszenie rzęs, płatki pod oczy, wałek przy linii rzęs, układanie rzęs na wałku, preparat nr 1 i jego zdjęcie, preparat nr 2 i jego zdjęcie, farbowanie, zdjęcie rzęs z wałka, serum i pielęgnacja. Czas każdego preparatu wynika z tabeli producenta.",
    },
    {
      q: "Jak długo trzyma się preparat do liftingu rzęs?",
      a: "Nie ma jednej liczby. Czas zależy od typu rzęs klientki i używanego produktu, więc mierz go według tabeli producenta. Przetrzymanie preparatu „na wszelki wypadek” daje rzęsy napuszone i łamliwe.",
    },
    {
      q: "Dlaczego po liftingu rzęsy są załamane albo krzywe?",
      a: "Rzęsy się załamują, gdy wałek jest przyklejony dalej od linii rzęs. Są krzywe, gdy już na wałku leżały krzywo lub skrzyżowane po przeczesaniu. Przyklej wałek tuż przy linii rzęs i przeczesuj małe pasma tak, żeby każda rzęsa leżała prosto i osobno.",
    },
    {
      q: "Czy rzęsy farbuje się przed liftingiem, czy po nim?",
      a: "W tej lekcji rzęsy farbuje się po drugim preparacie, gdy nadal leżą na wałku, i tylko po jednoznacznie negatywnej próbie uczuleniowej. Farba trafia wyłącznie na rzęsy, nigdy na skórę, i jest zmywana wilgotnym wacikiem, aż przestanie schodzić kolor.",
    },
    {
      q: "Co zrobić, gdy klientka czuje pieczenie oczu podczas liftingu rzęs?",
      a: "Od razu zetrzyj preparat, przemyj czystą wodą i przerwij zabieg. Szczypanie lub pieczenie oznacza, że preparat dotknął skóry, jest blisko oka albo skóra reaguje. Jeśli preparat dostanie się do oka, przepłucz je dużą ilością czystej wody i zgłoś się do lekarza, gdy oko nadal boli, jest czerwone lub widzi się nieostro.",
    },
    {
      q: "Kiedy po liftingu rzęs można używać tuszu?",
      a: "Rzęsy mają być suche przez czas wskazany przez producenta, często jeden dzień. W tym czasie bez tuszu, bez pary i bez pocierania.",
    },
  ],
  related: ["lash-lift-hieu-dung", "mi-dam-thao", "mi-chuan-bi", "di-ung-hoa-chat"],
};

export default article;
