import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dua-form-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-pilowac-paznokcie",
  lesson: "dua-form-mong",
  category: "nail",
  title: "Jak piłować paznokcie: 10 kroków dla 7 kształtów, od kwadratu po szpic",
  metaTitle: "Jak piłować paznokcie: 10 kroków dla 7 kształtów",
  metaDescription:
    "Jak piłować paznokcie krok po kroku: najpierw równa długość, oś i punkty stresu, potem kwadrat, okrągły, owal, migdał, balerina i szpic oraz kontrola kształtu.",
  keyword: "jak piłować paznokcie",
  keywords: ["jak piłować paznokcie na kwadrat", "jak piłować paznokcie w migdał", "jak piłować paznokcie w szpic", "jak piłować paznokcie po bokach", "jak piłować paznokcie żeby się nie rozdwajały", "jak nadać kształt paznokciom", "jak nadać owalny kształt paznokciom"],
  excerpt: "Pełna rutyna nadawania kształtu: długość przed kształtem, droga pilnika dla siedmiu kształtów i kontrole, dzięki którym wszystkie dziesięć paznokci do siebie pasuje.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dua-form-mong-cho-khach-tai-salon"),
    alt: "Stylistka paznokci o kasztanowych włosach, w kremowej bluzce i czarnych rękawiczkach, piłuje paznokcie blondynce w salonie w paryskim stylu z żyrandolem",
  },
  takeaways: [
    "**Najpierw długość, potem kształt:** wszystkie dziesięć paznokci ma tę samą długość, zanim zaczniesz nadawać kształt.",
    "Każdy kształt zaczyna się od dwóch punktów stresu i osi paznokcia: boki biegną prosto, a koniec leży na osi.",
    "Naturalne paznokcie piłuje się **drobnym pilnikiem, w jednym kierunku**, lekką ręką. Grubsze pilniki są tylko do przedłużeń.",
    "Palec klientki trzymaj prosto i utrzymuj ten sam kąt pilnika po obu stronach, bo inaczej paznokieć wyjdzie krzywy, a ty tego nie zauważysz.",
    "Sprawdź każdy paznokieć z góry i od strony końca, potem porównaj wszystkie dziesięć i obejrzyj je z perspektywy klientki.",
  ],
  intro: [
    "Jak piłować paznokcie, żeby wyszły równe? Nie zaczynaj od kształtu, tylko od długości: najpierw wszystkie dziesięć paznokci równo, i dopiero potem pilnik idzie w skośne pociągnięcia i zaokrąglone rogi. Początkujące często robią odwrotnie i kończą z dziesięcioma paznokciami w dziesięciu nieco różnych kształtach.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Kształtowanie paznokci: krok po kroku” z kursu Paznokcie. Przejdziesz dziesięć kroków, w tym drogę pilnika dla siedmiu kształtów: kwadrat, miękki kwadrat, okrągły, owal, migdał, balerina (trumna) i szpic. Najpierw obejrzyj film z lekcji, żeby zobaczyć, jak trzyma się pilnik, a potem wracaj do kolejnych kroków podczas ćwiczeń.",
  ],
  sections: [
    {
      id: "trzy-rzeczy-do-pamietania-przez-caly-czas-nadawania-ksztaltu",
      title: "Trzy rzeczy do pamiętania przez cały czas nadawania kształtu",
      blocks: [
        { p: "Niezależnie od kształtu, naturalny paznokieć czy przedłużenie, trzy rzeczy pozostają takie same od pierwszego paznokcia do dziesiątego." },
        {
          ol: [
            "**Wszystkie dziesięć paznokci tej samej długości.** Tylko paznokcie tej samej długości da się spiłować do tego samego kształtu.",
            "**Koniec na osi.** Wzrok trzymasz na osi paznokcia, kiedy piłujesz.",
            "**Nie piłuj głęboko w boczne kąciki.** Kształt powstaje na końcu; wały boczne nadal biegną prosto od punktów stresu.",
          ],
        },
        { p: "Jeśli nie masz jeszcze pewności, jaki kształt pasuje do dłoni i naturalnych paznokci klientki, przeczytaj najpierw artykuł teoretyczny o [kształtach paznokci i ich wyborze](lesson:dua-form-mong-hieu-dung). Ten tutaj dotyczy rąk, które trzymają pilnik." },
      ],
    },
    {
      id: "o-czym-pamietac-przy-kazdym-ksztalcie-paznokci",
      title: "O czym pamiętać przy każdym kształcie paznokci",
      blocks: [
        { p: "Drogi pilnika są opisane w krokach powyżej. Tabela zbiera krótkie przypomnienia, które warto znać na pamięć, zanim zaczniesz przyjmować klientki." },
        {
          table: {
            head: ["Kształt", "Pamiętaj", "Wykonuje się na"],
            rows: [
              ["Kwadrat", "Najlepszy na krótkich i średnich paznokciach; im dłuższy paznokieć, tym łatwiej łamią się rogi", "Naturalnych paznokciach lub przedłużeniach"],
              ["Miękki kwadrat", "Oba rogi zaokrąglone jednakowo", "Naturalnych paznokciach lub przedłużeniach"],
              ["Okrągły", "Jedno równe zaokrąglenie na końcu, bez prostego odcinka; pasuje mężczyznom i osobom pracującym rękami", "Krótkich naturalnych paznokciach"],
              ["Owal", "Zaokrąglony koniec dokładnie na osi; zbyt głębokie piłowanie boków zamienia go w migdał", "Nieco dłuższych paznokciach"],
              ["Migdał", "Krótki do średniego jest najpiękniejszy i najtrwalszy na naturalnych paznokciach", "Mocnych naturalnych paznokciach lub przedłużeniach"],
              ["Balerina (trumna)", "Oba zwężane boki tej samej długości, mały płaski koniec pośrodku", "Wymaga długości, zwykle na przedłużeniach"],
              ["Szpic", "Ostry czubek dokładnie pośrodku", "Tylko na przedłużeniach lub bardzo mocnych naturalnych paznokciach"],
            ],
          },
        },
        { note: "Na przedłużeniach używaj grubszego pilnika i pracuj delikatnie przy naturalnej płytce. Jak zbudować długi paznokieć, żeby spiłować go w balerinę lub szpic, opisuje artykuł [przedłużanie żelem na formach](lesson:noi-mong-form).", kind: "info", title: "Piłowanie przedłużeń" },
      ],
    },
    {
      id: "najczestsze-bledy-przy-pilowaniu-paznokci-i-jak-je-naprawic",
      title: "Najczęstsze błędy przy piłowaniu paznokci i jak je naprawić",
      blocks: [
        { p: "Krzywy paznokieć rzadko jest winą pilnika. Zwykle wynika z ułożenia palca klientki albo z tego, że stylistka zmienia kąt między lewą a prawą stroną." },
        { img: { src: img("loi-mui-mong-lech-khoi-duong-giua"), alt: "Zbliżenie na mlecznoróżowy paznokieć spiłowany nierówno, jedna strona ścięta prosto, a druga nadal pełna, koniec wyraźnie poza osią", caption: "Przykład błędu: jedna strona spiłowana bardziej niż druga, więc koniec zjechał z osi." } },
        {
          table: {
            head: ["Co widzisz", "Typowa przyczyna", "Co zrobić"],
            rows: [
              ["Paznokieć pochyla się w jedną stronę", "Palec klientki jest przechylony, więc pilnik przechyla się razem z nim", "Trzymaj palec prosto, a wzrok na osi"],
              ["Boki nie są równe", "Inny kąt pilnika po lewej, a inny po prawej", "Utrzymuj jeden kąt; po jednej stronie sprawdź z góry, zanim zaczniesz drugą"],
              ["Dziesięć paznokci, różne kształty", "Kształtowanie zaczęto, zanim wyrównano długości", "Wróć i wyrównaj długość, potem popraw kształt"],
              ["Koniec rozwarstwia się", "Piłowanie tam i z powrotem albo zbyt gruby pilnik na naturalnym paznokciu", "Piłuj w jednym kierunku drobnym pilnikiem"],
              ["Owal zamienił się w migdał", "Boki spiłowane zbyt głęboko", "Przerwij wcześniej; wyobraź sobie koniec jako wąski koniec jajka"],
              ["Paznokieć słaby i łamie się po bokach", "Piłowanie głęboko w boczne kąciki", "Pozwól wałom bocznym biec prosto od punktów stresu"],
            ],
          },
        },
        { note: "Ten sam krok wykonuj na wszystkich pięciu palcach, zanim przejdziesz dalej: lewa strona wszystkich pięciu paznokci, potem prawa strona wszystkich pięciu, i dopiero na koniec końce. Dłoń utrzymuje jeden kąt pilnika, a paznokcie wychodzą równiejsze.", kind: "tip", title: "Sztuczka, której używa wiele stylistek" },
      ],
    },
    {
      id: "higiena-narzedzi-i-kiedy-nie-pilowac",
      title: "Higiena narzędzi i kiedy nie piłować",
      blocks: [
        { p: "Nadawanie kształtu to delikatny zabieg, ale nadal dotykasz narzędziami paznokci i skóry klientki. Zasady higieny nie są luźniejsze." },
        {
          ul: [
            "Wspólne narzędzia, takie jak cążki do paznokci, są czyszczone i dezynfekowane po każdej klientce, tak jak w lekcji [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu).",
            "Jednorazowe pilniki i polerki są nowe dla każdej klientki.",
            "Pył z przedłużeń jest odciągany, nigdy zdmuchiwany.",
            "Paznokcie z objawami choroby albo z czerwoną, opuchniętą skórą wokół oznaczają brak zabiegu. Objawy opisuje lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam).",
          ],
        },
        { note: "Ten artykuł to pomoc szkoleniowa, nie uprawnienie. Przepisy o higienie i pracy przy paznokciach różnią się w zależności od kraju, więc sprawdź te, które obowiązują tam, gdzie pracujesz.", kind: "warn", title: "Przepisy różnią się w zależności od miejsca" },
      ],
    },
    {
      id: "rada-przy-wyszczerbionym-paznokciu-i-zapisanie-wybranego-ksz",
      title: "Rada przy wyszczerbionym paznokciu i zapisanie wybranego kształtu",
      blocks: [
        { img: { src: img("nho-dau-duong-sau-khi-dua-mong"), alt: "Stylistka paznokci w czarnych rękawiczkach z pipetką nakłada złotą oliwkę do skórek na skórę u nasady paznokcia klientki, jej dłoń spoczywa na poduszce" } },
        { p: "Rada przed wyjściem klientki jest krótka: jeśli paznokieć się wyszczerbi albo o coś zahaczy, niech go nie gryzie ani nie odrywa. Niech lekko spiłuje go w jednym kierunku drobnym pilnikiem albo wróci do salonu." },
        { p: "Ostatnia czynność to zapisanie wybranego kształtu i długości. W VaraaAi dodajesz go do [notatek o kliencie](lesson:khach-hang) zaraz po wizycie, żeby nikt nie musiał pytać od nowa, a osoba, która następnym razem zajmie się paznokciami klientki, zrobiła ten sam zestaw. Jeśli klientka chce utrzymać kształt, zarezerwuj jej następną wizytę w [kalendarzu wizyt](lesson:lich-hen), zanim odejdzie od recepcji." },
      ],
    },
  ],
  howTo: {
    title: "Jak piłować paznokcie, kształt po kształcie",
    id: "jak-pilowac-paznokcie-ksztalt-po-ksztalcie",
    after: "trzy-rzeczy-do-pamietania-przez-caly-czas-nadawania-ksztaltu",
    lead: "Dziesięć kroków w kolejności filmu z lekcji. Pierwsze cztery są takie same dla każdego kształtu, cztery środkowe to droga pilnika dla poszczególnych kształtów, a ostatnie dwa to kontrola i wykończenie.",
    supplies: [
      "Cążki do paznokci, wyczyszczone i zdezynfekowane",
      "Drobny pilnik do naturalnych paznokci, zwykle 180 lub wyższy",
      "Grubszy pilnik, jeśli pracujesz na przedłużeniach",
      "Drobna polerka",
      "Miękki pędzelek do pyłu i odciąg pyłu przy piłowaniu przedłużeń",
      "Oliwka do skórek",
      "Zdjęcia kształtów paznokci, z których klientka może wybierać",
    ],
    steps: [
      {
        name: "Sprawdź paznokcie i ustal kształt",
        text: "Umyj i zdezynfekuj swoje dłonie i dłonie klientki, potem uważnie obejrzyj paznokcie i skórę wokół nich. Zapytaj, jaki kształt i jaką długość klientka chciałaby mieć, i pokaż jej zdjęcia kształtów. Powiedz szczerze, jaki kształt pasuje do jej paznokci, zanim zaczniesz, bo spiłowany paznokieć nie odrośnie od razu.",
      },
      {
        name: "Wyrównaj wszystkie dziesięć paznokci do tej samej długości",
        text: "Paznokcie, które są zdecydowanie za długie, skróć cążkami, po trochu, zostawiając zapas na piłowanie. Paznokieć tylko odrobinę za długi skraca się, piłując go na prosto. Jeśli jeden paznokieć złamał się krótko, ogólna długość równa się najkrótszemu paznokciowi albo ten paznokieć dostaje własne przedłużenie.",
        image: { src: img("cat-bot-do-dai-mong-truoc-khi-dua"), alt: "Stylistka paznokci w czarnych rękawiczkach cążkami skraca koniec naturalnego paznokcia wskazującego klientki, dłoń klientki leży na kremowej poduszce", caption: "Skracaj po trochu i zostaw zapas na piłowanie. Kształtowanie zaczyna się dopiero wtedy, gdy wszystkie dziesięć paznokci jest równych." },
      },
      {
        name: "Znajdź oś i dwa punkty stresu",
        text: "Spójrz na paznokieć z góry, potem od strony końca. Znajdź oś, a potem dwa punkty stresu, gdzie z każdej strony paznokieć zaczyna wychodzić z łożyska. Każdy kształt zaczyna się tutaj: wały boczne biegną prosto od punktów stresu, a koniec leży na osi.",
      },
      {
        name: "Trzymaj pilnik lekko i piłuj w jednym kierunku",
        text: "Trzymaj pilnik lekko pod kątem pod wolnym brzegiem. Na naturalnych paznokciach używaj drobnego pilnika i pracuj w jednym kierunku, od boku ku środkowi; nie piłuj tam i z powrotem, bo paznokieć się nagrzewa, a koniec rozwarstwia. Palec klientki ma leżeć prosto: jeśli się przechyla, pilnik przechyla się razem z nim, a paznokieć wychodzi krzywy.",
        image: { src: img("dua-mong-mot-chieu-duoi-dau-mong"), alt: "Stylistka paznokci trzyma pilnik lekko pod kątem pod końcem naturalnego paznokcia wskazującego klientki, trochę drobnego białego pyłu na jej czarnej rękawiczce" },
      },
      {
        name: "Piłuj kwadrat i miękki kwadrat",
        text: "Kwadrat: trzymaj pilnik pod kątem prostym do palca i piłuj prosto w poprzek końca, a potem piłuj boki prosto i równolegle. Lekko przejedź po rogach, tylko żeby zdjąć ostrość i żeby o nic nie zahaczały. Przy miękkim kwadracie zrób najpierw dokładnie to samo, a potem zaokrąglij oba rogi nieco bardziej, kilkoma krótkimi pociągnięciami po łuku.",
        image: { src: img("dua-mong-vuong-bo-goc"), alt: "Zbliżenie z góry na mlecznoróżowy paznokieć w kształcie miękkiego kwadratu, koniec prosty, oba rogi lekko zaokrąglone", caption: "Miękki kwadrat: koniec pozostaje prosty, a oba rogi są zaokrąglone jednakowo." },
      },
      {
        name: "Piłuj okrągły i owal",
        text: "Okrągły jest na krótkie paznokcie: piłuj z jednej strony wzdłuż krzywizny opuszka aż do osi, potem tak samo z drugiej. Owal potrzebuje trochę więcej długości: obie strony zakrzywiają się równo do środka i spotykają się w zaokrąglonym końcu dokładnie na osi. Nie piłuj boków zbyt głęboko, bo owal zamieni się w migdał.",
        image: { src: img("dua-mong-o-van-dau-tron"), alt: "Zbliżenie na mlecznoróżowy owalny paznokieć na palcu klientki, obie strony zakrzywiają się równo w szeroki, jajowaty zaokrąglony koniec" },
      },
      {
        name: "Piłuj migdał",
        text: "Zachowaj proste wały boczne od punktów stresu, potem piłuj ukośnie z każdej strony ku środkowi, tak żeby paznokieć zwężał się w miękki, zaokrąglony czubek. Skończ jedną stronę i znów spójrz z góry, zanim zaczniesz drugą, żeby obie strony do siebie pasowały. Na mocnych naturalnych paznokciach krótki do średniego migdał jest najpiękniejszy i najtrwalszy.",
        image: { src: img("dua-mong-hanh-nhan-mui-tron-mem"), alt: "Zbliżenie na mlecznoróżowy paznokieć w kształcie migdała, obie strony zwężają się w miękki, zaokrąglony czubek pośrodku palca", caption: "Migdał: miękki, zaokrąglony czubek dokładnie na osi." },
      },
      {
        name: "Piłuj balerinę i szpic",
        text: "Balerina: zwęż oba boki jak w migdale, ale przerwij wcześniej, a potem trzymaj pilnik pod kątem prostym i piłuj prosto w poprzek, zostawiając pośrodku mały płaski koniec. Szpic: zwężaj oba boki jeszcze bardziej stromo, aż do ostrego czubka dokładnie pośrodku. Balerina wymaga długości i zwykle jest wykonywana na przedłużeniach; szpic tylko na przedłużeniach albo bardzo mocnych naturalnych paznokciach.",
        image: { src: img("dua-mong-coffin-dau-bang"), alt: "Zbliżenie na długi mlecznoróżowy paznokieć w kształcie balerina, boki zwężają się, a koniec jest spiłowany w mały prosty brzeg" },
      },
      {
        name: "Sprawdź symetrię każdego paznokcia",
        text: "Z góry sprawdź, czy koniec jest wyśrodkowany, a oba boki jednakowe. Obróć palec i spójrz od strony końca, czy wały boczne są wyważone. Przyłóż obie dłonie do siebie, żeby porównać wszystkie dziesięć paznokci, potem obróć dłoń klientki i obejrzyj ją tak, jak sama klientka ją zobaczy. Wszystko, co się nie zgadza, od razu popraw kilkoma lekkimi pociągnięciami.",
      },
      {
        name: "Wygładź brzeg, usuń pył i nałóż oliwkę",
        text: "Bardzo lekko przejedź drobną polerką pod brzegiem końca, żeby usunąć drobne włókienka. Zmieć pył miękkim pędzelkiem; pył z przedłużeń się odciąga, a nie zdmuchuje. Na koniec nałóż kroplę oliwki do skórek na skórę wokół paznokci i delikatnie wmasuj.",
        image: { src: img("mai-min-mep-dau-mong-bang-phao"), alt: "Stylistka paznokci przyciska białą polerkę do brzegu paznokcia wskazującego klientki, żeby go wygładzić, dłoń spoczywa na kremowej poduszce" },
      },
    ],
  },
  faq: [
    {
      q: "Piłować paznokcie w jednym kierunku czy tam i z powrotem?",
      a: "Naturalne paznokcie piłuj w jednym kierunku, od boku ku środkowi, drobnym pilnikiem i lekką ręką. Piłowanie tam i z powrotem nagrzewa paznokieć i sprawia, że koniec się rozwarstwia.",
    },
    {
      q: "Najpierw skracać paznokcie czy piłować?",
      a: "Najpierw długość, potem kształt. Paznokcie, które są zdecydowanie za długie, skracaj po trochu cążkami, zostawiając zapas na piłowanie, a nieco za długie skracaj piłując na prosto. Kształtowanie zacznij dopiero wtedy, gdy wszystkie dziesięć paznokci ma tę samą długość.",
    },
    {
      q: "Jakiego pilnika używać do naturalnych paznokci?",
      a: "Im wyższy numer na pilniku, tym jest drobniejszy. Naturalne paznokcie potrzebują drobnego pilnika, zwykle 180 lub wyższego. Grubsze pilniki są do przedłużeń z żelu twardego lub akrylu.",
    },
    {
      q: "Jak piłować paznokcie na miękki kwadrat?",
      a: "Zacznij jak przy kwadracie: koniec spiłowany prosto w poprzek, a wały boczne proste i równoległe. Potem zaokrąglij oba rogi kilkoma krótkimi pociągnięciami po łuku, dbając o to, żeby oba rogi były zaokrąglone jednakowo.",
    },
    {
      q: "Jak spiłować obie strony paznokcia równo?",
      a: "Trzymaj palec klientki prosto, wzrok na osi i ten sam kąt pilnika po obu stronach. Po jednej stronie spójrz z góry, zanim zaczniesz drugą. Wiele stylistek wykonuje ten sam krok na wszystkich pięciu palcach, zanim przejdzie dalej, żeby dłoń utrzymała jeden kąt.",
    },
    {
      q: "Co zrobić, gdy paznokieć wyszczerbi się w domu?",
      a: "Nie gryź ani nie odrywaj wyszczerbionej części. Lekko spiłuj ją w jednym kierunku drobnym pilnikiem, aż o nic nie będzie zahaczać, albo wróć do salonu, żeby poprawić kształt.",
    },
  ],
  related: ["dua-form-mong-hieu-dung", "cham-soc-mong-co-ban", "son-gel", "noi-mong-form"],
};

export default article;
