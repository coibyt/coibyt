import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/builder-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "biab-paznokcie-jak-zrobic",
  lesson: "builder-gel",
  category: "nail",
  title: "Biab paznokcie: jak zrobić żel budujący na naturalnej płytce w 10 krokach, od warstwy wcieranej do apexu",
  metaTitle: "Biab paznokcie jak zrobić: 10 kroków na naturalnej płytce",
  metaDescription:
    "Biab paznokcie, jak zrobić krok po kroku: sucha baza, cienka warstwa wcierana, kropla żelu, prowadzenie żelu, apex, utwardzanie, piłowanie i rady po zabiegu.",
  keyword: "biab paznokcie jak zrobić",
  keywords: ["biab paznokcie", "biab krok po kroku", "żel budujący na naturalnej płytce", "jak zrobić apex w żelu budującym", "jak rozprowadzić żel budujący", "jak piłować żel budujący", "biab dla początkujących"],
  excerpt: "Nakładka z żelu budującego na naturalnej płytce, bez przedłużania: dziesięć kroków po kolei, ile żelu nabrać, jak obrócić palec, żeby uformować apex, i jakich błędów unikać.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dap-builder-gel-cho-khach-tai-salon"),
    alt: "Stylistka paznokci w czarnych rękawiczkach pracuje nad paznokciami klientki przy białym kamiennym stole w salonie w paryskim stylu z kryształowymi żyrandolami",
  },
  takeaways: [
    "Przez cały zabieg liczą się trzy rzeczy: **dokładne suche przygotowanie**, żel nie może dotykać skóry, apex ma być we właściwym miejscu.",
    "Kroplę żelu połóż **na środku paznokcia**, potem delikatnie poprowadź ją do skórek, wałów bocznych i końca płytki. Zacznij od małej ilości: dołożyć łatwo, zdjąć trudno.",
    "**Obróć palec klientki paznokciem w dół na kilka sekund**, żeby żel zebrał się pośrodku i utworzył apex, a potem sprawdź go z boku i od czoła.",
    "Dwie umiarkowane warstwy są lepsze niż jedna bardzo gruba: łatwiej je ukształtować i mniej się grzeją w lampie.",
    "Przy końcowym piłowaniu nie wchodź w naturalną płytkę przy skórkach i zostaw apex. Termin uzupełniania za 3–4 tygodnie umów, zanim klientka wyjdzie.",
  ],
  intro: [
    "Jeśli zastanawiasz się, jak zrobić biab na paznokciach naturalnych, to dobra wiadomość: wymaga to mniej sprawności rąk, niż się zwykle sądzi, za to potrzebna jest właściwa kolejność. Żel jest gęsty i sam się wyrównuje, więc większość pracy polega na tym, żeby położyć go w dobrym miejscu i dać mu znaleźć kształt. Stylistka tylko go prowadzi i wie, kiedy przestać.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Żel budujący na naturalnych paznokciach: praktyka krok po kroku” z kursu Paznokcie. Dotyczy jednej nakładki z żelu budującego (BIAB) na własnych paznokciach klientki, bez przedłużania. Na końcu będziesz umieć wykonać cały zestaw: wywiad, cienką warstwę wcieraną, kroplę, apex, końcowe piłowanie i umówienie uzupełniania.",
  ],
  sections: [
    {
      id: "trzy-zasady-ktore-obowiazuja-przy-kazdym-zestawie-z-zelu-bud",
      title: "Trzy zasady, które obowiązują przy każdym zestawie z żelu budującego",
      blocks: [
        { p: "W dziesięciu krokach poniżej jest sporo szczegółów, ale wszystkie służą trzem sprawom. Zapamiętaj je, a gdy zapomnisz jakiegoś szczegółu, i tak sama dojdziesz, jak zrobić to dobrze." },
        {
          ol: [
            "**Dokładne suche przygotowanie.** Żel łączy się tylko z płytką czystą, suchą i pozbawioną połysku. Ta część wygląda dokładnie tak samo jak w artykule [jak nałożyć hybrydę](lesson:son-gel).",
            "**Żadnego żelu na skórze.** Żel, który spłynie na skórę, jest wypychany przez rosnący naskórek, więc się odspaja, a niewyutwardzony żel na skórze to jedna z przyczyn uczulenia.",
            "**Apex we właściwym miejscu.** Cienko przy skórkach, cienko na końcu, najwyżej nad strefą stresu, czyli tam, gdzie płytka wychodzi z łożyska.",
          ],
        },
        { p: "Jeśli nie jesteś pewna, po co nakładka potrzebuje najwyższego punktu albo którym klientkom tego zabiegu nie wykonywać, przeczytaj artykuł teoretyczny [żel budujący co to jest](lesson:builder-gel-hieu-dung), zanim weźmiesz pędzelek do ręki." },
      ],
    },
    {
      id: "jedna-warstwa-czy-dwie-i-co-robic-gdy-klientka-czuje-cieplo",
      title: "Jedna warstwa czy dwie i co robić, gdy klientka czuje ciepło",
      blocks: [
        { p: "Jeśli jedna warstwa jest już wystarczająco gruba i dobrze wygląda, nie potrzebujesz więcej. Jeśli płytka jest słaba albo widok z boku pokazuje, że apex jest za niski, dołóż drugą cienką warstwę dokładnie tak samo: połóż kroplę, poprowadź żel, obróć palec i utwardź." },
        { img: { src: img("dan-builder-gel-ra-dau-mong"), alt: "Płaski pędzelek prowadzi przezroczysty różowy żel budujący aż do końca paznokcia na palcu trzymanym w dłoni stylistki w czarnej rękawiczce", caption: "Drugą warstwę też prowadzisz do wolnego brzegu i zamykasz go, tak jak pierwszą." } },
        { p: "Dlaczego nie włożyć wszystkiego w jedną warstwę: żel podczas utwardzania wydziela ciepło, a im grubsza warstwa, tym mocniej się nagrzewa. Gruba warstwa jest też trudniejsza do ukształtowania, bo więcej żelu spływa ku brzegom." },
        {
          ul: [
            "Jeśli lampa ma tryb o niskim cieple albo producent zaleca krótkie wstępne utwardzenie przez kilka sekund, zrób je najpierw, a potem utwardzaj przez pełny czas.",
            "Jeśli klientka czuje pieczenie, niech na kilka sekund wyjmie dłoń, a potem włoży ją z powrotem. Łączny czas utwardzania nadal musi być pełny.",
            "Dłoń wkładaj głęboko do lampy, żeby cały paznokieć był pod światłem. Paznokieć wystający poza lampę będzie miał niedoutwardzone miejsca.",
          ],
        },
        { note: "Czasy utwardzania, tryb lampy i sposób postępowania z warstwą wcieraną (utwardzać czy nie) zawsze wynikają z instrukcji produktu, którego używasz. Niedoutwardzony żel łatwo odstaje i częściej powoduje uczulenie.", kind: "warn", title: "Trzymaj się instrukcji producenta" },
      ],
    },
    {
      id: "najczestsze-bledy-przy-zelu-budujacym-i-jak-je-naprawic",
      title: "Najczęstsze błędy przy żelu budującym i jak je naprawić",
      blocks: [
        { p: "Każdy z tych błędów da się poprawić przy stole, jeśli zauważysz go, gdy żel jest jeszcze mokry. Po utwardzeniu zostaje już tylko pilnik." },
        {
          table: {
            head: ["Błąd", "Skąd się bierze", "Co zrobić zamiast tego"],
            rows: [
              ["Żel zalewa skórki", "Kropla położona zbyt blisko skórek albo dociskanie pędzelka przy prowadzeniu żelu", "Połóż kroplę na środku paznokcia, prowadź żel prawie bez nacisku i zatrzymaj się o włos od skóry"],
              ["Żel wpływa na wały boczne", "Za dużo żelu albo zbyt długie poprawianie przed utwardzeniem", "Nabieraj mało żelu, poprawiaj szybko, póki jest mokry, i od razu utwardzaj"],
              ["Płaska nakładka bez apexu", "Pominięcie obrotu palca albo spiłowanie najwyższego punktu", "Obróć palec paznokciem w dół na kilka sekund, a przy piłowaniu tylko wygładzaj powierzchnię"],
              ["Klientka czuje ból, płytka przy skórkach jest cienka", "Końcowe piłowanie weszło w naturalną płytkę", "Pilnik trzymaj płasko na żelu, nigdy w naturalnej płytce przy skórkach"],
              ["Pył z żelu w powietrzu", "Zdmuchiwanie pyłu zamiast odciągania go; pył z niedoutwardzonego żelu może uczulać", "Włącz odciąg pyłu, zmieć pył pędzelkiem, potem przetrzyj paznokieć"],
            ],
          },
        },
        { img: { src: img("phui-bui-dua-bang-choi-mem"), alt: "Stylistka paznokci miękkim pędzelkiem zmiata biały pył z matowego, świeżo spiłowanego paznokcia z żelu budującego, jej czarne rękawiczki są oprószone na biało", caption: "Pył po piłowaniu zmiata się pędzelkiem i odciąga, nigdy nie zdmuchuje." } },
      ],
    },
    {
      id: "rady-po-zabiegu-i-umowienie-uzupelniania-zelu-budujacego",
      title: "Rady po zabiegu i umówienie uzupełniania żelu budującego",
      blocks: [
        { img: { src: img("mong-builder-gel-hoan-thien-nhin-tu-tren"), alt: "Zbliżenie z góry na paznokieć pokryty błyszczącym mlecznoróżowym żelem budującym, linia przy skórkach jest czysta i nie dotyka skóry", caption: "Gotowy paznokieć: równa, błyszcząca powierzchnia i cienka szczelina między żelem a skórą." } },
        { p: "Gdy wmasowujesz oliwkę, powiedz klientce cztery rzeczy:" },
        {
          ul: [
            "Jeśli żel się odspoi, nie odrywaj go ani nie dłub. Wróć do salonu.",
            "Do zmywania i sprzątania noś rękawiczki.",
            "Nie używaj paznokci jak narzędzi do podważania i otwierania.",
            "Wróć na uzupełnianie po około 3–4 tygodniach, bo gdy paznokieć rośnie, ramka oddala się od miejsca, które ma podpierać.",
          ],
        },
        { note: "Termin uzupełniania umów przy recepcji, zanim klientka wyjdzie. Klientka, która ma już wizytę, rzadko zapuszcza paznokcie ponad miarę i nie dłubie w nich w domu.", kind: "tip", title: "Z praktyki zawodu" },
      ],
    },
    {
      id: "sprzatanie-stanowiska-po-zestawie-z-zelu-budujacego",
      title: "Sprzątanie stanowiska po zestawie z żelu budującego",
      blocks: [
        { p: "Gdy klientka wyjdzie, stanowisko wraca do czystości, zanim usiądzie następna osoba." },
        {
          ul: [
            "Zużyte pilniki, polerki, waciki i drewniane patyczki: do kosza z pokrywą.",
            "Narzędzia metalowe: umyte i wysterylizowane według procedury z lekcji [narzędzia po każdej klientce](lesson:ve-sinh-dung-cu).",
            "Butelki z żelem: szczelnie zamknięte i schowane przed słońcem.",
            "Stolik: przetarty do czysta.",
          ],
        },
      ],
    },
    {
      id: "dodaj-zel-budujacy-do-internetowych-rezerwacji-swojego-salon",
      title: "Dodaj żel budujący do internetowych rezerwacji swojego salonu",
      blocks: [
        { p: "Nowy zestaw z żelu budującego i jego uzupełnianie zajmują różną ilość czasu, więc rozdziel je. W VaraaAi [tworzysz usługi](lesson:dich-vu) „Żel budujący” i „Uzupełnianie żelu budującego” z prawdziwym czasem trwania w twoim salonie, a potem rezerwujesz uzupełnianie w [kalendarzu wizyt](lesson:lich-hen) jeszcze przy recepcji. Notatki o paznokciach każdej klientki, na przykład że czuje ciepło w lampie, trafiają do [karty klienta](lesson:khach-hang), więc następnym razem nie musisz pytać od nowa." },
      ],
    },
  ],
  howTo: {
    title: "Biab na paznokciach: jak zrobić krok po kroku na naturalnej płytce",
    id: "biab-na-paznokciach-jak-zrobic-krok-po-kroku-na-naturalnej-p",
    after: "trzy-zasady-ktore-obowiazuja-przy-kazdym-zestawie-z-zelu-bud",
    lead: "Dziesięć kroków idzie w kolejności filmu z lekcji. Kroki od 4 do 6 odróżniają żel budujący od innych technik, więc tu zwolnij.",
    supplies: [
      "Wysterylizowany zatrzymywacz (kopytko) do skórek",
      "Pilnik 180 i drobna polerka",
      "Bezpyłowe waciki i cleaner do paznokci",
      "Żel budujący i pędzelek do żelu; dehydrator lub primer, jeśli producent je ma",
      "Lampa takiego typu, jakiego wymaga producent żelu",
      "Odciąg pyłu, pędzelek do pyłu i maseczka",
      "Żel kolorowy, jeśli klientka chce kolor, top, oliwka do skórek, rękawiczki",
    ],
    steps: [
      {
        name: "Wywiad i kontrola paznokci",
        text: "Umyj i zdezynfekuj swoje dłonie i dłonie klientki, potem uważnie obejrzyj paznokcie i skórę wokół nich. Paznokieć odstający od łożyska, przebarwienie, opuchnięta czerwona skóra, ropa albo otwarta rana oznaczają brak zabiegu i radę, żeby zgłosić się do lekarza. Zapytaj, czy żel kiedykolwiek powodował swędzenie, zaczerwienienie lub pęcherze, czy klientka chce naturalny efekt czy kolor, i od razu uprzedź, że po około 3–4 tygodniach trzeba przyjść na uzupełnianie.",
        image: { src: img("kiem-tra-mong-va-da-truoc-khi-dap-builder-gel"), alt: "Stylistka paznokci w czarnych rękawiczkach unosi dłoń klientki w obu dłoniach i uważnie ogląda naturalne paznokcie oraz skórę wokół nich" },
      },
      {
        name: "Przygotuj paznokcie na sucho",
        text: "Bez moczenia. Delikatnie odsuń skórki i usuń tylko cienki martwy naskórek przyklejony do płytki, nadaj kształt, a potem drobną polerką przejedź po paznokciach, żeby zmatowić połysk i nie ścienić płytki. Zmiel pył pędzelkiem, przetrzyj bezpyłowym wacikiem z cleanerem i od teraz nie dotykaj palcami płytki. Jeśli producent ma dehydrator lub primer, użyj go dokładnie według instrukcji.",
        image: { src: img("mong-that-da-cha-nham-san-sang-dap-gel"), alt: "Zbliżenie na krótki naturalny paznokieć zmatowiony do równej, czystej powierzchni, palec trzyma dłoń w czarnej rękawiczce", caption: "Gotowy pod żel: równo matowa płytka, bez pyłu i bez tłuszczu." },
      },
      {
        name: "Nałóż bardzo cienką warstwę wcieraną",
        text: "Weź odrobinę żelu, lekko dociśnij go do płytki i wetrzyj jak w masażu, a nadmiar zetrzyj. Warstwa jest tak cienka, że prawie niewidoczna, ale dzięki niej kolejna warstwa mocno się trzyma i łatwo się rozprowadza. Zamknij wolny brzeg i zostaw maleńką szczelinę od skóry. Utwardź ją albo buduj na niej, gdy jest jeszcze mokra, dokładnie tak, jak podaje producent.",
      },
      {
        name: "Połóż kroplę na środku paznokcia",
        text: "Nabierz jedną okrągłą kroplę żelu, tyle akurat, i połóż ją pośrodku płytki. Nie kładź jej przy samych skórkach, bo żel spłynie na skórę, zanim zdążysz go poprowadzić. Wielkość kropli zależy od paznokcia; na początku lepiej za mało niż za dużo.",
        image: { src: img("dat-hat-builder-gel-o-giua-mong"), alt: "Czubek pędzelka układa okrągłą, przezroczystą kroplę żelu budującego na środku zmatowionego paznokcia, daleko od skóry przy skórkach" },
      },
      {
        name: "Poprowadź żel do skórek, wałów bocznych i końca paznokcia",
        text: "Końcówką pędzelka prowadź żel w stronę skórek. Pędzelek prawie nie dociska, sunie po powierzchni żelu i pozwala mu płynąć, zatrzymując się o włos od skóry. Potem wyprowadź żel do obu wałów bocznych i na koniec, i zamknij wolny brzeg. Nakładka jest teraz cienka przy skórkach, cienka po bokach i pełniejsza pośrodku.",
        image: { src: img("dan-builder-gel-ve-phia-chan-mong"), alt: "Płaski pędzelek lekko sunie po przezroczystym różowym żelu budującym, prowadząc go ku skórkom i zatrzymując się przed skórą", caption: "Pędzelek sunie po żelu i nie dociska płytki. Między żelem a skórą zawsze zostaje cienka szczelina." },
      },
      {
        name: "Obróć palec, żeby uformować apex",
        text: "Obróć palec klientki paznokciem w dół i trzymaj go nieruchomo przez kilka sekund. Żel jest gęsty i sam się wyrównuje, więc grawitacja ściąga go do środka w łagodną krzywiznę. Obróć palec z powrotem i spójrz z boku: najwyższy punkt leży nad strefą stresu, tuż za nią. Spójrz od czoła: łuk C jest równy po obu stronach. Wszystko poprawiaj, póki żel jest mokry, ale nie czekaj zbyt długo, bo spłynie na brzegi.",
        image: { src: img("up-ngon-tay-tao-diem-apex"), alt: "Stylistka paznokci w czarnych rękawiczkach trzyma odwróconą dłoń klientki na poduszce, świeżo pokryte żelem paznokcie skierowane w dół ku stołowi" },
      },
      {
        name: "Utwardzaj przez pełny czas",
        text: "Włóż dłoń głęboko do lampy, żeby cały paznokieć był pod światłem, i utwardzaj przez czas zalecany przez producenta. Jeśli klientka czuje ciepło, niech na kilka sekund wyjmie dłoń, a potem włoży ją z powrotem. W razie potrzeby dołóż drugą cienką warstwę w ten sam sposób. Po utwardzeniu zetrzyj warstwę dyspersyjną, jeśli produkt ją zostawia, zgodnie z instrukcją producenta.",
      },
      {
        name: "Końcowe piłowanie",
        text: "Włącz odciąg pyłu i załóż maseczkę, jeśli ją masz. Połóż pilnik 180 płasko na paznokciu i piłuj lekko, aż powierzchnia będzie gładka i równa. Nie wchodź w naturalną płytkę przy skórkach i nie spiłuj apexu, który właśnie powstał. Wyprostuj wały boczne, wyrównaj kształt na końcu, spolieruj, zmieć pył pędzelkiem i przetrzyj paznokcie. Na koniec obejrzyj całą dłoń z góry, z boku i od czoła: wszystkie paznokcie powinny do siebie pasować.",
        image: { src: img("dua-gon-canh-ben-lop-builder-gel"), alt: "Szary pilnik przyłożony wzdłuż wału bocznego zmatowionego, spiłowanego paznokcia z żelu budującego, czarne rękawiczki stylistki są oprószone pyłem" },
      },
      {
        name: "Dodaj kolor, jeśli klientka chce, i top",
        text: "Na naturalny efekt wystarczy jeden błyszczący top. Jeśli klientka chce kolor, nałóż na wierzch żel kolorowy w cienkich, równych warstwach, tak jak przy manicure hybrydowym. Zamknij wolny brzeg topem i utwardzaj przez pełny czas. Jeśli top producenta zostawia warstwę dyspersyjną, zetrzyj ją.",
      },
      {
        name: "Na koniec oliwka i rady po zabiegu",
        text: "Na skórę wokół każdego paznokcia nałóż kroplę oliwki i delikatnie wmasuj. To dobry moment, żeby wyjaśnić, jak dbać o paznokcie, i umówić uzupełnianie za około 3–4 tygodnie. Gdy klientka wyjdzie, wyrzuć rzeczy jednorazowe, narzędzia metalowe oddaj do sterylizacji i szczelnie zamknij butelki z żelem.",
      },
    ],
  },
  faq: [
    {
      q: "Czy żeby zrobić biab na paznokciach naturalnych, trzeba je przedłużać?",
      a: "Nie. Rutyna z tej lekcji to pojedyncza nakładka z żelu budującego na własnych paznokciach klientki, bez przedłużania. Żel tworzy ramkę, która utrzymuje paznokieć mocny i naturalnie wyglądający, a klientka zachowuje długość swoich paznokci.",
    },
    {
      q: "Gdzie kłaść pierwszą kroplę żelu budującego?",
      a: "Na środku paznokcia, nie przy skórkach. Ze środka delikatnie prowadzisz żel do skórek, wałów bocznych i końca płytki. Dzięki temu brzegi pozostają cienkie, a żel nie dotyka skóry.",
    },
    {
      q: "Dlaczego po nałożeniu żelu budującego obraca się palec do góry nogami?",
      a: "Żel budujący jest gęsty i sam się wyrównuje. Gdy palec jest obrócony paznokciem w dół na kilka sekund, grawitacja ściąga żel do środka w łagodną krzywiznę, która staje się apexem. Potem obróć palec z powrotem, sprawdź go z boku i od czoła i utwardź.",
    },
    {
      q: "Czy warstwę wcieraną żelu budującego trzeba utwardzać?",
      a: "To zależy od produktu. Niektórzy producenci wymagają utwardzenia warstwy wcieranej przez określony czas, inni pozwalają budować następną warstwę, gdy ta jest jeszcze mokra. Trzymaj się instrukcji marki żelu, którego używasz.",
    },
    {
      q: "Jakim pilnikiem piłować żel budujący i czego unikać?",
      a: "Pilnikiem 180, położonym płasko na powierzchni i prowadzonym lekko, aż żel będzie gładki, a potem drobną polerką. Unikaj dwóch rzeczy: wchodzenia w naturalną płytkę przy skórkach, bo to ją ścienia i boli, oraz spiłowania apexu.",
    },
    {
      q: "Czy żel budujący nakłada się w jednej grubej warstwie czy w dwóch cienkich?",
      a: "Jeśli jedna warstwa jest wystarczająco gruba i dobrze wygląda, nie potrzebujesz więcej. Jeśli płytka jest słaba albo apex jest za niski, dołóż drugą cienką warstwę zamiast budować jedną bardzo grubą. Dwie umiarkowane warstwy łatwiej ukształtować i mniej grzeją się w lampie.",
    },
  ],
  related: ["builder-gel-hieu-dung", "son-gel", "fill-mong", "thao-gel"],
};

export default article;
