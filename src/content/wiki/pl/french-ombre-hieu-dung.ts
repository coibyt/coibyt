import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/french-ombre-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "co-to-jest-french-manicure",
  lesson: "french-ombre-hieu-dung",
  category: "nail",
  title: "Co to jest french manicure? Linia uśmiechu, cztery rodzaje frencha i ombre baby boomer",
  metaTitle: "Co to jest french manicure? Linia uśmiechu, rodzaje, ombre",
  metaDescription:
    "Co to jest french manicure, po czym poznać dobrą linię uśmiechu, french klasyczny, głęboki, mikro i kolorowy, ombre baby boomer oraz czemu biel ma być cienka.",
  keyword: "co to jest french manicure",
  keywords: ["french manicure rodzaje", "linia uśmiechu french", "baby boomer ombre paznokcie", "czym się różni ombre od baby boomer paznokcie", "mikro french na krótkich paznokciach", "french na krótkich paznokciach", "dlaczego french się marszczy"],
  excerpt: "Piękny french to równa linia uśmiechu na wszystkich dziesięciu paznokciach. Po czym poznać dobrą linię uśmiechu, jak głęboka ma być biel, jakie są rodzaje frencha i czym jest ombre baby boomer.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bo-mong-french-co-dien-tren-hai-ban-tay"),
    alt: "Dwie dłonie klientki oparte jedna na drugiej na kremowej poduszce, dziesięć klasycznych paznokci french z przezroczystą różową bazą i równymi białymi końcówkami",
  },
  takeaways: [
    "We french piękno polega na **wszystkich dziesięciu paznokciach obok siebie**: głęboka końcówka obok płytkiej to pierwsza rzecz, którą widzi klientka.",
    "Dobra linia uśmiechu ma cztery cechy: równą głębokość, dwie połówki będące swoim lustrzanym odbiciem, ostrą krawędź i taką samą linię na wszystkich dziesięciu paznokciach.",
    "Nie ma jednej liczby dla bieli. Krótkie paznokcie dostają smukłą końcówkę, długie mogą mieć głębszą.",
    "Ombre (baby boomer) nie ma linii uśmiechu: róż przy skórkach przechodzi w mleczną biel dzięki **bardzo cienkiej bieli** i stopniowemu rozcieraniu.",
    "Biały żel jest bardzo kryjący, więc gruba warstwa z trudem się utwardza. Dwie cienkie warstwy, każda utwardzana przez pełny czas marki, zawsze są lepsze niż jedna gruba.",
  ],
  intro: [
    "Co to jest french manicure? Prawie każda klientka potrafi go sobie wyobrazić: przezroczysta różowa baza i pas bieli na końcówce. Jest elegancki i czysty, pasuje niemal każdemu, od panien młodych po osoby pracujące w biurze. Ponieważ jest taki prosty, nawet mały błąd widać od razu, a stylistka nie ma wzoru, za którym mogłaby się schować.",
    "Artykuł opiera się na lekcji VaraaAi Academy „French i ombre: zrozum, żeby linia uśmiechu była równa i piękna” z kursu dla stylistek paznokci. Po lekturze będziesz umieć spojrzeć na linię uśmiechu i ocenić, czy jest dobra, dobrać rodzaj frencha do długości paznokci, wyjaśnić, czym ombre różni się od frencha, i powiedzieć klientce, dlaczego styl ze zdjęcia może nie pasować do jej paznokci.",
  ],
  sections: [
    {
      id: "french-manicure-i-jego-linia-usmiechu-oceniaj-dziesiec-pazno",
      title: "French manicure i jego linia uśmiechu: oceniaj dziesięć paznokci, nie jeden",
      blocks: [
        { p: "Duszą zestawu french jest **linia uśmiechu**: krzywa, w której biała końcówka spotyka się z różem. Każda ocena frencha, dobrego lub jeszcze niedobrego, sprowadza się do tej krzywej." },
        { img: { src: img("duong-cuoi-mong-french-can-doi"), alt: "Zbliżenie na paznokieć z frenchem na palcu klientki, biała końcówka łączy się z przezroczystą różową bazą w wyważoną krzywą", caption: "Linia uśmiechu to krzywa, w której biel spotyka róż." } },
        { p: "Jest błąd, który często zdarza się nawet doświadczonym stylistkom. Oglądane po kolei, wszystkie paznokcie są piękne. Potem klientka kładzie obie dłonie na stole i ten paznokieć ma głęboką białą końcówkę, tamten płytką, ten jest wyważony, a tamten krzywy. Klientka nic nie mówi; po prostu nie wraca." },
        { p: "Powód jest prosty: klientka patrzy na obie dłonie naraz. Jeden nierówny paznokieć sprawia, że cały zestaw wygląda źle. Dlatego przy french stylistka traktuje dziesięć paznokci jako jedną pracę od chwili wyboru linii uśmiechu." },
      ],
    },
    {
      id: "po-czym-poznac-dobra-linie-usmiechu-we-french-manicure",
      title: "Po czym poznać dobrą linię uśmiechu we french manicure",
      blocks: [
        {
          ol: [
            "**Równa głębokość.** W bieli nie ma wyższych i niższych miejsc.",
            "**Równowaga.** Dwie połówki krzywej są swoim lustrzanym odbiciem.",
            "**Ostra, czysta krawędź.** Granica między bielą a różem jest wyraźna, bez rozmycia.",
            "**Tak samo na wszystkich dziesięciu paznokciach.**",
          ],
        },
        { h3: "Podążaj za naturalnym wolnym brzegiem albo wybierz linię" },
        { p: "Najbardziej naturalne jest podążanie za linią wolnego brzegu klientki, czyli tam, gdzie paznokieć odchodzi od skóry opuszki. Kłopot w tym, że ta linia zmienia się z palca na palec: jedne zakręcają głęboko, inne są prawie proste, a jeszcze inne krzywe." },
        { img: { src: img("duong-dau-mong-that-truoc-khi-ve-french"), alt: "Zbliżenie na niepomalowany naturalny paznokieć na palcu klientki, wyraźna granica między różowym łożyskiem a kościanym wolnym brzegiem", caption: "Naturalna linia wolnego brzegu: tam, gdzie różowy paznokieć przechodzi w wolny brzeg. Każdy palec ma trochę inną linię." } },
        { p: "Gdy naturalna linia jest dobra, podążaj za nią. Gdy jest krzywa, nie powtarzaj krzywizny. Wybierz jedną dobrą linię uśmiechu pasującą do całej dłoni i namaluj dokładnie tę linię na wszystkich dziesięciu paznokciach. Tam, gdzie naturalny wolny brzeg pod spodem jest nierówny, zakryj go odrobinę bardziej kryjącą różową bazą." },
        { img: { src: img("loi-duong-cuoi-french-lech-hai-ben"), alt: "Zbliżenie na paznokieć z frenchem, w którym biel z jednej strony sięga znacznie dalej w stronę skórek niż z drugiej, więc linia uśmiechu jest krzywa", caption: "Przykład błędu: dwie strony mają różną głębokość, więc linia uśmiechu jest krzywa." } },
        { note: "Przed malowaniem poproś klientkę, by położyła dłoń płasko, i obejrzyj paznokcie z góry. Głębokość ustaw według najkrótszego albo najbardziej nierównego paznokcia, żeby cały zestaw mógł do siebie pasować.", kind: "tip", title: "Głębokość ustaw według najtrudniejszego paznokcia" },
      ],
    },
    {
      id: "jak-gleboka-ma-byc-biala-koncowka-dopasuj-ja-do-dlugosci-i-k",
      title: "Jak głęboka ma być biała końcówka? Dopasuj ją do długości i kształtu",
      blocks: [
        { p: "Nie ma jednej liczby dla bieli. Zasada polega na tym, żeby dopasować ją do długości i kształtu paznokcia." },
        {
          ul: [
            "**Krótkie paznokcie:** biel trzymaj smukłą, a palce wyglądają szczuplej i dłużej. Zbyt głęboka biała końcówka na krótkich paznokciach sprawia, że palce wyglądają na krótkie i przysadziste.",
            "**Długie paznokcie:** biel może sięgać głębiej.",
            "**Kwadratowe paznokcie:** bardziej płaska linia uśmiechu.",
            "**Paznokcie w kształcie migdała:** głębsza krzywa, która podąża za kształtem.",
          ],
        },
        { p: "Ponieważ linia uśmiechu musi pasować do kształtu, paznokcie zawsze formuje się przed malowaniem. Jeśli chcesz przypomnieć sobie kształty i to, jak dobierać je do dłoni, przeczytaj [kształty paznokci i jak je wybrać](lesson:dua-form-mong-hieu-dung)." },
      ],
    },
    {
      id: "rodzaje-french-manicure-klasyczny-gleboki-mikro-i-kolorowy",
      title: "Rodzaje french manicure: klasyczny, głęboki, mikro i kolorowy",
      blocks: [
        { p: "Z powyższych zasad proporcji wynika kilka rodzajów frencha. Technika malowania zostaje ta sama; zmienia się tylko wysokość bieli albo jej kolor." },
        {
          table: {
            head: ["Rodzaj", "Jak wygląda", "Uwaga"],
            rows: [
              ["French klasyczny", "Przezroczysta różowa baza, umiarkowana biała końcówka", "Najbardziej znany styl i punkt wyjścia do nauki pozostałych"],
              ["French głęboki", "Wyższa biel, wyraźniejsza krzywa", "Pasuje do długich paznokci"],
              ["Mikro french", "Tylko cieniutka kreska bieli na brzegu końcówki", "Idealny na krótkie paznokcie albo dla klientek, które chcą czegoś bardzo dyskretnego"],
              ["French kolorowy", "Biel zastąpiona innym kolorem, na przykład burgundem, złotym brokatem albo odcieniem dopasowanym do stroju", "Dokładnie ta sama technika co biały french"],
            ],
          },
        },
        { img: { src: img("mong-micro-french-duong-trang-manh"), alt: "Zbliżenie na paznokieć z mikro french, tylko bardzo cienka biała linia biegnąca wzdłuż brzegu końcówki na przezroczystej różowej bazie", caption: "Mikro french: cienka biała kreska na brzegu, idealna na krótkie paznokcie." } },
        { img: { src: img("mong-french-sau-phan-trang-cao"), alt: "Zbliżenie na paznokieć z głębokim frenchem, biel pokrywa prawie przednią połowę paznokcia z wyraźną krzywą nad różem", caption: "French głęboki: wysoka biała końcówka i wyraźna krzywa, na długie paznokcie." } },
        { img: { src: img("mong-french-mau-do-ruou"), alt: "Zbliżenie na paznokieć z kolorowym frenchem, końcówka pomalowana błyszczącym burgundem z ostrą linią uśmiechu na przezroczystej różowej bazie", caption: "French kolorowy: ta sama technika, tylko inny kolor na końcówce." } },
      ],
    },
    {
      id: "czym-sa-paznokcie-baby-boomer-i-czym-ombre-rozni-sie-od-fren",
      title: "Czym są paznokcie baby boomer i czym ombre różni się od frencha",
      blocks: [
        { p: "Ombre, nazywane też baby boomer, to przejście kolorów: naturalny róż przy skórkach przechodzi w mleczną biel na końcówce. Nie ma tu linii uśmiechu. Dobre ombre to takie, w którym nie widać, gdzie kolor zaczyna się zmieniać, jak cienka mgiełka." },
        { img: { src: img("mong-ombre-baby-boomer-hong-trang-sua"), alt: "Zbliżenie na paznokieć ombre baby boomer, naturalny róż przy skórkach przechodzi w mleczną biel na końcówce bez widocznej granicy", caption: "Ombre baby boomer: róż stopniowo przechodzi w mleczną biel, bez linii uśmiechu." } },
        { p: "Dla klientek, które chcą, by paznokcie długo wyglądały naturalnie, to świetna propozycja. Okolica skórek jest już różowa, więc gdy paznokieć odrasta, nowy przyrost zlewa się z resztą i nie ma wyraźnej przerwy, jaką zostawia ciemny kolor." },
        { p: "Ta mgiełka bierze się z dwóch rzeczy:" },
        {
          ol: [
            "**Bardzo cienka biel.** Gdy warstwa bieli jest cienka, różowa baza pod spodem nadal prześwituje, więc kolor przechodzi miękko.",
            "**Budowanie stopniowo.** Rozcieraj lekko w kilku podejściach, zamiast próbować skończyć za jednym razem.",
          ],
        },
        { p: "Typowy błąd stylistki w pośpiechu to położenie jednej grubej warstwy bieli, a potem próba jej rozetrzeć. Efekt to biały pas w poprzek paznokcia, miejscami plamisty, jakby rozsmarowano farbę." },
      ],
    },
    {
      id: "najczestsze-wady-french-i-ombre",
      title: "Najczęstsze wady french i ombre",
      blocks: [
        {
          table: {
            head: ["Wada", "Dlaczego powstaje", "Co zrobić"],
            rows: [
              ["Nierówna głębokość", "Dwie strony paznokcia różnią się albo paznokcie różnią się między sobą", "Przed malowaniem wybierz jedną linię uśmiechu dla całej dłoni"],
              ["Zbyt gruba biel", "Biały żel jest bardzo kryjący, światło lampy z trudem przez niego przechodzi, więc gruba warstwa nie utwardza się do końca, marszczy się i odchodzi", "Dwie cienkie warstwy bieli, każda w pełni utwardzona"],
              ["Rozmyta krawędź", "Linia uśmiechu nie została oczyszczona przed utwardzeniem", "Wyostrz linię, gdy żel jest jeszcze nieutwardzony"],
              ["Biel zbyt kredowa albo w smugach", "Próba pokrycia jedną warstwą albo żel nie był dobrze wymieszany", "Wymieszaj żel i pokryj dwiema cienkimi warstwami"],
              ["Pas w poprzek ombre", "Gruba biel rozcierana w pośpiechu", "Cienkie warstwy, rozcierane lekko w kilku podejściach"],
            ],
          },
        },
        { img: { src: img("loi-phan-trang-french-qua-day"), alt: "Zbliżenie na paznokieć z frenchem, biała końcówka położona o wiele za grubo, podniesiona na brzegu, powierzchnia grudkowata i nierówno przeciągnięta", caption: "Przykład błędu: biel jest za gruba. Taka warstwa łatwo zostaje pod spodem nieutwardzona." } },
        { p: "Zasadę, że cienkie warstwy utwardzają się równo, a grube marszczą się i zostają miękkie pod spodem, wyjaśnia artykuł [co to jest hybryda](lesson:gel-hieu-dung). W przypadku bieli jest to jeszcze ważniejsze. Dwie cienkie warstwy bieli, każda utwardzana przez pełny czas podany przez markę, są lepsze niż jedna gruba." },
        { note: "Nieutwardzony do końca żel łatwo odchodzi i częściej wywołuje alergię, a nieutwardzony żel nigdy nie może dotykać skóry. Czasy utwardzania i sposób użycia produktów zawsze podlegają instrukcji producenta. Przepisy dotyczące produktów do paznokci różnią się w zależności od kraju, więc sprawdź te, które obowiązują tam, gdzie pracujesz. Artykuł jest pomocą szkoleniową, a nie uprawnieniem.", kind: "warn", title: "Bezpieczna praca z białym żelem" },
        { p: "Objawy alergii na żel i sposoby zapobiegania jej opisuje artykuł [Alergie i chemikalia](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "dobor-zeli-i-pedzelkow-do-french-i-ombre",
      title: "Dobór żeli i pędzelków do french i ombre",
      blocks: [
        { p: "Nie jest potrzebna żadna specjalna marka. Liczy się to, żeby każdy produkt dobrze robił swoje." },
        {
          ul: [
            "**Biały żel na końcówki:** dość gęsty, żeby nie spływał, i dość kryjący, żeby w jednej lub dwóch cienkich warstwach wyglądał równo.",
            "**Różowy albo nude żel bazowy:** przezroczysty albo lekko kryjący, gdy trzeba ukryć naturalny wolny brzeg.",
            "**Biały i nude żel budujący:** wiele stylistek maluje nim końcówki, bo jest gęsty, trzyma kształt i łatwo go kontrolować.",
            "**Długi, cienki pędzelek do zdobień (liner)** do namalowania linii uśmiechu i **mały płaski pędzelek** do jej oczyszczenia.",
            "**Mała gąbeczka albo czysty pędzelek** do rozcierania ombre.",
          ],
        },
        { img: { src: img("gel-va-co-ve-french-ombre"), alt: "Trzy buteleczki z białym, różowym i przezroczystym żelem, słoiczek białego żelu budującego, trzy pędzelki, dwie gąbeczki i buteleczka cleanera na kremowym ręczniku" } },
        { p: "Jak trzymać każdy pędzelek, od którego rogu zacząć i jak rozcierać, pokazuje powoli artykuł praktyczny [jak zrobić french na paznokciach i ombre](lesson:french-ombre)." },
      ],
    },
    {
      id: "szczera-rada-i-french-z-ombre-w-kalendarzu-salonu",
      title: "Szczera rada i french z ombre w kalendarzu salonu",
      blocks: [
        { p: "Niektóre klientki przynoszą zdjęcie długich paznokci z głęboką linią uśmiechu, a ich własne paznokcie są krótkie i mają krzywy wolny brzeg. Powiedz szczerze, że na takich paznokciach ten styl sprawi, że palce wyglądają na krótsze. Potem zaproponuj mikro french, smuklejszy klasyczny albo ombre, wyjaśnij dlaczego i pokaż to na jej paznokciach. Klientki zwykle są wdzięczne, bo widzą, że robisz to dla nich, a nie tylko po to, żeby odbębnić zabieg." },
        { p: "French i ombre wymagają więcej czasu niż jeden kolor, jeśli mają być zrobione dobrze. W VaraaAi [ustaw je jako osobne usługi](lesson:dich-vu) z własnym czasem trwania i ceną, żeby klientki rezerwowały właściwą usługę, a kalendarz zostawiał dość czasu. Cenę każdego stylu możesz wpisać do [cennika](lesson:bang-gia) w salonie, a kolejną wizytę zarezerwować prosto w [kalendarzu wizyt](lesson:lich-hen)." },
      ],
    },
  ],
  faq: [
    {
      q: "Co to jest french manicure?",
      a: "French manicure to przezroczysta różowa baza i biała końcówka, które spotykają się w krzywej zwanej linią uśmiechu. Klasyczny styl ma umiarkowaną białą końcówkę; są też french głęboki, mikro french i french kolorowy.",
    },
    {
      q: "Co to jest linia uśmiechu na paznokciach french?",
      a: "Linia uśmiechu to krzywa, w której biała końcówka spotyka się z różem. Dobra linia uśmiechu ma równą głębokość, dwie połówki będące swoim lustrzanym odbiciem, ostrą krawędź bez rozmycia i wygląda tak samo na wszystkich dziesięciu paznokciach.",
    },
    {
      q: "Czy french można zrobić na krótkich paznokciach?",
      a: "Tak, ale biel trzeba trzymać smukłą. Mikro french, czyli tylko cieniutka kreska bieli na brzegu końcówki, bardzo dobrze pasuje do krótkich paznokci i sprawia, że palce wyglądają szczuplej i dłużej. Zbyt głęboka biała końcówka na krótkich paznokciach sprawia, że palce wyglądają na krótkie i przysadziste.",
    },
    {
      q: "Czy ombre i baby boomer to to samo?",
      a: "W branży paznokciowej baby boomer to inna nazwa różowo-białego ombre: naturalny róż przy skórkach przechodzi w mleczną biel na końcówce. Nie ma linii uśmiechu i nie powinno być widać, gdzie kolor zaczyna się zmieniać.",
    },
    {
      q: "Dlaczego biel na moim french marszczy się albo odchodzi?",
      a: "Zwykle dlatego, że warstwa bieli jest za gruba. Biały żel jest bardzo kryjący i światło lampy z trudem przez niego przechodzi, więc gruba warstwa zostaje pod spodem nieutwardzona, potem się marszczy i odchodzi. Rozwiązaniem są dwie cienkie warstwy bieli, każda utwardzana przez pełny czas z instrukcji marki żelu.",
    },
    {
      q: "Czy ombre pokazuje odrost, gdy paznokieć rośnie?",
      a: "Mniej niż ciemny kolor. Okolica skórek w ombre jest już naturalnie różowa, więc gdy paznokieć odrasta, nie ma wyraźnej przerwy. Dlatego ombre pasuje klientkom, które chcą, by paznokcie dłużej wyglądały naturalnie.",
    },
  ],
  related: ["french-ombre", "dua-form-mong-hieu-dung", "gel-hieu-dung", "builder-gel-hieu-dung"],
};

export default article;
