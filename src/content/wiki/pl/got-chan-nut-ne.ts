import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/got-chan-nut-ne/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "popekane-piety",
  lesson: "got-chan-nut-ne",
  category: "tips",
  title: "Popękane pięty zimą: wieczorna pielęgnacja w domu i regularny pedicure w salonie",
  metaTitle: "Popękane pięty: pielęgnacja w domu i pedicure spa",
  metaDescription:
    "Popękane pięty zimą: bogaty krem i bawełniane skarpetki co noc, regularny pedicure spa na grubą skórę, czemu nie używać maszynki i kiedy iść do specjalisty.",
  keyword: "popękane pięty",
  keywords: ["suche popękane pięty zimą", "jak zmiękczyć popękane pięty w domu", "krem do stóp i skarpetki na noc", "czy można golić pięty maszynką", "jak często robić pedicure", "kiedy iść do specjalisty z popękanymi piętami"],
  excerpt: "Suche, popękane pięty miękną najszybciej, gdy połączysz dwie rzeczy: kilka minut pielęgnacji co wieczór i od czasu do czasu pedicure spa w salonie. Do tego dwie rzeczy, których unikać, i kiedy iść do specjalisty.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("thoa-kem-duong-got-chan-o-nha-buoi-toi"),
    alt: "Kobieta w dzianinowym ubraniu siedzi na sofie i nakłada grubą warstwę białego kremu na piętę, a za nią na oparciu przewieszona jest para białych bawełnianych skarpetek",
  },
  takeaways: [
    "**W domu, co wieczór:** bogaty krem na pięty, a potem bawełniane skarpetki na noc.",
    "**W salonie, regularnie,** na przykład raz w miesiącu: gruba skóra jest bezpiecznie piłowana, a potem maska i masaż.",
    "**Nie goli pięt maszynką:** można się skaleczyć i pogłębić pęknięcia.",
    "**Nie pomijaj kremu** po zabiegu na pięty, bo szybko znów wyschną.",
    "Pęknięcia **głębokie, bolesne, krwawiące, opuchnięte lub zaczerwienione** wymagają specjalisty od pielęgnacji stóp (w Finlandii jalkahoitaja) albo lekarza.",
  ],
  intro: [
    "Popękane pięty wracają co zimę u wielu osób: skóra twardnieje i wysycha, wokół brzegu pięty pojawiają się drobne rozcięcia, a szorstkie krawędzie zaczepiają o skarpetki. Większość osób wybiera jedno podejście: albo dbają o stopy w domu, albo od czasu do czasu umawiają pedicure. W rzeczywistości te dwie rzeczy robią co innego i razem działają najlepiej.",
    "Ten artykuł powstał na podstawie lekcji „Popękane pięty: pielęgnacja w domu i pedicure spa w salonie” z kursu „Moja Beauty: wybór stylu, bezpieczeństwo i pielęgnacja dłoni i stóp” w VaraaAi Academy, czyli krótkich filmów z salonu Moja Beauty w Helsinkach. Po lekturze będziesz wiedzieć, co robić każdego wieczoru, co salon robi z twoimi piętami, czego unikać i które objawy oznaczają, że czas iść do specjalisty.",
  ],
  sections: [
    {
      id: "dlaczego-piety-pekaja-zima",
      title: "Dlaczego pięty pękają zimą",
      blocks: [
        { p: "Pięty przy każdym kroku niosą cały twój ciężar, więc skóra jest tam grubsza niż gdziekolwiek indziej. Dopóki ma dość wilgoci, ta gruba skóra pozostaje elastyczna. Gdy wyschnie, robi się sztywna. Za każdym razem, gdy stawiasz stopę, pięta lekko się rozszerza, a sztywna skóra nie potrafi się z nią rozciągnąć, więc pęka na brzegu." },
        { p: "Zima wysusza skórę szybciej: zamknięte buty przez cały dzień i ogrzewane, suche powietrze w domu. Im grubsza sucha warstwa, tym łatwiej pęka. Dlatego pielęgnacja pięt ma dwie części: codzienne nawilżanie skóry i od czasu do czasu bezpieczne ścienianie grubej warstwy." },
      ],
    },
    {
      id: "pielegnacja-w-domu-i-w-salonie-kazda-robi-swoje",
      title: "Pielęgnacja w domu i w salonie: każda robi swoje",
      blocks: [
        {
          table: {
            head: ["", "W domu", "W salonie"],
            rows: [
              ["Jak często", "Co wieczór", "Regularnie, np. co miesiąc"],
              ["Co", "Bogaty krem, bawełniane skarpetki na noc", "Piłowanie grubej skóry, maska, masaż"],
              ["Czego nie robić", "Golić pięt maszynką", "Pomijać kremu po zabiegu"],
            ],
          },
        },
        { p: "Pielęgnacja w domu to część nawilżająca: niewielka rzecz robiona codziennie. Gruba skóra to zadanie salonu, bo potrzeba do niej odpowiednich narzędzi i wprawnej ręki, więc robi się to co kilka tygodni. Sam krem z trudem przenika przez grubą warstwę zrogowaciałej skóry, a sama wizyta w salonie nie utrzyma efektu, jeśli pięty potem nie dostaną kremu." },
        { img: { src: img("dua-lop-da-day-o-got-chan-tai-tiem"), alt: "Stylistka w czarnych rękawiczkach nitrylowych trzyma kostkę klientki i piłuje piętę metalowym pilnikiem do stóp, stopa spoczywa na podnóżku przykrytym ręcznikiem w jasnym salonie", caption: "W salonie gruba skóra na pięcie jest ścieniana stopniowo i bezpiecznie." } },
      ],
    },
    {
      id: "co-pedicure-spa-robi-dla-twoich-piet",
      title: "Co pedicure spa robi dla twoich pięt",
      blocks: [
        { p: "Pedicure spa zwykle zaczyna się od moczenia stóp, żeby zmiękczyć skórę. Potem stylistka piłuje grubą skórę na piętach pilnikiem do stóp, po trochu, i kończy, gdy powierzchnia jest gładka. Celem nie są pięty miękkie jak u niemowlęcia, tylko usunięcie nadmiaru twardej skóry, która stale rozciąga brzeg." },
        { p: "Potem przychodzi nawilżająca maska i masaż. Maska pomaga świeżo wygładzonej skórze zatrzymać wilgoć, a masaż rozluźnia stopy. Pełny opis 60-minutowego zabiegu znajdziesz w artykule [pedicure zimowy](lesson:pedicure-mua-dong)." },
        { img: { src: img("massage-kem-duong-vao-got-chan-mem"), alt: "Dłoń w jasnej rękawiczce wmasowuje krem w miękką, promienną piętę klientki, stopa spoczywa na białym ręczniku" } },
        { p: "Jak często? Lekcja radzi chodzić regularnie, na przykład raz w miesiącu. Jeśli pięty są bardzo suche, stylistka może zaproponować inny rytm, gdy je zobaczy." },
      ],
    },
    {
      id: "dwie-rzeczy-ktorych-nie-robic",
      title: "Dwie rzeczy, których nie robić",
      blocks: [
        { h3: "Golenie pięt maszynką" },
        { p: "Maszynka tnie szybko i trudno ocenić, jak głęboko poszła. Jeden fałszywy ruch i skóra jest rozcięta, a taki cienki albo uszkodzony fragment może pęknąć głębiej niż wcześniej. Jeśli chcesz coś zrobić sama w domu, użyj wyłącznie pilnika do stóp, lekko, na suchej skórze." },
        { h3: "Pomijanie kremu po zabiegu" },
        { p: "Po piłowaniu świeżo odsłonięta skóra jest cieńsza i szybko traci wilgoć. Bez kremu pięty w ciągu kilku dni są znów szorstkie. O utrzymaniu efektu decyduje krem od razu po zabiegu, a potem co wieczór." },
        { note: "Nie skub też ani nie odrywaj płatów suchej skóry. Zerwanie ich może zabrać ze sobą zdrową skórę i zostawić bolesne miejsce.", kind: "tip" },
      ],
    },
    {
      id: "kiedy-isc-do-specjalisty",
      title: "Kiedy iść do specjalisty",
      blocks: [
        { p: "Pedicure spa w salonie jest dla pięt suchych, szorstkich lub lekko popękanych na poza tym zdrowej skórze. Niektóre objawy oznaczają, że to już nie sprawa kosmetyczna:" },
        {
          ul: [
            "Pęknięcia głębokie albo bolące przy chodzeniu.",
            "Pęknięcia, które krwawią.",
            "Obrzęk lub zaczerwienienie wokół pęknięcia.",
          ],
        },
        { note: "Jeśli zauważysz którykolwiek z tych objawów, idź do specjalisty od pielęgnacji stóp, w Finlandii jalkahoitaja (regulowany zawód w ochronie zdrowia), albo do lekarza. Jeśli masz cukrzycę albo słabe krążenie w stopach, przed domową pielęgnacją stóp, w tym piłowaniem, zapytaj specjalistę.", kind: "warn", title: "Sprawa dla specjalisty" },
        { p: "Jeśli twoje pięty mają takie objawy, gdy przychodzisz na pedicure, doświadczona stylistka zaproponuje, żebyś najpierw zgłosiła się do specjalisty, a nie kontynuowała zabieg. To słuszna decyzja, bo salon kosmetyczny nie leczy schorzeń." },
      ],
    },
    {
      id: "rezerwacja-pedicure-spa",
      title: "Rezerwacja pedicure spa",
      blocks: [
        { p: "Moja Beauty oferuje 60-minutowy pedicure spa (Spa-jalkahoito) w salonach w Kamppi, Hakaniemi i Sörnäinen w Helsinkach. W VaraaAi możesz [zarezerwować wizytę w Moja Beauty](/b/moja-beauty): wybierasz usługę, wybierasz godzinę i gotowe. Żeby w chłodzie nie wysychały też dłonie i paznokcie, przeczytaj [zimową pielęgnację paznokci i rzęs](lesson:mi-mong-mua-dong)." },
      ],
    },
  ],
  howTo: {
    title: "Wieczorna pielęgnacja popękanych pięt w domu",
    id: "wieczorna-pielegnacja-popekanych-piet-w-domu",
    lead: "Pięć minut przed snem, każdego wieczoru.",
    supplies: ["Bogaty krem do stóp", "Para czystych bawełnianych skarpetek", "Ręcznik"],
    steps: [
      { name: "Osusz stopy", text: "Po prysznicu albo kąpieli stóp dokładnie je osusz, także między palcami." },
      { name: "Nałóż bogaty krem na pięty", text: "Użyj tyle bogatego kremu, żeby pokryć pięty, a zwłaszcza brzeg, od którego zwykle zaczynają się pęknięcia. Gęsty krem zostaje na skórze dłużej niż lekki balsam." },
      { name: "Wmasuj go", text: "Delikatnie masuj małymi kółkami wokół pięty i podeszwy przez około minutę. Nie trzeba szorować." },
      { name: "Bawełniane skarpetki na noc", text: "Załóż czyste bawełniane skarpetki i idź spać. Skarpetki sprawiają, że krem zostaje na skórze, a nie na pościeli, i utrzymują stopy w cieple przez całą noc.", image: { src: img("di-tat-cotton-qua-dem-sau-khi-thoa-kem"), alt: "Stopy w białych prążkowanych bawełnianych skarpetkach na kremowym dzianinowym kocu obok tubki kremu do stóp, w ciepłym świetle lampki nocnej" } },
    ],
    after: "pielegnacja-w-domu-i-w-salonie-kazda-robi-swoje",
  },
  faq: [
    {
      q: "Dlaczego pięty pękają zimą?",
      a: "Skóra pięt jest gruba i niesie twój ciężar. Zamknięte buty i suche, ogrzewane powietrze ją wysuszają, gruba warstwa robi się sztywna, a gdy pięta rozszerza się przy chodzeniu, sztywna skóra pęka na brzegu.",
    },
    {
      q: "Jak pielęgnować popękane pięty w domu?",
      a: "Co wieczór osusz stopy, nałóż na pięty bogaty krem, wmasuj go i na noc załóż bawełniane skarpetki. Robienie tego każdej nocy znaczy więcej niż drogi krem.",
    },
    {
      q: "Czy można golić pięty maszynką?",
      a: "Nie. Maszynką łatwo rozciąć skórę i pogłębić pęknięcia. W domu używaj wyłącznie pilnika do stóp, lekką ręką, a grubą, twardą skórę zostaw stylistce w salonie.",
    },
    {
      q: "Jak często robić pedicure spa przy suchych piętach?",
      a: "Regularnie, na przykład raz w miesiącu, a w międzyczasie pielęgnacja w domu co wieczór. Stylistka może zaproponować inny rytm w zależności od twoich pięt.",
    },
    {
      q: "Kiedy przy popękanych piętach iść do specjalisty?",
      a: "Gdy pęknięcia są głębokie, bolesne, krwawiące, opuchnięte lub zaczerwienione. Wtedy idź do specjalisty od pielęgnacji stóp (w Finlandii jalkahoitaja) albo do lekarza, zamiast umawiać pedicure.",
    },
    {
      q: "Mam cukrzycę. Jak dbać o pięty?",
      a: "Przed domową pielęgnacją stóp, w tym piłowaniem pięt, zapytaj specjalistę od pielęgnacji stóp albo lekarza i powiedz o tym salonowi przy rezerwacji pedicure.",
    },
  ],
  related: ["pedicure-mua-dong", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;
