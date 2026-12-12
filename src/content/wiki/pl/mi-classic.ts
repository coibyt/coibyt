import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-classic/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-zrobic-rzesy-klasyczne",
  lesson: "mi-classic",
  category: "lash",
  title: "Jak zrobić rzęsy klasyczne: 12 kroków od wywiadu do pielęgnacji po zabiegu",
  metaTitle: "Jak zrobić rzęsy klasyczne 1:1: 12 kroków dla początkujących",
  metaDescription:
    "Rzęsy klasyczne 1:1 krok po kroku: wywiad, oczyszczanie, płatki, izolacja jednej rzęsy, klej, odległość 0,5–1 mm od powieki, sklejki i pielęgnacja po zabiegu.",
  keyword: "jak zrobić rzęsy klasyczne",
  keywords: ["rzęsy klasyczne 1:1 krok po kroku", "technika 1:1 przedłużanie rzęs", "w jakiej odległości od powieki kleić rzęsy", "ile kleju na rzęsy", "przedłużanie rzęs dla początkujących", "ile trwa przedłużanie rzęs 1:1", "pielęgnacja po przedłużaniu rzęs"],
  excerpt: "Jedna doczepka na jedną naturalną rzęsę. Dwanaście kroków zestawu klasycznego, z odległością od powieki, ilością kleju i wskazówkami po zabiegu, które usłyszeć powinna każda klientka.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-classic-cho-khach-tai-studio"),
    alt: "Stylistka rzęs w kremowej bluzce i czarnych rękawiczkach nakłada rzęsy klientce leżącej na leżance w eleganckim studiu rzęs",
  },
  takeaways: [
    "Rzęsy klasyczne to **1:1**: jedna doczepka przyklejona do jednej wyizolowanej naturalnej rzęsy.",
    "Przez cały zabieg obowiązują trzy zasady: oczy klientki pozostają zamknięte, izolujesz dokładnie jedną rzęsę, a **klej nigdy nie dotyka skóry**.",
    "Nasada doczepki leży około **0,5–1 mm** od powieki; w kleju zanurzasz tylko 1–2 mm nasady.",
    "Zmieniaj strefy, żeby klej mógł związać, a po każdej strefie przeciągnij pęsetą po rzęsach, żeby sprawdzić, czy nie ma sklejek.",
    "Pełny zestaw klasyczny trwa zwykle około 1,5–2 godzin; klientka wraca na uzupełnienie po 2–3 tygodniach.",
  ],
  intro: [
    "Jak zrobić rzęsy klasyczne? To pierwsza rzecz, której każda stylistka rzęs musi nauczyć się porządnie, bo każda późniejsza technika, także objętościowa i hybrydowa, opiera się na tych samych ruchach: izolować, zanurzyć, przykleić, sprawdzić. Klasyka to 1:1, czyli każda naturalna rzęsa niesie jedną doczepkę.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Rzęsy klasyczne: praktyka krok po kroku” z kursu o rzęsach. Najpierw obejrzyj raz film lekcji poniżej, żeby zobaczyć, jak się trzyma pęsety, potem przeczytaj kroki i poćwicz na główce treningowej, zanim zaczniesz pracować na klientkach.",
  ],
  sections: [
    {
      id: "czym-sa-rzesy-klasyczne",
      title: "Czym są rzęsy klasyczne",
      blocks: [
        { p: "Przedłużanie klasyczne to przyklejanie **jednej doczepki do jednej naturalnej rzęsy**, dlatego technikę nazywa się też 1:1. Efekt to dłuższa, wyraźniejsza linia rzęs, która nadal wygląda naturalnie, a każda rzęsa jest osobno, jak po bardzo starannie nałożonym tuszu." },
        { p: "Ponieważ każda naturalna rzęsa niesie tylko jedną doczepkę, to, jak pełny wygląda zestaw, zależy od liczby naturalnych rzęs klientki. Przeczesując rzęsy, patrzysz, które są mocne i długie, a które młode, krótkie i cienkie, a potem dobierasz długość i grubość dla każdej strefy. Mała, nowa rzęsa nie udźwignie długiej, ciężkiej doczepki." },
        { img: { src: img("bo-mi-classic-hoan-thien-tu-nhien"), alt: "Zbliżenie twarzy blondynki z gotowym zestawem klasycznym, rzęsy są osobno i naturalnie długie", caption: "Gotowy zestaw klasyczny: miękki, rozdzielony i naturalny." } },
      ],
    },
    {
      id: "zanim-zaczniesz-wywiad-i-kiedy-nie-pracowac",
      title: "Zanim zaczniesz: wywiad i kiedy nie pracować",
      blocks: [
        { p: "Wywiad przeprowadzasz, gdy klientka ma jeszcze otwarte oczy, po umyciu rąk. O co pytać:" },
        {
          ul: [
            "Czy ma alergie i czy kiedykolwiek reagowała na klej do rzęs?",
            "Czy jej oczy są teraz czerwone lub swędzą, czy ma chorobę oczu albo niedawno miała operację oczu?",
            "Czy nosi soczewki kontaktowe? Jeśli tak, poproś, żeby najpierw je wyjęła.",
            "Czy chce wyglądu naturalnego, czy pełniejszego?",
          ],
        },
        { p: "Jeśli oczy nie są zdrowe, nie pracuj. Nie chodzi o utratę klientki, tylko o to, żeby nie pogorszyć zapalnego oka. Lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam) omawia te przypadki szczegółowo." },
        { img: { src: img("tu-van-khach-truoc-khi-noi-mi"), alt: "Stylistka rzęs siedzi naprzeciw klientki na kremowej sofie i robi notatki na podkładce podczas wywiadu", caption: "Wywiad przy otwartych oczach: alergie, zdrowie oczu, oczekiwany efekt." } },
      ],
    },
    {
      id: "ilosc-kleju-i-odleglosc-od-powieki-dwie-liczby-do-zapamietan",
      title: "Ilość kleju i odległość od powieki: dwie liczby do zapamiętania",
      blocks: [
        {
          table: {
            head: ["Ruch", "Wartość", "Dlaczego"],
            rows: [
              ["Zanurzanie nasady doczepki w kleju", "Około 1–2 mm", "Tyle kleju, ile trzeba, cienko i równo; więcej tworzy kulkę u nasady i powoduje sklejki"],
              ["Nasada doczepki od powieki", "Około 0,5–1 mm", "Klej nie może dotykać skóry; doczepka na skórze drapie i podrażnia"],
            ],
          },
        },
        { p: "Doczepka leży wzdłuż naturalnej rzęsy w tym samym kierunku i jest delikatnie dociśnięta, żeby przylegała. Przytrzymaj ją chwilę, żeby klej chwycił, puść najpierw pęsetę do aplikacji, a pęsetę do izolacji na końcu." },
        { note: "Nie przyklejaj rzęs leżących tuż obok siebie jedna po drugiej. Przyklej jedną w zewnętrznym kąciku, jedną pośrodku, jedną w wewnętrznym kąciku, potem wracaj. Klej na poprzedniej rzęsie ma czas związać, a sąsiednie rzęsy się nie sklejają. Wiele stylistek zmienia też oko co jakiś czas, żeby każda strona odpoczęła.", kind: "tip", title: "Z doświadczenia zawodowego" },
      ],
    },
    {
      id: "sklejki-blad-ktory-wychwytujesz-przy-lezance",
      title: "Sklejki: błąd, który wychwytujesz przy leżance",
      blocks: [
        { p: "Sklejka to sytuacja, gdy klej łączy dwie naturalne rzęsy albo doczepka łapie sąsiednią rzęsę. Każda naturalna rzęsa rośnie we własnym tempie, więc dwie sklejone rzęsy ciągną się nawzajem podczas wzrostu. Klientka czuje drapanie, a naturalna rzęsa jest naciągana." },
        { p: "Jak sprawdzać: po każdej strefie delikatnie przeciągnij prostą pęsetą po rzęsach, od nasady do końcówek. Każda rzęsa musi stać osobno. Jeśli dwie się skleiły, rozdziel je od razu, bardzo delikatnie, zanim klej całkiem stwardnieje." },
        { p: "Zwykle przyczyną jest niedokładna izolacja albo za dużo kleju. Wystarczy jedna dodatkowa rzęsa złapana w izolację, żeby klej połączył obie." },
      ],
    },
    {
      id: "dobor-dlugosci-strefa-po-strefie",
      title: "Dobór długości strefa po strefie",
      blocks: [
        { p: "Podstawowa zasada: najkrótsze w wewnętrznym kąciku, potem stopniowo coraz dłuższe ku środkowi i zewnętrznemu kącikowi, dla miękkiego, naturalnego kształtu oka. W wewnętrznym kąciku naturalne rzęsy są krótkie i cienkie, więc wybierz krótkie, lekkie doczepki." },
        { p: "Dobór stylu do kształtu oka to osobny temat, opisany w artykule [mapa rzęs](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "pielegnacja-po-przedluzaniu-rzes-co-powiedziec-klientce",
      title: "Pielęgnacja po przedłużaniu rzęs: co powiedzieć klientce",
      blocks: [
        {
          ul: [
            "Bez wody, bez pary i bez pływania przez tak długo, jak zaleca producent kleju, zwykle 24 do 48 godzin.",
            "Bez produktów na bazie olejów przy nasadzie rzęs, bo olej osłabia klej.",
            "Codziennie delikatnie szczotkuj rzęsy czystą szczoteczką.",
            "Bez pocierania, ciągnięcia i zalotki.",
            "Wróć na uzupełnienie po 2–3 tygodniach.",
          ],
        },
        { img: { src: img("chai-mi-noi-moi-ngay-tai-nha"), alt: "Klientka w kremowym jedwabnym szlafroku szczotkuje przedłużone rzęsy czystą szczoteczką przed lustrem", caption: "Codzienne szczotkowanie czystą szczoteczką sprawia, że rzęsy układają się równo." } },
        { p: "Kolejne uzupełnienie zarezerwuj, zanim klientka wyjdzie. Jeśli salon korzysta z VaraaAi, możesz [zarezerwować wizytę](lesson:lich-hen) od razu przy recepcji i pozwolić systemowi wysłać przypomnienie; wskazówki dotyczące pielęgnacji można wysłać klientce jeszcze raz w [wiadomości](lesson:tin-nhan-ai)." },
        { p: "Po wyjściu klientki: zużyte szczoteczki, patyczki i płatki wyrzucasz do kosza z pokrywą. Pęsety czyścisz i dezynfekujesz po każdej klientce, jak w lekcji [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu). Leżankę i stół roboczy wycierasz." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić rzęsy klasyczne, krok po kroku",
    id: "jak-zrobic-rzesy-klasyczne-krok-po-kroku",
    after: "zanim-zaczniesz-wywiad-i-kiedy-nie-pracowac",
    lead: "Dwanaście kroków w kolejności z filmu lekcji. Pierwsze pięć to przygotowanie, a staranne przygotowanie sprawia, że przyklejanie idzie szybko.",
    supplies: [
      "Paletki z rzęsami klasycznymi, posortowane według długości",
      "Klej do rzęs i kamień nefrytowy lub pierścień na klej",
      "Prosta pęseta do izolacji, zagięta pęseta do aplikacji",
      "Środek do oczyszczania rzęs i miękka szczoteczka",
      "Żelowe płatki pod oczy i medyczna taśma papierowa",
      "Jednorazowe szczoteczki do rzęs i małe patyczki z waty",
    ],
    steps: [
      {
        name: "Przeprowadź wywiad",
        text: "Umyj ręce, a potem porozmawiaj z klientką, gdy ma otwarte oczy: alergie, wcześniejsze reakcje na klej, zdrowie oczu, soczewki kontaktowe, oczekiwany efekt. Jeśli oczy sprawiają problem, nie pracuj.",
      },
      {
        name: "Zadbaj o naprawdę wygodną pozycję klientki",
        text: "Poduszka pod kark, lekki koc, może mała poduszka pod kolana. Pełny zestaw klasyczny trwa zwykle półtorej do dwóch godzin, a klientka leży nieruchomo z zamkniętymi oczami. Im bardziej jest zrelaksowana, tym mniej poruszają się jej oczy.",
      },
      {
        name: "Oczyść naturalne rzęsy",
        text: "Tłuszcz, krem czy cień zostawione na rzęsach osłabiają wiązanie. Przy zamkniętych oczach klientki delikatnie przeczesz rzęsy miękką szczoteczką ze środkiem do oczyszczania, od nasady do końcówek. Spłucz czystą wodą i dokładnie osusz małym wentylatorem albo pozwól wyschnąć samoistnie.",
        image: { src: img("lam-sach-mi-that-bang-bot-rua-mi"), alt: "Miękka szczoteczka z pianką do oczyszczania rzęs delikatnie sunie po rzęsach klientki z zamkniętymi oczami" },
      },
      {
        name: "Załóż żelowe płatki pod oczy",
        text: "Płatek zakrywa wszystkie dolne rzęsy, żeby żadna nie skleiła się z górnymi. Jego górna krawędź leży tuż pod linią dolnych rzęs i nie dotyka linii wodnej ani oka; jeśli dotyka, klientka czuje drapanie i pieczenie, a po zabiegu ma czerwone oczy. Do dolnych rzęs, które nadal wystają, użyj małego kawałka medycznej taśmy papierowej.",
        image: { src: img("dan-mieng-lot-gel-duoi-mat"), alt: "Biały półksiężycowaty żelowy płatek założony pod zamkniętym okiem klientki, całkowicie zakrywa dolne rzęsy" },
      },
      {
        name: "Przeszczotkuj i oceń rzęsy",
        text: "Przeszczotkuj jednorazową szczoteczką, żeby rzęsy się rozdzieliły i ułożyły równo. Zobacz, które rzęsy są mocne i długie, a które młode, krótkie i cienkie, żeby dobrać długość i grubość dla każdej strefy.",
      },
      {
        name: "Przygotuj stanowisko",
        text: "Paletki z rzęsami posortowane według długości, kamień nefrytowy lub pierścień ze świeżą kroplą kleju, prosta i zagięta pęseta, jednorazowe szczoteczki i patyczki. Zakręć butelkę kleju od razu po odlaniu i trzymaj kroplę z dala od twarzy klientki.",
        image: { src: img("dung-cu-noi-mi-classic"), alt: "Biała kamienna tacka ze złotym obrzeżem, a na niej butelka kleju do rzęs, rzęsy w paletkach posortowane według długości, kamień nefrytowy z kroplą kleju, dwie pęsety i szczoteczka do rzęs" },
      },
      {
        name: "Wyizoluj dokładnie jedną naturalną rzęsę",
        text: "Trzymaj prostą pęsetę w niedominującej dłoni, wsuń ją między rzęsy, lekko rozewrzyj końcówki i odsuń sąsiednie rzęsy, tak żeby jedna naturalna rzęsa stała sama.",
        image: { src: img("tach-mot-soi-mi-that-bang-nhip"), alt: "Dwie pęsety w dłoniach technika w czarnych rękawiczkach, prosta izoluje pojedynczą naturalną rzęsę na linii rzęs klientki" },
      },
      {
        name: "Chwyć doczepkę i zanurz ją w kleju",
        text: "Zagiętą pęsetą w dominującej dłoni chwyć doczepkę blisko nasady, tam gdzie jest gruba i prosta. Zanurz w kropli kleju tylko nasadę, około 1–2 mm, i delikatnie wyciągnij. Klej ma być cienki i równy, bez kulki.",
        image: { src: img("nhung-chan-soi-mi-vao-giot-keo"), alt: "Zagięta pęseta trzyma doczepkę, której nasada dotyka czarnej kropli kleju na kamieniu nefrytowym" },
      },
      {
        name: "Przyklej tuż od powieki",
        text: "Ułóż doczepkę wzdłuż wyizolowanej naturalnej rzęsy, w tym samym kierunku. Jej nasada leży około 0,5–1 mm od skóry powieki i nigdy jej nie dotyka. Delikatnie dociśnij, żeby przylegała, przytrzymaj chwilę, żeby klej chwycił, puść najpierw zagiętą pęsetę, a pęsetę do izolacji na końcu.",
        image: { src: img("gan-soi-mi-noi-doc-theo-mi-that"), alt: "Technik zagiętą pęsetą układa doczepkę wzdłuż naturalnej rzęsy, którą prosta pęseta trzyma osobno" },
      },
      {
        name: "Sprawdź, czy nie ma sklejek",
        text: "Po każdej strefie przeciągnij prostą pęsetą od nasady do końcówek. Każda rzęsa musi stać osobno; każdą sklejkę od razu rozdziel. Trzymaj się zasady długości: najkrótsze w wewnętrznym kąciku, stopniowo coraz dłuższe ku zewnętrznemu.",
      },
      {
        name: "Wykończ",
        text: "Jeszcze raz przeszczotkuj rzęsy i porównaj oboje oczu: długość, gęstość i skręt muszą być wyrównane. Bardzo delikatnie zdejmij płatki, gdy oczy klientki są nadal zamknięte, a potem poproś, żeby powoli je otworzyła. Jeśli oczy pieką lub łzawią, niech je znów zamknie i chwilę odpocznie.",
      },
      {
        name: "Omów pielęgnację i posprzątaj",
        text: "Powiedz klientce, żeby rzęsy były suche tak długo, jak zaleca producent kleju, żeby unikała produktów na bazie olejów przy nasadzie, codziennie szczotkowała rzęsy i umówiła uzupełnienie za 2–3 tygodnie. Potem wyrzuć rzeczy jednorazowe, wyczyść i zdezynfekuj pęsety, a leżankę i stół wytrzyj.",
      },
    ],
  },
  faq: [
    {
      q: "Ile trwa zrobienie rzęs klasycznych 1:1?",
      a: "Pełny zestaw klasyczny trwa zwykle około półtorej do dwóch godzin. Klientka przez cały czas leży nieruchomo z zamkniętymi oczami, więc stylistka od początku dba o jej naprawdę wygodną pozycję.",
    },
    {
      q: "Czym różni się przedłużanie klasyczne od objętościowego?",
      a: "Klasyka to 1:1, jedna doczepka na jedną naturalną rzęsę, dla naturalnego, rozdzielonego efektu. Objętość to przyklejanie wachlarzyka z kilku bardzo cienkich doczepek do jednej naturalnej rzęsy, dla pełniejszej linii rzęs. Izolowanie, zanurzanie i przyklejanie z klasyki to podstawa do nauki objętości.",
    },
    {
      q: "W jakiej odległości od powieki kleić rzęsy?",
      a: "Około 0,5–1 mm, nigdy na skórze. Klej lub doczepka na powiece drapie i może powodować podrażnienie.",
    },
    {
      q: "Kiedy po przedłużaniu rzęs można umyć twarz?",
      a: "Zgodnie z czasem wskazanym przez producenta kleju, zwykle 24–48 godzin bez wody na rzęsach, bez pary i bez pływania. Potem nadal najlepiej unikać produktów na bazie olejów przy nasadzie rzęs.",
    },
    {
      q: "Co zrobić, gdy klientce pieką oczy podczas przedłużania rzęs?",
      a: "Przerwij, pozwól jej odpocząć z zamkniętymi oczami i sprawdź, czy któryś płatek nie dotyka linii wodnej. Jeśli klej dostanie się do oka, od razu przepłucz je dużą ilością czystej wody i skieruj klientkę do lekarza.",
    },
    {
      q: "Jak często trzeba uzupełniać przedłużane rzęsy?",
      a: "Po około 2–3 tygodniach. Umów uzupełnienie, zanim klientka wyjdzie, żeby nie musiała o nim pamiętać.",
    },
  ],
  related: ["mi-classic-hieu-dung", "mi-chuan-bi", "mi-volume", "mi-dam-thao"],
};

export default article;
