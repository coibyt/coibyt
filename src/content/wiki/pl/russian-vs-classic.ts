import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/russian-vs-classic/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "manicure-rosyjski-czy-klasyczny",
  lesson: "russian-vs-classic",
  category: "tips",
  title: "Manicure rosyjski czy klasyczny: jaka jest różnica i który wybrać",
  metaTitle: "Manicure rosyjski czy klasyczny: jaka jest różnica?",
  metaDescription:
    "Manicure rosyjski czy klasyczny: czym różni się praca ze skórkami, jaką linię skórek dają, ile trwają, czemu oba są higieniczne i który wybrać dla siebie.",
  keyword: "manicure rosyjski czy klasyczny",
  keywords: ["co to jest manicure rosyjski", "manicure na sucho", "manicure frezarką", "manicure klasyczny z moczeniem", "czy manicure rosyjski boli", "cążki do skórek czy frezarka"],
  excerpt: "Manicure klasyczny to moczenie dłoni i przycinanie skórek cążkami; manicure rosyjski wykonuje się na sucho frezarką z malutką frezą. Porównanie metody, linii skórek, czasu i higieny.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("lam-da-kieu-russian-bang-may-mai-dau-nho"),
    alt: "Stylistka paznokci w czarnych rękawiczkach trzyma białą rączkę frezarki z małą frezą w kształcie płomyka i pracuje przy skórkach suchego, nagiego paznokcia klientki",
  },
  takeaways: [
    "**Klasyczny** manicure to moczenie dłoni, żeby zmiękczyć skórę, a potem odsunięcie i przycięcie nadmiaru skórek cążkami. Efekt to schludna, naturalna linia, a zabieg trwa krócej.",
    "**Rosyjski** manicure wykonuje się na sucho, frezarką z malutką frezą, która usuwa martwy naskórek przy samym brzegu płytki. To precyzyjna praca, więc trwa dłużej.",
    "Przy manicure rosyjskim lakier można nałożyć **tuż przy skórkach**, więc odrost dłużej wygląda schludnie.",
    "Pod względem higieny **oba są czyste**, jeśli narzędzia są prawidłowo sterylizowane po każdej osobie.",
    "Pierwszy manicure albo wolisz delikatnie? Wybierz klasyczny. Regularnie robisz hybrydę i chcesz naprawdę czystej linii skórek? Wybierz rosyjski.",
  ],
  intro: [
    "Manicure rosyjski czy klasyczny: różnica sprowadza się do tego, jak skóra wokół paznokci jest porządkowana przed nałożeniem lakieru. Oba kończą się zadbanymi paznokciami, ale dochodzą do tego inaczej: jeden używa ciepłej wody i cążków, drugi pracuje na sucho frezarką. Ta różnica widać w linii skórek, w tym, ile czasu spędzasz w salonie, i w tym, jak paznokcie wyglądają po kilku tygodniach.",
    "Ten artykuł powstał na podstawie lekcji „Manicure rosyjski czy klasyczny: jaka jest różnica?” z kursu „Moja Beauty: wybór stylu, bezpieczeństwo i pielęgnacja dłoni i stóp” w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Żadna z metod nie jest dobra dla każdego; po lekturze będziesz wiedzieć, która pasuje do twoich paznokci i twojej rutyny.",
  ],
  sections: [
    {
      id: "manicure-rosyjski-i-klasyczny-w-skrocie",
      title: "Manicure rosyjski i klasyczny w skrócie",
      blocks: [
        {
          table: {
            head: ["", "Klasyczny", "Rosyjski"],
            rows: [
              ["Metoda", "Moczenie, odsunięcie, przycięcie cążkami", "Bez moczenia, frezarka z malutką frezą"],
              ["Linia skórek", "Schludna, naturalna", "Bardzo blisko, bardzo czysta"],
              ["Czas", "Krócej", "Dłużej, dokładniej"],
              ["Higiena", "Czysto, przy sterylizowanych narzędziach", "Czysto, przy sterylizowanych narzędziach"],
              ["Najlepszy dla", "Pierwszy raz, delikatna pielęgnacja", "Regularna hybryda, bardzo czysta linia"],
            ],
          },
        },
        { p: "Praca przy skórkach to tylko jeden etap wizyty. Po niej po obu metodach może nastąpić kształtowanie, zwykły lakier albo hybryda." },
      ],
    },
    {
      id: "manicure-klasyczny-moczenie-i-cazki",
      title: "Manicure klasyczny: moczenie i cążki",
      blocks: [
        { p: "Manicure klasyczny to ten, który zna większość osób. Opuszki palców moczą się przez kilka minut w ciepłej wodzie, żeby skóra zmiękła. Potem stylistka odsuwa skórki drewnianym patyczkiem albo pushem i przycina martwy naskórek oraz zadziory cążkami." },
        { img: { src: img("lam-da-kieu-classic-ngam-nuoc-va-kim-cat-da"), alt: "Opuszki palców klientki nad miseczką z ciepłą wodą z płatkami róż, a stylistka paznokci w czarnych rękawiczkach trzyma przy paznokciu drewniany patyczek i cążki do skórek", caption: "Klasyczny: moczenie, żeby zmiękczyć, odsunięcie, a potem przycięcie nadmiaru." } },
        { p: "Efektem jest schludna, naturalna linia skórek. Ponieważ nie ma szczegółowej pracy frezarką przy każdym paznokciu, manicure klasyczny zwykle trwa krócej. Wiele osób po prostu lubi też ciepłe moczenie." },
        { note: "Paznokcie chłoną wodę i lekko pęcznieją. Jeśli po moczeniu nakładana jest hybryda, stylistka najpierw czeka, aż paznokcie całkiem wyschną, żeby żel dobrze się związał. Dlaczego, wyjaśnia artykuł [jak nakładać hybrydę](lesson:son-gel).", kind: "info", title: "Moczenie a hybryda" },
      ],
    },
    {
      id: "manicure-rosyjski-na-sucho-frezarka",
      title: "Manicure rosyjski: na sucho, frezarką",
      blocks: [
        { p: "Manicure rosyjski wykonuje się całkowicie na sucho, bez moczenia. Stylistka używa frezarki, elektrycznej rączki z bardzo małymi frezami, często w kształcie płomyka albo kuleczki, żeby unieść i usunąć martwy naskórek leżący tuż przy brzegu paznokcia. Wiele stylistek następnie małymi cążkami usuwa uniesiony naskórek." },
        { p: "Ponieważ skóra jest oczyszczona aż do brzegu paznokcia, lakier można nałożyć bardzo blisko skórek. Wymaga to wprawy i cierpliwości, więc manicure rosyjski zwykle trwa dłużej niż klasyczny." },
        { note: "Gdy frezarka pracuje, możesz poczuć lekką wibrację albo odrobinę ciepła w opuszce palca. Jeśli cokolwiek kłuje lub jest niekomfortowe, powiedz o tym od razu, żeby stylistka mogła dostosować obroty albo nacisk.", kind: "tip", title: "Jak to jest odczuwane" },
      ],
    },
    {
      id: "linia-skorek-w-dniu-zabiegu-i-kilka-tygodni-pozniej",
      title: "Linia skórek w dniu zabiegu i kilka tygodni później",
      blocks: [
        { p: "Manicure klasyczny zostawia schludną, naturalną linię skórek. Kolor kończy się o włos od skóry, co wygląda miękko i pasuje do krótkich paznokci, jasnych odcieni i półprzezroczystego lakieru." },
        { img: { src: img("mong-tu-nhien-vien-da-gon-sau-manicure-classic"), alt: "Dłoń spoczywa na białym ręczniku, krótkie, zaokrąglone paznokcie w półprzezroczystym mlecznym różu i zadbane, naturalne skórki", caption: "Klasyczny: schludna, naturalna linia skórek." } },
        { p: "Przy manicure rosyjskim kolor sięga aż do skórek. Gdy paznokieć rośnie, przerwa przy nasadzie pokazuje się wolniej, więc zestaw dłużej wygląda schludnie. Dlatego wiele osób, które regularnie noszą hybrydę, zwłaszcza w ciemnych kolorach, woli właśnie ten manicure." },
        { img: { src: img("mong-gel-do-son-sat-vien-da-sau-russian-manicure"), alt: "Zbliżenie na błyszczące wiśniowoczerwone paznokcie z hybrydą nałożoną tuż przy czystej linii skórek, dłoń spoczywa na białym ręczniku", caption: "Rosyjski: kolor tuż przy skórkach, więc odrost wygląda schludnie." } },
      ],
    },
    {
      id: "ktory-jest-czystszy",
      title: "Który jest czystszy?",
      blocks: [
        { p: "Krótko: oba, jeśli narzędzia są prawidłowo sterylizowane po każdej osobie. Niezależnie od tego, czy używa się cążków, czy frezarki, liczy się to, jak salon postępuje z narzędziami między klientami." },
        {
          ul: [
            "Cążki, pushery i metalowe frezy są czyszczone, dezynfekowane i sterylizowane po każdej osobie.",
            "Papierowe pilniki, bloki polerskie oraz jednorazowe frezy lub nakładki szlifujące są dla każdej osoby nowe.",
            "Możesz zapytać salon, jak czyści narzędzia; salon, który robi to prawidłowo, chętnie wyjaśni.",
          ],
        },
        { p: "Pełną procedurę opisuje artykuł [jak dezynfekować i sterylizować narzędzia do paznokci](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "ktory-pasuje-do-ciebie",
      title: "Który pasuje do ciebie",
      blocks: [
        {
          ul: [
            "**Wybierz klasyczny**, jeśli to twój pierwszy manicure, lubisz delikatny zabieg albo chcesz krótszą wizytę.",
            "**Wybierz rosyjski**, jeśli regularnie nosisz hybrydę, lubisz ciemne kolory i chcesz naprawdę czystej linii skórek, która między wizytami pozostaje schludna.",
          ],
        },
        { p: "Który wybierzesz, najpierw powiedz stylistce, jeśli skóra wokół paznokci jest uszkodzona, opuchnięta albo obolała. Żeby zobaczyć, co dzieje się po pracy przy skórkach, przeczytaj [warstwy manicure hybrydowego](lesson:giai-phau-mong-gel), który omawia każdą warstwę." },
        { p: "Nie wiesz, co wybrać? Moja Beauty doradzi ci w salonie po obejrzeniu twoich paznokci i skóry. W VaraaAi możesz [zarezerwować wizytę w Moja Beauty](/b/moja-beauty): wybierasz usługę, wybierasz godzinę i gotowe." },
      ],
    },
  ],
  faq: [
    {
      q: "Co to jest manicure rosyjski?",
      a: "Manicure rosyjski to manicure na sucho, bez moczenia. Stylistka używa frezarki z malutką frezą, żeby usunąć martwy naskórek tuż przy brzegu paznokcia, dzięki czemu lakier można nałożyć bardzo blisko skórek.",
    },
    {
      q: "Jaka jest różnica między manicure rosyjskim a klasycznym?",
      a: "Manicure klasyczny to moczenie dłoni i przycinanie nadmiaru skórek cążkami, co daje schludną, naturalną linię, a zabieg trwa krócej. Manicure rosyjski wykonuje się na sucho frezarką, daje bardzo blisko poprowadzoną, czystą linię i trwa dłużej.",
    },
    {
      q: "Co jest bardziej higieniczne: cążki czy frezarka?",
      a: "Oba są czyste, jeśli narzędzia są prawidłowo sterylizowane po każdej osobie. Liczy się to, jak salon postępuje z narzędziami między klientami.",
    },
    {
      q: "Czy manicure rosyjski boli?",
      a: "Gdy frezarka pracuje, możesz poczuć lekką wibrację albo odrobinę ciepła w opuszce palca. Jeśli cokolwiek kłuje lub jest niekomfortowe, powiedz o tym od razu stylistce, żeby mogła to dostosować.",
    },
    {
      q: "Jaki manicure wybrać na pierwszy raz?",
      a: "Na pierwszy manicure albo gdy wolisz delikatnie, wygodnym wyborem jest manicure klasyczny. Gdy już regularnie nosisz hybrydę i chcesz naprawdę czystej linii skórek, możesz spróbować rosyjskiego.",
    },
    {
      q: "Dlaczego manicure rosyjski dłużej wygląda schludnie?",
      a: "Bo kolor sięga aż do skórek. Gdy paznokieć rośnie, przerwa przy nasadzie pokazuje się wolniej, więc zestaw dłużej wygląda schludnie między wizytami.",
    },
  ],
  related: ["giai-phau-mong-gel", "cham-soc-mong-co-ban", "son-gel", "ve-sinh-dung-cu", "den-uv-da-tay"],
};

export default article;
