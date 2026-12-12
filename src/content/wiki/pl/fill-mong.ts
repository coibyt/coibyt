import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fill-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "uzupelnianie-zelu-krok-po-kroku",
  lesson: "fill-mong",
  category: "nail",
  title: "Uzupełnianie żelu krok po kroku, a także akrylu: 10 kroków od spiłowania odspojeń do odbudowy apexu",
  metaTitle: "Uzupełnianie żelu krok po kroku i akrylu: 10 kroków",
  metaDescription:
    "Uzupełnianie żelu krok po kroku, także akrylu: szukanie odspojeń, ścienianie starego produktu, wtopienie linii, bonder na odroście i odbudowa apexu.",
  keyword: "uzupełnianie żelu krok po kroku",
  keywords: ["uzupełnianie żelu", "uzupełnianie akrylu", "uzupełnianie żelu budującego krok po kroku", "uzupełnianie paznokci krok po kroku", "jak spiłować odspojenia przed uzupełnieniem", "uzupełnianie żelu na paznokciach", "uzupełnianie paznokci dla początkujących"],
  excerpt: "Jak uzupełnić zestaw z żelu budującego lub akrylu, który jest na paznokciach od kilku tygodni: dziesięć kroków po kolei, czym różnią się żel i akryl, jak znaleźć ukryte odspojenia i jakich błędów unikać.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dam-mong-cho-khach-tai-salon"),
    alt: "Stylistka paznokci o ciemnych włosach w niskim koku i w czarnych rękawiczkach pracuje nad paznokciami blondynki przy białym kamiennym stole pod kryształowym żyrandolem",
  },
  takeaways: [
    "Przez całe uzupełnianie liczą się trzy rzeczy: **nigdy nie uzupełniaj na odspojeniu**, nigdy nie piłuj naturalnej płytki ani skóry i odbuduj apex we właściwym miejscu.",
    "Sprawdź każdy paznokieć w dobrym świetle, przechylając go w jedną i drugą stronę. Małe odspojenie to często tylko **delikatna linia na brzegu**.",
    "Przed budowaniem ścień stary produkt, zwłaszcza stary apex, który przesunął się do przodu.",
    "Warstwa łącząca (baza, bonder lub primer) idzie **tylko na odrost**, z cienką szczeliną od skóry.",
    "Następne uzupełnianie umów, zanim klientka wyjdzie: za około 3–4 tygodnie przy żelu, za około 2–3 tygodnie przy akrylu.",
  ],
  intro: [
    "Uzupełnianie żelu krok po kroku zaczyna się od pilnika, nie od żelu czy akrylu. Zestaw, z którym przychodzi klientka, rośnie od kilku tygodni: przy skórkach jest nowa płytka, apex przesunął się do przodu, a gdzieś może być odspojony brzeg, który bardzo trudno dostrzec. Tymi trzema sprawami zajmujesz się najpierw, i dopiero potem nakładasz nowy produkt.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Uzupełnianie żelu budującego i akrylu: praktyka krok po kroku” z kursu Paznokcie. Metoda jest taka sama dla żelu budującego i akrylu, a miejsca, w których się różnią, zostały wskazane. Na końcu będziesz umieć wykonać pełne uzupełnianie, od pierwszej kontroli po umówienie następnej wizyty.",
  ],
  sections: [
    {
      id: "trzy-zasady-i-zestawy-ktorych-nie-wolno-uzupelniac",
      title: "Trzy zasady i zestawy, których nie wolno uzupełniać",
      blocks: [
        {
          ol: [
            "**Nigdy nie uzupełniaj na odspojeniu.** Wszystko, co się odspoiło, najpierw spiłowujesz.",
            "**Nigdy nie piłuj naturalnej płytki ani skóry.** Odrost przy skórkach jest nadal cienki i miękki.",
            "**Odbuduj apex we właściwym miejscu.** Najwyższy punkt wraca nad strefę stresu, tak jak w dniu pierwszego wykonania zestawu.",
          ],
        },
        { p: "Nie każdy zestaw, który przychodzi na wizytę, da się uzupełnić. Duże odspojone fragmenty, pęcherze powietrza, przebarwienia albo paznokieć, który boli lub jest czerwony i opuchnięty, oznaczają brak uzupełniania: zdejmij wszystko albo zaproponuj klientce wizytę u lekarza." },
        { img: { src: img("mong-ho-mang-lon-co-tui-khi-khong-dam"), alt: "Zbliżenie na odrośnięty paznokieć z żelem, pod którym jest duży srebrzystobiały pęcherz powietrza zajmujący prawie połowę paznokcia", caption: "Duży odspojony fragment z pęcherzem powietrza pod spodem: ten zestaw trzeba zdjąć w całości i zrobić od nowa, a nie uzupełniać." } },
        { p: "Powody każdej zasady i to, jak rozpoznać, które zestawy można uzupełnić, a które trzeba zdjąć, są w artykule teoretycznym [uzupełnianie paznokci co to jest](lesson:fill-mong-hieu-dung). Gdy trzeba zdjąć wszystko, postępuj według artykułu [jak prawidłowo zdjąć żel](lesson:thao-gel)." },
      ],
    },
    {
      id: "czym-uzupelnianie-zelu-budujacego-rozni-sie-od-uzupelniania",
      title: "Czym uzupełnianie żelu budującego różni się od uzupełniania akrylu",
      blocks: [
        { p: "Pierwsze sześć kroków jest dokładnie takie samo. Oba systemy rozchodzą się dopiero przy warstwie łączącej i budowaniu." },
        {
          table: {
            head: ["Etap", "Żel budujący", "Akryl"],
            rows: [
              ["Warstwa łącząca na odroście", "Baza lub bonder marki; utwardzana albo nie, zgodnie z instrukcją", "Primer, nałożony bardzo cienko, tylko na naturalną płytkę"],
              ["Budowanie", "Bardzo cienka warstwa na całym paznokciu, potem kropla pośrodku, poprowadzona do skórek, boków i końca", "Mała, nieco bardziej mokra kulka przy skórkach; potem kulka na strefie stresu"],
              ["Formowanie apexu", "Obróć palec na kilka sekund, żeby żel się zebrał", "Dociśnij i rozprowadź drugą kulkę, żeby wtopiła się w stary produkt"],
              ["Utwardzanie", "Utwardzaj przez pełny czas zalecany przez producenta", "Poczekaj czas podany przez producenta; stuknij rączką pędzelka i posłuchaj suchego kliknięcia"],
              ["Następne uzupełnianie", "Za około 3–4 tygodnie", "Za około 2–3 tygodnie"],
            ],
          },
        },
        { p: "Technikę kulek dla każdego systemu opisuje osobny artykuł praktyczny: [biab paznokcie: jak zrobić](lesson:builder-gel) i [akryl na formie krok po kroku](lesson:dap-bot-acrylic). Przy uzupełnianiu wykonujesz dokładnie te same ruchy na mniejszej powierzchni." },
      ],
    },
    {
      id: "jak-znalezc-ukryte-odspojenia-i-slowo-o-frezarkach",
      title: "Jak znaleźć ukryte odspojenia i słowo o frezarkach",
      blocks: [
        { p: "Małe odspojenie łatwo przeoczyć, bo często jest tylko delikatną linią na brzegu produktu. Obejrzyj skórki i oba wały boczne w dobrym świetle, przechylając palec w jedną i drugą stronę, żeby światło przesuwało się po paznokciu." },
        { note: "Po spiłowaniu odspojenia przechyl paznokieć pod światłem jeszcze raz. Delikatna biała linia na brzegu oznacza, że nadal jest odspojony: piłuj dalej, nie przykrywaj go.", kind: "tip", title: "Sprawdź jeszcze raz pod światłem" },
        { p: "Jeśli piłujesz dalej, a nadal jest odspojony, albo cały fragment się poluzował, przerwij. Ten zestaw trzeba zdjąć w całości i zrobić od nowa. Nie dłub w nim i nie odrywaj odspojonej części, bo zabiera ona ze sobą warstwy naturalnej płytki." },
        { note: "Frezarki używaj dopiero po rzetelnym przeszkoleniu: umiarkowane obroty, frez zawsze na produkcie, nigdy blisko skórek ani skóry. Dopóki nie jesteś przeszkolona, używaj pilnika ręcznego.", kind: "warn", title: "Frezarki" },
      ],
    },
    {
      id: "najczestsze-bledy-przy-uzupelnianiu-i-jak-ich-unikac",
      title: "Najczęstsze błędy przy uzupełnianiu i jak ich unikać",
      blocks: [
        {
          table: {
            head: ["Błąd", "Skutek", "Co zrobić zamiast tego"],
            rows: [
              ["Budowanie na odspojeniu", "Wilgoć i brud zostają zamknięte, a nowa warstwa bardzo szybko się odspaja", "Spiłuj odspojenie, aż brzeg będzie związany i zlicowany z paznokciem"],
              ["Nieścienianie starego produktu", "Brak miejsca na odbudowę apexu; zestaw z każdym uzupełnianiem staje się grubszy i cięższy", "Zmniejsz objętość, zwłaszcza starego apexu, który przesunął się do przodu"],
              ["Pozostawienie stopnia między starym produktem a odrostem", "Przez nową warstwę prześwituje próg", "Lekko spiłuj stopień, aż będzie cienki i płaski, bez progu wyczuwalnego palcem"],
              ["Bonder na skórze albo na całym paznokciu", "Produkt dotyka skóry, łatwiej się odspaja i może powodować uczulenie", "Tylko na odrost; na stary produkt wyłącznie wtedy, gdy tak mówi producent"],
              ["Duża, gruba kulka akrylu przy skórkach", "Gruby brzeg, który łatwo odskakuje", "Mała kulka, rozprowadzona bardzo cienko ku skórze, bez dotykania jej"],
            ],
          },
        },
      ],
    },
    {
      id: "po-uzupelnianiu-rady-sprzatanie-i-umowienie-wizyty",
      title: "Po uzupełnianiu: rady, sprzątanie i umówienie wizyty",
      blocks: [
        { p: "Zanim klientka wyjdzie, umów następne uzupełnianie: za około 3–4 tygodnie przy żelu, za około 2–3 tygodnie przy akrylu. Powiedz jej, że jeśli coś się odspoi, nie powinna tego dłubać ani odrywać, tylko wcześniej wrócić do salonu." },
        {
          ul: [
            "Zużyte pilniki, polerki i waciki idą do kosza z pokrywą.",
            "Narzędzia metalowe są myte i sterylizowane.",
            "Butelki z żelem i naczynie na akryl szczelnie zamykasz.",
          ],
        },
        { p: "W VaraaAi [tworzysz osobne usługi](lesson:dich-vu), „Uzupełnianie żelu” i „Uzupełnianie akrylu”, z prawdziwym czasem trwania w twoim salonie, żeby kalendarz nie nakładał się, gdy klientki same rezerwują uzupełnianie. Następne uzupełnianie rezerwujesz przy recepcji w [kalendarzu wizyt](lesson:lich-hen). Paznokcie, które mają skłonność do odspajania lub łamania, zapisz w [karcie klienta](lesson:khach-hang), żeby następnym razem wiedzieć, co dostosować." },
      ],
    },
  ],
  howTo: {
    title: "Uzupełnianie żelu i akrylu krok po kroku",
    id: "uzupelnianie-zelu-i-akrylu-krok-po-kroku",
    after: "trzy-zasady-i-zestawy-ktorych-nie-wolno-uzupelniac",
    lead: "Dziesięć kroków idzie w kolejności filmu z lekcji. Pierwsze sześć wymaga tylko pilników, polerek i wacików, a to one decydują o tym, czy zestaw się utrzyma.",
    supplies: [
      "Wysterylizowany zatrzymywacz do skórek",
      "Pilniki, drobna polerka, pędzelek do pyłu",
      "Bezpyłowe waciki i cleaner do paznokci",
      "Właściwa warstwa łącząca: baza lub bonder marki żelu albo primer marki akrylu",
      "Żel budujący i lampa albo płyn, puder i pędzelek do akrylu",
      "Odciąg przy stole, maseczka, rękawiczki",
      "Żel kolorowy, jeśli klientka chce, top, oliwka do skórek",
    ],
    steps: [
      {
        name: "Wywiad i kontrola",
        text: "Umyj i zdezynfekuj swoje dłonie i dłonie klientki. Zapytaj, czy w ostatnich tygodniach któryś paznokieć się złamał, odspoił albo bolał, a potem uważnie obejrzyj każdy paznokieć w dobrym świetle, przechylając palec w jedną i drugą stronę. Duże odspojone fragmenty, pęcherze powietrza, przebarwienia, ból albo czerwona, opuchnięta skóra oznaczają brak uzupełniania. Zanotuj paznokcie, które mają skłonność do odspajania lub łamania, żeby następnym razem je dostosować.",
        image: { src: img("kiem-tra-mong-da-moc-duoi-anh-den"), alt: "Stylistka paznokci w czarnych rękawiczkach unosi dłoń klientki pod mosiężną lampką biurkową i przechyla odrośnięte paznokcie z żelem, żeby je obejrzeć", caption: "Przechyl każdy paznokieć pod lampą: małe odspojenie pokazuje się tylko jako delikatna linia na brzegu." },
      },
      {
        name: "Przygotuj odrost",
        text: "Odrost traktuj jak świeży paznokieć i przygotuj go jak do [hybrydy](lesson:son-gel): pracuj na sucho, bez moczenia, delikatnie odsuń skórki i usuń cienką warstwę naskórka przyklejoną do nowej płytki. Bardzo lekko przejedź polerką wyłącznie po odroście, tylko żeby zdjąć połysk. Nie ścieniaj płytki.",
        image: { src: img("day-da-tren-phan-mong-moi-moc"), alt: "Stalowy zatrzymywacz do skórek przyłożony pod kątem do paska nowej naturalnej płytki przy skórkach, przed nim stara warstwa żelu" },
      },
      {
        name: "Spiłuj odspojenia",
        text: "Znajdź brzeg produktu przy skórkach i wzdłuż obu wałów bocznych. Wszędzie tam, gdzie się odspoił, piłuj delikatnie, aż odspojenie zniknie, a pozostały brzeg będzie mocno związany i zlicowany z paznokciem. Potem jeszcze raz uważnie obejrzyj pod lampą. Nie dłub i nie odrywaj odspojonej części.",
      },
      {
        name: "Ścień stary produkt",
        text: "Połóż pilnik płasko na paznokciu i zmniejsz objętość, zwłaszcza starego apexu, który przesunął się do przodu. Jeśli paznokcie za bardzo urosły, skróć je i spiłuj, zachowując kształt wybrany przez klientkę. Celem jest stara warstwa równomiernie cienka i schludna, zostawiająca miejsce, w którym nowa warstwa odbuduje apex. Nie piłuj starej warstwy na wylot aż do naturalnej płytki.",
      },
      {
        name: "Wtop linię",
        text: "Tam, gdzie stary produkt styka się z odrostem, zwykle jest niewielki stopień. Piłuj go delikatnie, aż się zwęzi, będzie płaski i zlicowany z nowym paznokciem, tak żeby nie wyczuwać progu. Piłuj płasko, lekką ręką i trzymaj pilnik z dala od skóry przy skórkach.",
        image: { src: img("duong-noi-lop-cu-va-mong-moi-da-dua-lien"), alt: "Zbliżenie na paznokieć, którego stary żel został spiłowany na cienko i zmatowiony, brzeg płynnie wtapia się w pasek nowej naturalnej płytki, bez stopnia", caption: "Po kroku 5: stary produkt jest cienki i równomiernie matowy, bez stopnia w miejscu styku z odrostem." },
      },
      {
        name: "Odtłuść",
        text: "Przy nadal włączonym odciągu zmieć cały pył pędzelkiem zamiast go zdmuchiwać, a potem przetrzyj cały paznokieć bezpyłowym wacikiem z cleanerem. Od teraz nie dotykaj palcami płytki.",
        image: { src: img("lau-sach-mong-bang-bong-khong-xo"), alt: "Stylistka paznokci w czarnych rękawiczkach owija mały złożony bezpyłowy wacik wokół opuszka palca wskazującego klientki, żeby odtłuścić paznokieć" },
      },
      {
        name: "Nałóż warstwę łączącą na odrost",
        text: "Warstwa łącząca idzie tylko na nową naturalną płytkę, z cienką szczeliną od skóry. Nie rozprowadzaj jej po starym produkcie, chyba że tak mówi producent. Przy żelu jest to baza lub bonder marki, utwardzane albo nie, zgodnie z instrukcją. Przy akrylu jest to primer, nałożony bardzo cienko, tylko na naturalną płytkę.",
        image: { src: img("lop-bam-chi-tren-phan-mong-moi-moc"), alt: "Czubek małego pędzelka kładzie błyszczący, mokry pasek bondera na nowej naturalnej płytce przy skórkach, podczas gdy stary żel pozostaje matowy", caption: "Tylko pasek odrostu staje się błyszczący. Między bonderem a skórą zostaje cienka szczelina." },
      },
      {
        name: "Buduj i odbuduj apex",
        text: "Żel budujący: bardzo cienka warstwa na całym paznokciu, żeby nowy żel połączył się ze starym, potem kropla pośrodku, delikatnie poprowadzona do skórek i zatrzymana o włos od skóry, a następnie do boków i końca. Obróć palec na kilka sekund, żeby żel zebrał się w apex, obróć go z powrotem, sprawdź i utwardzaj przez pełny czas; jeśli klientka czuje ciepło, wyjmuje dłoń na kilka sekund, a utwardzanie trwa dalej. Akryl: mała, nieco bardziej mokra pierwsza kulka na odroście przy skórkach, rozprowadzona bardzo cienko ku skórze, bez dotykania jej. Druga kulka idzie na strefę stresu i jest wtopiona w stary produkt, żeby odbudować apex; potem poczekaj, aż zwiąże.",
        image: { src: img("hat-builder-gel-o-giua-mong-khi-dam"), alt: "Płaski pędzelek właśnie położył okrągłą kroplę żelu budującego pośrodku zmatowionego paznokcia, odrost przy skórkach błyszczy od bazy" },
      },
      {
        name: "Końcowe piłowanie",
        text: "Wygładź powierzchnię, zachowując apex, który właśnie powstał. Uporządkuj wały boczne i wyrównaj koniec. Przy skórkach, gdzie nowa warstwa się zwęża, wtop ją w naturalną płytkę, nie piłując naturalnej płytki ani nie dotykając skóry. Zmieć pył, odtłuść i sprawdź z góry, z boku i od czoła: cienko przy skórkach, umiarkowanie wysoko nad strefą stresu, cienko na końcu.",
      },
      {
        name: "Kolor, top i oliwka",
        text: "Nałóż kolor i top jak do hybrydy: cienkie warstwy, zamknięty wolny brzeg, utwardzane przez pełny czas. Nałóż kroplę oliwki na skórę wokół każdego paznokcia, delikatnie wmasuj i umów następne uzupełnianie.",
      },
    ],
  },
  faq: [
    {
      q: "Jakie są kroki uzupełniania paznokci?",
      a: "Dziesięć kroków: wywiad i kontrola, przygotowanie odrostu, spiłowanie odspojeń, ścienienie starego produktu, wtopienie linii, odtłuszczenie, nałożenie warstwy łączącej na odrost, budowanie i odbudowa apexu, końcowe piłowanie, potem kolor, top i oliwka. Następne uzupełnianie umawia się, zanim klientka wyjdzie.",
    },
    {
      q: "Gdzie idzie baza lub primer przy uzupełnianiu?",
      a: "Tylko na nową naturalną płytkę, która odrosła, z cienką szczeliną od skóry. Nie rozprowadza się jej po starym produkcie, chyba że tak mówi producent. Warstwa łącząca nigdy nie może dotykać skóry.",
    },
    {
      q: "Czy przed uzupełnianiem trzeba spiłować stary żel lub akryl?",
      a: "Tak. Stary produkt się ścienia, zwłaszcza stary apex, który przesunął się do przodu, żeby nowa warstwa miała miejsce na odbudowę apexu nad strefą stresu. Ale nigdy nie piłuje się starej warstwy na wylot aż do naturalnej płytki.",
    },
    {
      q: "Czym uzupełnianie akrylu różni się od uzupełniania żelu?",
      a: "Warstwą łączącą i budowaniem. Akryl używa primera nałożonego bardzo cienko na naturalną płytkę, potem małej kulki przy skórkach i kulki na strefie stresu, i wiąże na powietrzu. Żel używa bazy lub bonderu marki, kropli pośrodku, odwróconego palca do uformowania apexu i utwardzania w lampie.",
    },
    {
      q: "Co zrobić, gdy odspojenie nadal jest po spiłowaniu?",
      a: "Przerwij. Dużego odspojonego fragmentu nie da się uzupełnić, a zestaw trzeba zdjąć w całości i zrobić od nowa. Nie dokładaj produktu, żeby go zakleić, i nie odrywaj odspojonej części, bo to niszczy naturalną płytkę.",
    },
    {
      q: "Czy do uzupełniania można użyć frezarki?",
      a: "Tylko jeśli stylistka została porządnie przeszkolona. Używaj umiarkowanych obrotów, trzymaj frez cały czas na produkcie i nigdy nie zbliżaj go do skórek ani skóry. Dopóki nie jesteś przeszkolona, używaj pilnika ręcznego.",
    },
  ],
  related: ["fill-mong-hieu-dung", "builder-gel", "dap-bot-acrylic", "thao-gel"],
};

export default article;
