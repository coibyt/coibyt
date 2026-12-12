import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-mong-co-ban/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "manicure-klasyczny-krok-po-kroku",
  lesson: "cham-soc-mong-co-ban",
  category: "nail",
  title: "Manicure klasyczny krok po kroku i pedicure zwykłym lakierem: 14 kroków od wywiadu do mycia miski",
  metaTitle: "Manicure klasyczny krok po kroku i pedicure: 14 kroków",
  metaDescription:
    "Manicure klasyczny krok po kroku, potem pedicure ze zwykłym lakierem: zmywanie, kształt, skórki, baza i kolor, moczenie stóp, paznokcie u stóp, higiena.",
  keyword: "manicure klasyczny krok po kroku",
  keywords: ["pedicure krok po kroku", "manicure krok po kroku", "jak zmyć lakier do paznokci", "jak odsunąć skórki", "jak malować paznokcie zwykłym lakierem", "jak obcinać paznokcie u stóp", "jak długo moczyć stopy przed pedicure"],
  excerpt: "Manicure, a potem pedicure ze zwykłym lakierem, krok po kroku: zmywanie lakieru, piłowanie, pielęgnacja skórek, malowanie, moczenie stóp, cięcie na prosto, wygładzanie zrogowaceń i higiena po klientce.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-cham-soc-mong-chan-cho-khach-tai-salon"),
    alt: "Stylistka paznokci w kremowej bluzce i czarnych rękawiczkach siedzi na niskim stołku i robi pedicure klientce w fotelu w salonie w paryskim stylu",
  },
  takeaways: [
    "Przez cały czas obowiązują trzy zasady: **nie tniesz żywej skóry**, **paznokcie u stóp ucinasz na prosto** i wszystko, co dotyka klientki, jest czyste.",
    "Stary lakier zdejmij, przykładając na kilka sekund wacik nasączony zmywaczem, a potem przesuwaj go w jedną stronę od skórki do końca paznokcia, nigdy tam i z powrotem.",
    "Zwykły lakier: cienka baza, dwie cienkie warstwy koloru i top. Każdą warstwę pozwól zastygnąć przed następną.",
    "Pedicure: zdezynfekowana miska, nowa jednorazowa wkładka, krótkie moczenie, małe proste cięcia, nigdy w kąciki.",
    "Zrogowacenia dostają tylko kilka lekkich przejść drobnym pilnikiem do stóp: żadnych ostrzy ani tarek.",
  ],
  intro: [
    "Manicure klasyczny krok po kroku to pierwsza rutyna, którą każda uczennica stylizacji paznokci musi znać na pamięć, a przy tym usługa, którą klientki rezerwują najregularniej. Nie ma lampy ani żelu, więc wszystko zależy od czystych rąk, cienkich warstw lakieru i cierpliwości, by każda zdążyła zastygnąć.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Manicure i pedicure: krok po kroku” z kursu Paznokcie. Pierwsze siedem kroków to manicure, kolejne siedem to pedicure, a na końcu mycie miski po klientce. Najpierw obejrzyj poniżej film z lekcji, potem używaj artykułu jako listy kontrolnej podczas ćwiczeń.",
  ],
  sections: [
    {
      id: "trzy-zasady-przed-manicure-i-pedicure",
      title: "Trzy zasady przed manicure i pedicure",
      blocks: [
        {
          ol: [
            "**Nie tniesz żywej skóry.** Cążki przycinają tylko martwe, odstające skórki, nawet gdy klientka prosi o głębsze cięcie.",
            "**Paznokcie u stóp ucinasz na prosto.** Nigdy głęboko w kąciki i nigdy nie wcinasz się w nie.",
            "**Wszystko, co dotyka klientki, jest czyste.** Umyte i zdezynfekowane dłonie, metalowe narzędzia z torebki sterylizacyjnej, nowa wkładka w misce.",
          ],
        },
        { p: "Powody tych trzech zasad oraz pracę z klientkami z cukrzycą lub zrogowaceniami wyjaśnia artykuł teoretyczny [podstawowy manicure i pedicure](lesson:cham-soc-mong-co-ban-hieu-dung). Ten tutaj dotyczy pracy rękami." },
        { note: "Przy zwykłym lakierze krótkie zanurzenie opuszków w ciepłej wodzie, żeby zmiękczyć skórę, jest w porządku. Z żelem jest inaczej: paznokcie przygotowuje się na sucho, bez moczenia, jak opisuje artykuł [jak nałożyć hybrydę](lesson:son-gel).", kind: "info", title: "Zwykły lakier i hybrydę przygotowuje się inaczej" },
      ],
    },
    {
      id: "jak-malowac-paznokcie-zwyklym-lakierem-zeby-kladl-sie-rowno",
      title: "Jak malować paznokcie zwykłym lakierem, żeby kładł się równo",
      blocks: [
        { p: "Zwykły lakier schnie na powietrzu, więc grubość każdej warstwy decyduje niemal o wszystkim. Gruby lakier długo schnie, łatwo się odciska i łatwo się rozmazuje." },
        {
          table: {
            head: ["Co widzisz", "Typowa przyczyna", "Co zrobić"],
            rows: [
              ["Lakier nie trzyma się, wcześnie odpryskuje", "Po masażu na płytce został balsam i oliwka", "Każdy paznokieć przetrzyj bezpyłowym wacikiem z cleanerem, z obu stron i na końcu"],
              ["Długo schnie, łatwo się odciska", "Zbyt grube warstwy", "Dwie cienkie warstwy koloru, każdą zostaw do zastygnięcia przed następną"],
              ["Lakier na skórze", "Pędzelek podjechał zbyt blisko skóry", "Zostaw małą szczelinę przy skórkach; brzeg oczyść drewnianym patyczkiem z watą, zamoczonym w zmywaczu"],
              ["Stary lakier rozmazany w kącikach", "Pocieranie wacikiem tam i z powrotem", "Przyłóż wacik na kilka sekund, potem przesuwaj w jedną stronę; kąciki oczyść patyczkiem z watą"],
              ["Odciski po wyjściu klientki", "Powierzchnia jest sucha, ale pod spodem lakier jeszcze kilka godzin pozostaje miękki", "Przypomnij klientce, zanim odejdzie od stanowiska"],
            ],
          },
        },
        { note: "Żeby przyspieszyć schnięcie, możesz nałożyć kroplę przyspieszacza schnięcia na każdy paznokieć, gdy klientka odpoczywa z nieruchomymi dłońmi.", kind: "tip", title: "Gdy lakier schnie" },
      ],
    },
    {
      id: "oznaki-przy-ktorych-przerywasz-zabieg-przed-moczeniem-stop",
      title: "Oznaki, przy których przerywasz zabieg przed moczeniem stóp",
      blocks: [
        { p: "Zanim stopy klientki trafią do miski, obejrzyj je uważnie. To nie formalność: niektóre rzeczy widać tylko wtedy, gdy skóra jest jeszcze sucha." },
        {
          ul: [
            "Skóra między palcami spękana, zaczerwieniona albo biała i rozmiękła.",
            "Rany lub owrzodzenia.",
            "Paznokcie zgrubiałe, przebarwione lub wrastające w skórę.",
          ],
        },
        { p: "Jeśli widzisz takie objawy, nie pracuj w tym miejscu i poradź klientce, żeby poszła do lekarza lub podologa. To samo dotyczy bardzo grubego zrogowacenia albo głębokich pęknięć. Pełną listę podaje lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
        { note: "Na wywiadzie zapytaj o cukrzycę. U klientek z cukrzycą moczenie ma być krótkie, a woda tylko letnia. Czasy moczenia i stosowanie produktów zawsze wynikają z instrukcji produktu.", kind: "warn", title: "Klientki z cukrzycą" },
      ],
    },
    {
      id: "higiena-po-kazdej-klientce-miska-narzedzia-i-rzeczy-jednoraz",
      title: "Higiena po każdej klientce: miska, narzędzia i rzeczy jednorazowe",
      blocks: [
        {
          table: {
            head: ["Element", "Co zrobić, gdy klientka wyjdzie"],
            rows: [
              ["Wkładka do miski", "Wyjmij i wyrzuć"],
              ["Miska do pedicure", "Umyj, a potem dezynfekuj przez pełny czas działania środka"],
              ["Pilniki, wata, separatory do palców i inne rzeczy jednorazowe", "Wyrzuć"],
              ["Cążki i zatrzymywacze", "Umyj, a potem wysterylizuj"],
            ],
          },
        },
        { img: { src: img("bo-tui-lot-bon-ngam-chan-sau-khach"), alt: "Dwie dłonie w czarnych rękawiczkach unoszą zużytą wkładkę z białej miski do pedicure, obok butelka ze środkiem dezynfekującym i taca z cążkami", caption: "Wkładka służy jednej klientce. Miskę i tak myje się i dezynfekuje po zabiegu." } },
        { p: "Jak myć, dezynfekować i sterylizować metalowe narzędzia, opisuje lekcja [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
        { note: "Przepisy higieniczne różnią się w zależności od kraju. Lekcja opiera się na wytycznych miasta Helsinki; sprawdź przepisy obowiązujące tam, gdzie pracujesz. Ten artykuł to pomoc szkoleniowa, nie uprawnienie.", kind: "warn", title: "Przepisy różnią się w zależności od miejsca" },
      ],
    },
    {
      id: "umow-nastepna-wizyte-i-zapisz-kolor-klientki",
      title: "Umów następną wizytę i zapisz kolor klientki",
      blocks: [
        { p: "Podstawowy manicure i pedicure to usługa powtarzalna, więc ostatnia część wizyty odbywa się przy recepcji. W VaraaAi zarezerwuj klientce następną [wizytę](lesson:lich-hen) za około cztery tygodnie i zapisz kolor lakieru w [karcie klienta](lesson:khach-hang), żeby nie musiała go pamiętać. Dla klientek, które wracają co miesiąc, salon może też użyć [karty lojalnościowej](lesson:the-khach-quen)." },
      ],
    },
  ],
  howTo: {
    title: "Manicure i pedicure krok po kroku ze zwykłym lakierem",
    id: "manicure-i-pedicure-krok-po-kroku-ze-zwyklym-lakierem",
    after: "trzy-zasady-przed-manicure-i-pedicure",
    lead: "Kroki od 1 do 7 to manicure, a od 8 do 14 pedicure, w tej samej kolejności co film z lekcji.",
    supplies: [
      "Metalowe cążki i zatrzymywacz do skórek w torebce sterylizacyjnej",
      "Pilnik, drobna polerka, drewniane patyczki, separatory do palców: nowy komplet dla każdej klientki",
      "Waciki, bezpyłowe waciki, zmywacz do lakieru i cleaner do paznokci",
      "Preparat zmiękczający skórki albo miseczka z ciepłą wodą",
      "Balsam oraz peeling solny lub cukrowy",
      "Baza, kolorowy lakier, top",
      "Zdezynfekowana miska do stóp, jednorazowe wkładki i drobny pilnik do stóp",
    ],
    steps: [
      {
        name: "Wywiad i kontrola paznokci oraz skóry",
        text: "Umyj i zdezynfekuj swoje dłonie i dłonie klientki. Zapytaj, jaki kształt i kolor chce, oraz o stan zdrowia: czy ma alergie, czy cukrzycę. Uważnie obejrzyj paznokcie i skórę; jeśli widzisz coś niepokojącego, nie wykonuj zabiegu.",
      },
      {
        name: "Zmyj stary lakier",
        text: "Przyłóż na kilka sekund wacik nasączony zmywaczem, żeby zmiękczyć lakier, a potem przesuwaj go w jednym kierunku od skórki do końca paznokcia. Nie pocieraj tam i z powrotem, bo lakier rozmaże się na skórze i w kącikach. To, co zostało w kącikach, oczyść drewnianym patyczkiem owiniętym odrobiną waty.",
        image: { src: img("tay-son-mong-tay-cu-bang-bong"), alt: "Stylistka paznokci w czarnych rękawiczkach przyciska biały wacik nasączony zmywaczem do wyszczerbionego różowego lakieru na paznokciu klientki", caption: "Przyłóż wacik na kilka sekund, żeby zmiękczyć lakier, a potem zetrzyj go w jedną stronę ku końcowi paznokcia." },
      },
      {
        name: "W razie potrzeby skróć, potem nadaj kształt",
        text: "Pilnikuj w jednym kierunku, od boku do środka, nadając kształt wybrany przez klientkę. Jak wybrać kształt i jak prowadzić pilnik przy każdym z nich, jest w artykule [jak piłować paznokcie](lesson:dua-form-mong).",
      },
      {
        name: "Zmiękcz skórki",
        text: "Są dwa sposoby. Zanurz opuszki w ciepłej wodzie tylko na krótko, a potem dokładnie je osusz. Albo nałóż preparat zmiękczający u nasady paznokcia, zostaw go dokładnie na czas podany na produkcie i zetrzyj. Bardzo szybko zmiękcza martwy naskórek, więc nigdy nie zostawiaj go dłużej, niż zaleca instrukcja.",
        image: { src: img("thoa-chat-lam-mem-da-o-chan-mong"), alt: "Stylistka paznokci wyciska pasek przezroczystego preparatu zmiękczającego z tubki z cienką końcówką na nasadę naturalnego paznokcia klientki" },
      },
      {
        name: "Odsuń skórki i usuń tylko martwy naskórek",
        text: "Trzymaj zatrzymywacz pod niskim kątem i bardzo delikatnie odsuń skórę u nasady paznokcia, potem usuń cienką warstwę martwego naskórka, która nadal przylega do płytki. Cążki służą tylko do przycinania martwych, odstających skórek. Nigdy nie tnij żywego wału, nawet jeśli klientka o to prosi.",
        image: { src: img("day-da-mong-tay-nhe-nhang"), alt: "Metalowy zatrzymywacz do skórek, trzymany jak długopis, spoczywa pod niskim kątem u nasady naturalnego paznokcia klientki i delikatnie odsuwa skórę", caption: "Zatrzymywacz trzymasz nisko i poruszasz bardzo delikatnie." },
      },
      {
        name: "Lekko spolieruj, zrób masaż i odtłuść płytkę",
        text: "Bardzo lekko przejedź drobną polerką po paznokciu, żeby powierzchnia była równa i gładka, nie ścieniając płytki. Nałóż odrobinę balsamu i wmasuj go w wierzch dłoni, każdy palec i wnętrze dłoni, powoli i równomiernie. Potem dokładnie przetrzyj każdy paznokieć bezpyłowym wacikiem z cleanerem, także boki i koniec, bo resztki balsamu i oliwki przeszkadzają lakierowi się trzymać.",
        image: { src: img("mat-xa-tay-voi-kem-duong"), alt: "Dwie dłonie stylistki w czarnych rękawiczkach trzymają dłoń klientki i wmasowują odrobinę białego balsamu w jej wierzch" },
      },
      {
        name: "Baza, dwie warstwy koloru, top, potem suszenie",
        text: "Cienka baza chroni paznokieć i pomaga kolorowi się trzymać. Potem dwie cienkie warstwy koloru, każda w trzech pociągnięciach: środek, lewa strona, prawa strona; zostaw małą szczelinę przy skórkach i lekko przejedź po wolnym brzegu. Każdą warstwę pozwól zastygnąć przed następną i na koniec nałóż top. Niech klientka odpoczywa z nieruchomymi dłońmi i przypomnij jej, że lakier pod spodem pozostaje miękki jeszcze kilka godzin.",
      },
      {
        name: "Przygotuj miskę i dokładnie obejrzyj stopy",
        text: "Miska została wyczyszczona i zdezynfekowana po poprzedniej klientce. Włóż nową jednorazową wkładkę, nalej ciepłej wody i sprawdź ją nadgarstkiem: przyjemnie ciepła, nie gorąca. Narzędzia do pedicure wyjmujesz z torebki sterylizacyjnej otwartej na oczach klientki. Przed moczeniem sprawdź skórę między palcami, skórę stóp i paznokcie u stóp, czy nie ma czegoś niepokojącego.",
      },
      {
        name: "Namocz stopy przez kilka minut",
        text: "Kilka minut wystarczy, żeby zmiękczyć skórę. Długie moczenie zostawia skórę pomarszczoną i zbyt miękką, bardzo łatwą do zadrapania. U klientek z cukrzycą moczenie ma być krótkie, a woda tylko letnia.",
        image: { src: img("ngam-chan-trong-bon-co-tui-lot"), alt: "Dwie stopy klientki moczą się w ciepłej wodzie w misce wyłożonej przezroczystą plastikową wkładką, na powierzchni pływa kilka płatków róży", caption: "Wkładka zachodzi na brzeg miski. Krótkie moczenie w przyjemnie ciepłej wodzie." },
      },
      {
        name: "Ucinaj paznokcie u stóp na prosto",
        text: "Przyłóż cążki prosto w poprzek brzegu paznokcia i tnij małymi cięciami, nie całą płytkę naraz: paznokieć się nie rozwarstwia, a ty utrzymujesz prostą linię. Nie tnij głęboko w kąciki i nie wcinaj się w nie. Brzeg paznokcia na wysokości końca palca jest w sam raz.",
        image: { src: img("cat-mong-chan-thang-ngang-bang-kem"), alt: "Stylistka w czarnych rękawiczkach trzyma duży palec stopy klientki i przykłada cążki prosto w poprzek brzegu paznokcia, stopa spoczywa na kremowym ręczniku" },
      },
      {
        name: "Spiłuj paznokcie u stóp na prosto",
        text: "Piłuj prosto w poprzek brzegu paznokcia, a potem tylko bardzo lekko zaokrąglij kąciki, żeby nie były ostre. Nie piłuj w dół w kąciki.",
        image: { src: img("dua-mong-chan-thang-ngang"), alt: "Stylistka w czarnych rękawiczkach trzyma szary pilnik prosto w poprzek brzegu paznokcia dużego palca u stopy klientki, drugą dłonią przytrzymuje palec" },
      },
      {
        name: "Skórki, zrogowacenia, peeling i masaż",
        text: "Delikatnie odsuń skórki jak na dłoniach, usuwając tylko martwy naskórek. Lekko przesuń drobnym pilnikiem do stóp po pięcie i miejscach z grubą skórą; wystarczy kilka równych przejść, bez ostrzy i tarek. Delikatnie wetrzyj peeling solny lub cukrowy w stopy i kostki, spłucz i dokładnie osusz, zwłaszcza między palcami. Potem zrób masaż stóp balsamem, powoli i równomiernie, wzdłuż podeszwy.",
      },
      {
        name: "Separatory i lakier",
        text: "Zetrzyj balsam i oliwkę z płytek i załóż separatory do palców. Nałóż bazę, dwie cienkie warstwy koloru i top, tak jak na dłoniach. Poczekaj, aż lakier zastygnie, zanim klientka włoży sandały.",
        image: { src: img("tach-ngon-va-son-mong-chan"), alt: "Białe separatory między palcami stóp klientki, a stylistka w czarnych rękawiczkach maluje paznokieć dużego palca na czerwono", caption: "Separatory do palców są jednorazowe: nowy komplet dla każdej klientki." },
      },
      {
        name: "Wyczyść miskę i przygotuj narzędzia",
        text: "Gdy klientka wyjdzie, wyjmij wkładkę i wyrzuć ją. Wyczyść miskę, a potem dezynfekuj ją przez pełny czas działania środka. Pilniki, wata i inne rzeczy jednorazowe idą do kosza; cążki i zatrzymywacze są myte, a następnie sterylizowane.",
      },
    ],
  },
  faq: [
    {
      q: "Jakie są kroki podstawowego manicure?",
      a: "Wywiad i kontrola paznokci, zmycie starego lakieru, nadanie kształtu, zmiękczenie skórek, odsunięcie ich i usunięcie martwego naskórka, lekkie spolierowanie, masaż dłoni, odtłuszczenie płytki, potem baza, dwie cienkie warstwy koloru i top. Na koniec lakier schnie, a klientka dowiaduje się, że pod spodem pozostaje miękki jeszcze kilka godzin.",
    },
    {
      q: "Jak zmyć lakier do paznokci, żeby nie rozmazać go po skórze?",
      a: "Przyłóż na kilka sekund wacik nasączony zmywaczem, żeby zmiękczyć lakier, a potem przesuwaj go w jedną stronę od skórki do końca paznokcia. Pocieranie tam i z powrotem rozmazuje lakier po skórze i w kącikach. Kąciki oczyść drewnianym patyczkiem owiniętym odrobiną waty.",
    },
    {
      q: "Ile warstw zwykłego lakieru do paznokci nakładać?",
      a: "Cienką bazę, dwie cienkie warstwy koloru i top. Każdą warstwę koloru nakłada się w trzech pociągnięciach i każdą zostawia do zastygnięcia przed następną. Gruby lakier schnie wolno, łatwo się odciska i łatwo rozmazuje.",
    },
    {
      q: "Jak długo moczyć stopy przed pedicure?",
      a: "Kilka minut wystarczy, żeby zmiękczyć skórę. Długie moczenie sprawia, że skóra jest pomarszczona, zbyt miękka i bardzo łatwa do zadrapania. U klientek z cukrzycą moczenie ma być krótkie, a woda tylko letnia.",
    },
    {
      q: "Dlaczego paznokcie u stóp ucina się małymi cięciami?",
      a: "Małe cięcia chronią paznokieć przed rozwarstwieniem i pozwalają utrzymać prostą linię w poprzek. Gdy tnie się całą płytkę naraz, łatwiej o rozwarstwienie i trudniej o równe cięcie.",
    },
    {
      q: "Czy w pedicure można usuwać zrogowacenia ostrzem?",
      a: "Nie w podstawowym pedicure: żadnych ostrzy ani tarek. Drobny pilnik do stóp przesuwa się lekko po skórze kilka razy, żeby była gładsza. Bardzo grube zrogowacenie albo takie z głębokimi pęknięciami to zadanie dla podologa.",
    },
  ],
  related: ["cham-soc-mong-co-ban-hieu-dung", "dua-form-mong", "son-gel", "ve-sinh-dung-cu"],
};

export default article;
