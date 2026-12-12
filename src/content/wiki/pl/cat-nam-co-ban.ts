import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-co-ban/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "strzyzenie-meskie-krok-po-kroku",
  lesson: "cat-nam-co-ban",
  category: "hair",
  title: "Strzyżenie męskie krok po kroku: 12 kroków od maszynki na bokach do czystego konturu",
  metaTitle: "Strzyżenie męskie krok po kroku: maszynka i nożyczki",
  metaDescription:
    "Strzyżenie męskie krok po kroku: pasek na szyję, konsultacja, maszynka z nakładką na bokach i karku, nożyczki po grzebieniu, linia na górze, kontur i baczki.",
  keyword: "strzyżenie męskie krok po kroku",
  keywords: [
    "jak ostrzyc faceta krok po kroku",
    "strzyżenie męskie maszynką krok po kroku",
    "strzyżenie męskie nożyczkami krok po kroku",
    "strzyżenie klasyczne męskie krok po kroku",
    "jak ostrzyc faceta maszynką",
    "jak ostrzyc faceta maszynką w domu",
    "strzyżenie męskie na mokro czy na sucho",
  ],
  excerpt: "Klasyczne krótkie strzyżenie męskie we właściwej kolejności: boki i tył maszynką, wtopione w górę nożyczkami po grzebieniu, góra cięta według linii prowadzącej, a na końcu kontur.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-cat-toc-nam-trong-tiem-barber-sang-trong"),
    alt: "Barber w fioletowej kamizelce trzyma grzebień za klientem w czarnej pelerynie, w ciemnym barbershopie z drewnianymi boazeriami i lustrami w mosiężnych ramach",
  },
  takeaways: [
    "Przed cięciem ustal cztery rzeczy: jak krótkie mają być boki, ile zostaje na górze, czy kark ma być kwadratowy czy zaokrąglony i gdzie kończą się baczki.",
    "Strzyż ustaloną nakładką **albo dłuższą**, trzymaj ją płasko, prowadź maszynkę pod włos, a na guzie ciemieniowym wyprowadź ją ruchem nadgarstka na zewnątrz.",
    "Pierwsza sekcja z przodu góry to **linia prowadząca**: każda kolejna sekcja zabiera trochę poprzedniej i zachowuje to samo uniesienie.",
    "Krócej albo bez nakładki idź tylko na samym dolnym brzegu i tylko wtedy, gdy klient wcześniej się na to zgodził.",
    "Zanim klient wyjdzie, zapisz w karcie nakładkę, długości i kształt karku, a następną wizytę umów za około 3–5 tygodni.",
  ],
  intro: [
    "Strzyżenie męskie krok po kroku zaczyna się od cięcia, które każdy barber musi znać na pamięć: klasycznej krótkiej fryzury, w której krótkie boki i tył miękko przechodzą w dłuższą górę i czysty kontur. Nie potrzeba do niej specjalnych narzędzi. Potrzebna jest właściwa kolejność i ręka, która się nie spieszy.",
    "Artykuł opiera się na schemacie lekcji VaraaAi Academy „Podstawy strzyżenia męskiego: praktyka krok po kroku” z kursu Fryzjerstwo, od owinięcia szyi paskiem po zamiatanie włosów spod fotela. Jeśli się go trzymasz, wykonasz całą krótką fryzurę męską i sprawdzisz ją, zanim klient wstanie. Powody każdego ruchu znajdziesz w artykule z teorią: [podstawy strzyżenia męskiego](lesson:cat-nam-co-ban-hieu-dung).",
  ],
  sections: [
    {
      id: "klasyczne-krotkie-strzyzenie-meskie-i-cztery-rzeczy-do-ustal",
      title: "Klasyczne krótkie strzyżenie męskie i cztery rzeczy do ustalenia z klientem",
      blocks: [
        { p: "Zanim włączysz maszynkę, oboje musicie wyobrażać sobie to samo cięcie. Przy klasycznej krótkiej fryzurze wystarczą cztery pytania, tak jak w artykule [jak dzielić włosy do strzyżenia](lesson:toc-tu-van-chia-vung)." },
        {
          table: {
            head: ["Zapytaj klienta", "Ustal to przez"],
            rows: [
              ["Jak krótkie boki", "Konkretną nakładkę"],
              ["Ile zostaje na górze", "Palce: „mniej więcej tyle”"],
              ["Kark kwadratowy czy zaokrąglony", "Jedno albo drugie, powiedziane wyraźnie"],
              ["Gdzie kończą się baczki", "Wskaż miejsce na twarzy klienta"],
            ],
          },
        },
        { p: "Zapytaj też, jak wyglądało poprzednie strzyżenie i czy coś się klientowi nie podobało. To, co mu się nie podobało, często jest ważniejsze niż to, co mu się podobało. Rozmawiając, rozczesz włosy w kilku kierunkach, żeby znaleźć wiry, i obejrzyj skórę głowy." },
        { note: "Numery nakładek różnią się między markami maszynek. Jeśli nowy klient podaje numer, do którego przywykł u innego barbera, zacznij od dłuższej nakładki i schodź niżej.", kind: "tip", title: "Z praktyki zawodowej" },
      ],
    },
    {
      id: "strzyzenie-meskie-na-mokro-czy-na-sucho",
      title: "Strzyżenie męskie na mokro czy na sucho",
      blocks: [
        { p: "W lekcji włosy są przed cięciem równomiernie zwilżone drobną mgiełką. Wielu barberów pracuje natomiast maszynką na czystych, suchych włosach i zwilża je dopiero do pracy nożyczkami na górze. Obie metody są w porządku, o ile włosy są czyste, rozczesane na gładko i bez splątań." },
        { p: "Unikaj włosów, z których kapie woda. Rozczesuj je podczas spryskiwania, w kierunku naturalnego opadania, i przestań, gdy są równomiernie wilgotne." },
      ],
    },
    {
      id: "cztery-kontrole-podczas-jednego-strzyzenia-meskiego",
      title: "Cztery kontrole podczas jednego strzyżenia męskiego",
      blocks: [
        { p: "Początkujący zwykle tną bez przerwy i patrzą dopiero na koniec, kiedy trudno już cokolwiek poprawić. Doświadczony barber zatrzymuje się i sprawdza po każdym etapie, a każda kontrola trwa kilka sekund." },
        {
          ol: [
            "**Po przejściu maszynką.** Zczesz włosy w dół i przejdź jeszcze raz w innym kierunku, żeby nie ominąć włosów, które za pierwszym razem leżały płasko.",
            "**Po cięciu góry.** Sprawdź krzyżowo sekcjami w poprzek głowy, od boku do boku, i skróć każdy wystający kosmyk.",
            "**Po wtopieniu góry w boki.** Przesuń dłonią od dołu do góry i obejrzyj profil. Do konturu przejdź dopiero wtedy, gdy nie został żaden stopień.",
            "**Po konturze.** Głowa prosto, wzrok w lustro, dwa palce porównują baczki. Potem pokaż klientowi lusterko ręczne, żeby zobaczył kark.",
          ],
        },
        { p: "W połowie cięcia góry zatrzymaj się też raz, spójrz w lustro i zapytaj klienta, czy długość jest dobra. Zapytany, gdy włosy są jeszcze długie, może jeszcze coś zmienić." },
      ],
    },
    {
      id: "kark-kwadratowy-albo-zaokraglony-i-kiedy-na-dole-mozna-zdjac",
      title: "Kark kwadratowy albo zaokrąglony i kiedy na dole można zdjąć nakładkę",
      blocks: [
        { p: "Ani kark kwadratowy, ani zaokrąglony nie jest poprawniejszy od drugiego. Robisz dokładnie to, co ustalono na konsultacji. Przy konturze poproś klienta o lekkie pochylenie głowy do przodu, uporządkuj brzeg wzdłuż linii włosów i nie podnoś linii karku zbyt wysoko." },
        { img: { src: img("vien-gay-toc-nam-bang-tong-do-vien"), alt: "Barber stojący za klientem trzyma jedną ręką jego lekko pochyloną głowę, a drugą porządkuje linię karku małą czarną trymerką", caption: "Klient lekko pochyla głowę, a wolna ręka barbera trzyma ją stabilnie przy konturze karku." } },
        { p: "Na samym dole boków i karku barberzy bywają kuszeni, żeby pójść krócej dla czystszego efektu. Krótszej nakładki albo żadnej użyj na tym dolnym brzegu tylko wtedy, gdy klient wcześniej się na to zgodził. Bez takiej zgody zostaw, bo ściętych krótko włosów nie da się znowu wydłużyć." },
      ],
    },
    {
      id: "higiena-narzedzi-i-kiedy-nie-strzyc",
      title: "Higiena narzędzi i kiedy nie strzyc",
      blocks: [
        { p: "Maszynki, nakładki, grzebienie i nożyczki czyści się i dezynfekuje po każdym kliencie, zgodnie z instrukcją używanego środka dezynfekcyjnego. Paski na szyję i ostrza brzytwy są jednorazowe. Ostrze maszynki naoliwia się po dezynfekcji, żeby pracowało płynnie przy następnym kliencie." },
        { note: "Rana, stan zapalny albo wszy na skórze głowy oznaczają brak strzyżenia. Zasady higieny w salonach fryzjerskich różnią się w zależności od kraju, więc sprawdź przepisy obowiązujące tam, gdzie pracujesz. Zobacz też [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu) i [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam).", kind: "warn", title: "Bezpieczeństwo" },
      ],
    },
    {
      id: "zapisz-to-zeby-nastepnym-razem-klient-mogl-powiedziec-tylko",
      title: "Zapisz to, żeby następnym razem klient mógł powiedzieć tylko „tak samo jak ostatnio”",
      blocks: [
        { p: "Zadowolony klient zwykle wraca na dokładnie takie samo strzyżenie. Dlatego warto zapisać trzy szczegóły dzisiejszego cięcia: jaka nakładka na bokach, ile zostaje na górze, kark kwadratowy czy zaokrąglony. W VaraaAi wpisujesz je w notatkach klienta w [kartotece klientów](lesson:khach-hang). Następnym razem każdy, kto w salonie obsłuży klienta, może ostrzyc go dokładnie tak samo." },
        { p: "Krótkie strzyżenie trzyma kształt przez około 3–5 tygodni, więc umów następną wizytę, gdy klient jeszcze siedzi na fotelu. Możesz wpisać ją od razu do [kalendarza wizyt](lesson:lich-hen) salonu albo użyć [karty lojalnościowej](lesson:the-khach-quen), żeby dać klientowi powód do regularnych powrotów." },
      ],
    },
  ],
  howTo: {
    title: "Strzyżenie męskie krok po kroku: kolejność działań",
    id: "strzyzenie-meskie-krok-po-kroku-kolejnosc-dzialan",
    after: "klasyczne-krotkie-strzyzenie-meskie-i-cztery-rzeczy-do-ustal",
    lead: "Dwanaście kroków w kolejności z filmu lekcji: najpierw maszynka, potem nożyczki, na końcu kontur.",
    supplies: [
      "Maszynka i nakładki, wyczyszczone i zdezynfekowane",
      "Trymerka do konturu",
      "Grzebień do strzyżenia i nożyczki, wyczyszczone i zdezynfekowane",
      "Spryskiwacz z drobną mgiełką",
      "Jednorazowy papierowy pasek na szyję i peleryna",
      "Pędzel do karku i lusterko ręczne",
      "Odrobina produktu do stylizacji",
    ],
    steps: [
      {
        name: "Umyj ręce i owiń szyję paskiem",
        text: "Umyj ręce i sprawdź, czy maszynka, nakładki, grzebienie i nożyczki zostały wyczyszczone i zdezynfekowane po poprzednim kliencie. Owiń szyję klienta jednorazowym papierowym paskiem i dopiero na nim zapnij pelerynę. Pasek sprawia, że peleryna nie dotyka bezpośrednio skóry każdego klienta.",
        image: { src: img("quan-giay-co-truoc-khi-cat-toc-nam"), alt: "Barber owija białym papierowym paskiem szyję klienta siedzącego bokiem, czarna peleryna już leży na jego ramionach" },
      },
      {
        name: "Konsultacja i ustalenie długości",
        text: "Zadaj cztery pytania: o boki, górę, kształt karku i baczki. Boki ustal numerem nakładki, a górę palcami. Rozczesz włosy w kilku kierunkach, żeby znaleźć wiry, i obejrzyj skórę głowy, zanim zaczniesz.",
      },
      {
        name: "Zwilż włosy",
        text: "Spryskaj równomiernie, rozczesując podczas spryskiwania w kierunku naturalnego opadania włosów. Wystarczy, że będą równomiernie wilgotne, nigdy kapiące. Jeśli wolisz strzyc maszynką czyste, suche włosy, odłóż ten krok na moment tuż przed pracą nożyczkami.",
      },
      {
        name: "Przejdź boki maszynką z nakładką",
        text: "Załóż ustaloną nakładkę albo trochę dłuższą. Przyłóż ją płasko do głowy na linii włosów i prowadź pod włos, powoli i równo, a każde przejście niech trochę nachodzi na poprzednie. Przy guzie ciemieniowym zwolnij i wyprowadź maszynkę ruchem nadgarstka na zewnątrz. Przy uchu delikatnie zagnij je palcem, żeby nie przeszkadzało, i nigdy nie wciskaj mocno maszynki w głowę.",
        image: { src: img("di-tong-do-co-cu-nguoc-chieu-toc-moc"), alt: "Barber prowadzi maszynkę z czarną nakładką w górę boku głowy klienta, a drugą rękę opiera na górze głowy, żeby przytrzymać włosy", caption: "Nakładka płasko, maszynka idzie w górę. Wolna ręka trzyma włosy z góry z dala od maszynki." },
      },
      {
        name: "Przejdź tył od karku do kości potylicznej",
        text: "Tył robisz tak samo jak boki: zacznij od linii włosów na karku, idź w górę do kości potylicznej i wyprowadź maszynkę ruchem nadgarstka. Po jednym przejściu zczesz włosy w dół i przejdź jeszcze raz w innym kierunku, żeby nie ominąć żadnych włosów. Dopiero jeśli z klientem ustalono krótszy dolny brzeg, zmień teraz nakładkę na krótszą albo zdejmij ją, i to tylko wzdłuż tego dolnego brzegu.",
        image: { src: img("di-tong-do-tu-gay-len-xuong-cham"), alt: "Widok od tyłu: barber prowadzi maszynkę z nakładką w górę tyłu głowy klienta, a drugą rękę lekko opiera na jego szyi" },
      },
      {
        name: "Wtop w górę nożyczkami po grzebieniu",
        text: "Przyłóż grzebień blisko głowy w miejscu, gdzie skończyła się maszynka, zębami lekko odchylonymi na zewnątrz. Włosy, które wychodzą przez grzebień, tnij ostrzem równolegle do niego. Przesuwaj grzebień stopniowo w górę i coraz bardziej odchylaj, żeby włosy robiły się dłuższe ku górze. Przejdź wszystkie boki, a potem tył i nigdy nie zatrzymuj się długo w jednym miejscu, bo zostawisz stopień.",
        image: { src: img("keo-tren-luoc-noi-toc-hai-ben"), alt: "Barber trzyma czarny grzebień, podtrzymujący warstwę włosów klienta, i tnie nożyczkami włosy sterczące ponad grzbietem grzebienia", caption: "Ostrze biegnie równolegle do grzebienia i tnie tylko to, co wychodzi między zębami." },
      },
      {
        name: "Utnij linię prowadzącą na górze",
        text: "Wydziel górę od dwóch przednich rogów czoła do ciemienia. Weź cienką sekcję z przodu, unieś ją prosto w górę, pod kątem prostym do skóry głowy, trzymaj między palcem wskazującym a środkowym i utnij na ustaloną długość. To jest linia prowadząca. Każda kolejna sekcja za nią zabiera trochę włosów z poprzedniej, żeby za nią podążać, z tym samym uniesieniem, aż do ciemienia. Przy wirze zostaw trochę dłużej i użyj lekkiego naprężenia, żeby włosy nie sterczały.",
        image: { src: img("cat-duong-chuan-phan-dinh-toc-nam"), alt: "Barber trzyma sekcję włosów z góry głowy klienta między palcem wskazującym i środkowym, uniesioną prosto w górę, i tnie nożyczkami nad jego palcami", caption: "Sekcję unosisz pod kątem prostym do skóry głowy i tniesz nad palcami." },
      },
      {
        name: "Sprawdź górę krzyżowo",
        text: "Przed chwilą cięcie szło od przodu do tyłu. Teraz zczesz włosy w poziomych sekcjach od jednego boku do drugiego, trzymaj każdą między palcami i sprawdź, czy długość jest równa. Skróć każdy wystający kosmyk do pozostałych.",
        image: { src: img("kiem-tra-cheo-phan-dinh-toc-nam"), alt: "Barber unosi grzebieniem wysoko sekcję włosów z góry głowy klienta i trzyma ją między palcami, żeby sprawdzić długość" },
      },
      {
        name: "Wtop górę w boki",
        text: "W miejscu, gdzie boki spotykają górę, często zostaje jeszcze lekka krawędź. Użyj nożyczek po grzebieniu albo wytnij włosy w rogu na zewnątrz, aż przesuwając dłoń od dołu do góry nie wyczujesz stopnia. Obejrzyj w lustrze profil, żeby sprawdzić obie strony.",
      },
      {
        name: "Zrób kontur wokół uszu, baczki i kark",
        text: "Delikatnie zagnij ucho i trymerką podążaj za naturalnym łukiem linii włosów, nie tnąc zbyt wysoko. Obie baczki utnij na tę samą długość: klient siedzi prosto i patrzy w lustro, a ty przykładasz palec u dołu każdej, żeby je porównać. Na koniec wykończ kark w kształcie kwadratowym albo zaokrąglonym, zgodnie z ustaleniem, przy lekko pochylonej do przodu głowie klienta.",
        image: { src: img("vien-toc-quanh-tai-bang-tong-do-vien"), alt: "Barber zagina palcem ucho klienta i małą trymerką porządkuje obok niego linię włosów" },
      },
      {
        name: "Zmieć włosy, ułóż i pokaż lusterko",
        text: "Pędzlem do karku zmieć luźne włosy z karku i spod uszu, zdejmij pelerynę i wyrzuć papierowy pasek. Wmasuj odrobinę produktu do stylizacji tak, jak klient będzie to robić w domu, i pokaż mu, jak. Trzymaj lusterko ręczne za nim, żeby zobaczył kark i boki. Jeśli chce coś poprawić, zrób to od razu, zamiast pozwolić mu wrócić do domu i dopiero tam odkryć, że coś mu nie odpowiada.",
        image: { src: img("cho-khach-xem-gay-bang-guong-tay"), alt: "Barber trzyma okrągłe lusterko ręczne w mosiężnej oprawie za głową klienta, żeby widział świeżo ostrzyżony kark" },
      },
      {
        name: "Zapisz, umów i posprzątaj",
        text: "Zapisz w karcie klienta, jaka nakładka na bokach, ile na górze i czy kark kwadratowy czy zaokrąglony, a potem umów następną wizytę, zwykle za 3–5 tygodni. Gdy klient wyjdzie, wyczyść włosy z ostrza maszynki pędzelkiem, zdezynfekuj ostrze, nakładki, grzebienie i nożyczki zgodnie z instrukcją środka, naoliwij ostrze i zamieć włosy spod fotela.",
      },
    ],
  },
  faq: [
    {
      q: "Jakie są kroki podstawowego strzyżenia męskiego?",
      a: "Przygotowanie i pasek na szyję, konsultacja, zwilżenie włosów, maszynka z nakładką na bokach i z tyłu, wtopienie w górę nożyczkami po grzebieniu, cięcie góry według linii prowadzącej, kontrola krzyżowa, wtopienie góry w boki, kontur uszu, baczków i karku, a na końcu zmiecenie włosów, ułożenie i pokazanie klientowi lusterka ręcznego.",
    },
    {
      q: "Co strzyże się najpierw, boki czy górę?",
      a: "W schemacie lekcji najpierw boki i tył maszynką z nakładką, potem wtapia się je w górę nożyczkami po grzebieniu. Górę tnie się później nożyczkami, według linii prowadzącej z przodu. Na końcu jest wtapianie góry w boki i kontur.",
    },
    {
      q: "Czym jest linia prowadząca przy cięciu góry?",
      a: "To pierwsza cienka sekcja z przodu góry, uniesiona pod kątem prostym do skóry głowy i obcięta na ustaloną długość. Każda kolejna sekcja za nią zabiera trochę poprzedniej i jest cięta do niej, dzięki czemu góra jest równa od przodu aż do ciemienia.",
    },
    {
      q: "Kiedy można zdjąć nakładkę maszynki na dolnym brzegu?",
      a: "Tylko wtedy, gdy ustalono to wcześniej z klientem. Krótko ściętych włosów nie da się znowu wydłużyć, więc każda zmiana długości wymaga jego zgody. Jeśli nikt o to nie zapytał, zostań przy ustalonej nakładce.",
    },
    {
      q: "Strzyc włosy męskie na mokro czy na sucho?",
      a: "Obie metody się sprawdzają. W lekcji włosy są przed cięciem równomiernie zwilżone drobną mgiełką, a wielu barberów pracuje maszynką na czystych, suchych włosach i zwilża je tylko do pracy nożyczkami. W obu wariantach włosy muszą być czyste, rozczesane na gładko, bez splątań i nigdy kapiące.",
    },
    {
      q: "Czy mogę według tych kroków ostrzyc faceta w domu?",
      a: "Kolejność kroków zostaje taka sama. Początkujący powinien zacząć od nakładki dłuższej niż docelowa długość, trzymać ją płasko, nigdy nie wciskać maszynki mocno i nie zdejmować nakładki na dolnym brzegu. Rana, stan zapalny albo wszy na skórze głowy oznaczają brak strzyżenia.",
    },
  ],
  related: ["cat-nam-co-ban-hieu-dung", "toc-tu-van-chia-vung", "cat-nam-fade", "cat-nam-tao-kieu"],
};

export default article;
