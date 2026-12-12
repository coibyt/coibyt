import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-facial-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "na-czym-polega-oczyszczanie-twarzy",
  lesson: "spa-facial-hieu-dung",
  category: "spa",
  title: "Na czym polega oczyszczanie twarzy? Kolejność etapów zabiegu w salonie i sens każdego z nich",
  metaTitle: "Na czym polega oczyszczanie twarzy? Etapy i ich sens",
  metaDescription:
    "Na czym polega oczyszczanie twarzy i co obejmuje: po co dwa razy myć skórę, czym grozi zbyt mocny peeling, kiedy pominąć parę i kiedy ekstrakcja jest bezpieczna.",
  keyword: "na czym polega oczyszczanie twarzy",
  keywords: [
    "co obejmuje oczyszczanie twarzy u kosmetyczki",
    "etapy oczyszczania twarzy po kolei",
    "podwójne oczyszczanie twarzy",
    "przesuszona skóra po zbyt mocnym peelingu",
    "para na twarz przy cerze naczynkowej",
    "czy ekstrakcja zaskórników jest bezpieczna",
    "podstawowy zabieg na twarz",
  ],
  excerpt: "Zabieg na twarz idzie od oczyszczenia, przez udrożnienie skóry, do odżywienia i ochrony. Gdy wiesz, po co jest każdy etap, wiesz też, kiedy go wykonać, kiedy pominąć i jak delikatnie działać.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-spa-tu-van-cham-soc-da-mat-cho-khach"),
    alt: "Kosmetyczka w kremowej tunice wskazuje tackę z trzema kosmetykami do pielęgnacji skóry, a klientka w białym szlafroku siedzi na leżance i uważnie słucha",
  },
  takeaways: [
    "Podstawowy zabieg na twarz ma stałą kolejność: **oczyszczanie**, peeling, ogrzanie skóry, ekstrakcja w razie potrzeby, maska i masaż, tonik, krem nawilżający, a w ciągu dnia krem z filtrem.",
    "Jeśli klientka ma makijaż, oczyszczaj skórę dwa razy: najpierw płynem do demakijażu, potem preparatem myjącym dobranym do jej typu skóry.",
    "Peeling dobieraj do typu skóry i trzymaj się czasu podanego przez producenta. **Zbyt mocny peeling** uszkadza barierę ochronną skóry, której odbudowa może trwać tygodnie.",
    "Skóra bardzo wrażliwa lub zaczerwieniona albo z widocznymi naczynkami: pomiń parę albo użyj tylko chłodnego, wilgotnego ręcznika.",
    "Ekstrakcja tylko po przeszkoleniu i tylko wtedy, gdy pozwalają na to lokalne przepisy; ekstraktory trzeba **wysterylizować** po każdej klientce.",
  ],
  intro: [
    "Na czym polega oczyszczanie twarzy? Większość osób odpowie od razu: mycie, maska, krem. Pełniejsza odpowiedź brzmi tak: to zabieg pielęgnacyjny w salonie o stałej kolejności, od oczyszczenia, przez udrożnienie skóry, po jej odżywienie i ochronę. Każdy etap ma swój powód, a kolejność też.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Podstawowy zabieg na twarz: zrozum go, żeby skóra była czysta i zdrowa” z kursu Spa i pielęgnacja skóry, czyli na części teoretycznej tego tematu. Nie uczy ruchów dłoni. Wyjaśnia, dlaczego każdy etap stoi tam, gdzie stoi, żeby było jasne, kiedy go wykonać, kiedy pominąć i jak delikatnie działać. Praktyczną rutynę opisuje artykuł [Oczyszczanie twarzy krok po kroku](lesson:spa-facial).",
  ],
  sections: [
    {
      id: "etapy-podstawowego-zabiegu-na-twarz-po-kolei",
      title: "Etapy podstawowego zabiegu na twarz po kolei",
      blocks: [
        { p: "Podstawowy zabieg nie wymaga wielu kosmetyków. Wymaga właściwej kolejności: najpierw oczyścić, potem udrożnić, dopiero na końcu odżywić i ochronić. Zmień kolejność, a następny etap traci sens. Krem nałożony na skórę, która nie jest czysta, leży na warstwie resztek." },
        {
          table: {
            head: ["Etap", "Po co jest", "Pamiętaj"],
            rows: [
              ["Oczyszczanie", "Usunąć makijaż i filtr, a potem oczyścić samą skórę", "Dwa razy, jeśli klientka ma makijaż"],
              ["Peeling", "Usunąć martwe komórki, żeby skóra była jaśniejsza i gładsza", "Dobierz do typu skóry, trzymaj się czasu producenta"],
              ["Ogrzanie skóry", "Komfort, miększa skóra, łatwiejsze oczyszczanie", "Ciepły ręcznik lub para; przy zaczerwienionej skórze pomiń"],
              ["Ekstrakcja, jeśli potrzeba", "Usunąć kilka małych zaskórników", "Tylko po przeszkoleniu i jeśli pozwalają na to lokalne przepisy"],
              ["Maska i masaż", "Pielęgnacja dopasowana do typu skóry, relaks dla klientki", "W jednych salonach masuje się przed maską, w innych po niej"],
              ["Tonik, krem nawilżający", "Zatrzymać wodę, chronić barierę ochronną skóry", "Krem odpowiedni do typu skóry"],
              ["Krem z filtrem", "Chronić skórę, gdy klientka wyjdzie na zewnątrz", "Ostatni etap rano lub w ciągu dnia"],
            ],
          },
        },
        { p: "Przed tym wszystkim jest analiza skóry. To typ skóry i jej stan w danym dniu decydują, jakich kosmetyków użyjesz i które etapy pominiesz. Jak ją wykonać, opisuje lekcja [Jak wykonać analizę skóry](lesson:spa-soi-da)." },
      ],
    },
    {
      id: "podwojne-oczyszczanie-twarzy-po-co-myc-skore-jeszcze-raz-po",
      title: "Podwójne oczyszczanie twarzy: po co myć skórę jeszcze raz po demakijażu",
      blocks: [
        { p: "Oczyszczanie to fundament każdego kolejnego etapu. U klientki z makijażem kosmetyczka oczyszcza skórę dwa razy i każde mycie ma swoje zadanie." },
        {
          ul: [
            "**Pierwsze mycie, demakijaż.** Zdejmuje makijaż i filtr, które leżą na powierzchni.",
            "**Drugie mycie, preparat dobrany do typu skóry.** Dopiero teraz czyści się samą skórę.",
          ],
        },
        { p: "Pominiesz drugie mycie, a wszystko, co nałożysz potem, od peelingu po krem, będzie leżeć na warstwie resztek." },
        { h3: "Oczy i usta" },
        { p: "Skóra wokół oczu i ust jest bardzo cienka, więc nigdy się jej nie pociera. Połóż nasączony wacik na zamkniętej powiece, przytrzymaj go kilka sekund, żeby tusz zmiękł, a potem delikatnie zbierz makijaż. Żaden produkt nie może dostać się do oczu." },
        { img: { src: img("tay-trang-mat-bang-bong-truoc-khi-facial"), alt: "Dłoń kosmetyczki przykłada okrągły wacik do zamkniętego oka klientki w białej opasce, leżącej na leżance", caption: "Przytrzymaj wacik na oku kilka sekund, żeby tusz zmiękł, a potem zbierz makijaż bez pocierania." } },
      ],
    },
    {
      id: "peeling-dobrany-do-typu-skory-i-jak-wyglada-skora-po-zbyt-mo",
      title: "Peeling dobrany do typu skóry i jak wygląda skóra po zbyt mocnym peelingu",
      blocks: [
        { p: "Peeling usuwa warstwę martwych komórek z powierzchni, dzięki czemu skóra jest jaśniejsza i gładsza. W salonach używa się najczęściej trzech rodzajów, a wybór zależy od skóry, którą masz przed sobą." },
        {
          table: {
            head: ["Rodzaj peelingu", "Jaka skóra i jak"],
            rows: [
              ["Enzymatyczny", "Łagodny; zwykle odpowiedni dla skóry wrażliwej lub cienkiej"],
              ["Łagodny kwasowy", "Grubsza, bardziej tłusta skóra zwykle dobrze go znosi"],
              ["Z drobinkami (scrub)", "Drobinki muszą być bardzo drobne, a wmasowywanie bardzo delikatne"],
            ],
          },
        },
        { p: "Niezależnie od rodzaju zostaw go na czas podany przez producenta. Trzymanie dłużej „dla pewności” nie sprawi, że skóra będzie czystsza." },
        { img: { src: img("thoa-tay-da-chet-bang-co-va-dong-ho-cat"), alt: "Kosmetyczka nakłada pędzlem cienką warstwę przezroczystego preparatu na policzek klientki, która ma oczy zakryte dwoma wacikami; na wózku stoi klepsydra", caption: "Cienka warstwa nałożona pędzlem, oczy zakryte i dokładnie zachowany czas producenta." } },
        { h3: "Zbyt mocny peeling: dziś gładka skóra, za kilka dni czerwona i obolała" },
        { p: "To zdarza się bardzo często. Skóra wygląda na szorstką, więc kosmetyczka złuszcza ją bardzo dokładnie, kilka razy, na wierzch kwasów albo retinoidów, których klientka używa w domu. Tego dnia skóra jest gładka i promienna. Kilka dni później jest czerwona i obolała, szczypie przy nakładaniu kremu, a czasem łuszczy się płatami. To uszkodzona bariera ochronna skóry, której odbudowa wymaga czasu, czasem kilku tygodni." },
        { note: "Zawsze pytaj, czego klientka używa w domu, zanim wybierzesz peeling. Jeśli stosuje kwasy albo retinoidy, peeling w salonie nakłada się na nie, więc złuszczaj tylko tyle, ile trzeba, i rób to delikatnie.", kind: "warn", title: "Zapytaj, zanim zrobisz peeling" },
      ],
    },
    {
      id: "cieple-reczniki-i-para-do-czego-sluza-i-kiedy-ich-nie-uzywac",
      title: "Ciepłe ręczniki i para: do czego służą i kiedy ich nie używać",
      blocks: [
        { p: "Po peelingu skórę się ogrzewa ciepłym ręcznikiem albo parą. Cel jest prosty: klientka czuje się komfortowo, a skóra jest miększa i łatwiejsza do oczyszczenia. Skoro tylko do tego to służy, ten etap nie musi być gorący ani długi." },
        {
          ul: [
            "**Ciepły ręcznik:** ciepły, nie gorący. Sprawdź go na własnym nadgarstku, zanim trafi na twarz klientki.",
            "**Parownica:** ustawiona dość daleko od twarzy i nie na długo.",
          ],
        },
        { img: { src: img("xong-hoi-da-mat-may-dat-cach-xa"), alt: "Biała parownica do twarzy stoi mniej więcej na długość ramienia od twarzy klientki, cienka mgiełka kieruje się ku niej, a klientka leży z wacikami na oczach, obok stoi kosmetyczka", caption: "Parownica stoi na tyle daleko, że mgiełka ledwo dociera do twarzy, a oczy są zakryte." } },
        { p: "Ciepło sprawia, że wrażliwa, zaczerwieniona skóra czerwieni się jeszcze bardziej. Przy skórze bardzo wrażliwej, zaczerwienionej albo z widocznymi naczynkami pomiń parę albo użyj tylko chłodnego, wilgotnego ręcznika." },
        { img: { src: img("da-nhay-cam-do-ma-khong-nen-xong-hoi"), alt: "Zbliżenie: kobieta w białej opasce z zamkniętymi oczami, z policzkami i bokami nosa zaczerwienionymi i kilkoma widocznymi drobnymi naczynkami", caption: "Zaczerwieniona skóra z widocznymi naczynkami: bez pary, tylko chłodny, wilgotny ręcznik." } },
      ],
    },
    {
      id: "czy-ekstrakcja-zaskornikow-jest-bezpieczna-etap-przy-ktorym",
      title: "Czy ekstrakcja zaskórników jest bezpieczna? Etap, przy którym najłatwiej o szkodę",
      blocks: [
        { p: "Ze wszystkich etapów zabiegu na twarz to ekstrakcja najczęściej zostawia uszkodzenia. Dlatego najpierw obowiązują warunki, a dopiero potem technika: wykonuj ją tylko po przeszkoleniu i tylko wtedy, gdy pozwalają na to przepisy tam, gdzie pracujesz, oraz twój salon. Nawet wtedy metoda pozostaje ostrożna:" },
        {
          ul: [
            "Zawsze noś rękawiczki.",
            "Owiń opuszki palców miękką chusteczką i bardzo delikatnie naciśnij po obu stronach zaskórnika.",
            "Żadnych paznokci, żadnego mocnego ściskania, żadnego wyciskania za wszelką cenę. Jeśli nie wychodzi, zostaw.",
            "Wystarczy kilka małych, w krótkim czasie.",
          ],
        },
        { h3: "Ekstraktory do zaskórników trzeba wysterylizować" },
        { p: "Metalowe ekstraktory do zaskórników i wszystko, co może naruszyć skórę, trzeba umyć i wysterylizować po każdej klientce, a potem przechowywać w zamkniętym woreczku. Przetarcie alkoholem nie wystarczy. [Wytyczne higieniczne miasta Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) mówią wprost, że ekstraktory do zaskórników muszą być sterylizowane. Lancety są jednorazowe i używa się ich tylko tam, gdzie pozwalają na to przepisy. Etapy sterylizacji opisuje lekcja [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
        { img: { src: img("dung-cu-lay-nhan-mun-trong-tui-tiet-trung"), alt: "Marmurowy blat wózka ze stalowym ekstraktorem do zaskórników w zamkniętym woreczku sterylizacyjnym, trzema osobno zapakowanymi lancetami, wacikami, chusteczkami i czarnymi rękawiczkami", caption: "Ekstraktor zostaje w zamkniętym woreczku sterylizacyjnym; lancety są pakowane osobno i używane jednorazowo." } },
        { note: "Jak daleko wolno ci się posunąć w ekstrakcji i czy w ogóle wolno używać lancetów, określają przepisy tam, gdzie pracujesz, a te różnią się w zależności od kraju. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Przepisy różnią się w zależności od kraju" },
      ],
    },
    {
      id: "maska-tonik-krem-nawilzajacy-i-krem-z-filtrem",
      title: "Maska, tonik, krem nawilżający i krem z filtrem",
      blocks: [
        { p: "Gdy skóra jest czysta i udrożniona, czas ją odżywić. Maskę też dobiera się do typu skóry:" },
        {
          table: {
            head: ["Rodzaj maski", "Dla kogo"],
            rows: [
              ["Glinkowa", "Skóra tłusta i zanieczyszczona"],
              ["Kremowa lub żelowa", "Skóra sucha, odwodniona i wrażliwa"],
            ],
          },
        },
        { p: "Nałóż maskę równomiernie pędzlem, omijając oczy, nozdrza i usta, i zostaw na czas podany przez producenta. Przy glince nie dopuść, żeby na suchej skórze zbyt długo zasychała i pękała." },
        { img: { src: img("dap-mat-na-dat-set-bang-co"), alt: "Kosmetyczka nakłada pędzlem jasnozieloną maskę z glinki na twarz klientki, pomijając oczy zakryte wacikami, nozdrza i usta" } },
        { p: "Masaż twarzy pomaga klientce się zrelaksować; w jednych salonach robi się go przed maską, w innych po niej. Ma własny artykuł: [masaż twarzy, wyjaśniony przed rozpoczęciem pracy](lesson:spa-massage-mat-hieu-dung)." },
        { p: "Zabieg kończy tonik, delikatnie przetarty lub wklepany, a potem krem nawilżający odpowiedni do typu skóry, który zatrzymuje wodę i chroni barierę ochronną skóry. Rano lub w ciągu dnia krem z filtrem jest absolutnie ostatnim etapem. To także najbardziej przydatna rada dla klientki: krem z filtrem każdego ranka to bardzo ważny nawyk w domu, zwłaszcza po peelingu." },
      ],
    },
    {
      id: "higiena-proba-uczuleniowa-i-co-zrobic-gdy-skora-zareaguje",
      title: "Higiena, próba uczuleniowa i co zrobić, gdy skóra zareaguje",
      blocks: [
        { p: "Higienę w pielęgnacji skóry łatwo zlekceważyć: nie ma pilników, cążków ani pyłu, które by ją pokazały. Cztery rzeczy są stałe przy każdej klientce:" },
        {
          ul: [
            "Umyj ręce przed każdą klientką.",
            "Krem bierz ze słoiczka czystą szpatułką, nigdy palcami.",
            "Pędzle, miseczki i narzędzia: jednorazowe albo umyte i zdezynfekowane po każdej klientce.",
            "Ręczniki, opaska i pościel: świeże dla każdej klientki.",
          ],
        },
        { img: { src: img("lay-kem-duong-bang-que-sach"), alt: "Kosmetyczka nabiera szpatułką krem z białego słoiczka na marmurowym wózku, a za nią na leżance leży klientka" } },
        { note: "Słoiczek używany przez wiele klientek jest zanieczyszczony dla wszystkich kolejnych po jednym wsadzonym palcu. Zawsze miej na wózku czyste szpatułki.", kind: "tip", title: "Z praktyki zawodowej" },
        { h3: "Nowe produkty testuj na małym fragmencie skóry" },
        { p: "Gdy używasz nowego produktu u klientki, zwłaszcza ze skórą wrażliwą lub z historią alergii, najpierw przetestuj go na małym fragmencie skóry zgodnie z instrukcją producenta. Taka próba nie daje absolutnej pewności, ale zapobiega wielu reakcjom. Więcej na ten temat jest w lekcji [Alergie i substancje chemiczne](lesson:di-ung-hoa-chat)." },
        { img: { src: img("thu-san-pham-tren-vung-da-nho-o-canh-tay"), alt: "Kosmetyczka nakłada patyczkiem kosmetycznym odrobinę kremu na wewnętrzną stronę przedramienia klientki w białym szlafroku, żeby przetestować produkt" } },
        { h3: "Skóra czerwieni się, piecze lub swędzi w trakcie zabiegu" },
        { p: "Sygnały do przerwania to zaczerwienienie, pieczenie, silne swędzenie albo szczypanie, które nie mija. Wtedy postępuj w tej kolejności:" },
        {
          ol: [
            "Natychmiast przestań używać tego produktu.",
            "Delikatnie spłucz chłodną wodą, a potem przyłóż zimny kompres.",
            "Nie nakładaj kolejnego produktu, żeby to naprawić.",
            "Zapisz nazwę produktu, numer partii i to, co się stało.",
          ],
        },
        { img: { src: img("dap-bong-mat-khi-da-mat-bi-do-rat"), alt: "Kosmetyczka przykłada chłodny, wilgotny wacik do zarumienionej kości policzkowej klientki leżącej na leżance, drugą dłonią delikatnie podtrzymując bok twarzy" } },
        { note: "Obrzęk twarzy lub ust albo trudności z oddychaniem to ciężka reakcja: od razu zadzwoń pod numer 112 albo pod numer alarmowy obowiązujący tam, gdzie jesteś. Jak postępować w każdej sytuacji, opisuje lekcja [Incydenty w salonie](lesson:xu-ly-su-co).", kind: "warn", title: "Kiedy wezwać pogotowie" },
        { p: "Notatki sprawiają, że następna wizyta jest bezpieczniejsza. W VaraaAi w notatkach wewnętrznych przy danej klientce na [liście klientów](lesson:khach-hang) zapisujesz, jakich produktów użyto, jaka była reakcja i numer partii, żeby następnym razem tego uniknąć." },
      ],
    },
  ],
  faq: [
    {
      q: "Na czym polega oczyszczanie twarzy i co obejmuje?",
      a: "To zabieg pielęgnacyjny twarzy w salonie lub spa. Podstawowa kolejność to oczyszczanie, peeling, ogrzanie skóry ręcznikiem lub parą, ekstrakcja w razie potrzeby, maska i masaż, tonik, krem nawilżający, a w ciągu dnia krem z filtrem. Zabieg idzie od oczyszczenia, przez udrożnienie, po odżywienie i ochronę skóry.",
    },
    {
      q: "Dlaczego w zabiegu na twarz oczyszcza się skórę dwa razy?",
      a: "Pierwsze mycie usuwa makijaż i filtr. Drugie, preparatem odpowiednim do typu skóry, czyści samą skórę. Bez drugiego mycia produkty nakładane potem po prostu leżą na warstwie resztek.",
    },
    {
      q: "Co się dzieje, gdy zrobi się zbyt mocny peeling skóry?",
      a: "Zbyt mocne złuszczanie, zbyt wiele razy albo na wierzch kwasów lub retinoidów stosowanych w domu może uszkodzić barierę ochronną skóry. Kilka dni później skóra jest czerwona i obolała, szczypie przy nakładaniu kremu, a czasem łuszczy się płatami. Odbudowa wymaga czasu, czasem kilku tygodni.",
    },
    {
      q: "Czy para na twarz jest dobra dla skóry wrażliwej?",
      a: "Nie. Ciepło sprawia, że wrażliwa, zaczerwieniona skóra czerwieni się jeszcze bardziej. Przy skórze bardzo wrażliwej, zaczerwienionej albo z widocznymi naczynkami parę się pomija albo zastępuje chłodnym, wilgotnym ręcznikiem.",
    },
    {
      q: "Czy ekstrakcja zaskórników podczas zabiegu na twarz jest bezpieczna?",
      a: "Ekstrakcja to etap, przy którym najłatwiej o szkodę, jeśli jest źle wykonana. Kosmetyczka musi mieć przeszkolenie i zgodę wynikającą z lokalnych przepisów, nosić rękawiczki, owinąć opuszki palców chusteczką, naciskać bardzo delikatnie i zostawić każdy zaskórnik, który nie wychodzi. Ekstraktory trzeba umyć i wysterylizować po każdej klientce, a przepisy różnią się w zależności od kraju.",
    },
    {
      q: "Co zrobić, gdy w trakcie zabiegu na twarz skóra się czerwieni i piecze?",
      a: "Natychmiast przerwij stosowanie produktu, delikatnie spłucz chłodną wodą i przyłóż zimny kompres. Nie nakładaj kolejnego produktu, żeby to naprawić, i zapisz nazwę produktu oraz numer partii. Jeśli twarz lub usta puchną albo pojawiają się trudności z oddychaniem, zadzwoń pod numer 112 albo pod numer alarmowy obowiązujący tam, gdzie jesteś.",
    },
  ],
  related: ["spa-facial", "spa-soi-da-hieu-dung", "spa-massage-mat-hieu-dung", "di-ung-hoa-chat"],
};

export default article;
