import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-tang-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "co-to-jest-cieniowanie-wlosow",
  lesson: "cat-nu-tang-hieu-dung",
  category: "hair",
  title: "Co to jest cieniowanie włosów? Kąty 0°, 45°, 90° i 180° oraz jak zachować długość",
  metaTitle: "Co to jest cieniowanie włosów? Kąty i zachowanie długości",
  metaDescription:
    "Co to jest cieniowanie włosów (strzyżenie warstwowe), co warstwy zabierają z końcówek, czy cieniować cienkie włosy, kąty 0°, 45°, 90°, 180° i typowe błędy.",
  keyword: "co to jest cieniowanie włosów",
  keywords: [
    "strzyżenie warstwowe",
    "czy cienkie włosy cieniować",
    "kąty podniesienia pasma przy strzyżeniu",
    "warstwy bez skracania włosów",
    "linia prowadząca ruchoma i stała",
    "warstwy przy twarzy",
    "błędy przy cieniowaniu włosów",
  ],
  excerpt: "Warstwy dają włosom lekkość i pełność, ale zabierają ciężar z końcówek. O tym, gdzie padną warstwy i ile zostanie długości, decydują kąt podniesienia i kierunek ciągnięcia włosów.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("toc-tang-dai-co-tang-om-mat-sau-khi-cat"),
    alt: "Kobieta o miodowo-blond włosach sięgających poniżej ramion, świeżo zacieniowanych, z dwoma pasmami przy twarzy zaczynającymi się przy brodzie, siedzi w salonie w paryskim stylu",
  },
  takeaways: [
    "Cieniowanie sprawia, że włosy na górze są krótsze niż te pod spodem. Włosy stają się lżejsze i pełniejsze, ale **końcówki tracą trochę ciężaru**.",
    "Grube, ciężkie włosy dobrze znoszą warstwy. Cienkie, delikatne włosy potrzebują **niewielu, długich warstw**, inaczej końcówki robią się przezroczyste.",
    "Żeby warstwy zachowały długość, górę unosi się pod **180°**, prosto w górę. Cięcie pod 90° na całej głowie zabiera długim włosom długość.",
    "Im dalej włosy są od stałej linii prowadzącej, tym dłużej zostają. Przeciągnij przód do tyłu, żeby zachować długość z przodu; przeciągnij do przodu, żeby okalać twarz.",
    "Zaczynanie dłużej, niż planujesz, stanie dokładnie przed sekcją i częsta kontrola krzyżowa zapobiegają wszystkim czterem typowym błędom.",
  ],
  intro: [
    "Co to jest cieniowanie włosów i dlaczego prawie każdy klient z długimi włosami prosi o nie tymi samymi słowami: lżej, więcej objętości, więcej ruchu, ale proszę nie skracać? Mówiąc prosto, strzyżenie warstwowe sprawia, że włosy na górze są krótsze niż te pod spodem, więc długości zachodzą na siebie jak dachówki. Prośba klienta jest w pełni wykonalna, o ile fryzjer naprawdę rozumie jedną rzecz: kąt podniesienia pasma.",
    "Artykuł opisuje lekcję „Cięcie w warstwy: zrozum, jak uzyskać lekkość i ruch bez utraty długości” z kursu fryzjerskiego (Hair) w VaraaAi Academy, czyli teoretyczną część tematu. Po lekturze wiesz, co warstwy dają, a co zabierają, ile cieniowania zniosą dane włosy, co dają cztery kąty podniesienia i dlaczego kierunek ciągnięcia włosów decyduje o długości z przodu. Praktyczny przebieg opisuje artykuł [jak ostrzyc długie włosy w warstwy](lesson:cat-nu-tang).",
  ],
  sections: [
    {
      id: "co-to-jest-cieniowanie-wlosow-i-czym-rozni-sie-od-ciecia-na",
      title: "Co to jest cieniowanie włosów i czym różni się od cięcia na jedną długość",
      blocks: [
        { p: "W cięciu na jedną długość każde pasmo kończy się na tej samej linii. Cały ciężar jest na końcówkach, więc linia wygląda na gęstą i ciężką, jak w bobie." },
        { img: { src: img("toc-cat-bang-duong-vien-thang-goc-0-do"), alt: "Miodowo-blond bob widziany z tyłu, końcówki tworzą jedną gęstą, równą linię prosto w poprzek w połowie karku", caption: "Jedna długość: każdy włos kończy się na jednej linii, a cały ciężar jest na końcówkach." } },
        { p: "W cięciu warstwowym włosy na górze są krótsze niż te pod spodem. Warstwy zachodzą na siebie, końcówki stają się lżejsze, a włosy zyskują objętość i ruch. Długie włosy są mniej ciężkie, mniej przylegają płasko do głowy i łatwiej je układać suszarką." },
        { p: "Ceną cieniowania jest **ciężar na końcówkach**. Każda dodatkowa warstwa to włosy, które już nie sięgają do obrysu. Na grubych włosach tego właśnie chce klient. Na cienkich, delikatnych włosach zbyt wiele warstw sprawia, że końcówki są rzadkie i przezroczyste i wyglądają na zniszczone. Dlatego pierwsze pytanie fryzjera brzmi: ile warstw te włosy udźwigną, a dopiero potem: jaką fryzurę wyciąć." },
      ],
    },
    {
      id: "cienkie-grube-czy-krecone-czy-cieniowac-wlosy",
      title: "Cienkie, grube czy kręcone: czy cieniować włosy",
      blocks: [
        { p: "Zanim sięgniesz po nożyczki, oceń włosy tak, jak opisuje artykuł o [konsultacji fryzjerskiej](lesson:toc-tu-van-chia-vung-hieu-dung): grube czy cienkie, proste czy kręcone i gdzie są wiry. Ta sama fryzura w warstwach na czterech różnych głowach daje cztery różne efekty." },
        { img: { src: img("doc-mai-toc-truoc-khi-cat-tang"), alt: "Fryzjerka obiema rękami rozdziela suche blond włosy klientki prostym przedziałkiem na czubku głowy, żeby ocenić ich gęstość" } },
        {
          table: {
            head: ["Włosy", "Co robią warstwy", "Jak ciąć"],
            rows: [
              ["Grube, ciężkie", "Lżejsze, mniej masy na końcówkach", "Dobrze znoszą warstwy, mogą być wyraźnie widoczne"],
              ["Cienkie, delikatne", "Końcówki łatwo robią się rzadkie i strzępiaste", "Niewiele długich warstw, żeby końcówki zostały gęste"],
              ["Kręcone", "Nadają lokom kształt", "Tnij dłużej, niż planujesz, albo na sucho znaną ci techniką"],
              ["Wir na czubku głowy", "Krótkie warstwy w tym miejscu sterczą prosto w górę", "Zostaw warstwy przy wirze dostatecznie długie"],
            ],
          },
        },
        { img: { src: img("toc-xoan-co-len-khi-kho"), alt: "Kobieta z suchymi kasztanowymi lokami, a fryzjerka unosi jeden lok czubkiem palca i lok odskakuje z powrotem", caption: "Kręcone włosy mocno się podkurczają po wyschnięciu. Długość na mokro nie jest długością, z którą klient wyjdzie z salonu." } },
        { img: { src: img("xoay-toc-o-dinh-dau"), alt: "Zbliżenie na czubek głowy mężczyzny o ciemnobrązowych włosach, włosy rosną spiralą zgodnie z ruchem wskazówek zegara z jednego punktu", caption: "Wir na czubku głowy. Warstwy ścięte tu zbyt krótko nie położą się." } },
        { note: "Klient z cienkimi włosami proszący o „dużo warstw, żeby włosy były gęstsze” to bardzo częsta sytuacja. Warstwy nie zagęszczają włosów, tylko zabierają je z końcówek. Powiedz to przed cięciem i zaproponuj niewiele długich warstw.", kind: "tip", title: "Bądź szczery przy cienkich włosach" },
      ],
    },
    {
      id: "katy-podniesienia-pasma-przy-strzyzeniu-0-45-90-i-180",
      title: "Kąty podniesienia pasma przy strzyżeniu: 0°, 45°, 90° i 180°",
      blocks: [
        { p: "Kąt podniesienia to kąt, pod jakim odciągasz sekcję od głowy. Im wyżej unosisz włosy przy cięciu, tym bardziej różnią się długości po opadnięciu. Poniższe cztery liczby to nazwy używane w zawodzie." },
        {
          table: {
            head: ["Kąt", "Jak trzymasz włosy", "Efekt"],
            rows: [
              ["0°", "Włosy opadają prosto w dół", "Linia na jedną długość, jak w bobie"],
              ["45°", "Uniesione ukośnie w dolnej części", "Włosy piętrzą się nisko i zachowują ciężar; nazywa się to cieniowaniem stopniowanym (graduacją) albo niskimi warstwami"],
              ["90°", "Pod kątem prostym do skóry głowy, dokładnie w miejscu cięcia", "Równe warstwy podążające za kształtem głowy; pasuje do krótkich i średnich włosów, długie tracą długość"],
              ["180°", "Uniesione prosto w górę, na czubek głowy", "Najkrótsze na górze, dłuższe niżej; długie warstwy, które zachowują długość"],
            ],
          },
        },
        { img: { src: img("goc-nang-45-do-tang-thap"), alt: "Fryzjerka za klientką unosi ukośnie sekcję mokrych włosów w dolnej części tyłu głowy i ustawia nożyczki, górne włosy są wpięte", caption: "Uniesione ukośnie nisko: włosy piętrzą się i zachowują ciężar." } },
        { img: { src: img("goc-nang-90-do-vuong-goc-da-dau"), alt: "Fryzjerka ciągnie pionową sekcję za czubkiem głowy prosto do tyłu, pod kątem prostym do skóry głowy, trzymając ją grzebieniem między dwoma palcami", caption: "90°: sekcja pod kątem prostym do skóry głowy dokładnie w miejscu cięcia." } },
        { img: { src: img("goc-nang-180-do-tang-dai-o-dinh"), alt: "Fryzjerka czesze włosy na czubku głowy klientki prosto ku sufitowi, trzyma je między dwoma palcami i tnie prosto w poprzek nad nimi", caption: "180°: włosy z góry uniesione prosto w górę. To kąt dla długich warstw." } },
        { p: "Dla klienta z długimi włosami, który chce warstw bez utraty długości, odpowiedzią na górze jest 180°. Włosy na górze leżą najbliżej punktu cięcia, więc wychodzą najkrótsze. Im niżej rosną, tym dalej mają do punktu cięcia, więc po opadnięciu są dłuższe. Jeśli tniesz pod kątem 90° na całej głowie, każda sekcja ma tę samą długość mierzoną od skóry głowy, więc długie włosy tracą końcówki." },
        { note: "0°, 45°, 90° i 180° to powszechne nazwy. Każda szkoła mierzy je i nazywa trochę inaczej, a nauczanie różni się między krajami, ale idea jest ta sama. Artykuł jest pomocą szkoleniową i nie zastępuje kwalifikacji zawodowych.", kind: "info", title: "O nazwach kątów" },
      ],
    },
    {
      id: "ruchoma-i-stala-linia-prowadzaca-oraz-przeciaganie-pasm",
      title: "Ruchoma i stała linia prowadząca oraz przeciąganie pasm",
      blocks: [
        { p: "Linia prowadząca to ścięta sekcja, którą traktujesz jako punkt odniesienia dla kolejnych sekcji. Są dwa rodzaje i dają bardzo różne efekty." },
        {
          ul: [
            "**Ruchoma linia prowadząca.** Każda nowa sekcja zabiera trochę z tej, którą właśnie ścięto, i jest cięta do niej. Linia prowadząca przesuwa się razem z tobą dookoła głowy, a efektem są równe warstwy.",
            "**Stała linia prowadząca.** Linia prowadząca zostaje w jednym miejscu, a każdą sekcję ciągniesz dokładnie do tego miejsca, żeby ją ściąć. Im dalej sekcja jest od linii prowadzącej, tym dłużej zostaje.",
          ],
        },
        { p: "W jednym cięciu często używa się obu: ruchomej w jednym obszarze i stałej w innym. Używając stałej linii prowadzącej, **przeciągasz** włosy: odsuwasz je od miejsca, w którym naturalnie opadają, żeby je ściąć. Kierunek ciągnięcia decyduje o tym, co zostanie długie, a co krótkie." },
        {
          table: {
            head: ["Co chcesz osiągnąć", "Pociągnij włosy", "Efekt"],
            rows: [
              ["Zachować długość z przodu", "Włosy z przodu do tyłu, do linii prowadzącej z tyłu", "Włosy z przodu zostają dłuższe"],
              ["Warstwy okalające twarz", "Do przodu", "Krótkie przy twarzy, stopniowo dłuższe ku tyłowi"],
            ],
          },
        },
        { note: "Wielu początkujących fryzjerów traci długość z przodu tylko dlatego, że nie zauważa, w którą stronę ciągnie włosy. Przed każdym cięciem zapytaj siebie: czy ta sekcja jest przesuwana do przodu, czy do tyłu od miejsca, w którym opada?", kind: "tip", title: "Zawsze wiedz, w którą stronę ciągniesz" },
      ],
    },
    {
      id: "najpierw-obrys-potem-warstwy-na-koncu-pasma-okalajace-twarz",
      title: "Najpierw obrys, potem warstwy, na końcu pasma okalające twarz",
      blocks: [
        { p: "Zwykle najpierw tnie się zewnętrzny obrys pod kątem 0° dokładnie do długości ustalonej z klientem. Obrys to długość całej fryzury. Warstwy w środku tnie się potem i muszą łagodnie łączyć się z obrysem, nigdy w niego nie wchodzić. Warstwy ścięte zbyt krótko w stosunku do obrysu zostawiają rzadkie końcówki i widoczne załamanie między obiema częściami." },
        { h3: "Warstwy okalające twarz: to, co klient widzi w lustrze każdego dnia" },
        { p: "Warstwy wokół twarzy to część, którą klient zauważa najbardziej. Ustal, gdzie zaczyna się najkrótsza warstwa: przy kości policzkowej, brodzie czy obojczyku. Potem zacznij odrobinę dłużej, niż zamierzasz, bo zawsze możesz skrócić." },
        { p: "Zapytaj też, jak klient nosi włosy w domu, bo odpowiedź zmienia cięcie:" },
        {
          ul: [
            "**Często je wiąże.** Zbyt krótkie boczne warstwy wystają z kucyka.",
            "**Suszy je naturalnie.** Na prostych, cienkich włosach dużo krótkich warstw łatwo wygląda na poszarpane. Mniej, dłuższych warstw łatwiej pielęgnować.",
            "**Suszy suszarką każdego ranka.** Włosy w warstwach łatwiej układać suszarką, więc pokaż, jak suszyć pasma przy twarzy. Zobacz też [układanie włosów suszarką](lesson:say-tao-kieu-hieu-dung).",
          ],
        },
        { p: "Końce warstw ścięte równo wyglądają wyraźnie. Pointowanie końców warstw zmiękcza je, więc łączą się ze sobą bardziej naturalnie." },
        { note: "Przy cięciu włosów z przodu twarzy końcówki nożyczek zawsze kierujesz od twarzy klienta i prosisz o zamknięcie oczu, żeby ścięte włosy nie wpadały do oczu.", kind: "warn", title: "Bezpieczeństwo wokół twarzy" },
      ],
    },
    {
      id: "jak-utrzymac-rowne-warstwy-i-cztery-typowe-bledy-przy-cienio",
      title: "Jak utrzymać równe warstwy i cztery typowe błędy przy cieniowaniu włosów",
      blocks: [
        { p: "Kąt poprawny w teorii nadal może zawieść na głowie klienta, bo trzy drobiazgi zmieniają go, a ty tego nie zauważasz." },
        {
          ul: [
            "**Naciąg.** Utrzymuj go lekki i równy, jak przy [cięciu boba](lesson:cat-nu-bang-hieu-dung). Warstwy cięte z mocnym naciągiem po wyschnięciu podkurczają się, są krótsze i nierówne.",
            "**Wilgotność.** Utrzymuj włosy równomiernie wilgotne za pomocą spryskiwacza. Tam, gdzie część włosów jest sucha, a część mokra, rozciągają się i kurczą inaczej.",
            "**Gdzie stoisz.** Twoje ciało ma być dokładnie przed sekcją, którą tniesz. Jeśli staniesz z boku, ręce ciągną w tę stronę i zmieniają kąt, a ty o tym nie wiesz.",
          ],
        },
        { img: { src: img("xit-am-deu-toc-khi-cat-tang"), alt: "Fryzjerka stoi za klientką i zrasza wodą z metalowego spryskiwacza blond włosy podzielone na sekcje i starannie spięte", caption: "Zrosz ponownie wyschnięte miejsca, zanim będziesz kontynuować, żeby cała głowa była tak samo wilgotna." } },
        { h3: "Kontrola krzyżowa i balans" },
        { p: "Tam, gdzie cięcie szło pionowymi sekcjami, sprawdź poziomymi, i odwrotnie. Zetnij wszystko, co wystaje. Potem pociągnij w dół dwa najkrótsze pasma po obu stronach twarzy i zobacz, czy są na tej samej wysokości. Po wysuszeniu spójrz jeszcze raz: czy objętość jest równa po obu stronach i czy gdzieś nie ma dziury?" },
        { h3: "Cztery błędy i na co zwracać uwagę" },
        {
          table: {
            head: ["Błąd", "Dlaczego się zdarza", "Jak go uniknąć"],
            rows: [
              ["Warstwy na górze tak krótkie, że sterczą jak czapka", "Zbyt dużo ścięte na górze, zwłaszcza przy wirze", "Zetnij odrobinę, pozwól włosom opaść i spójrz, potem zetnij więcej"],
              ["Rzadkie, przezroczyste końcówki", "Zbyt wiele warstw jak na gęstość włosów albo warstwy zbyt krótkie w stosunku do obrysu", "Niewiele długich warstw na cienkich włosach; nigdy nie tnij warstw w obrys"],
              ["Niezrównoważone dwie strony twarzy", "Stanie z boku, inny naciąg po każdej stronie, brak porównania", "Ta sama linia prowadząca i naciąg; porównaj w lustrze dwa najkrótsze pasma"],
              ["Utracona długość z przodu", "Przeciąganie w złą stronę", "Żeby przód został długi, pociągnij włosy z przodu do tyłu"],
            ],
          },
        },
        { p: "Wszystkie cztery sprowadzają się do trzech nawyków: zaczynaj długo, trzymaj włosy pod właściwym kątem i często sprawdzaj." },
      ],
    },
    {
      id: "po-cieciu-narzedzia-i-notatki-na-nastepny-raz",
      title: "Po cięciu: narzędzia i notatki na następny raz",
      blocks: [
        { p: "Nożyczki, grzebienie i klamry czyść i dezynfekuj po każdym kliencie zgodnie z instrukcją produktu, jak w artykule o [dezynfekcji narzędzi](lesson:ve-sinh-dung-cu). Zasady higieny i przepisy dotyczące wykonywania zawodu różnią się w zależności od kraju, więc sprawdź przepisy w miejscu, w którym pracujesz." },
        { p: "Cięcie warstwowe da się dokładnie powtórzyć tylko wtedy, gdy pamiętasz dwie rzeczy: długość i miejsce, w którym zaczynają się pasma przy twarzy. W VaraaAi zapisz obie w notatkach klienta w zakładce [Klienci](lesson:khach-hang) i przeczytaj je ponownie przy następnej [wizycie](lesson:lich-hen), żeby ściąć włosy tak samo. Jeśli strona rezerwacji salonu nie ma jeszcze cięcia w warstwy, [dodaj usługę](lesson:dich-vu) z czasem trwania wystarczającym na konsultację i suszenie." },
      ],
    },
  ],
  faq: [
    {
      q: "Co to jest cieniowanie włosów i czym różni się od cięcia na jedną długość?",
      a: "W cięciu na jedną długość każde pasmo kończy się na tej samej linii, więc końcówki są gęste i ciężkie. W cięciu warstwowym włosy na górze są krótsze niż te pod spodem i zachodzą na nie jak dachówki. Włosy stają się lżejsze, mają objętość i ruch, ale końcówki tracą trochę ciężaru.",
    },
    {
      q: "Czy cieniować cienkie włosy?",
      a: "Można, ale niewiele długich warstw. Warstwy zabierają ciężar z końcówek, więc dużo cieniowania na cienkich, delikatnych włosach sprawia, że końcówki są rzadkie i przezroczyste. Warstwy nie zagęszczają włosów.",
    },
    {
      q: "Czy cieniowanie skraca włosy?",
      a: "Niekoniecznie. Przy długich włosach fryzjer tnie obrys na ustaloną długość i unosi górę prosto w górę pod 180°, dzięki czemu powstają długie warstwy: najkrótsze na górze, a im niżej, tym dłuższe. Długość tracisz tylko wtedy, gdy całą głowę tniesz pod kątem 90° albo gdy warstwy wchodzą w obrys.",
    },
    {
      q: "Jaka jest różnica między kątem 90° a 180°?",
      a: "Pod kątem 90° sekcję trzyma się pod kątem prostym do skóry głowy w miejscu cięcia, co daje równe warstwy podążające za kształtem głowy i pasuje do krótkich i średnich włosów. Pod kątem 180° włosy unosi się prosto w górę, na czubek głowy, co daje długie warstwy zachowujące długość. To powszechne nazwy, a szkoły mierzą je trochę inaczej.",
    },
    {
      q: "Dlaczego włosy na górze mi sterczą po cieniowaniu?",
      a: "Bo warstwy na górze ścięto zbyt krótko, zwykle właśnie przy wirze. Krótkie włosy przy wirze nie są dość ciężkie, żeby się położyć. Żeby tego uniknąć, zetnij najpierw odrobinę, pozwól włosom opaść i spójrz, a włosy przy wirze zostaw dostatecznie długie.",
    },
    {
      q: "Na co zwracać uwagę przy cieniowaniu kręconych włosów?",
      a: "Warstwy nadają lokom kształt, ale kręcone włosy mocno się podkurczają po wyschnięciu. Dlatego fryzjer tnie je dłużej, niż planował, albo na sucho techniką, której się nauczył, żeby długość na sucho była taka, jakiej chciał klient.",
    },
  ],
  related: ["cat-nu-tang", "toc-tu-van-chia-vung-hieu-dung", "cat-nu-bang-hieu-dung", "cat-mai-hieu-dung"],
};

export default article;
