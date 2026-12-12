import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/say-tao-kieu-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "czy-suszarka-niszczy-wlosy",
  lesson: "say-tao-kieu-hieu-dung",
  category: "hair",
  title: "Czy suszarka niszczy włosy? Dlaczego włosy lśnią, trzymają kształt i znoszą ciepło",
  metaTitle: "Czy suszarka niszczy włosy? Blask, trwałość i ciepło",
  metaDescription:
    "Czy suszarka niszczy włosy i jak suszyć bezpiecznie: dlaczego dysza w dół, wstępne suszenie, okrągła i paddle, zimny nawiew, kręcone włosy i bezpieczne ciepło.",
  keyword: "czy suszarka niszczy włosy",
  keywords: [
    "do czego służy zimny nawiew w suszarce",
    "dlaczego włosy się puszą po suszeniu",
    "okrągła czy płaska szczotka do suszenia",
    "ochrona termiczna przed suszeniem włosów",
    "jak suszyć kręcone włosy dyfuzorem",
    "jak suszyć włosy, żeby ich nie niszczyć",
    "suszenie włosów bez przesuszenia",
  ],
  excerpt: "Włosy trzymają kształt dopiero wtedy, gdy są całkiem suche i zimne, a lśnią, gdy powietrze płynie w dół łodygi włosa. Te dwa fakty tłumaczą większość tego, co fryzjer robi szczotką i suszarką.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-say-toc-dai-bang-luoc-tron-va-may-say"),
    alt: "Fryzjerka unosi okrągłą szczotką sekcję na czubku głowy klientki i suszy ją czarną suszarką, a blond klientka z długimi włosami uśmiecha się w lustrze w złotej ramie",
  },
  takeaways: [
    "Mokre włosy łatwo przeformować. Nowy kształt trzymają dopiero, gdy są **całkiem suche i zimne**, więc zimny nawiew to prawdziwy etap stylizacji.",
    "Dysza zawsze jest skierowana **w dół łodygi włosa**. Powietrze dmuchające ku górze unosi łuskę włosa i zostawia włosy puszące się i matowe.",
    "Przed użyciem szczotki wysusz włosy ręką do mniej więcej siedemdziesięciu, osiemdziesięciu procent: jest szybciej, a włosy dostają mniej ciepła.",
    "Szczotka paddle jest do prostych, gładkich włosów; okrągła do objętości, podwiniętych końców i loków. Naturalne loki, które chcesz zachować, wymagają dyfuzora i zero szczotkowania.",
    "Nigdy nie przyciskaj dyszy do skóry głowy, nigdy nie trzymaj jej długo w jednym miejscu i pytaj klienta, czy nie jest za gorąco.",
  ],
  intro: [
    "Czy suszarka niszczy włosy? Odpowiedź nie zaczyna się od okrągłej szczotki. Zaczyna się od dwóch krótkich faktów o samych włosach: mokre włosy łatwo przeformować, a kształt zachowują dopiero wtedy, gdy są suche i zimne, a powierzchnię każdego włosa pokrywają łuski ułożone od nasady ku końcowi. Kto rozumie te dwa fakty, sam odpowie, dlaczego włosy się puszą po suszeniu, dlaczego stylizacja opada po godzinie i jak suszyć, nie szkodząc włosom.",
    "Artykuł opisuje lekcję „Suszenie włosów: zrozum, jak uzyskać gładkie, lśniące włosy bez uszkodzeń” z kursu fryzjerskiego (Hair) w VaraaAi Academy. Suszenie to ostatni etap każdej usługi fryzjerskiej i klienci często oceniają całą wizytę po tych ostatnich minutach: pięknie ścięte, ale puszące się włosy nadal nie wyglądają dla nich pięknie. Po lekturze zrozumiesz powód każdego ruchu. Przebieg krok po kroku na długich włosach opisuje artykuł [jak suszyć włosy okrągłą szczotką](lesson:say-tao-kieu).",
  ],
  sections: [
    {
      id: "dlaczego-suszenie-ksztaltuje-wlosy-i-dlaczego-stylizacja-opa",
      title: "Dlaczego suszenie kształtuje włosy i dlaczego stylizacja opada",
      blocks: [
        { p: "Gdy włosy są mokre, woda rozluźnia drobne wiązania wewnątrz każdego włosa. Wtedy łatwo je wygiąć w pożądany kształt. Gdy schną i stygną, te wiązania znów się zamykają i utrzymują włosy w nowym kształcie." },
        { p: "Z tego wynikają dwie konsekwencje, z którymi fryzjer ma do czynienia każdego dnia:" },
        {
          ul: [
            "**Włosy muszą być całkiem suche i zimne, żeby stylizacja się utrzymała.** Jeśli nasady albo kark zostaną wilgotne, stylizacja opadnie.",
            "**Gdy włosy znów zmokną albo trafią w wilgotne powietrze, stylizacja stopniowo znika.** Taka jest natura włosów, a nie wina osoby, która je suszyła.",
          ],
        },
      ],
    },
    {
      id: "dlaczego-wlosy-sie-pusza-po-suszeniu-luska-wlosa-i-kierunek",
      title: "Dlaczego włosy się puszą po suszeniu: łuska włosa i kierunek powietrza",
      blocks: [
        { p: "Powierzchnię każdego włosa tworzy łuska, czyli warstwa zachodzących na siebie łusek jak dachówki, skierowanych od nasady ku końcowi. To, jak te dachówki leżą, zależy od kierunku powietrza." },
        {
          table: {
            head: ["Kierunek powietrza", "Łuska włosa", "Jak wyglądają włosy"],
            rows: [
              ["W dół włosa, od nasady do końca", "Leży płasko", "Światło odbija się równo, włosy lśnią"],
              ["W górę włosa, od końca do nasady", "Unosi się", "Puszące się i matowe"],
            ],
          },
        },
        { p: "Dlatego dysza zawsze jest skierowana w dół łodygi włosa, nawet gdy unosisz włosy dla objętości. Jeśli dmuchniesz od końców ku górze, włosy natychmiast się napuszą, choć nic im nie jest." },
      ],
    },
    {
      id: "przed-szczotka-osuszanie-recznikiem-ochrona-termiczna-i-wste",
      title: "Przed szczotką: osuszanie ręcznikiem, ochrona termiczna i wstępne suszenie",
      blocks: [
        { p: "Dobre suszenie zaczyna się, zanim włączysz suszarkę. Osuszaj ręcznikiem, delikatnie przyciskając, a nie pocierając. Rozczesz od końców ku górze. Potem nałóż produkt termoochronny, rozpylony albo równomiernie wmasowany w długość i końcówki, w ilości i w sposób podany w instrukcji produktu." },
        { img: { src: img("tham-khan-ep-toc-uot-truoc-khi-say"), alt: "Fryzjerka stoi za klientem i delikatnie przyciska jego mokre włosy w kremowym ręczniku, a klient siedzi prosto przed lustrem", caption: "Przyciskaj ręcznik od nasady do końców, bez pocierania." } },
        { note: "Produkt termoochronny zmniejsza szkody, ale nie zastępuje dobrej techniki. Przy zbyt wysokiej temperaturze albo suszarce trzymanej zbyt długo w jednym miejscu żaden produkt nie uratuje włosów.", kind: "warn", title: "Produkt nie zastępuje techniki" },
        { h3: "Najpierw wstępnie wysusz ręką" },
        { p: "Nie sięgaj od razu po okrągłą szczotkę. Wstępnie susz ręką, aż włosy będą suche w mniej więcej siedemdziesięciu, osiemdziesięciu procentach, i dopiero wtedy podziel je na sekcje i użyj szczotki. Wstępne suszenie jest znacznie szybsze, a włosy dostają mniej ciepła. Przeciąganie szczotki przez przemoczone włosy trwa długo i mocno je ciągnie." },
        { p: "Włosy dzieli się na sekcje jak do cięcia, zaczynając od karku i pracując ku górze. Każda sekcja jest nie szersza niż szczotka i niezbyt gruba, żeby powietrze dotarło do wszystkich włosów." },
      ],
    },
    {
      id: "okragla-czy-plaska-szczotka-koncentrator-i-zimny-nawiew",
      title: "Okrągła czy płaska szczotka, koncentrator i zimny nawiew",
      blocks: [
        {
          table: {
            head: ["Narzędzie", "Do czego", "Na co uważać"],
            rows: [
              ["Szeroka szczotka paddle", "Proste, gładkie włosy, szybko, mała objętość", "Suszarka przesuwa się nad szczotką, dysza skierowana w dół"],
              ["Duża okrągła szczotka", "Objętość i miękko podwinięte końce", "Wiele ma metalowe lub ceramiczne wałki, które się nagrzewają; trzymaj je z dala od skóry głowy"],
              ["Mała okrągła szczotka", "Bardziej skręcone końcówki", "To samo ostrzeżenie o gorącym wałku"],
              ["Koncentrator", "Skupia powietrze w wąski strumień w miejscu, gdzie pracuje szczotka", "Zawsze założony podczas stylizacji"],
            ],
          },
        },
        { img: { src: img("say-toc-thang-bang-luoc-det"), alt: "Fryzjerka przeciąga szeroką szczotką paddle długą sekcję blond włosów klientki prosto w dół, a czarna suszarka trzymana nad nią jest skierowana w dół", caption: "Szczotka paddle daje proste, gładkie włosy z małą objętością." } },
        { p: "Koncentrator ustaw równolegle do szczotki, skierowany w dół włosa, kilka centymetrów od niej. Suszarka podąża za szczotką od nasady do końca. Szczotka potrzebuje dość naciągu, żeby włosy wyszły gładkie i lśniące, ale ciągniesz włosy, a nie głowę klienta." },
        { note: "Jeśli głowa klienta podąża za szczotką, ciągniesz zbyt mocno. Poluzuj i bierz mniejsze sekcje.", kind: "tip", title: "Znak, że ciągniesz zbyt mocno" },
        { h3: "Do czego służy zimny nawiew w suszarce" },
        { p: "Wielu fryzjerów pomija ten przycisk. Gdy sekcja jest wysuszona gorącym powietrzem, zostaw ją na szczotce, przytrzymaj zimny nawiew przez kilka sekund, żeby ją ochłodzić, i dopiero wtedy zwolnij szczotkę. Włosy dłużej zachowują kształt, w którym ostygły. Jeśli zwolnisz szczotkę, gdy włosy są jeszcze gorące, sekcja łatwo się rozluźnia i opada." },
        { img: { src: img("giu-lon-toc-tren-luoc-tron-bam-gio-mat"), alt: "Zbliżenie na blond sekcję nawiniętą na dużą okrągłą szczotkę przy końcach, koncentrator czarnej suszarki skierowany na włosy na szczotce", caption: "Sekcja zostaje na szczotce, dopóki nie ostygnie." } },
      ],
    },
    {
      id: "objetosc-gladkosc-konce-podwiniete-i-suszenie-kreconych-wlos",
      title: "Objętość, gładkość, końce podwinięte i suszenie kręconych włosów",
      blocks: [
        { p: "Ta sama okrągła szczotka daje różne efekty w zależności od tego, jak trzymasz sekcję względem głowy." },
        {
          table: {
            head: ["Co chcesz osiągnąć", "Jak trzymać włosy", "Jak suszyć"],
            rows: [
              ["Objętość u nasady", "Unieś sekcję wysoko, pod prąd jej naturalnego ułożenia", "Najpierw nasady, żeby wyschły uniesione"],
              ["Gładko, blisko głowy", "Kieruj sekcję w dół, blisko głowy", "W dół od nasady do końca"],
              ["Końce podwinięte, jak w bobie", "Okrągła szczotka pod sekcją", "Na końcach obróć szczotkę do środka"],
            ],
          },
        },
        { img: { src: img("say-cup-duoi-toc-bob-bang-luoc-tron"), alt: "Fryzjerka suszy blond boba klienta do brody dużą okrągłą szczotką, delikatnie podwijając końce, a suszarka celuje z góry w dół", caption: "Końce do środka: szczotka idzie pod sekcję i na końcach obraca się do środka." } },
        { h3: "Naturalne loki to inna sprawa" },
        { p: "Jeśli klient chce zachować loki, nie używaj szczotki i nie rozczesuj włosów podczas suszenia, bo loki rozpadają się w puch. Użyj dyfuzora, dużej okrągłej nasadki z wieloma palcami, na niskim nawiewie i średniej temperaturze. Unieś włosy do czaszy dyfuzora, przytrzymaj nieruchomo przez chwilę, potem przejdź dalej. Dotykaj włosów jak najmniej, dopóki nie wyschną całkowicie." },
        { img: { src: img("toc-xoan-tu-nhien-giu-lon-sau-khi-say"), alt: "Kobieta z suchymi kasztanowymi sprężystymi lokami, a fryzjerka delikatnie unosi czubkami palców jeden podskakujący lok", caption: "Loki zachowują kształt, gdy włosy schną bez szczotkowania." } },
      ],
    },
    {
      id: "czy-suszenie-niszczy-wlosy-cieplo-odleglosc-i-skora-glowy",
      title: "Czy suszenie niszczy włosy: ciepło, odległość i skóra głowy",
      blocks: [
        { p: "Ciepło szkodzi włosom, gdy jest zbyt wysokie jak na te włosy albo gdy zostaje w jednym miejscu. Jedno i drugie zależy od osoby trzymającej suszarkę." },
        {
          ul: [
            "**Cienkie, delikatne, farbowane lub rozjaśniane włosy:** umiarkowane ciepło.",
            "**Grube, sztywne włosy:** zniosą więcej ciepła, ale cały czas ruszaj suszarką.",
            "**Każdy rodzaj włosów:** nigdy nie przyciskaj dyszy do skóry głowy i nigdy nie trzymaj jej długo w jednym miejscu.",
          ],
        },
        { note: "Skóra głowy, uszy i kark łatwo się poparzają. Od czasu do czasu pytaj klienta, czy nie jest za gorąco, i używaj suszarki zgodnie z instrukcją producenta. Co zrobić, gdy klient jednak się poparzy, opisuje artykuł o [pierwszej pomocy w salonie](lesson:xu-ly-su-co).", kind: "warn", title: "Oparzenia skóry głowy naprawdę się zdarzają" },
        { p: "To, co opisuje ten artykuł, to powszechne doświadczenie zawodowe z praktyki. Każdy kraj i każda szkoła mają własny sposób pracy, a lekcja jest pomocą szkoleniową, a nie uprawnieniem do wykonywania zawodu." },
      ],
    },
    {
      id: "postawa-fryzjera-higiena-szczotek-i-notatki-o-kliencie",
      title: "Postawa fryzjera, higiena szczotek i notatki o kliencie",
      blocks: [
        { p: "Dzień suszenia wielu klientów mocno obciąża barki i nadgarstki fryzjera. Podnieś fotel klienta na taką wysokość, żeby łokcie były poniżej ramion. Stój z prostymi plecami, stopami lekko rozstawionymi i prostymi nadgarstkami. Zmieniaj ręce, kiedy się da, i wybierz lekką suszarkę." },
        { p: "Po każdym kliencie zdejmij ze szczotek wszystkie włosy, umyj je i zdezynfekuj zgodnie z instrukcją produktu, jak w artykule [jak dezynfekować narzędzia](lesson:ve-sinh-dung-cu). Filtr z tyłu suszarki także wymaga regularnego czyszczenia: gdy zapycha się kurzem i włosami, suszarka grzeje mocniej, traci przepływ powietrza i szybciej się zużywa." },
        { img: { src: img("go-toc-khoi-luoc-tron-sau-moi-khach"), alt: "Dwie ręce w czarnych rękawiczkach wyciągają ogonkiem grzebienia włosy z okrągłej szczotki na kamiennym blacie, obok szczotka paddle i spryskiwacz na ręczniku" } },
        { p: "Suszenie to usługa, która wymaga własnego czasu. W VaraaAi [ustaw osobne czasy trwania](lesson:dich-vu) dla „Strzyżenie + suszenie” i „Tylko suszenie”, żeby [kalendarz wizyt](lesson:lich-hen) nie był ściśnięty. W notatkach klienta w zakładce [Klienci](lesson:khach-hang) zapisz szczotkę, produkty i wygląd, który klient lubi, objętość albo gładkie włosy, żeby osoba, która następnym razem będzie suszyć włosy, wiedziała, jak to zrobić." },
      ],
    },
  ],
  faq: [
    {
      q: "Jak suszyć włosy, żeby ich nie niszczyć?",
      a: "Osusz ręcznikiem, przyciskając, rozczesz, nałóż produkt termoochronny zgodnie z instrukcją i wstępnie wysusz ręką do mniej więcej siedemdziesięciu, osiemdziesięciu procent, zanim użyjesz szczotki. Dysza ma być skierowana w dół łodygi włosa i cały czas w ruchu, na cienkich lub farbowanych włosach używaj umiarkowanego ciepła, a każdą sekcję ochłodź zimnym nawiewem, zanim zwolnisz szczotkę.",
    },
    {
      q: "Dlaczego włosy się puszą po suszeniu?",
      a: "Zwykle dlatego, że powietrze dmuchało od końców ku nasadom. Łuska włosa leży jak dachówki od nasady do końca, a powietrze w złą stronę ją unosi, więc włosy wyglądają na napuszone i matowe. Skieruj dyszę w dół łodygi włosa. Przy kręconych włosach szczotkowanie podczas schnięcia też rozbija loki w puch.",
    },
    {
      q: "Do czego służy zimny nawiew w suszarce?",
      a: "Chłodzi sekcję, którą właśnie wysuszono, gdy jeszcze jest na szczotce. Włosy zachowują kształt, gdy są suche i zimne, więc kilka sekund zimnego powietrza przed zwolnieniem szczotki sprawia, że stylizacja trwa dłużej. Zwolnij ją, gdy włosy są jeszcze gorące, a sekcja łatwo się rozluźnia i opada.",
    },
    {
      q: "Czy suszarka niszczy włosy?",
      a: "Może, jeśli ciepło jest zbyt wysokie albo suszarka zostaje zbyt długo w jednym miejscu. Cienkie, delikatne, farbowane lub rozjaśniane włosy powinny dostawać umiarkowane ciepło; grube zniosą więcej, ale suszarka musi cały czas być w ruchu. Produkt termoochronny zmniejsza szkody, ale nie zastępuje dobrej techniki.",
    },
    {
      q: "Szczotka okrągła czy paddle: którą wybrać?",
      a: "Szeroka szczotka paddle jest do prostych, gładkich włosów, szybko i z małą objętością. Okrągła szczotka jest do objętości, podwiniętych końców lub loków: duża daje miękkie wygięcie, mała więcej skrętu. Okrągłe szczotki z metalowymi lub ceramicznymi wałkami się nagrzewają, więc trzymaj je z dala od skóry głowy.",
    },
    {
      q: "Jak suszyć naturalnie kręcone włosy i zachować loki?",
      a: "Użyj dyfuzora na niskim nawiewie i średniej temperaturze. Unieś włosy do czaszy dyfuzora, przytrzymaj nieruchomo przez chwilę, potem przejdź dalej, dotykając włosów jak najmniej i nie szczotkując ich, dopóki nie wyschną całkowicie.",
    },
  ],
  related: ["say-tao-kieu", "cat-nu-tang-hieu-dung", "cat-mai-hieu-dung", "ve-sinh-dung-cu"],
};

export default article;
