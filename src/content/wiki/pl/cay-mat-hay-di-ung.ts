import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cay-mat-hay-di-ung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "pieczenie-oczu-po-przedluzaniu-rzes",
  lesson: "cay-mat-hay-di-ung",
  category: "tips",
  title: "Pieczenie oczu po przedłużaniu rzęs: opary kleju czy alergia na klej do rzęs?",
  metaTitle: "Pieczenie oczu po przedłużaniu rzęs: opary czy alergia?",
  metaDescription:
    "Pieczenie oczu po przedłużaniu rzęs zwykle wynika z oparów kleju i mija tego dnia. Alergia pojawia się po 1–2 dniach: swędzące, opuchnięte, czerwone powieki.",
  keyword: "pieczenie oczu po przedłużaniu rzęs",
  keywords: ["alergia na klej do rzęs", "objawy alergii na przedłużanie rzęs", "opuchnięte powieki po przedłużaniu rzęs", "opary kleju do rzęs", "próba uczuleniowa przed przedłużaniem rzęs", "swędzenie oczu po przedłużaniu rzęs"],
  excerpt: "Pieczenie i łzawienie oczu zaraz po wizycie na rzęsy to zwykle opary kleju. Swędzące, opuchnięte, czerwone powieki po dniu lub dwóch wskazują na alergię. Jak je odróżnić i co robić.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"),
    alt: "Młoda kobieta ze świeżo założonymi przedłużonymi rzęsami uśmiecha się, chusteczką dotykając kącika lekko zaczerwienionego, łzawiącego oka w jasnym salonie",
  },
  takeaways: [
    "**Opary kleju** zwykle powodują pieczenie i łzawienie oczu podczas wizyty lub tuż po niej, a objawy ustępują tego samego dnia.",
    "**Alergia na klej** zwykle pojawia się później, około 1–2 dni po zabiegu: swędzące, opuchnięte, czerwone powieki, które same nie przechodzą.",
    "Jeśli oczy pieką ci na leżance, trzymaj je zamknięte i od razu powiedz stylistce rzęs. Nie podglądaj i nie pocieraj.",
    "Jeśli podejrzewasz alergię, skontaktuj się z salonem w sprawie zdjęcia rzęs i zapytaj lekarza. Obrzęk, ból lub niewyraźne widzenie oznaczają natychmiastową wizytę u lekarza.",
    "Przed pierwszym pełnym zestawem zrób próbę uczuleniową z kilkoma rzęsami i odczekaj 24–48 godzin.",
  ],
  intro: [
    "Pieczenie oczu po przedłużaniu rzęs zdarza się w którymś momencie wielu osobom i najczęściej jest niegroźne: klej podczas wiązania uwalnia trochę oparów, oczy chwilę łzawią i na tym koniec. Alergia na klej do rzęs to coś innego. Pojawia się później, wygląda inaczej i wymaga innej reakcji. Wiedza, co jest czym, oszczędza ci martwienia się na zapas, a także lekceważenia czegoś, co zasługuje na uwagę.",
    "Ten artykuł powstał na podstawie lekcji „Pieczenie od oparów kleju czy alergia na klej do rzęs? Jak je odróżnić” z kursu „Moja Beauty: wybór stylu, bezpieczeństwo i pielęgnacja dłoni i stóp” w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. To nie jest porada medyczna. Ma ci pomóc ocenić, kiedy wystarczy poczekać, kiedy zadzwonić do salonu, a kiedy iść do lekarza.",
  ],
  sections: [
    {
      id: "dlaczego-po-przedluzaniu-rzes-oczy-moga-piec",
      title: "Dlaczego po przedłużaniu rzęs oczy mogą piec",
      blocks: [
        { p: "Klej do rzęs wiąże szybko, bo reaguje z wilgocią w powietrzu, a podczas wiązania uwalnia niewielką ilość oparów. Leżysz z zamkniętymi oczami, ale jeśli powieki choć trochę się rozchylą, opary dostają się do środka i oczy pieką i łzawią. To podrażnienie: bezpośrednia reakcja oka na opary, bez udziału układu odpornościowego." },
        { p: "Alergia działa inaczej. Układ odpornościowy uczy się reagować na składnik kleju, a to zwykle wymaga czasu i nie dzieje się od razu. Niektórzy noszą przedłużone rzęsy latami bez problemu, a potem zaczynają reagować, więc dobre doświadczenie za ostatnim razem nie daje gwarancji na następny." },
        { note: "Stylistki rzęs stosują płatki pod oczy i trzymają klej z dala od skóry. Oczy jednak różnią się wrażliwością, więc lekkie pieczenie może się zdarzyć nawet przy starannej pracy.", kind: "info", title: "Lekkie pieczenie nie oznacza niedbałej pracy" },
      ],
    },
    {
      id: "opary-kleju-czy-alergia-jak-je-odroznic",
      title: "Opary kleju czy alergia: jak je odróżnić",
      blocks: [
        { p: "Cztery pytania wszystko porządkują: kiedy się zaczęło, jak wygląda, jak długo trwa i co z tym zrobić." },
        {
          table: {
            head: ["", "Pieczenie od oparów kleju", "Alergia na klej"],
            rows: [
              ["Kiedy", "Podczas wizyty lub zaraz po niej", "Zwykle po 1–2 dniach"],
              ["Objawy", "Pieczenie, łzawienie, może lekkie zaczerwienienie", "Swędzące, opuchnięte, czerwone powieki"],
              ["Jak długo", "Zwykle ustępuje tego samego dnia", "Same nie mijają, następnym razem mogą być silniejsze"],
              ["Co robić", "Trzymaj oczy zamknięte, powiedz stylistce", "Salon zdejmuje rzęsy, zapytaj lekarza"],
            ],
          },
        },
        { h3: "Pieczenie od oparów: zjawia się wcześnie, szybko mija" },
        { p: "Czujesz je, gdy leżysz albo zaraz po tym, jak siadasz i otwierasz oczy. Płyną łzy, a białka oczu mogą wyglądać na lekko różowe. Po kilku godzinach zwykle jest lepiej, a do wieczora w większości mija." },
        { img: { src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"), alt: "Zbliżenie na kobietę z nowymi przedłużonymi rzęsami, jej oczy są wilgotne i lekko różowe, a białą chusteczkę przyciska do kącika jednego oka", caption: "Pieczenie i łzy zaraz po wizycie zwykle pochodzą od oparów kleju." } },
        { h3: "Alergia: zjawia się późno, nie ustępuje" },
        { p: "Wizyta przebiega dobrze, ale następnego ranka albo dzień później powieki zaczynają swędzieć, puchnąć i czerwienieć. Reakcja jest na powiekach i wokół linii rzęs, a nie tylko w postaci łzawiących oczu. Nie słabnie tak jak pieczenie od oparów, a jeśli dalej używasz tego samego kleju, kolejna reakcja może być silniejsza." },
        { img: { src: img("mi-mat-sung-do-mot-hai-ngay-sau-khi-noi-mi"), alt: "Kobieta w przedłużonych rzęsach z lekko opuchniętymi, różowawymi górnymi powiekami patrzy w obiektyw z zatroskaną miną, trzymając przy policzku szmatkę, przy oknie", caption: "Swędzące, opuchnięte, czerwone powieki po dniu lub dwóch wskazują na alergię." } },
      ],
    },
    {
      id: "jesli-oczy-pieka-na-lezance",
      title: "Jeśli oczy pieką na leżance",
      blocks: [
        { ol: [
          "Trzymaj oczy zamknięte. Podglądanie wpuszcza więcej oparów.",
          "Od razu powiedz stylistce rzęs, na głos albo podnosząc rękę. Może na chwilę przerwać, żeby opary się rozeszły, zanim będzie kontynuować.",
          "Nie pocieraj oczu, ani w trakcie, ani po. Pocieranie nasila dyskomfort i ciągnie świeże rzęsy.",
        ] },
        { p: "Zgłoszenie tego nie jest kłopotem. Stylistka musi wiedzieć, żeby mogła coś dostosować, a komfortowa osoba leży spokojniej, co daje lepszy efekt. O tym, z czego zrezygnować przed wizytą, żeby było wygodnie, przeczytasz w artykule [czego nie robić przed przedłużaniem rzęs](lesson:truoc-khi-noi-mi)." },
      ],
    },
    {
      id: "jesli-podejrzewasz-alergie-na-klej-do-rzes",
      title: "Jeśli podejrzewasz alergię na klej do rzęs",
      blocks: [
        { p: "Jeśli powieki swędzą, puchną lub są czerwone dzień lub dwa po wizycie, skontaktuj się z salonem. Zdejmą rzęsy odpowiednim środkiem, co jest dużo łagodniejsze niż zrywanie ich w domu. Jednocześnie zapytaj lekarza o swoje oczy." },
        { p: "Potem nie umawiaj po prostu kolejnego uzupełnienia, jakby nic się nie stało. Powiedz salonowi, co się wydarzyło, i skonsultuj się z lekarzem, zanim ponownie zdecydujesz się na przedłużanie rzęs." },
        { note: "Jeśli oko jest bardzo opuchnięte, boli albo widzisz niewyraźnie, nie czekaj: idź od razu do lekarza.", kind: "warn", title: "Kiedy iść od razu do lekarza" },
        { p: "Szerszy obraz alergii przy zabiegach kosmetycznych, od hybrydy po farbę do włosów, znajdziesz w artykule [alergia na żel do paznokci, klej do rzęs i farbę do włosów](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "profilaktyka-proba-uczuleniowa-przed-pierwszym-zestawem",
      title: "Profilaktyka: próba uczuleniowa przed pierwszym zestawem",
      blocks: [
        { p: "Przed pierwszym zestawem bezpiecznym początkiem jest próba uczuleniowa. Stylistka przykleja kilka rzęs w zewnętrznym kąciku oka, ty wracasz do domu i czekasz 24 do 48 godzin. Jeśli powieki pozostają bez swędzenia, obrzęku i zaczerwienienia, wracasz na pełny zestaw." },
        { img: { src: img("thu-keo-vai-soi-mi-o-duoi-mat-truoc-lan-dau"), alt: "Dłonie w rękawiczkach z dwiema parami pęset przyklejają kilka rzęs w zewnętrznym kąciku zamkniętego oka klientki, pod okiem biały płatek", caption: "Próba uczuleniowa: tylko kilka rzęs w zewnętrznym kąciku, potem 24–48 godzin przed pełnym zestawem." } },
        { ul: [
          "Kosztuje cię to jedną dodatkową krótką wizytę, ale jeśli zareagujesz, będzie to garstka rzęs, a nie cały zestaw.",
          "Dobry wynik próby to dobry znak, a nie obietnica na całe życie; alergie mogą rozwinąć się później.",
          "Jeśli wcześniej pojawiła się reakcja na klej, kosmetyki albo farbę, powiedz o tym na konsultacji.",
        ] },
        { p: "Pierwszy pełny zestaw trwa dłuższą chwilę, a artykuł [ile trwa przedłużanie rzęs](lesson:noi-mi-lan-dau-2-tieng) wyjaśnia, na co idzie ten czas. Żeby umówić próbę uczuleniową przed pierwszym zestawem, zapytaj salon albo [zarezerwuj wizytę w Moja Beauty](/b/moja-beauty) w VaraaAi." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy to normalne, że oczy pieką po przedłużaniu rzęs?",
      a: "Pieczenie i łzawienie podczas wizyty lub zaraz po niej zwykle pochodzą od oparów kleju i mają tendencję do ustępowania tego samego dnia. Jeśli oko jest opuchnięte, boli albo widzisz niewyraźnie, idź od razu do lekarza.",
    },
    {
      q: "Skąd wiedzieć, czy mam alergię na klej do rzęs?",
      a: "Alergia zwykle pojawia się później, około jednego lub dwóch dni po wizycie, jako swędzące, opuchnięte, czerwone powieki, które same nie przechodzą. Jeśli ją podejrzewasz, skontaktuj się z salonem w sprawie zdjęcia rzęs i zapytaj lekarza.",
    },
    {
      q: "Jak długo trwa pieczenie od oparów kleju do rzęs?",
      a: "Zwykle tylko przez ten dzień. Jeśli oczy nadal są podrażnione następnego dnia albo powieki zaczynają swędzieć i puchnąć, to już nie wygląda na pieczenie od oparów i trzeba skontaktować się z salonem.",
    },
    {
      q: "Czy mogę sama zdjąć rzęsy, jeśli wystąpi reakcja?",
      a: "Lepiej ich nie zrywać, bo mogą zabrać ze sobą naturalne rzęsy. Skontaktuj się z salonem, żeby zdjęto je odpowiednim środkiem, i zapytaj lekarza o swoje oczy.",
    },
    {
      q: "Czym jest próba uczuleniowa przy rzęsach?",
      a: "Stylistka przykleja kilka rzęs w zewnętrznym kąciku oka, a ty czekasz 24 do 48 godzin. Jeśli nie ma swędzenia, obrzęku ani zaczerwienienia, przechodzisz do pełnego zestawu. Warto ją zrobić przed pierwszym zestawem.",
    },
    {
      q: "Poprzedni zestaw był w porządku. Czy mogę mimo to nabawić się alergii?",
      a: "Tak. Alergie mogą pojawić się po wielokrotnym kontakcie, więc po każdej wizycie obserwuj powieki i powiedz salonowi, jeśli swędzą, puchną lub czerwienieją.",
    },
  ],
  related: ["di-ung-hoa-chat", "truoc-khi-noi-mi", "noi-mi-lan-dau-2-tieng", "cham-soc-sau-lam-mi"],
};

export default article;
