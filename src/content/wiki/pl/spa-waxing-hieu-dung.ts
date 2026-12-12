import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-waxing-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "wosk-twardy-czy-miekki-do-depilacji",
  lesson: "spa-waxing-hieu-dung",
  category: "spa",
  title: "Wosk twardy czy miękki do depilacji: który wybrać, kogo nie depilować i jak dbać o skórę po zabiegu",
  metaTitle: "Wosk twardy czy miękki do depilacji? Kogo nie depilować",
  metaDescription:
    "Wosk twardy czy miękki do depilacji: jak długie włosy, temperatura wosku, kogo nie depilować, czemu nie zrywać w górę i czego unikać po zabiegu.",
  keyword: "wosk twardy czy miękki do depilacji",
  keywords: [
    "depilacja woskiem na czym polega",
    "jaka długość włosów do depilacji woskiem",
    "kogo nie wolno depilować woskiem",
    "depilacja woskiem a izotretynoina",
    "depilacja woskiem zalecenia po zabiegu",
    "wrastające włoski po depilacji woskiem",
    "oparzenie woskiem co robić",
  ],
  excerpt: "Depilacja woskiem robiona w pośpiechu parzy, rysuje i czerwieni skórę; robiona prawidłowo mniej boli i zostawia skórę gładką. Ten artykuł wyjaśnia małe nawyki, które robią różnicę.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-thoa-sap-wax-long-chan-cho-khach"),
    alt: "Kosmetyczka w czarnych rękawiczkach rozprowadza drewnianą szpatułką wosk na podudziu klientki leżącej pod białym ręcznikiem, obok podgrzewacz do wosku na marmurowym wózku",
  },
  takeaways: [
    "Wosk miękki stosuje się z paskami i nadaje się na duże powierzchnie, takie jak nogi i ręce. **Wosk twardy** nie wymaga paska, mniej przylega do skóry i nadaje się na pachy, brwi i okolice górnej wargi.",
    "Przed każdą klientką sprawdź wosk po wewnętrznej stronie własnego nadgarstka, a potem na małym miejscu na skórze klientki. Zbyt gorący parzy, zbyt chłodny ciągnie skórę.",
    "Klientki przyjmującej **izotretynoinę** się nie depiluje. Niedawny peeling lub laser, oparzenie słoneczne, uszkodzona skóra, opryszczka, wysypka, żylaki: nie depiluj tego miejsca.",
    "Wosk miękki nakłada się zgodnie z kierunkiem wzrostu włosa, a zrywa pod włos, nisko i prawie równolegle do skóry. Nigdy nie zrywaj prosto w górę.",
    "Bez ponownego zanurzania: szpatułka, która dotknęła klientki, nigdy nie wraca do pojemnika.",
  ],
  intro: [
    "Wosk twardy czy miękki do depilacji to pierwszy wybór przy każdej depilacji woskiem. Sama depilacja jest prosta: ciepły wosk nakłada się na skórę, chwyta włoski i zrywa. W salonie jest to jednak usługa, która najłatwiej poparzy, zarysuje albo zaczerwieni skórę klientki, gdy robi się ją w pośpiechu. Robiona prawidłowo mniej boli, zostawia skórę gładką, a klientka wraca.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Depilacja woskiem: zrozum ją, żeby było mniej bólu i bezpieczna skóra” z kursu Spa i pielęgnacja skóry, czyli na części teoretycznej tego tematu. Po lekturze będziesz wiedzieć, którego wosku użyć na jakie miejsce, których klientek nie depilować, dlaczego kierunek zerwania ma znaczenie i co powiedzieć klientce po zabiegu. Metodę krok po kroku dla podudzia, pachy i brwi opisuje artykuł [Depilacja nóg woskiem krok po kroku](lesson:spa-waxing). Depilacja miejsc intymnych nie jest tu omawiana.",
  ],
  sections: [
    {
      id: "wosk-miekki-i-twardy-czym-sie-roznia",
      title: "Wosk miękki i twardy: czym się różnią",
      blocks: [
        { p: "W salonach używa się dwóch głównych rodzajów wosku. Różnią się tym, jak się je nakłada i zdejmuje, a więc także miejscami, do których się nadają." },
        {
          table: {
            head: ["Porównanie", "Wosk miękki (do pasków)", "Wosk twardy"],
            rows: [
              ["Jak się nakłada", "Bardzo cienką warstwą", "Grubiej"],
              ["Jak się zdejmuje", "Przykłada się pasek i zrywa", "Bez paska: zastyga i podnosi się go za brzeg"],
              ["Charakter", "Szybki", "Chwyta włos, mniej przylega do skóry"],
              ["Nadaje się", "Na duże powierzchnie, takie jak nogi i ręce", "Na małe miejsca z cienką skórą: pachy, brwi, górna warga"],
            ],
          },
        },
        { img: { src: img("sap-mem-va-sap-cung-wax-long"), alt: "Dwa pojemniki z woskiem obok siebie na kamiennym blacie: po lewej miodowy wosk miękki ze stosem pasków do depilacji, po prawej różowy wosk twardy z kawałkiem zastygłego wosku", caption: "Po lewej wosk miękki, używany z paskami. Po prawej wosk twardy, który zastyga w kawałek, który się podnosi." } },
        { p: "Każda marka wosku jest inna, więc temperatura, czas i sposób użycia zawsze zależą od instrukcji producenta." },
      ],
    },
    {
      id: "temperatura-wosku-pierwsza-zasada-bezpieczenstwa",
      title: "Temperatura wosku: pierwsza zasada bezpieczeństwa",
      blocks: [
        { p: "Bardzo często zdarzają się dwa wypadki i oba zaczynają się przy pojemniku z woskiem. W salonie jest ruch, pojemnik jest za gorący, kosmetyczka go nie sprawdza i rozprowadza od razu na nodze klientki: klientka się wzdryga i zostaje z czerwonym, piekącym pasem. Albo odwrotnie: wosk wystygł, kosmetyczka zrywa powoli i prosto w górę, skóra jedzie razem z woskiem, a następnego dnia jest posiniaczona i zarysowana." },
        { p: "Każdy wosk ma własną temperaturę pracy, podaną w instrukcji producenta. Nie polegaj tylko na wzroku. Przed każdą klientką:" },
        {
          ol: [
            "Nabierz odrobinę wosku nową szpatułką i sprawdź go po wewnętrznej stronie własnego nadgarstka.",
            "Sprawdź małe miejsce na skórze klientki.",
            "Zapytaj klientkę, czy nie jest za gorący.",
          ],
        },
        { img: { src: img("thu-nhiet-do-sap-wax-tren-co-tay"), alt: "Dłoń w czarnej rękawiczce trzyma drewnianą szpatułkę z żółtym woskiem i przykłada odrobinę do wewnętrznej strony nadgarstka drugiej ręki, obok stoi ciepły pojemnik z woskiem", caption: "Najpierw sprawdź na wewnętrznej stronie własnego nadgarstka, potem na skórze klientki." } },
        { p: "Wosk o właściwej temperaturze jest ciepły i spływa równomiernie jak miód. Zbyt gorący parzy. Zbyt chłodny ciągnie skórę i boli." },
      ],
    },
    {
      id: "jak-dlugie-musza-byc-wlosy-do-depilacji-woskiem-i-jak-przygo",
      title: "Jak długie muszą być włosy do depilacji woskiem i jak przygotować skórę",
      blocks: [
        { p: "Włosy muszą być na tyle długie, żeby wosk je chwycił, zwykle około pół centymetra, mniej więcej wielkości ziarenka ryżu." },
        {
          ul: [
            "**Zbyt krótkie:** wosk nie utrzyma włosa. Jeśli klientka właśnie się goliła, przełóż wizytę o kilka tygodni.",
            "**Zbyt długie:** najpierw się je przycina, żeby mniej bolało.",
            "**Skóra musi być czysta i sucha:** bez kremu, oliwki ani potu. Przetrzyj ją preparatem przed depilacją zgodnie z instrukcją producenta.",
          ],
        },
      ],
    },
    {
      id: "kogo-nie-wolno-depilowac-woskiem-leki-choroby-skory-i-stan-z",
      title: "Kogo nie wolno depilować woskiem: leki, choroby skóry i stan zdrowia",
      blocks: [
        { p: "Przed depilacją zawsze pytaj o leki, także stałe klientki. Niektóre leki sprawiają, że skóra jest tak cienka i krucha, że wosk może ją zerwać." },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Przyjmuje lek na trądzik, izotretynoinę", "Bez depilacji woskiem"],
              ["Niedawno odstawiła izotretynoinę", "Czekanie trwa zwykle około sześciu miesięcy. Klientka pyta lekarza, kiedy depilacja woskiem znów będzie bezpieczna"],
              ["Używa kremów z retinoidami lub kwasów złuszczających", "Nie depiluj tego miejsca; stosuj się do zaleceń producenta wosku i lekarza, który przepisał lek"],
              ["Niedawny peeling lub laser, oparzenie słoneczne, uszkodzona skóra, opryszczka, wysypka", "Nie depiluj tego miejsca"],
              ["Żylaki", "Nie depiluj na żylakach"],
              ["Cukrzyca, słabe krążenie, cienka skóra łatwo robiąca się siniakowata, leki rozrzedzające krew", "Skóra goi się wolniej: zachowaj dużą ostrożność i zaproponuj, żeby najpierw zapytała lekarza"],
            ],
          },
        },
        { p: "W kwestii izotretynoiny lekcja przywołuje [zalecenia NHS](https://www.nhs.uk/medicines/isotretinoin-capsules/common-questions-about-isotretinoin-capsules/): bez depilacji woskiem w trakcie leczenia. Kosmetyczka nie stawia diagnoz. W razie wątpliwości lepiej nie depilować. Lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam) szerzej omawia, jak odmówić." },
        { img: { src: img("tu-van-khach-truoc-khi-wax-long"), alt: "Blondwłosa klientka w kremowym szlafroku siedzi na brzegu leżanki i podaje tubkę kremu kosmetyczce siedzącej naprzeciwko", caption: "Zapytaj, jakie leki klientka przyjmuje i co nakłada na skórę, zanim włączysz podgrzewacz do wosku." } },
        { h3: "Próba uczuleniowa u nowych klientek" },
        { p: "U nowej klientki, przy skórze wrażliwej lub historii alergii najpierw zrób próbę uczuleniową. Wiele wosków zawiera kalafonię, na którą niektórzy są uczuleni. Przetestuj mały kawałek w niewidocznym miejscu, zwykle dzień wcześniej albo według instrukcji producenta. Test bez zaczerwienienia nadal nie daje gwarancji. Zobacz też lekcję [Alergie i substancje chemiczne](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "nakladaj-zgodnie-z-kierunkiem-wzrostu-wlosa-zrywaj-pod-wlos",
      title: "Nakładaj zgodnie z kierunkiem wzrostu włosa, zrywaj pod włos",
      blocks: [
        { p: "W technice depilacji woskiem najważniejszy jest kierunek. Wosk miękki nakłada się zgodnie z kierunkiem wzrostu włosa. Zrywa się go pod włos: szybko i zdecydowanie, nisko nad skórą i prawie równolegle do niej." },
        { img: { src: img("loi-giat-giay-wax-thang-len"), alt: "Kosmetyczka zrywa pasek z wosku prosto w górę z podudzia klientki, a jej druga dłoń jest uniesiona i nie napina skóry, co pokazuje błąd w technice", caption: "Błąd, którego unikaj: zrywanie prosto w górę bez napinania skóry. Skóra jedzie razem z paskiem, łatwo o siniaki i otarcia, a włoski się łamią." } },
        {
          ul: [
            "**Nigdy nie zrywaj prosto w górę.** Skóra jedzie razem z paskiem, łatwo o siniaki i otarcia, a włoski łamią się w połowie.",
            "**Druga dłoń zawsze napina skórę,** tuż obok wosku. Napięta skóra mniej boli i nie jedzie z paskiem.",
            "**Zaraz po zerwaniu przyłóż dłoń** do zdepilowanego miejsca na kilka sekund. Pieczenie wyraźnie słabnie.",
            "**Najwyżej dwa przejścia woskiem miękkim w jednym miejscu.** Zbłąkane włoski usuń pęsetą zamiast nakładać wosk jeszcze raz.",
            "**Na pachach** włosy rosną w kilku kierunkach, więc pracuj małymi odcinkami, każdy zgodnie z jego własnym kierunkiem wzrostu.",
          ],
        },
      ],
    },
    {
      id: "higiena-przy-depilacji-bez-ponownego-zanurzania",
      title: "Higiena przy depilacji: bez ponownego zanurzania",
      blocks: [
        { p: "Szpatułka, która dotknęła skóry klientki, nigdy nie wraca do pojemnika z woskiem. Każde zanurzenie to świeża szpatułka. W przeciwnym razie pojemnik staje się miejscem, którym bakterie wędrują z jednej klientki na drugą." },
        { img: { src: img("bo-que-da-dung-lay-que-moi-khi-wax"), alt: "Kosmetyczka w czarnych rękawiczkach wrzuca woskową drewnianą szpatułkę do zamykanego kosza, a drugą dłonią bierze świeżą ze szklanego słoika obok pojemnika z woskiem", caption: "Zużyta szpatułka trafia do zamykanego kosza; następne zanurzenie to świeża szpatułka." } },
        {
          ul: [
            "Wosk, który został nabrany, nigdy nie wraca do pojemnika.",
            "Rękawiczki, świeża rolka papieru na leżankę, jednorazowe paski.",
            "Klientka pozostaje przykryta, odkryte jest tylko depilowane miejsce.",
            "Twarz i brwi: wosk twardy, odrobina, pracuj ostrożnie i daleko od oka.",
          ],
        },
        { p: "Mycie rąk i używanie rękawiczek opisuje lekcja [Mycie rąk i rękawiczki](lesson:rua-tay-gang-tay). Depilacja miejsc intymnych to osobna technika wymagająca własnego szkolenia i nie jest częścią tego artykułu." },
        { note: "Przepisy dotyczące usług kosmetycznych różnią się w zależności od kraju. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Przepisy różnią się w zależności od kraju" },
      ],
    },
    {
      id: "czego-unikac-po-depilacji-woskiem-wrastajace-wloski-i-oparze",
      title: "Czego unikać po depilacji woskiem, wrastające włoski i oparzenia woskiem",
      blocks: [
        { p: "Po depilacji lekkie zaczerwienienie i kilka małych grudek przy mieszkach włosowych jest normalne i zwykle znika w ciągu kilku godzin." },
        { img: { src: img("da-do-nhe-cham-nho-sau-khi-wax-long"), alt: "Zbliżenie świeżo zdepilowanego podudzia kobiety na leżance, skóra jest lekko różowa z małymi czerwonymi kropkami przy mieszkach włosowych", caption: "Lekkie zaczerwienienie i małe kropki przy mieszkach włosowych zaraz po depilacji to normalna reakcja." } },
        { h3: "Przez mniej więcej pierwszą dobę" },
        { p: "Poradź klientce, żeby unikała opalania, sauny, bardzo gorących kąpieli i perfumowanych kosmetyków, także dezodorantu po depilacji pach. Jeśli producent wosku podaje własne zalecenia po zabiegu, stosuj się do nich." },
        { h3: "Wrastające włoski" },
        { p: "Klientki pytają o nie bardzo często. Po kilku dniach rób bardzo delikatny peeling i regularnie nawilżaj skórę. Bez wyciskania i bez wyrywania. Jeśli miejsce jest opuchnięte, bolesne albo z ropą, poradź wizytę u lekarza." },
        { h3: "Jeśli wosk poparzy albo zerwie skórę" },
        { p: "Oparzenie woskiem: od razu chłodź je pod chłodną bieżącą wodą przez około dwadzieścia minut. To także [zalecenie NHS dotyczące leczenia oparzeń](https://www.nhs.uk/conditions/burns-and-scalds/treatment/), opisane w lekcji [Incydenty w salonie](lesson:xu-ly-su-co). Skóra, która się zerwała: przerwij, nie depiluj ponownie tego miejsca i zanotuj to." },
        { img: { src: img("lam-mat-vet-bong-sap-duoi-voi-nuoc"), alt: "Dłoń w czarnej rękawiczce podtrzymuje przedramię klientki pod chłodną bieżącą wodą nad kamienną umywalką, na wewnętrznej stronie nadgarstka widać czerwony ślad", caption: "Oparzenie: chłodź pod chłodną bieżącą wodą przez około dwadzieścia minut." } },
        { p: "W VaraaAi w notatkach wewnętrznych przy klientce na [liście klientów](lesson:khach-hang) zapisujesz użyty wosk, depilowane miejsca i reakcję skóry, żeby osoba obsługująca następną wizytę wiedziała." },
      ],
    },
  ],
  faq: [
    {
      q: "Czym różni się wosk twardy od miękkiego?",
      a: "Wosk miękki nakłada się bardzo cienką warstwą, przykłada pasek i zrywa; jest szybki i nadaje się na duże powierzchnie, takie jak nogi i ręce. Wosk twardy nakłada się grubiej, nie potrzebuje paska, zastyga i podnosi się go za brzeg. Chwyta włos i mniej przylega do skóry, więc nadaje się na małe miejsca z cienką skórą, takie jak pachy, brwi i górna warga.",
    },
    {
      q: "Na czym polega depilacja woskiem?",
      a: "To usuwanie włosów woskiem: ciepły wosk rozprowadza się na skórze zgodnie z kierunkiem wzrostu włosa i zrywa pod włos. W salonach używa się dwóch głównych rodzajów, wosku miękkiego z paskami i wosku twardego bez nich. Robiona prawidłowo mniej boli i zostawia skórę gładką.",
    },
    {
      q: "Jak długie muszą być włosy do depilacji woskiem?",
      a: "Zwykle około pół centymetra, mniej więcej wielkości ziarenka ryżu, żeby wosk mógł je chwycić. Po goleniu poczekaj kilka tygodni, aż włosy odrosną. Bardzo długie włosy przycina się przed depilacją, żeby mniej bolało.",
    },
    {
      q: "Czy można robić depilację woskiem przy izotretynoinie na trądzik?",
      a: "Nie. Lek sprawia, że skóra jest cienka i krucha, wosk może ją zerwać, a NHS odradza depilację woskiem w trakcie leczenia. Po odstawieniu czeka się zwykle około sześciu miesięcy; zapytaj lekarza, kiedy depilacja woskiem znów będzie bezpieczna.",
    },
    {
      q: "Czego unikać po depilacji woskiem?",
      a: "Przez mniej więcej pierwszą dobę unikaj opalania, sauny, bardzo gorących kąpieli i perfumowanych kosmetyków, także dezodorantu po depilacji pach. Lekkie zaczerwienienie i małe grudki przy mieszkach włosowych są normalne i zwykle znikają w ciągu kilku godzin. Jeśli producent wosku podaje własne zalecenia, stosuj się do nich.",
    },
    {
      q: "Co robić z wrastającymi włoskami po depilacji woskiem?",
      a: "Po kilku dniach rób bardzo delikatny peeling i regularnie nawilżaj skórę. Nie wyciskaj ich i nie wyrywaj. Jeśli miejsce jest opuchnięte, bolesne albo z ropą, zgłoś się do lekarza.",
    },
  ],
  related: ["spa-waxing", "khi-nao-khong-lam", "di-ung-hoa-chat", "xu-ly-su-co"],
};

export default article;
