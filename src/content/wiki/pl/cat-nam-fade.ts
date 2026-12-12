import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-fade/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-zrobic-fade",
  lesson: "cat-nam-fade",
  category: "hair",
  title: "Jak zrobić fade: 10 kroków do gładkiego mid skin fade bez linii",
  metaTitle: "Jak zrobić fade maszynką: 10 kroków do gładkiego mid fade",
  metaDescription:
    "Jak zrobić fade krok po kroku: wybierz wysokość, zrób linię prowadzącą, pracuj w pasach, wtapiaj dźwignią i półnakładkami, wymaż linie i połącz z górą.",
  keyword: "jak zrobić fade",
  keywords: [
    "jak zrobić fade maszynką",
    "jak zrobić fade na włosach",
    "jak zrobić fade w domu",
    "jak zrobić taper fade",
    "jak zrobić fade samemu",
    "fade krok po kroku",
    "jak usunąć linie w fade",
  ],
  excerpt: "Mid fade do skóry w dziesięciu krokach: linia prowadząca, pasy, usuwanie linii, część do skóry, sprawdzanie w świetle i połączenie z górą.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-xem-duong-fade-bang-guong-tay"),
    alt: "Uśmiechnięty klient odwraca głowę, żeby spojrzeć na świeżo zrobiony fade na boku, a stojący za nim barber trzyma przy karku okrągłe lusterko ręczne w mosiężnej oprawie",
  },
  takeaways: [
    "Najpierw zrób **linię prowadzącą** dookoła głowy, na tej samej wysokości po obu stronach. Wszystko poniżej niej opiera się na tej linii.",
    "W każdym miejscu zatrzymania obróć nadgarstek i **wyprowadź maszynkę** łukiem, jak łyżką. Zdjęcie jej prosto z głowy zostawia linię.",
    "Wtapiaj od dołu do góry, używając na każdej linii długości pośredniej: dźwignię otwartą odrobinę bardziej albo półnakładkę.",
    "Między przejściami zmiataj luźne włosy i sprawdzaj w świetle, bo luźne włosy ukrywają linie.",
    "Jeśli jedna strona wyjdzie wyżej, jedyną naprawą jest podniesienie niższej. Uważaj już od linii prowadzącej.",
  ],
  intro: [
    "Jak zrobić fade? To żaden sekret ukryty w drogiej maszynce. Gładki fade wynika z kolejności pracy: ustawiasz linię prowadzącą, dzielisz obszar pod nią na pasy, a potem cierpliwie wtapiasz pasy w siebie bardzo małymi krokami. Początkujący pomijają tę kolejność i prowadzą maszynkę w górę i w dół, aż linie znikną, a fade kończy się dużo wyżej, niż chciał klient.",
    "Artykuł opiera się na schemacie lekcji VaraaAi Academy „Cięcie fade: praktyka krok po kroku” z kursu Fryzjerstwo. Modelowe cięcie to mid fade, na dole do skóry, miękko wtopiony w górę o długości około pięciu centymetrów, zaczesaną do tyłu i lekko na bok. Jeśli się go trzymasz, wykonasz całą fryzurę i poprawisz linie we właściwym miejscu. Jeśli wysokości fade, skin fade i taper są dla ciebie nowe, najpierw przeczytaj [co to jest fade](lesson:cat-nam-fade-hieu-dung).",
  ],
  sections: [
    {
      id: "zanim-zaczniesz-wybierz-z-klientem-wysokosc-fade",
      title: "Zanim zaczniesz: wybierz z klientem wysokość fade",
      blocks: [
        { p: "Wysokość fade ustalają barber i klient, nie ma wspólnego standardu. Zadaj dwa pytania: czy klient chce low, mid czy high fade i czy chce widzieć skórę na dole? Potem wskaż palcem na głowie klienta w lustrze: tu fade się zacznie. To, ile zostaje na górze, ustala się tak jak w artykule [strzyżenie męskie krok po kroku](lesson:cat-nam-co-ban)." },
        {
          ul: [
            "Wyczuj kształt głowy: guz ciemieniowy, kość potyliczną i ewentualne płaskie miejsce z tyłu.",
            "Obejrzyj skórę głowy pod kątem blizn i znajdź wiry na ciemieniu i karku.",
            "Rana albo stan zapalny skóry głowy oznaczają brak golenia na gładko.",
          ],
        },
        { note: "Przy pierwszym fade klienta zaproponuj start trochę niżej. Wyżej łatwo wejść następnym razem. Jak już jest wysoko, trzeba czekać, aż odrośnie.", kind: "tip", title: "Z praktyki zawodowej" },
      ],
    },
    {
      id: "ruch-nadgarstka-to-on-decyduje-czy-fade-ma-linie",
      title: "Ruch nadgarstka: to on decyduje, czy fade ma linie",
      blocks: [
        { p: "Jeden ruch powtarza się w każdym pasie schematu: w miejscu zatrzymania obróć nadgarstek i zdejmij maszynkę z głowy małym łukiem, jak przy nabieraniu łyżką. Ostrze opuszcza włosy stopniowo, więc włosy w miejscu zatrzymania są stopniowo dłuższe, a brzeg pasa miękki." },
        { img: { src: img("hat-tong-do-ra-o-cho-dung"), alt: "Zbliżenie boku głowy klienta: maszynka z czarną nakładką na końcu ruchu w górę, a druga ręka barbera przytrzymuje włosy z góry", caption: "Pod koniec każdego ruchu w górę nadgarstek obraca się na zewnątrz, żeby maszynka schodziła z głowy łukiem." } },
        { p: "Jeśli zatrzymasz się i zdejmiesz maszynkę prosto, wszystkie włosy pod spodem zostaną obcięte dokładnie do jednej linii: to jest linia, którą widzisz. Mocniejszy nacisk, żeby było czyściej, jest jeszcze gorszy, bo zostawia i linię, i dziurę." },
        { note: "Ruch wychodzi z nadgarstka, nie z całego ramienia. Rozluźniony nadgarstek sprawia, że miejsce zatrzymania nie zostawia linii.", kind: "tip", title: "Rozluźnij nadgarstek" },
      ],
    },
    {
      id: "linia-prowadzaca-fade-podazanie-za-ksztaltem-glowy-i-wyrowna",
      title: "Linia prowadząca fade: podążanie za kształtem głowy i wyrównanie obu stron",
      blocks: [
        { p: "Linia prowadząca biegnie dookoła głowy na jednej wysokości, ale z tyłu podąża za kształtem głowy. Jeśli głowa klienta jest z tyłu płaska, lekko obniż tam linię prowadzącą, żeby głowa nadal wyglądała na okrągłą." },
        { img: { src: img("duong-chuan-fade-phia-sau-dau"), alt: "Widok od tyłu: barber prowadzi maszynkę z czarną nakładką w górę tyłu głowy klienta, a drugą rękę lekko opiera na jego szyi", caption: "Z tyłu: maszynka idzie w górę od linii włosów na karku, a linia prowadząca podąża za kształtem głowy." } },
        { p: "Gdy obejdziesz głowę dookoła, zatrzymaj się i spójrz: czy linia prowadząca jest prosta, czy obie strony są wyrównane? Ta kontrola jest warta czasu. Później, jeśli jedna strona fade leży wyżej niż druga, nie obniżysz jej, bo włosy są już krótkie. Jedyną naprawą jest podniesienie niższej strony, a to oznacza, że cały fade wyjdzie wyżej, niż planowano." },
      ],
    },
    {
      id: "czeste-bledy-w-fade-i-jak-pozbyc-sie-linii",
      title: "Częste błędy w fade i jak pozbyć się linii",
      blocks: [
        {
          table: {
            head: ["Co widać", "Przyczyna", "Poprawka"],
            rows: [
              ["Delikatna linia między dwoma pasami", "Dwie sąsiednie długości jeszcze nie wtopione", "Użyj długości pośredniej, tylko na linii, potem wyprowadź maszynkę łukiem"],
              ["Fade wciąż pnie się w górę", "Strach przed liniami, więc maszynka idzie coraz wyżej", "Zatrzymaj się, wymaż linię tam, gdzie jest, nie przesuwaj jej w górę"],
              ["Gładko w salonie, linie na słońcu", "Luźne włosy ukryły linię albo światło było słabe", "Między przejściami zmiataj luźne włosy i sprawdzaj w dobrym świetle"],
              ["Nierówna plama na karku", "Włosy wokół wiru leżą w kilku kierunkach", "Strzyż z kilku kierunków lekką ręką"],
              ["Obie strony na różnych wysokościach", "Linia prowadząca od początku była krzywa", "Podnieś niższą stronę do poziomu drugiej"],
              ["Krawędź na styku fade z górą", "Brak wtopienia; krótka góra jej nie zakryje", "Nożyczki albo maszynka po grzebieniu, aż krawędź przestanie być wyczuwalna"],
            ],
          },
        },
        { p: "Tył głowy trudniej zobaczyć niż boki. Nie polegaj tylko na lustrze: obejdź klienta i kucnij, żeby spojrzeć." },
      ],
    },
    {
      id: "bezpieczne-golenie-na-gladko-i-higiena-narzedzi",
      title: "Bezpieczne golenie na gładko i higiena narzędzi",
      blocks: [
        { p: "Część do skóry to miejsce, gdzie narzędzia dotykają skóry klienta bezpośrednio, więc kilku zasad nie wolno pomijać." },
        {
          ul: [
            "Do brzytwy używa się wyłącznie ostrzy jednorazowych, nowego dla każdego klienta. Zużyte ostrza trafiają do pojemnika na ostre odpady.",
            "Maszynki, nakładki, grzebienie i golarki czyści się i dezynfekuje po każdym kliencie zgodnie z instrukcją środka. Siatkę i nóż golarki foliowej czyści się według instrukcji producenta.",
            "Jeśli skóra się zaczerwieni albo klient poczuje pieczenie, przerwij. Nie dąż do jeszcze gładszego golenia.",
            "Rana albo stan zapalny skóry głowy oznaczają brak golenia na gładko.",
          ],
        },
        { note: "Zasady dotyczące brzytew i higieny w salonach różnią się w zależności od kraju, więc sprawdź przepisy obowiązujące tam, gdzie pracujesz. Zobacz też [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu) i [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam).", kind: "warn", title: "Przepisy bywają różne" },
      ],
    },
    {
      id: "co-powiedziec-klientowi-i-co-zapisac-po-fade",
      title: "Co powiedzieć klientowi i co zapisać po fade",
      blocks: [
        { p: "Zanim klient wstanie, powiedz jedno, o czym wielu barberów zapomina: część tuż przy skórze zmięknie w ciągu kilku dni i to normalne. Klient, który wie o tym z góry, nie pomyśli, że fade się nie udał. Wielu klientów wraca po około 2–3 tygodniach, żeby utrzymać fade." },
        { p: "W VaraaAi wpisz „mid fade, nakładki, dźwignia” w notatkach klienta w [kartotece klientów](lesson:khach-hang), żeby następnym razem każdy mógł powtórzyć to dokładnie. Następną wizytę umów od razu w [kalendarzu wizyt](lesson:lich-hen) salonu. Dla klientów, którzy przychodzą co dwa, trzy tygodnie, salon może też użyć [karty lojalnościowej](lesson:the-khach-quen)." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić fade: mid skin fade krok po kroku",
    id: "jak-zrobic-fade-mid-skin-fade-krok-po-kroku",
    after: "zanim-zaczniesz-wybierz-z-klientem-wysokosc-fade",
    lead: "Dziesięć kroków w kolejności z filmu lekcji. Numery nakładek i kierunek dźwigni różnią się w zależności od marki, więc nie podajemy tu konkretnych numerów: wypróbuj je na własnej maszynce.",
    supplies: [
      "Maszynka z dźwignią i zestaw nakładek, najlepiej także połówkowych",
      "Trymerka do konturu",
      "Golarka foliowa albo brzytwa z nowym, jednorazowym ostrzem",
      "Grzebień i nożyczki, wyczyszczone i zdezynfekowane",
      "Jednorazowy papierowy pasek na szyję i peleryna",
      "Pędzel do karku albo suszarka, lusterko ręczne",
      "Produkt do stylizacji; bezzapachowy krem kojący do wrażliwej skóry",
      "Pojemnik na ostre odpady",
    ],
    steps: [
      {
        name: "Przygotuj narzędzia i nowe ostrze",
        text: "Umyj ręce. Maszynka, nakładki i grzebienie zostały wyczyszczone i zdezynfekowane po poprzednim kliencie. Jeśli używasz brzytwy, załóż nowe ostrze. Owiń szyję klienta jednorazowym papierowym paskiem, zanim zapniesz pelerynę.",
      },
      {
        name: "Konsultacja i pokazanie wysokości na głowie klienta",
        text: "Zapytaj, czy klient chce low, mid czy high fade i czy chce widzieć skórę na dole. Wskaż w lustrze miejsce na jego głowie, gdzie fade się zacznie. Zanim sięgniesz po maszynkę, wyczuj kształt głowy pod kątem płaskich miejsc, blizn i wirów.",
      },
      {
        name: "Zrób linię prowadzącą dookoła głowy",
        text: "Zczesz włosy w dół; powinny być czyste i suche. Załóż nakładkę wybraną na linię prowadzącą, przyłóż ją płasko na linii włosów i prowadź pod włos. Na ustalonej wysokości wyprowadź maszynkę łukiem. Pracuj jedną stronę, tył i drugą stronę na tej samej wysokości; przy uchu delikatnie je zagnij.",
        image: { src: img("ke-duong-chuan-fade-bang-tong-do-co-cu"), alt: "Barber prowadzi maszynkę z czarną nakładką w górę boku głowy klienta, a drugą ręką trzyma dłuższe włosy na górze", caption: "Linia prowadząca: jedna nakładka, jedna wysokość, dookoła głowy." },
      },
      {
        name: "Przepracuj obszar pod linią prowadzącą",
        text: "Podziel obszar pod linią prowadzącą na dwa lub trzy pasy. Do dolnego pasa zamknij dźwignię albo użyj krótszej nakładki, a potem już bez nakładki. Rób krótsze pociągnięcie niż przy linii prowadzącej i wyprowadzaj maszynkę łukiem także w miejscu zatrzymania. Wzdłuż linii włosów wokół uszu i na karku idź bardzo delikatnie, po trochu. Część do skóry zostawiasz w całości na krok siódmy; na razie dolny pas ma być tylko bardzo krótki i równy.",
        image: { src: img("dai-duoi-cung-khong-cu-quanh-tai"), alt: "Barber zagina palcem ucho klienta, a drugą ręką delikatnie prowadzi maszynkę bez nakładki wzdłuż linii włosów za uchem" },
      },
      {
        name: "Wtapiaj każdy pas od dołu do góry",
        text: "Między pasami są teraz linie. Zacznij od najniższej: otwórz dźwignię w połowie, żeby uzyskać długość pośrednią między dwoma pasami, idź dokładnie po linii i wyprowadzaj maszynkę krótkimi, lekkimi ruchami. Przy następnej linii otwórz dźwignię bardziej albo załóż półnakładkę i idź tak dalej aż do linii prowadzącej, a od linii prowadzącej w górę. Między przejściami zmiataj luźne włosy albo delikatnie zdmuchuj je suszarką, bo luźne włosy leżące na głowie ukrywają linie.",
      },
      {
        name: "Wymaż pozostałe linie w świetle",
        text: "Zczesz włosy w dół i spójrz w świetle. Wszędzie tam, gdzie została delikatna linia albo ciemniejsza plama, użyj dokładnie długości pośredniej tylko w tym miejscu. Nie przesuwaj całego fade wyżej. Wir na karku przepracuj z kilku kierunków lekką ręką.",
      },
      {
        name: "Zrób część do skóry i kontur",
        text: "Lekko naciągnij skórę i oczyść sam dół golarką foliową. Jeśli używasz brzytwy, tylko z nowym ostrzem, po włosie, jednym pociągnięciem. Jeśli skóra się zaczerwieni albo zapiecze, przerwij. Potem trymerką zrób kontur uszu, baczków i karku, podążając za naturalną linią i nie tnąc zbyt wysoko.",
        image: { src: img("may-cao-luoi-lam-phan-sat-da-o-gay"), alt: "Barber naciąga dwoma palcami skórę na karku klienta, a małą czarną golarkę foliową trzyma płasko na skórze za uchem", caption: "Dwa palce naciągają skórę, a golarka foliowa leży płasko na dolnej części." },
      },
      {
        name: "Sprawdź obie strony i tył w dobrym świetle",
        text: "Przenieś klienta w dobre światło albo włącz lampę. Gdy klient siedzi prosto i patrzy w lustro, porównaj obie strony: fade na tej samej wysokości, baczki równe. Potem spójrz z lewej, z prawej, kucnij na wysokość oczu i sprawdź tył. Poproś klienta o lekkie przechylenie głowy, żeby drobne linie lepiej było widać w świetle, i od razu popraw wszystko, co nie jest gładkie.",
      },
      {
        name: "Połącz fade z górą",
        text: "Utnij górę od linii prowadzącej z przodu, tak jak w lekcji o podstawach strzyżenia męskiego. Potem wtop miejsce, gdzie fade spotyka górę, nożyczkami po grzebieniu albo maszynką po grzebieniu. Prowadź grzebień równo w górę bez zatrzymywania, aż po przesunięciu dłoni w górę nie wyczujesz krawędzi. Im krótsza góra, tym gładsze musi być to połączenie, bo nie ma długich włosów, które by je przykryły.",
        image: { src: img("tong-do-tren-luoc-noi-fade-voi-phan-dinh"), alt: "Barber trzyma czarny grzebień unoszący warstwę włosów klienta, a drugą ręką prowadzi maszynkę bez nakładki wzdłuż grzbietu grzebienia", caption: "Maszynka po grzebieniu na styku boków z górą." },
      },
      {
        name: "Wykończ, zapisz i posprzątaj",
        text: "Zmieć wszystkie luźne włosy. Jeśli klient ma wrażliwą skórę i się zgadza, nałóż odrobinę bezzapachowego kremu kojącego na świeżo ogoloną okolicę. Ułóż górę, pokaż klientowi, jak robić to w domu, i pokaż lusterko ręczne, żeby zobaczył boki i kark. Zapisz w karcie klienta wysokość, nakładki i ustawienie dźwigni. Gdy klient wyjdzie, wyczyść włosy z ostrza maszynki, zdezynfekuj narzędzia, naoliwij ostrze i wrzuć ostrze brzytwy do pojemnika na ostre odpady.",
        image: { src: img("vuot-san-pham-tao-kieu-sau-khi-cat-fade"), alt: "Barber wciera w górę włosów klienta produkt do stylizacji dłońmi, boki są już krótkie i zadbane" },
      },
    ],
  },
  faq: [
    {
      q: "Od czego zaczyna się cięcie fade?",
      a: "Od linii prowadzącej: jedną nakładką, od linii włosów w górę do wysokości ustalonej z klientem, dookoła głowy na tej samej wysokości. Obszar pod linią prowadzącą dzieli się potem na dwa lub trzy pasy, dolny najkrótszy, i dopiero wtedy pasy się wtapia.",
    },
    {
      q: "Fade robi się na mokrych czy suchych włosach?",
      a: "W schemacie lekcji włosy są czyste i suche, zczesane w dół, zanim ustawisz linię prowadzącą. Między przejściami maszynki zmiataj luźne włosy albo delikatnie je zdmuchuj suszarką, bo luźne włosy ukrywają linie.",
    },
    {
      q: "Jak pozbyć się linii między dwoma pasami fade?",
      a: "Użyj długości pomiędzy tymi dwoma pasami, z dźwignią otwartą w połowie albo półnakładką, i idź tylko po linii, a potem wyprowadź maszynkę łukiem. Nie przechodź po całym obszarze ani wyżej, bo to podniesie cały fade wyżej, niż chciał klient.",
    },
    {
      q: "Dlaczego w miejscu zatrzymania trzeba wyprowadzić maszynkę łukiem?",
      a: "Wyprowadzenie łukiem sprawia, że ostrze opuszcza włosy stopniowo, więc miejsce zatrzymania zanika. Zatrzymanie i zdjęcie maszynki prosto albo mocny nacisk zamieniają miejsce zatrzymania w linię i dziurę. Ruch wychodzi z rozluźnionego nadgarstka, nie z całego ramienia.",
    },
    {
      q: "Jedna strona fade jest wyżej niż druga. Jak to naprawić?",
      a: "Jedyną naprawą jest podniesienie niższej strony do poziomu drugiej, bo włosów raz skróconych nie da się obniżyć z powrotem. Dlatego obie strony porównuje się zaraz po ustawieniu linii prowadzącej, gdy różnicę jeszcze łatwo poprawić.",
    },
    {
      q: "Golarka foliowa czy brzytwa do części do skóry w skin fade?",
      a: "Obie się sprawdzają. Golarka foliowa jest łagodniejsza dla skóry. Do brzytwy używa się wyłącznie nowego, jednorazowego ostrza, po włosie, jednym pociągnięciem. Przerwij, jeśli skóra się zaczerwieni albo klient poczuje pieczenie, i nie goli się na gładko skóry głowy z raną lub stanem zapalnym.",
    },
  ],
  related: ["cat-nam-fade-hieu-dung", "cat-nam-co-ban", "cat-nam-tao-kieu", "ve-sinh-dung-cu"],
};

export default article;
