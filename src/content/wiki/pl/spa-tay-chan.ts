import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-tay-chan/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "manicure-spa-krok-po-kroku",
  lesson: "spa-tay-chan",
  category: "spa",
  title: "Manicure spa krok po kroku: 14 etapów pedicure i manicure z moczeniem, peelingiem, masażem i parafiną",
  metaTitle: "Manicure spa krok po kroku: 14 etapów z parafiną",
  metaDescription:
    "Manicure spa krok po kroku wraz z pedicure: wanienka z wkładem, moczenie, peeling, skórki, pięty, masaż stóp, maska, masaż dłoni, parafina i mycie wanienki.",
  keyword: "manicure spa krok po kroku",
  keywords: [
    "pedicure spa krok po kroku",
    "parafina na dłonie krok po kroku",
    "jak zrobić masaż stóp",
    "masaż dłoni technika",
    "jak wygładzić pięty tarką",
    "jak długo moczyć stopy przed pedicure",
  ],
  excerpt: "Zabieg spa na stopy, a po nim na dłonie z parafiną, krok po kroku i bez lakieru. Z liczbami, które trzeba zapamiętać, i sześcioma częstymi błędami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-cham-soc-tay-cho-khach-ben-cua-so"),
    alt: "Kosmetyczka siedzi przy małym stoliku obok łukowego okna i trzyma dłoń klientki w białym szlafroku, która siedzi w fotelu z bosymi stopami na kamiennej podłodze",
  },
  takeaways: [
    "Cała wizyta trwa zwykle **od 45 minut do godziny**, zależnie od zabiegu, i bez lakieru.",
    "Nowa jednorazowa wkładka w wanience do stóp; metalowe narzędzia do pedicure wciąż zamknięte w woreczku sterylizacyjnym, otwierane przy klientce; nowy jednorazowy pilnik i polerka dla każdej klientki.",
    "Moczenie stóp przez około pięć do dziesięciu minut w ciepłej wodzie, sprawdzonej na własnym nadgarstku. Dobrze osusz stopy, także między palcami.",
    "Pięty: **piłuj trochę, czuj dużo**. Wystarczy gładkość, bez ostrzy, a jeśli klientka czuje pieczenie, poszło się za daleko.",
    "Parafina trafia do osobnej miseczki, jest nakładana pędzlem i zostaje na około dziesięć minut, jak podaje producent. Jeśli klientce wydaje się za gorąca, przerwij i od razu ją zdejmij.",
  ],
  intro: [
    "Manicure spa krok po kroku, tak jak uczymy go tutaj, ma dwie połowy: zabieg na stopy, a potem zabieg na dłonie z parafiną. Na żadnym etapie nie ma lakieru. Cała wizyta trwa zwykle od czterdziestu pięciu minut do godziny, zależnie od zabiegu w twoim salonie, a obie połowy zachodzą na siebie: gdy stopy klientki odpoczywają pod maską, przechodzisz do jej dłoni.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Zabiegi spa na dłonie i stopy krok po kroku” z kursu Spa i pielęgnacja skóry. Po lekturze wykonasz całą wizytę w czternastu etapach, od założenia wkładki do wanienki po wyszorowanie wanienki po wyjściu klientki. Czas i kosmetyki zależą od zabiegu w twoim salonie i od instrukcji producenta.",
  ],
  sections: [
    {
      id: "zanim-stopy-trafia-do-wanienki",
      title: "Zanim stopy trafią do wanienki",
      blocks: [
        { p: "Trzy rzeczy robi się, zanim nalejesz wodę: w wanience jest nowa wkładka, narzędzia są gotowe i znasz stan zdrowia klientki. Pytanie o cukrzycę i krążenie kształtuje całą wizytę, bo u takich klientek woda ma być tylko letnia, moczenie krótsze i nie ma gorącej parafiny." },
        { p: "Dwa małe dodatkowe pytania sprawiają, że wizyta jest przyjemniejsza: jaki zapach klientka lubi i czy woli rozmawiać, czy odpoczywać." },
        { note: "Otwórz metalowe narzędzia do pedicure z woreczka sterylizacyjnego na oczach klientki. Widok ją uspokaja i nie musisz niczego tłumaczyć.", kind: "tip", title: "Z praktyki zawodowej" },
        { p: "Dlaczego wanienkę z wkładką i tak trzeba szorować, jakie objawy na stopach oznaczają brak zabiegu i jak dbać o klientki z cukrzycą, wyjaśnia artykuł [Na czym polega pedicure spa](lesson:spa-tay-chan-hieu-dung)." },
      ],
    },
    {
      id: "liczby-do-zapamietania-jak-dlugo-moczyc-i-jak-dlugo-trzymac",
      title: "Liczby do zapamiętania: jak długo moczyć i jak długo trzymać parafinę",
      blocks: [
        {
          table: {
            head: ["Etap", "Czas", "Uwaga"],
            rows: [
              ["Cała wizyta", "Około 45 minut do godziny", "Zależy od zabiegu w salonie"],
              ["Moczenie stóp", "Około 5–10 minut", "Zgodnie z zabiegiem; woda ciepła, nie gorąca"],
              ["Maska na stopy", "Około 10 minut", "Jak podaje producent"],
              ["Moczenie opuszków palców", "Kilka minut", "Miska z ciepłą wodą"],
              ["Parafina na dłonie", "Około 10 minut", "Jak podaje producent; jeśli wydaje się za gorąca, od razu przerwij"],
            ],
          },
        },
        { p: "To zwykłe wartości z lekcji. Właściwe wartości dla twojego salonu znajdziesz w opisie zabiegu w salonie i na etykietach produktów." },
      ],
    },
    {
      id: "szesc-czestych-bledow-w-pedicure-i-manicure-spa",
      title: "Sześć częstych błędów w pedicure i manicure spa",
      blocks: [
        {
          table: {
            head: ["Błąd", "Zrób zamiast tego"],
            rows: [
              ["Zbyt gorąca woda do moczenia", "Ciepła woda, najpierw sprawdzona na własnym nadgarstku"],
              ["Zbyt długie moczenie", "Około pięciu do dziesięciu minut, zgodnie z zabiegiem"],
              ["Piłowanie pięt, aż klientka poczuje pieczenie", "Kilka lekkich pociągnięć, sprawdzenie dotykiem, stop, gdy jest gładko"],
              ["Wcinanie się w żywą skórę wokół paznokcia", "Tylko delikatne odsunięcie po zmiękczeniu"],
              ["Ponowne użycie pilnika poprzedniej klientki", "Pilniki i polerki są jednorazowe: nowy zestaw dla każdej klientki"],
              ["Zapomnienie o osuszeniu między palcami", "Osusz między każdym palcem, bo wilgotna skóra tam jest właśnie tym, co lubi grzyb"],
            ],
          },
        },
        { p: "Unikaj tych sześciu błędów, a klientka poczuje, że zabieg jest czysty i bezpieczny." },
      ],
    },
    {
      id: "czyszczenie-wanienki-i-narzedzi-po-kazdej-klientce-i-na-koni",
      title: "Czyszczenie wanienki i narzędzi po każdej klientce i na koniec dnia",
      blocks: [
        { p: "Kolejność dla wanienki jest zawsze taka sama: zdejmij wkładkę, umyj mydłem i szczotką, spłucz, a potem dezynfekuj przez pełny czas działania podany na etykiecie. Metalowe narzędzia czyści się, a potem sterylizuje, według rutyny z lekcji [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu). Na koniec dnia czyść dokładniej, zwłaszcza wanienkę z hydromasażem, zgodnie z instrukcją producenta." },
        { note: "Zasady higieny podano tu na przykładzie [wytycznych miasta Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf), według których narzędzia do pedicure zawsze się sterylizuje i przechowuje osobno. Przepisy różnią się w zależności od kraju. Bez ostrzy, jeśli nie masz przeszkolenia i nie wolno ci ich używać. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Przepisy różnią się w zależności od miejsca" },
      ],
    },
    {
      id: "zalecenia-dla-klientki-i-notatki-na-nastepny-raz",
      title: "Zalecenia dla klientki i notatki na następny raz",
      blocks: [
        {
          ul: [
            "Codziennie nawilżaj dłonie i stopy.",
            "Głębokie lub bolesne pęknięcia na piętach albo wrastający paznokieć: zgłoś się do podologa.",
          ],
        },
        { p: "W VaraaAi w notatkach wewnętrznych przy klientce na [liście klientów](lesson:khach-hang) zapisujesz, jak wyglądała skóra, jaki nacisk lubi i jakich kosmetyków użyto. Gdy [dodajesz usługę](lesson:dich-vu) na stronie rezerwacji, ustaw taką długość, żeby został czas na wyszorowanie wanienki po wyjściu klientki." },
      ],
    },
  ],
  howTo: {
    title: "Manicure i pedicure spa: etapy po kolei",
    id: "manicure-i-pedicure-spa-etapy-po-kolei",
    after: "zanim-stopy-trafia-do-wanienki",
    lead: "Czternaście etapów idzie w kolejności z filmu w lekcji: najpierw stopy, potem dłonie, gdy stopy odpoczywają pod maską, a na końcu kończysz oba zabiegi.",
    supplies: [
      "Wanienka do stóp i jednorazowe wkładki; mała miska do moczenia opuszków palców",
      "Metalowe narzędzia do pedicure, wysterylizowane i wciąż w zamkniętym woreczku",
      "Jednorazowe pilniki i polerki oraz tarka do stóp",
      "Drobny peeling, preparat zmiękczający skórki, krem do masażu, krem nawilżający",
      "Maska do stóp, cienka folia i ciepłe ręczniki, jeśli zabieg je obejmuje",
      "Parafina, osobna miseczka, pędzel, cienkie foliowe woreczki i frotowe rękawiczki",
      "Rękawiczki, czyste ręczniki, poduszka",
    ],
    steps: [
      {
        name: "Przygotuj fotel, wanienkę i narzędzia",
        text: "Zdezynfekuj fotel, stolik i poduszkę, a potem załóż nową wkładkę do wanienki na stopy. Metalowe narzędzia do pedicure muszą być już wysterylizowane, wciąż w zamkniętym woreczku, i otwierane przy klientce. Pilniki i polerki są jednorazowe: nowy zestaw dla każdej klientki.",
      },
      {
        name: "Zapytaj klientkę i nalej wodę",
        text: "Zapytaj, czy ma cukrzycę, słabe krążenie, alergie lub jakiekolwiek rany; zapytaj też, jaki zapach lubi i czy woli rozmawiać, czy odpoczywać. Napełnij wanienkę z wkładką ciepłą wodą i sprawdź ją na własnym nadgarstku: ciepła, przyjemna, nie gorąca. U klientki z cukrzycą zachowaj jeszcze większą ostrożność.",
      },
      {
        name: "Obejrzyj stopy, a potem namocz",
        text: "Umyj ręce i załóż rękawiczki. Dokładnie obejrzyj stopy, podeszwy i przestrzenie między palcami. Łuszcząca się lub popękana skóra między palcami, grube przebarwione paznokcie albo rana oznaczają, że omijasz to miejsce i proponujesz wizytę u lekarza. Jeśli wszystko jest w porządku, zaproś klientkę, żeby włożyła stopy do wanienki i moczyła je przez około pięć do dziesięciu minut, zgodnie z zabiegiem.",
        image: { src: img("ngam-chan-trong-bon-lot-tui-nuoc-am"), alt: "Dwie stopy klientki moczą się w białej porcelanowej wanience z przezroczystą wkładką, na ciepłej wodzie unosi się kilka białych płatków, a wanienka stoi na białym ręczniku", caption: "Wanienka z wkładką, ciepła woda, około pięciu do dziesięciu minut." },
      },
      {
        name: "Zrób peeling stóp",
        text: "Wyjmij jedną stopę na ręcznik. Wmasuj peeling delikatnymi kółkami od palców przez wierzch stopy do kostki, ze szczególną uwagą na pięty. Używaj tylko drobnego peelingu, na przykład cukrowego lub z drobnej soli, bo duże, ostre drobinki łatwo rysują skórę; omijaj każde miejsce z uszkodzoną skórą. Spłucz w wanience, osusz, a potem zrób drugą stopę.",
        image: { src: img("tay-da-chet-ban-chan-xoa-vong-nhe"), alt: "Kosmetyczka w czarnych rękawiczkach podtrzymuje stopę klientki na białym ręczniku i wmasowuje peeling w wierzch stopy, a obok stoi słoiczek z kosmetykiem" },
      },
      {
        name: "Zadbaj o skórki przy paznokciach stóp",
        text: "Osusz stopy, także między palcami. Nałóż preparat zmiękczający skórki, odczekaj tyle, ile podaje producent, a potem delikatnie odsuń skórki wysterylizowanym kopytkiem. Nigdy nie tnij żywej skóry. Jeśli paznokcie są długie, skróć je prosto i lekko zmiękcz rogi pilnikiem, jak w artykule [Manicure i pedicure krok po kroku](lesson:cham-soc-mong-co-ban).",
      },
      {
        name: "Wygładź pięty",
        text: "Używaj tarki do stóp lekko i równomiernie, według instrukcji producenta. Wykonaj kilka pociągnięć, sprawdź skórę dotykiem i kontynuuj tylko w razie potrzeby: piłuj trochę, czuj dużo. Wystarczy gładkość; nie trzeba usuwać całego zrogowaciałego naskórka, a ostrzy się nie używa. Jeśli klientka czuje pieczenie, poszło się za daleko.",
        image: { src: img("cha-got-chan-bang-ban-cha-nhe-tay"), alt: "Dłoń w czarnej rękawiczce przykłada tarkę do stóp do pięty klientki, a druga dłoń podtrzymuje stopę na kremowym ręczniku", caption: "Piłuj lekko i równomiernie, po kilku pociągnięciach zatrzymaj się i sprawdź dotykiem." },
      },
      {
        name: "Zrób masaż stóp",
        text: "Nałóż krem do masażu. Wykonuj długie pociągnięcia od palców do kostki i łydki, w stronę serca. Kciukami rysuj małe kółka wzdłuż podeszwy, a potem delikatnie głaszcz każdy palec. Zapytaj, czy nacisk jest dobry, i nigdy nie uciskaj żylaków. Każdą stopę zakończ kilkoma długimi pociągnięciami, zwalniając, a potem owiń ją ciepłym ręcznikiem, żeby klientce nie zrobiło się zimno.",
        image: { src: img("massage-ban-chan-vuot-ve-phia-tim"), alt: "Dwie dłonie w czarnych rękawiczkach trzymają stopę klientki leżącą na kremowym ręczniku, jedna na wierzchu stopy, druga pod piętą, w trakcie pociągnięcia" },
      },
      {
        name: "Nałóż maskę na stopy, jeśli zabieg ją obejmuje",
        text: "Nałóż warstwę maski, owiń stopy cienką folią, a potem ciepłymi ręcznikami, na około dziesięć minut, jak podaje producent. Gdy klientka odpoczywa, przejdź do jej dłoni.",
        image: { src: img("u-mat-na-chan-boc-mang-va-khan-am"), alt: "Obie stopy klientki są owinięte cienką przezroczystą folią, a kosmetyczka owija każdą stopę leżącą na poduszce ciepłym białym ręcznikiem", caption: "Cienka folia i ciepłe ręczniki; stopy odpoczywają, a ty pracujesz przy dłoniach." },
      },
      {
        name: "Namocz i zrób peeling dłoni",
        text: "Namocz opuszki palców w misce z ciepłą wodą na kilka minut, a potem osusz. Peeling rób lżej niż na stopach, bo skóra dłoni jest cieńsza. Potem delikatnie odsuń skórki, tak jak przy stopach.",
        image: { src: img("ngam-dau-ngon-tay-trong-bat-nuoc-am"), alt: "Opuszki palców klientki moczą się w małej białej porcelanowej misce z ciepłą wodą na kamiennym stole, druga dłoń leży na kremowym ręczniku, a kosmetyczka siedzi naprzeciwko" },
      },
      {
        name: "Zrób masaż dłoni",
        text: "Zdejmij rękawiczki i umyj ręce. Głaszcz obiema kciukami wierzch dłoni, od knykci w stronę nadgarstka. Rób delikatne kółka na dłoni, a potem głaszcz każdy palec od nasady do czubka. Nacisk umiarkowany, ruchy wolne i równe. Zakończ kilkoma długimi pociągnięciami od wierzchu dłoni w górę przedramienia, zwalniając.",
        image: { src: img("massage-mu-ban-tay-bang-hai-ngon-cai"), alt: "Kosmetyczka trzyma obiema rękami dłoń klientki na kremowym ręczniku, dwoma kciukami głaszcząc wierzch dłoni, a klientka odpoczywa w tle" },
      },
      {
        name: "Nałóż parafinę pędzlem i daj dłoniom odpocząć",
        text: "Sprawdź temperaturę zgodnie z zaleceniem producenta, a potem przetestuj ją na własnym nadgarstku; używaj tylko na nieuszkodzonej skórze. Wyjmij parafinę do osobnej miseczki i nigdy nie zanurzaj dłoni klientki we wspólnym podgrzewaczu. Nałóż pędzlem kilka warstw na wierzch i wnętrze dłoni, przykryj cienkim woreczkiem, załóż frotową rękawiczkę i zostaw na około dziesięć minut, jak podaje producent. Jeśli klientce wydaje się za gorąca, przerwij i od razu ją zdejmij.",
        image: { src: img("u-paraffin-tay-boc-tui-va-bao-tay-bong"), alt: "Obie dłonie klientki leżą na kremowym ręczniku, jedna w cienkim przezroczystym woreczku, a druga już w kremowej frotowej rękawiczce, którą kosmetyczka poprawia", caption: "Po parafinie przychodzi cienki woreczek, a potem frotowa rękawiczka, która zatrzymuje ciepło." },
      },
      {
        name: "Zdejmij parafinę i nałóż krem nawilżający",
        text: "Zdejmij rękawiczkę i ściągnij parafinę w jednym kawałku. Zużytą parafinę wyrzuca się. Nałóż krem do rąk delikatnymi ruchami. Potem odwiń stopy, zetrzyj maskę i nałóż krem do stóp. Rzuć ostatnie spojrzenie na skórę dłoni i stóp w poszukiwaniu zaczerwienienia lub bolesności.",
        image: { src: img("boc-lop-paraffin-khoi-ban-tay"), alt: "Kosmetyczka ściąga w jednym kawałku mleczno-białą warstwę parafiny z wierzchu dłoni klientki, a dłoń leży na kamiennym stole" },
      },
      {
        name: "Podaj zalecenia i zrób notatki",
        text: "Poradź klientce, żeby codziennie nawilżała dłonie i stopy. Głębokie lub bolesne pęknięcia na piętach albo wrastający paznokieć powinien zobaczyć podolog. Zanotuj w notatkach klientki, jak wyglądała skóra, jaki nacisk lubi i jakich kosmetyków użyto.",
      },
      {
        name: "Posprzątaj",
        text: "Zdejmij wkładkę, umyj wanienkę mydłem i szczotką, spłucz, a potem dezynfekuj przez pełny czas działania podany na etykiecie. Metalowe narzędzia czyści się, a potem sterylizuje. Ręczniki wrzuć do zamykanego kosza na pranie. Przetrzyj fotel i [umyj ręce](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Jakie są etapy manicure i pedicure spa?",
      a: "Stopy: przygotowanie wanienki z wkładką, pytania o zdrowie, oględziny stóp, moczenie, peeling, zadbanie o skórki, wygładzenie pięt, masaż i maska, jeśli jest w zabiegu. Dłonie: moczenie opuszków, lekki peeling, masaż i parafina. Wizytę kończą krem nawilżający, zalecenia i sprzątanie, a lakieru nie ma.",
    },
    {
      q: "Ile trwa manicure i pedicure spa?",
      a: "Zwykle około czterdziestu pięciu minut do godziny, zależnie od zabiegu w salonie. W tym czasie stopy moczą się około pięciu do dziesięciu minut, a maska na stopy i parafina na dłonie trwają po około dziesięć minut, jak podaje producent.",
    },
    {
      q: "Jak zrobić parafinę na dłonie w salonie?",
      a: "Sprawdź temperaturę zgodnie z zaleceniem producenta i przetestuj ją na własnym nadgarstku, tylko na nieuszkodzonej skórze. Wyjmij parafinę do osobnej miseczki, nałóż pędzlem kilka warstw na wierzch i wnętrze dłoni, przykryj cienkim woreczkiem i frotową rękawiczką i zostaw na około dziesięć minut. Potem ściągnij ją w jednym kawałku, wyrzuć zużytą parafinę i nałóż krem nawilżający.",
    },
    {
      q: "Jak piłować pięty, żeby ich nie podrażnić?",
      a: "Używaj tarki do stóp lekko i równomiernie, po kilka pociągnięć, a potem zatrzymaj się i sprawdź skórę dotykiem. Wystarczą gładkie pięty; nie trzeba usuwać całego zrogowaciałego naskórka i nie używa się ostrzy. Jeśli klientka czuje pieczenie, poszło się za daleko.",
    },
    {
      q: "W którą stronę wykonuje się pociągnięcia w masażu stóp?",
      a: "Długie pociągnięcia biegną od palców do kostki i łydki, w stronę serca. Kciuki rysują małe kółka wzdłuż podeszwy, a potem delikatnie głaszcze się każdy palec. Nigdy nie uciskaj żylaków i pytaj klientkę, czy nacisk jest dobry.",
    },
    {
      q: "Dlaczego po moczeniu trzeba osuszyć stopy między palcami?",
      a: "Wilgotna skóra między palcami jest właśnie tym, co lubi grzyb. Po moczeniu i po zmyciu peelingu stopy trzeba dokładnie osuszyć, między każdym palcem, zanim przejdzie się do następnych etapów.",
    },
  ],
  related: ["spa-tay-chan-hieu-dung", "cham-soc-mong-co-ban", "spa-massage-body", "ve-sinh-dung-cu"],
};

export default article;
