import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mong-form-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "formy-do-przedluzania-paznokci",
  lesson: "noi-mong-form-hieu-dung",
  category: "nail",
  title: "Formy do przedłużania paznokci: papierowe czy metalowe, jak mają przylegać i dlaczego przedłużenia pękają lub zadzierają się jak skocznia",
  metaTitle: "Formy do przedłużania paznokci: papierowe czy metalowe",
  metaDescription:
    "Formy do przedłużania paznokci żelem: papierowe i metalowe, ciasne przyleganie i prosty kąt, dobór długości, konstrukcja, pękanie i uzupełnienia.",
  keyword: "formy do przedłużania paznokci",
  keywords: ["papierowe czy metalowe formy do paznokci", "dlaczego przedłużone paznokcie pękają", "paznokcie wygięte do góry jak skocznia", "paznokcie wygięte w dół jak szpon", "jak długie mogą być przedłużane paznokcie", "jak często uzupełniać przedłużane paznokcie", "czy przedłużanie żelem jest trwałe"],
  excerpt: "Przedłużanie żelem na formach buduje długą część paznokcia z żelu budującego na tymczasowej formie. Jak forma decyduje o kształcie paznokcia i jakie błędy sprawiają, że przedłużenia pękają.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bo-mong-noi-form-dang-hanh-nhan-hoan-thien"),
    alt: "Dłonie klientki oparte jedna na drugiej na poduszce, dziesięć przedłużonych paznokci w kształcie migdała w błyszczącym mlecznym różu",
  },
  takeaways: [
    "Forma to tylko **tymczasowa podkładka** pod wolnym brzegiem. Żel podąża za formą, więc jak ułoży się forma, taki wyjdzie paznokieć.",
    "Forma musi **ciasno przylegać pod wolnym brzegiem** i przedłużać linię naturalnego paznokcia. Szczelina pozwala żelowi wpłynąć pod spód, a przedłużenie wychodzi słabe i odchodzi.",
    "Forma przechylona w dół, w górę albo obrócona na bok wprowadza błąd w całą konstrukcję. Późniejsze piłowanie prawie go nie naprawi.",
    "Im dłuższe przedłużenie, tym większa siła działa na strefę stresu. Przy pierwszym zestawie wybierz **umiarkowaną długość**.",
    "Przedłużenia, które po kilku dniach pękają na wprost, zwykle **nie mają apexu**. Uzupełnienia robi się zwykle co 3–4 tygodnie.",
  ],
  intro: [
    "To, jak wybierzesz i założysz formy do przedłużania paznokci żelem, decyduje o tym, czy zestaw z jednego słoiczka wytrzyma do uzupełnienia, czy pęknie po kilku dniach. Przedłużenie na formie to żel budujący, którym wydłuża się paznokieć ponad naturalną długość, budowany na formie założonej pod wolnym brzegiem. Dobry zestaw wygląda elegancko. Zły pęka, odchodzi albo zadziera się jak skocznia, a wiele z tych błędów zaczyna się od samej formy.",
    "Artykuł opiera się na lekcji VaraaAi Academy „Przedłużanie na formach: zrozum je, żeby długie paznokcie nie pękały” z kursu dla stylistek paznokci. Na koniec będziesz wiedzieć, jak dobrać formę, jak ją sprawdzić, zanim nałożysz żel, jak doradzić klientce długość i jak po obejrzeniu przedłużenia powiedzieć, dlaczego pękło.",
  ],
  sections: [
    {
      id: "czym-sa-formy-do-paznokci-papierowe-i-metalowe",
      title: "Czym są formy do paznokci: papierowe i metalowe",
      blocks: [
        { p: "Forma to tymczasowa podkładka. Stylistka buduje na niej żel, utwardza go, potem zdejmuje formę i długi paznokieć stoi sam. Dwa popularne rodzaje to formy papierowe i metalowe." },
        { img: { src: img("form-giay-va-form-kim-loai-noi-mong"), alt: "Narzędzia do przedłużania rozłożone na kremowym ręczniku: stos żółtych papierowych form, trzy metalowe formy, nożyczki, pilnik, pędzelek, słoiczek różowego żelu i lampa", caption: "Żółte formy papierowe i formy metalowe obok siebie, z zestawem potrzebnym na wizytę z przedłużaniem." } },
        {
          table: {
            head: ["Porównanie", "Formy papierowe", "Formy metalowe"],
            rows: [
              ["Jak często używane", "Samoprzylepne, używane raz i wyrzucane", "Używane ponownie po wyczyszczeniu i dezynfekcji jak każde inne narzędzie"],
              ["Wytrzymałość", "Miękkie, łatwo je dociąć do każdego paznokcia, zawsze nowe dla każdej klientki", "Sztywne, bardzo dobrze trzymają prostą linię"],
              ["Na co uważać", "Jeśli łuk nie pasuje do wolnego brzegu, dociń go jeszcze raz", "Dobierz właściwy rozmiar i czyść oraz dezynfekuj je po każdej klientce"],
            ],
          },
        },
        { p: "Żadne z nich nie jest wyraźnie lepsze. Liczy się to, żeby forma ciasno przylegała pod wolnym brzegiem klientki, którą masz przed sobą. Żel budowany na formie to żel budujący, więc jeśli dopiero go poznajesz, najpierw przeczytaj [czym jest żel budujący](lesson:builder-gel-hieu-dung)." },
      ],
    },
    {
      id: "dlaczego-forma-musi-ciasno-przylegac-i-byc-prosta",
      title: "Dlaczego forma musi ciasno przylegać i być prosta",
      blocks: [
        { p: "Zadaniem formy jest przedłużenie linii naturalnego paznokcia. Z boku wychodzi prosto z wolnego brzegu, jakby naturalny paznokieć po prostu urósł dłuższy. Z góry i od czoła jest w jednej linii z palcem i nie przechyla się ani w lewo, ani w prawo. Żel tylko podąża za formą." },
        { img: { src: img("form-noi-mong-khit-duoi-dau-mong"), alt: "Palec widziany z boku z cienką metalową formą wsuniętą ciasno pod wolny brzeg i biegnącą prosto do przodu", caption: "Prawidłowo założona forma: ciasno pod wolnym brzegiem, przedłuża linię naturalnego paznokcia." } },
        { h3: "Szczelina między wolnym brzegiem a formą" },
        { p: "To częsty błąd początkujących: forma jest zakładana w pośpiechu i między wolnym brzegiem a formą zostaje mała szczelina. Żel wpływa w tę szczelinę i zbiera się pod wolnym brzegiem. Po zdjęciu formy pod paznokciem zostaje garb żelu, który klientka czuje i w którym gromadzi się brud. Przedłużenie nie jest połączone z naturalnym paznokciem, więc jest słabe i łatwo odchodzi. Dociśnij formę, aż przylega ciasno, i w razie potrzeby dociń jej łuk do paznokcia każdej klientki." },
        { h3: "Przechylona albo krzywa forma" },
        {
          table: {
            head: ["Forma założona", "Jak wygląda przedłużenie"],
            rows: [
              ["Przechylona w dół", "Paznokieć zahacza w dół jak szpon"],
              ["Przechylona w górę", "Paznokieć zadziera się do góry jak skocznia"],
              ["Obrócona na bok", "Paznokieć jest krzywy, boczne ścianki nie są równoległe"],
            ],
          },
        },
        { img: { src: img("loi-form-chuc-xuong-ho-duoi-dau-mong"), alt: "Palec widziany z boku, metalowa forma odchylona w dół od linii paznokcia, ze szczeliną pod wolnym brzegiem", caption: "To zdjęcie pokazuje błąd: forma przechylona w dół i niedociśnięta. Żel zbudowany na niej zahaczy w dół." } },
        { img: { src: img("loi-mong-noi-cup-xuong-nhu-cai-moc"), alt: "Mlecznoróżowe przedłużenie widziane z boku, końcówka mocno zakrzywiona w dół jak hak", caption: "To zdjęcie pokazuje błąd: paznokieć zahaczony w dół, bo forma była przechylona w dół, gdy budowano żel." } },
        { img: { src: img("loi-mong-noi-bi-xien-lech-mot-ben"), alt: "Dłoń klientki z jednym mlecznoróżowym przedłużeniem skręconym na bok, poza linią palca", caption: "To zdjęcie pokazuje błąd: krzywy paznokieć, bo forma była obrócona na bok." } },
        { note: "Późniejsze piłowanie prawie nie ratuje tych błędów, bo pomyłka jest wbudowana w całą konstrukcję paznokcia. Zanim nałożysz żel, obejrzyj palec z trzech stron: z boku, z góry i od czoła. Zajmuje to kilka sekund.", kind: "tip", title: "Sprawdź formę z trzech stron" },
      ],
    },
    {
      id: "jak-dlugie-moga-byc-przedluzane-paznokcie-i-ktorych-paznokci",
      title: "Jak długie mogą być przedłużane paznokcie i których paznokci nie przedłużać",
      blocks: [
        { p: "Wyobraź sobie przedłużenie jako dźwignię. Im dłuższe, tym większa siła trafia w strefę stresu za każdym razem, gdy końcówka w coś uderzy. Strefa stresu to miejsce, w którym naturalny paznokieć odchodzi od łożyska." },
        {
          ul: [
            "Długość musi pasować do naturalnego paznokcia. Jeśli naturalny paznokieć jest krótki i cienki, nie rób zbyt długiego przedłużenia.",
            "Zapytaj klientkę o pracę i codzienne życie. Przy kimś, kto cały dzień pisze na klawiaturze albo pracuje rękami, umiarkowana długość wytrzyma dużo dłużej.",
            "Przy pierwszym zestawie wybierz umiarkowaną długość.",
          ],
        },
        { p: "Mów klientce szczerze o długości, a będzie ci bardziej ufać." },
        { p: "Nie każdy paznokieć nadaje się do przedłużania. Paznokieć obgryziony do końca, prawie bez wolnego brzegu, daje formie mało oparcia i przedłużenie musi unieść niemal wszystko. Paznokcia z problemami, takimi jak odklejanie od łożyska, przebarwienie albo zaczerwieniona, obrzęknięta skóra wokół, nie przedłużasz i radzisz klientce wizytę u lekarza. Te objawy opisuje lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "konstrukcja-mocnego-przedluzenia-zelowego",
      title: "Konstrukcja mocnego przedłużenia żelowego",
      blocks: [
        { p: "Konstrukcja jest taka sama jak przy wzmocnieniu żelem budującym na naturalnym paznokciu: cienko przy skórkach, cienko na końcówce, najgrubiej w apexie nad strefą stresu. Od czoła krzywa C jest równa po obu stronach. Z góry boczne ścianki są proste i równoległe. W przedłużeniu apex jest jeszcze ważniejszy, bo musi unieść całą długą część przed sobą." },
        { img: { src: img("cau-truc-mong-noi-co-diem-apex"), alt: "Mlecznoróżowe przedłużenie widziane z boku, powierzchnia miękko zakrzywiona z najwyższym punktem mniej więcej pośrodku i cienką końcówką", caption: "Widok z boku: najwyższy punkt leży nad strefą stresu, a końcówka zwęża się cienko." } },
        {
          ul: [
            "**Końcówka** ma być cienka i delikatna, ale nie papierowo cienka. W branży często porównuje się ją do grubości karty bankowej. Zbyt gruba sprawia, że paznokieć wygląda niezgrabnie i ciężko; zbyt cienka łatwo się wyszczerbia.",
            "**Miejsce, w którym przedłużenie łączy się z naturalnym paznokciem**, musi być gładkie, bez stopnia, który da się wyczuć.",
          ],
        },
        { h3: "Przedłużenia pękające na wprost po kilku dniach" },
        { p: "Najczęstsze pęknięcie biegnie prosto w poprzek strefy stresu. Z boku paznokieć jest płaski i równomiernie cienki jak szyba, bez apexu. Żelu było dość, ale nie we właściwym miejscu: był cienki dokładnie tam, gdzie powinien być najgrubszy. Rozwiązaniem nie jest budowanie całego paznokcia grubo, tylko położenie żelu tam, gdzie jest jego miejsce." },
        { img: { src: img("loi-mong-noi-phang-gay-o-vung-chiu-luc"), alt: "Długie, płaskie, równomiernie cienkie przedłużenie widziane z boku, z pęknięciem w poprzek w miejscu, gdzie paznokieć wychodzi z opuszki", caption: "To zdjęcie pokazuje błąd: płaski paznokieć bez apexu, pęknięty w poprzek strefy stresu." } },
      ],
    },
    {
      id: "zel-na-skorze-i-inne-zasady-bezpieczenstwa",
      title: "Żel na skórze i inne zasady bezpieczeństwa",
      blocks: [
        { p: "Przy przedłużaniu żel ma jeszcze jedną drogę na skórę: oprócz skórek i bocznych kącików może spłynąć przez brzeg formy na opuszkę. Nieutwardzony żel na skórze to droga do alergii, a wszędzie tam, gdzie żel dotyka skóry, bardzo szybko odchodzi." },
        { img: { src: img("loi-gel-tran-len-da-quanh-mong"), alt: "Zbliżenie na paznokieć pokryty przezroczystym różowym żelem, który wylał się na skórę przy skórkach i spływa wzdłuż boku palca", caption: "To zdjęcie pokazuje błąd: żel zalał skórę wokół paznokcia. Trzeba go zetrzeć przed utwardzeniem." } },
        {
          ul: [
            "Zawsze zostawiaj cieniutką, jak włos, szczelinę między żelem a skórą. Jeśli żel dostanie się na skórę, zetrzyj go przed utwardzeniem.",
            "Podczas piłowania włączaj pochłaniacz pyłu.",
            "Utwardzaj przez pełny czas podany przez markę. Niedoutwardzony żel jest słaby i częściej wywołuje alergię.",
          ],
        },
        { note: "Nieutwardzony żel nigdy nie dotyka skóry, ani klientki, ani twojej. Czasy utwardzania i sposób użycia produktów zawsze podlegają instrukcji marki. Przepisy dotyczące produktów do paznokci różnią się w zależności od kraju.", kind: "warn", title: "Zasady bezpieczeństwa" },
        { p: "Objawy alergii i sposoby jej zapobiegania opisuje lekcja [Alergie i chemikalia](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "jak-czesto-przedluzenia-zelowe-potrzebuja-uzupelnienia",
      title: "Jak często przedłużenia żelowe potrzebują uzupełnienia",
      blocks: [
        { p: "Gdy paznokieć rośnie, apex powoli przesuwa się ku końcówce, paznokieć staje się przeciążony na czubku i łatwo pęka. Zwykle klientka powinna wracać na uzupełnienie co 3–4 tygodnie. Przy uzupełnieniach robionych na czas przedłużenia trzymają długo i pozostają bezpieczne. Jeśli odczeka się za długo, paznokieć łatwo pęka, czasem zabierając ze sobą kawałek naturalnego paznokcia pod spodem." },
        { p: "Na tym kończy się teoria. Żeby zobaczyć, jak formę się docina, zakłada i jak ręcznie buduje się przedłużenie, przejdź do artykułu praktycznego [przedłużanie paznokci na formie krok po kroku](lesson:noi-mong-form)." },
      ],
    },
    {
      id: "nowy-zestaw-i-uzupelnienie-jako-osobne-uslugi",
      title: "Nowy zestaw i uzupełnienie jako osobne usługi",
      blocks: [
        { p: "Nowy zestaw i uzupełnienie zajmują różną ilość czasu. W VaraaAi [ustawiasz dwie usługi](lesson:dich-vu): nowy zestaw przedłużenia i uzupełnienie przedłużenia, każdą z własnym czasem trwania, żeby kalendarz nie był ściśnięty. Obie ceny należą do [cennika](lesson:bang-gia) twojego salonu, a klientki, które regularnie wracają na uzupełnienia, są naturalnymi kandydatkami na [kartę lojalnościową](lesson:the-khach-quen)." },
      ],
    },
  ],
  faq: [
    {
      q: "Do czego służą formy do paznokci?",
      a: "Formy do paznokci to tymczasowe podkładki zakładane pod wolnym brzegiem, żeby paznokieć był dłuższy od naturalnego. Na formie buduje się żel budujący i utwardza go, potem forma jest zdejmowana, a długi paznokieć stoi sam.",
    },
    {
      q: "Które formy do paznokci są lepsze: papierowe czy metalowe?",
      a: "Żadne nie jest wyraźnie lepsze. Formy papierowe są miękkie, łatwo dociąć je do każdego paznokcia i po jednym użyciu wyrzuca się je. Formy metalowe są sztywne, dobrze trzymają prostą linię i używa się ich ponownie po wyczyszczeniu i dezynfekcji. Liczy się to, żeby forma ciasno przylegała pod wolnym brzegiem klientki.",
    },
    {
      q: "Dlaczego moje przedłużone paznokcie zadzierają się jak skocznia albo zahaczają w dół?",
      a: "Bo forma była przechylona, gdy budowano żel. Forma przechylona w górę daje paznokieć zadarty jak skocznia, przechylona w dół daje paznokieć zahaczony jak szpon. Żel podąża za formą, więc błąd jest w całej konstrukcji i późniejsze piłowanie prawie go nie naprawi.",
    },
    {
      q: "Dlaczego moje przedłużenia żelowe ciągle pękają w połowie?",
      a: "Zwykle dlatego, że paznokieć nie ma apexu: żel jest płaski i równomiernie cienki, więc jest cienki dokładnie w strefie stresu, gdzie powinien być najgrubszy. Zbyt duża długość w stosunku do naturalnego paznokcia też zwiększa siłę działającą na to miejsce. Rozwiązaniem jest prawidłowe rozmieszczenie żelu, a nie grube budowanie całego paznokcia.",
    },
    {
      q: "Czy można przedłużać obgryzione paznokcie?",
      a: "To trudne. Gdy naturalny paznokieć prawie nie ma wolnego brzegu, forma ma mało oparcia, a przedłużenie musi unieść niemal wszystko. Jeśli paznokieć odkleja się od łożyska, jest przebarwiony albo skóra wokół jest zaczerwieniona i obrzęknięta, nie robi się go, a klientka powinna pójść do lekarza.",
    },
    {
      q: "Jak często trzeba uzupełniać przedłużenia żelowe?",
      a: "Zwykle co 3–4 tygodnie. Gdy paznokieć rośnie, apex przesuwa się ku końcówce, paznokieć jest przeciążony na czubku i łatwo pęka. Przy zbyt długiej przerwie pęknięte przedłużenie może zabrać ze sobą kawałek naturalnego paznokcia pod spodem.",
    },
  ],
  related: ["noi-mong-form", "builder-gel-hieu-dung", "dap-bot-hieu-dung", "fill-mong-hieu-dung"],
};

export default article;
