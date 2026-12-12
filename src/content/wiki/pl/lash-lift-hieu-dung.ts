import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lash-lift-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "co-to-jest-lifting-rzes",
  lesson: "lash-lift-hieu-dung",
  category: "lash",
  title: "Co to jest lifting rzęs? Ile się utrzymuje, czy niszczy rzęsy i co wiedzieć o farbowaniu",
  metaTitle: "Co to jest lifting rzęs? Ile trwa i czy jest bezpieczny",
  metaDescription:
    "Lifting rzęs podkręca naturalne rzęsy wałkiem i dwoma preparatami. Dla kogo jest, jak dobrać wałek, dlaczego przeprocesowanie niszczy rzęsy i jak farbować.",
  keyword: "co to jest lifting rzęs",
  keywords: [
    "ile trzyma lifting rzęs",
    "czy lifting rzęs niszczy rzęsy",
    "lifting rzęs z farbowaniem",
    "silikonowe wałki do liftingu rzęs",
    "próba uczuleniowa przed farbowaniem rzęs",
    "przeprocesowany lifting rzęs",
    "pielęgnacja po liftingu rzęs",
  ],
  excerpt: "Lifting rzęs nie dodaje żadnych rzęs, tylko podkręca naturalne. Jak działają preparaty i wałek, dla kogo jest ten zabieg, dlaczego rzęsy się puszą i na czym polega farbowanie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-chon-khuon-silicone-uon-mi-ben-cua-so"),
    alt: "Stylistka rzęs z wysokim koczkiem, w kremowej bluzce i czarnych rękawiczkach siedzi przy oknie w studiu i ogląda uniesiony różowy silikonowy wałek, na stole stoi tacka z wałkami",
  },
  takeaways: [
    "Lifting rzęs **nie dodaje rzęs**: naturalne rzęsy układa się na silikonowym wałku, preparat nr 1 je zmiękcza, a preparat nr 2 utrwala skręt.",
    "Nie ma czasu działania, który pasuje każdemu. Zależy od typu rzęs i produktu, więc **zawsze trzymaj się tabeli producenta**.",
    "Jeśli klientka chce mocniejszego skrętu, następnym razem wybierz **wałek o rozmiar mniejszy** zamiast wydłużać czas. Przeprocesowanie daje rzęsy napuszone, łamliwe i połamane, a nie da się tego od razu naprawić.",
    "Farbuj wyłącznie produktami przeznaczonymi do rzęs i brwi. Wielu producentów wymaga **próby uczuleniowej**, często 48 godzin przed wizytą.",
    "Preparat nigdy nie może dostać się do oka. Efekt zwykle utrzymuje się około **6–8 tygodni**.",
  ],
  intro: [
    "Co to jest lifting rzęs? W jednym zdaniu: zabieg, który podkręca naturalne rzęsy klientki, bez doczepiania sztucznych, zwykle połączony z farbowaniem dla ciemniejszego koloru. Efekt jest miękki i naturalny. Ale stylistka pracuje tuż przy oku z preparatami chemicznymi, które działają bezpośrednio na naturalną rzęsę, więc każdy etap zabiegu trzeba dobrze rozumieć.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Lifting i farbowanie rzęs: zrozum, by uzyskać piękny i bezpieczny skręt” z kursu o rzęsach. Po jego przeczytaniu odpowiesz na pytania, które klientki zadają najczęściej: jak długo utrzymuje się lifting rzęs, czy niszczy rzęsy, dla kogo jest i dlaczego przed farbowaniem trzeba zrobić próbę uczuleniową. Nie podajemy czasów działania, bo zależą od używanego produktu.",
  ],
  sections: [
    {
      id: "czym-jest-lifting-rzes-i-jak-dziala",
      title: "Czym jest lifting rzęs i jak działa",
      blocks: [
        { p: "W przeciwieństwie do przedłużania lifting działa na samą naturalną rzęsę. Najprościej mówiąc, składa się z trzech części:" },
        {
          ol: [
            "Rzęsy układa się prosto ku górze na małym **silikonowym wałku** przyklejonym do powieki.",
            "**Preparat nr 1** zmiękcza wewnętrzną strukturę rzęsy, żeby przyjęła nowy kształt wałka.",
            "**Preparat nr 2** utrwala ten kształt.",
          ],
        },
        { p: "Po zdjęciu z wałka rzęsy zachowują skręt. Ponieważ preparaty działają na strukturę rzęsy, każdy błąd w czasie lub rozmiarze wałka widać na naturalnych rzęsach klientki." },
        { img: { src: img("mi-that-chai-len-khuon-silicone-khi-uon-mi"), alt: "Zbliżenie zamkniętego oka: naturalne rzęsy ułożone prosto ku górze na różowym silikonowym wałku na powiece, a dolne rzęsy zakrywa biały płatek", caption: "Naturalne rzęsy na silikonowym wałku: przyjmą dokładnie jego krzywiznę." } },
        { img: { src: img("ket-qua-uon-mi-lash-lift-mi-cong-tu-nhien"), alt: "Zbliżenie portretu blondynki z otwartymi oczami patrzącymi prosto przed siebie, jej naturalne rzęsy są podkręcone i ciemniejsze po liftingu i farbowaniu", caption: "Po liftingu i farbowaniu: naturalne rzęsy podkręcone i ciemniejsze, bez przedłużania." } },
        { p: "Każdy krok, od przyklejenia wałka po zdjęcie rzęs, opisuje artykuł praktyczny [jak zrobić lifting rzęs](lesson:lash-lift)." },
      ],
    },
    {
      id: "dla-kogo-jest-lifting-rzes-i-kiedy-go-nie-wykonywac",
      title: "Dla kogo jest lifting rzęs i kiedy go nie wykonywać",
      blocks: [
        { p: "Lifting zwykle sprawdza się u klientek, które mają dość długie naturalne rzęsy rosnące prosto lub w dół, nie chcą przedłużania albo chcą mniej pielęgnacji. Bardzo krótkie rzęsy trudno ładnie ukształtować i warto to powiedzieć z góry." },
        { p: "Klientka z przedłużonymi rzęsami musi je najpierw zdjąć, jak w artykule [uzupełnianie i zdejmowanie rzęs](lesson:mi-dam-thao-hieu-dung). Nigdy nie wykonuj liftingu rzęs, na których wciąż są doczepy." },
        { h3: "Kiedy nie wykonywać zabiegu" },
        {
          ul: [
            "Oczy są czerwone, zapalne lub łzawią.",
            "Klientka niedawno miała operację oczu.",
            "Skóra wokół oczu jest podrażniona.",
            "Klientka reagowała wcześniej na preparaty do liftingu lub farbowania.",
          ],
        },
        { p: "Pełną listę znajdziesz w lekcji [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam). Jeśli masz wątpliwości, nie rób zabiegu i poradź klientce konsultację z lekarzem." },
      ],
    },
    {
      id: "jak-dobrac-walki-do-liftingu-rzes-i-czas-dzialania",
      title: "Jak dobrać wałki do liftingu rzęs i czas działania",
      blocks: [
        { p: "Wałek dobierasz według dwóch rzeczy: długości rzęs i skrętu, jakiego chce klientka." },
        {
          table: {
            head: ["Sytuacja", "Wałek"],
            rows: [
              ["Krótkie rzęsy", "Mały wałek"],
              ["Długie rzęsy", "Większy wałek"],
              ["Ta sama długość rzęs, klientka chce mocnego skrętu", "O rozmiar mniejszy"],
              ["Ta sama długość rzęs, klientka chce delikatnego uniesienia", "O rozmiar większy"],
            ],
          },
        },
        { img: { src: img("ba-co-khuon-silicone-uon-mi-nho-vua-lon"), alt: "Trzy jasnoróżowe półksiężycowate silikonowe wałki do liftingu rzęs obok siebie na różowym tle, od cienkiego małego do grubego dużego", caption: "Silikonowe wałki występują w kilku rozmiarach. Który pasuje do jakiej długości rzęs, podaje tabela producenta." } },
        { p: "Wałek zbyt mały dla danych rzęs zwija je w ciasny lok. Zbyt duży ledwo je unosi i różnicy prawie nie widać." },
        { h3: "Miejsce przyklejenia wałka jest równie ważne jak jego rozmiar" },
        { p: "Wałek musi leżeć tuż przy linii rzęs. Jeśli jest przyklejony za daleko, nasada rzęsy nie zostaje uniesiona, rzęsa załamuje się w połowie i wygląda bardzo dziwnie." },
        { h3: "Jak długo działa każdy preparat" },
        { p: "Nie ma jednej liczby dla wszystkich. Czas zależy od typu rzęs i produktu, a każdy producent ma własną tabelę. Zanim wybierzesz, dokładnie obejrzyj rzęsy klientki." },
        {
          table: {
            head: ["Typ rzęs", "Czas działania"],
            rows: [
              ["Cienkie rzęsy", "Zwykle krócej"],
              ["Normalne rzęsy", "Jak w tabeli producenta"],
              ["Grube, sztywne rzęsy", "Dłużej"],
            ],
          },
        },
      ],
    },
    {
      id: "czy-lifting-rzes-niszczy-rzesy-dlaczego-rzesy-sie-pusza-i-la",
      title: "Czy lifting rzęs niszczy rzęsy? Dlaczego rzęsy się puszą i łamią",
      blocks: [
        { p: "Zdarza się to często: klientka chce mocnego skrętu, więc stylistka trzyma preparat kilka minut dłużej „na wszelki wypadek” albo wybiera za mały wałek. Efekt to nadmiernie podkręcone rzęsy: napuszone, suche, łamliwe, a część jest złamana w połowie." },
        { img: { src: img("loi-uon-mi-qua-gio-mi-xoan-xu-va-gay"), alt: "Zbliżenie zamkniętego oka z napuszonymi naturalnymi rzęsami, wygiętymi pod dziwnymi kątami, skierowanymi w różne strony, niektóre z załamaniami, leżącymi na białym płatku", caption: "Przykład przeprocesowania lub zbyt małego wałka: rzęsy napuszone, suche i krzywe. Nie da się tego od razu naprawić." } },
        { p: "Preparat działa na strukturę samej rzęsy, więc przeprocesowanie ją uszkadza. I nie da się tego naprawić od razu: trzeba poczekać, aż odrosną nowe rzęsy. Powtórzenie liftingu zbyt szybko, zanim rzęsy się zregenerują, wyrządza taką samą szkodę. Odstęp między dwoma zabiegami wynika z instrukcji producenta." },
        { note: "Jeśli klientka chce mocniejszego skrętu, następnym razem wybierz wałek o rozmiar mniejszy. Nie wydłużaj czasu działania.", kind: "tip", title: "Mocniejszy skręt: zmień wałek, nie minuty" },
      ],
    },
    {
      id: "farbowanie-rzes-i-proba-uczuleniowa-przed-farbowaniem",
      title: "Farbowanie rzęs i próba uczuleniowa przed farbowaniem",
      blocks: [
        { p: "Farba do rzęs i brwi to osobny produkt. Używaj wyłącznie farby przeznaczonej do rzęs i brwi, wymieszanej dokładnie według producenta, tuż przed użyciem. **Nigdy nie farbuj rzęs farbą do włosów.** Odcień dobierz do brwi i włosów klientki, żeby wyglądał naturalnie." },
        { p: "Rzęsy farbuje się zwykle jeszcze na wałku, po preparacie nr 2, jeśli instrukcja producenta też tak mówi." },
        { img: { src: img("nhuom-mi-chi-tren-soi-mi-dang-nam-tren-khuon"), alt: "Mały pędzelek w dłoni w czarnej rękawiczce nakłada ciemnobrązową farbę na rzęsy leżące na różowym silikonowym wałku, oko klientki jest zamknięte", caption: "Farba trafia tylko na rzęsy, nigdy na skórę." } },
        { h3: "Próba uczuleniowa" },
        { p: "Wielu producentów farb wymaga próby uczuleniowej przed farbowaniem, często **48 godzin** przed wizytą. Nałóż odrobinę farby na miejsce na skórze wskazane przez producenta, często za uchem lub w zgięciu łokcia, i czekaj. Zaczerwienienie, swędzenie, obrzęk lub pieczenie oznaczają rezygnację z farbowania. Sposób wykonania próby wynika z instrukcji produktu." },
        { img: { src: img("thu-phan-ung-thuoc-nhuom-mi-o-khuyu-tay"), alt: "Stylistka w czarnych rękawiczkach nakłada patyczkiem z waty odrobinę farby na wewnętrzną stronę ramienia klientki siedzącej w kremowym fotelu", caption: "Próbę wykonaj w miejscu wskazanym przez producenta, a potem zapisz datę i wynik." } },
        { note: "W Europie etykiety farb do rzęs muszą zawierać ostrzeżenia o alergii na podstawie [rozporządzenia (UE) 2017/237](https://eur-lex.europa.eu/eli/reg/2017/237/oj/eng). Przeczytaj etykietę i instrukcję ponownie przy każdej zmianie produktu. Objawy alergii i postępowanie opisuje lekcja [Alergie i substancje chemiczne](lesson:di-ung-hoa-chat).", kind: "warn", title: "Farba może uczulać" },
      ],
    },
    {
      id: "bezwzgledna-zasada-preparat-nigdy-nie-trafia-do-oka",
      title: "Bezwzględna zasada: preparat nigdy nie trafia do oka",
      blocks: [
        {
          ul: [
            "Oczy klientki pozostają zamknięte przez cały zabieg.",
            "Preparat do liftingu nakładasz tylko na dolną część rzęs, trochę z dala od skóry.",
            "Nie na skórę powieki, bo preparat na skórze łatwo ją podrażnia i może spłynąć do oka.",
            "Nie aż do końcówek, bo są cienkie i łatwo je uszkodzić.",
            "Bierz bardzo mało preparatu, żeby nie spływał.",
          ],
        },
        { note: "Jeśli preparat dostanie się do oka, od razu przepłucz je dużą ilością czystej wody. Jeśli oko nadal boli, jest czerwone lub widzi się nieostro, natychmiast zgłoś się do lekarza.", kind: "warn", title: "Gdy preparat dostanie się do oka" },
      ],
    },
    {
      id: "ile-utrzymuje-sie-lifting-rzes-i-pielegnacja-po-zabiegu",
      title: "Ile utrzymuje się lifting rzęs i pielęgnacja po zabiegu",
      blocks: [
        { p: "Skręt zwykle utrzymuje się około **6–8 tygodni**, zależnie od osoby. Przyczyną jest naturalny cykl życia rzęs opisany w artykule [czym są rzęsy klasyczne 1:1](lesson:mi-classic-hieu-dung): stare rzęsy wypadają, a nowe wyrastają proste. Efekt trwa więc mniej więcej tyle co jeden cykl wzrostu, a gdy odrośnie sporo nowych rzęs, czas na kolejną wizytę." },
        { p: "Po liftingu klientka zachowuje rzęsy suche przez czas wskazany przez producenta, często jeden dzień. W tym czasie:" },
        {
          ul: [
            "Bez tuszu.",
            "Bez pary.",
            "Bez pocierania.",
            "Bez spania z twarzą w poduszce.",
          ],
        },
        { p: "Potem każdego dnia delikatnie szczotkuje rzęsy." },
        { note: "W notatkach w [profilu klientki](lesson:khach-hang) w VaraaAi zapisz datę i wynik próby uczuleniowej, rozmiar wałka, czas każdego preparatu i odcień farby. Następnym razem możesz powtórzyć wszystko dokładnie albo poprawić dokładnie to, co trzeba.", kind: "tip", title: "Zapisz to, żeby móc powtórzyć" },
        { p: "Jeśli salon przyjmuje rezerwacje online, ustaw „Lifting rzęs” i „Lifting i farbowanie rzęs” jako dwie osobne pozycje w [usługach](lesson:dich-vu). Przy farbowaniu najpierw zrób próbę uczuleniową, a dopiero potem zarezerwuj [wizytę](lesson:lich-hen) na lifting." },
        { note: "Czasy działania, rozmiary wałków i próba uczuleniowa zawsze wynikają z instrukcji używanego produktu. Przepisy dotyczące produktów i usług kosmetycznych różnią się w zależności od kraju. Ten artykuł jest pomocą szkoleniową, nie uprawnieniem.", kind: "info", title: "Uwaga" },
      ],
    },
  ],
  faq: [
    {
      q: "Ile utrzymuje się lifting rzęs?",
      a: "Zwykle około 6–8 tygodni, zależnie od osoby. Naturalne rzęsy mają własny cykl życia: podkręcone rzęsy stopniowo wypadają, a nowe wyrastają proste, więc efekt trwa mniej więcej tyle co jeden cykl wzrostu. Gdy odrośnie wiele nowych rzęs, można zrobić kolejny lifting, ale nie wcześniej, niż zaleca producent.",
    },
    {
      q: "Czy lifting rzęs niszczy naturalne rzęsy?",
      a: "Preparat do liftingu działa na strukturę rzęsy, więc rzęsy ulegają uszkodzeniu, gdy preparat trzyma się za długo, wałek jest za mały albo lifting powtarza się zbyt szybko: stają się nadmiernie podkręcone, napuszone, suche, łamliwe i połamane. Nie da się tego od razu naprawić, trzeba poczekać na nowe rzęsy. Czas zgodny z instrukcją producenta i właściwy rozmiar wałka tego unikają.",
    },
    {
      q: "Czy lifting rzęs można zrobić na krótkich rzęsach?",
      a: "Bardzo krótkie rzęsy trudno ładnie ukształtować i stylistka powinna powiedzieć o tym z góry. Lifting najlepiej sprawdza się na dość długich naturalnych rzęsach rosnących prosto lub w dół. Krótkie rzęsy dostają mały wałek, zgodnie z tabelą producenta.",
    },
    {
      q: "Czy można zrobić lifting rzęs, mając przedłużone rzęsy?",
      a: "Nie. Klientka z przedłużonymi rzęsami najpierw je zdejmuje, a lifting wykonuje się na naturalnych rzęsach. Rzęs z doczepami nigdy się nie podkręca.",
    },
    {
      q: "Dlaczego przed farbowaniem rzęs trzeba zrobić próbę uczuleniową?",
      a: "Farba może wywołać reakcję alergiczną, a wielu producentów wymaga wcześniejszej próby, często 48 godzin przed wizytą, w miejscu, które wskazują, na przykład za uchem lub w zgięciu łokcia. Zaczerwienienie, swędzenie, obrzęk lub pieczenie oznaczają rezygnację z farbowania. Datę i wynik próby zapisuje się w karcie klientki.",
    },
    {
      q: "Czego unikać po liftingu rzęs?",
      a: "Rzęsy mają być suche przez czas wskazany przez producenta, często jeden dzień. W tym czasie bez tuszu, bez pary, bez pocierania i bez spania z twarzą w poduszce. Potem codziennie delikatnie szczotkuj rzęsy.",
    },
  ],
  related: ["lash-lift", "mi-dam-thao-hieu-dung", "di-ung-hoa-chat", "khi-nao-khong-lam"],
};

export default article;
