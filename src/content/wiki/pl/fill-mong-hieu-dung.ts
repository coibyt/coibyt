import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fill-mong-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "uzupelnianie-paznokci-co-to-jest",
  lesson: "fill-mong-hieu-dung",
  category: "nail",
  title: "Uzupełnianie paznokci co to jest? Uzupełnianie żelu i akrylu: jak często i kiedy trzeba zdjąć wszystko",
  metaTitle: "Uzupełnianie paznokci co to jest? Jak często i kiedy zdjąć",
  metaDescription:
    "Uzupełnianie paznokci co to jest: czemu zaległe paznokcie się łamią, co ile uzupełniać żel i akryl, kiedy zdjąć wszystko i czemu nie na odspojeniu.",
  keyword: "uzupełnianie paznokci co to",
  keywords: ["na czym polega uzupełnianie paznokci żelowych", "co ile uzupełniać żel", "co ile uzupełniać akryl", "uzupełnianie czy zdjęcie całości", "czy można uzupełniać odspojone paznokcie", "dlaczego paznokcie łamią się przed uzupełnianiem", "czy można nałożyć żel na akryl"],
  excerpt: "Uzupełnianie przywraca równowagę zestawowi z żelu lub akrylu po kilku tygodniach wzrostu. Dlaczego trzeba je robić w terminie, kiedy jest możliwe i kiedy trzeba zdjąć wszystko.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-tu-van-lich-dam-mong-cho-khach"),
    alt: "Stylistka paznokci w czarnych rękawiczkach trzyma dłoń klientki i coś tłumaczy przy kamiennym stole w eleganckim salonie, klientka o brązowych włosach słucha z uśmiechem",
  },
  takeaways: [
    "Gdy paznokieć rośnie, zabiera produkt ze sobą: przy skórkach pojawia się pas gołej płytki, a **apex wędruje ku końcowi**.",
    "Zwykłe odstępy między uzupełnianiami: **żel budujący co około 3–4 tygodnie, akryl co około 2–3 tygodnie**. Szybki wzrost albo ciężka praca rękami oznaczają wcześniejszą wizytę.",
    "Uzupełniaj, dopóki stary produkt jest dobrze związany. Duże odspojone fragmenty albo pęcherze powietrza oznaczają zdjęcie wszystkiego. Przebarwienie, ból albo czerwona, opuchnięta skóra oznaczają brak zabiegu i lekarza.",
    "**Nigdy nie kładź produktu na odspojeniu.** Spiłuj odspojenie, aż pozostały brzeg będzie związany i zlicowany z paznokciem.",
    "Uzupełnianie przywraca zestawowi równowagę: ścień stary produkt, pokryj odrost i odbuduj apex nad strefą stresu.",
  ],
  intro: [
    "Uzupełnianie paznokci, co to jest i dlaczego każdy salon prosi klientki o powrót po kilku tygodniach? U klientki z żelem budującym lub akrylem pod spodem szybko rośnie naturalna płytka, a zestaw potrzebuje uzupełnienia, czasem zwanego fill albo rebalance. Zrobione dobrze, zestaw trzyma bardzo długo, pozostaje wyważony i mocny. Zrobione źle albo zbyt późno, paznokcie się łamią i odspajają, a klientka wini produkt.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Uzupełnianie: zrozum je, żeby paznokcie były wyważone i mocne” z kursu Paznokcie. Na końcu będziesz umieć wyjaśnić klientce, dlaczego uzupełnianie musi być w terminie, wiedzieć, kiedy uzupełniać, a kiedy zdjąć wszystko, i rozumieć, dlaczego produkt nigdy nie może iść na odspojenie.",
  ],
  sections: [
    {
      id: "co-dzieje-sie-z-zestawem-paznokci-gdy-rosna",
      title: "Co dzieje się z zestawem paznokci, gdy rosną",
      blocks: [
        { p: "Naturalna płytka rośnie trochę każdego dnia i niesie ze sobą żel lub akryl. Przy skórkach pojawia się pasek nowej naturalnej płytki, którego nic nie pokrywa. Pasek z tygodnia na tydzień się poszerza, a tam, gdzie kończy się stara warstwa, jest niewielki stopień." },
        { img: { src: img("mong-moc-ra-lo-khoang-mong-that-o-chan-mong"), alt: "Zbliżenie z góry na odrośnięty paznokieć akrylowy, pas jasnej naturalnej płytki przy skórkach, a dalej stopień, od którego zaczyna się stary produkt", caption: "Po kilku tygodniach: pas nowej płytki przy skórkach i stopień w miejscu, gdzie kończy się stary produkt." } },
        { p: "Każdy widzi tę lukę. Ważniejsze jest to, co trudniej dostrzec: apex. W dniu zabiegu apex leży dokładnie nad strefą stresu, odrobinę bliżej tyłu. Gdy paznokieć rośnie, apex powoli też przesuwa się ku końcowi. Najgrubsza część leży teraz z przodu, a paznokieć staje się długi i przeciążony na końcu." },
        { img: { src: img("diem-apex-dung-cho-ngay-moi-lam"), alt: "Paznokieć pokryty przezroczystym różowym żelem widziany z boku, najwyższy punkt żelu mniej więcej pośrodku paznokcia", caption: "W dniu zabiegu: najwyższy punkt leży nad strefą stresu." } },
        { img: { src: img("apex-troi-ra-dau-mong-sau-vai-tuan"), alt: "Odrośnięty paznokieć z żelem widziany z boku, najgrubsza część żelu przesunięta ku końcowi, a przy skórkach widać gołą naturalną płytkę", caption: "Kilka tygodni później: najgrubsza część przesunęła się do przodu, a paznokieć jest długi i przeciążony na końcu." } },
        { p: "Wyobraź sobie dźwignię. Im dłuższy i cięższy koniec, tym większa siła trafia w strefę stresu za każdym razem, gdy klientka pisze, otwiera pokrywkę albo uderza dłonią o coś. A ta strefa nie jest już podpierana przez apex. Skutek to paznokieć, który łamie się prosto w poprzek właśnie tam, albo produkt, który odskakuje przy skórkach i stopniowo się odspaja." },
      ],
    },
    {
      id: "jak-czesto-robic-uzupelnianie",
      title: "Jak często robić uzupełnianie",
      blocks: [
        { p: "Nie czekaj, aż paznokieć się złamie albo odspoi, żeby umówić uzupełnianie. Poniższe dwie liczby to zwykły zakres." },
        {
          table: {
            head: ["Rodzaj zestawu", "Zwykły odstęp między uzupełnianiami"],
            rows: [
              ["Żel budujący", "Mniej więcej co 3–4 tygodnie"],
              ["Akryl", "Mniej więcej co 2–3 tygodnie"],
            ],
          },
        },
        { p: "Właściwy odstęp dla każdej klientki zależy też od tego, jak szybko rosną jej paznokcie, co robi rękami i od marki produktu. Szybko rosnące paznokcie albo ciężka praca rękami oznaczają wcześniejszy termin." },
      ],
    },
    {
      id: "uzupelnianie-czy-zdjecie-calosci",
      title: "Uzupełnianie czy zdjęcie całości",
      blocks: [
        { p: "Gdy klientka przychodzi, to zawsze pierwsze pytanie. Odpowiedź leży w stanie starego produktu." },
        {
          table: {
            head: ["Co widzisz", "Co zrobić"],
            rows: [
              ["Stary produkt nadal mocno się trzyma, jest tylko lekkie odspojenie na brzegu, które usunie pilnik", "Uzupełnianie"],
              ["Stary produkt odspoił się dużymi fragmentami, pod spodem są pęcherze powietrza", "Zdejmij wszystko i zacznij od nowa"],
              ["Zielona plamka albo przebarwienie pod odspojeniem, ból, czerwona opuchnięta skóra, paznokieć odstający od łożyska", "Bez uzupełniania, bez nowego produktu; zaproponuj klientce wizytę u lekarza"],
            ],
          },
        },
        { img: { src: img("ho-nho-o-mep-chan-mong-con-dam-duoc"), alt: "Zbliżenie na różowy paznokieć akrylowy, którego brzeg jest lekko uniesiony przy skórkach, a reszta nadal mocno trzyma się paznokcia", caption: "Lekkie odspojenie na brzegu: spiłuj odspojoną część i paznokieć można uzupełnić." } },
        { img: { src: img("vet-xanh-duoi-cho-ho-khong-dam"), alt: "Zbliżenie na paznokieć akrylowy odspojony przy skórkach, z małą oliwkowozieloną plamką na naturalnej płytce pod szczeliną", caption: "Zielona plamka pod odspojeniem może być oznaką zakażenia: bez uzupełniania, bez koloru na wierzchu i z propozycją wizyty u lekarza." } },
        { p: "Objawy, przy których trzeba odmówić, opisuje lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam). Jak zdjąć stary produkt bez uszkodzenia naturalnej płytki, opisuje artykuł [jak prawidłowo zdjąć żel](lesson:thao-gel)." },
      ],
    },
    {
      id: "dlaczego-nigdy-nie-uzupelniac-na-odspojeniu",
      title: "Dlaczego nigdy nie uzupełniać na odspojeniu",
      blocks: [
        { p: "To znana scena: trochę odspojenia, pracowity dzień, więc żel albo akryl idzie na wierzch, żeby to zakleić. Wygląda ładnie. Ale pod odspojoną częścią woda, tłuszcz i brud już się dostały. Budowanie na tym zamyka je w środku, w cieple i wilgoci. To miejsce, w którym rozwijają się bakterie i grzyby, a cierpi naturalna płytka pod spodem. Nowa warstwa też bardzo szybko się odspoi." },
        { note: "Wszędzie tam, gdzie się odspoiło, spiłuj wszystko, aż pozostały brzeg będzie mocno związany, cienki i zlicowany z paznokciem. Nie odrywaj odspojonej części, bo wyrywa razem z nią warstwy naturalnej płytki.", kind: "warn", title: "Zasada dotycząca odspojeń" },
      ],
    },
    {
      id: "zel-na-zelu-akryl-na-akrylu",
      title: "Żel na żelu, akryl na akrylu",
      blocks: [
        { p: "Do uzupełniania używa się tego samego rodzaju produktu co stara warstwa. Jeśli chcesz użyć dwóch różnych rodzajów albo dwóch różnych marek, sprawdź, czy producent podaje, że można ich używać razem. Wiele marek tworzy cały system, w którym warstwa łącząca, żel i top do siebie należą. Mieszane przypadkowo, czasem się nie łączą, a czasem nie utwardzają się równo." },
        { p: "Żeby odświeżyć, co odróżnia każdy system, zobacz [żel budujący co to jest](lesson:builder-gel-hieu-dung) i [akryl do paznokci co to jest](lesson:dap-bot-hieu-dung)." },
      ],
    },
    {
      id: "uzupelnianie-to-przywrocenie-rownowagi",
      title: "Uzupełnianie to przywrócenie równowagi",
      blocks: [
        { p: "Wypełnienie luki przy skórkach to łatwa część. Najważniejszym zadaniem uzupełniania jest przywrócenie budowy tam, gdzie jej miejsce:" },
        {
          ol: [
            "Spiłuj stary produkt cieniej, zwłaszcza grubą część, która przesunęła się do przodu.",
            "Jeśli paznokcie za bardzo urosły, skróć je, zachowując kształt wybrany przez klientkę.",
            "Pokryj nowy odrost.",
            "Odbuduj apex nad strefą stresu, odrobinę bliżej tyłu.",
          ],
        },
        { img: { src: img("lop-cu-da-dua-mong-truoc-khi-dam"), alt: "Zbliżenie z góry na paznokieć z żelem spiłowany cieniej do równej, matowej powierzchni, czarne rękawiczki stylistki oprószone pyłem", caption: "Stary produkt jest spiłowany cienko i równomiernie zmatowiony, zanim pójdzie nowa warstwa." } },
        { p: "Po uzupełnianiu paznokieć widziany z boku powinien wyglądać tak samo jak pierwszego dnia. Częsty błąd to robienie uzupełnienia za uzupełnieniem bez ścieniania starej warstwy, z dokładaniem kolejnej za każdym razem. Zestaw staje się grubszy, sztywniejszy i wygląda na cięższy, a zupełnie traci naturalny kształt. Gdy stary produkt odspoił się w wielu miejscach albo jest przebarwiony, zdejmij go całkiem i zacznij od zera. To jest dobre dla paznokci klientki." },
        { note: "Przed rozpoczęciem obejrzyj zestaw z boku i znajdź najwyższy punkt. Tam, dokąd się przesunął, piłujesz cieniej, a nowy apex musi się stamtąd cofnąć do tyłu.", kind: "tip", title: "Przeczytaj zestaw, zanim zaczniesz piłować" },
      ],
    },
    {
      id: "bezpieczne-pilowanie-przy-skorkach-pyl-i-uczulenie",
      title: "Bezpieczne piłowanie przy skórkach, pył i uczulenie",
      blocks: [
        { p: "Okolica skórek wymaga szczególnej ostrożności. To nowa naturalna płytka, nadal cienka i miękka. Przejedź po niej polerką bardzo lekko, tylko żeby zdjąć połysk." },
        {
          ul: [
            "**Nigdy nie piłuj naturalnej płytki.** Przy każdym uzupełnianiu paznokieć jest trochę cieńszy, klientka czuje ciepło i ból, a paznokieć stopniowo słabnie.",
            "**Nigdy nie piłuj skóry.** Powstaje otwarta rana, wrota dla bakterii.",
            "Zarówno pilnikiem ręcznym, jak i frezarką zawsze trzymaj końcówkę pilnika z dala od skóry.",
          ],
        },
        { img: { src: img("tho-nail-deo-khau-trang-dua-mong-co-may-hut"), alt: "Stylistka paznokci w okularach ochronnych, maseczce i czarnych rękawiczkach używa frezarki na paznokciach klientki obok otworu odciągu pyłu w stole", caption: "Uzupełnianie to dużo piłowania: odciąg przy stole, maseczka i rękawiczki. Frezarka jest tylko dla przeszkolonych." } },
        { p: "Uzupełnianie to dużo piłowania, a więc dużo pyłu. Włącz odciąg przy stole i załóż maseczkę oraz rękawiczki. Pył zmiataj pędzelkiem, a nie zdmuchuj. Pył z niedoutwardzonego żelu i żel na skórze mogą powodować uczulenie, zarówno u klientki, jak i u ciebie. Więcej w lekcji [Alergie i chemikalia](lesson:di-ung-hoa-chat). Przepisy o produktach i odciąganiu pyłu różnią się w zależności od kraju." },
      ],
    },
    {
      id: "co-powiedziec-klientce-i-umowienie-nastepnego-uzupelniania",
      title: "Co powiedzieć klientce i umówienie następnego uzupełniania",
      blocks: [
        { p: "Zestaw, który dostaje uzupełnienia w terminie i za każdym razem jest wyważany na nowo, trzyma się bardzo długo, a naturalne paznokcie pozostają zdrowe. Zestaw zostawiony po terminie staje się przeciążony na końcu i prędzej czy później się łamie lub odspaja. Wtedy często trzeba go zdjąć w całości, co kosztuje klientkę więcej czasu i pieniędzy. Dlatego umów następne uzupełnianie, zanim klientka wyjdzie, i wyjaśnij, po co." },
        { p: "W VaraaAi następne uzupełnianie rezerwujesz przy recepcji w [kalendarzu wizyt](lesson:lich-hen) i wybierasz wysłanie klientce potwierdzenia i przypomnienia e-mailem. Które paznokcie klientki mają skłonność do odspajania lub łamania, zapisz w jej [karcie klienta](lesson:khach-hang), żeby następnym razem wiedzieć, co dostosować. Praktyczną część uzupełniania opisuje artykuł [uzupełnianie żelu krok po kroku](lesson:fill-mong)." },
      ],
    },
  ],
  faq: [
    {
      q: "Co to jest uzupełnianie paznokci?",
      a: "Uzupełnianie to wizyta, na której po kilku tygodniach wzrostu poprawia się zestaw z żelu budującego lub akrylu. Stylistka spiłowuje odspojenia, ściena stary produkt, pokrywa nowy odrost przy skórkach i odbudowuje apex nad strefą stresu, zamiast zdejmować wszystko i zaczynać od nowa.",
    },
    {
      q: "Co ile uzupełniać paznokcie?",
      a: "Zwykły zakres to co około 3–4 tygodnie przy żelu budującym i co około 2–3 tygodnie przy akrylu. Zależy od tego, jak szybko rosną paznokcie, pracy klientki i marki. Szybko rosnące paznokcie albo ciężka praca rękami oznaczają wcześniejszy termin.",
    },
    {
      q: "Dlaczego paznokcie łamią się, gdy uzupełnianie jest spóźnione?",
      a: "Bo wzrost przesuwa apex ku końcowi. Długi, ciężki koniec działa jak dźwignia, a strefa stresu nie jest już podpierana przez apex. Paznokieć łamie się prosto w poprzek właśnie tam albo produkt odskakuje przy skórkach.",
    },
    {
      q: "Czy można uzupełnić odspojone paznokcie?",
      a: "Tak, jeśli stary produkt nadal mocno się trzyma i odspoił się tylko lekko na brzegu. Stylistka spiłowuje odspojenie, aż brzeg będzie związany, i dopiero robi uzupełnianie. Jeśli odspoiły się duże obszary albo są pęcherze powietrza, trzeba zdjąć wszystko. Produkt nigdy nie idzie na odspojenie.",
    },
    {
      q: "Co oznacza zielona plamka pod odspojonym żelem lub akrylem?",
      a: "Przebarwienie pod odspojeniem może być oznaką zakażenia. Nie uzupełniaj, nie nakładaj nowego produktu i nie przykrywaj tego kolorem. Stylistka przerywa i proponuje klientce wizytę u lekarza.",
    },
    {
      q: "Czy można uzupełniać akryl żelem?",
      a: "Zasada brzmi: ten sam rodzaj produktu, żel na żelu, akryl na akrylu. Żeby użyć innego rodzaju albo innej marki, sprawdź, czy producent podaje, że można ich używać razem, bo przypadkowe mieszanie może się nie połączyć albo nie utwardzić równo.",
    },
  ],
  related: ["fill-mong", "builder-gel-hieu-dung", "dap-bot-hieu-dung", "thao-gel-hieu-dung"],
};

export default article;
