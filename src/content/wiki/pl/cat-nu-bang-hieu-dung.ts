import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-bang-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "co-to-jest-bob-fryzura",
  lesson: "cat-nu-bang-hieu-dung",
  category: "hair",
  title: "Co to jest bob fryzura? Bob na jedną długość, A-line i cieniowany oraz dlaczego linia wychodzi nierówna",
  metaTitle: "Co to jest bob fryzura? Rodzaje: A-line, cieniowany",
  metaDescription:
    "Co to jest bob i cięcie na jedną długość, trzy popularne rodzaje boba, dobór długości do szyi, karku i ramion, kąt 0° oraz dlaczego bob wychodzi nierówny.",
  keyword: "co to jest bob fryzura",
  keywords: [
    "co to jest cięcie na jedną długość",
    "fryzura bob rodzaje",
    "co to jest bob a-line",
    "bob cieniowany",
    "włosy do ramion odstają",
    "bob na kręconych włosach",
    "dlaczego bob wychodzi nierówny",
  ],
  excerpt: "Bob ma tylko jedną linię, więc widać każdy najmniejszy błąd. Czym jest cięcie na jedną długość, trzy rodzaje boba i drobiazgi, dzięki którym linia jest prosta i zbalansowana.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("toc-bob-bang-ngang-cam-duong-cat-thang"),
    alt: "Kobieta o miodowo-blond włosach siedzi przy owalnym lustrze w złotej ramie, ma boba na jedną długość z przedziałkiem pośrodku i końcówkami ściętymi prosto tuż pod brodą",
  },
  takeaways: [
    "Jedna długość oznacza, że wszystkie włosy, opadając naturalnie, kończą się **na tej samej linii**. Ścięte mniej więcej do brody, nazywa się to zwykle bobem.",
    "Długość ustalaj **punktem orientacyjnym** na ciele klienta, na przykład na brodzie, a nie słowami typu „krótko” czy „trochę”.",
    "Cięcie na jedną długość idzie za naturalnym opadaniem włosów pod kątem **0°**, z lekkim i równym naciągiem. Jeśli choć trochę unosisz włosy, wychodzą warstwy.",
    "Włosy kończące się dokładnie na ramionach uderzają w nie i podwijają się na zewnątrz. Wybierz długość nad ramionami albo wyraźnie poniżej.",
    "Nigdy nie naciągaj włosów mocno nad uchem i zawsze wyprostuj klientowi głowę, zanim porównasz obie strony.",
  ],
  intro: [
    "Co to jest bob fryzura? To cięcie na jedną długość noszone krótko, mniej więcej do brody: wszystkie włosy opadają do tej samej linii i nie ma warstw. Brzmi, jakby to było najłatwiejsze cięcie na świecie. A jednak właśnie dlatego, że jest tylko jedna linia, klient od razu widzi w lustrze, jeśli ta linia jest choćby odrobinę krzywa.",
    "Artykuł opisuje lekcję „Cięcie na jedną długość i bob: zrozum, jak uzyskać prostą, zbalansowaną linię” z kursu fryzjerskiego (Hair) w VaraaAi Academy, czyli teoretyczną część tematu. Po lekturze odróżnisz trzy rodzaje boba, dobierzesz długość, patrząc na szyję, kark i ramiona klienta, i zrozumiesz drobne szczegóły decydujące o linii: kąt podniesienia pasma, naciąg, linię prowadzącą i pozycję głowy. Samo cięcie krok po kroku opisuje artykuł [jak obciąć włosy na boba krok po kroku](lesson:cat-nu-bang).",
  ],
  sections: [
    {
      id: "co-to-jest-ciecie-na-jedna-dlugosc-i-kiedy-nazywamy-je-bobem",
      title: "Co to jest cięcie na jedną długość i kiedy nazywamy je bobem",
      blocks: [
        { p: "W cięciu na jedną długość każde pasmo, opadając naturalnie, kończy się na tej samej linii. Linia może leżeć na ramionach, na obojczykach albo być krótka, mniej więcej na wysokości brody. Gdy jest ścięta do brody, zwykle mówi się o bobie." },
        { p: "Prawidłową linię na jedną długość poznasz po trzech rzeczach. Z tyłu biegnie prosto w poprzek. Z boku jest równoległa do podłogi. A końcówki wyglądają na gęste, ciężkie i lśniące, bo każdy włos kończy się w tym samym miejscu." },
        { img: { src: img("toc-bob-bang-nhin-tu-phia-sau-duong-cat-ngang"), alt: "Miodowo-blond bob widziany prosto z tyłu, końcówki tworzą jedną poziomą linię w połowie szyi, nad kołnierzem czarnej peleryny", caption: "Z tyłu: jedna prosta linia i gęste, równe końcówki." } },
      ],
    },
    {
      id: "rodzaje-boba-na-jedna-dlugosc-a-line-i-cieniowany",
      title: "Rodzaje boba: na jedną długość, A-line i cieniowany",
      blocks: [
        { p: "W salonie wciąż wracają trzy kształty boba. Bob na jedną długość jest podstawą dwóch pozostałych, dlatego nauka zwykle zaczyna się od niego." },
        {
          table: {
            head: ["Rodzaj boba", "Linia cięcia", "Jak wygląda"],
            rows: [
              ["Bob na jedną długość", "Jedna pozioma linia dookoła głowy", "Schludny i wyrazisty, z ciężkimi końcówkami"],
              ["Bob A-line", "Skos: krótszy z tyłu, coraz dłuższy ku twarzy", "W profilu końcówki opadają ukosem w stronę brody"],
              ["Bob cieniowany (stacked)", "Kark tnie się z niewielkim uniesieniem, żeby włosy się piętrzyły", "Zaokrąglona objętość z tyłu głowy"],
            ],
          },
        },
        { img: { src: img("toc-bob-chu-a-sau-ngan-truoc-dai"), alt: "Kobieta o ciemnobrązowych włosach i prostej grzywce w profilu ma boba A-line, krótkiego na karku i coraz dłuższego ku brodzie", caption: "Bob A-line: skośna linia, krótszy z tyłu i dłuższy z przodu." } },
        { img: { src: img("toc-bob-xep-tang-phong-o-gay"), alt: "Blondynka w profilu z bobem cieniowanym: włosy na karku ścięte krótko i piętrzą się, dając zaokrągloną objętość z tyłu głowy", caption: "Bob cieniowany: spiętrzony na karku, zaokrąglony z tyłu." } },
        { note: "Nazwy rodzajów boba i sposób ich nauczania różnią się między szkołami i krajami. Gdy klient prosi o fryzurę z nazwy, obejrzyjcie razem zdjęcie inspiracji, zamiast ufać samej nazwie. Artykuł jest pomocą szkoleniową i nie zastępuje kwalifikacji zawodowych.", kind: "info", title: "Nazwy bywają różne" },
      ],
    },
    {
      id: "dobor-dlugosci-boba-punkt-orientacyjny-szyja-wir-na-karku-i",
      title: "Dobór długości boba: punkt orientacyjny, szyja, wir na karku i ramiona",
      blocks: [
        { p: "Przejście z długich włosów na boba to ogromna zmiana, więc długość trzeba uzgodnić bardzo wyraźnie. Weź pasmo, złóż je dokładnie do tego miejsca i zapytaj: tniemy do tego miejsca, do brody, zgadza się? Ustalanie długości punktem orientacyjnym omawia szczegółowo artykuł o [konsultacji fryzjerskiej](lesson:toc-tu-van-chia-vung-hieu-dung)." },
        { img: { src: img("thong-nhat-do-dai-toc-bob-bang-diem-cham-ngang-cam"), alt: "Fryzjerka przykłada płaską dłoń tuż pod brodą uśmiechniętego klienta z długimi włosami, pokazując, do jakiej długości zetnie włosy", caption: "Punkt orientacyjny na brodzie: pokaż go na ciele klienta zamiast mówić „krótko” albo „trochę”." } },
        { p: "Zapytaj też, czy klient często wiąże włosy albo zakłada je za uszy. Boba do brody prawie nie da się już związać i klient musi to wiedzieć przed cięciem. Potem przyjrzyj się budowie:" },
        {
          ul: [
            "**Szyja długa lub krótka.** Tam, gdzie linia boba kończy się na szyi, zatrzymuje się też wzrok.",
            "**Wir na karku.** Jeśli włosy na karku rosną ku górze, zbyt krótka linia boba łatwo się tam odgina. Utrzymaj linię poniżej wiru albo zostaw ją odrobinę dłuższą.",
            "**Ramiona.** Włosy kończące się dokładnie na ramionach uderzają w nie przy każdym ruchu i odginają się na zewnątrz. Wybierz długość nad ramionami albo wyraźnie dalej niż ramiona.",
          ],
        },
        { img: { src: img("xoay-o-chan-toc-gay-truoc-khi-cat-bob"), alt: "Fryzjerka jedną ręką unosi wysoko wszystkie blond włosy klientki, odsłaniając kark i linię włosów z tyłu szyi", caption: "Unieś włosy i obejrzyj linię włosów na karku, zanim zdecydujesz, gdzie ma biec linia boba." } },
      ],
    },
    {
      id: "kat-0-i-naciag-dlaczego-bob-na-jedna-dlugosc-czesze-sie-pros",
      title: "Kąt 0° i naciąg: dlaczego bob na jedną długość czesze się prosto w dół",
      blocks: [
        { p: "Cięcie na jedną długość idzie za naturalnym opadaniem włosów. Czeszesz je prosto w dół, dokładnie tam, gdzie spadają, pod kątem 0°, czyli wcale ich nie unosisz. Jeśli uniesiesz je choćby trochę, po opadnięciu pasma będą miały różne długości, a linia zamieni się w warstwy. To, jak kąt podniesienia tworzy warstwy, wyjaśnia artykuł [co to jest cieniowanie włosów](lesson:cat-nu-tang-hieu-dung)." },
        { p: "Naciąg też musi być lekki i równy. Jeśli naciągniesz zbyt mocno, zwłaszcza mokre włosy, po wyschnięciu podkurczą się, będą krótsze, niż miały być, i nierówne." },
        { h3: "Mokre, suche i kręcone włosy" },
        { p: "Proste włosy też trochę się podkurczają po wyschnięciu. Włosy falowane i kręcone kurczą się znacznie bardziej. Dlatego przy kręconych włosach fryzjer zostawia je dłuższe, niż planował, albo tnie je na sucho techniką, do której się przeszkolił." },
        { img: { src: img("toc-xoan-khi-uot-keo-thang-dai-qua-vai"), alt: "Kobieta z mokrymi kasztanowymi lokami, fryzjerka ciągnie jeden lok prosto w dół i rozciągnięty lok sięga poniżej ramienia", caption: "Kręcone włosy na mokro: rozciągnięte prosto sięgają poniżej ramion." } },
        { img: { src: img("toc-xoan-khi-kho-co-len-ngan-hon"), alt: "Ta sama kobieta z suchymi włosami, brązowe loki podskakują wokół brody i ramion, a fryzjerka unosi jeden lok czubkiem palca", caption: "Te same włosy na sucho: loki podskakują i są znacznie krótsze niż na mokro." } },
      ],
    },
    {
      id: "stala-linia-prowadzaca-na-karku-i-pozycja-glowy-klienta",
      title: "Stała linia prowadząca na karku i pozycja głowy klienta",
      blocks: [
        { p: "Gdy włosy są czysto i prosto podzielone na sekcje, fryzjer zaczyna od bardzo cienkiego poziomego pasma na karku. To jest **linia prowadząca**. Każde następne pasmo czeszesz prosto w dół i tniesz równo z nią. Linia prowadząca zostaje w jednym miejscu, a pozostałe pasma sprowadza się do niej, dlatego nazywa się ją stałą linią prowadzącą." },
        { img: { src: img("lop-toc-chai-thang-xuong-phu-len-duong-chuan-o-gay"), alt: "Widok z tyłu: włosy klienta wpięte wysoko, fryzjerka trzyma cienką warstwę czesaną czarnym grzebieniem prosto na kark, końcówki ścięte równo", caption: "Cienka warstwa czesana prosto w dół na karku. Przy cienkim paśmie linia prowadząca pod spodem pozostaje widoczna." } },
        { p: "Pasma muszą być cienkie, bo linię prowadzącą trzeba widzieć przez włosy. Przy grubych pasmach tniesz na oko." },
        { h3: "Broda w dół do karku, głowa prosto do boków" },
        { p: "Do karku klient lekko pochyla głowę do przodu, brodę trochę w dół. Kark się wtedy spłaszcza, włosy przylegają do szyi i linię łatwo zobaczyć. Ale niezależnie od tego, jak głęboko się pochyli, linia zmieni się, gdy klient znów podniesie głowę. Dlatego pochyla głowę umiarkowanie i trzyma ją w tej samej pozycji, dopóki tył nie jest skończony." },
        { p: "Zanim przejdziesz do boków, poproś klienta, żeby znów wyprostował głowę, usiadł prosto i odłożył nogę założoną na nogę. Nierówne ramiona albo przechylona głowa oznaczają nierówną linię." },
        { h3: "Uszy" },
        { p: "Ucho odstaje i wypycha włosy na zewnątrz. Jeśli mocno naciągniesz włosy nad uchem i utniesz, po puszczeniu ucho je podniesie i tuż nad uchem zostanie dziura. Wokół ucha czesz włosy tak, żeby opadały naturalnie, i trzymaj je bardzo lekko, bez naciągu. Niektórzy fryzjerzy przed cięciem podpierają włosy grzebieniem przy skórze." },
      ],
    },
    {
      id: "dlaczego-bob-wychodzi-nierowny-albo-sie-odgina-i-jak-to-spra",
      title: "Dlaczego bob wychodzi nierówny albo się odgina i jak to sprawdzić",
      blocks: [
        {
          table: {
            head: ["Co widzisz", "Przyczyna", "Jak tego uniknąć"],
            rows: [
              ["Linia zamienia się w warstwy, cienkie końcówki", "Włosy były lekko uniesione podczas cięcia", "Czesz prosto w dół, kąt 0°"],
              ["Po wyschnięciu krócej i nierówno", "Mokre włosy mocno naciągnięte", "Lekki, równy naciąg; kręcone włosy zostaw dłuższe"],
              ["Dziura tuż nad uchem", "Włosy mocno naciągnięte nad uchem", "Przy uchu pozwól im opaść naturalnie i trzymaj je lekko"],
              ["Jedna strona dłuższa od drugiej", "Przechylona głowa, nierówne ramiona, noga założona na nogę", "Klient siedzi prosto, głowa wyprostowana przed bokami"],
              ["Końcówki odginają się do góry na karku", "Wir na karku i zbyt krótka linia boba", "Zostaw linię poniżej wiru"],
              ["Końcówki odginają się na zewnątrz", "Włosy kończą się dokładnie na ramionach", "Nad ramionami albo wyraźnie poniżej"],
            ],
          },
        },
        { p: "Sprawdzanie to zadanie na całą usługę, a nie tylko na koniec. Po każdym boku porównaj obie strony w lustrze: przytrzymaj dwa przednie końce przed twarzą na tej samej wysokości. Potem obejrzyj linię od tyłu i z boku, z każdej strony. Linia ma być ciągła, bez rogów i bez stopni." },
        { img: { src: img("so-hai-duoi-toc-bob-truoc-mat-khach"), alt: "Fryzjerka stoi za klientem, który patrzy prosto przed siebie, i trzyma oba końce jego boba po obu stronach brody, żeby porównać ich długość", caption: "Głowa prosto, wzrok do przodu, oba końce porównane na tej samej wysokości." } },
        { note: "Przechyl głowę trochę, a boki wydadzą się nierówne, nawet jeśli boki są ścięte poprawnie. Zawsze wyprostuj klientowi głowę, zanim zaczniesz porównywać.", kind: "tip", title: "Z praktyki zawodu" },
        { p: "Po wysuszeniu sprawdź jeszcze raz, bo teraz włosy leżą dokładnie tak, jak klient zobaczy je w domu. Delikatnie zetnij końcówkami nożyczek pojedyncze odstające włoski. Jeśli klient woli miększe końce, pointuj: skieruj nożyczki ku górze i wytnij drobne ząbki w końcówkach, żeby linia była mniej ostra, ale zachowała kształt. Jeśli klient lubi wyraźnego, ostrego boba, zostaw linię równą i nie pointuj." },
      ],
    },
    {
      id: "bezpieczenstwo-higiena-i-zapisanie-dlugosci-na-nastepny-raz",
      title: "Bezpieczeństwo, higiena i zapisanie długości na następny raz",
      blocks: [
        { note: "Przy cięciu blisko szyi palce zawsze zostają między ostrzem a skórą klienta, a końcówki nożyczek nigdy nie celują w jego twarz. Nożyczki, grzebienie i klamry czyść i dezynfekuj po każdym kliencie zgodnie z instrukcją produktu, a papierowe paski na szyję są jednorazowe. Przepisy różnią się w zależności od kraju; zobacz też [jak dezynfekować narzędzia](lesson:ve-sinh-dung-cu).", kind: "warn", title: "Bezpieczeństwo przy szyi" },
        { p: "Piękna linia boba nie bierze się z drogich nożyczek. Bierze się z cienkich pasm, lekkiego naciągu, właściwej pozycji głowy i wielokrotnego sprawdzania. W VaraaAi zapisz w notatkach klienta w zakładce [Klienci](lesson:khach-hang) długość, do której ścięto włosy, oraz punkt orientacyjny, żeby następna osoba, która będzie strzyc, trafiła dokładnie. Jeśli salon oferuje zarówno nowego boba, jak i podcięcie boba, dodaj je jako dwie usługi z własnym czasem trwania w [menu usług](lesson:dich-vu), a następne podcięcie wpisz w [kalendarz wizyt](lesson:lich-hen) salonu, gdy klient jest jeszcze przy recepcji." },
      ],
    },
  ],
  faq: [
    {
      q: "Co to jest bob fryzura?",
      a: "Bob to cięcie na jedną długość noszone krótko, mniej więcej do brody. Jedna długość oznacza, że wszystkie włosy, opadając naturalnie, kończą się na tej samej linii, bez warstw. Z tyłu linia biegnie prosto w poprzek, a z boku jest równoległa do podłogi.",
    },
    {
      q: "Czym różni się bob na jedną długość, A-line i cieniowany?",
      a: "Bob na jedną długość ma poziomą linię dookoła głowy. Bob A-line ma skośną linię: krótszy z tyłu i coraz dłuższy ku twarzy. W bobie cieniowanym kark tnie się z niewielkim uniesieniem, więc włosy się piętrzą i dają zaokrągloną objętość z tyłu. Nazwy mogą się różnić w zależności od miejsca.",
    },
    {
      q: "Dlaczego włosy do ramion odstają?",
      a: "Bo końcówki kończą się dokładnie na ramionach. Przy każdym ruchu uderzają w ramiona i odginają się na zewnątrz. Przy cięciu na jedną długość lepiej wybrać długość nad ramionami albo wyraźnie poniżej.",
    },
    {
      q: "Czy można ściąć boba na kręconych włosach?",
      a: "Tak, ale trzeba uwzględnić podkurczanie się włosów. Włosy falowane i kręcone podskakują po wyschnięciu znacznie bardziej niż proste, więc fryzjer zostawia je dłuższe, niż planował, albo tnie je na sucho techniką, do której się przeszkolił. Klient powinien usłyszeć o tym podczas konsultacji.",
    },
    {
      q: "Czy po cięciu na boba można jeszcze związać włosy?",
      a: "Boba do brody prawie nie da się już związać. Dlatego przed cięciem fryzjer powinien zapytać klienta, czy często wiąże włosy albo zakłada je za uszy, i dopiero wtedy ustalić długość.",
    },
    {
      q: "Dlaczego cięcie na jedną długość wychodzi nierówne po obu stronach?",
      a: "Zwykle przez postawę: przechyloną głowę, nierówne ramiona albo nogę założoną na nogę podczas cięcia boków. Mocny naciąg mokrych włosów albo mocny naciąg nad uchem też sprawiają, że po puszczeniu włosy są krótsze. Posadź klienta prosto, trzymaj lekki naciąg i porównuj oba przednie końce przy wyprostowanej głowie.",
    },
  ],
  related: ["cat-nu-bang", "toc-tu-van-chia-vung-hieu-dung", "cat-nu-tang-hieu-dung", "cat-mai-hieu-dung"],
};

export default article;
