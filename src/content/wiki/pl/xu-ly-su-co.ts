import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xu-ly-su-co/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "pierwsza-pomoc-w-salonie-kosmetycznym",
  lesson: "xu-ly-su-co",
  category: "safety",
  title: "Pierwsza pomoc w salonie kosmetycznym: krwawiące skaleczenie, produkt w oku, oparzenie woskiem i omdlenie klienta",
  metaTitle: "Pierwsza pomoc w salonie kosmetycznym: rany, oczy, oparzenia",
  metaDescription:
    "Pierwsza pomoc w salonie kosmetycznym: pierwsza minuta po skaleczeniu, kleju lub chemii w oku, oparzeniu woskiem albo omdleniu klienta oraz karta zdarzenia.",
  keyword: "pierwsza pomoc w salonie kosmetycznym",
  keywords: [
    "co robić, gdy skaleczysz klienta przy manicure",
    "klej do rzęs w oku co robić",
    "co na oparzenie woskiem",
    "omdlenie klienta podczas depilacji",
    "karta zdarzenia w salonie",
    "apteczka w salonie kosmetycznym",
    "skaleczenie cążkami do skórek",
  ],
  excerpt: "Pierwsza minuta po zdarzeniu w salonie: krwawiące skaleczenie, produkt w oku, oparzenie, omdlenie klienta, ukłucie narzędziem. I co robić potem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-mo-hop-so-cuu-trong-salon"),
    alt: "Blond kosmetyczka w kremowej bluzce stoi przy białym kamiennym blacie i otwiera białą apteczkę oznaczoną zielonym krzyżem",
  },
  takeaways: [
    "Każde zdarzenie zaczyna się tak samo: **przerwij pracę**, **zachowaj spokój**, a jeśli zagrożone jest życie, najpierw zadzwoń pod numer alarmowy (w UE 112).",
    "Krwawiące skaleczenie: nowe rękawiczki, czysta gaza przyciśnięta prosto do rany i trzymana nieruchomo, aż krwawienie ustanie.",
    "Produkt w oku: od razu płucz delikatnym strumieniem czystej wody **co najmniej 20 minut**, potem zapewnij pomoc medyczną i zabierz ze sobą butelkę.",
    "Oparzenia termiczne: chłodna bieżąca woda przez co najmniej 10 minut, najlepiej 20. Bez lodu, kremów, olejów ani pasty do zębów.",
    "Potem powiedz klientowi prawdę, tego samego dnia spisz kartę zdarzenia i uzupełnij apteczkę.",
  ],
  intro: [
    "Pierwsza pomoc w salonie kosmetycznym to rzecz, której nikt nie chce potrzebować, ale każdy, kto zostanie w zawodzie dostatecznie długo, się z nią zetknie: krwawiące skaleczenie, kropla chemikaliów w oku, klient, który nagle blednie i mdleje. W takiej chwili nikt nie ma czasu sięgać po książkę. Najlepiej radzą sobie ci, którzy wcześniej przećwiczyli w głowie, co zrobią w pierwszej minucie.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Incydenty: krwawienie, reakcje alergiczne, oparzenia” z kursu „Higiena i bezpieczeństwo”, omawia po kolei każdy rodzaj zdarzenia i to, co robić, gdy sytuacja się uspokoi. Nie zastępuje kursu pierwszej pomocy. W każdym salonie powinna być osoba przeszkolona w udzielaniu pierwszej pomocy.",
  ],
  sections: [
    {
      id: "trzy-rzeczy-ktore-sa-takie-same-w-kazdym-zdarzeniu",
      title: "Trzy rzeczy, które są takie same w każdym zdarzeniu",
      blocks: [
        {
          ol: [
            "**Przerwij pracę.** Nie próbuj dokończyć tego paznokcia ani tego zestawu rzęs.",
            "**Zachowaj spokój.** Klient patrzy na twoją twarz, żeby wiedzieć, czy się bać.",
            "**Jeśli zagrożone jest życie, najpierw zadzwoń pod numer alarmowy.** W Unii Europejskiej wspólny numer to 112.",
          ],
        },
        { note: "Trudności z oddychaniem, obrzęk ust lub twarzy, krwawienie, które nie ustaje, klient, który nie odzyskuje przytomności: wtedy od razu wzywasz pomoc ratunkową, nie czekając, czy samo przejdzie. Zasady udzielania pierwszej pomocy i zgłaszania zdarzeń różnią się w zależności od kraju.", kind: "warn", title: "Kiedy od razu wzywać karetkę" },
        { p: "Numer alarmowy i adres salonu miej zapisane przy recepcji, żeby osoba, która dzwoni, mogła je odczytać, nie musząc ich sobie przypominać." },
      ],
    },
    {
      id: "skaleczenie-klienta-i-krwawienie-pierwsza-pomoc-w-salonie-ko",
      title: "Skaleczenie klienta i krwawienie: pierwsza pomoc w salonie kosmetycznym",
      blocks: [
        { p: "To najczęstsze zdarzenie, zwykle spowodowane cążkami do skórek. Kolejność jest taka: najpierw klient, potem sprzęt." },
        {
          ol: [
            "Przerwij i załóż nowe rękawiczki.",
            "Przyciśnij czystą gazę prosto do rany i trzymaj nieruchomo, aż krwawienie ustanie. Nie unoś jej co chwilę, żeby sprawdzić.",
            "Przepłucz ranę czystą wodą, osusz ją delikatnie i zabezpiecz opatrunkiem.",
            "Powiedz klientowi, żeby utrzymywał ranę w czystości i suchości, i poszedł do lekarza, jeśli w ciągu następnych dni stanie się opuchnięta, zaczerwieniona lub bardziej bolesna.",
          ],
        },
        { img: { src: img("ep-gac-len-vet-cat-chay-mau-o-ngon-tay"), alt: "Stylistka paznokci w czarnych rękawiczkach przyciska złożony kwadrat białej gazy do boku opuszka palca klienta, obok stoi otwarta apteczka", caption: "Przyciśnij gazę prosto do rany i trzymaj nieruchomo." } },
        { p: "Jeśli ucisk nie zatrzymuje krwawienia, wezwij pomoc ratunkową." },
        { h3: "Dopiero potem sprzęt" },
        {
          ul: [
            "Powierzchnię z krwią zawsze się dezynfekuje.",
            "Narzędzie, które spowodowało skaleczenie, nie jest używane ponownie, dopóki nie zostanie wyczyszczone i wysterylizowane zgodnie z lekcją [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu).",
            "Jednorazowe ostrza i igły trafiają do pojemnika na ostre odpady.",
          ],
        },
        { img: { src: img("khu-khuan-mat-ban-va-hop-dung-vat-sac-nhon"), alt: "Dłoń w czarnej rękawiczce przeciera kamienny stół chusteczką dezynfekującą, obok stoją tacka z zużytymi cążkami i pojemnik na ostre odpady" } },
      ],
    },
    {
      id: "klej-do-rzes-farba-lub-aceton-w-oku-co-robic",
      title: "Klej do rzęs, farba lub aceton w oku: co robić",
      blocks: [
        { p: "Gdy klej, farba, aceton lub środek dezynfekujący dostanie się do oka, najważniejsze jest natychmiastowe i długie płukanie. Przecieranie suchą watą i kontynuowanie zabiegu to zła reakcja." },
        {
          ol: [
            "Pozwól, żeby czysta woda, nie gorąca, delikatnie spływała po otwartym oku, nieprzerwanie, przez co najmniej 20 minut.",
            "Jeśli klient nosi soczewki kontaktowe, poproś, żeby je zdjął, jeśli może.",
            "Powiedz klientowi, żeby nie pocierał oka. Pocieranie pogarsza uszkodzenie.",
            "Od razu zapewnij pomoc medyczną i zabierz ze sobą butelkę z produktem, żeby lekarz mógł przeczytać etykietę.",
          ],
        },
        { img: { src: img("rua-mat-khi-hoa-chat-ban-vao-mat"), alt: "Klientka w kremowym szlafroku przechyla głowę nad umywalką, a terapeutka w czarnych rękawiczkach wylewa delikatny strumień wody na jej oko", caption: "Woda delikatnie spływa po otwartym oku, głowa jest przechylona, żeby woda odpływała." } },
        { note: "Przy silnej chemikalii płucz dalej i jednocześnie wezwij pomoc ratunkową. Nie czekaj, aż skończysz płukać.", kind: "warn" },
        { h3: "Gdy klient reaguje na produkt" },
        { p: "Jeśli klient czuje swędzenie, pieczenie, zaczerwienienie lub obrzęk w trakcie zabiegu, przerwij, bardzo delikatnie zdejmij produkt i spłucz dużą ilością wody. Objawy alarmowe to trudności z oddychaniem, zachrypnięty głos, obrzęk ust lub twarzy i zawroty głowy. Jeśli je zobaczysz, od razu wezwij pomoc ratunkową. Zapytaj, czy klient ma przy sobie autostrzykawkę z adrenaliną, pomóż mu przyjąć pozycję, w której najłatwiej mu oddychać, i zostań przy nim. Przyczyny i zapobieganie omawia lekcja [Alergie i chemikalia](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "oparzenia-goracym-woskiem-oparzenia-chemiczne-i-palace-sie-p",
      title: "Oparzenia gorącym woskiem, oparzenia chemiczne i palące się paznokcie pod lampą",
      blocks: [
        { p: "Oparzenia w salonie kosmetycznym mają trzy źródła: zbyt gorący wosk lub narzędzia, chemikalia, takie jak rozjaśniacz lub płyn do trwałej, które parzą skórę głowy, i paznokcie nagrzewające się pod lampą do żelu." },
        { h3: "Oparzenia termiczne: od razu chłodna bieżąca woda" },
        { p: "Przytrzymaj oparzone miejsce pod chłodną bieżącą wodą. Aktualne wytyczne pierwszej pomocy mówią o co najmniej 10 minutach, najlepiej 20. Stały strumień chłodnej wody odciąga ciepło ze skóry. Zdejmij pierścionki i bransoletki przy oparzeniu, zanim miejsce spuchnie." },
        { img: { src: img("xa-nuoc-mat-len-vet-bong-sap-wax"), alt: "Dłoń w czarnej rękawiczce podtrzymuje przedramię klientki pod chłodnym kranem, woda spływa po małej czerwonej plamie po wewnętrznej stronie nadgarstka" } },
        {
          table: {
            head: ["Rób", "Nie rób"],
            rows: [
              ["Chłodna bieżąca woda przez co najmniej 10 minut, najlepiej 20", "Nie przykładaj lodu"],
              ["Zdejmij pierścionki i bransoletki przy oparzeniu, zanim spuchnie", "Nie nakładaj kremu, oleju ani pasty do zębów"],
              ["Po schłodzeniu połóż luźno czystą folię spożywczą", "Nie przebijaj pęcherzy i nie owijaj kończyny ciasno folią spożywczą"],
            ],
          },
        },
        { img: { src: img("che-vet-bong-bang-mang-boc-thuc-pham"), alt: "Terapeutka w czarnych rękawiczkach luźno kładzie arkusz przezroczystej folii spożywczej na przedramieniu klientki leżącym na białym ręczniku", caption: "Folia spożywcza leży luźno na oparzeniu i nie jest owinięta wokół ramienia." } },
        { h3: "Kiedy oparzenie wymaga lekarza" },
        {
          ul: [
            "Oparzenie z pęcherzami większe niż dłoń klienta.",
            "Głębokie oparzenie.",
            "Oparzenie twarzy lub nad stawem.",
            "Każde oparzenie chemiczne.",
          ],
        },
        { h3: "Chemikalia na skórze i gorąco pod lampą" },
        { p: "Gdy chemikalia dostaną się na skórę, płucz dużą ilością wody przez długi czas, zdejmij ręcznik lub odzież nasiąknięte chemikaliami i niczego nie nakładaj na skórę. Gdy klient mówi, że pod lampą do żelu czuje gorąco, pozwól mu od razu wyjąć dłoń. To uczucie pieczenia to znak, że warstwa żelu jest zbyt gruba albo paznokieć stał się cienki." },
      ],
    },
    {
      id: "klient-mdleje-podczas-depilacji-woskiem-lub-po-wstaniu",
      title: "Klient mdleje podczas depilacji woskiem lub po wstaniu",
      blocks: [
        { p: "Omdlenia zdarzają się często podczas depilacji woskiem, gdy ktoś wstaje zbyt szybko po długim leżeniu oraz u klientów, którzy boją się krwi. Zwykle są sygnały ostrzegawcze: klient mówi, że kręci mu się w głowie, blednie lub oblewa się potem." },
        {
          ol: [
            "Od razu połóż klienta, zanim upadnie.",
            "Unieś mu nogi.",
            "Poluzuj kołnierz i otwórz okno, żeby wpuścić świeże powietrze.",
            "Gdy odzyska przytomność, niech jeszcze chwilę odpocznie leżąc, a potem bardzo powoli usiądzie.",
          ],
        },
        { img: { src: img("khach-xiu-nam-ke-cao-hai-chan"), alt: "Klientka leży na plecach na płaskim łóżku kosmetycznym z obiema nogami uniesionymi na dwóch poduszkach, obok stoi terapeutka w kremowej bluzce, okno jest otwarte" } },
        { p: "Większość osób odzyskuje przytomność w mniej niż minutę. Jeśli klient nie obudzi się po minucie, nie oddycha normalnie, ma drgawki lub ból w klatce piersiowej, wezwij pomoc ratunkową." },
      ],
    },
    {
      id: "gdy-narzedzie-uzyte-u-klienta-ukluje-lub-skaleczy-ciebie",
      title: "Gdy narzędzie użyte u klienta ukłuje lub skaleczy ciebie",
      blocks: [
        { p: "Maleńkie ukłucie cążkami, których właśnie użyto u klienta, to nie jest coś, co można zbagatelizować. Niektóre infekcje przenoszą się przez krew, a leczenie zapobiegawcze działa tylko wtedy, gdy zacznie się je wcześnie." },
        {
          ol: [
            "Pozwól ranie delikatnie krwawić pod bieżącą wodą. Nie ściskaj mocno i nie ssij jej.",
            "Umyj dużą ilością wody z mydłem, potem zabezpiecz opatrunkiem.",
            "Od razu powiedz właścicielowi salonu.",
            "Tego samego dnia skontaktuj się z lekarzem lub z medycyną pracy.",
          ],
        },
        { p: "Spryskanie alkoholem i zapomnienie o sprawie to zła reakcja. To, czy możesz dalej pracować z klientami z raną dłoni, omawia lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "po-pierwszej-minucie-szczerosc-karta-zdarzenia-i-apteczka",
      title: "Po pierwszej minucie: szczerość, karta zdarzenia i apteczka",
      blocks: [
        { h3: "Powiedz klientowi prawdę" },
        { p: "Wyjaśnij, co się stało, co zrobiono i na co klient powinien uważać. Przeproś szczerze, bez obwiniania kogokolwiek i bez ukrywania czegokolwiek." },
        { h3: "Tego samego dnia spisz kartę zdarzenia" },
        { p: "Karta zawiera datę i godzinę, kto wykonywał usługę, co się stało, produkt i numer jego partii, co zrobiono i co zalecono klientowi. Potem powiedz właścicielowi salonu, który sprawdzi, czy zgodnie z przepisami obowiązującymi tam, gdzie pracujesz, trzeba poinformować ubezpieczyciela lub organ." },
        { img: { src: img("ghi-bien-ban-su-co-trong-ngay"), alt: "Dłoń ze złotym długopisem pisze w kremowym notesie otwartym na kamiennym stole, obok leży mała biała apteczka" } },
        { p: "W VaraaAi zapisz w notatkach wewnętrznych w profilu klienta, że doszło do zdarzenia i co zalecono; te notatki widzi tylko salon. Zobacz lekcję o [książce klientów](lesson:khach-hang). Pełną kartę zdarzenia przechowuje się tam, gdzie zdecydował właściciel." },
        { h3: "Co powinna zawierać apteczka salonu" },
        {
          ul: [
            "Plastry w kilku rozmiarach, jałowa gaza, bandaże w rolkach i taśma medyczna.",
            "Opatrunki na oczy.",
            "Rękawiczki jednorazowe i nożyczki.",
            "Sól fizjologiczna do przepłukiwania oczu i ran.",
            "Ulotka z zasadami pierwszej pomocy.",
          ],
        },
        { img: { src: img("tui-so-cuu-cua-tiem-lam-dep"), alt: "Apteczka rozłożona na kamieniu: plastry w kilku rozmiarach, gaza, bandaż w rolce, taśma, opatrunki na oczy, nożyczki, rękawiczki i ampułki z solą fizjologiczną" } },
        { p: "Nie trzymaj w niej tabletek ani leków. Przechowuj apteczkę w miejscu, które wszyscy znają, regularnie sprawdzaj, czy czegoś nie brakuje lub czy coś się nie przeterminowało, i uzupełniaj ją zaraz po każdym użyciu." },
        { h3: "Większości zdarzeń można zapobiec" },
        {
          ul: [
            "Sprawdź temperaturę wosku na własnym nadgarstku, zanim dotknie klienta.",
            "Dokładnie osłaniaj oczy klienta, gdy pracujesz z chemikaliami blisko twarzy.",
            "Nie spiesz się i nie patrz w telefon podczas pracy.",
          ],
        },
        { img: { src: img("thu-nhiet-do-sap-wax-len-co-tay"), alt: "Dłoń w czarnej rękawiczce trzyma drewnianą szpatułkę ze złocistym woskiem i dotyka nią wewnętrznej strony gołego nadgarstka obok ciepłego podgrzewacza do wosku", caption: "Przed każdym nałożeniem na klienta sprawdź wosk na własnym nadgarstku." } },
        { p: "Zrób kurs pierwszej pomocy i odświeżaj go co kilka lat. Bezpieczna technika depilacji woskiem ma własną lekcję: [Depilacja woskiem krok po kroku](lesson:spa-waxing)." },
      ],
    },
  ],
  faq: [
    {
      q: "Co robić, gdy skaleczysz klientowi skórkę i krwawi?",
      a: "Przerwij, załóż nowe rękawiczki, przyciśnij czystą gazę prosto do rany i trzymaj nieruchomo, aż krwawienie ustanie. Potem przepłucz czystą wodą, delikatnie osusz i zabezpiecz opatrunkiem. Zdezynfekuj każdą powierzchnię z krwią i każ wyczyścić oraz wysterylizować narzędzie, zanim zostanie użyte ponownie. Jeśli ucisk nie zatrzymuje krwawienia, wezwij pomoc ratunkową.",
    },
    {
      q: "Co zrobić, gdy klej do rzęs dostanie się do oka?",
      a: "Od razu płucz: pozwól, żeby czysta woda, nie gorąca, delikatnie spływała po otwartym oku, nieprzerwanie, przez co najmniej 20 minut. Nie pocieraj oka i, jeśli to możliwe, zdejmij soczewki kontaktowe. Potem od razu zapewnij pomoc medyczną i zabierz butelkę z klejem, żeby lekarz mógł przeczytać etykietę.",
    },
    {
      q: "Czy na oparzenie gorącym woskiem przykładać lód lub pastę do zębów?",
      a: "Nie. Chłodź oparzenie pod chłodną bieżącą wodą przez co najmniej 10 minut, najlepiej 20. Bez lodu, kremów, olejów ani pasty do zębów i nie przebijaj pęcherzy. Po schłodzeniu przykryj czystą folią spożywczą położoną luźno.",
    },
    {
      q: "Co oznacza, gdy klientowi palą się paznokcie pod lampą do żelu?",
      a: "To znak, że warstwa żelu jest zbyt gruba albo paznokieć stał się cienki. Pozwól klientowi od razu wyjąć dłoń z lampy, a następnym razem nakładaj cieńsze warstwy.",
    },
    {
      q: "Jaka jest pierwsza pomoc w salonie kosmetycznym, gdy klient zemdleje?",
      a: "Od razu połóż go, unieś mu nogi, poluzuj kołnierz i wpuść świeże powietrze. Większość osób odzyskuje przytomność w mniej niż minutę; niech odpocznie, a potem bardzo powoli usiądzie. Jeśli nie obudzi się po minucie, nie oddycha normalnie, ma drgawki lub ból w klatce piersiowej, wezwij pomoc ratunkową.",
    },
    {
      q: "Czy stylistka paznokci powinna iść do lekarza po skaleczeniu cążkami klienta?",
      a: "Tak. Pozwól ranie delikatnie krwawić pod bieżącą wodą, nie ściskając mocno i nie ssąc jej, umyj ją dużą ilością wody z mydłem i zabezpiecz opatrunkiem. Powiedz właścicielowi i tego samego dnia skontaktuj się z lekarzem lub z medycyną pracy, bo ochrona przed zakażeniami przenoszonymi przez krew działa tylko wtedy, gdy zacznie się ją wcześnie.",
    },
  ],
  related: ["di-ung-hoa-chat", "khi-nao-khong-lam", "ve-sinh-dung-cu", "ve-sinh-tiem"],
};

export default article;
