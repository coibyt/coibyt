import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dap-bot-acrylic/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "akryl-na-formie-krok-po-kroku",
  lesson: "dap-bot-acrylic",
  category: "nail",
  title: "Akryl na formie krok po kroku: 12 kroków i metoda trzech kulek",
  metaTitle: "Akryl na formie krok po kroku: 12 kroków, trzy kulki",
  metaDescription:
    "Akryl na formie krok po kroku: primer, dopasowanie formy, nabieranie kulki, metoda trzech kulek, zdejmowanie formy, piłowanie i pielęgnacja pędzelka.",
  keyword: "akryl na formie krok po kroku",
  keywords: ["akryl na formie", "jak zrobić akryl na paznokciach", "metoda trzech kulek w akrylu", "jak nabrać kulkę akrylu", "jak czyścić pędzelek do akrylu", "akryl dla początkujących", "ile schnie akryl"],
  excerpt: "Rutyna przedłużania paznokci akrylem na formach: dwanaście kroków po kolei, jak nabrać kulkę, gdzie idą trzy kulki, kiedy zdjąć formę i jak dbać o pędzelek.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dap-bot-noi-mong-tai-ban-co-may-hut"),
    alt: "Stylistka paznokci w czarnych rękawiczkach pracuje nad paznokciami klientki przy białym kamiennym stole z okrągłym otworem odciągu, słoiczkiem różowego pudru i naczyniem z płynem obok",
  },
  takeaways: [
    "Przez całą wizytę liczą się trzy rzeczy: **kulka o właściwej wilgotności**, akryl nie może dotykać skóry i apex ma być we właściwym miejscu.",
    "Włącz odciąg przy stole, **zanim otworzysz płyn**. Do małego zamykanego naczynia nalej odrobinę płynu, z dala od ognia.",
    "Kulka pierwsza idzie na koniec na formie, druga na strefę stresu, żeby zbudować apex, trzecia, mała i cienka, przy skórkach.",
    "Zanim zdejmiesz formę, pozwól akrylowi stwardnieć: stuknij o niego rączką pędzelka i posłuchaj **suchego kliknięcia**.",
    "Pędzelek czyść płynem tej samej marki, nigdy acetonem. Uzupełnianie umów za 2–3 tygodnie.",
  ],
  intro: [
    "Akryl na formie krok po kroku różni się od każdej techniki żelowej jednym: produkt zaczyna wiązać w chwili, gdy pędzelek dotyka pudru, a na każdą kulkę masz tylko kilka minut. Dlatego stylistki akrylowe nie poprawiają w nieskończoność. Każdą kulkę kładą dobrze za pierwszym razem, w stałej kolejności trzech.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Przedłużanie akrylem: praktyka krok po kroku” z kursu Paznokcie, o przedłużaniu akrylem budowanym na formach. Na końcu będziesz wiedzieć, jak przygotować stolik, nabrać dobrą kulkę, budować trzema kulkami, zdjąć formę we właściwej chwili, wykończyć piłowaniem i zadbać o pędzelek.",
  ],
  sections: [
    {
      id: "trzy-zasady-i-co-lezy-na-stole",
      title: "Trzy zasady i co leży na stole",
      blocks: [
        {
          ol: [
            "**Kulka o właściwej wilgotności.** Wilgotna, błyszcząca, okrągła, nie ścieka i nie jest sucha ani się nie kruszy. Decyduje o tym ilość płynu w pędzelku.",
            "**Żadnego akrylu na skórze.** To samo dotyczy primera. Jeśli akryl dotknie skóry, zdejmij go od razu, póki jest miękki.",
            "**Apex we właściwym miejscu.** Druga kulka idzie na strefę stresu, tam gdzie płytka wychodzi z łożyska.",
          ],
        },
        { img: { src: img("dung-cu-dap-bot-acrylic-can-chuan-bi"), alt: "Narzędzia do akrylu rozłożone na kremowym ręczniku: zamykane szklane naczynie, butelka płynu, słoiczek różowego pudru, pędzelek, primer, formy, pilniki, polerka, pędzelek do pyłu i rękawiczki", caption: "Stanowisko do akrylu: małe zamykane naczynie na płyn, puder, pędzelek, primer, formy, pilniki, polerka i pędzelek do pyłu." } },
        { note: "Włącz miejscowy odciąg przy stole, zanim otworzysz płyn, i trzymaj płyn z dala od ognia. Proporcje, czas schnięcia primera i czas wiązania akrylu zawsze wynikają z instrukcji producenta. Przepisy dotyczące odciągu i chemikaliów różnią się w zależności od kraju i miasta.", kind: "warn", title: "Zanim otworzysz płyn" },
        { p: "Dlaczego zbyt mokra kulka prowadzi do uczulenia, dlaczego zbyt sucha powoduje odspajanie akrylu i jak wybrać płyn, opisuje artykuł teoretyczny [akryl do paznokci co to jest](lesson:dap-bot-hieu-dung)." },
      ],
    },
    {
      id: "metoda-trzech-kulek-w-akrylu-kazda-kulka-ma-jedno-zadanie",
      title: "Metoda trzech kulek w akrylu: każda kulka ma jedno zadanie",
      blocks: [
        { p: "Podziel paznokieć na trzy strefy i daj każdej własną kulkę. Dzięki temu nigdy nie musisz ciągnąć akrylu daleko, co jest bardzo trudne, gdy zaczyna wiązać." },
        {
          table: {
            head: ["Kulka", "Gdzie idzie", "Jej zadanie"],
            rows: [
              ["Kulka pierwsza", "Na formie, tuż przed naturalnym wolnym brzegiem", "Ustala długość, kształt końca i proste boki"],
              ["Kulka druga", "Pośrodku paznokcia, na strefie stresu", "Buduje apex i łączy się płynnie z końcem"],
              ["Kulka trzecia", "Przy skórkach, kulka mniejsza", "Rozprowadzona bardzo cienko ku skórze, ze szczeliną cienką jak włos"],
            ],
          },
        },
        {
          ul: [
            "Dociskaj i rozprowadzaj **brzuszkiem pędzelka**, trzymanego niemal płasko.",
            "Między kulkami wytrzyj pędzelek o ręcznik papierowy i zanurz go ponownie w płynie.",
            "Po trzeciej kulce lekko przeciągnij po całej powierzchni od skórek do końca, żeby była gładka i bez przejść.",
          ],
        },
        { note: "Na początku nauki małe kulki łatwiej kontrolować niż duże. Ćwicz nabieranie kulek na paznokciach treningowych, aż za każdym razem wyjdą takie same.", kind: "tip", title: "Dla początkujących" },
      ],
    },
    {
      id: "najczestsze-bledy-przy-akrylu-i-jak-je-naprawic",
      title: "Najczęstsze błędy przy akrylu i jak je naprawić",
      blocks: [
        {
          table: {
            head: ["Co widzisz", "Przyczyna", "Co zrobić"],
            rows: [
              ["Akryl wpływa pod wolny brzeg", "Szczelina między formą a wolnym brzegiem", "Dopasuj formę ciasno przed pierwszą kulką"],
              ["Kulka ścieka i wpływa na wały boczne", "Za dużo płynu w pędzelku", "Dokładniej wytrzyj pędzelek o brzeg naczynia, zanim dotkniesz pudru"],
              ["Kulka sucha i krucha, powierzchnia ziarnista", "Za mało płynu w pędzelku", "Pozwól pędzelkowi równomiernie nasiąknąć i nie wycieraj go zbyt mocno"],
              ["Koniec paznokcia się wygina po zdjęciu formy", "Formę zdjęto, gdy akryl był jeszcze miękki", "Poczekaj czas podany przez producenta, stuknij i posłuchaj suchego kliknięcia, dopiero potem zdejmij"],
              ["Klientka czuje pieczenie przy piłowaniu", "Mocny nacisk nagrzewa paznokieć", "Piłuj lekką ręką i nigdy w naturalnej płytce przy skórkach"],
            ],
          },
        },
      ],
    },
    {
      id: "co-powiedziec-klientce-po-akrylu",
      title: "Co powiedzieć klientce po akrylu",
      blocks: [
        { img: { src: img("bo-mong-dap-bot-acrylic-hoan-thien"), alt: "Dłonie klientki spoczywają jedna na drugiej na kremowej poduszce, dziesięć naturalnych różowych paznokci z akrylu, błyszczących i równych" } },
        {
          ul: [
            "Nie dłub w paznokciach i nie używaj ich jak narzędzi.",
            "Do zmywania i sprzątania noś rękawiczki.",
            "Codziennie nakładaj oliwkę do skórek wokół paznokci.",
            "Jeśli coś się odspoi, wróć do salonu. Nie przyklejaj ani nie odrywaj sama.",
            "Umów uzupełnianie za około 2–3 tygodnie.",
          ],
        },
      ],
    },
    {
      id: "jak-czyscic-pedzelek-do-akrylu-i-sprzatac-stanowisko",
      title: "Jak czyścić pędzelek do akrylu i sprzątać stanowisko",
      blocks: [
        { p: "Pędzelek do akrylu bardzo szybko się niszczy, jeśli czyści się go źle. Czyść go płynem tej samej marki. Nie używaj acetonu, który wysusza i niszczy włosie. Potem wytrzyj pędzelek, uformuj go z powrotem w czubek i przechowuj płasko albo tak, jak zaleca producent." },
        { img: { src: img("co-dap-bot-da-rua-sach-dat-nam-ngang"), alt: "Wyczyszczony pędzelek do akrylu z kremowym włosiem leży płasko na ręczniku papierowym obok zamykanego szklanego naczynia i słoiczka z pudrem" } },
        {
          ul: [
            "Szczelnie zamknij naczynie i butelkę z płynem.",
            "Resztek płynu nigdy nie wylewaj do zlewu. Zutylizuj je tak, jak podaje karta charakterystyki produktu.",
            "Rzeczy jednorazowe wyrzucaj do kosza z pokrywą.",
            "Metalowe narzędzia oddaj do sterylizacji według lekcji [narzędzia po każdej klientce](lesson:ve-sinh-dung-cu).",
          ],
        },
      ],
    },
    {
      id: "wpisz-akryl-do-kalendarza-i-cennika-swojego-salonu",
      title: "Wpisz akryl do kalendarza i cennika swojego salonu",
      blocks: [
        { p: "Uzupełnianie akrylu wraca szybko, więc następną wizytę trzeba zarezerwować z wyprzedzeniem. W VaraaAi [dodajesz usługi](lesson:dich-vu) dla nowego zestawu akrylowego i uzupełniania akrylu z ich prawdziwym czasem trwania, rezerwujesz uzupełnianie za 2–3 tygodnie w [kalendarzu wizyt](lesson:lich-hen), gdy tylko klientka zapłaci, i pokazujesz obie ceny w [cenniku](lesson:bang-gia) swojego salonu." },
      ],
    },
  ],
  howTo: {
    title: "Akryl na formie krok po kroku",
    id: "akryl-na-formie-krok-po-kroku",
    after: "trzy-zasady-i-co-lezy-na-stole",
    lead: "Dwanaście kroków idzie w kolejności filmu z lekcji. Od kroku 6 akryl wiąże z minuty na minutę, więc wszystko musi być gotowe wcześniej.",
    supplies: [
      "Płyn i puder akrylowy tej samej marki, małe naczynie dappen z pokrywką",
      "Pędzelek do akrylu, ręczniki papierowe, drewniane patyczki",
      "Dehydrator i primer według zaleceń producenta akrylu",
      "Formy do paznokci (albo tipsy)",
      "Wysterylizowany zatrzymywacz do skórek, pilniki, drobna polerka, pędzelek do pyłu",
      "Miejscowy odciąg przy stole, maseczka, rękawiczki",
      "Błyszczący top albo kolor, oliwka do skórek",
    ],
    steps: [
      {
        name: "Wywiad, kontrola i włączenie odciągu",
        text: "Umyj i zdezynfekuj swoje dłonie i dłonie klientki, potem uważnie obejrzyj paznokcie i skórę wokół nich. Paznokieć odstający od łożyska, przebarwienie, opuchnięta czerwona skóra, ropa albo otwarta rana oznaczają brak zabiegu i radę, żeby zgłosić się do lekarza. Zapytaj, czy jakikolwiek zabieg na paznokciach powodował swędzenie, zaczerwienienie lub pęcherze, jaką długość i kształt klientka chce, i od razu uprzedź o uzupełnianiu co 2–3 tygodnie. Zanim zaczniesz, włącz odciąg przy stole.",
      },
      {
        name: "Przygotuj paznokcie na sucho",
        text: "Pracuj jak przy [hybrydzie](lesson:son-gel): bez moczenia, delikatnie odsuń skórki i usuń cienką warstwę naskórka, która nadal przylega do płytki. Skróć wolny brzeg i nadaj mu schludny kształt, lekko zmatuj połysk, zmieć pył pędzelkiem i odtłuść paznokcie. Od tej chwili nie dotykaj palcami płytki.",
      },
      {
        name: "Nałóż dehydrator i primer",
        text: "Użyj właściwego rodzaju i nakładaj tak, jak instruuje producent. Tylko jedna bardzo cienka warstwa, wyłącznie na płytkę, z dala od skóry i wałów bocznych, bo primer może poparzyć skórę. Pozwól mu wyschnąć przez czas podany przez producenta.",
      },
      {
        name: "Dopasuj formę",
        text: "Forma leży tuż pod wolnym brzegiem, ciasno, bez szczeliny. Z góry jest w jednej linii z palcem; z boku przedłuża linię paznokcia, bez zapadania i bez unoszenia. Przy szczelinie akryl wpływa pod spód, a paznokieć jest i brzydki, i słaby. Jeśli używasz tipsów, przyklej tips idealnie dopasowany do szerokości paznokcia, skróć go i spiłuj łączenie na cienko, zanim nałożysz akryl. Przycinanie i sprawdzanie form opisuje artykuł [jak przedłużać paznokcie żelem na formach](lesson:noi-mong-form).",
      },
      {
        name: "Nalej płyn i zwilż pędzelek",
        text: "Do małego zamykanego naczynia nalej odrobinę płynu, tyle co na jedną klientkę, i otwórz puder. Zanurz pędzelek w płynie, żeby równomiernie nasiąkł, potem lekko wytrzyj go o brzeg naczynia, żeby usunąć nadmiar. To, ile płynu zostanie w pędzelku, decyduje właśnie o tym, czy kulka będzie mokra czy sucha.",
        image: { src: img("gat-co-vao-thanh-chen-liquid"), alt: "Dłoń w czarnej rękawiczce wyciera czubek pędzelka do akrylu o brzeg małego szklanego naczynia z przezroczystym płynem, obok leży pokrywka naczynia" },
      },
      {
        name: "Nabierz kulkę",
        text: "Dotknij czubkiem pędzelka powierzchni pudru i przytrzymaj go chwilę, żeby płyn wsiąkł w puder i utworzył okrągłą kulkę, potem unieś pędzelek. Obejrzyj kulkę, zanim ją położysz: wilgotna, błyszcząca, okrągła, nie ścieka i nie kruszy się. Jeśli nie jest dobra, wytrzyj pędzelek i nabierz inną, zamiast kłaść ją na paznokieć klientki.",
      },
      {
        name: "Kulka pierwsza: koniec paznokcia",
        text: "Połóż pierwszą kulkę na formie, tuż przed brzegiem naturalnego paznokcia. Poczekaj chwilę, aż się rozpłynie, potem lekko dociśnij brzuszkiem pędzelka i rozprowadź ją w przedłużony koniec. Boki utrzymuj proste, jako kontynuację boków naturalnego paznokcia. Ta kulka tworzy długość i kształt końca.",
        image: { src: img("hat-bot-thu-nhat-tren-form-o-dau-mong"), alt: "Okrągła kulka różowego akrylu świeżo położona na metalowej formie tuż przed brzegiem naturalnego paznokcia, nad nią pędzelek", caption: "Kulka pierwsza leży na formie, tuż przy naturalnym wolnym brzegu." },
      },
      {
        name: "Kulka druga: strefa stresu",
        text: "Drugą kulkę połóż pośrodku paznokcia, na strefie stresu, tam gdzie płytka wychodzi z łożyska. To ona buduje apex. Lekko dociśnij, rozprowadź tak, żeby gładko łączyła się z końcem, i rozłóż równo na obie strony.",
        image: { src: img("hat-bot-thu-hai-o-vung-chiu-luc"), alt: "Różowy akrylowy koniec już rozprowadzony na formie, druga kulka leży pośrodku paznokcia, a pędzelek dotyka części przy końcu", caption: "Kulka druga idzie pośrodku paznokcia i buduje apex." },
      },
      {
        name: "Kulka trzecia: przy skórkach",
        text: "Trzecia kulka jest mniejsza i idzie przy skórkach. Rozprowadź ją bardzo cienko, coraz cieniej ku skórze, i zostaw szczelinę cienką jak włos. Akryl nigdy nie może dotykać skóry; jeśli dotknie, zdejmij go od razu czubkiem pędzelka lub drewnianym patyczkiem, póki jest miękki. Na koniec lekko przeciągnij po całej powierzchni od skórek do końca.",
        image: { src: img("hat-bot-thu-ba-mong-gan-chan-mong"), alt: "Czubek małego pędzelka rozprowadza bardzo cienką warstwę różowego akrylu przy skórkach, między akrylem a skórą wciąż zostaje cienka szczelina" },
      },
      {
        name: "Poczekaj, zdejmij formę i sprawdź",
        text: "Czas wiązania zależy od marki, zwykle to tylko kilka minut. Lekko stuknij rączką pędzelka o paznokieć: suche, wyraźne kliknięcie oznacza, że akryl związał. Zdejmuj formę delikatnie, ściągając ją w dół, a nie odginając w górę. Przed piłowaniem spójrz z boku (cienko przy skórkach, najwyżej nad strefą stresu, cieniej ku końcowi), od czoła (równy łuk C) i z góry (proste boki, wyważony koniec).",
        image: { src: img("mong-bot-da-cung-sau-khi-thao-form"), alt: "Naturalne różowe przedłużenie akrylowe o kształcie squoval, powierzchnia wciąż matowa i niespiłowana, boki proste i równoległe", caption: "Po zdjęciu formy: matowa powierzchnia, proste boki i żadnego akrylu na skórze." },
      },
      {
        name: "Końcowe piłowanie",
        text: "Przy włączonym odciągu i w maseczce piłuj lekką ręką. Nadaj kształt końcowi, wyprostuj boki, potem równo wygładź powierzchnię, zachowując apex. Przy skórkach spiłuj akryl naprawdę cienko, żeby wtapiał się w naturalną płytkę, ale nie wchodź w naturalną płytkę. Przejedź drobną polerką, zmieć pył pędzelkiem zamiast go zdmuchiwać i odtłuść.",
        image: { src: img("dua-canh-ben-mong-bot-cho-thang"), alt: "Szary pilnik przyłożony wzdłuż boku kwadratowego różowego paznokcia akrylowego, czarne rękawiczki stylistki są oprószone pyłem" },
      },
      {
        name: "Top albo kolor, potem oliwka",
        text: "Na naturalny efekt wystarczy jeden błyszczący top. Na kolor nałóż go na wierzch, cienko i równo, tak jak przy hybrydzie. Potem nałóż kroplę oliwki wokół każdego paznokcia, delikatnie ją wmasuj, daj rady po zabiegu i umów uzupełnianie.",
      },
    ],
  },
  faq: [
    {
      q: "Gdzie idą trzy kulki w akrylu?",
      a: "Kulka pierwsza idzie na formę tuż przed naturalnym wolnym brzegiem, żeby stworzyć długość i kształt końca. Kulka druga idzie pośrodku paznokcia, na strefę stresu, żeby zbudować apex. Kulka trzecia jest mniejsza, idzie przy skórkach i jest rozprowadzona bardzo cienko, bez dotykania skóry.",
    },
    {
      q: "Jak prawidłowo nabrać kulkę akrylu?",
      a: "Zanurz pędzelek w płynie, żeby równomiernie nasiąkł, lekko wytrzyj go o brzeg naczynia, potem dotknij czubkiem pudru i przytrzymaj chwilę, aż utworzy się okrągła kulka. Dobra kulka jest wilgotna, błyszcząca i okrągła, nie ścieka i nie kruszy się. Początkujący powinni nabierać małe kulki, które łatwiej kontrolować.",
    },
    {
      q: "Skąd wiedzieć, że akryl wystarczająco związał, żeby zdjąć formę?",
      a: "Poczekaj czas podany przez producenta, zwykle kilka minut, a potem lekko stuknij rączką pędzelka o paznokieć. Suche, wyraźne kliknięcie oznacza, że akryl związał. Zdjęcie formy, gdy akryl jest jeszcze miękki, wygina koniec paznokcia.",
    },
    {
      q: "Czym czyścić pędzelek do akrylu?",
      a: "Płynem tej samej marki. Nie używaj acetonu, bo wysusza i niszczy włosie. Potem wytrzyj pędzelek, uformuj go z powrotem w czubek i przechowuj płasko albo tak, jak zaleca producent.",
    },
    {
      q: "Czy akryl można nakładać na tipsy zamiast na formy?",
      a: "Lekcja pracuje na formach: forma leży ciasno pod wolnym brzegiem, a akryl buduje się na wierzchu. Przy tipsach przyklej tips idealnie dopasowany do szerokości paznokcia, skróć go i spiłuj łączenie na cienko, zanim nałożysz akryl. Kolejne kroki są takie same.",
    },
    {
      q: "Co zrobić, gdy akryl dostanie się na skórę?",
      a: "Zdejmij go od razu czubkiem pędzelka lub drewnianym patyczkiem, póki jest miękki. Płyn i niezwiązany akryl nie mogą zostać na skórze, bo to przyczyna uczulenia, a także miejsce, w którym akryl odspoi się najpierw.",
    },
  ],
  related: ["dap-bot-hieu-dung", "noi-mong-form", "fill-mong", "builder-gel"],
};

export default article;
