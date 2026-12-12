import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/den-uv-da-tay/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "czy-lampy-led-do-paznokci-emituja-uv",
  lesson: "den-uv-da-tay",
  category: "tips",
  title: "Czy lampy LED do paznokci emitują UV? Lampy do hybryd a twoje dłonie: cztery twierdzenia, prawda czy fałsz",
  metaTitle: "Czy lampy LED do paznokci emitują UV? Lampy i dłonie",
  metaDescription:
    "Lampy LED do paznokci też emitują UVA. Jak długo utwardzać hybrydę, jak kremem z szerokim filtrem lub rękawiczkami bez palców osłonić dłonie i jak dbać o skórę.",
  keyword: "czy lampy LED do paznokci emitują UV",
  keywords: ["lampa do hybryd UV", "krem z filtrem przed manicure hybrydowym", "rękawiczki bez palców z filtrem UV do hybrydy", "jak długo utwardzać hybrydę", "czy dłuższe utwardzanie sprawia, że hybryda dłużej się trzyma", "suche dłonie po manicure hybrydowym"],
  excerpt: "Cztery twierdzenia o lampach do hybryd i dłoniach: czy lampy LED mają UV, czy krem z filtrem nie ma sensu, czy dłuższe utwardzanie pomaga i czy nawilżanie ma znaczenie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("hai-ban-tay-son-gel-do-trong-den-led"),
    alt: "Dwie dłonie z różowoczerwoną hybrydą spoczywają w świecącej białej lampie LED do hybryd na stole do manicure",
  },
  takeaways: [
    "Lampy LED do paznokci **nadal emitują UVA**; po prostu utwardzają szybciej niż starsze lampy UV.",
    "Jeśli chcesz osłonić dłonie, łatwym sposobem jest **krem z szerokim filtrem** na wierzchu dłoni albo **rękawiczki bez palców**.",
    "Wystarczy utwardzać **przez czas podany przez producenta hybrydy**; dodatkowy czas nie sprawia, że hybryda dłużej się trzyma.",
    "Krem do rąk i oliwka do skórek codziennie utrzymują skórę miększą, gdy często robisz paznokcie.",
    "Jeśli zauważysz na skórze nietypową zmianę, zapytaj **dermatologa**. Stylistki paznokci nie diagnozują skóry.",
  ],
  intro: [
    "Czy lampy LED do paznokci emitują UV? To jedno z najczęstszych pytań osób, które regularnie robią hybrydę, a zwykle po nim padają jeszcze dwa: czy krem z filtrem ma sens i czy dodatkowy czas w lampie sprawi, że hybryda dłużej się utrzyma? Krąży mnóstwo półprawd, więc w tym artykule omawiamy twierdzenia po kolei: prawda czy fałsz.",
    "Ten artykuł powstał na podstawie lekcji „Lampy do hybryd i twoje dłonie: prawda czy fałsz?” z kursu „Moja Beauty: wybór stylu, bezpieczeństwo oraz pielęgnacja dłoni i stóp” w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. To nie jest porada medyczna; w sprawach dotyczących twojej skóry właściwą osobą do zapytania jest dermatolog.",
  ],
  sections: [
    {
      id: "twierdzenie-1-lampy-led-do-hybryd-nie-maja-swiatla-uv-falsz",
      title: "Twierdzenie 1: „Lampy LED do hybryd nie mają światła UV”: fałsz",
      blocks: [
        { p: "Wiele osób zakłada, że LED oznacza brak UV. LED opisuje tylko źródło światła. Lampy LED do paznokci nadal emitują UVA, bo właśnie takiego światła hybryda potrzebuje do utwardzenia. Różnica polega na tym, że lampa LED skupia światło na długościach fal, na które reaguje hybryda, więc każda warstwa utwardza się szybciej." },
        { img: { src: img("den-led-ho-gel-phat-anh-sang-tim-xanh"), alt: "Dłoń z bladoróżową hybrydą spoczywa w białej lampie LED, która świeci fioletowoniebiesko, na czystym stole do manicure", caption: "Światło wewnątrz lampy LED do paznokci zawiera UVA." } },
        {
          table: {
            head: ["", "Lampa LED", "Starsza lampa UV"],
            rows: [
              ["Emituje UVA", "Tak", "Tak"],
              ["Typowy czas utwardzania", "Około 30–60 sekund na warstwę", "Około 2 minut na warstwę"],
              ["Współpracuje z", "Hybrydami przeznaczonymi do lamp LED", "Hybrydami przeznaczonymi do lamp UV"],
            ],
          },
        },
        { note: "Czasy w tabeli to tylko przybliżona wskazówka. Właściwy czas to ten, który producent hybrydy podaje dla swojego typu lampy.", kind: "info" },
      ],
    },
    {
      id: "twierdzenie-2-krem-z-filtrem-na-dlonie-przed-manicure-nie-ma",
      title: "Twierdzenie 2: „Krem z filtrem na dłonie przed manicure nie ma sensu”: fałsz",
      blocks: [
        { p: "Jeśli chcesz osłonić skórę dłoni, gdy są w lampie, masz dwie proste opcje. Obie działają." },
        { img: { src: img("thoa-kem-chong-nang-len-mu-ban-tay"), alt: "Jedna dłoń rozsmarowuje biały krem z filtrem po wierzchu drugiej dłoni, na stole leży biała tubka kremu", caption: "Krem z szerokim filtrem na wierzchu dłoni i palcach." } },
        {
          ul: [
            "**Krem z szerokim filtrem:** oznaczony jako chroniący zarówno przed UVA, jak i UVB. Nałóż go na wierzch dłoni i palce przed przyjściem, żeby zdążył się wchłonąć.",
            "**Rękawiczki bez palców:** rękawiczki blokujące UV, które odsłaniają tylko paznokcie. Jeśli masz parę, zabierz ją; stylistka pracuje tak jak zwykle.",
          ],
        },
        { note: "Krem na płytce paznokcia przeszkadza hybrydzie w dobrym związaniu. To nie problem, bo stylistka oczyszcza paznokcie podczas przygotowania, ale postaraj się nie nakładać grubej warstwy na same paznokcie.", kind: "tip", title: "Trzymaj krem z dala od paznokci" },
      ],
    },
    {
      id: "twierdzenie-3-im-dluzej-utwardzasz-tym-dluzej-trzyma-sie-hyb",
      title: "Twierdzenie 3: „Im dłużej utwardzasz, tym dłużej trzyma się hybryda”: fałsz",
      blocks: [
        { p: "Hybryda utwardza się, gdy dostanie wystarczająco dużo światła przez czas, który producent przebadał. Utwardzanie przez ten czas wystarcza. Trzymanie dłoni w lampie dłużej nie sprawia, że hybryda lepiej się wiąże ani dłużej błyszczy." },
        { img: { src: img("bam-nut-hen-gio-tren-den-ho-gel"), alt: "Palec naciska przycisk timera na białej lampie do hybryd, a obok czeka druga dłoń z nude hybrydą", caption: "Czas utwardzania zależy od instrukcji producenta hybrydy." } },
        { p: "O trwałości hybrydy decyduje coś innego: staranne przygotowanie, cienkie warstwy i zabezpieczony wolny brzeg. [Warstwy manicure hybrydowego](lesson:giai-phau-mong-gel) omawiają każdy krok." },
        { p: "Prawdziwym problemem jest niedoutwardzenie: hybryda, która nie stwardniała do końca, łatwo odchodzi, a nieutwardzona hybryda na skórze może powodować podrażnienie. Objawy i profilaktykę opisuje artykuł [alergia na hybrydę](lesson:di-ung-hoa-chat)." },
        { note: "Niektóre hybrydy wydzielają ciepło podczas twardnienia, więc przez kilka sekund możesz poczuć pieczenie. Powiedz o tym stylistce: może pozwolić ci na chwilę wyjąć dłoń, a potem dokończyć utwardzanie albo użyć trybu stopniowego startu, jeśli lampa go ma.", kind: "tip", title: "Gdy czujesz ciepło w lampie" },
      ],
    },
    {
      id: "twierdzenie-4-nawilzanie-dloni-i-skorek-sprawia-ze-skora-jes",
      title: "Twierdzenie 4: „Nawilżanie dłoni i skórek sprawia, że skóra jest mniej sucha”: prawda",
      blocks: [
        { p: "Regularny manicure oznacza częste mycie rąk, chusteczki z alkoholem i, za każdym razem gdy hybryda jest zdejmowana, aceton. Skóra wokół paznokci wysycha, a zadziory pojawiają się łatwiej. Krem do rąk i oliwka do skórek codziennie utrzymują skórę miększą." },
        { img: { src: img("xoa-dau-duong-vien-mong-va-kem-tay"), alt: "Dwie dłonie z błyszczącą nude hybrydą wmasowują olejek w palce, obok brązowa szklana butelka z zakraplaczem na lnianej ściereczce", caption: "Oliwka do skórek i krem do rąk codziennie." } },
        {
          ul: [
            "Nałóż kroplę oliwki do skórek na skórę wokół każdego paznokcia i wmasuj, najlepiej wieczorem.",
            "Używaj kremu do rąk po umyciu rąk, zwłaszcza zimą, gdy powietrze jest suche.",
            "Do zmywania naczyń i sprzątania zakładaj rękawiczki.",
          ],
        },
        { p: "Fińskie zimy wysuszają dłonie szybciej. [Pielęgnacja paznokci i rzęs zimą](lesson:mi-mong-mua-dong) podpowiada jeszcze kilka drobnych nawyków." },
      ],
    },
    {
      id: "kiedy-zapytac-dermatologa",
      title: "Kiedy zapytać dermatologa",
      blocks: [
        { p: "Stylistka paznokci widzi twoje dłonie na każdej wizycie, ale nie jest lekarzem i nie może diagnozować skóry. Jeśli zauważysz na dłoniach nietypową plamkę, zmianę, która zmienia kolor lub kształt, albo cokolwiek innego, co cię niepokoi, zapytaj dermatologa." },
        { note: "Jeśli skóra dłoni jest uszkodzona, objęta stanem zapalnym lub leczona, powiedz o tym stylistce przed wizytą. Czasem lepiej poczekać, aż skóra się zagoi.", kind: "warn", title: "Skóra, która potrzebuje przerwy" },
        { p: "Poza tym manicure hybrydowy może być spokojny: wybierz kolor i kształt, a jeśli chcesz, zabierz krem z filtrem lub rękawiczki bez palców. Możesz [zarezerwować wizytę w Moja Beauty](/b/moja-beauty) w VaraaAi i zapytać stylistkę o czas utwardzania hybrydy, której używa salon." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy lampy LED do paznokci emitują UV?",
      a: "Tak. Lampy LED do paznokci nadal emitują UVA, bo hybryda potrzebuje tego światła do utwardzenia. Po prostu utwardzają szybciej niż starsze lampy UV.",
    },
    {
      q: "Czy przed manicure hybrydowym warto nałożyć krem z filtrem?",
      a: "Jeśli chcesz osłonić dłonie, łatwym sposobem jest krem z szerokim filtrem na wierzchu dłoni i palcach. Unikaj grubej warstwy na paznokciach; stylistka oczyszcza je przed nałożeniem hybrydy.",
    },
    {
      q: "Czym są rękawiczki bez palców do hybrydy?",
      a: "To rękawiczki blokujące UV, które zakrywają wierzch dłoni i palce, a paznokcie zostawiają odsłonięte. Możesz przynieść własną parę do salonu, a stylistka nakłada i utwardza hybrydę jak zwykle.",
    },
    {
      q: "Jak długo utwardzać hybrydę?",
      a: "Przez czas podany przez producenta hybrydy dla danego typu lampy, w lampie LED często około 30–60 sekund na warstwę. Dodatkowy czas nie sprawia, że hybryda dłużej się trzyma, a niedoutwardzenie powoduje, że odchodzi.",
    },
    {
      q: "Czy lampy do hybryd są szkodliwe dla skóry?",
      a: "Lampy do hybryd, także LED, emitują UVA. Jeśli chcesz osłonić dłonie, łatwymi sposobami są krem z szerokim filtrem albo rękawiczki bez palców. W sprawach dotyczących twojej skóry albo gdy zauważysz nietypową zmianę, zapytaj dermatologa.",
    },
    {
      q: "Moje dłonie wysychają od regularnego manicure hybrydowego. Co pomaga?",
      a: "Używaj kremu do rąk po umyciu rąk i oliwki do skórek codziennie. Pomaga też noszenie rękawiczek do zmywania naczyń i sprzątania.",
    },
  ],
  related: ["giai-phau-mong-gel", "son-gel", "di-ung-hoa-chat", "mi-mong-mua-dong", "mong-co-can-tho"],
};

export default article;
