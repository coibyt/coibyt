import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-tay-chan-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "pedicure-spa-na-czym-polega",
  lesson: "spa-tay-chan-hieu-dung",
  category: "spa",
  title: "Pedicure spa: na czym polega? Moczenie, peeling, pięty, parafina i higiena wanienki do stóp",
  metaTitle: "Pedicure spa: na czym polega? Pięty, parafina i higiena",
  metaDescription:
    "Pedicure spa na czym polega i co obejmuje manicure spa: moczenie, peeling, pięty, masaż i parafina, a także higiena wanienki, przeciwwskazania i cukrzyca.",
  keyword: "pedicure spa na czym polega",
  keywords: [
    "pedicure spa co to",
    "manicure spa na czym polega",
    "parafina na dłonie i stopy",
    "jak długo moczyć stopy przed pedicure",
    "czy usuwać zrogowaciały naskórek z pięt",
    "pedicure przy cukrzycy",
    "higiena wanienki do pedicure",
  ],
  excerpt: "Zabieg spa na dłonie i stopy to moczenie, peeling, pielęgnacja skórek, gładsze pięty, masaż i parafina, bez lakieru. Klientka przychodzi odpocząć, a twoje zadanie to dbać o bezpieczeństwo jej stóp.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-ngam-chan-trong-buoi-cham-soc-tay-chan-tai-spa"),
    alt: "Klientka w białym szlafroku siedzi w fotelu i moczy obie stopy w porcelanowej wanience z wkładką, a obok na niskim stołku siedzi kosmetyczka w czarnych rękawiczkach i rozmawia z nią",
  },
  takeaways: [
    "Zabieg spa na dłonie i stopy to moczenie, peeling, pielęgnacja skórek, wygładzanie pięt, masaż i maska lub parafina. **Bez zdobień i bez lakieru hybrydowego.**",
    "Wkładka do wanienki nie zastępuje czyszczenia: po każdej klientce zdejmij wkładkę, wyszoruj wanienkę mydłem i szczotką, spłucz, a potem dezynfekuj przez pełny czas działania.",
    "Przed moczeniem dokładnie obejrzyj stopy, dłonie i przestrzenie między palcami. Jeśli coś wygląda nietypowo, omiń to miejsce i zaproponuj wizytę u lekarza.",
    "Klientki z **cukrzycą** lub słabym krążeniem: tylko letnia woda, krótkie moczenie, bez ostrzy, bez cięcia, bez gorącej parafiny.",
    "Zrogowaciały naskórek na piętach ma być gładki, a nie usunięty. Parafina trafia do osobnej miseczki; dłonie ani stopy klientki nigdy nie trafiają do wspólnego podgrzewacza.",
  ],
  intro: [
    "Pedicure spa na czym polega? To nie jest usługa paznokciowa. Nie ma zdobień ani lakieru hybrydowego. Wizyta to moczenie, peeling, pielęgnacja skórek, wygładzanie pięt i masaż, a potem maska lub parafina; manicure spa robi to samo dla dłoni. Klientka przychodzi odpocząć. Ale stopy to także miejsce, gdzie grzyb i infekcje najłatwiej się roznoszą, gdy higiena szwankuje, więc to, czego klientka nigdy nie widzi, jest najważniejsze.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Zabiegi spa na dłonie i stopy: zrozum je, żeby pracować czysto i bezpiecznie” z kursu Spa i pielęgnacja skóry, czyli na części teoretycznej tego tematu. Po lekturze zrozumiesz, dlaczego wanienkę do stóp trzeba szorować po każdej klientce, kiedy nie wykonywać zabiegu, jak daleko iść z piętami i jak higienicznie używać parafiny. Praktyczną rutynę opisuje artykuł [Manicure spa krok po kroku](lesson:spa-tay-chan).",
  ],
  sections: [
    {
      id: "czym-jest-zabieg-spa-na-dlonie-i-stopy-i-czym-rozni-sie-od-u",
      title: "Czym jest zabieg spa na dłonie i stopy i czym różni się od usługi paznokciowej",
      blocks: [
        { p: "Usługa paznokciowa kończy się pięknym zestawem pomalowanych paznokci. Zabieg spa na dłonie i stopy kończy się czystymi, miękkimi dłońmi i stopami oraz klientką, która odpoczęła. Tempo jest więc zupełnie inne: wolne, ciepłe i ciche. Ciepłe ręczniki, ciepła woda, spokojna muzyka i mało rozmowy, jeśli klientka chce odpocząć." },
        {
          table: {
            head: ["Część", "Do czego służy"],
            rows: [
              ["Moczenie", "Oczyszcza i zmiękcza skórę"],
              ["Peeling", "Usuwa suchą skórę drobnym peelingiem"],
              ["Pielęgnacja skórek", "Czyste, zadbane i odżywione, bez lakieru"],
              ["Wygładzanie pięt", "Gładsze pięty, które zachowują ochronny zrogowaciały naskórek"],
              ["Masaż", "Pomaga klientce się odprężyć"],
              ["Maska lub parafina", "Dodatek zależny od zabiegu; ciepła parafina zmiękcza skórę i zatrzymuje wilgoć"],
            ],
          },
        },
        { p: "Powolna praca nigdy nie oznacza pominięcia etapu higieny. Jeśli klientka chce, żeby wyciąć skórki, skrócić paznokcie i pomalować je lakierem, to inna usługa: zobacz [Manicure i pedicure krok po kroku](lesson:cham-soc-mong-co-ban)." },
      ],
    },
    {
      id: "higiena-wanienki-do-pedicure-wkladka-nie-zastepuje-czyszczen",
      title: "Higiena wanienki do pedicure: wkładka nie zastępuje czyszczenia",
      blocks: [
        { p: "Zdarza się to bez przerwy: w salonie jest ruch, wanienkę do stóp się tylko opróżnia, przepłukuje i napełnia dla następnej klientki. Wygląda na czystą. Ale na ściankach wanienki i w rurach wanienki z hydromasażem trzymają się resztki skóry i mydła, w których bakterie i grzyby świetnie się rozwijają. Wystarczy małe zadrapanie na stopie kolejnej klientki." },
        { p: "Lekcja bierze przykład z [wytycznych higienicznych miasta Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) w Finlandii: wanienki do stóp muszą mieć wkładki, a narzędzia do pedicure zawsze się sterylizuje, na przykład w autoklawie, i przechowuje osobno od innych narzędzi." },
        { img: { src: img("lot-tui-moi-vao-bon-ngam-chan"), alt: "Kosmetyczka w czarnych rękawiczkach klęczy i zakłada nową przezroczystą wkładkę do białej porcelanowej wanienki do stóp stojącej na ręczniku", caption: "Nowa wkładka dla każdej klientki." } },
        { p: "Wkładka to tylko pierwsza warstwa. Po każdej klientce z wanienką postępuje się dalej w tej kolejności:" },
        {
          ol: [
            "Zdejmij wkładkę.",
            "Umyj wanienkę mydłem i szczotką.",
            "Spłucz.",
            "Zdezynfekuj, zostawiając na pełny czas działania podany na etykiecie.",
          ],
        },
        { img: { src: img("co-rua-bon-ngam-chan-sau-moi-khach"), alt: "Kosmetyczka w czarnych rękawiczkach klęczy przy wanience do stóp bez wkładki i szoruje szczotką jej wnętrze, a obok stoi biały spryskiwacz", caption: "Najpierw szoruj mydłem i szczotką, potem dezynfekuj." } },
        { p: "Mycie musi być pierwsze, bo brud osłabia działanie środków dezynfekujących. Wanienka z hydromasażem i rurami wymaga dodatkowych kroków od producenta i dokładniejszego czyszczenia na koniec dnia. Jak sterylizować metalowe narzędzia, opisuje lekcja [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
        { note: "Zasady higieny podano tu na przykładzie wytycznych miasta Helsinki. Przepisy różnią się w zależności od kraju, więc sprawdź te, które obowiązują tam, gdzie pracujesz. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Przepisy różnią się w zależności od miejsca" },
      ],
    },
    {
      id: "dokladnie-obejrzyj-stopy-i-dlonie-przed-moczeniem",
      title: "Dokładnie obejrzyj stopy i dłonie przed moczeniem",
      blocks: [
        { p: "Zanim stopy klientki dotkną wody, dokładnie obejrzyj stopy i dłonie, także między palcami. Te objawy są powodem, żeby ominąć to miejsce, czasem przełożyć wizytę i zaproponować klientce wizytę u lekarza:" },
        {
          ul: [
            "Biała, łuszcząca się, popękana lub swędząca skóra między palcami.",
            "Grube, przebarwione lub kruszące się paznokcie.",
            "Brodawki.",
            "Otwarte rany; czerwony, gorący, bolesny obrzęk.",
          ],
        },
        { img: { src: img("kiem-tra-ke-ngon-chan-truoc-khi-ngam"), alt: "Dłoń w czarnej rękawiczce delikatnie rozsuwa dwa palce stopy klientki leżącej na białym ręczniku, żeby obejrzeć skórę między nimi", caption: "Skórę między palcami łatwo pominąć przy oględzinach." } },
        { p: "Kosmetyczka nie stawia diagnoz; mówi tylko, co widzi. Jest jeszcze jeden powód, żeby nie wykonywać zabiegu: narzędzia i wanienka użyte na takiej skórze mogłyby przenieść problem na inną klientkę. Jak powiedzieć o tym klientce, opisuje lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "pedicure-przy-cukrzycy-lub-slabym-krazeniu-znacznie-wiecej-o",
      title: "Pedicure przy cukrzycy lub słabym krążeniu: znacznie więcej ostrożności",
      blocks: [
        { p: "U klientek z cukrzycą lub słabym krążeniem stopy mogą mieć słabsze czucie. Mogą nie zauważyć zbyt gorącej wody ani otarcia skóry. A małe skaleczenie może goić się bardzo długo. Dlatego metoda się zmienia:" },
        {
          ul: [
            "Woda jest tylko letnia, a najpierw sprawdzasz ją na własnym nadgarstku.",
            "Krótkie moczenie.",
            "Bez ostrzy, bez cięcia.",
            "Bez gorącej parafiny.",
            "Bardzo delikatny masaż.",
          ],
        },
        { note: "Stopa z owrzodzeniem lub raną: nie wykonuj zabiegu i poradź klientce wizytę u lekarza albo podologa. W kwestii pielęgnacji stóp u osób z cukrzycą lekcja odsyła do [wytycznych Diabetes UK](https://www.diabetes.org.uk/about-diabetes/complications/feet/taking-care-of-your-feet).", kind: "warn", title: "Kiedy nie wykonywać zabiegu" },
      ],
    },
    {
      id: "jak-dlugo-moczyc-stopy-jak-robic-peeling-i-jak-daleko-isc-ze",
      title: "Jak długo moczyć stopy, jak robić peeling i jak daleko iść ze skórkami",
      blocks: [
        {
          table: {
            head: ["Etap", "Jak", "Granica"],
            rows: [
              ["Moczenie", "Ciepła, nie gorąca woda, najpierw sprawdzona na własnym nadgarstku. Zwykle około pięciu do dziesięciu minut, zgodnie z zabiegiem", "Zbyt długie moczenie sprawia, że skóra rozmięka i łatwo ją przepiłować"],
              ["Sole, olejki", "Produkty przeznaczone do stóp", "W dawce podanej przez producenta"],
              ["Peeling", "Drobny peeling, na przykład cukrowy lub z drobnej soli, delikatnymi kółkami. Więcej uwagi przy piętach, znacznie lżej na dłoniach, gdzie skóra jest cieńsza", "Nigdy na zadrapaniach, pęknięciach ani podrażnionej skórze"],
              ["Skórki", "Preparat zmiękczający, potem delikatne odsunięcie", "Żywa skóra wokół paznokcia to bariera ochronna: nigdy jej nie tnij"],
            ],
          },
        },
        { img: { src: img("thu-nuoc-ngam-chan-bang-co-tay"), alt: "Kosmetyczka klęczy przy wanience do stóp z wkładką i zanurza wewnętrzną stronę nadgarstka, żeby sprawdzić ciepło wody, a stopy klientki czekają obok na ręczniku", caption: "Sprawdź wodę własnym nadgarstkiem, zanim klientka włoży stopy." } },
        { p: "Luźne, suche kawałki skóry wokół paznokcia przycina się tylko wtedy, gdy masz przeszkolenie, i tylko wysterylizowanymi cążkami. W zabiegu spa na dłonie i stopy paznokcie się tylko czyści, porządkuje i odżywia, a nie maluje." },
        { img: { src: img("tay-da-chet-mu-ban-tay-nhe-nhang"), alt: "Kosmetyczka delikatnie wmasowuje peeling w wierzch dłoni klientki leżącej na leżance, a dłoń spoczywa na starannie złożonym kremowym ręczniku", caption: "Skóra dłoni jest znacznie cieńsza niż skóra stóp, więc dotyk jest znacznie lżejszy." } },
      ],
    },
    {
      id: "czy-usuwac-zrogowacialy-naskorek-z-piet-wygladz-go-nie-zdejm",
      title: "Czy usuwać zrogowaciały naskórek z pięt? Wygładź go, nie zdejmuj całego",
      blocks: [
        { p: "Przy zrogowaciałych piętach celem zabiegu jest gładkość, a nie całkowite usunięcie. Zrogowacenie chroni stopę, a zdjęcie go w całości odbiera tę ochronę." },
        {
          ul: [
            "Używaj tarki do stóp, lekko i równomiernie.",
            "Ostrza i skalpele do zrogowaceń: nie używaj, chyba że pozwalają na to przepisy tam, gdzie pracujesz, i twoje przeszkolenie. W wielu miejscach to zadanie podologa.",
            "Głębokie, krwawiące lub bolesne pęknięcia: zaproponuj wizytę u lekarza.",
          ],
        },
      ],
    },
    {
      id: "masaz-dloni-i-stop-oraz-zabieg-z-parafina-relaks-ale-nadal-c",
      title: "Masaż dłoni i stóp oraz zabieg z parafiną: relaks, ale nadal czysto",
      blocks: [
        { p: "Masaż to część zabiegu, którą klientka pamięta najbardziej. Używaj umiarkowanego nacisku i pytaj ją o niego. Długie pociągnięcia biegną od palców stóp i dłoni w stronę nadgarstka i kostki oraz w górę łydki, w stronę serca. Nigdy nie uciskaj żylaków. Uciskanie podeszwy stopy, żeby klientka się odprężyła, jest w porządku, ale nie obiecuj, że cokolwiek leczy." },
        { h3: "Jak higienicznie używać parafiny" },
        { p: "Maski i parafina to dodatki zależne od zabiegu. Ciepła parafina zmiękcza skórę i zatrzymuje wilgoć. Temperatura zależy od producenta, zawsze najpierw sprawdzasz ją na własnym nadgarstku i używasz jej tylko na nieuszkodzonej skórze." },
        {
          ul: [
            "Nigdy nie zanurzaj dłoni ani stóp klientki bezpośrednio we wspólnym podgrzewaczu.",
            "Wyjmij parafinę do osobnej miseczki i nakładaj ją pędzlem albo używaj opakowań dla jednej klientki.",
            "Zużytą parafinę się wyrzuca, nigdy nie wlewa z powrotem do podgrzewacza.",
          ],
        },
        { img: { src: img("quet-paraffin-len-tay-bang-co-tu-bat-rieng"), alt: "Kosmetyczka nakłada pędzlem parafinę na dłoń klientki na kamiennym stole, obok stoi mała porcelanowa miseczka z osobno nalaną parafiną, a w tle podgrzewacz", caption: "Parafina wlana do osobnej miseczki i nakładana pędzlem; dłoń klientki nigdy nie trafia do podgrzewacza." } },
        { p: "Powód jest prosty: ciepła parafina nie jest wystarczająco gorąca, żeby zabić bakterie. Jeden podgrzewacz wspólny dla wszystkich dłoni przenosi bakterie z jednej klientki na następną." },
        { h3: "Zalecenia i notatki" },
        { p: "Zakończ kremem nawilżającym i poradź klientce, żeby codziennie nawilżała dłonie i stopy. Pięty z licznymi pęknięciami albo wrastające paznokcie lepiej pokazać podologowi. W VaraaAi w notatkach wewnętrznych przy klientce na [liście klientów](lesson:khach-hang) zapisujesz, jak wyglądała skóra, co zrobiono i jaki nacisk lubi. Gdy następnym razem wróci, rzut oka na notatki powie, czy jej pięty się poprawiły." },
      ],
    },
  ],
  faq: [
    {
      q: "Co obejmuje pedicure spa i manicure spa?",
      a: "Wizyta obejmuje moczenie, peeling, pielęgnację skórek, wygładzanie pięt i masaż, a w zależności od zabiegu może dodatkowo obejmować maskę lub parafinę. W odróżnieniu od usługi paznokciowej nie ma zdobień ani lakieru hybrydowego; paznokcie są tylko czyszczone, porządkowane i odżywiane.",
    },
    {
      q: "Jak długo moczyć stopy przed pedicure?",
      a: "Zwykle około pięciu do dziesięciu minut, zgodnie z zabiegiem w salonie, w wodzie ciepłej, a nie gorącej. Zbyt długie moczenie sprawia, że skóra rozmięka i bardzo łatwo ją przepiłować w następnym etapie.",
    },
    {
      q: "Czy zrogowaciały naskórek na piętach usuwa się ostrzem?",
      a: "Celem przy piętach jest gładkość, a nie całkowite usunięcie, bo zrogowacenie chroni stopę. W zabiegu spa pięty piłuje się lekko tarką do stóp. Ostrza są tylko dla osób przeszkolonych i uprawnionych do ich używania tam, gdzie pracują. Głębokie, krwawiące lub bolesne pęknięcia powinien obejrzeć lekarz.",
    },
    {
      q: "Czy osoby z cukrzycą mogą robić pedicure spa?",
      a: "Tylko z dużą ostrożnością, bo czucie w stopach może być słabsze, a małe skaleczenia goją się wolno. Woda jest letnia i wcześniej sprawdzona, moczenie krótkie, bez ostrzy, bez cięcia i bez gorącej parafiny, a masaż bardzo delikatny. Przy owrzodzeniu lub ranie na stopie zabiegu się nie wykonuje, a klientka powinna zgłosić się do lekarza lub podologa.",
    },
    {
      q: "Co daje parafina na dłonie i stopy?",
      a: "Ciepła parafina zmiękcza skórę i zatrzymuje wilgoć. Używa się jej tylko na nieuszkodzonej skórze, w temperaturze podanej przez producenta, po sprawdzeniu jej na własnym nadgarstku. Parafinę wlewa się do osobnej miseczki i nakłada pędzlem albo używa opakowań dla jednej klientki, a potem się ją wyrzuca.",
    },
    {
      q: "Czy wanienkę do stóp z wkładką też trzeba czyścić po każdej klientce?",
      a: "Tak. Wkładka nie zastępuje czyszczenia. Po każdej klientce zdejmuje się wkładkę, szoruje wanienkę mydłem i szczotką, spłukuje ją i dezynfekuje przez pełny czas działania podany na etykiecie. Mycie jest pierwsze, bo brud osłabia działanie środków dezynfekujących.",
    },
  ],
  related: ["spa-tay-chan", "cham-soc-mong-co-ban-hieu-dung", "ve-sinh-dung-cu", "khi-nao-khong-lam"],
};

export default article;
