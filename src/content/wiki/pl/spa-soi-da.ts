import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-soi-da/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-rozpoznac-typ-cery",
  lesson: "spa-soi-da",
  category: "spa",
  title: "Jak rozpoznać typ cery: analiza skóry w 10 krokach, czyli konsultacja przed zabiegiem na twarz w gabinecie",
  metaTitle: "Jak rozpoznać typ cery: analiza skóry w 10 krokach",
  metaDescription:
    "Jak rozpoznać typ cery krok po kroku: karta konsultacji, oczyszczanie, ocena stref pod lampą z lupą, test bibułką matującą, notatki i dobór zabiegu.",
  keyword: "jak rozpoznać typ cery",
  keywords: [
    "jak określić typ cery",
    "jak rozpoznać typ cery test",
    "jak rozpoznać swój typ cery",
    "analiza skóry lampą z lupą",
    "test bibułką matującą na typ cery",
    "konsultacja kosmetyczna przed zabiegiem na twarz",
  ],
  excerpt: "Analiza skóry i konsultacja z nową klientką: najpierw pytania, potem oczyszczanie, ocena pięciu stref w stałej kolejności, test bibułką matującą i zapisanie obserwacji.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("soi-da-bang-den-lup-cho-khach-tai-spa"),
    alt: "Kosmetyczka pochyla się nad podświetloną okrągłą lampą z lupą, żeby obejrzeć twarz klientki leżącej na leżance z wacikami na oczach, obok łukowego okna",
  },
  takeaways: [
    "Przez całą wizytę obowiązują trzy zasady: **pytaj, zanim zaczniesz pracę**, oceniaj **czystą skórę** przy dobrym świetle i **nie stawiaj diagnoz**.",
    "Zakryj klientce oczy wacikami, zanim przysuniesz lampę z lupą, bo lampa świeci bardzo jasno.",
    "Pracuj w jednej stałej kolejności: czoło, strefa T, policzki, żuchwa i broda, szyja.",
    "Przyłóż bibułkę matującą do czoła, nosa i policzków: tam, gdzie bibułka robi się przezroczysta, jest więcej sebum.",
    "Zapisuj to, co widzisz, a nigdy nazwy choroby, i tylko za zgodą klientki.",
  ],
  intro: [
    "Jak rozpoznać typ cery? Prawidłowa analiza skóry nie zaczyna się od lampy z lupą, tylko od pytań. Zanim spojrzysz na skórę, musisz wiedzieć, na co klientka jest uczulona, jakie leki przyjmuje i czego używa w domu. Potem skórę się oczyszcza, ocenia strefa po strefie w niezmiennej kolejności, sprawdza bibułką matującą i opuszkami palców, a wszystko zapisuje. Ta rutyna decyduje o tym, czy kolejny zabieg będzie pasował do skóry.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Analiza skóry i konsultacja krok po kroku” z kursu Spa i pielęgnacja skóry, przeprowadzonej na nowej klientce. Dzięki dziesięciu krokom poniżej ocenisz skórę, określisz typ skóry i jej stan i wyjaśnisz klientce, co jest dla niej dobre na dziś. Jeśli różnica między typem skóry a stanem skóry nadal jest niejasna, przeczytaj najpierw artykuł teoretyczny [Typy cery i stany skóry](lesson:spa-soi-da-hieu-dung).",
  ],
  sections: [
    {
      id: "trzy-zasady-kazdej-analizy-skory",
      title: "Trzy zasady każdej analizy skóry",
      blocks: [
        {
          table: {
            head: ["Zasada", "Dlaczego"],
            rows: [
              ["Pytaj, zanim zaczniesz pracę", "Leki, używane kosmetyki i niedawne zabiegi zmieniają to, co skóra znosi, a ich nie widać"],
              ["Oceniaj czystą skórę przy dobrym świetle", "Skóra z makijażem lub kremem jest źle odczytana już od początku"],
              ["Nie stawiaj diagnoz", "Kosmetyczka opisuje to, co widzi. Nazwanie choroby to zadanie lekarza"],
            ],
          },
        },
        { note: "Lekcja jest materiałem szkoleniowym, a nie uprawnieniem. Zakres pracy kosmetyczki i przepisy higieniczne różnią się w zależności od kraju.", kind: "info", title: "Zanim zaczniesz" },
      ],
    },
    {
      id: "analiza-skory-lampa-z-lupa-na-co-patrzec-w-kazdej-strefie",
      title: "Analiza skóry lampą z lupą: na co patrzeć w każdej strefie",
      blocks: [
        { p: "Stała kolejność robi dwie rzeczy: żadne miejsce nie zostaje pominięte, a następnym razem skórę łatwo porównać z wcześniejszymi notatkami. Każda strefa ma swoje cechy do oceny." },
        {
          table: {
            head: ["Strefa", "Na co patrzeć"],
            rows: [
              ["Czoło", "Sebum, pory, poziome zmarszczki"],
              ["Strefa T (środek czoła, nos, broda)", "Zwykle najbardziej przetłuszczająca się okolica, z największą liczbą zaskórników"],
              ["Policzki", "Zaczerwienienie, naczynka, brązowe plamy, suchość"],
              ["Linia żuchwy i broda", "Drobne wypryski, grudki pod skórą"],
              ["Szyja", "Skóra jest tam cienka i wymaga takiej samej troski jak twarz"],
            ],
          },
        },
        { note: "Oglądaj skórę pod różnymi kątami. Przechyl lampę tak, żeby światło padało ukośnie, a zobaczysz wyraźnie fakturę, pory i drobne zmarszczki. Patrz prosto, a zobaczysz kolor: zaczerwienienie, brązowe plamy, ciemne ślady.", kind: "tip", title: "Przechyl, żeby ocenić fakturę, patrz prosto, żeby ocenić kolor" },
        { p: "Trzy miejsca łatwo pominąć: okolice uszu, linia włosów i miejsce pod brodą. Często pojawiają się tam drobne wypryski, których mało kto zauważa." },
      ],
    },
    {
      id: "jak-rozpoznac-typ-cery-na-podstawie-tego-co-zobaczysz",
      title: "Jak rozpoznać typ cery na podstawie tego, co zobaczysz",
      blocks: [
        { p: "To, co zobaczysz pod lampą i wyczujesz pod opuszkami palców, składa się na ocenę. Oto sytuacje, które spotkasz najczęściej." },
        {
          table: {
            head: ["Widzisz", "Ocena", "Pamiętaj"],
            rows: [
              ["Sebum w strefie T, suche policzki", "Cera mieszana", "Każda okolica może wymagać innej pielęgnacji"],
              ["Zaskórniki na nosie i brodzie", "Skóra zanieczyszczona", "Ekstrakcja tylko po przeszkoleniu i jeśli salon na nią pozwala"],
              ["Zaczerwienienie na policzkach, widoczne drobne naczynka", "Skóra jest w tej chwili wrażliwa", "Pracuj bardzo delikatnie, wybieraj łagodne kosmetyki"],
              ["Brązowe plamy na kościach policzkowych", "Przebarwienia", "Ściśle związane ze słońcem"],
              ["Bibułka matująca robi się przezroczysta", "Ta okolica jest tłusta", "Test zrób, gdy skóra odpocznie po oczyszczaniu"],
              ["Rumieni się pod lekkim dotykiem", "Cera wrażliwa", "Zanotuj to i wybierz łagodne kosmetyki"],
            ],
          },
        },
        { img: { src: img("luot-dau-ngon-tay-tren-ma-de-cam-nhan-da"), alt: "Klientka leży z zamkniętymi oczami w białej opasce, a kosmetyczka lekko opiera opuszki palców obu dłoni na jej policzkach", caption: "Przesuwaj lekko opuszkami palców po policzkach, żeby wyczuć, czy skóra jest gładka, szorstka czy napięta." } },
        { p: "Ta ocena dotyczy typu i stanu skóry, a nie choroby. Jedna skóra może być jednocześnie mieszana, lekko odwodniona i zanieczyszczona na nosie, a wszystkie trzy rzeczy się zapisuje." },
      ],
    },
    {
      id: "kiedy-nie-wykonywac-zabiegu-i-jak-o-tym-powiedziec-klientce",
      title: "Kiedy nie wykonywać zabiegu i jak o tym powiedzieć klientce",
      blocks: [
        { p: "Niektóre rzeczy widać podczas konsultacji albo zaraz po oczyszczeniu skóry i zmieniają one plan na całą wizytę:" },
        {
          ul: [
            "Oparzenie słoneczne.",
            "Zadrapania lub uszkodzona skóra.",
            "Opryszczka.",
            "Miejsce opuchnięte, czerwone i bolesne.",
          ],
        },
        { p: "Gdy widzisz cokolwiek z tego, nie wykonujesz zabiegu w tym miejscu. Mów spokojnie, opisz, co widzisz, i zaproponuj, żeby klientka zapytała lekarza. Jeśli to oznacza, że zabieg, którego chciała, nie może być dziś wykonany, powiedz jej to jasno, a potem zaproponuj łagodniejszy zabieg albo inny termin." },
        { note: "Kosmetyczka nie stawia diagnoz i nie obiecuje wyleczenia żadnego problemu skórnego. Lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam) omawia sygnały ostrzegawcze i to, jak taktownie odmówić.", kind: "warn", title: "Jeśli coś cię niepokoi, skieruj do lekarza" },
      ],
    },
    {
      id: "mycie-rak-rekawiczki-i-sprzatanie-gabinetu-po-kazdej-klientc",
      title: "Mycie rąk, rękawiczki i sprzątanie gabinetu po każdej klientce",
      blocks: [
        { p: "Zanim dotkniesz klientki, umyj ręce mydłem i osusz je, tak jak w lekcji [Mycie rąk i rękawiczki](lesson:rua-tay-gang-tay). Gdy badasz skórę dłonią, używaj czystych rąk lub rękawiczek. To, czy przy dotykaniu skóry nosi się rękawiczki, zależy od zasad twojego salonu i przepisów tam, gdzie pracujesz." },
        { p: "Gdy klientka wyjdzie, wymień ręczniki i pościel, przetrzyj leżankę i lampę z lupą, a potem znów umyj ręce. O lampie często się zapomina, bo nie dotyka klientki, a przecież dłonie dotykają jej przez całą wizytę." },
      ],
    },
    {
      id: "zapisz-analize-skory-w-karcie-klientki-i-umow-kolejna-wizyte",
      title: "Zapisz analizę skóry w karcie klientki i umów kolejną wizytę",
      blocks: [
        { p: "Analiza skóry ma wartość w czasie tylko wtedy, gdy jest zapisana. W VaraaAi zapisujesz wyniki w notatkach wewnętrznych w karcie klientki na [liście klientów](lesson:khach-hang). Notatki widzi tylko salon i zapisuje się je wyłącznie za zgodą klientki. Jeśli chcesz sfotografować skórę, żeby porównać następnym razem, też najpierw zapytaj klientkę." },
        { p: "Gdy klientka jeszcze jest przy recepcji, umów kolejną [wizytę](lesson:lich-hen), żebyście mogli razem zobaczyć, jak skóra się zmienia. Jeśli chcesz, żeby klientki same rezerwowały online analizę skóry i konsultację, [dodaj ją jako usługę](lesson:dich-vu) z dostatecznym czasem na pytania i notatki. Etapy zabiegu na twarz, który następuje po analizie, opisuje artykuł [Oczyszczanie twarzy krok po kroku](lesson:spa-facial)." },
      ],
    },
  ],
  howTo: {
    title: "Etapy analizy skóry: od konsultacji do posprzątanego gabinetu",
    id: "etapy-analizy-skory-od-konsultacji-do-posprzatanego-gabinetu",
    after: "trzy-zasady-kazdej-analizy-skory",
    lead: "Dziesięć kroków w kolejności z lekcji, od wejścia klientki do chwili, gdy gabinet jest gotowy na następną.",
    supplies: [
      "Szlafrok, miękka opaska na włosy, ręczniki i koc dla klientki",
      "Karta konsultacji i długopis",
      "Płyn do demakijażu, preparat myjący i waciki",
      "Lampa z lupą i światłem oraz waciki na oczy",
      "Bibułki matujące",
      "Rękawiczki, jeśli wymagają tego zasady salonu",
    ],
    steps: [
      {
        name: "Przywitaj klientkę i umyj ręce",
        text: "Przywitaj klientkę, zaproś ją, żeby usiadła, zaproponuj szklankę wody, a potem pokaż jej ustronne miejsce, gdzie może przebrać się w szlafrok. Jeśli nosi soczewki kontaktowe, poproś, żeby je najpierw zdjęła: lampa z lupą świeci bardzo jasno, a przy oczach może być potrzebne oczyszczanie. Załóż jej miękką opaskę, żeby odgarnąć włosy z twarzy. Zanim jej dotkniesz, umyj ręce mydłem i osusz.",
        image: { src: img("deo-bang-do-cho-khach-truoc-khi-soi-da"), alt: "Kosmetyczka zakłada białą materiałową opaskę klientce w białym szlafroku, która siedzi na brzegu leżanki zabiegowej" },
      },
      {
        name: "Przejdź przez kartę konsultacji",
        text: "Usiądź na wysokości oczu klientki i spokojnie pytaj: o alergie i wcześniejsze reakcje na kosmetyki, przyjmowane leki, produkty używane w domu (zwłaszcza retinoidy lub kwasy), o to, czy przyjmuje izotretynoinę, niedawne zabiegi i ekspozycję na słońce. Jeśli jest w ciąży, dopytaj więcej i wybieraj kosmetyki według wskazówek producenta. Zapytaj, czego się spodziewa i gdzie skóra jest niekomfortowa. Wyjaśnij, po co pytasz: żeby dobrać właściwe kosmetyki i uniknąć ryzyka. Pytaj ponownie także stałe klientki.",
        image: { src: img("khach-dua-san-pham-dang-dung-khi-tu-van-da"), alt: "Klientka w kremowym szlafroku siedzi na leżance i wyciąga na dłoni białą tubkę kremu bez etykiety, żeby kosmetyczka mogła ją obejrzeć", caption: "Zapytaj dokładnie, czego klientka używa w domu, zwłaszcza retinoidów lub kwasów." },
      },
      {
        name: "Przerwij, jeśli coś cię niepokoi",
        text: "Oparzenie słoneczne, zadrapanie, opryszczka, miejsce opuchnięte, czerwone i bolesne: nie wykonuj zabiegu w tym miejscu. Mów spokojnie, opisz, co widzisz, i zaproponuj, żeby klientka zapytała lekarza. Nie nazywaj choroby.",
      },
      {
        name: "Oczyść skórę, żeby zobaczyć ją naprawdę",
        text: "Klientka leży na leżance pod ręcznikiem i kocem, widać tylko twarz, szyję i ramiona. Bardzo delikatnie zmyj makijaż oczu i ust, a potem oczyść twarz. Makijaż i krem ukrywają prawdziwą skórę, więc analiza przed oczyszczeniem oznacza złe odczytanie jej od początku.",
        image: { src: img("lam-sach-da-mat-truoc-khi-soi-da"), alt: "Klientka leży z zamkniętymi oczami w białej opasce, a dłonie kosmetyczki rozprowadzają biały preparat myjący po obu jej policzkach" },
      },
      {
        name: "Zakryj oczy i oceń skórę pod lampą z lupą",
        text: "Najpierw połóż klientce waciki na oczy, a potem przysuń lampę. Przejdź twarz okolica po okolicy w tej samej kolejności za każdym razem: czoło, strefa T, policzki, linia żuchwy i broda, a szyja na końcu. Przechyl lampę, żeby ocenić fakturę, patrz prosto, żeby ocenić kolor, i nie zapomnij o okolicach uszu, linii włosów i miejscu pod brodą.",
        image: { src: img("che-mat-khach-va-soi-da-duoi-den-lup"), alt: "Klientka leży z dwoma białymi wacikami na oczach, a kosmetyczka pochyla się, żeby obejrzeć jej policzek przez podświetloną okrągłą lampę z lupą", caption: "Najpierw waciki na oczy, potem przysuwasz lampę." },
      },
      {
        name: "Zrób test bibułką matującą i opuszkami palców",
        text: "Test jest dokładny dopiero wtedy, gdy skóra odpoczęła przez jakiś czas po oczyszczeniu. Delikatnie przyłóż kawałek bibułki matującej do czoła, nosa i policzków: tam, gdzie robi się przezroczysta, jest więcej sebum. Potem lekko przesuń opuszkami palców po policzkach, żeby wyczuć, czy skóra jest gładka, szorstka czy napięta. Każde miejsce, które rumieni się od samego dotyku, zanotuj jako wrażliwe.",
        image: { src: img("thu-da-bang-giay-tham-dau-tren-tran"), alt: "Dłonie kosmetyczki delikatnie przykładają biały arkusik bibułki matującej do czoła klientki leżącej z zamkniętymi oczami" },
      },
      {
        name: "Zapisz swoje obserwacje",
        text: "Zapisz typ skóry, stan każdej strefy, to, co powiedziała klientka, i wszystko, z czego zrezygnowano, razem z powodem. Zapisuj to, co zaobserwowano, a nigdy nazwy choroby. To informacje prywatne, zapisywane wyłącznie za zgodą klientki.",
        image: { src: img("ghi-ket-qua-soi-da-vao-ho-so-khach"), alt: "Kosmetyczka siedzi przy małym kamiennym biurku przy łukowym oknie i wpisuje notatki na tablecie, a za nią stoi pusta leżanka zabiegowa" },
      },
      {
        name: "Wybierz zabieg i wyjaśnij go",
        text: "Wybór oprzyj na swoich notatkach. Przy skórze mieszanej, lekko odwodnionej, z kilkoma zaskórnikami na nosie: łagodne oczyszczanie, lekki peeling, odpowiednia maska, a ekstrakcja tylko wtedy, gdy masz przeszkolenie i salon na nią pozwala. Powiedz klientce, co zrobisz, co poczuje podczas zabiegu i jaki będzie realny efekt.",
      },
      {
        name: "Podaj plan pielęgnacji domowej i umów kolejną wizytę",
        text: "Krótki plan: łagodne oczyszczanie rano i wieczorem, krem nawilżający do jej typu skóry, krem z filtrem każdego ranka. Spisz go, żeby mogła zabrać do domu. Powiedz, że jeśli skóra jest niekomfortowa po nowym kosmetyku, ma go odstawić i dać znać salonowi. Potem od razu przy recepcji umów kolejną wizytę.",
        image: { src: img("dat-lich-hen-lan-sau-tai-quay-spa"), alt: "Przy kamiennej recepcji w spa pracownica pokazuje tablet klientce w kremowym swetrze, obie się uśmiechają" },
      },
      {
        name: "Posprzątaj gabinet po wyjściu klientki",
        text: "Wymień ręczniki i pościel, przetrzyj leżankę i lampę z lupą, a potem umyj ręce. Gabinet jest gotowy na następną klientkę dopiero wtedy, gdy wszystko to zostanie zrobione.",
      },
    ],
  },
  faq: [
    {
      q: "Jakie są etapy analizy skóry?",
      a: "Przejdź przez kartę konsultacji, oczyść skórę, zakryj klientce oczy i oceń każdą strefę pod lampą z lupą, zrób test bibułką matującą i opuszkami palców, a potem wszystko zapisz. Dopiero potem dobierasz zabieg, wyjaśniasz go i podajesz plan pielęgnacji domowej.",
    },
    {
      q: "Dlaczego przed analizą skóry trzeba ją oczyścić?",
      a: "Bo makijaż i krem ukrywają prawdziwą skórę. Analiza nieoczyszczonej skóry oznacza złe odczytanie jej od początku, a to prowadzi do niewłaściwych kosmetyków i niewłaściwego zabiegu.",
    },
    {
      q: "Jak rozpoznać typ cery bibułką matującą?",
      a: "Po oczyszczeniu poczekaj, aż skóra odpocznie, a potem delikatnie przyłóż kawałek bibułki matującej do czoła, nosa i policzków. Tam, gdzie bibułka robi się przezroczysta, jest więcej sebum. Sebum w strefie T przy suchych policzkach to znak cery mieszanej.",
    },
    {
      q: "W jakiej kolejności ocenia się skórę pod lampą z lupą?",
      a: "Czoło, strefa T, policzki, linia żuchwy i broda, a na końcu szyja. Trzymaj się tej samej kolejności za każdym razem, żeby żadna okolica nie została pominięta, a wyniki łatwo było porównać z ostatnią wizytą. Zakryj klientce oczy wacikami, zanim przysuniesz lampę, bo świeci bardzo jasno.",
    },
    {
      q: "Co zrobić, gdy podczas analizy skóry zobaczysz opryszczkę albo opuchnięte, czerwone miejsce?",
      a: "Nie wykonuj zabiegu w tym miejscu. Mów spokojnie, opisz, co widzisz, bez nazywania choroby, i zaproponuj, żeby klientka zapytała lekarza. Możesz zaproponować łagodniejszy zabieg na innej części skóry albo inny termin.",
    },
    {
      q: "Co zapisuje się w karcie klientki po analizie skóry?",
      a: "Typ skóry, stan każdej strefy, to, co powiedziała klientka, i wszystko, czego postanowiono nie robić, razem z powodem. Zapisuj to, co zobaczono, a nie nazwę choroby. To informacje prywatne, więc zapisuj je tylko za zgodą klientki i pytaj, zanim zrobisz zdjęcia skóry.",
    },
  ],
  related: ["spa-soi-da-hieu-dung", "spa-facial", "khi-nao-khong-lam", "rua-tay-gang-tay"],
};

export default article;
