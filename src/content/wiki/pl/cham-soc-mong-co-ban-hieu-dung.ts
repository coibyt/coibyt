import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-mong-co-ban-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "czy-obcinac-skorki-paznokci",
  lesson: "cham-soc-mong-co-ban-hieu-dung",
  category: "nail",
  title: "Czy obcinać skórki paznokci? Jak ucinać paznokcie u stóp, higiena miski do pedicure i zwykły lakier",
  metaTitle: "Czy obcinać skórki paznokci? Manicure i pedicure, 7 zasad",
  metaDescription:
    "Czy obcinać skórki paznokci? Dlaczego nie tnie się żywej skóry, jak ucinać paznokcie u stóp, higiena miski, cukrzyca, zrogowacenia i zwykły lakier a hybryda.",
  keyword: "czy obcinać skórki paznokci",
  keywords: ["jak obcinać paznokcie u stóp", "jak prawidłowo obcinać paznokcie u stóp", "higiena w pedicure", "pedicure dla cukrzyków", "zwykły lakier czy hybryda", "wrastający paznokieć po obcięciu kącików", "czy usuwać zrogowacenia na piętach"],
  excerpt: "Podstawowy manicure i pedicure ze zwykłym lakierem wygląda prosto. Oto siedem rzeczy, które stylistka musi rozumieć, żeby klientki wychodziły z ładnymi paznokciami, zdrową skórą i spokojną głową.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("mong-tay-son-thuong-mau-do-dang-cho-kho"),
    alt: "Dwie dłonie klientki spoczywają na kremowej poduszce, świeżo pomalowane błyszczące czerwone paznokcie, obok butelka czerwonego lakieru",
  },
  takeaways: [
    "Celem zabiegu są **zdrowe paznokcie i zdrowa skóra**. Kolor to tylko ostatnia część.",
    "Nigdy nie tnij żywego wału skóry u nasady paznokcia. Usuwaj tylko cienki martwy naskórek z płytki i suche, odstające skórki.",
    "Paznokcie u stóp **ucina się na prosto**, kąciki tylko lekko zmiękcza się pilnikiem, nigdy nie wcina się w kąciki, a brzeg ma być na wysokości końca palca.",
    "Jednorazowa wkładka w misce do stóp dla każdej klientki; narzędzia do pedicure zawsze wysterylizowane i przechowywane osobno (według wytycznych miasta Helsinki; przepisy tam, gdzie pracujesz, mogą się różnić).",
    "Zawsze pytaj o cukrzycę i krążenie. Owrzodzenia, rany albo grube lub przebarwione paznokcie oznaczają brak zabiegu i radę, żeby zgłosić się do lekarza.",
  ],
  intro: [
    "Czy obcinać skórki paznokci? To pytanie pada przy niemal każdym manicure, a podstawowy manicure i pedicure ze zwykłym lakierem uchodzi często za pracę dla początkujących. W rzeczywistości to usługa, która najwyraźniej pokazuje klientce, czy twój salon jest staranny i czysty: widzi, jak otwierasz torebkę z narzędziami, wykładasz miskę do stóp i przykładasz cążki blisko jej skóry.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Podstawowy manicure i pedicure: zrozum je, by dbać o zdrowe, piękne dłonie i stopy” z kursu Paznokcie. Potem będziesz umieć wyjaśnić klientce, dlaczego nie tniesz głęboko, ucinać paznokcie u stóp tak, żeby nie wrastały, przestrzegać zasad higieny miski do stóp i wiedzieć, kiedy pracować delikatniej albo odmówić.",
  ],
  sections: [
    {
      id: "czy-obcinac-skorki-paznokci",
      title: "Czy obcinać skórki paznokci?",
      blocks: [
        { p: "Zacznij od celu. W podstawowym manicure i pedicure lakier jest na końcu. Najważniejsze są zdrowe paznokcie i zdrowa skóra: paznokcie starannie skrócone i spiłowane, miękka, czysta skóra wokół nich, stopy, w których czuć lekkość. Uważna stylistka często też pierwsza zauważa coś niepokojącego na paznokciach lub skórze klientki i podpowiada, żeby poszła do lekarza." },
        { p: "Ten cel tłumaczy zasadę dotyczącą skóry. Paznokieć rośnie z macierzy, pod wałem skóry u nasady paznokcia. Ten żywy wał działa jak uszczelka, która chroni miejsce, w którym powstaje paznokieć, przed bakteriami. Dlatego żywej skóry się nie tnie." },
        { img: { src: img("mat-cat-dau-ngon-tay-mam-mong-va-nep-da"), alt: "Rysunek przekroju opuszka palca: płytka paznokcia na łożysku i jej korzeń ukryty pod wałem skóry u nasady", caption: "Paznokieć rośnie z macierzy pod wałem skóry u nasady. Ten żywy wał uszczelnia macierz i ją chroni." } },
        { p: "Stylistka usuwa tylko dwie rzeczy: cienki, przezroczysty martwy naskórek przylegający do płytki oraz suche, odstające skórki. Dokładniej wyjaśnia to artykuł [czym jest hybryda](lesson:gel-hieu-dung)." },
        { img: { src: img("kem-chi-cat-manh-da-chet-da-bong"), alt: "Stylistka paznokci w czarnych rękawiczkach końcówką małych cążków przycina suchą, odstającą skórkę obok naturalnego paznokcia klientki", caption: "Cążki dotykają tylko martwej, odstającej skórki, nigdy żywego wału." } },
        { p: "Częsta sytuacja: klientka jest przyzwyczajona do bardzo głębokiego cięcia skórek i prosi o jeszcze głębsze. Cięcie żywej skóry wygląda dziś schludnie, ale skóra często odrasta grubsza i szorstka, łatwo się zadziera, a każde nacięcie to wrota dla zakażenia." },
        { note: "Gdy klientka nalega na głębokie cięcie skórek, nie ustępuj. Wyjaśnij alternatywę: delikatne odsunięcie, usunięcie martwego naskórka i oliwka do skórek codziennie. Umów ją za kilka tygodni, żeby sama zobaczyła, o ile miększa stała się skóra.", kind: "tip", title: "Co powiedzieć klientce" },
      ],
    },
    {
      id: "jak-prawidlowo-obcinac-paznokcie-u-stop-na-prosto-nigdy-w-ka",
      title: "Jak prawidłowo obcinać paznokcie u stóp: na prosto, nigdy w kąciki",
      blocks: [
        { p: "Paznokcie u stóp mają jedną złotą zasadę: ucinaj na prosto, a kąciki zaokrąglaj tylko bardzo lekko. Nie tnij głębokim łukiem po bokach, nie wcinaj się w kąciki i nie tnij za krótko. Brzeg paznokcia na wysokości końca palca jest w sam raz." },
        { img: { src: img("mong-chan-cat-thang-ngang-dung-cach"), alt: "Zbliżenie z góry na duży palec stopy, naturalny paznokieć ucięty na prosto, brzeg na wysokości końca palca", caption: "Dobrze: prosty brzeg z zachowanymi kącikami, tylko zmiękczonymi, żeby nie były ostre." } },
        { p: "Powód leży w tym, jak rośnie paznokieć. Jeśli kąciki są ucięte głęboko, paznokieć może w miarę wzrostu wrosnąć w skórę i stać się wrastającym: opuchniętym, czerwonym, bolesnym, a czasem zakażonym. Paznokieć ucięty za krótko może skończyć tak samo. [Strona NHS o wrastających paznokciach](https://www.nhs.uk/conditions/ingrown-toenail/) to jedno ze źródeł, na które powołuje się lekcja." },
        { img: { src: img("loi-cat-mong-chan-cong-sau-vao-khoe"), alt: "Zbliżenie na duży palec stopy z paznokciem ściętym w zaokrąglony półksiężyc, oba kąciki wycięte głęboko w boki", caption: "Przykład błędu: zaokrąglone cięcie głęboko w oba kąciki. Gdy paznokieć rośnie, brzeg łatwo wbija się w skórę." } },
        { p: "Ta rada powinna trafić do domu z klientką: gdy sama obcina paznokcie u stóp, ucina je na prosto i nie rusza kącików. Jeśli paznokieć wrasta w skórę, robi się czerwony i boli, powinna wcześnie pójść do lekarza." },
      ],
    },
    {
      id: "higiena-miski-do-pedicure-i-narzedzi",
      title: "Higiena miski do pedicure i narzędzi",
      blocks: [
        { p: "To najważniejsza część pedicure. Ciepła, wilgotna miska do stóp to miejsce, w którym bakterie i grzyby bardzo łatwo się rozwijają, jeśli postępuje się z nią niewłaściwie. Lekcja opiera się na [wytycznych higienicznych miasta Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf), które są też podstawą lekcji [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
        {
          table: {
            head: ["Element", "Jak się z nim postępuje", "Kiedy"],
            rows: [
              ["Miska do stóp", "Jednorazowa wkładka; miska umyta, a potem zdezynfekowana", "Nowa wkładka dla każdej klientki; miska po każdej klientce"],
              ["Narzędzia do pedicure", "Zawsze wysterylizowane i przechowywane osobno", "Po każdej klientce"],
              ["Metalowe cążki i zatrzymywacze", "Umyte, a potem wysterylizowane, bo mogą naruszyć skórę", "Po każdej klientce"],
              ["Papierowe pilniki, polerki, drewniane patyczki, separatory do palców", "Jednorazowe: po użyciu do kosza", "Nowy komplet dla każdej klientki"],
            ],
          },
        },
        { img: { src: img("bon-ngam-chan-lot-tui-dung-mot-lan"), alt: "Biała miska do stóp wyłożona przezroczystą jednorazową plastikową wkładką, dłoń w czarnej rękawiczce napełnia ją ciepłą wodą z prysznica", caption: "Nowa wkładka dla każdej klientki. Mimo wkładki miskę i tak myje się i dezynfekuje po każdej klientce." } },
        { p: "Z manicure jest tak samo: czystość to pierwsza rzecz, którą widzi klientka. Myj i dezynfekuj dłonie przed każdą klientką i otwieraj torebkę z narzędziami na jej oczach. Gdy klientki to widzą, czują się spokojniejsze." },
        { img: { src: img("mo-tui-dung-cu-tiet-trung-truoc-mat-khach"), alt: "Stylistka paznokci w czarnych rękawiczkach rozrywa torebkę sterylizacyjną z cążkami i zatrzymywaczem na oczach uśmiechniętej klientki przy marmurowym stole" } },
        { note: "Przepisy higieniczne różnią się w zależności od kraju. Powyższe punkty opierają się na wytycznych miasta Helsinki; sprawdź przepisy obowiązujące tam, gdzie pracujesz. Ten artykuł to pomoc szkoleniowa, nie uprawnienie.", kind: "warn", title: "Przepisy różnią się w zależności od miejsca" },
      ],
    },
    {
      id: "pedicure-u-klientek-z-cukrzyca-lub-problemami-z-krazeniem",
      title: "Pedicure u klientek z cukrzycą lub problemami z krążeniem",
      blocks: [
        { p: "Przy niektórych klientkach stylistka musi uważać wielokrotnie bardziej: z cukrzycą albo z problemami z krążeniem w nogach i stopach. Dlatego zawsze pytaj, zanim zaczniesz. Ich stopy mogą mieć osłabione czucie, więc mogą nie zauważyć, że woda jest za gorąca albo że zostały zadrapane, a nawet małe zadrapanie goi się długo." },
        {
          ul: [
            "Tylko letnia woda.",
            "Krótkie moczenie.",
            "Żadnego cięcia skóry, żadnych ostrzy.",
            "Bardzo delikatne piłowanie.",
          ],
        },
        { img: { src: img("mong-chan-day-doi-mau-khong-nen-lam"), alt: "Zbliżenie na wierzch stopy na kremowym ręczniku, paznokieć dużego palca zgrubiały, mętny i zażółcony, inny niż pozostałe paznokcie", caption: "Zgrubiały, przebarwiony paznokieć to znak, żeby nie wykonywać zabiegu. Stylistka nie stawia diagnozy, tylko proponuje wizytę u lekarza." } },
        { note: "Stylistki paznokci nie stawiają diagnoz. Owrzodzenia, rany, grube lub przebarwione paznokcie albo wrastający paznokieć oznaczają brak zabiegu i skierowanie do lekarza lub podologa. Lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam) omawia te przypadki szczegółowo.", kind: "warn", title: "Kiedy odmówić" },
      ],
    },
    {
      id: "zrogowacenia-na-pietach-wygladzaj-je-nie-usuwaj-w-calosci",
      title: "Zrogowacenia na piętach: wygładzaj je, nie usuwaj w całości",
      blocks: [
        { p: "Zrogowacenie to skóra, która pogrubia się, żeby chronić stopę tam, gdzie jest duży nacisk, na przykład na pięcie i podeszwie. Zadaniem stylistki jest je zmiękczyć i wygładzić, a nie zdjąć całe. Użyj drobnego pilnika do stóp i przesuwaj go lekko, zgodnie z instrukcją narzędzia." },
        { img: { src: img("dua-chan-min-lam-min-vet-chai-o-got"), alt: "Stylistka w czarnych rękawiczkach jedną dłonią trzyma stopę klientki, a drugą lekko przesuwa płaski pilnik do stóp po pięcie", caption: "Drobny pilnik do stóp: kilka lekkich przejść wystarczy, żeby skóra była gładsza." } },
        { p: "Nie używaj ostrzy do zrogowaceń ani tarek, jeśli nie jesteś do tego przeszkolona i miejsce, w którym pracujesz, na to nie pozwala. Gdy zdejmiesz za dużo, stopa boli, łatwo się zadrapuje, a zrogowacenie zwykle odrasta grubsze." },
      ],
    },
    {
      id: "zwykly-lakier-a-hybryda-jaka-jest-roznica",
      title: "Zwykły lakier a hybryda: jaka jest różnica",
      blocks: [
        {
          table: {
            head: ["Punkt", "Zwykły lakier", "Hybryda"],
            rows: [
              ["Jak schnie", "Rozpuszczalniki parują w powietrzu, lampa niepotrzebna", "Potrzebuje lampy"],
              ["Zdejmowanie", "Zmywacz do lakieru, bardzo łagodny dla paznokci", "Staranniejsze zdejmowanie"],
              ["Jak długo się trzyma", "Mniej trwały; zwykle dobrze wygląda od kilku dni do około tygodnia", "Trzyma się dłużej"],
              ["Pełne utwardzenie", "Powierzchnia szybko schnie, spód potrzebuje kilku godzin", "Utwardzana w lampie"],
            ],
          },
        },
        { p: "Żaden nie jest lepszy dla każdej klientki. Pomóż każdej wybrać według jej potrzeb. Jeśli wybierze hybrydę, przygotowanie jest trochę inne: zobacz [jak nałożyć hybrydę](lesson:son-gel)." },
      ],
    },
    {
      id: "masaz-nawilzanie-i-rady-po-zabiegu",
      title: "Masaż, nawilżanie i rady po zabiegu",
      blocks: [
        { p: "Nie spiesz się z masażem i nawilżaniem. Wtedy klientka najbardziej się relaksuje i najdłużej pamięta twój salon. Balsam utrzymuje skórę miękką, a oliwka do skórek chroni skórę wokół paznokci przed wysychaniem i pękaniem. Pamiętaj o jednym szczególe technicznym: przed lakierowaniem zetrzyj balsam i oliwkę z płytki, bo lakier się nie utrzyma." },
        { p: "Rady dla klientki przed wyjściem:" },
        {
          ul: [
            "Lakier potrzebuje kilku godzin, żeby całkiem stwardnieć: unikaj gorącej wody i nie zakładaj od razu zamkniętych butów.",
            "Codziennie używaj oliwki do skórek, a do zmywania i sprzątania noś rękawiczki.",
            "W domu też ucinaj paznokcie u stóp na prosto, nie wcinając się w kąciki.",
            "Jeśli paznokieć wrasta w skórę, jest czerwony i boli, wcześnie idź do lekarza.",
          ],
        },
        { img: { src: img("mong-chan-son-do-sau-buoi-cham-soc"), alt: "Dwie stopy klientki obok siebie na kremowym ręczniku, dziesięć krótkich paznokci pomalowanych na błyszczący czerwony, obok świeżo zdjęte separatory do palców" } },
        { p: "Dobrze zrobiony podstawowy manicure i pedicure to powód, dla którego klientki wracają co miesiąc. W VaraaAi zapisz to, co ważne, w [karcie klienta](lesson:khach-hang), na przykład cukrzycę, alergie albo skłonność do wrastających paznokci, żeby cały zespół wiedział i następnym razem zachował ostrożność. Klientki przychodzące regularnie co miesiąc dobrze pasują też do [karty lojalnościowej](lesson:the-khach-quen). Każdy ruch, od zmywania starego lakieru po top, opisuje artykuł praktyczny [manicure klasyczny krok po kroku](lesson:cham-soc-mong-co-ban)." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy obcinać skórki paznokci?",
      a: "Nie tnij żywego wału skóry u nasady paznokcia, bo uszczelnia on i chroni macierz paznokcia. Delikatnie go odsuń i usuń tylko cienki martwy naskórek przylegający do płytki oraz suche, odstające skórki. Cięta żywa skóra zwykle odrasta grubsza i szorstka, z większą liczbą zadziorów, a każde nacięcie to wrota dla zakażenia.",
    },
    {
      q: "Jak prawidłowo obcinać paznokcie u stóp?",
      a: "Ucinaj na prosto, kąciki zaokrąglaj tylko bardzo lekko, nie wcinaj się w kąciki i nie tnij za krótko. Brzeg paznokcia na wysokości końca palca jest właściwy. Kąciki ucięte głęboko albo paznokcie ucięte za krótko łatwo wrastają w skórę.",
    },
    {
      q: "Czy osoby z cukrzycą mogą robić pedicure w salonie?",
      a: "Stylistka musi o tym wiedzieć wcześniej i pracować bardzo delikatnie: tylko letnia woda, krótkie moczenie, żadnego cięcia skóry, żadnych ostrzy i bardzo delikatne piłowanie. Stopy mogą mieć słabsze czucie, a zadrapania goją się wolno. Owrzodzenia, rany albo grube lub przebarwione paznokcie oznaczają brak zabiegu, a klientka powinna pójść do lekarza lub podologa.",
    },
    {
      q: "Jak długo trzyma się zwykły lakier i ile schnie?",
      a: "Zwykły lakier zwykle dobrze wygląda od kilku dni do około tygodnia. Powierzchnia schnie szybko, ale spód twardnieje całkiem dopiero po kilku godzinach, więc w tym czasie unikaj gorącej wody i nie zakładaj od razu zamkniętych butów.",
    },
    {
      q: "Czy zrogowacenia na piętach trzeba usuwać całkowicie?",
      a: "Nie. Zrogowacenie to pogrubiona skóra, która chroni stopę tam, gdzie jest nacisk. Tylko się je zmiękcza i wygładza drobnym pilnikiem do stóp. Zdjęcie zbyt dużo boli, łatwo się zadrapuje, a zrogowacenie zwykle odrasta grubsze. Ostrza do zrogowaceń są tylko dla osób przeszkolonych, tam gdzie jest to dozwolone.",
    },
    {
      q: "Jak salon powinien czyścić miskę do pedicure?",
      a: "Według wytycznych higienicznych miasta Helsinki, na których opiera się lekcja, miska dostaje jednorazową wkładkę dla każdej klientki, a po każdej klientce jest myta, a potem dezynfekowana. Narzędzia do pedicure są zawsze sterylizowane i przechowywane osobno. Przepisy różnią się w zależności od kraju, więc sprawdź te, które obowiązują tam, gdzie pracujesz.",
    },
  ],
  related: ["cham-soc-mong-co-ban", "ve-sinh-dung-cu", "khi-nao-khong-lam", "gel-hieu-dung"],
};

export default article;
