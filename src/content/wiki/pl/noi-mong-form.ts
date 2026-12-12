import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mong-form/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "przedluzanie-paznokci-na-formie-krok-po-kroku",
  lesson: "noi-mong-form",
  category: "nail",
  title: "Przedłużanie paznokci na formie krok po kroku: 10 etapów od dopasowania formy do piłowania",
  metaTitle: "Przedłużanie paznokci na formie krok po kroku: 10 etapów",
  metaDescription:
    "Przedłużanie paznokci na formie żelem budującym krok po kroku: dobór długości, docinanie i dopasowanie formy, kontrola z trzech stron, apex i zdjęcie formy.",
  keyword: "przedłużanie paznokci na formie krok po kroku",
  keywords: ["przedłużanie paznokci na formie", "przedłużanie paznokci na formie papierowej", "jak założyć formę do paznokci", "jak zdjąć formę z przedłużonego paznokcia", "jak piłować przedłużone paznokcie żelem", "przedłużanie paznokci dla początkujących", "jak zrobić apex na przedłużanym paznokciu"],
  excerpt: "Cała rutyna przedłużania żelem budującym na formach: dziesięć kroków po kolei, kontrola formy z trzech stron, zdejmowanie formy i błędy, które trzeba poprawić przy stole.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-noi-mong-bang-form-tai-salon"),
    alt: "Stylistka paznokci z włosami upiętymi w kok i w czarnych rękawiczkach przedłuża paznokcie klientce przy białym kamiennym stole w salonie z żyrandolem i złoconym lustrem",
  },
  takeaways: [
    "Przez całą wizytę liczą się trzy rzeczy: **forma przylegająca i prosta**, żel nie na skórze i apex we właściwym miejscu.",
    "Naturalny wolny brzeg skróć, ale **zostaw trochę**, żeby forma miała się o co oprzeć.",
    "Gdy forma jest założona, sprawdź ją z góry, od czoła i z boku, zanim nałożysz jakikolwiek żel.",
    "Warstwa przedłużająca na formie to tylko **cienki fundament**. Wytrzymałość daje warstwa wzmacniająca z apexem nad strefą stresu.",
    "Formę zdejmuj, poluzowując skrzydełka i **ściągając ją w dół**, nigdy nie zginaj jej z powrotem do góry.",
  ],
  intro: [
    "Przedłużanie paznokci na formie krok po kroku sprowadza się do dwóch zadań, jedno po drugim: dopasować precyzyjną formę pod wolnym brzegiem, a potem zbudować na niej żel budujący. Część z żelem będzie ci znajoma z wzmacniania naturalnych paznokci żelem budującym. Nowa jest forma i to ona decyduje o kształcie paznokcia.",
    "Artykuł opiera się na lekcji VaraaAi Academy „Przedłużanie na formach: praktyka krok po kroku” z kursu dla stylistek paznokci. Na koniec będziesz umieć wykonać całą rutynę: dobrać długość z klientką, docinać i zakładać formę, zbudować przedłużenie, uformować apex, zdjąć formę, dopiłować na koniec i umówić uzupełnienie.",
  ],
  sections: [
    {
      id: "trzy-zasady-przy-kazdym-zestawie-przedluzania-na-formach",
      title: "Trzy zasady przy każdym zestawie przedłużania na formach",
      blocks: [
        {
          ol: [
            "**Forma przylegająca i prosta.** Forma przylega ciasno pod wolnym brzegiem, bez szczeliny, i przedłuża linię naturalnego paznokcia. Żel tylko podąża za formą.",
            "**Żel nie na skórze.** Nie przy skórkach, nie w bocznych kącikach i nie na brzegu formy, gdzie żel może spłynąć na opuszkę.",
            "**Apex we właściwym miejscu.** Najwyższy punkt żelu leży nad strefą stresu, tam gdzie naturalny paznokieć odchodzi od łożyska, żeby mógł unieść długą część przed nim.",
          ],
        },
        { p: "Dlaczego odrobinę krzywa forma psuje cały zestaw i jak doradzać w sprawie długości, opisuje artykuł teoretyczny [formy do przedłużania paznokci](lesson:noi-mong-form-hieu-dung). Ten jest o rękach." },
      ],
    },
    {
      id: "jak-sprawdzic-forme-z-trzech-stron-przed-nalozeniem-zelu",
      title: "Jak sprawdzić formę z trzech stron przed nałożeniem żelu",
      blocks: [
        { p: "To najcenniejsze sekundy całej wizyty. Forma obrócona albo przechylona wprowadza błąd w całą konstrukcję paznokcia i późniejsze piłowanie prawie go nie naprawi. Sprawdzaj, dopóki na formie nie ma jeszcze żelu." },
        {
          table: {
            head: ["Widok", "Jak wygląda prawidłowa forma"],
            rows: [
              ["Z góry", "W linii z palcem, wyśrodkowana na paznokciu"],
              ["Od czoła", "Równo, bez przechylenia na żadną stronę"],
              ["Z boku", "Przedłuża linię paznokcia, nie opada i nie unosi się"],
            ],
          },
        },
        { img: { src: img("kiem-tra-form-noi-mong-tu-dau-mong"), alt: "Palec skierowany prosto w obiektyw, metalowa forma leży równo i ciasno pod wolnym brzegiem, jednakowo po obu stronach", caption: "Od czoła: forma leży równo, bez przechylenia na żadną stronę." } },
        { img: { src: img("kiem-tra-form-noi-mong-tu-canh-ben"), alt: "Palec widziany z boku, cienka metalowa forma wychodzi prosto z wolnego brzegu, jakby paznokieć po prostu urósł dłuższy", caption: "Z boku: forma przedłuża linię paznokcia, nie opada i nie unosi się." } },
        { p: "Dopiero gdy wszystkie trzy widoki są prawidłowe, zegnij skrzydełka formy pod palcem, żeby się trzymała." },
      ],
    },
    {
      id: "jeden-palec-naraz-i-dlaczego-warstwa-przedluzajaca-jest-cien",
      title: "Jeden palec naraz i dlaczego warstwa przedłużająca jest cienka",
      blocks: [
        { p: "Jedna forma na jeden palec. Na początku nauki rób jeden palec naraz: załóż formę, zbuduj przedłużenie, utwardź i dopiero potem przejdź dalej. Gdy ręce się przyzwyczają, możesz zakładać formy na kilku palcach naraz. Kciuk zwykle robi się osobno, bo leży pod kątem do pozostałych palców i trudno go włożyć do lampy jednocześnie z nimi." },
        { p: "Początkujące stylistki mają skłonność do nakładania na formę dużo żelu, bo boją się, że przedłużenie będzie słabe. Przez to trudno kontrolować kształt, a żel łatwiej przelewa się przez brzeg formy. Warstwa przedłużająca ma być tylko cienka, jak fundament. Wytrzymałość daje następna warstwa wzmacniająca, z apexem dokładnie nad strefą stresu." },
        { img: { src: img("up-tay-khach-cho-gel-don-ve-giua"), alt: "Stylistka paznokci w czarnych rękawiczkach trzyma odwróconą dłoń klientki na poduszce, przedłużenia nadal na formach, skierowane w stronę stołu", caption: "Po nałożeniu warstwy wzmacniającej dłoń odwraca się na kilka sekund, żeby żel osiadł w miękką krzywą pośrodku." } },
        { note: "Jeśli klientka czuje pieczenie w lampie, pozwól jej wyjąć dłoń na kilka sekund, a potem włożyć z powrotem i dokończyć utwardzanie. Czasy utwardzania, tryb lampy i sposób traktowania warstwy bazowej (utwardzona czy nie) zawsze podlegają instrukcji marki.", kind: "warn", title: "W lampie" },
      ],
    },
    {
      id: "najczestsze-bledy-przy-przedluzaniu-na-formach-i-jak-je-popr",
      title: "Najczęstsze błędy przy przedłużaniu na formach i jak je poprawić",
      blocks: [
        {
          table: {
            head: ["Co widzisz", "Przyczyna", "Co zrobić"],
            rows: [
              ["Garb żelu pod przedłużeniem albo żel na skórze pod wolnym brzegiem", "Forma nie przylegała i żel wpłynął w szczelinę", "Delikatnie opiłuj do czysta. Następnym razem dociętą krzywizną dopasuj formę ciaśniej"],
              ["Przedłużenie pęka albo odchodzi przy zdejmowaniu formy", "Zginanie formy z powrotem do góry albo zdjęcie jej, zanim żel w pełni się utwardził", "Utwardzaj przez pełny czas, poluzuj skrzydełka i ściągnij formę w dół"],
              ["Niski apex albo jedna strona grubsza od drugiej", "Kropla żelu leżała nie na środku albo najwyższy punkt został spiłowany", "Popraw pilnikiem albo dołóż cienką warstwę, utwardź i opiłuj jeszcze raz"],
              ["Żel na skórze przy skórkach albo na opuszce", "Żel poprowadzony zbyt blisko skóry albo przelany przez brzeg formy", "Zatrzymaj się na grubość włosa od skóry; przed utwardzeniem zetrzyj wszelkie rozlanie"],
              ["Cienko przy skórkach, klientka czuje ból przy piłowaniu", "Pilnik wszedł w naturalny paznokieć", "Przy skórkach tylko lekko ścieńcz żel, żeby się wtopił"],
            ],
          },
        },
      ],
    },
    {
      id: "co-powiedziec-klientce-po-przedluzaniu-zelem",
      title: "Co powiedzieć klientce po przedłużaniu żelem",
      blocks: [
        { p: "Klientka ma teraz dodatkową długość, do której jej ręce nie są przyzwyczajone. Kilka słów podczas masażu oliwką pomaga zestawowi przetrwać pierwsze dni:" },
        {
          ul: [
            "Przez pierwsze kilka dni uważaj na nową długość przy otwieraniu drzwi samochodu, pisaniu i zapinaniu guzików.",
            "Nie dłub paznokciami i nie używaj ich jako narzędzi.",
            "Do zmywania i sprzątania noś rękawiczki.",
            "Jeśli coś odejdzie albo pęknie, wróć do salonu. Nie odrywaj i nie klej samodzielnie.",
            "Umów uzupełnienie za około 3–4 tygodnie.",
          ],
        },
        { p: "Gdy klientka wyjdzie, zużyte papierowe formy trafiają do kosza z pokrywą. Metalowe formy czyści się i dezynfekuje przed ponownym użyciem, razem z innymi metalowymi narzędziami, zgodnie z artykułem [narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "zarezerwuj-uzupelnienie-i-zapisz-ksztalt-paznokci-klientki",
      title: "Zarezerwuj uzupełnienie i zapisz kształt paznokci klientki",
      blocks: [
        { p: "Przedłużenia trzymają tylko wtedy, gdy klientka wraca na uzupełnienia na czas. W VaraaAi rezerwujesz uzupełnienie 3–4 tygodnie naprzód w [kalendarzu wizyt](lesson:lich-hen), gdy klientka płaci. Długość i kształt, które wybrała, zapisz w jej [profilu](lesson:khach-hang), żeby następnym razem każda stylistka w salonie mogła dopasować je dokładnie. Jeśli przedłużanie nie jest jeszcze na twojej stronie rezerwacji, [dodaj usługę](lesson:dich-vu) z czasem, który naprawdę ci zajmuje." },
      ],
    },
  ],
  howTo: {
    title: "Przedłużanie paznokci na formie, krok po kroku",
    id: "przedluzanie-paznokci-na-formie-krok-po-kroku",
    after: "trzy-zasady-przy-kazdym-zestawie-przedluzania-na-formach",
    lead: "Dziesięć kroków idzie w kolejności filmu z lekcji. Kroki 3 i 4 odróżniają przedłużanie od innych zabiegów, więc nie spiesz się z nimi.",
    supplies: [
      "Papierowe albo metalowe formy, małe nożyczki do docinania papierowych form",
      "Wysterylizowane kopytko, pilnik 180, delikatna polerka",
      "Bezpyłowe waciki i cleaner do paznokci",
      "Żel budujący i pędzelek do żelu",
      "Lampa takiego typu, jakiego wymaga marka żelu",
      "Pochłaniacz pyłu, maseczka, pędzelek do kurzu",
      "Kolorowy żel, jeśli klientka go chce, top, oliwka do skórek, rękawiczki",
    ],
    steps: [
      {
        name: "Konsultacja, sprawdzenie i wybór długości",
        text: "Umyj i zdezynfekuj dłonie swoje i klientki, a potem dokładnie obejrzyj paznokcie i skórę wokół nich. Paznokieć odklejający się od łożyska, przebarwienie, obrzęknięta, zaczerwieniona skóra, ropa albo otwarta rana oznaczają brak zabiegu i propozycję wizyty u lekarza. Zapytaj, czy żel kiedykolwiek wywołał swędzenie, zaczerwienienie lub pęcherze. Długość i kształt wybierzcie razem, pod naturalne paznokcie i codzienną pracę klientki; przy pierwszym zestawie wybierz umiarkowaną. Od razu wspomnij, że za około 3–4 tygodnie będzie potrzebne uzupełnienie.",
      },
      {
        name: "Przygotuj paznokcie na sucho",
        text: "Pracuj jak przy [hybrydzie](lesson:son-gel) i [wzmocnieniu żelem budującym](lesson:builder-gel): odsuń skórki, delikatnie zmatów powierzchnię, żeby zeszła z niej błyszcząca warstwa, zmieć pył, przemyj cleanerem i od tej chwili nie dotykaj palcami płytki. Naturalny wolny brzeg skróć i wyrównaj, ale zostaw trochę. Bez żadnego wolnego brzegu forma nie ma się o co oprzeć.",
      },
      {
        name: "Przymierz formę i dociń ją do dopasowania",
        text: "Zdejmij formę z podkładki i przymierz ją pod wolnym brzegiem. Jeśli jej krzywizna nie pasuje do wolnego brzegu, dociń ją tak, żeby forma przylegała do spodu paznokcia bez szczeliny. Każdy paznokieć ma inną krzywiznę, więc nie wahaj się docinać dla każdego palca.",
        image: { src: img("cat-form-giay-cho-khop-dau-mong"), alt: "Dwie dłonie w czarnych rękawiczkach małymi złotymi nożyczkami docinają wycięty łuk na żółtej papierowej formie do paznokci", caption: "Dociń łuk papierowej formy do wolnego brzegu każdego palca." },
      },
      {
        name: "Załóż formę i sprawdź ją z trzech stron",
        text: "Wsuń formę pod wolny brzeg i dociśnij, aż przylega ciasno, bez szczeliny. Obejrzyj ją z góry, od czoła i z boku. Gdy wszystkie trzy widoki są prawidłowe, zegnij skrzydełka formy pod palcem, żeby się trzymała.",
        image: { src: img("kiem-tra-form-noi-mong-tu-tren-xuong"), alt: "Palec widziany z góry z metalową formą założoną pod wolny brzeg, forma w linii z palcem i wyśrodkowana na paznokciu", caption: "Z góry: forma jest w jednej linii z palcem i leży pośrodku paznokcia." },
      },
      {
        name: "Nałóż bardzo cienką warstwę bazową",
        text: "Weź trochę żelu, delikatnie wcieraj go w płytkę, zbierz nadmiar i zostaw cienką szczelinę od skóry. Utwardź ją albo zostaw mokrą, dokładnie tak, jak podaje instrukcja marki używanego żelu.",
      },
      {
        name: "Zbuduj przedłużenie na formie",
        text: "Połóż żel tuż przed brzegiem naturalnego paznokcia i rozprowadź go cienko po formie, tworząc długą część połączoną z naturalnym wolnym brzegiem. Ustal teraz długość i kształt końcówki, z bocznymi ściankami prostymi i przedłużającymi ścianki naturalnego paznokcia. Żel nie może spłynąć przez brzeg formy. Warstwa ma być cienka, potem utwardzaj przez czas podany przez markę.",
        image: { src: img("dung-phan-noi-bang-gel-tren-form"), alt: "Płaski pędzelek rozprowadza przezroczysty różowy żel budujący od brzegu naturalnego paznokcia na metalową formę, kształtując długą część paznokcia" },
      },
      {
        name: "Nałóż warstwę wzmacniającą i uformuj apex",
        text: "Połóż kroplę żelu nad strefą stresu, tam gdzie naturalny paznokieć odchodzi od łożyska. Poprowadź ją delikatnie w stronę skórek i zatrzymaj się na grubość włosa od skóry, potem na boki ku bocznym ściankom i na całe przedłużenie, zabezpieczając końcówkę. Odwróć dłoń klientki i potrzymaj ją nieruchomo przez kilka sekund, żeby żel osiadł pośrodku. Odwróć z powrotem, sprawdź z boku i od czoła i popraw, póki żel jest mokry. Utwardzaj przez pełny czas i zetrzyj lepką warstwę, jeśli produkt ją zostawia.",
        image: { src: img("dat-hat-gel-o-vung-chiu-luc-tao-apex"), alt: "Czubek pędzelka układa kroplę żelu budującego pośrodku paznokcia z przedłużeniem już zbudowanym na metalowej formie, blisko miejsca, gdzie kończy się naturalny paznokieć", caption: "Kropla warstwy wzmacniającej leży nad strefą stresu, a nie tuż przy skórkach." },
      },
      {
        name: "Zdejmij formę",
        text: "Trochę poluzuj skrzydełka formy, a potem ściągnij formę w dół, od wolnego brzegu. Nie zginaj jej z powrotem do góry, bo to może pęknąć albo odkleić przedłużenie. Sprawdź spód: powinien być płaski, czysty i połączony z naturalnym paznokciem. Jeśli jest garb żelu, delikatnie opiłuj go do czysta.",
        image: { src: img("go-form-noi-mong-keo-xuong-duoi"), alt: "Dłoń w czarnej rękawiczce ściąga w dół metalową formę z utwardzonego przedłużenia w kształcie migdała w mlecznym różu" },
      },
      {
        name: "Dopiłuj na koniec",
        text: "Włącz pochłaniacz pyłu, załóż maseczkę i użyj pilnika 180. Uformuj końcówkę i opiłuj boczne ścianki prosto i równolegle. Potem połóż pilnik płasko na paznokciu i wygładź powierzchnię, zachowując apex. Przy skórkach piłuj lekko, żeby żel wtopił się w naturalny paznokieć, bez piłowania samego paznokcia. Pył zmieć pędzelkiem, a nie zdmuchuj, przemyj cleanerem i jeszcze raz sprawdź z trzech stron: ta sama długość, ten sam kształt i apex umiarkowanie wysoki nad strefą stresu.",
        image: { src: img("dua-dau-mong-noi-bang-dua-180"), alt: "Szary pilnik przyłożony do końcówki przedłużenia w kształcie migdała, żeby ją uformować, palec klientki trzymany dłonią w czarnej rękawiczce" },
      },
      {
        name: "Kolor, top i oliwka",
        text: "Na naturalny efekt wystarczy jeden błyszczący top. Do koloru nałóż bardzo cienko kolorowy żel. Top zabezpiecza wolny brzeg i jest utwardzany przez pełny czas. Na koniec nałóż kroplę oliwki na skórę wokół każdego paznokcia i delikatnie wymasuj, daj wskazówki pielęgnacyjne i umów uzupełnienie.",
      },
    ],
  },
  faq: [
    {
      q: "Czego potrzeba do przedłużania paznokci na formie żelem?",
      a: "Papierowych albo metalowych form, żelu budującego z pędzelkiem, lampy wymaganej przez markę, pilnika 180, delikatnej polerki, bezpyłowych wacików z cleanerem do paznokci, pochłaniacza pyłu, maseczki i pędzelka do kurzu. Na zakończenie potrzebny jest top, oliwka do skórek i kolorowy żel, jeśli klientka go chce.",
    },
    {
      q: "Czy przed założeniem formy zostawia się trochę naturalnego wolnego brzegu?",
      a: "Tak. Naturalny wolny brzeg skraca się i wyrównuje, ale trzeba zostawić trochę, żeby forma miała się o co oprzeć. Forma wsuwa się pod ten brzeg i dociska, aż przylega ciasno.",
    },
    {
      q: "Skąd wiadomo, że forma do paznokci jest założona prawidłowo?",
      a: "Sprawdź ją z trzech stron, zanim nałożysz żel. Z góry forma jest w linii z palcem i wyśrodkowana na paznokciu. Od czoła leży równo. Z boku przedłuża linię paznokcia, nie opadając i nie unosząc się.",
    },
    {
      q: "Jak zdjąć formę z paznokcia, żeby nie pęknęło przedłużenie?",
      a: "Dopiero gdy żel jest w pełni utwardzony. Trochę poluzuj skrzydełka formy, a potem ściągnij ją w dół, od wolnego brzegu. Nigdy nie zginaj formy z powrotem do góry, bo to może pęknąć albo odkleić przedłużenie.",
    },
    {
      q: "Skąd bierze się garb żelu pod przedłużeniem?",
      a: "Forma nie przylegała, więc żel wpłynął w szczelinę pod wolnym brzegiem. Delikatnie opiłuj garb do czysta. Następnym razem dokładniej przymierz formę i dociń jej krzywiznę tak, żeby przylegała do spodu paznokcia.",
    },
    {
      q: "Czy początkujące powinny zakładać formy na całą dłoń, czy po jednym palcu?",
      a: "Po jednym palcu: załóż formę, zbuduj przedłużenie, utwardź, potem przejdź dalej. Gdy ręce się przyzwyczają, możesz zakładać kilka form naraz. Kciuk zwykle robi się osobno, bo leży pod kątem do pozostałych palców i trudno go włożyć do lampy jednocześnie z nimi.",
    },
  ],
  related: ["noi-mong-form-hieu-dung", "builder-gel", "dap-bot-acrylic", "fill-mong"],
};

export default article;
