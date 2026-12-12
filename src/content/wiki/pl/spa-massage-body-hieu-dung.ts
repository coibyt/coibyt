import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-body-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "masaz-szwedzki-na-czym-polega",
  lesson: "spa-massage-body-hieu-dung",
  category: "spa",
  title: "Masaż szwedzki: na czym polega, kiedy nie masować i jakich miejsc unikać",
  metaTitle: "Masaż szwedzki: na czym polega i przeciwwskazania",
  metaDescription:
    "Masaż szwedzki na czym polega i jakich ruchów używa, kiedy nie masować, objawy zakrzepu w nodze, okrywanie, nacisk i miejsca, których nie wolno uciskać.",
  keyword: "masaż szwedzki na czym polega",
  keywords: [
    "masaż szwedzki co to",
    "masaż szwedzki a klasyczny",
    "przeciwwskazania do masażu klasycznego",
    "przeciwwskazania do masażu relaksacyjnego",
    "czy masaż musi boleć",
    "przeciwwskazania do masażu",
    "czy trzeba się rozebrać do masażu",
  ],
  excerpt: "Klasyczny masaż ciała to długie głaskania, ugniatanie, kółka i lekkie oklepywanie, które pomagają klientce się odprężyć. Dobra masażystka dba o jej bezpieczeństwo, zapewnia okrycie i dobiera właściwy nacisk.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-massage-lung-cho-khach-tai-spa"),
    alt: "Masażystka w kremowej tunice kładzie obie dłonie na plecach klientki leżącej na brzuchu, biały ręcznik okrywa ją od talii, a w pokoju są łukowe okna",
  },
  takeaways: [
    "Klasyczny (szwedzki) masaż ciała używa długich głaskań, ugniatania, małych kółek i lekkiego oklepywania. Jego celem jest **odprężenie**, a nie leczenie urazów.",
    "Jedna łydka lub udo opuchnięte, bolesne, ciepłe i czerwone: **nigdy tego nie masuj** i poradź klientce wizytę u lekarza jeszcze tego samego dnia.",
    "Okrycie odsłania tylko to miejsce, nad którym się pracuje, i przykrywa je z powrotem, gdy tylko skończysz. Piersi, narządy płciowe i pośladki nigdy nie są odsłaniane ani dotykane.",
    "Na ramionach i nogach długie głaskania biegną w stronę serca. Nigdy nie uciskaj kręgosłupa; omijaj dół podkolanowy, pachę, przód szyi i pachwinę.",
    "Nacisk powinien być komfortowy, najwyżej z lekkim napięciem, nigdy bolesny. Zasada „bez bólu nie ma efektu” tu nie obowiązuje.",
  ],
  intro: [
    "Masaż szwedzki na czym polega? W spa masaż ciała to zwykle masaż klasyczny, często nazywany szwedzkim: długie głaskania, ugniatanie, kółka i lekkie oklepywanie na plecach, barkach, nogach i ramionach, które pomagają klientce się odprężyć. Sprawne dłonie to tylko połowa. Druga połowa to dbanie o bezpieczeństwo klientki, ochrona jej prywatności i dobranie dokładnie właściwego nacisku.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Podstawy masażu ciała: zrozum go, żeby klientki czuły się bezpiecznie” z kursu Spa i pielęgnacja skóry, czyli na części teoretycznej tego tematu. Po lekturze będziesz wiedzieć, kiedy odmówić, jak okrywać, gdzie używa się każdego ruchu i których miejsc nigdy nie wolno uciskać. Pełny masaż krok po kroku opisuje artykuł [Masaż relaksacyjny całego ciała krok po kroku](lesson:spa-massage-body).",
  ],
  sections: [
    {
      id: "czym-jest-klasyczny-szwedzki-masaz-ciala",
      title: "Czym jest klasyczny (szwedzki) masaż ciała",
      blocks: [
        { p: "Masaż klasyczny wykorzystuje cztery grupy ruchów: długie głaskania, ugniatanie, małe kółka i lekkie oklepywanie. Zależnie od zabiegu sesja trwa od pół godziny do półtorej. Ten artykuł dotyczy masażu relaksacyjnego w spa. Nie uczy leczenia urazów, a kosmetyczka w spa nie stawia diagnoz." },
        { note: "Przepisy i nazwy zawodów dotyczące masażu różnią się w zależności od kraju. W niektórych miejscach tytuł masażysty jest chroniony prawem i tylko osoby z kwalifikacjami mogą go używać lub oferować masaż leczniczy. Sprawdź przepisy tam, gdzie pracujesz. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Przepisy różnią się w zależności od kraju" },
        { p: "Skoro celem jest odprężenie, miarą masażu jest to, czy klientka potrafi się rozluźnić. Zależy to od trzech rzeczy, które omawia reszta tego artykułu: czy jest bezpieczna, czy czuje się okryta i szanowana oraz czy nacisk jest właściwy." },
      ],
    },
    {
      id: "jedna-lydka-opuchnieta-bolesna-i-ciepla-nigdy-jej-nie-masuj",
      title: "Jedna łydka opuchnięta, bolesna i ciepła: nigdy jej nie masuj",
      blocks: [
        { p: "Jest jedna sytuacja, którą musi rozpoznać każda osoba masująca. Klientka skarży się na bolącą łydkę i prosi, żeby mocno ją ścisnąć dla ulgi. Przy bliższym spojrzeniu tylko jedna łydka jest opuchnięta i czerwona, a w dotyku ciepła. To może być objaw zakrzepu w żyle." },
        {
          ul: [
            "Jedna łydka lub udo opuchnięte, bolesne, ciepłe, czerwone albo ściemniałe: bez masażu, nawet lekkiego.",
            "Poradź klientce wizytę u lekarza jeszcze tego samego dnia.",
            "Duszność lub ból w klatce piersiowej: od razu zadzwoń pod numer 112 albo pod numer alarmowy obowiązujący tam, gdzie jesteś.",
          ],
        },
        { p: "Nie musisz i nie wolno ci ustalać, co klientka ma. Twoje zadanie to opisać, co widzisz, i poradzić wizytę u lekarza. Objawy zakrzepu w nodze opisuje [strona NHS o zakrzepicy żył głębokich](https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/), źródło, do którego odsyła lekcja." },
      ],
    },
    {
      id: "kiedy-nie-masowac-przeciwwskazania-do-masazu-ciala",
      title: "Kiedy nie masować: przeciwwskazania do masażu ciała",
      blocks: [
        { p: "Poza tą sytuacją karta konsultacji i kilka pytań na początku pomagają zaklasyfikować klientkę do jednej z poniższych grup." },
        {
          table: {
            head: ["Klientka ma", "Co zrobić"],
            rows: [
              ["Gorączkę, przeziębienie, źle się czuje albo piła alkohol", "Przełóż wizytę"],
              ["Zakaźną chorobę skóry, infekcję, otwartą ranę, oparzenie słoneczne", "Nie pracuj na tym miejscu"],
              ["Świeży uraz: skręcenie, siniak, obrzęk", "Całkowicie omijaj to miejsce"],
              ["Niedawną operację", "Poczekaj na zgodę lekarza"],
              ["Żylaki na nogach", "Nigdy ich nie uciskaj"],
              ["Chorobę niewyrównaną: wysokie ciśnienie, chorobę serca, cukrzycę z drętwieniem, leczenie onkologiczne", "Poradź, żeby najpierw zapytała lekarza"],
              ["Leki rozrzedzające krew", "Bardzo łatwo robią się siniaki: bardzo lekki nacisk i zapytaj lekarza"],
              ["Ciążę", "Potrzebna specjalnie przeszkolona masażystka i specjalna pozycja. Nie na poziomie podstawowym"],
            ],
          },
        },
        { img: { src: img("tinh-mach-gian-o-bap-chan-khong-an-len"), alt: "Zbliżenie tyłu łydki kobiety leżącej na brzuchu na leżance, z wyraźnie widocznymi niebieskofioletowymi żylakami pod skórą", caption: "Żylaki na nogach: nigdy ich nie uciskaj." } },
        { img: { src: img("lung-chay-nang-khong-massage-body"), alt: "Klientka leży na brzuchu na leżance, jej plecy i barki są różowe od oparzenia słonecznego i widać ślady ramiączek, a masażystka stoi obok, nie dotykając", caption: "Skóra z oparzeniem słonecznym: bez masażu w tym miejscu." } },
        { p: "Karta konsultacji pyta też o olejek. Wiele olejków do masażu pochodzi z orzechów, na przykład migdałowy, więc zapytaj, czy klientka ma alergię na orzechy, a także o zapachy i olejki eteryczne. Jak rozpoznać przypadki, w których każdą usługę trzeba odmówić, opisuje lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "czy-trzeba-sie-rozebrac-do-masazu-okrywanie-i-prywatnosc-kli",
      title: "Czy trzeba się rozebrać do masażu? Okrywanie i prywatność klientki",
      blocks: [
        { p: "Wiele osób waha się przed rezerwacją masażu ciała, bo nie wiedzą, jak bardzo będą musiały się rozebrać ani jak zostaną okryte. Prawidłowe okrywanie odpowiada na tę obawę, a lekcja nazywa je najważniejszą częścią." },
        {
          ul: [
            "Klientka rozbiera się sama. Wychodzisz z gabinetu i pukasz, zanim wrócisz.",
            "Klientka może zostać w bieliźnie.",
            "Leży pod dużym ręcznikiem lub prześcieradłem. Odkryte jest tylko to miejsce, nad którym się pracuje, i przykrywa się je z powrotem, gdy tylko skończysz.",
            "Brzegi są starannie złożone i mocno podwinięte, żeby czuła się pewnie.",
            "Piersi, narządy płciowe i pośladki nigdy nie są odsłaniane ani dotykane.",
            "Gdy się obraca, prześcieradło zapewnia jej okrycie.",
          ],
        },
        { img: { src: img("gap-khan-phu-ngang-eo-khi-massage-lung"), alt: "Masażystka składa brzeg dużego białego ręcznika do talii klientki leżącej na brzuchu, zostawiając odkryte tylko plecy, a jej twarz spoczywa w otworze podgłówka", caption: "Praca na plecach oznacza, że odkryte są tylko plecy: ręcznik jest złożony w talii i podwinięty po bokach." } },
        { p: "Karta konsultacji pyta też, czy są miejsca, których klientka nie chce masować. Może odmówić dowolnego miejsca i w każdej chwili przerwać masaż." },
        { note: "Zanim przejdziesz do nowego miejsca, powiedz krótkie zdanie, na przykład „Teraz zajmę się nogami”. Klientka nigdy nie jest zaskoczona i zawsze czuje się szanowana.", kind: "tip", title: "Z praktyki zawodowej" },
        { img: { src: img("giu-khan-che-khi-khach-tro-minh"), alt: "Masażystka stoi przy leżance i unosi brzeg dużego białego ręcznika, żeby klientka mogła obrócić się pod spodem, pozostając całkowicie okryta", caption: "Obracanie się: ręcznik jest uniesiony tylko tyle, ile trzeba, a klientka obraca się pod nim." } },
      ],
    },
    {
      id: "glowne-ruchy-ich-kierunek-i-miejsca-ktorych-unikac",
      title: "Główne ruchy, ich kierunek i miejsca, których unikać",
      blocks: [
        {
          table: {
            head: ["Ruch", "Jak", "Gdzie i kiedy"],
            rows: [
              ["Długie głaskania (effleurage)", "Cała dłoń sunie długo", "Na rozpoczęcie, rozgrzanie mięśni i łączenie ruchów"],
              ["Ugniatanie", "Delikatnie unieś mięsień między kciukiem a palcami, jak ugniatanie ciasta", "Grube mięśnie, takie jak barki i łydki"],
              ["Małe kółka", "Małe kółka kciukiem", "Napięte miejsca"],
              ["Lekkie oklepywanie", "Szybko, bokiem dłoni lub złożoną w łódkę dłonią", "Na zakończenie danego miejsca"],
            ],
          },
        },
        { img: { src: img("vuot-dai-doc-lung-bang-long-ban-tay"), alt: "Masażystka wyciąga się do przodu, a obie jej dłonie suną po plecach klientki leżącej na brzuchu, biały ręcznik okrywa ją od pasa w dół", caption: "Długie głaskania całą dłonią rozpoczynają masaż i rozgrzewają mięśnie." } },
        { h3: "Kierunek i miejsca, których nie wolno uciskać" },
        {
          ul: [
            "**Ramiona i nogi:** długie głaskania biegną w stronę serca, od kostki do kolana i od nadgarstka do łokcia.",
            "**Kręgosłup:** nigdy go nie uciskaj, pracuj tylko obok niego.",
            "**Odcinek lędźwiowy nad nerkami:** pracuj lekko.",
            "**Dół podkolanowy, pacha, przód szyi, pachwina:** omijaj je, bo tam naczynia krwionośne i nerwy leżą tuż pod powierzchnią.",
          ],
        },
      ],
    },
    {
      id: "czy-masaz-musi-bolec-nacisk-i-pozycja-masazysty",
      title: "Czy masaż musi boleć? Nacisk i pozycja masażysty",
      blocks: [
        { p: "Masaż powinien sprawiać przyjemność. Klientka może poczuć lekkie napięcie, ale nie ból, i nie ma takiej zasady, że musi boleć, żeby działał. Pytaj ją na początku, po kilku minutach i przy zmianie miejsca. Jednocześnie obserwuj: napinanie się, wstrzymany oddech albo podciągnięte nogi oznaczają, że nacisk jest za duży." },
        { p: "Przy napiętym mięśniu odruchem początkującej masażystki jest naciskać mocniej. Właściwa reakcja jest odwrotna: im bardziej napięty mięsień, tym wolniej pracujesz." },
        { h3: "Twoja pozycja decyduje, jak długo możesz wykonywać tę pracę" },
        {
          ul: [
            "Ustaw wysokość leżanki tak, żeby nie trzeba było się schylać.",
            "Stój z jedną stopą z przodu, a drugą z tyłu, kolana lekko ugięte, plecy proste.",
            "Nacisk bierze się z ciężaru ciała, pracy nóg, a nie z napinania barków i nadgarstków.",
            "Żeby sięgnąć dalej, podejdź bliżej zamiast się wyciągać.",
          ],
        },
        { img: { src: img("tu-the-dung-mot-chan-truoc-khi-massage-body"), alt: "Masażystka stoi z jedną stopą z przodu i drugą z tyłu, z prostymi plecami i obiema dłońmi na plecach klientki leżącej na brzuchu na leżance do masażu", caption: "Jedna stopa z przodu, druga z tyłu, plecy proste: nacisk idzie od nóg." } },
      ],
    },
    {
      id: "kolejnosc-sesji-higiena-i-zalecenia-po-masazu",
      title: "Kolejność sesji, higiena i zalecenia po masażu",
      blocks: [
        { p: "Typowa kolejność: klientka leży na brzuchu na plecy, barki, kark i tył nóg. Potem obraca się na przód nóg, ramiona, a następnie barki i kark. Każdy salon ma własną kolejność zgodną ze swoim zabiegiem." },
        { p: "Higiena to mycie rąk przed każdą klientką i po niej, świeża pościel, ręczniki i osłonka na podgłówek dla każdej klientki oraz przetarcie i zdezynfekowanie leżanki. Zobacz też lekcję [Mycie rąk i rękawiczki](lesson:rua-tay-gang-tay)." },
        { h3: "Po masażu bądź szczery wobec klientki" },
        { p: "Gdy sesja się kończy, pomóż klientce powoli usiąść, bo szybkie wstanie po długim leżeniu może wywołać zawroty głowy. Podaj jej szklankę wody. Nie mów jej, że masaż usuwa toksyny. Powiedz prawdę: masaż odpręża i sprawia przyjemność, a po mocnym nacisku następnego dnia może być lekka tkliwość." },
        { img: { src: img("moi-khach-ly-nuoc-sau-khi-massage-body"), alt: "Klientka w białym szlafroku siedzi na brzegu leżanki i bierze szklankę wody od uśmiechniętej masażystki" } },
        { p: "W VaraaAi w notatkach wewnętrznych klientki na [liście klientów](lesson:khach-hang) zapisujesz nacisk, który lubi, miejsca do ominięcia i użyty olejek. Gdy [dodajesz masaż jako usługę](lesson:dich-vu) na stronie rezerwacji, ustaw czas trwania zgodny z zabiegiem w twoim salonie." },
      ],
    },
  ],
  faq: [
    {
      q: "Masaż szwedzki co to jest?",
      a: "W spa masaż ciała to zwykle masaż klasyczny, zwany też szwedzkim: długie głaskania, ugniatanie, małe kółka i lekkie oklepywanie na plecach, barkach, nogach i ramionach, które pomagają klientce się odprężyć. Sesja trwa od pół godziny do półtorej, zależnie od zabiegu. To masaż relaksacyjny, a nie leczenie urazów.",
    },
    {
      q: "Czy masaż musi boleć, żeby działał?",
      a: "Nie. Masaż powinien sprawiać przyjemność, najwyżej z lekkim napięciem, ale nigdy nie ból. Jeśli klientka się napina, wstrzymuje oddech albo podciąga nogi, nacisk jest za duży. Przy napiętym mięśniu masażystka zwalnia, zamiast naciskać mocniej.",
    },
    {
      q: "Kiedy nie wolno robić masażu?",
      a: "Przy gorączce, przeziębieniu, złym samopoczuciu albo po alkoholu przełóż wizytę. Nie masuje się miejsc z zakaźną chorobą skóry, infekcją, otwartą raną, oparzeniem słonecznym ani świeżym urazem, a żylaków nigdy się nie uciska. Po niedawnej operacji poczekaj na zgodę lekarza; przy chorobie niewyrównanej lub lekach rozrzedzających krew najpierw zapytaj lekarza.",
    },
    {
      q: "Czy masować łydkę, która jest opuchnięta, bolesna i ciepła z jednej strony?",
      a: "Nigdy. Jedna łydka lub udo opuchnięte, bolesne, ciepłe, czerwone albo ściemniałe może być objawem zakrzepu w żyle. Taka osoba powinna jeszcze tego samego dnia pójść do lekarza. Przy duszności lub bólu w klatce piersiowej zadzwoń pod numer 112 albo pod numer alarmowy obowiązujący tam, gdzie jesteś.",
    },
    {
      q: "Czy do masażu ciała trzeba się całkiem rozebrać?",
      a: "Klientka rozbiera się sama i może zostać w bieliźnie. Przez całą sesję leży pod dużym ręcznikiem lub prześcieradłem; masażystka odkrywa tylko masowane miejsce i od razu przykrywa je z powrotem. Piersi, narządy płciowe i pośladki nigdy nie są odsłaniane ani dotykane, a klientka może odmówić dowolnego miejsca.",
    },
    {
      q: "Czy masaż usuwa toksyny? Czy to normalne, że następnego dnia boli?",
      a: "Masażystka w spa nie powinna twierdzić, że masaż usuwa toksyny. Masaż odpręża i sprawia przyjemność. Po mocnym nacisku następnego dnia może być lekka tkliwość. Silny ból lub siniaki trzeba zgłosić salonowi.",
    },
  ],
  related: ["spa-massage-body", "spa-massage-mat-hieu-dung", "khi-nao-khong-lam", "xu-ly-su-co"],
};

export default article;
