import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-fade-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "co-to-jest-fade",
  lesson: "cat-nam-fade-hieu-dung",
  category: "hair",
  title: "Co to jest fade? Low, mid i high fade, skin fade i taper wyjaśnione",
  metaTitle: "Co to jest fade? Low, mid, high, skin fade i taper",
  metaDescription:
    "Co to jest fade, gdzie zaczynają się low, mid i high fade, czym skin fade różni się od tapera, skąd w fade biorą się linie i jak długo taka fryzura się trzyma.",
  keyword: "co to jest fade",
  keywords: [
    "co to jest fade w fryzjerstwie",
    "co to jest fade fryzura",
    "skin fade co to",
    "skin fade fryzura",
    "taper vs fade",
    "low fade vs mid fade vs high fade",
    "dlaczego fade ma linie",
  ],
  excerpt: "Fade to włosy, które od góry coraz bardziej się skracają, tak płynnie, że wygląda to jak zmiana odcienia. Wysokości, skin fade, taper i skąd w fade biorą się linie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("kieu-toc-fade-trung-binh-sat-da-nhin-nghieng"),
    alt: "Klient z profilu z mid fade: wokół ucha i na karku do skóry, stopniowo ciemniejący, przechodzący w dłuższą górę zaczesaną do tyłu",
  },
  takeaways: [
    "Fade to włosy, które **stopniowo skracają się ku dołowi**. Przejście musi być płynne, bez linii i stopni.",
    "Low fade zaczyna się tuż nad uchem, mid fade mniej więcej na linii skroni, high fade blisko guza ciemieniowego albo powyżej. To tylko punkty orientacyjne: ustalaj wskazując palcem na głowie klienta.",
    "W **skin fade** dół jest ogolony do skóry. **Taper** tylko stopniowo skraca linię włosów przy baczkach i na karku.",
    "Linię wymaż tam, gdzie jest, długością pośrednią. Nie podnoś całego fade wyżej, niż obiecano.",
    "Fade wygląda najlepiej przez pierwszy tydzień lub dwa. Wielu klientów wraca po około 2–3 tygodniach.",
  ],
  intro: [
    "Co to jest fade, fryzura, o którą dziś klienci proszą najczęściej? To cięcie, w którym włosy stopniowo skracają się od góry w dół: bardzo krótkie na karku i wokół uszu, czasem do skóry, a potem coraz dłuższe aż do góry. Dobry fade wygląda miękko, jakby kolor włosów przechodził od jasnego do ciemnego. Wystarczy jedna pozioma linia albo jedno nierówne miejsce i klient od razu widzi to w lustrze.",
    "Artykuł opiera się na lekcji VaraaAi Academy „Fade: zrozum go, żeby uzyskać gładkie przejście bez linii” z kursu Fryzjerstwo, czyli na części teoretycznej tematu fade. Po jego przeczytaniu odróżnisz wysokości fade, skin fade i taper, odczytasz kształt głowy przed wyborem fryzury i zrozumiesz, skąd biorą się linie. Samą pracę maszynką opisuje artykuł [jak zrobić fade](lesson:cat-nam-fade).",
  ],
  sections: [
    {
      id: "co-to-jest-fade-i-dlaczego-wyglada-jak-zmiana-odcienia",
      title: "Co to jest fade i dlaczego wygląda jak zmiana odcienia",
      blocks: [
        { p: "W fade żadne włosy nie są farbowane. Pas odcienia tworzy długość. Krótkie włosy odsłaniają więcej skóry głowy, więc wyglądają jaśniej. Dłuższe włosy bardziej ją przykrywają i wyglądają ciemniej. Gdy długość rośnie równo od dołu w górę, oko widzi gładki pas od jasnego do ciemnego." },
        { img: { src: img("skin-fade-nhin-tu-phia-sau-gay-sat-da"), alt: "Głowa mężczyzny widziana prosto od tyłu: na karku widać skórę, włosy ciemnieją ku górze w równy pas bez linii", caption: "Od tyłu: jasno na karku, ciemniej ku górze, bez ani jednej poziomej linii." } },
        { p: "Cel barbera jest więc jasny: przejście musi być płynne. W fade trudne nie są szybkie ręce. Trudne jest zrozumienie, ile długości tworzysz i gdzie każda z nich leży na głowie klienta." },
      ],
    },
    {
      id: "low-fade-mid-fade-i-high-fade-gdzie-kazdy-sie-zaczyna",
      title: "Low fade, mid fade i high fade: gdzie każdy się zaczyna",
      blocks: [
        { p: "Trzy częste wysokości różnią się tym, gdzie zaczyna się przejście." },
        {
          table: {
            head: ["Styl", "Gdzie leży przejście", "Jak wygląda"],
            rows: [
              ["Low fade", "Zaczyna się tuż nad uchem i łukiem schodzi do karku", "Większość boków zachowuje włosy. Subtelny; pasuje osobom pracującym w biurze i tym, którzy robią fade pierwszy raz"],
              ["Mid fade", "Mniej więcej na linii skroni, między uchem a guzem ciemieniowym", "Ostrzejszy niż low fade, łagodniejszy niż high"],
              ["High fade", "Wysoko, blisko guza ciemieniowego albo za nim, tam gdzie głowa jest najszersza", "Boki prawie do skóry; odważny i ostry"],
            ],
          },
        },
        { img: { src: img("fade-thap-bat-dau-ngay-tren-tai"), alt: "Klient z krótką brodą i falowanymi włosami z profilu: przejście fade leży nisko, tuż nad uchem, a na bokach zostaje dużo włosów", caption: "Low fade: przejście leży tuż nad uchem, a boki zachowują włosy." } },
        { img: { src: img("fade-cao-hai-ben-gan-sat-da"), alt: "Młody mężczyzna z gęstymi czarnymi włosami z profilu: boki prawie do skóry aż do najszerszego miejsca głowy, góra zostawiona długa", caption: "High fade: boki prawie do skóry, aż do okolicy guza ciemieniowego." } },
        { note: "Każdy salon nazywa wysokości trochę inaczej, więc trzy punkty powyżej mają tylko charakter orientacyjny. Ważne, żeby barber i klient wskazali to samo miejsce na głowie, w lustrze. Przy pierwszym fade klienta zaproponuj start trochę niżej: wyżej łatwo wejść następnym razem, ale gdy już jest wysoko, trzeba czekać, aż odrośnie.", kind: "tip", title: "Ustalaj palcem, nie nazwą" },
      ],
    },
    {
      id: "taper-czy-fade-czym-sa-skin-fade-i-taper",
      title: "Taper czy fade: czym są skin fade i taper",
      blocks: [
        { p: "Te dwa określenia często się mylą, a dają bardzo różne efekty." },
        {
          table: {
            head: ["Styl", "Co to jest", "Dla kogo"],
            rows: [
              ["Skin fade", "Sam dół jest ogolony do skóry", "Klienci, którzy chcą widzieć skórę na dole i lubią ostry wygląd"],
              ["Taper", "Tylko linia włosów przy baczkach i na karku jest stopniowo skracana; reszta boków zachowuje włosy", "Klienci, którzy chcą schludnego wyglądu bez pokazywania skóry"],
            ],
          },
        },
        { p: "Gdy więc klient mówi, że chce fade, zadaj jedno pytanie: czy chcesz widzieć skórę na dole? Odpowiedź mówi, czy robisz skin fade, fade zatrzymany na najkrótszej długości maszynki, czy po prostu taper." },
      ],
    },
    {
      id: "odczytanie-ksztaltu-glowy-przed-wyborem-wysokosci-fade",
      title: "Odczytanie kształtu głowy przed wyborem wysokości fade",
      blocks: [
        { p: "Fade odsłania kształt głowy, więc odczytaj głowę przed cięciem. Połóż na niej dłonie i delikatnie wyczuj **guz ciemieniowy**, najszerszy fragment po każdej stronie, i **kość potyliczną**, część lekko wystającą z tyłu. Oba punkty orientacyjne wprowadzono w artykule [podstawy strzyżenia męskiego](lesson:cat-nam-co-ban-hieu-dung)." },
        { img: { src: img("tho-so-dang-dau-khach-truoc-khi-cat-fade"), alt: "Barber w fioletowej kamizelce stoi za klientem i kładzie dłoń na tyle jego głowy, żeby wyczuć jej kształt, przed nimi lustro w mosiężnej ramie", caption: "Wyczuj kształt głowy przed cięciem: znajdź guz ciemieniowy, kość potyliczną i ewentualne płaskie miejsca." } },
        {
          ul: [
            "**Płaski tył głowy.** Bardzo częsty. Jeśli fade podniesiesz zbyt wysoko, płaskie miejsce będzie widać i głowa będzie wyglądać na wgniecioną. Zostaw trochę długości nad kością potyliczną, a głowa będzie wyglądać okrąglej.",
            "**Blizny na skórze głowy.** Skin fade je pokaże. Najpierw zapytaj klienta; czasem lepiej zostawić tam trochę więcej długości.",
            "**Wiry na ciemieniu i karku.** Włosy wokół wiru leżą w kilku kierunkach, a krótki fade przechodzący przez nie łatwo robi się plamisty. Przepracuj te miejsca maszynką z kilku kierunków.",
          ],
        },
      ],
    },
    {
      id: "dlaczego-fade-ma-linie-dzwignia-polnakladki-i-usuwanie-linii",
      title: "Dlaczego fade ma linie: dźwignia, półnakładki i usuwanie linii",
      blocks: [
        { p: "Linia pojawia się, gdy dwie sąsiednie długości są od siebie za daleko. Dobry fade powstaje z wielu małych kroków, nie z jednego wielkiego skoku. Narzędzia, które pozwalają robić te małe kroki, to dźwignia maszynki i nakładki połówkowe." },
        { h3: "Dźwignia i półnakładki" },
        { p: "Dźwignia jest z boku maszynki. Gdy ją otworzysz, ostrze cofa się i włosy zostają odrobinę dłuższe. Gdy ją zamkniesz, ostrze przesuwa się do przodu i tnie krócej. Kierunek różni się w zależności od maszynki, więc wypróbuj go na własnej. Dźwignia daje długości pośrednie między dwiema nakładkami. Wiele zestawów nakładek zawiera też rozmiary połówkowe do bardzo małych kroków." },
        { img: { src: img("can-gat-tren-tong-do-cat-fade"), alt: "Barber unosi maszynkę bez nakładki ostrzem do góry, kciuk trzyma na metalowej dźwigni z boku urządzenia", caption: "Dźwignia z boku: otwarta to dłużej, zamknięta to krócej. Kierunek zależy od maszynki." } },
        { h3: "Praca w pasach i wyprowadzanie maszynki łukiem" },
        { p: "Zwykła metoda polega na ustawieniu linii prowadzącej jedną nakładką dookoła głowy na wybranej wysokości. Obszar pod nią przepracowuje się w pasach: dolny pas jest najkrótszy, a każdy pas wyżej ma nieco dłuższą długość. W każdym miejscu zatrzymania nie zdejmuj maszynki prosto. Obróć nadgarstek i wyprowadź maszynkę na zewnątrz małym łukiem, jak łyżką, żeby miejsce zatrzymania zanikło, zamiast zostawić linię." },
        { img: { src: img("vach-giua-cac-dai-khi-cat-fade"), alt: "Bok głowy klienta w połowie fade, w krótkich włosach widać wyraźne poziome linie między pasami o różnej długości", caption: "Praca w toku: między pasami nadal widać linie. Teraz długość pośrednia je wymaże." } },
        { h3: "Wymazywanie linii tam, gdzie jest" },
        { p: "Nawet przy najstaranniejszej pracy między dwoma pasami często zostaje delikatna linia. Żeby ją wymazać, użyj długości pomiędzy tymi dwoma pasami, z dźwignią otwartą w połowie albo nakładką połówkową, i idź tylko po linii, a potem wyprowadź maszynkę łukiem. Nie przechodź po całym obszarze." },
        { note: "Bardzo częsty błąd to taki strach przed liniami, że maszynka idzie coraz wyżej. Fade pnie się w górę, wyżej, niż obiecano klientowi. Zatrzymaj się i wymaż linię tam, gdzie jest; nie przesuwaj jej w górę.", kind: "warn", title: "Nie goń za linią" },
        { h3: "Światło i kąty patrzenia" },
        { p: "W świetle z góry linie i plamy widać bardzo wyraźnie. W słabym świetle fade może wyglądać gładko, a klient zobaczy problem dopiero na słońcu. Dlatego sprawdzaj w dobrym świetle: przechyl głowę klienta, spójrz z lewej, z prawej, kucnij na wysokość oczu i obejrzyj tył. Na koniec przyłóż po palcu z każdej strony i porównaj, czy fade leży na tej samej wysokości, tak jak sprawdza się baczki." },
      ],
    },
    {
      id: "do-skory-golarka-foliowa-brzytwa-i-wrazliwa-skora",
      title: "Do skóry: golarka foliowa, brzytwa i wrażliwa skóra",
      blocks: [
        { p: "W skin fade sam dół zwykle robi się golarką foliową albo brzytwą. Golarka foliowa jest łagodniejsza dla skóry. Do brzytwy używa się wyłącznie ostrzy jednorazowych, nowego dla każdego klienta." },
        { p: "Wrażliwa skóra łatwo reaguje czerwonymi krostkami albo plamami po goleniu. U takich klientów lekko naciągnij skórę, gol po włosie i nie przechodź wiele razy po tym samym miejscu. Jeśli klient jest podatny na podrażnienia, zatrzymaj się na najkrótszej długości maszynki i nie gol." },
        { note: "Rana, stan zapalny albo krostki na skórze głowy oznaczają brak golenia. Maszynki, nakładki, grzebienie i golarki czyści się i dezynfekuje po każdym kliencie zgodnie z instrukcją środka. Zasady różnią się w zależności od kraju, więc sprawdź przepisy obowiązujące tam, gdzie pracujesz. Zobacz też [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu) i [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam).", kind: "warn", title: "Bezpieczne golenie na gładko" },
      ],
    },
    {
      id: "jak-dlugo-trzyma-sie-fade-i-jak-umawiac-klientow-ponownie",
      title: "Jak długo trzyma się fade i jak umawiać klientów ponownie",
      blocks: [
        { p: "Powiedz klientowi od razu, że fade wygląda najlepiej przez pierwszy tydzień lub dwa. Włosy rosną około centymetra na miesiąc, więc część blisko skóry szybko odrasta. Wielu klientów utrzymuje fade, wracając po około 2–3 tygodniach. To częsty zwyczaj, nie reguła, i zależy od tego, jak ostry wygląd lubi klient." },
        { p: "Po każdym cięciu zapisz, czy fade był wysoki czy niski, jakich nakładek użyto i jak ustawiono dźwignię. W VaraaAi te notatki są w [kartotece klientów](lesson:khach-hang), więc następnym razem każdy, kto strzyże, może zrobić dokładnie to samo. Przy kasie zaproponuj umówienie następnej wizyty od razu w [kalendarzu wizyt](lesson:lich-hen) albo użyj [karty lojalnościowej](lesson:the-khach-quen) dla klientów, którzy wracają regularnie." },
      ],
    },
  ],
  faq: [
    {
      q: "Co to jest fade?",
      a: "Fade to cięcie, w którym włosy stopniowo skracają się od góry w dół: bardzo krótkie na karku i wokół uszu, czasem do skóry, a potem dłuższe ku górze. Krótkie włosy odsłaniają skórę głowy i wyglądają jasno, dłuższe wyglądają ciemniej, więc oko widzi płynną zmianę odcienia. Poprawny fade nie ma linii ani stopni.",
    },
    {
      q: "Jaka jest różnica między low, mid i high fade?",
      a: "Miejsce, w którym zaczyna się przejście. Low fade zaczyna się tuż nad uchem i łukiem schodzi do karku. Mid fade leży mniej więcej na linii skroni. High fade idzie wysoko, blisko guza ciemieniowego albo za nim, a boki są prawie do skóry. Salony nazywają je trochę inaczej, więc barber i klient powinni wskazać miejsce na głowie.",
    },
    {
      q: "Jaka jest różnica między taperem a fade?",
      a: "Taper jest łagodniejszy niż fade. W taperze tylko linia włosów przy baczkach i na karku jest stopniowo skracana, a reszta boków zachowuje włosy. Pasuje klientom, którzy chcą schludnego wyglądu bez pokazywania skóry.",
    },
    {
      q: "Co to jest skin fade?",
      a: "Skin fade to fade, w którym sam dół jest ogolony do skóry, zwykle golarką foliową albo brzytwą z jednorazowym ostrzem. Klientom z wrażliwą skórą, podatnym na podrażnienia po goleniu, lepiej zatrzymać się na najkrótszej długości maszynki.",
    },
    {
      q: "Jaki fade wybrać za pierwszym razem?",
      a: "Zacznij od low fade albo od trochę niższego niż planowany. Low fade jest subtelny, bo większość boków zachowuje włosy. Wyżej łatwo wejść następnym razem, ale gdy już zostało obcięte wysoko, trzeba czekać, aż odrośnie.",
    },
    {
      q: "Jak często trzeba odnawiać fade?",
      a: "Fade wygląda najlepiej przez pierwszy tydzień lub dwa, potem część blisko skóry odrasta, bo włosy rosną około centymetra na miesiąc. Wielu klientów wraca po około 2–3 tygodniach, żeby fade był ostry. To raczej zwyczaj niż reguła.",
    },
  ],
  related: ["cat-nam-fade", "cat-nam-co-ban-hieu-dung", "cat-nam-tao-kieu-hieu-dung", "toc-tu-van-chia-vung-hieu-dung"],
};

export default article;
