import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/rua-tay-gang-tay/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "rekawiczki-do-manicure-nitryl-winyl-czy-lateks",
  lesson: "rua-tay-gang-tay",
  category: "safety",
  title: "Rękawiczki do manicure: nitrylowe, winylowe czy lateksowe, kiedy je zmieniać i jak myć ręce",
  metaTitle: "Rękawiczki do manicure: nitrylowe, winylowe czy lateksowe?",
  metaDescription:
    "Rękawiczki do manicure: nitrylowe, winylowe czy lateksowe, kiedy je zmieniać, jak zdejmować, mycie i dezynfekcja rąk oraz maseczki i okulary ochronne.",
  keyword: "rękawiczki do manicure",
  keywords: [
    "rękawiczki nitrylowe czy winylowe",
    "uczulenie na lateks rękawiczki",
    "jak prawidłowo myć ręce",
    "jak zdejmować rękawiczki jednorazowe",
    "jak długo dezynfekować ręce",
    "maseczka na pył z paznokci",
    "rękawiczki ochronne do manicure",
  ],
  excerpt: "Rękawiczki nie zastępują mycia rąk. Jak myć i dezynfekować ręce, wybierać i zmieniać rękawiczki, bezpiecznie je zdejmować i chronić własną skórę.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-deo-gang-tay-nitrile-ben-bon-rua-tay"),
    alt: "Kosmetyczka w kremowej bluzce z krótkim rękawem stoi przy białej kamiennej umywalce i wciąga na dłoń czarną rękawiczkę nitrylową",
  },
  takeaways: [
    "**Rękawiczki nie zastępują mycia rąk.** Rękawiczka to dodatkowa warstwa na dłoniach, które już są umyte i zdezynfekowane.",
    "Myj ręce mydłem przez około 40–60 sekund, dokładnie osusz jednorazowym ręcznikiem papierowym, a potem zdezynfekuj dłonie przed każdym klientem i przed założeniem rękawiczek.",
    "Z trzech popularnych rodzajów rękawiczek zwykle najlepszym wyborem są **nitrylowe**: mocniejsze niż winylowe, lepiej chronią przed chemikaliami i nie zawierają naturalnego lateksu.",
    "Nowa para dla każdego klienta. Wymień od razu, gdy rękawiczka się rozerwie, pobrudzi żelem lub acetonem albo dotknie telefonu, klamki, lampy lub twoich włosów.",
    "Suche, popękane dłonie to miejsce, od którego zaczynają się alergie: letnia woda, dłonie całkiem suche przed założeniem rękawiczek, krem do rąk bez substancji zapachowych.",
  ],
  intro: [
    "Rękawiczki do manicure często uchodzą za znak czystego salonu. Jednak para założona rano i noszona od jednego klienta do drugiego, podczas odbierania telefonu, otwierania drzwi i przyjmowania gotówki, jest równie brudna jak niemyta dłoń. Rękawiczki pomagają tylko wtedy, gdy dłonie w środku są czyste i gdy zmienia się je w odpowiednim momencie.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Higiena rąk, rękawiczki i odzież ochronna” z kursu „Higiena i bezpieczeństwo”. Po jego przeczytaniu będziesz wiedzieć, kiedy i jak myć ręce, jakie rękawiczki kupować, kiedy je zmieniać i jak zdejmować, kiedy potrzebna jest maseczka i okulary ochronne oraz jak przez lata pracy w zawodzie dbać o zdrową skórę własnych dłoni.",
  ],
  sections: [
    {
      id: "dlaczego-myjesz-rece-nawet-gdy-nosisz-rekawiczki",
      title: "Dlaczego myjesz ręce, nawet gdy nosisz rękawiczki",
      blocks: [
        { p: "Twoje dłonie to narzędzie, którego używasz w tej pracy najczęściej, a jednocześnie jedna z głównych dróg, którymi zarazki przenoszą się z jednego klienta na drugiego. Rękawiczka nie przerywa tej drogi, jeśli dłoń w środku nie jest czysta albo jeśli zewnętrzna strona rękawiczki dotknęła wszystkiego dookoła w pomieszczeniu." },
        { p: "Jest jeszcze jeden powód, o którym mało kto pamięta. W rękawiczce dłonie są ciepłe i wilgotne, więc bakterie rozmnażają się bardzo szybko. Dłonie muszą być czyste, zanim założysz rękawiczki, i znowu umyte lub zdezynfekowane, gdy je zdejmiesz." },
        { h3: "Kiedy myć ręce" },
        {
          ul: [
            "Przed każdym klientem i po nim.",
            "Przed założeniem rękawiczek i po ich zdjęciu.",
            "Po skorzystaniu z toalety i po jedzeniu.",
            "Po dotknięciu śmieci lub brudnych narzędzi.",
          ],
        },
        { p: "Wytyczne higieniczne miasta Helsinki w Finlandii, których lekcja używa jako przykładu, mówią to wprost: przed każdym zabiegiem i przed założeniem rękawiczek umyj ręce mydłem, a potem je zdezynfekuj." },
        { img: { src: img("thao-nhan-dong-ho-truoc-khi-rua-tay"), alt: "Dłoń kobiety zsuwa złoty pierścionek przy umywalce, a zegarek i bransoletka już leżą w małej porcelanowej miseczce na kamiennym blacie", caption: "Pierścionki, zegarki i bransoletki zdejmuje się przed rozpoczęciem pracy, a nie przed każdym myciem." } },
        { note: "Przed pracą zdejmij pierścionki, zegarki i bransoletki. Pod spodem chronią się bakterie, do których nie dotrze mydło ani woda, a pierścionki łatwo rozrywają rękawiczki. Własne paznokcie noś krótkie i czyste. Jeśli masz długie lub przedłużone, przy każdym myciu dokładnie szoruj pod nimi.", kind: "info", title: "Obejrzyj dłonie, zanim je umyjesz" },
      ],
    },
    {
      id: "rekawiczki-do-manicure-nitrylowe-winylowe-czy-lateksowe-ktor",
      title: "Rękawiczki do manicure: nitrylowe, winylowe czy lateksowe, które wybrać do salonu",
      blocks: [
        { p: "Trzy rodzaje rękawiczek jednorazowych, które spotyka się w salonach kosmetycznych, różnią się materiałem, a materiał decyduje o dwóch rzeczach: jak bardzo rękawiczka może uczulać i jak dobrze zatrzymuje chemikalia." },
        { img: { src: img("gang-tay-latex-vinyl-nitrile"), alt: "Trzy pary rękawiczek jednorazowych obok siebie na białym kamieniu: kremowe lateksowe, przezroczyste winylowe i czarne nitrylowe", caption: "Od lewej: rękawiczki lateksowe, winylowe i nitrylowe." } },
        {
          table: {
            head: ["Rodzaj rękawiczek", "Zaleta", "Wada"],
            rows: [
              ["Lateksowe (naturalna guma)", "Dobrze przylegają", "Mogą uczulać zarówno stylistkę, jak i klienta, dlatego wiele salonów z nich zrezygnowało"],
              ["Winylowe", "Tanie", "Luźne, łatwo się rozrywają, słabo chronią przed chemikaliami"],
              ["Nitrylowe", "Mocniejsze, lepiej chronią przed chemikaliami, nie zawierają naturalnego lateksu", "Nadal chronią tylko przez krótki czas"],
            ],
          },
        },
        { p: "Do paznokci, rzęs i każdej usługi z użyciem chemikaliów zwykle najlepszym wyborem są rękawiczki nitrylowe. Mimo to żadna rękawiczka jednorazowa nie zatrzymuje chemikaliów w nieskończoność. Żel, płyn akrylowy i klej powoli przenikają przez cienką rękawiczkę w ciągu od kilku do kilkudziesięciu minut, nawet jeśli wcale nie jest rozdarta. Aceton przenika jeszcze szybciej." },
        { note: "Rękawiczkę z żelem lub mokrą od acetonu wymienia się od razu, a nie przeciera i zostawia na ręce. To, co przesiąknęło, leży na skórze do końca zabiegu, a taki powtarzany kontakt prowadzi do alergii. Lekcja [Alergie i chemikalia](lesson:di-ung-hoa-chat) wyjaśnia, jak do tego dochodzi.", kind: "warn", title: "Nieuszkodzona rękawiczka może już nie działać" },
      ],
    },
    {
      id: "kiedy-zmieniac-rekawiczki-i-jak-je-bezpiecznie-zdejmowac",
      title: "Kiedy zmieniać rękawiczki i jak je bezpiecznie zdejmować",
      blocks: [
        { p: "Podstawowa zasada to nowa para dla każdego klienta. Poza tym rękawiczki zmienia się w trakcie zabiegu, gdy tylko:" },
        {
          ul: [
            "rękawiczka się rozerwie lub zrobi się w niej dziura;",
            "pobrudzi się żelem, klejem lub płynem akrylowym albo zmoczy acetonem;",
            "dłoń w rękawiczce dotknie czegokolwiek poza miejscem pracy: telefonu, klamki, lampy, twoich włosów.",
          ],
        },
        { img: { src: img("deo-gang-tay-cam-dien-thoai-la-sai"), alt: "Dłoń w czarnej rękawiczce nitrylowej trzyma telefon, a druga dłoń wciąż spoczywa na dłoni klientki na podłokietniku", caption: "Przykład tego, czego nie robić: rękawiczka, która dotknęła telefonu, jest brudna i trzeba ją wymienić, zanim będziesz pracować dalej." } },
        { p: "Wytyczne z Helsinek podają bardzo codzienny przykład: jeśli podczas zabiegu sięgasz, żeby poprawić lampę, zmieniasz rękawiczki. Rękawiczek jednorazowych nigdy się nie myje ani nie spryskuje alkoholem, żeby użyć ich ponownie." },
        { h3: "Jak zdjąć rękawiczki, nie dotykając brudnej strony" },
        { p: "Zewnętrzna strona zużytej rękawiczki jest brudna. Chodzi o to, żeby gołej skóry dotykała tylko jej wewnętrzna strona." },
        {
          ol: [
            "Chwyć zewnętrzną stronę jednej rękawiczki przy nadgarstku i ściągnij ją tak, żeby wywinęła się na lewą stronę.",
            "Trzymaj zdjętą rękawiczkę w dłoni, która nadal jest w rękawiczce.",
            "Wsuń nagi palec pod mankiet drugiej rękawiczki, dotykając tylko jej wnętrza, i ściągnij ją tak, żeby objęła pierwszą.",
            "Wyrzuć obie do kosza, a potem umyj lub zdezynfekuj ręce.",
          ],
        },
        { img: { src: img("cach-thao-gang-tay-nhum-mat-ngoai"), alt: "Dwie dłonie w czarnych rękawiczkach nitrylowych: jedna chwyta zewnętrzną stronę drugiej rękawiczki tuż przy nadgarstku, żeby ją ściągnąć", caption: "Krok pierwszy: chwyć zewnętrzną stronę przy nadgarstku i ściągnij rękawiczkę na lewą stronę." } },
        { img: { src: img("cach-thao-gang-tay-luon-ngon-vao-mat-trong"), alt: "Naga dłoń wsuwa dwa palce pod mankiet drugiej czarnej rękawiczki, a dłoń w rękawiczce trzyma zwiniętą pierwszą rękawiczkę", caption: "Krok trzeci: gołe palce dotykają tylko wnętrza rękawiczki." } },
      ],
    },
    {
      id: "maseczki-okulary-ochronne-i-odziez-robocza",
      title: "Maseczki, okulary ochronne i odzież robocza",
      blocks: [
        { p: "Kiedy piłujesz i frezujesz, pył unosi się tuż przed twarzą. Najważniejszy jest tu **odciąg przy stole**, bo usuwa pył tam, gdzie powstaje, zanim zdąży się unieść. Maseczka to dopiero druga linia obrony, a każdy jej rodzaj zatrzymuje co innego." },
        {
          table: {
            head: ["Przed czym trzeba się chronić", "Jak się chronić"],
            rows: [
              ["Rozpryski i grubszy pył", "Zwykła maseczka chirurgiczna"],
              ["Drobny pył z piłowania i frezowania", "Odciąg przy stole oraz dobrze dopasowana maska filtrująca cząstki (na przykład FFP2)"],
              ["Opary chemiczne", "Wentylacja. Maseczka nie zatrzymuje oparów"],
              ["Odpryski paznokci, aceton lub środek dezynfekujący w oczach", "Okulary ochronne podczas frezowania, przycinania paznokci, nalewania acetonu lub mieszania środka dezynfekującego"],
            ],
          },
        },
        { img: { src: img("kinh-bao-ho-khau-trang-loc-bui-khi-mai-mong"), alt: "Stylistka paznokci w okularach ochronnych i masce filtrującej pracuje frezarką na paznokciu klientki nad odciągiem pyłu" } },
        { p: "Odzież robocza to także ochrona. Wytyczne z Helsinek zalecają gładką tkaninę, łatwą do prania, bez grubych lub chłonnych dzianin, i częstą zmianę. Przy usługach, które mogą naruszyć skórę, odzież roboczą zmienia się, gdy tylko jest to potrzebne, i co najmniej raz dziennie. Włosy spięte, rękawy krótkie." },
        { p: "Pył i opary dotyczą całego pomieszczenia, nie jednego stołu. Wentylację i rutynę sprzątania omawia lekcja [Codzienne sprzątanie salonu i plan samokontroli](lesson:ve-sinh-tiem)." },
      ],
    },
    {
      id: "dbanie-o-skore-wlasnych-dloni",
      title: "Dbanie o skórę własnych dłoni",
      blocks: [
        { p: "Częste mycie i wiele godzin w rękawiczkach powodują, że skóra robi się sucha, czerwona, a potem pęka. Lekarze nazywają to drażniącym kontaktowym zapaleniem skóry. To więcej niż problem kosmetyczny: chemikalia o wiele łatwiej przenikają przez popękaną skórę, a alergie często zaczynają się właśnie tam." },
        {
          ul: [
            "Myj ręce letnią, nigdy gorącą wodą.",
            "Przed założeniem rękawiczek całkowicie osusz dłonie.",
            "W przerwach i po pracy używaj kremu do rąk bez substancji zapachowych.",
            "Gdy dłonie nie są widocznie brudne, środek do dezynfekcji rąk jest zwykle łagodniejszy dla skóry niż wielokrotne mycie mydłem.",
          ],
        },
        { note: "Jeśli skóra dłoni pozostaje czerwona, swędząca lub popękana i nie goi się, jak najszybciej idź do lekarza. Zdrowe dłonie pozwalają zostać w tym zawodzie na długo.", kind: "warn", title: "Nie czekaj, aż przejdzie" },
      ],
    },
    {
      id: "przepisy-zaleza-od-miejsca-rutyna-jest-potrzebna-wszedzie",
      title: "Przepisy zależą od miejsca, rutyna jest potrzebna wszędzie",
      blocks: [
        { p: "Przykłady w tym artykule pochodzą z wytycznych miasta Helsinki, podanych jako źródło na końcu. Każdy kraj i miasto ma własne wymagania, więc zapytaj organ ochrony zdrowia tam, gdzie pracujesz, o dokładne przepisy obowiązujące twój salon." },
        { p: "Mycie rąk i zmiana rękawiczek stają się nawykiem dopiero wtedy, gdy cały salon robi to tak samo. Jeśli prowadzisz salon w VaraaAi, możesz w [centrum zespołu](lesson:tien-ich-nhom) publikować ogłoszenia i szkolić pracowników według wspólnych zasad, a rękawiczki, ręczniki papierowe i środek do dezynfekcji rąk śledzić w [magazynie](lesson:kho-hang), żeby nikt nie używał rękawiczek ponownie z powodu braku pudełka. Drugą połowę higieny po każdym kliencie, czyli narzędzia, omawia lekcja [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu)." },
      ],
    },
  ],
  howTo: {
    title: "Jak prawidłowo myć ręce i dezynfekować je przed każdym klientem",
    id: "jak-prawidlowo-myc-rece-i-dezynfekowac-je-przed-kazdym-klien",
    after: "dlaczego-myjesz-rece-nawet-gdy-nosisz-rekawiczki",
    lead: "Mycie trwa od około 40 sekund do minuty. Poniższa kolejność przebiega od łatwych miejsc do tych, które pomija się najczęściej.",
    supplies: [
      "Umywalka z bieżącą wodą i mydłem",
      "Jednorazowe ręczniki papierowe",
      "Środek do dezynfekcji rąk",
    ],
    steps: [
      {
        name: "Zmocz dłonie i weź mydło",
        text: "Zmocz obie dłonie i weź trochę mydła. Pocieraj dłoń o dłoń, aż się spieni, a potem pocieraj grzbiet każdej dłoni.",
      },
      {
        name: "Umyj między palcami",
        text: "Spleć palce i pocieraj nimi tam i z powrotem, żeby mydło dostało się między nie. Sama bieżąca woda tych przestrzeni nie czyści.",
      },
      {
        name: "Obejmij i obróć każdy kciuk",
        text: "Obejmij jeden kciuk drugą dłonią i obracaj, potem zamień strony. Kciuk jest najczęściej pomijanym miejscem, choć dotyka narzędzi i klientów tak samo jak każdy inny palec.",
        image: { src: img("rua-tay-dung-cach-xoay-ngon-cai"), alt: "Dwie namydlone dłonie nad umywalką; jedna obejmuje kciuk drugiej, żeby go obrócić i umyć", caption: "Obejmij kciuk drugą dłonią i obracaj." },
      },
      {
        name: "Wyczyść opuszki palców i miejsca pod paznokciami",
        text: "Zbierz opuszki palców razem i pocieraj nimi kolisto o dłoń drugiej ręki, żeby wyczyścić końcówki i okolice pod paznokciami. Stylistki z długimi lub przedłużonymi paznokciami muszą poświęcić temu krokowi więcej uwagi.",
      },
      {
        name: "Umyj nadgarstki i spłucz",
        text: "Pocieraj wokół każdego nadgarstka. Potem dokładnie spłucz pod kranem, aż zniknie całe mydło.",
      },
      {
        name: "Dokładnie osusz i zakręć kran ręcznikiem",
        text: "Osusz jednorazowym ręcznikiem papierowym, bo mokre dłonie przenoszą więcej bakterii niż suche. Tym samym ręcznikiem zakręć kran, żeby czyste dłonie nie dotknęły go ponownie. Nigdy nie susz rąk w ręczniku materiałowym, z którego korzysta cały salon.",
        image: { src: img("khoa-voi-nuoc-bang-giay-lau-tay"), alt: "Dłoń białym ręcznikiem papierowym zakręca mosiężny kran, a obok umywalki leży stos jednorazowych ręczników papierowych" },
      },
      {
        name: "Wcieraj środek dezynfekujący do wyschnięcia",
        text: "Weź tyle, żeby całkowicie zwilżyć obie dłonie, i wcieraj tymi samymi ruchami co przy myciu, aż dłonie całkiem wyschną. Zwykle trwa to około 30 sekund, ale stosuj się do czasu podanego na etykiecie produktu. Widocznie brudne dłonie najpierw się myje, bo środek dezynfekujący nie usuwa brudu.",
        image: { src: img("sat-khuan-tay-xoa-den-khi-kho"), alt: "Dwie gołe dłonie wcierają w siebie środek do dezynfekcji rąk nad kamiennym blatem, obok stoi przezroczysta butelka z pompką bez etykiety" },
      },
    ],
  },
  faq: [
    {
      q: "Czy trzeba myć ręce, jeśli nosi się rękawiczki?",
      a: "Tak. Rękawiczki nie zastępują mycia rąk; to tylko dodatkowa warstwa na czystych dłoniach. Przed założeniem rękawiczek umyj ręce mydłem i zdezynfekuj je, a po zdjęciu umyj lub zdezynfekuj ponownie, bo dłonie w rękawiczkach są ciepłe i wilgotne, a bakterie rozmnażają się szybko.",
    },
    {
      q: "Jakie rękawiczki do manicure wybrać: nitrylowe, winylowe czy lateksowe?",
      a: "Zwykle najlepsze są nitrylowe: są mocniejsze, lepiej odporne na chemikalia i nie zawierają naturalnego lateksu. Rękawiczki lateksowe mogą uczulać zarówno stylistkę, jak i klienta. Winylowe są tanie, ale luźne, łatwo się rozrywają i słabo chronią przed chemikaliami.",
    },
    {
      q: "Czy można spryskać rękawiczki jednorazowe alkoholem i użyć ich ponownie?",
      a: "Nie. Rękawiczek jednorazowych nigdy się nie myje ani nie spryskuje w celu ponownego użycia. Używaj nowej pary dla każdego klienta i wymień ją od razu, gdy rękawiczka się rozerwie, pobrudzi żelem lub acetonem albo dotknie telefonu, klamki, lampy lub twoich włosów.",
    },
    {
      q: "Po co zmieniać rękawiczkę z żelem lub acetonem, jeśli nie jest rozdarta?",
      a: "Dlatego, że rękawiczki jednorazowe chronią tylko przez krótki czas. Żel, płyn akrylowy, klej, a przede wszystkim aceton przenikają przez cienką rękawiczkę do skóry, nawet gdy jest cała. Przetarcie rękawiczki nie usuwa tego, co już przesiąkło.",
    },
    {
      q: "Jak długo myć i dezynfekować ręce?",
      a: "Mycie mydłem trwa około 40–60 sekund, żeby objąć dłonie, grzbiety, przestrzenie między palcami, kciuki, opuszki i nadgarstki. Środek do dezynfekcji rąk wciera się do całkowitego wyschnięcia dłoni, zwykle około 30 sekund, i zawsze przez czas podany na etykiecie produktu.",
    },
    {
      q: "Czy maseczka chirurgiczna chroni przed pyłem z paznokci i oparami chemicznymi?",
      a: "Zwykła maseczka chirurgiczna zatrzymuje tylko rozpryski i grubszy pył. Drobny pył wymaga odciągu przy stole oraz dobrze dopasowanej maski filtrującej cząstki, takiej jak FFP2. Oparów chemicznych maseczka w ogóle nie zatrzymuje; potrzebna jest wentylacja.",
    },
  ],
  related: ["ve-sinh-dung-cu", "di-ung-hoa-chat", "ve-sinh-tiem", "xu-ly-su-co"],
};

export default article;
