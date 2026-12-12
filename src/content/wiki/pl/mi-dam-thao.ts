import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-dam-thao/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-zdjac-przedluzane-rzesy",
  lesson: "mi-dam-thao",
  category: "lash",
  title: "Jak zdjąć przedłużane rzęsy i zrobić uzupełnianie w salonie: 12 kroków bez wyrwania ani jednej rzęsy",
  metaTitle: "Jak zdjąć przedłużane rzęsy i uzupełnić je: 12 kroków",
  metaDescription:
    "Zdejmowanie i uzupełnianie rzęs krok po kroku: oględziny, kremowy remover na wiązanie, zsuwanie doczepki, uzupełnienie według mapy, pełne zdjęcie i mycie.",
  keyword: "jak zdjąć przedłużane rzęsy",
  keywords: [
    "jak zrobić uzupełnianie rzęs",
    "uzupełnianie rzęs krok po kroku",
    "zdejmowanie rzęs kremowym removerem",
    "jak używać removera do rzęs",
    "usuwanie odrośniętych przedłużanych rzęs",
    "profesjonalne zdejmowanie przedłużanych rzęs",
    "zdjąć przedłużane rzęsy bez utraty naturalnych",
  ],
  excerpt: "Uzupełnianie to zdjęcie właściwych doczepek i doklejenie właściwych. Zdejmowanie to remover we właściwym miejscu, właściwy czas oczekiwania i delikatne zsunięcie. Dwanaście kroków dla obu zabiegów.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-dam-mi-cho-khach-trong-studio"),
    alt: "Stylistka rzęs z wysokim koczkiem siedzi przy wezgłowiu leżanki z pęsetą i pracuje przy klientce leżącej pod kremowym kocem w studiu z fioletowymi aksamitnymi zasłonami",
  },
  takeaways: [
    "Dwie rzeczy obowiązują przez cały czas: oczy klientki pozostają zamknięte, a **doczepki nigdy się nie wyrywa**.",
    "Przy uzupełnianiu nakładasz tylko **kropkę kremowego removera na wiązanie** zdejmowanej doczepki, jednorazową mikroszczoteczką, nigdy na skórę powieki ani nasadę rzęs.",
    "Jeśli doczepka nie chce się zsunąć, wiązanie nie jest jeszcze miękkie: dodaj trochę więcej, poczekaj dłużej i spróbuj ponownie.",
    "Przy pełnym zdejmowaniu nałóż cienką linię kremu wzdłuż wiązań, **odczekaj czas podany przez producenta**, a potem delikatnie przesuń od nasady do końcówek.",
    "Jeśli klientka ma objawy reakcji, nie rób uzupełnienia: bardzo delikatnie zdejmij cały zestaw i poradź, żeby zgłosiła się do lekarza.",
  ],
  intro: [
    "Jak zdjąć przedłużane rzęsy porządnie? Sprowadza się to do trzech rzeczy: nałożyć remover dokładnie we właściwym miejscu, poczekać wystarczająco długo i pozwolić doczepce zsunąć się samej. Żaden krok nie wymaga ciągnięcia. Uzupełnianie rzęs wykorzystuje dokładnie te same ruchy, tylko zdejmujesz pojedyncze odrośnięte doczepki zamiast całego zestawu, a potem doklejasz nowe.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Uzupełnianie i zdejmowanie rzęs krok po kroku” z kursu o rzęsach. Część pierwsza to siedem kroków uzupełniania klientki, która wraca po kilku tygodniach; część druga to pięć kroków bezpiecznego zdejmowania pełnego zestawu. Obejrzyj film poniżej, żeby zobaczyć, jak się trzyma szczoteczkę i pęsety, potem przeczytaj każdy krok jeszcze raz.",
  ],
  sections: [
    {
      id: "przed-uzupelnianiem-lub-zdejmowaniem-rzes",
      title: "Przed uzupełnianiem lub zdejmowaniem rzęs",
      blocks: [
        { p: "Obie czynności wykonuje się na linii rzęs pełnej kleju, tuż przy oku. Dlatego od początku do końca niezmienne są dwie rzeczy: oczy klientki pozostają zamknięte, a doczepkę nigdy się nie wyrywa. Klej mocno trzyma doczepkę na naturalnej rzęsie, więc wyrwanie doczepki wyrywa z mieszka także naturalną rzęsę." },
        { p: "Dlaczego klientki potrzebują uzupełnienia po 2–3 tygodniach i dlaczego olej nie zastąpi removera, wyjaśnia artykuł [jak często trzeba uzupełniać rzęsy](lesson:mi-dam-thao-hieu-dung). Ten artykuł od razu przechodzi do pracy rąk." },
        {
          table: {
            head: ["Co widzisz, gdy klientka przychodzi", "Co zrobić"],
            rows: [
              ["Zdrowe oczy, rzadszy zestaw, kilka odrośniętych rzęs", "Uzupełnianie: zdejmij to, co trzeba, i doklej nowe doczepki"],
              ["Czerwone, swędzące lub obrzęknięte oczy po ostatniej wizycie albo objawy reakcji teraz", "Bez uzupełniania. Bardzo delikatnie zdejmij cały zestaw i poradź, żeby zgłosiła się do lekarza"],
              ["Zestaw jest zbyt zaniedbany, każda rzęsa krzywa", "Przerwij, powiedz klientce szczerze, jak jest, i zaproponuj zdjęcie wszystkiego oraz wykonanie nowego zestawu"],
            ],
          },
        },
        { note: "Rodzaj removera, jego ilość i czas oczekiwania zawsze wynikają z instrukcji producenta. Przepisy dotyczące usług i produktów kosmetycznych różnią się w zależności od kraju. Ten artykuł jest pomocą szkoleniową, nie uprawnieniem.", kind: "info", title: "Uwaga" },
      ],
    },
    {
      id: "jak-uzywac-removera-do-rzes-wlasciwe-miejsce-wlasciwa-ilosc",
      title: "Jak używać removera do rzęs: właściwe miejsce, właściwa ilość, właściwy czas",
      blocks: [
        {
          table: {
            head: ["Zadanie", "Gdzie go nałożyć", "Ile"],
            rows: [
              ["Zdejmowanie jednej doczepki przy uzupełnianiu", "Dokładnie na wiązanie tej doczepki", "Mała kropka na końcu jednorazowej mikroszczoteczki"],
              ["Zdejmowanie całego zestawu", "Wzdłuż wiązań, trochę z dala od nasady, od wewnętrznego do zewnętrznego kącika", "Cienka linia; nadmiar spływa w stronę oka"],
            ],
          },
        },
        { p: "W obu przypadkach remover pozostaje tylko na rzęsach. Nigdy nie dotyka skóry powieki ani linii wodnej. Przy zdejmowaniu pojedynczych doczepek podczas uzupełniania omija też nasadę rzęs i równe doczepki obok, żeby zostały na miejscu." },
        { note: "Nie spiesz się. Jeśli przesuniesz doczepkę, zanim upłynie czas oczekiwania producenta, a wiązanie jest jeszcze twarde, wyrwiesz naturalną rzęsę. W czasie czekania zostań przy klientce; nie odchodź.", kind: "tip", title: "Poczekaj pełny czas" },
      ],
    },
    {
      id: "najczestsze-bledy-przy-uzupelnianiu-i-zdejmowaniu-rzes",
      title: "Najczęstsze błędy przy uzupełnianiu i zdejmowaniu rzęs",
      blocks: [
        {
          table: {
            head: ["Błąd", "Skutek", "Zrób to zamiast tego"],
            rows: [
              ["Przesuwanie doczepki, zanim wiązanie zmięknie", "Naturalna rzęsa zostaje wyrwana z mieszka", "Dodaj trochę więcej, poczekaj dłużej, spróbuj ponownie"],
              ["Zbyt dużo removera", "Spływa w stronę oka", "Cienka linia, tylko na rzęsach"],
              ["Remover pozostawiony na naturalnej rzęsie po zdjęciu doczepki", "Nowa doczepka słabo się wiąże", "Zetrzyj go, zanim nałożysz nową"],
              ["Przyklejanie do młodej rzęsy, która jest jeszcze za krótka i za cienka", "Młoda rzęsa niesie więcej, niż może", "Zostaw ją na następne uzupełnienie"],
              ["Dłuższe lub grubsze doczepki niż ostatnio, bo klientka chce mocniejszego efektu", "Naturalne rzęsy są przeciążone", "Doczepka zawsze odpowiada temu, co naturalna rzęsa udźwignie"],
              ["Remover pozostawiony na rzęsach po pełnym zdjęciu", "Może podrażniać", "Dokładnie umyj szamponem do rzęs, spłucz czystą wodą, osusz"],
            ],
          },
        },
      ],
    },
    {
      id: "co-zrobic-gdy-klientka-czuje-pieczenie-podczas-zdejmowania",
      title: "Co zrobić, gdy klientka czuje pieczenie podczas zdejmowania",
      blocks: [
        { p: "Zanim nałożysz jakikolwiek remover, powiedz klientce jedną rzecz: jeśli cokolwiek szczypie lub piecze, ma od razu powiedzieć. Remover nie może dostać się do oka, a szczypanie to sygnał, żeby przerwać. Nie przyspieszaj, żeby skończyć, i nie proś, żeby otworzyła oczy i sprawdziła. Przerwij, zetrzyj remover i postępuj jak w lekcji [Incydenty](lesson:xu-ly-su-co)." },
        { p: "Gdy zestaw zdejmuje się z powodu reakcji, skóra wokół oczu jest wrażliwa. Pracuj bardzo delikatnie i powoli i nie dodawaj żadnego niepotrzebnego produktu. Potem poradź jej wizytę u lekarza i zanotuj to w profilu. Objawy alergii na klej opisuje lekcja [Alergie i substancje chemiczne](lesson:di-ung-hoa-chat)." },
        { p: "Płatki pod oczy są potrzebne także przy pełnym zdejmowaniu. Tu dodatkowo chronią skórę i dolne rzęsy przed removerem, więc załóż je starannie." },
      ],
    },
    {
      id: "po-wizycie-sprzatanie-zapis-i-rezerwacja-uzupelnienia",
      title: "Po wizycie: sprzątanie, zapis i rezerwacja uzupełnienia",
      blocks: [
        { p: "Zużyte patyczki, mikroszczoteczki i płatki wrzucasz do kosza z pokrywą. Pęsety czyścisz i dezynfekujesz jak w lekcji [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
        { img: { src: img("bo-do-dung-mot-lan-vao-thung-co-nap"), alt: "Dłoń w czarnej rękawiczce wrzuca rzeczy jednorazowe do białego kosza z pokrywą na kamiennym stole, w tle klientka odpoczywa na leżance", caption: "Rzeczy jednorazowe trafiają od razu do kosza z pokrywą po każdej klientce." } },
        { p: "Kolejne uzupełnienie zarezerwuj, gdy klientka jest jeszcze w salonie, zwykle za 2–3 tygodnie. Potem zapisz cztery rzeczy w notatkach wewnętrznych w [profilu klientki](lesson:khach-hang) w VaraaAi: jak rzęsy się trzymały, ile doczepek zdjęto, przyczynę ewentualnego wypadania i przekazane zalecenia. Następnym razem osoba robiąca uzupełnienie będzie wiedzieć, na co uważać." },
        { note: "Przed uzupełnieniem otwórz mapę rzęs w notatkach wewnętrznych klientki, a po zakończeniu zaktualizuj notatki. Uzupełnienie wykonane według tej samej mapy wygląda równie równo jak pierwszy zestaw.", kind: "tip", title: "Mapa rzęs jest w profilu klientki" },
        { p: "Jeśli salon przyjmuje rezerwacje przez VaraaAi, utwórz [wizytę](lesson:lich-hen) na uzupełnienie od razu przy recepcji i trzymaj „Uzupełnianie rzęs” oraz „Zdejmowanie rzęs” jako dwie osobne pozycje w [usługach](lesson:dich-vu), żeby klientki rezerwowały zabieg, którego naprawdę potrzebują." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić uzupełnianie rzęs i zdjąć przedłużane rzęsy, krok po kroku",
    id: "jak-zrobic-uzupelnianie-rzes-i-zdjac-przedluzane-rzesy-krok",
    after: "przed-uzupelnianiem-lub-zdejmowaniem-rzes",
    lead: "Kroki od 1 do 7 to uzupełnianie. Kroki od 8 do 12 to zdejmowanie całego zestawu.",
    supplies: [
      "Remover do rzęs, używany zgodnie z instrukcją producenta (w lekcji jest to krem)",
      "Jednorazowe mikroszczoteczki i patyczki z waty",
      "Szampon do rzęs, miękka szczoteczka i czysta woda",
      "Płatki pod oczy",
      "Prosta pęseta i pęseta do aplikacji",
      "Doczepki i klej zgodne z zapisaną mapą klientki (do uzupełnienia)",
      "Jednorazowe szczoteczki do rzęs",
    ],
    steps: [
      {
        name: "Uzupełnianie: przywitaj klientkę i obejrzyj oczy",
        text: "Klientka siedzi z otwartymi oczami. Zapytaj, czy po ostatniej wizycie oczy były czerwone, swędzące lub obrzęknięte, ile rzęs wypadło i czy coś jej przeszkadzało. Obejrzyj oczy w dobrym świetle. Każdy objaw reakcji oznacza brak uzupełniania: przejdź do pełnego zdjęcia zestawu.",
        image: { src: img("nhin-mat-khach-duoi-anh-sang-truoc-khi-dam-mi"), alt: "Stylistka rzęs w czarnych rękawiczkach trzyma lupę i ogląda otwarte oko siedzącej klientki w jasnym świetle lampy pierścieniowej w studiu" },
      },
      {
        name: "Oczyść rzęsy i załóż płatki",
        text: "Klientka kładzie się z zamkniętymi oczami. Umyj zarówno doczepki, jak i naturalne rzęsy szamponem do rzęs miękką szczoteczką, bo po kilku tygodniach przy nasadzie gromadzą się tłuszcz i kurz. Spłucz czystą wodą, dokładnie osusz, a potem załóż płatki, które zakrywają wszystkie dolne rzęsy i nie dotykają linii wodnej, jak w artykule [przygotowanie do przedłużania rzęs](lesson:mi-chuan-bi).",
      },
      {
        name: "Obejrzyj każdą rzęsę",
        text: "Przeszczotkuj, a potem delikatnie przesuń prostą pęsetą po linii rzęs i obejrzyj po kolei każdą rzęsę. Szukaj odrośniętych doczepek, u których wiązanie jest daleko od powieki, a doczepka jest obrócona bokiem lub odstaje. Szukaj też sklejek i luźnych doczepek. Te schodzą; równe zostają.",
        image: { src: img("kiem-tra-tung-soi-mi-noi-bang-nhip-thang"), alt: "Czubek prostej pęsety w dłoni w czarnej rękawiczce unosi odrośniętą doczepkę odstającą w zewnętrznym kąciku zamkniętego oka klientki" },
      },
      {
        name: "Nałóż remover tylko na wiązanie",
        text: "Nabierz trochę kremowego removera na koniec jednorazowej mikroszczoteczki. Nałóż go tylko na wiązanie zdejmowanej doczepki, nigdy na skórę powieki ani nasadę rzęs. Odczekaj czas podany przez producenta, żeby wiązanie zmiękło.",
        image: { src: img("cham-kem-thao-vao-moi-keo-cua-mot-soi-mi"), alt: "Mała mikroszczoteczka z watą na końcu w dłoni w czarnej rękawiczce nakłada odrobinę różowego kremowego removera na jedną doczepkę, oko klientki jest zamknięte nad białym płatkiem" },
      },
      {
        name: "Zsuń doczepkę, nigdy nie wyrywaj",
        text: "Jedna pęseta trzyma naturalną rzęsę nieruchomo, a druga delikatnie zsuwa doczepkę ku końcówce i ściąga ją. Jeśli się nie zsuwa, wiązanie nie jest jeszcze miękkie: dodaj trochę więcej, poczekaj dłużej i spróbuj ponownie. Potem zetrzyj resztki removera z naturalnej rzęsy, żeby nowa doczepka dobrze się związała.",
        image: { src: img("truot-soi-mi-noi-ra-bang-hai-nhip"), alt: "Dwie pary pęset w dłoniach w czarnych rękawiczkach, jedna trzyma naturalną rzęsę, a druga zsuwa ku końcówce doczepkę pokrytą różowym removerem" },
      },
      {
        name: "Uzupełnij według zapisanej mapy",
        text: "Na naturalnych rzęsach, które właśnie zostały uwolnione, i na młodych rzęsach, które urosły dość długie, izoluj jedną rzęsę po drugiej i przyklejaj jak w lekcji o rzęsach [klasycznych](lesson:mi-classic) lub [objętościowych](lesson:mi-volume), według mapy z profilu klientki. Młode rzęsy, które są jeszcze za krótkie i za cienkie, zostaw na następny raz. Nigdy nie dawaj dłuższych ani grubszych doczepek niż ostatnio tylko dlatego, że klientka chce mocniejszego efektu.",
      },
      {
        name: "Sprawdź sklejki i zakończ",
        text: "Po każdej strefie przeciągnij pęsetą od nasady do końcówek: każda rzęsa musi stać osobno. Znów przeszczotkuj, porównaj oboje oczu i zdejmij płatki, gdy oczy klientki są jeszcze zamknięte. Umów kolejne uzupełnienie i zapisz wizytę w jej profilu.",
      },
      {
        name: "Zdejmowanie: załóż płatki i omów zabieg z klientką",
        text: "Załóż płatki starannie, żeby zakrywały wszystkie dolne rzęsy; teraz chronią też skórę i dolne rzęsy przed removerem. Oczy klientki pozostają zamknięte. Poproś, żeby od razu powiedziała, gdy cokolwiek zacznie szczypać lub piec.",
      },
      {
        name: "Nałóż cienką linię kremu wzdłuż wiązań",
        text: "Mikroszczoteczką nałóż cienką linię kremowego removera wzdłuż wiązań, trochę z dala od nasady, od wewnętrznego do zewnętrznego kącika. Krem pozostaje tylko na rzęsach, z dala od skóry powieki i linii wodnej, bez nadmiaru. Odczekaj czas producenta i zostań przy klientce.",
        image: { src: img("boi-kem-thao-mi-doc-moi-keo"), alt: "Mikroszczoteczka w dłoni w czarnej rękawiczce rysuje cienką linię różowego kremowego removera wzdłuż przedłużonych rzęs klientki z zamkniętymi oczami i płatkiem pod okiem" },
      },
      {
        name: "Delikatnie przesuń od nasady do końcówek",
        text: "Patyczkiem z waty lub czystą mikroszczoteczką delikatnie przesuwaj po rzęsach od nasady do końcówek. Doczepki zsuwają się i opadają na płatek. Przy każdym ruchu używaj czystej strony lub świeżego patyczka. Jeśli któreś nadal się trzymają, dodaj więcej kremu i poczekaj; nigdy nie ciągnij.",
        image: { src: img("vuot-mi-noi-tu-chan-ra-ngon-bang-que-bong"), alt: "Patyczek z waty w dłoni w czarnej rękawiczce sunie po rzęsach klientki z zamkniętymi oczami, kilka zdjętych doczepek leży na białym płatku" },
      },
      {
        name: "Zmyj remover",
        text: "Remover pozostawiony na rzęsach może podrażniać. Dokładnie umyj rzęsy szamponem do rzęs, szczotkując od nasady do końcówek, potem spłucz czystą wodą i osusz.",
        image: { src: img("rua-sach-kem-thao-mi-bang-bot-rua-mi"), alt: "Miękka szczoteczka z pianką szamponu do rzęs w dłoni w czarnej rękawiczce szczotkuje rzęsy klientki z zamkniętymi oczami, pod okiem wciąż jest biały płatek" },
      },
      {
        name: "Sprawdź naturalne rzęsy i omów pielęgnację",
        text: "Sprawdź, czy nie została jakaś doczepka lub klej, czy nie ma złamanych lub przerzedzonych miejsc, i zapytaj, czy coś szczypie lub piecze. Delikatnie zdejmij płatki i pozwól klientce powoli otworzyć oczy. Powiedz jej wcześniej, że naturalne rzęsy po zdjęciu często wyglądają na rzadsze, niż pamięta, i że to normalne. Zaleć, żeby nie pocierała oczu, używała produktów bez oleju i delikatnie szczotkowała rzęsy.",
        image: { src: img("mi-that-sau-khi-thao-het-mi-noi"), alt: "Zbliżenie zamkniętego oka po zdjęciu wszystkich doczepek, naturalne rzęsy są krótkie i cienkie, kilka zdjętych doczepek leży na białym płatku" },
      },
    ],
  },
  faq: [
    {
      q: "Czym zdejmuje się przedłużane rzęsy?",
      a: "Profesjonalnym removerem do rzęs; w lekcji używa się kremu, bo zostaje tam, gdzie go nałożysz. Remover zmiękcza klej, a potem doczepki zsuwa się z naturalnych rzęs. Rodzaj produktu, ilość i czas oczekiwania zawsze wynikają z instrukcji producenta.",
    },
    {
      q: "Jak długo trzymać remover do rzęs, zanim zdejmie się doczepki?",
      a: "Dokładnie tyle, ile podaje producent produktu, a to zależy od produktu. Przesunięcie doczepki, zanim wiązanie zmięknie, wyrywa naturalną rzęsę. Jeśli doczepka nadal się nie zsuwa, dodaj trochę removera, poczekaj dłużej i spróbuj ponownie.",
    },
    {
      q: "Czy przy uzupełnianiu zdejmuje się wszystkie stare doczepki?",
      a: "Nie. Przy uzupełnianiu stylistka zdejmuje tylko odrośnięte doczepki, sklejki i luźne, kropką removera na wiązaniu każdej z nich. Równe doczepki nadal blisko powieki zostają. Cały zestaw schodzi dopiero wtedy, gdy stał się zbyt zaniedbany albo klientka ma reakcję.",
    },
    {
      q: "Co zrobić, gdy doczepka nie chce się zsunąć?",
      a: "To znaczy, że wiązanie nie jest jeszcze miękkie. Dodaj trochę removera, poczekaj dłużej i spróbuj ponownie. Nigdy nie ciągnij mocniej, bo ciągnięcie wyrywa naturalną rzęsę z mieszka.",
    },
    {
      q: "Co zrobić, gdy klientce pieką oczy podczas zdejmowania rzęs?",
      a: "Natychmiast przerwij, zetrzyj remover i postępuj według lekcji o incydentach. Remover nie może dostać się do oka, więc oczy klientki przez cały czas są zamknięte, a ona sama powinna wcześniej usłyszeć, że ma od razu powiedzieć, gdy coś zacznie szczypać lub piec.",
    },
    {
      q: "Po co płatki pod oczy przy pełnym zdejmowaniu rzęs?",
      a: "Płatki zakrywają dolne rzęsy i skórę pod okiem, chroniąc skórę, dolne rzęsy i oko przed removerem. Doczepki, które się zsuwają, lądują też na płatku, a nie na twarzy klientki.",
    },
  ],
  related: ["mi-dam-thao-hieu-dung", "mi-classic", "mi-chuan-bi", "xu-ly-su-co"],
};

export default article;
