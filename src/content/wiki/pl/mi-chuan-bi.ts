import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-chuan-bi/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-przygotowac-rzesy-do-przedluzania",
  lesson: "mi-chuan-bi",
  category: "lash",
  title: "Jak przygotować rzęsy do przedłużania: 11 kroków od karty wywiadu do tacki z narzędziami",
  metaTitle: "Jak przygotować rzęsy do przedłużania: 11 kroków dla stylistek",
  metaDescription:
    "Jak przygotować rzęsy do przedłużania: wywiad, oględziny oczu, próba uczuleniowa, soczewki, demakijaż bez oleju, osuszanie, płatki pod oczy, taśma i primer.",
  keyword: "jak przygotować rzęsy do przedłużania",
  keywords: ["przygotowanie do przedłużania rzęs krok po kroku", "jak założyć płatki pod oczy do przedłużania rzęs", "oczyszczanie rzęs przed przedłużaniem", "jak używać primera do rzęs", "oklejanie dolnych rzęs taśmą", "lista kontrolna przed przedłużaniem rzęs", "płyn do demakijażu bez oleju przed przedłużaniem rzęs"],
  excerpt: "Wszystko, co dzieje się przed przyklejeniem pierwszej rzęsy: wywiad, oględziny oczu, próba uczuleniowa, leżanka, oczyszczanie, płatki pod oczy i tacka oraz błędy, przez które klientki mają szczypiące, drapiące oczy.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-chuan-bi-giuong-trong-studio"),
    alt: "Stylistka rzęs w kremowej bluzce rozkłada świeże prześcieradło na leżance w przestronnym studiu z białymi kamiennymi ścianami i fioletowymi aksamitnymi zasłonami",
  },
  takeaways: [
    "Wywiad przeprowadź, gdy klientka **ma jeszcze otwarte oczy**, na papierowej karcie lub tablecie, a potem pozwól jej przeczytać zapisane odpowiedzi i je potwierdzić.",
    "Nowe klientki: próba uczuleniowa zgodnie z opisem producenta kleju, często 24 do 48 godzin przed zabiegiem, **tym klejem, którego użyjesz**, z zapisaniem daty.",
    "Rzęsy muszą być odtłuszczone i całkiem suche: demakijaż bez oleju, oczyszczanie od nasady do końcówek, spłukanie, a potem mały wentylator.",
    "Płatki pod oczy zakrywają wszystkie dolne rzęsy, górna krawędź leży tuż pod linią dolnych rzęs, **nigdy na linii wodnej**.",
    "Taśmę przyklejasz tylko do płatka i policzka. Płatki i taśma nigdy nie dotykają samego oka.",
  ],
  intro: [
    "Jak przygotować rzęsy do przedłużania? To wszystko od wejścia klientki do gabinetu aż do chwili tuż przed przyklejeniem pierwszej rzęsy. Nic z tego nie wygląda efektownie, ale krzywo założony płatek albo linia rzęs z resztkami tłuszczu będą prześladować stylistkę przez następne dwie godziny.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Przygotowanie rzęs krok po kroku” z kursu o rzęsach. Przechodzisz jedenaście kroków w kolejności z filmu lekcji, od karty wywiadu do tacki z narzędziami, i kończysz dokładnie tam, gdzie zaczyna się artykuł [jak zrobić rzęsy klasyczne](lesson:mi-classic) z przyklejaniem rzęs.",
  ],
  sections: [
    {
      id: "co-obejmuje-przygotowanie-do-przedluzania-rzes-trzy-grupy-za",
      title: "Co obejmuje przygotowanie do przedłużania rzęs: trzy grupy zadań",
      blocks: [
        { p: "Jedenaście kroków można połączyć w trzy części. Zapamiętaj te trzy części, a o żadnym zadaniu nie zapomnisz, nawet jeśli wypadnie ci z głowy szczegółowa kolejność." },
        {
          table: {
            head: ["Grupa", "Co obejmuje", "Po co to jest"],
            rows: [
              ["Klientka", "Wywiad, oględziny oczu i naturalnych rzęs, omówienie zabiegu, zanim się położy, próba uczuleniowa u nowych klientek", "Wiesz, czy dziś jest dzień na zabieg, a klientka wie, co ją czeka"],
              ["Stanowisko", "Wytarta leżanka, świeże prześcieradło i wkładka pod głowę, lampa, czyste ręce i nowe rękawiczki, tacka z narzędziami", "Wszystko, co dotyka klientki, jest czyste, a ty nie musisz wstawać od leżanki w trakcie zabiegu"],
              ["Rzęsy", "Soczewki wyjęte, makijaż zmyty, oczyszczanie, suszenie, płatki, taśma, szczotkowanie, primer", "Rzęsy bez tłuszczu, suche, równo rozdzielone, a dolne rzęsy całkowicie zakryte"],
            ],
          },
        },
        { p: "Uzasadnienie każdego pytania z wywiadu, sposób odczytania próby uczuleniowej i kiedy przełożyć wizytę wyjaśnia artykuł teoretyczny o [próbie uczuleniowej i wywiadzie przed przedłużaniem rzęs](lesson:mi-chuan-bi-hieu-dung)." },
      ],
    },
    {
      id: "dlaczego-rzesy-przed-przedluzaniem-musza-byc-odtluszczone-i",
      title: "Dlaczego rzęsy przed przedłużaniem muszą być odtłuszczone i całkiem suche",
      blocks: [
        { p: "Klej do rzęs wiąże się z czystą, suchą rzęsą. Tłuszcz z kremów, cieni czy resztek tuszu osłabia wiązanie, choćby aplikacja była potem bardzo staranna. Dlatego oczyszczanie odbywa się w trzech warstwach pod rząd: klientka zmywa makijaż, stylistka oczyszcza rzęsy, a potem, jeśli producent kleju tak zaleca, nakłada primer." },
        { img: { src: img("tay-trang-mat-khong-dau-truoc-khi-noi-mi"), alt: "Blondynka w kremowym swetrze siedzi na krześle i przeciera okolice oczu wacikiem przed wizytą na przedłużanie rzęs", caption: "Cienie, tusz i krem zmywa się płynem do demakijażu bez oleju." } },
        { p: "Płyn do demakijażu musi być bez oleju, bo inaczej samo oczyszczanie zostawi tłuszcz na rzęsach. Po oczyszczeniu i spłukaniu rzęsy dokładnie się suszy. Wilgotne rzęsy też słabo trzymają klej." },
        { img: { src: img("lam-kho-mi-bang-quat-nho"), alt: "Dłoń w czarnej rękawiczce trzyma mały kremowy ręczny wentylator i suszy rzęsy klientki leżącej z zamkniętymi oczami", caption: "Mały wentylator trzymasz z dala od twarzy i suszysz, aż rzęsy będą całkiem suche." } },
        { note: "Soczewki kontaktowe wyjmuje się w pierwszej kolejności, bo opary kleju i płyny mogą zbierać się pod soczewką. Zapytaj o soczewki w karcie wywiadu, żeby klientka mogła je wyjąć, zanim się położy.", kind: "warn", title: "Soczewki kontaktowe" },
      ],
    },
    {
      id: "bledy-przy-platkach-pod-oczy-i-tasmie",
      title: "Błędy przy płatkach pod oczy i taśmie",
      blocks: [
        { p: "Zakładanie płatków to krok, który w całym przygotowaniu najczęściej wykonuje się niedbale, a klientka czuje go najbardziej." },
        {
          table: {
            head: ["Błąd", "Co się dzieje", "Jak go uniknąć"],
            rows: [
              ["Krawędź płatka dotyka linii wodnej", "Drapanie, pieczenie, łzawienie i zaczerwienione oczy po wizycie", "Poproś klientkę, żeby lekko spojrzała w górę, gdy zakładasz płatek; potem zapytaj, czy nie drapie, i popraw"],
              ["Płatek za nisko lub krzywo", "Dolne rzęsy wystają w zewnętrznym kąciku i zostają przyklejone do górnych; przy otwieraniu oczu ciągną boleśnie", "Dokładnie sprawdź krawędź płatka, szczególnie w zewnętrznym kąciku"],
              ["Taśma dotyka oka", "Drapanie i podrażnienie; płatki i taśma nigdy nie dotykają samego oka", "Taśma do dolnych rzęs trafia tylko na płatek i policzek"],
              ["Taśma na powiece naklejona zbyt mocno", "Klientka czuje dyskomfort przez cały zabieg", "Naklejaj ją delikatnie i pytaj, czy nie ciągnie"],
            ],
          },
        },
        { note: "Jeśli klientka mówi, że coś drapie, popraw to od razu. Nie pozwalaj jej wytrzymywać: niewygodne oczy poruszają się bardziej, a przedłużanie staje się trudniejsze.", kind: "tip", title: "Jedno pytanie po założeniu płatków" },
      ],
    },
    {
      id: "co-zawsze-wynika-z-instrukcji-producenta-kleju",
      title: "Co zawsze wynika z instrukcji producenta kleju",
      blocks: [
        {
          ul: [
            "Jak wykonać próbę uczuleniową i jak długo po niej czekać.",
            "Czy używać primera i jak.",
            "Zakres wilgotności i temperatury w pomieszczeniu, odpowiedni dla kleju.",
          ],
        },
        { p: "Próba uczuleniowa nie gwarantuje, że klientka nie zareaguje później. Klientkę testowaną wcześniej i tak pytasz za każdym razem, czy oczy były w porządku od ostatniej wizyty. Czerwone lub łzawiące oczy, jęczmień, obrzęknięte lub zaskorupiałe brzegi powiek oznaczają przerwanie, jak w lekcji [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
        { note: "Przepisy dotyczące usług i produktów kosmetycznych różnią się w zależności od kraju, więc sprawdź te, które obowiązują tam, gdzie pracujesz. Ten artykuł jest pomocą szkoleniową, nie uprawnieniem.", kind: "info", title: "Przepisy są różne w różnych krajach" },
      ],
    },
    {
      id: "zapisz-date-i-wynik-proby-uczuleniowej-w-profilu-klientki",
      title: "Zapisz datę i wynik próby uczuleniowej w profilu klientki",
      blocks: [
        { p: "Data próby, klej i wynik mają sens tylko wtedy, gdy kolejna stylistka może je znaleźć. W VaraaAi zapisujesz je w notatkach wewnętrznych w [profilu klientki](lesson:khach-hang), które widzi tylko salon, i tylko za zgodą klientki. Próbę i zabieg możesz zarezerwować jako dwie osobne wizyty w [kalendarzu](lesson:lich-hen), żeby klientka nie musiała pamiętać o odstępie między nimi." },
      ],
    },
  ],
  howTo: {
    title: "Jak przygotować rzęsy do przedłużania, krok po kroku",
    id: "jak-przygotowac-rzesy-do-przedluzania-krok-po-kroku",
    after: "co-obejmuje-przygotowanie-do-przedluzania-rzes-trzy-grupy-za",
    lead: "Jedenaście kroków w kolejności z filmu lekcji. Pierwsze trzy odbywają się, gdy klientka jeszcze siedzi z otwartymi oczami.",
    supplies: [
      "Karta wywiadu na papierze lub tablecie",
      "Chusteczki dezynfekujące, świeże prześcieradło i wkładka pod głowę, poduszka pod kark, lekki koc",
      "Nowe rękawiczki",
      "Płyn do demakijażu bez oleju",
      "Środek do oczyszczania rzęs, miękka szczoteczka, czysta woda, chusteczki, mały wentylator",
      "Płatki pod oczy i medyczna taśma papierowa",
      "Jednorazowe szczoteczki do rzęs i mikroszczoteczki, primer, jeśli producent kleju go zaleca",
      "Paletki z rzęsami, klej, kamień nefrytowy i dwie zdezynfekowane pęsety",
    ],
    steps: [
      {
        name: "Powitaj klientkę i omów kartę wywiadu",
        text: "Umyj ręce i posadź klientkę, gdy ma jeszcze otwarte oczy. Podaj jej kartę wywiadu i zapytaj o alergie, wcześniejsze reakcje na klej lub farbę do rzęs, choroby oczu, niedawne operacje oczu, soczewki kontaktowe, leki i ciążę. Zapytaj, jakiego efektu oczekuje, a potem pozwól jej przeczytać wszystko jeszcze raz i potwierdzić.",
        image: { src: img("tu-van-khach-noi-mi-khi-con-mo-mat"), alt: "Stylistka rzęs w kremowej bluzce siedzi naprzeciw klientki na sofie i zapisuje odpowiedzi na podkładce podczas wywiadu" },
      },
      {
        name: "Obejrzyj oczy i naturalne rzęsy w dobrym świetle",
        text: "Równe światło, klientka siedzi prosto i patrzy w górę. Sprawdź, czy oczy nie są czerwone lub łzawiące, czy nie ma jęczmienia, obrzęku albo skorupek na brzegach powiek. Obejrzyj też naturalne rzęsy: gęste czy rzadkie, mocne czy słabe, czy są złamane rzęsy lub placki wypadania. Jeśli coś wygląda nie tak, przerwij.",
      },
      {
        name: "Omów zabieg, zanim klientka się położy",
        text: "Powiedz jej, że wizyta może trwać od jednej do dwóch godzin, a przez cały czas leży nieruchomo z zamkniętymi oczami. Jeśli oczy zaczną szczypać, będzie jej coś w nich przeszkadzać albo potrzebuje przerwy, ma podnieść rękę zamiast otwierać oczy. Zaproponuj, żeby wcześniej skorzystała z toalety. Klientka, która wie, czego się spodziewać, leży spokojniej, a jej oczy mniej się ruszają.",
      },
      {
        name: "Wykonaj próbę uczuleniową u nowej klientki",
        text: "Postępuj dokładnie według instrukcji producenta kleju, zwykle 24 do 48 godzin przed zabiegiem: kilka rzęs w zewnętrznym kąciku tym klejem, którego użyjesz, albo malutka kropka kleju przy linii rzęs. Poproś, żeby w domu obserwowała, czy nie pojawi się zaczerwienienie, swędzenie lub obrzęk, a w razie czego zadzwoniła do salonu. Zapisz datę, klej i wynik; u klientki testowanej wcześniej otwórz jej profil, sprawdź zapis i zapytaj jeszcze raz.",
      },
      {
        name: "Przygotuj leżankę, lampę i ręce",
        text: "Wytrzyj leżankę chusteczką dezynfekującą, połóż świeże prześcieradło, nową wkładkę pod głowę, poduszkę pod kark i lekki koc. Lampa równo oświetla okolice oczu i nie świeci klientce w twarz. Telefon wyciszony, spokojna muzyka, wygodna temperatura w pomieszczeniu. Potem umyj ręce i załóż nowe rękawiczki.",
        image: { src: img("lau-giuong-noi-mi-bang-khan-khu-khuan"), alt: "Dwie dłonie w czarnych rękawiczkach wycierają chusteczką dezynfekującą kremową powierzchnię leżanki do rzęs, obok leży złożone świeże prześcieradło", caption: "Leżankę wyciera się po każdej klientce, a prześcieradło i wkładka pod głowę zawsze są świeże." },
      },
      {
        name: "Soczewki wyjęte, makijaż zmyty płynem bez oleju",
        text: "Klientka najpierw wyjmuje soczewki kontaktowe, bo opary kleju i płyny mogą utknąć pod soczewką. Makijaż oczu, tusz i krem zmywa się płynem do demakijażu bez oleju. Każdy tłuszcz pozostawiony na rzęsach sprawia, że klej słabo trzyma.",
        image: { src: img("thao-kinh-ap-trong-truoc-khi-noi-mi"), alt: "Dłoń klientki wkłada soczewkę kontaktową do małego pojemnika na kremowym ręczniku, obok stoi butelka z płynem na białym kamiennym stoliku" },
      },
      {
        name: "Oczyść, spłucz i osusz rzęsy",
        text: "Klientka kładzie się z zamkniętymi oczami. Miękką szczoteczką delikatnie przeczesz rzęsy środkiem do oczyszczania, od nasady do końcówek. Spłucz czystą wodą, która delikatnie spływa z góry na dół, a w zewnętrznym kąciku trzymaj chusteczkę. Dokładnie osusz małym wentylatorem trzymanym z dala od twarzy: tylko całkiem suche rzęsy dobrze wiążą klej.",
        image: { src: img("xa-nuoc-sach-sau-khi-rua-mi"), alt: "Stylistka w czarnych rękawiczkach ściska małą butelkę i spłukuje czystą wodą zamknięte rzęsy klientki, trzymając chusteczkę w zewnętrznym kąciku", caption: "Woda spływa delikatnie z góry na dół, a w zewnętrznym kąciku jest chusteczka." },
      },
      {
        name: "Załóż płatki pod oczy",
        text: "Płatek zakrywa wszystkie dolne rzęsy, a jego górna krawędź leży tuż pod linią dolnych rzęs, nigdy na linii wodnej ani na oku. Poproś klientkę, żeby lekko otworzyła oczy i spojrzała w górę, gdy zakładasz płatek, żeby krawędź schowała się pod dolne rzęsy, a potem pozwól jej zamknąć oczy. Zapytaj, czy nie drapie, i od razu popraw. Na koniec sprawdź wzdłuż krawędzi, szczególnie w zewnętrznym kąciku, czy żadna dolna rzęsa nie wystaje.",
        image: { src: img("dan-mieng-lot-duoi-mat-che-kin-mi-duoi"), alt: "Palec w czarnej rękawiczce delikatnie dociska biały płatek pod zamkniętym okiem klientki, płatek całkowicie zakrywa dolne rzęsy" },
      },
      {
        name: "W razie potrzeby użyj taśmy",
        text: "Jeśli jakieś dolne rzęsy nadal wystają, dodaj mały kawałek medycznej taśmy papierowej, tylko na płatek i policzek. Przy opadających powiekach wiele stylistek używa małego kawałka taśmy, który delikatnie unosi skórę powieki, żeby linia rzęs była dobrze widoczna. Naklejaj ją lekko, pytaj, czy nie ciągnie, i nigdy nie przyklejaj taśmy do oka.",
        image: { src: img("dan-bang-dinh-giay-giu-mi-duoi"), alt: "Zbliżenie zamkniętego oka z białym płatkiem, palec w czarnej rękawiczce dokleja pasek papierowej taśmy blisko zewnętrznego kącika" },
      },
      {
        name: "Przeszczotkuj rzęsy i użyj primera, jeśli producent kleju go zaleca",
        text: "Przeszczotkuj rzęsy, żeby się rozdzieliły. Primer usuwa resztki tłuszczu, dzięki czemu klej lepiej się wiąże, i używa się go tylko wtedy, gdy zaleca to producent kleju. Delikatnie przesuń nim po środkowej części i końcówkach rzęs jednorazową mikroszczoteczką, z daleka od nasady i skóry powieki. Potem przeszczotkuj rzęsy jeszcze raz, żeby równo się rozdzieliły.",
        image: { src: img("quet-primer-len-than-mi-truoc-khi-noi"), alt: "Mała jednorazowa mikroszczoteczka delikatnie przesuwa się po rzęsach klientki z zamkniętymi oczami, pod okiem leży biały płatek", caption: "Primer trafia tylko na środek i końcówki rzęs, nigdy na nasadę ani skórę powieki." },
      },
      {
        name: "Przygotuj tackę i zadaj ostatnie pytanie",
        text: "Na tacce: rzęsy w paletkach ułożone według mapy rzęs, kamień nefrytowy ze świeżą kroplą kleju, dwie zdezynfekowane pęsety, szczoteczka do rzęs i jednorazowe mikroszczoteczki. Od razu zakręć klej i sprawdź wilgotność oraz temperaturę w pomieszczeniu według zakresu producenta kleju. Zapytaj klientkę, czy jest jej wygodnie i czy szyja nie boli, i dopiero wtedy przyklej pierwszą rzęsę.",
      },
    ],
  },
  faq: [
    {
      q: "Co trzeba zrobić przed przedłużaniem rzęs?",
      a: "Przeprowadzić wywiad i obejrzeć oczy klientki, wykonać próbę uczuleniową u nowych klientek, wytrzeć leżankę i zmienić prześcieradło, poprosić o wyjęcie soczewek i zmyć makijaż płynem bez oleju, oczyścić i osuszyć rzęsy, założyć płatki na dolne rzęsy, przeszczotkować rzęsy i przygotować tackę. Primer stosuje się tylko wtedy, gdy zaleca go producent kleju.",
    },
    {
      q: "Czy przed przedłużaniem rzęs trzeba zmyć makijaż?",
      a: "Tak. Cienie, tusz i kremy trzeba zmyć płynem do demakijażu bez oleju, bo tłuszcz zostawiony na rzęsach osłabia wiązanie. Potem stylistka dodatkowo oczyszcza rzęsy środkiem do rzęs i całkiem je suszy.",
    },
    {
      q: "Czy można mieć soczewki kontaktowe podczas przedłużania rzęs?",
      a: "Nie, klientka wyjmuje je przed wizytą. Opary kleju i płyny mogą zbierać się pod soczewką, więc soczewki wyjmuje się, żeby chronić oczy.",
    },
    {
      q: "Jak zakłada się płatki pod oczy do przedłużania rzęs?",
      a: "Płatek zakrywa wszystkie dolne rzęsy, a jego górna krawędź leży tuż pod linią dolnych rzęs, ale nie dotyka linii wodnej. Dotykanie linii wodnej powoduje drapanie, pieczenie i czerwone oczy; płatek założony za nisko pozwala dolnym rzęsom uciec i skleić się z górnymi. Poproś klientkę, żeby lekko spojrzała w górę, gdy zakładasz płatek, i zapytaj, czy nie drapie.",
    },
    {
      q: "Jak używa się primera do rzęs?",
      a: "Tylko jeśli zaleca go producent kleju, i dokładnie tak, jak opisuje. Delikatnie przesuń nim po środku i końcówkach rzęs jednorazową mikroszczoteczką, z daleka od nasady i skóry powieki, a potem znów przeszczotkuj rzęsy, żeby równo się rozdzieliły.",
    },
    {
      q: "Jak zrobić próbę uczuleniową u nowej klientki przed przedłużaniem rzęs?",
      a: "Tak, jak opisuje producent kleju, często 24 do 48 godzin przed zabiegiem, tym klejem, którego naprawdę użyjesz: kilka rzęs w zewnętrznym kąciku albo malutka kropka kleju przy linii rzęs. Klientka obserwuje reakcję i daje znać, a salon zapisuje datę, klej i wynik. Próba nie gwarantuje, że później nie wystąpi reakcja.",
    },
  ],
  related: ["mi-chuan-bi-hieu-dung", "mi-classic", "mi-mapping", "ve-sinh-dung-cu"],
};

export default article;
