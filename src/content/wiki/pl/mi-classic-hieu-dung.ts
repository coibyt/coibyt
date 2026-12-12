import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-classic-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "rzesy-klasyczne-1-1-co-to-jest",
  lesson: "mi-classic-hieu-dung",
  category: "lash",
  title: "Rzęsy klasyczne 1:1: co to jest, ile się utrzymują, czy niszczą naturalne rzęsy i jak dobrać doczepkę",
  metaTitle: "Rzęsy klasyczne 1:1: co to jest i ile się utrzymują",
  metaDescription:
    "Rzęsy klasyczne 1:1 to jedna doczepka na jedną naturalną rzęsę. Cykl wzrostu rzęs, uzupełnianie co 2–3 tygodnie, sklejki oraz dobór długości, grubości i skrętu.",
  keyword: "rzęsy klasyczne 1:1",
  keywords: [
    "ile trzymają rzęsy klasyczne",
    "czy rzęsy klasyczne niszczą naturalne rzęsy",
    "co to są rzęsy klasyczne",
    "cykl wzrostu rzęs",
    "sklejki przy przedłużaniu rzęs",
    "jak dobrać długość i skręt rzęs",
    "klej do rzęs a wilgotność",
  ],
  excerpt: "Klasyka to 1:1, tak naturalnie jak tusz. Ten artykuł wyjaśnia naturalny cykl życia rzęs, dlaczego doczepki wypadają stopniowo i trzy zasady, które chronią naturalne rzęsy.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-classic-xem-nhip-ben-cua-so-studio"),
    alt: "Stylistka rzęs z wysokim koczkiem, w kremowej bluzce i czarnych rękawiczkach siedzi przy oknie w studiu i ogląda uniesioną parę pęset",
  },
  takeaways: [
    "Rzęsy klasyczne to **1:1**: każda naturalna rzęsa niesie dokładnie jedną doczepkę, dla naturalnego efektu jak po tuszu.",
    "Naturalne rzęsy wypadają we własnym cyklu, a doczepka wypada razem z nimi, dlatego klientki wracają zwykle na uzupełnienie po **2–3 tygodniach**.",
    "Zdrowe naturalne rzęsy chronią trzy rzeczy: izolowanie każdej rzęsy, wybór doczepki, którą **naturalna rzęsa udźwignie**, i przyklejenie jej około **0,5–1 mm** od powieki.",
    "Klej do rzęs wiąże się dzięki wilgoci z powietrza, więc utrzymuj wilgotność i temperaturę w pomieszczeniu w zakresie podanym przez producenta kleju.",
    "Rzadkie naturalne rzęsy przy klasyce pozostają rzadkie, tylko dłuższe i ciemniejsze. Pełniejsze, ciemniejsze rzęsy dają technika objętościowa lub hybrydowa.",
  ],
  intro: [
    "Co to są rzęsy klasyczne 1:1, ile się utrzymują i czy niszczą naturalne rzęsy? Klientki zadają te pytania, zanim się położą, a każdy, kto uczy się tego zawodu, musi umieć na nie odpowiedzieć. Klasyka to 1:1: każda naturalna rzęsa niesie dokładnie jedną doczepkę. To, czy własne rzęsy klientki są zdrowe po latach przedłużania, zależy od tego, jak dobrze stylistka rozumie naturalną rzęsę.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Rzęsy klasyczne: zrozum je, by mieć piękne rzęsy i zdrowe naturalne rzęsy” z kursu o rzęsach. Po jego przeczytaniu wyjaśnisz klientce, dlaczego doczepki wypadają stopniowo, dobierzesz doczepkę, którą naturalna rzęsa udźwignie, i zrozumiesz, dlaczego zbyt suche lub zbyt wilgotne pomieszczenie skraca trwałość zestawu.",
  ],
  sections: [
    {
      id: "czym-sa-rzesy-klasyczne-1-1-i-jak-wygladaja",
      title: "Czym są rzęsy klasyczne 1:1 i jak wyglądają",
      blocks: [
        { p: "Rzęsy klasyczne, zwane też 1:1, to przyklejanie **jednej doczepki do jednej wyizolowanej naturalnej rzęsy**. Bez kępek, bez wachlarzyków. Linia rzęs jest potem dłuższa i ciemniejsza, a rzęsy nadal stoją osobno, jak oczy po bardzo starannie nałożonym tuszu." },
        { p: "Ponieważ każda naturalna rzęsa niesie tylko jedną doczepkę, klasyka nie dodaje rzęs. Grube naturalne rzęsy dają gęsty efekt. Rzadkie naturalne rzęsy pozostają rzadkie, tylko dłuższe i ciemniejsze. Powiedz to na wywiadzie, zanim klientka zacznie oczekiwać gęstej linii rzęs ze zdjęcia, które przyniosła." },
        { img: { src: img("bo-mi-classic-moi-soi-mi-that-mot-soi-noi"), alt: "Zbliżenie zamkniętego oka z gotowym zestawem klasycznym, każda rzęsa osobno, krótkie w wewnętrznym kąciku i stopniowo dłuższe ku zewnętrznemu", caption: "Gotowy zestaw klasyczny: jedna doczepka na każdą naturalną rzęsę, żadna nie jest przyklejona do sąsiedniej." } },
        { p: "Klientka, która chce naprawdę pełnych, ciemnych rzęs, potrzebuje innej techniki: [rzęs objętościowych](lesson:mi-volume-hieu-dung) lub hybrydowych. Jeśli szukasz praktycznej pracy, od założenia płatków do ich zdjęcia, przeczytaj artykuł praktyczny [jak zrobić rzęsy klasyczne](lesson:mi-classic)." },
      ],
    },
    {
      id: "naturalny-cykl-wzrostu-rzes-dlaczego-doczepki-wypadaja-stopn",
      title: "Naturalny cykl wzrostu rzęs: dlaczego doczepki wypadają stopniowo",
      blocks: [
        { p: "Naturalne rzęsy, tak jak włosy, mają własny cykl życia w trzech fazach. Liczby różnią się u poszczególnych osób; tabela pokazuje tylko kolejność." },
        {
          table: {
            head: ["Faza", "Trwa", "Rzęsa"],
            rows: [
              ["Wzrost", "Zwykle od około miesiąca do sześciu tygodni", "Z każdym dniem jest dłuższa"],
              ["Przejście", "Kilka tygodni", "Przestaje rosnąć"],
              ["Spoczynek", "Kilka miesięcy", "Trzyma się, potem wypada, a na jej miejscu wyrasta nowa rzęsa"],
            ],
          },
        },
        { p: "Ważniejsze od liczb jest to: na każdej powiece, w każdej chwili, jedne rzęsy rosną, inne odpoczywają, a jeszcze inne zaraz wypadną. Żadne dwie rzęsy nie działają według tego samego harmonogramu. Dlatego utrata kilku rzęs dziennie jest normalna, a doczepka wypada razem z tą naturalną rzęsą, do której jest przyklejona." },
        { img: { src: img("mi-that-soi-dai-soi-non-truoc-khi-noi-mi"), alt: "Zbliżenie zamkniętego oka przed przedłużaniem: długie naturalne rzęsy wymieszane z krótkimi, nowymi rzęsami i jedna wypadnięta rzęsa leżąca na białym płatku", caption: "Naturalne rzęsy przed zestawem: długie rzęsy, nowe rzęsy i jedna świeżo wypadnięta na tej samej powiece." } },
        { h3: "Jak rozpoznać naturalne wypadnięcie rzęsy" },
        { p: "Przyjrzyj się wypadniętej rzęsie, a zobaczysz u nasady małą, jasną cebulkę. Ta rzęsa dobiegła końca swojego cyklu; klej jej nie uszkodził. Gdy klientka martwi się rzęsami na poduszce, możesz jej pokazać tę jasną cebulkę." },
        { img: { src: img("soi-mi-rung-tu-nhien-mang-theo-soi-noi"), alt: "Wypadnięta rzęsa leży na opuszku palca w czarnej rękawiczce, u nasady ma małą jasną cebulkę, a wzdłuż niej wciąż jest czarna doczepka", caption: "Naturalnie wypadnięta rzęsa ma u nasady małą jasną cebulkę, a jej doczepka odchodzi razem z nią." } },
        { h3: "Młode rzęsy: zostaw je albo daj bardzo lekką doczepkę" },
        { p: "Początkujące stylistki często przyklejają doczepkę do każdej widocznej rzęsy, także do bardzo krótkich, cienkich, które dopiero zaczęły rosnąć. Młoda rzęsa nie jest dość mocna, żeby unieść długą, grubą doczepkę. Jeśli ją przykleisz, łatwo zostanie wyrwana przedwcześnie albo wyrośnie krzywo. Zostaw ją na następne uzupełnienie, gdy będzie dłuższa i mocniejsza, albo daj jej bardzo krótką, bardzo lekką doczepkę." },
      ],
    },
    {
      id: "ile-trzymaja-rzesy-klasyczne",
      title: "Ile trzymają rzęsy klasyczne",
      blocks: [
        { p: "Nie ma jednej liczby dla każdej klientki, bo zestaw przerzedza się w tempie, w jakim każda osoba gubi rzęsy. Typowy harmonogram w zawodzie to **uzupełnianie po 2–3 tygodniach**: stylistka dokleja nowe doczepki tam, gdzie linia rzęs się przerzedziła." },
        { p: "Od nawyków klientki zależy, czy rzęsy utrzymają się długo, czy szybko się przerzedzą. Pływanie, sauna, pocieranie oczu i spanie z twarzą w poduszce przyspieszają wypadanie rzęs. Zapytaj o to na wywiadzie i wyjaśnij zasady pielęgnacji, zanim zaczniesz:" },
        {
          ul: [
            "Rzęsy mają być suche tak długo, jak zaleca producent kleju.",
            "Bez produktów na bazie olejów przy nasadzie rzęs.",
            "Codzienne szczotkowanie rzęs.",
            "Bez pocierania i bez wyrywania doczepek.",
          ],
        },
      ],
    },
    {
      id: "czy-rzesy-klasyczne-niszcza-naturalne-rzesy",
      title: "Czy rzęsy klasyczne niszczą naturalne rzęsy?",
      blocks: [
        { p: "Naturalne rzęsy ulegają uszkodzeniu, gdy zestaw jest wykonany źle. Lekcja wymienia trzy błędy, a każdy odpowiada jednej zasadzie klasyki. Jeśli przestrzegasz wszystkich trzech, rzęsy klientki pozostają zdrowe przez lata przedłużania." },
        {
          table: {
            head: ["Błąd", "Co dzieje się z naturalną rzęsą", "Jak należy"],
            rows: [
              ["Sklejka: klej łączy dwie naturalne rzęsy", "Rosną i wypadają we własnym tempie i ciągną się nawzajem; klientka to czuje, a rzęsy wypadają wcześniej", "Izoluj każdą rzęsę, jedna doczepka na jedną naturalną rzęsę"],
              ["Doczepka zbyt długa lub zbyt gruba", "Naturalna rzęsa się wygina, z czasem łamie albo wypada wcześniej", "Wybierz doczepkę, którą naturalna rzęsa udźwignie"],
              ["Przyklejona na powiece, klej na skórze", "Drapanie, swędzenie, czasem podrażnienie; twardy klej na skórze ciągnie rzęsę podczas wzrostu", "Nasada doczepki około 0,5–1 mm od skóry powieki"],
            ],
          },
        },
        { h3: "Jak sklejka szkodzi rzęsom" },
        { p: "W zawodzie dwie sklejone naturalne rzęsy nazywa się sklejką. Gdy jedna rośnie dłużej albo nadchodzi czas jej wypadnięcia, druga ją przytrzymuje i naciąga. Klientka czuje drapanie i coś zaczepionego. Z czasem mieszek zostaje uszkodzony, a linia naturalnych rzęs się przerzedza. Dlatego pierwsza zasada klasyki to wyizolować każdą rzęsę, zanim ją przykleisz." },
        { img: { src: img("loi-dinh-chum-khi-noi-mi-classic"), alt: "Zbliżenie zamkniętego oka, w którym dwie rzęsy pośrodku linii rzęs są skrzyżowane i sklejone, u nasady widać czarną grudkę kleju", caption: "Ilustracja sklejki: dwie sklejone rzęsy i grudka kleju dotykająca powieki. To nigdy nie może się zdarzyć." } },
        { h3: "Umiejscowienie: tuż od powieki" },
        { p: "Doczepka leży wzdłuż naturalnej rzęsy, a jej nasada jest oddalona od skóry powieki o pół do jednego milimetra i nigdy jej nie dotyka. Za daleko też jest błędem: doczepka jest luźna, odstaje i wypada wcześniej." },
        { img: { src: img("chan-soi-mi-noi-cach-da-mi"), alt: "Klasyczna linia rzęs widziana bardzo z bliska z boku, nasada każdej doczepki zaczyna się w niewielkiej odległości od powieki, bez kleju na skórze", caption: "Dobrze wykonane: czysty pasek skóry między powieką a nasadą każdej doczepki." } },
      ],
    },
    {
      id: "dobor-dlugosci-grubosci-i-skretu-ktore-naturalna-rzesa-udzwi",
      title: "Dobór długości, grubości i skrętu, które naturalna rzęsa udźwignie",
      blocks: [
        { p: "Wyobraź sobie naturalną rzęsę jako małą gałązkę. Zawieś na niej coś zbyt długiego i ciężkiego, a gałązka się ugnie. Z doczepką jest tak samo, dlatego wybór zaczyna się od naturalnej rzęsy, a nie od zdjęcia, które przynosi klientka." },
        {
          ul: [
            "**Długość:** niewiele dłuższa od naturalnej rzęsy.",
            "**Grubość:** nie grubsza ani nie cięższa, niż naturalna rzęsa może znieść. Cienkie, krótkie rzęsy dostają cieńsze, krótsze doczepki.",
            "**Skręt:** dobrany do kształtu oka i kierunku, w którym rośnie naturalna rzęsa, tak żeby doczepka podążała za rzęsą, bez zawijania do góry i bez opadania.",
          ],
        },
        { img: { src: img("loi-soi-mi-noi-qua-dai-qua-nang"), alt: "Zbliżenie zamkniętego oka z doczepkami zbyt długimi i zbyt grubymi, opadającymi na płatek, krzyżującymi się i zostawiającymi luki", caption: "Ilustracja zbyt długich i ciężkich doczepek: rzęsy opadają, plączą się i już widać luki." } },
        { note: "Nie przyklejaj bardzo grubych, bardzo długich doczepek do cienkich, słabych rzęs tylko po to, żeby zadowolić klientkę. Zapłacą za to jej naturalne rzęsy. Wyjaśnij szczerze, wybierz doczepki, które rzęsy udźwigną, albo zaproponuj inną technikę.", kind: "warn", title: "Gdy klientka chce więcej, niż jej rzęsy mogą unieść" },
        { p: "Dobór długości dla każdej strefy oka i dla każdego kształtu oka to osobny temat, opisany w artykule [mapa rzęs](lesson:mi-mapping-hieu-dung)." },
        { note: "Zapisuj długości, grubość, skręt i klej użyte u każdej klientki. Następne uzupełnienie idzie szybciej, a zestaw jest bardziej spójny. W VaraaAi te notatki zapisuje się w [profilu klientki](lesson:khach-hang).", kind: "tip", title: "Notes stylistki rzęs" },
      ],
    },
    {
      id: "klej-do-rzes-wilgotnosc-pomieszczenia-i-opary",
      title: "Klej do rzęs, wilgotność pomieszczenia i opary",
      blocks: [
        { p: "Klej do rzęs jest cyjanoakrylowy, z tej samej rodziny co klej błyskawiczny, i wiąże się dzięki wilgoci z powietrza. Wilgotność i temperatura w pomieszczeniu decydują więc o tym, czy wiąże szybko, czy wolno. Każdy producent kleju podaje odpowiedni zakres; twoim zadaniem jest utrzymać pomieszczenie w tym zakresie." },
        {
          table: {
            head: ["Pomieszczenie", "Jak zachowuje się klej"],
            rows: [
              ["Zbyt suche", "Wiąże się wolno i wydziela więcej oparów"],
              ["Zbyt wilgotne", "Wiąże się zbyt szybko, wiązanie jest kruche i słabo trzyma"],
            ],
          },
        },
        { img: { src: img("may-tao-am-va-keo-noi-mi-trong-phong-lam-mi"), alt: "Kącik studia rzęs z białym kamiennym parapetem, na którym stoi mały nawilżacz wypuszczający mgiełkę i czarna butelka kleju do rzęs", caption: "Nawilżacz pomaga utrzymać pomieszczenie w zakresie podanym przez producenta kleju." } },
        { p: "To, jak odlewasz klej, też wpływa na trwałość zestawu:" },
        {
          ul: [
            "Wstrząśnij butelką zgodnie z instrukcją producenta, odlej jedną małą kroplę na kamień nefrytowy lub pierścień na klej i od razu zakręć butelkę.",
            "Często zmieniaj kroplę na świeżą, bo kropla zostawiona na zewnątrz gęstnieje i słabo wiąże.",
            "Zanurzaj tylko nasadę doczepki, z taką ilością kleju, jaka potrzebna, nigdy kulkę.",
          ],
        },
        { note: "Opary szczypią w oczy, dlatego oczy klientki przez cały czas pozostają szczelnie zamknięte, a kropla kleju nigdy nie leży tuż pod jej nosem. Opary mogą też wywoływać alergie, zarówno u klientek, jak i u stylistek. Objawy i postępowanie opisuje lekcja [Alergie i substancje chemiczne](lesson:di-ung-hoa-chat).", kind: "warn", title: "Opary kleju" },
      ],
    },
    {
      id: "wywiad-i-kiedy-nie-robic-zestawu",
      title: "Wywiad i kiedy nie robić zestawu",
      blocks: [
        { p: "Zanim zaczniesz, zawsze obejrzyj i zapytaj. Czerwone, swędzące lub łzawiące oczy, jęczmień, obrzęknięte lub zaskorupiałe brzegi powiek, niedawna operacja oczu albo wcześniejsza reakcja na klej do rzęs: nie dziś. Pełną listę i sposób delikatnej odmowy znajdziesz w lekcji [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
        { p: "Nigdy nie traktuj wywiadu jak formalności. Zapytaj, czy klientka chce bardzo naturalnego efektu, czy nieco pełniejszego, czy nosi soczewki kontaktowe, pływa, chodzi do sauny, pociera oczy albo śpi z twarzą w poduszce. Potem szczerze powiedz, jak wygląda klasyka: daje naturalny efekt, a pełnia wynika z jej własnych rzęs." },
        { img: { src: img("khach-soi-guong-sau-khi-noi-mi-classic"), alt: "Blondynka w kremowym swetrze siedzi na krześle i podziwia swoje nowe rzęsy w ręcznym lusterku, za nią uśmiecha się stylistka rzęs", caption: "Klientka, której powiedziano, jak wygląda klasyka, jest zadowolona właśnie z takiego efektu." } },
        { p: "Pełny zestaw klasyczny trwa często 1,5–2 godzin, a pośpiech prowadzi do źle wyizolowanych rzęs. Jeśli salon przyjmuje rezerwacje przez VaraaAi, ustaw realny czas tego zabiegu w [usługach](lesson:dich-vu), a uzupełnienie zarezerwuj w [kalendarzu](lesson:lich-hen), zanim klientka wyjdzie." },
        { note: "Czasy, przez które rzęsy mają być suche, oraz wilgotność i temperatura pomieszczenia zawsze wynikają z instrukcji producenta kleju. Ten artykuł jest pomocą szkoleniową, nie kwalifikacją, a przepisy dotyczące usług kosmetycznych różnią się w zależności od kraju.", kind: "info", title: "Uwaga" },
      ],
    },
  ],
  faq: [
    {
      q: "Ile trzymają rzęsy klasyczne?",
      a: "Zestaw przerzedza się w rytmie cyklu naturalnych rzęs, bo każda doczepka wypada razem z naturalną rzęsą, do której jest przyklejona. Klientki wracają zwykle na uzupełnienie po 2–3 tygodniach, zależnie od tego, jak szybko gubią rzęsy i jak o nie dbają w domu.",
    },
    {
      q: "Czy rzęsy klasyczne 1:1 powodują wypadanie naturalnych rzęs?",
      a: "Naturalne rzęsy są wyrywane przedwcześnie, gdy zestaw jest wykonany źle: dwie rzęsy sklejone w sklejkę, doczepki zbyt długie lub ciężkie albo klej na powiece. Gdy każda naturalna rzęsa niesie jedną doczepkę, którą może unieść, przyklejoną około 0,5–1 mm od powieki, rzęsa rośnie i wypada w swoim normalnym cyklu.",
    },
    {
      q: "Dlaczego po przedłużeniu rzęs co dzień tracę kilka rzęs?",
      a: "Każdego dnia kilka naturalnych rzęs dobiega końca cyklu, a doczepki na nich odchodzą razem z nimi. Naturalnie wypadnięta rzęsa ma u nasady małą jasną cebulkę. To nie znaczy, że klej uszkodził rzęsy.",
    },
    {
      q: "Czy rzęsy klasyczne są dobre na rzadkie rzęsy?",
      a: "Można je wykonać, ale klientka powinna wcześniej znać efekt: klasyka przykleja jedną doczepkę do jednej naturalnej rzęsy, więc rzadkie rzęsy pozostają rzadkie, tylko dłuższe i ciemniejsze. Klientce, która chce pełnych, ciemnych rzęs, należy doradzić technikę objętościową lub hybrydową, z doczepkami, które jej rzęsy udźwigną.",
    },
    {
      q: "Czym różnią się rzęsy klasyczne od objętościowych?",
      a: "Klasyka przykleja jedną doczepkę do jednej naturalnej rzęsy i wygląda naturalnie, jak po tuszu. Objętość przykleja wachlarzyk z kilku bardzo cienkich doczepek do jednej naturalnej rzęsy, dla pełniejszej linii rzęs. Obie techniki mają tę samą zasadę: przyklejać do dokładnie jednej naturalnej rzęsy.",
    },
    {
      q: "Czego unikać po przedłużeniu rzęs klasycznych?",
      a: "Trzymaj rzęsy suche tak długo, jak zaleca producent kleju, unikaj produktów na bazie olejów przy nasadzie rzęs, szczotkuj je codziennie, nie pocieraj oczu i nie wyrywaj doczepek. Pływanie, sauna i spanie z twarzą w poduszce sprawiają, że rzęsy szybciej się przerzedzają.",
    },
  ],
  related: ["mi-classic", "mi-chuan-bi-hieu-dung", "mi-volume-hieu-dung", "mi-dam-thao-hieu-dung"],
};

export default article;
