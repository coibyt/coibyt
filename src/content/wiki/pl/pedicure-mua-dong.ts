import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/pedicure-mua-dong/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "pedicure-zimowy",
  lesson: "pedicure-mua-dong",
  category: "tips",
  title: "Pedicure zimowy: co dzieje się podczas 60-minutowego zabiegu na stopy i dlaczego twoje stopy go potrzebują",
  metaTitle: "Pedicure zimowy: 5 kroków 60-minutowego zabiegu",
  metaDescription:
    "Czemu zimą pięty robią się suche i szorstkie, pięć kroków 60-minutowego pedicure zimowego, dlaczego skórę piłuje się delikatnie i pielęgnacja w domu.",
  keyword: "pedicure zimowy",
  keywords: ["suche pięty zimą", "co się dzieje podczas pedicure", "etapy pedicure", "pedicure spa 60 minut", "pielęgnacja stóp zimą", "nawilżanie stóp na noc"],
  excerpt: "Zamknięte buty cały dzień i suche, ogrzewane powietrze w domu: zimą pięty robią się najbardziej szorstkie. Oto pięć kroków godzinnego pedicure i mały nawyk, który w domu utrzymuje stopy miękkie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("doi-chan-son-mong-do-ben-tat-len-mua-dong"),
    alt: "Bose stopy z jagodowoczerwonym lakierem na paznokciach spoczywają na białym ręczniku, obok grube wełniane skarpety z dzianiny i zapalona świeca na drewnianej ławce",
  },
  takeaways: [
    "Zimą stopy cały dzień spędzają w zamkniętych butach, a powietrze w domu jest suche, więc **pięty łatwiej robią się suche i szorstkie niż latem**.",
    "Pedicure trwający około **60 minut** ma pięć kroków: moczenie, peeling, wygładzanie pięt, paznokcie i nawilżanie.",
    "Najważniejszy zimą jest krok z **piętami**: suchą skórę piłuje się delikatnie, nigdy zbyt głęboko.",
    "W domu **codziennie wieczorem smaruj stopy kremem i zakładaj skarpetki**, żeby pięty były miękkie do następnej wizyty.",
  ],
  intro: [
    "Pedicure zimowy łatwo odpuścić. Stopy przez miesiące siedzą w skarpetach i butach i nikt ich nie widzi. A jednak właśnie wtedy pięty wysychają najszybciej: zamknięte buty cały dzień, zimne powietrze na zewnątrz i ogrzewane, suche w środku. Skóra robi się szorstka, zahacza o skarpetki i na brzegach może zacząć pękać.",
    "Ten artykuł powstał na podstawie lekcji „Pedicure zimowy: dlaczego stopy potrzebują pielęgnacji w chłodzie” z kursu „Moja Beauty: wybór stylu, bezpieczeństwo i pielęgnacja dłoni i stóp” w VaraaAi Academy, czyli krótkich filmów z salonu Moja Beauty w Helsinkach. Po lekturze będziesz wiedzieć, co dzieje się podczas godzinnego pedicure, do czego służy każdy krok i co robić w domu między wizytami.",
  ],
  sections: [
    {
      id: "dlaczego-zima-stopy-robia-sie-suche-i-szorstkie",
      title: "Dlaczego zimą stopy robią się suche i szorstkie",
      blocks: [
        { p: "Skóra na podeszwach jest gruba, przy każdym kroku niesie cały twój ciężar i nie ma gruczołów łojowych, które ma twarz. To, jak długo pozostaje nawilżona, mocno zależy od otoczenia, a zimą to otoczenie jest dużo bardziej suche." },
        {
          ul: [
            "**Zamknięte buty przez cały dzień:** stopy robią się ciepłe i wilgotne w butach, a po ich zdjęciu w domu wysychają.",
            "**Ogrzewanie w domu:** powietrze się nagrzewa, ale nie zyskuje wilgoci, więc skóra szybciej traci wodę.",
            "**Z dala od wzroku:** gdy stopy przez cały sezon są w skarpetach, suche warstwy na piętach narastają niezauważone.",
          ],
        },
        { p: "Sucha skóra pięt jest sztywna i mało elastyczna, więc gdy robi się grubsza, ma skłonność do pękania na brzegu. Pedicure w chłodnych miesiącach zdejmuje tę suchą warstwę, zanim stanie się problemem." },
      ],
    },
    {
      id: "co-dzieje-sie-podczas-60-minutowego-pedicure",
      title: "Co dzieje się podczas 60-minutowego pedicure",
      blocks: [
        { p: "Lekcja dzieli około godzinny pedicure na pięć kroków. Czasy są przybliżone; jeśli pięty są bardzo suche, więcej z tej godziny może pójść na krok trzeci." },
        {
          table: {
            head: ["Krok", "Co się dzieje", "Około"],
            rows: [
              ["1. Moczenie stóp", "Ciepła woda zmiękcza skórę i rozgrzewa stopy", "10 min"],
              ["2. Peeling", "Wierzch stóp i kostki", "10 min"],
              ["3. Wygładzanie pięt", "Sucha skóra piłowana delikatnie, nigdy zbyt głęboko", "15 min"],
              ["4. Paznokcie", "Skrócone, opiłowane, skórki uporządkowane", "15 min"],
              ["5. Nawilżanie", "Bogaty krem i masaż", "10 min"],
            ],
          },
        },
        { h3: "Krok 1: ciepła kąpiel stóp" },
        { p: "Ciepła woda zmiękcza skórę, zwłaszcza suchą warstwę na piętach, dzięki czemu kolejne kroki są łagodniejsze. Po zimnym dniu to też moment, gdy stopy w końcu się rozgrzewają, a ty zaczynasz się rozluźniać. Woda powinna być przyjemnie ciepła, nie gorąca." },
        { img: { src: img("ngam-chan-nuoc-am-trong-bon-pedicure"), alt: "Stopy moczone w białej misce do pedicure z ciepłą, pienistą wodą, w której pływają plasterki pomarańczy, a na brzegu leży złożony biały ręcznik", caption: "Krok pierwszy: ciepła woda zmiękcza skórę, zanim zajmiemy się piętami." } },
        { h3: "Krok 2: delikatny peeling wierzchu stóp i kostek" },
        { p: "Stylistka lekko wmasowuje peeling w wierzch stóp i kostki. Skóra jest tu dużo cieńsza niż na piętach, więc lekki dotyk wystarczy, żeby zdjąć suche płatki i pomóc kremowi z ostatniego kroku rozprowadzić się równomiernie." },
        { h3: "Krok 3: wygładzanie pięt, kluczowy krok zimą" },
        { p: "Na ten krok lekcja kładzie największy nacisk. Stylistka piłuje suchą skórę na piętach pilnikiem do stóp, aż powierzchnia jest gładka, i na tym kończy. Pięty nie muszą wyglądać jak u niemowlęcia. Umiarkowana warstwa grubszej skóry to naturalna poduszka, która sprawia, że chodzenie jest wygodne." },
        { img: { src: img("dua-nhe-da-kho-o-got-chan"), alt: "Dłonie w czarnych rękawiczkach nitrylowych delikatnie piłują suchą skórę na pięcie klientki metalowym pilnikiem do stóp, a noga spoczywa na białym ręczniku", caption: "Suchą skórę piłuje się delikatnie i kończy, gdy pięta jest gładka." } },
        { p: "Dlaczego nie zdjąć wszystkiego? Zbyt głębokie piłowanie może zadrapać skórę i sprawić, że chodzenie boli, a cienka skóra pod spodem szybko znów wysycha i pęka. Delikatne, regularne wygładzanie daje lepszy efekt przez całą zimę." },
        { h3: "Krok 4: paznokcie u stóp i skórki" },
        { p: "Paznokcie u stóp są skracane i piłowane do równego kształtu, a okolica skórek jest porządkowana. Zadbane paznokcie nie cisną w butach ani nie przecierają skarpetek, co zimą w zimowych butach szybko się czuje." },
        { img: { src: img("dua-mong-chan-gon-gang"), alt: "Stylistka w czarnych rękawiczkach trzyma duży palec klientki i piłuje paznokieć pilnikiem nad białym ręcznikiem" } },
        { h3: "Krok 5: bogaty krem i masaż" },
        { p: "Pedicure kończy się bogatym kremem wmasowanym w pięty i podeszwy. Krem utrzymuje świeżo wygładzoną skórę nawilżoną, a masaż rozluźnia stopy, zanim wrócą do zimowych butów." },
        { img: { src: img("thoa-kem-duong-dac-va-massage-gan-ban-chan"), alt: "Stylistka w czarnych rękawiczkach wmasowuje biały krem w piętę i podeszwę klientki, a na drewnianym stole obok stopy leży para szarych wełnianych skarpet", caption: "Bogaty krem utrzymuje świeżo wygładzoną skórę miękką." } },
      ],
    },
    {
      id: "w-domu-miedzy-pedicure",
      title: "W domu między pedicure",
      blocks: [
        { p: "Pedicure od razu sprawia, że pięty są miękkie, ale to, jak długo takie zostaną, zależy od tego, co robisz w domu. Rada z lekcji jest krótka: krem co wieczór, a potem skarpetki." },
        {
          ol: [
            "Wieczorem, po prysznicu, dokładnie osusz stopy, także między palcami.",
            "Nałóż na pięty i podeszwy bogaty krem do stóp i wmasuj go.",
            "Załóż czyste skarpetki, żeby krem został na stopach, a nie na pościeli, i pięty pozostały nawilżone przez noc.",
          ],
        },
        { note: "Trzymaj krem do stóp na stoliku nocnym. Jeśli widzisz go co wieczór, nawyk utrwala się dużo łatwiej.", kind: "tip", title: "Mała sztuczka" },
        { p: "Jeśli pięty już zaczęły pękać, artykuł o [popękanych piętach](lesson:got-chan-nut-ne) wyjaśnia, jak pielęgnacja w domu i pedicure w salonie się uzupełniają oraz kiedy zamiast tego zgłosić się do specjalisty. W chłodzie wysychają też dłonie i paznokcie; zobacz [zimową pielęgnację paznokci i rzęs](lesson:mi-mong-mua-dong) oraz [oliwkę do skórek](lesson:dau-duong-vien-mong)." },
      ],
    },
    {
      id: "kiedy-najpierw-zapytac-specjaliste",
      title: "Kiedy najpierw zapytać specjalistę",
      blocks: [
        { note: "Jeśli masz cukrzycę albo słabe krążenie w stopach, przed domową pielęgnacją stóp zapytaj specjalistę od pielęgnacji stóp (w Finlandii jalkahoitaja, regulowany zawód w ochronie zdrowia) albo lekarza i powiedz o tym salonowi przy rezerwacji. Pęknięcia głębokie, bolesne, krwawiące, opuchnięte lub zaczerwienione są sprawą dla specjalisty od pielęgnacji stóp albo lekarza, nie dla kosmetycznego pedicure.", kind: "warn", title: "Bezpieczeństwo przede wszystkim" },
        { p: "Pedicure w salonie to pielęgnacja zdrowej skóry i paznokci. W czystym salonie metalowe narzędzia są sterylizowane, a miska na stopy jest czyszczona po każdej osobie, i możesz o to spokojnie zapytać. Stronę stylistki w pedicure spa opisuje artykuł [czym jest pedicure spa](lesson:spa-tay-chan-hieu-dung)." },
        { p: "Moja Beauty w Helsinkach oferuje 60-minutowy pedicure spa (Spa-jalkahoito). W VaraaAi możesz [zarezerwować wizytę w Moja Beauty](/b/moja-beauty): wybierasz usługę, wybierasz godzinę i gotowe." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy zimą potrzebuję pedicure, skoro stopy cały czas są w skarpetach?",
      a: "Tak. Zamknięte buty i suche, ogrzewane powietrze to właśnie powód, dla którego zimą pięty są bardziej suche i szorstkie niż latem. Sucha warstwa narasta niezauważona, aż pięty zaczynają pękać na brzegach.",
    },
    {
      q: "Co dzieje się podczas pedicure?",
      a: "Pedicure trwający około 60 minut ma pięć kroków: ciepłe moczenie stóp, delikatny peeling wierzchu stóp i kostek, wygładzanie pięt, skracanie i kształtowanie paznokci wraz z porządkowaniem skórek, a na koniec bogaty krem z masażem.",
    },
    {
      q: "Czy z pięt trzeba zdjąć całą zrogowaciałą skórę?",
      a: "Nie. Suchą skórę należy tylko delikatnie piłować, aż pięta będzie gładka. Zbyt głębokie piłowanie może zadrapać skórę i sprawić, że będzie bolesna, a cienka skóra pod spodem szybciej znów wysycha i pęka.",
    },
    {
      q: "Jak często robić pedicure zimą?",
      a: "Regularnie, na przykład mniej więcej raz w miesiącu, a w międzyczasie co wieczór smarować pięty kremem. Stylistka może zaproponować rytm, gdy zobaczy twoje stopy.",
    },
    {
      q: "Jak dbać o stopy po pedicure?",
      a: "Co wieczór osusz stopy, nałóż na pięty i podeszwy bogaty krem i na noc załóż czyste skarpetki. Ten mały nawyk utrzymuje pięty miękkie dużo dłużej po wizycie w salonie.",
    },
    {
      q: "Czy mogę zrobić pedicure, jeśli mam cukrzycę?",
      a: "Najpierw zapytaj specjalistę od pielęgnacji stóp albo lekarza i powiedz o tym salonowi przy rezerwacji. Stopy dotknięte cukrzycą lub słabym krążeniem powinny być pielęgnowane z poradą osoby z odpowiednimi kwalifikacjami.",
    },
  ],
  related: ["got-chan-nut-ne", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;
