import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giu-nep-brow-lamination/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "pielegnacja-po-laminacji-brwi",
  lesson: "giu-nep-brow-lamination",
  category: "tips",
  title: "Pielęgnacja po laminacji brwi: 5 kroków, żeby brwi trzymały kształt przez 6 tygodni",
  metaTitle: "Pielęgnacja po laminacji brwi: kształt na 6 tygodni",
  metaDescription:
    "Pielęgnacja po laminacji brwi: suche brwi przez 24 godziny, szczotkowanie rano, odżywianie wieczorem, a przez tydzień bez sauny, basenu, peelingów i retinolu.",
  keyword: "pielęgnacja po laminacji brwi",
  keywords: [
    "czy można myć twarz po laminacji brwi",
    "co ile można robić laminację brwi",
    "jak utrzymać laminację brwi",
    "olejek do brwi po laminacji",
    "sauna po laminacji brwi",
    "laminacja brwi opadła",
  ],
  excerpt: "To, jak długo zalaminowane brwi trzymają kształt, zależy w dużej mierze od pierwszych 24 godzin i pierwszego tygodnia. Pięć rzeczy do zapamiętania, od ochrony przed wodą po szczotkowanie i odżywianie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-thu-gian-mat-nham-long-may-gon"),
    alt: "Klientka w białej opasce odpoczywa w fotelu zabiegowym z zamkniętymi oczami i uporządkowanymi brwiami, za nią okno z łukiem i storczyki",
  },
  takeaways: [
    "**Trzymaj brwi całkowicie suche przez pierwsze 24 godziny**: bez mycia, bez potu i bez makijażu brwi.",
    "**Co rano** wyszczotkuj włoski ku górze czystą szczoteczką do brwi. To zajmuje kilka sekund.",
    "**Co wieczór** nałóż odrobinę olejku lub serum do brwi, bo preparat do laminacji wysusza włoski.",
    "**W pierwszym tygodniu** unikaj sauny, basenu, peelingów i kremów z retinolem w okolicy brwi.",
    "**Powtórz po 6–8 tygodniach**, nie wcześniej, żeby włoski brwi mogły odpocząć.",
  ],
  intro: [
    "Pielęgnacja po laminacji brwi decyduje o tym, czy brwi utrzymają kształt przez pełne sześć tygodni, czy opadną po kilku dniach. Gdy wychodzisz z salonu, włoski są już uformowane i utrwalone, ale w pierwszych godzinach kształt dopiero się ustala. Woda, pot i kilka pozornie niewinnych nawyków pielęgnacyjnych mogą sprawić, że brwi opadną wcześniej albo włoski będą suche i puszące się.",
    "Ten artykuł powstał na podstawie lekcji „Jak utrzymać laminację brwi w dobrym stanie przez 6 tygodni” z kursu Moja Beauty w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Dostajesz krótką listę do wykonania: co robić w pierwszych 24 godzinach, co robić co rano i co wieczór, czego unikać w pierwszym tygodniu i kiedy umówić się ponownie.",
  ],
  sections: [
    {
      id: "dlaczego-laminacja-brwi-wymaga-pielegnacji",
      title: "Dlaczego laminacja brwi wymaga pielęgnacji",
      blocks: [
        { p: "Laminacja brwi zmienia kształt włosków, a potem układa je w uporządkowanym kierunku. Tak jak przy liftingu rzęs, pierwszy preparat zmiękcza wewnętrzną strukturę włoska, żeby przyjął nowy kształt, a drugi ten kształt utrwala. Te dwa fakty tłumaczą prawie wszystkie poniższe rady." },
        {
          ul: [
            "**Kształt potrzebuje czasu, żeby się utrwalić.** W ciągu pierwszych 24 godzin zbyt wczesne zamoczenie brwi łatwo sprawia, że kształt opada.",
            "**Preparat wysusza włoski brwi.** Suche włoski wyglądają na puszące się i matowe, więc trzeba je codziennie odżywiać.",
          ],
        },
        { p: "Jeśli jeszcze nie miałaś(-eś) zabiegu i wybierasz między laminacją, farbowaniem brwi a makijażem permanentnym, przeczytaj najpierw [czym jest laminacja brwi](lesson:brow-lami-tint-phun)." },
      ],
    },
    {
      id: "czego-unikac-w-pierwszym-tygodniu",
      title: "Czego unikać w pierwszym tygodniu",
      blocks: [
        {
          table: {
            head: ["Unikaj", "Przez jaki czas", "Dlaczego"],
            rows: [
              ["Mycia lub moczenia brwi", "Pierwsze 24 godziny", "Kształt się ustala i opada, jeśli brwi zamoczą się za wcześnie"],
              ["Silnego pocenia się", "Pierwsze 24 godziny", "Wilgoć sprawia, że kształt opada"],
              ["Makijażu brwi", "Pierwsze 24 godziny", "Nie dotykaj i nie pocieraj włosków"],
              ["Sauny, basenu", "Pierwszy tydzień", "Ciepło i woda osłabiają kształt"],
              ["Peelingów, kremu z retinolem na brwiach", "Pierwszy tydzień", "Skóra miała właśnie kontakt z preparatem"],
            ],
          },
        },
        { img: { src: img("khach-hoi-ve-kem-retinol-dang-dung"), alt: "Klientka w szlafroku siedząca na łóżku w spa pokazuje kosmetyczce tubkę kremu, w pokoju z białymi storczykami", caption: "Używasz kremu z retinolem lub produktu złuszczającego? Przez pierwszy tydzień nie nakładaj go w okolicy brwi." } },
        { note: "Intensywne treningi, sauna albo basen: jeśli masz je już w planach, umów laminację tak, żeby pierwsze 24 godziny były wolne, a w pierwszym tygodniu nie było sauny ani basenu.", kind: "tip", title: "Zaplanuj rezerwację" },
      ],
    },
    {
      id: "laminacja-brwi-opadla-albo-brwi-sa-suche-co-robic",
      title: "Laminacja brwi opadła albo brwi są suche: co robić",
      blocks: [
        { p: "Jeśli brwi zamoczyły się pierwszego dnia, kształt może nie być tak równy jak przy wyjściu z salonu. Nie spiesz się z kolejnym zabiegiem. Dalej szczotkuj włoski co rano i odżywiaj je co wieczór, a jeśli kształt się nie trzyma, zapytaj stylistkę brwi." },
        { p: "Nie powtarzaj laminacji wcześniej niż po sześciu do ośmiu tygodni. Preparat już wysuszył włoski, a drugi zabieg zbyt szybko może sprawić, że będą suche, kruche i się łamały, a wtedy pozostaje tylko czekać, aż odrosną nowe." },
        { note: "Jeśli okolica brwi pozostaje po zabiegu zaczerwieniona, swędząca, opuchnięta lub piecze, powiedz o tym w salonie i skonsultuj się z lekarzem. Nie nakładaj na tę skórę dodatkowych nieznanych produktów. Zobacz też [alergia na hybrydę, klej do rzęs i farbę do włosów](lesson:di-ung-hoa-chat).", kind: "warn", title: "Jeśli skóra reaguje" },
        { img: { src: img("chuyen-vien-dan-do-khach-sau-lieu-trinh"), alt: "Kosmetyczka w kremowej bluzce z podkładką do pisania uśmiecha się, doradzając klientce w opasce i szlafroku, która siedzi w fotelu, jak pielęgnować się po zabiegu", caption: "Wysłuchaj uważnie zaleceń pielęgnacyjnych, zanim wyjdziesz, zwłaszcza jakiego olejku używać." } },
      ],
    },
    {
      id: "co-ile-mozna-robic-laminacje-brwi",
      title: "Co ile można robić laminację brwi?",
      blocks: [
        { p: "Kształt zwykle utrzymuje się około sześciu do ośmiu tygodni. Potem odrastają nowe włoski, które nie były laminowane, a brwi stopniowo wracają do dawnego wyglądu. To moment na powtórzenie, a nie wcześniej, żeby włoski brwi miały czas odpocząć między dwoma zabiegami z użyciem preparatu." },
        { img: { src: img("ghi-ngay-lam-de-hen-lan-sau"), alt: "Kosmetyczka siedzi przy marmurowym stole obok okna z łukiem i pisze notatki na tablecie, a za nią leżanka zabiegowa i buteleczki olejków eterycznych", caption: "Zapisanie daty zabiegu pomaga tobie i salonowi wiedzieć, kiedy czas na kolejny." } },
        { p: "Najłatwiej umówić następną wizytę od razu po tej. W VaraaAi twoje rezerwacje znajdziesz w zakładce [moje wizyty](lesson:lich-hen-cua-toi), gdzie możesz je sprawdzić lub zmienić, gdy zajdzie potrzeba." },
      ],
    },
    {
      id: "chcesz-wyprobowac-laminacje-brwi",
      title: "Chcesz wypróbować laminację brwi?",
      blocks: [
        { p: "Możesz [napisać do salonu](lesson:chat-voi-salon) i zapytać, czy laminacja pasuje do twoich brwi, a potem [umówić się online](lesson:dat-lich-online): wybierasz usługę, wybierasz termin i gotowe. Ta lekcja pochodzi z Moja Beauty w Helsinkach, gdzie możesz się umówić przez [stronę rezerwacji Moja Beauty](/b/moja-beauty). Zimne powietrze wysusza też rzęsy i brwi, a artykuł [jak zimą chronić rzęsy i paznokcie przed wysychaniem](lesson:mi-mong-mua-dong) podpowiada kilka dodatkowych nawyków." },
      ],
    },
  ],
  howTo: {
    title: "Pielęgnacja po laminacji brwi krok po kroku",
    id: "pielegnacja-po-laminacji-brwi-krok-po-kroku",
    after: "dlaczego-laminacja-brwi-wymaga-pielegnacji",
    lead: "Pięć rzeczy w kolejności, od wyjścia z salonu do następnej wizyty.",
    steps: [
      {
        name: "Trzymaj brwi suche przez pierwsze 24 godziny",
        text: "Nie myj brwi, nie pozwól, żeby spływał na nie pot, i nie maluj ich. W tym czasie kształt się ustala, a zbyt wczesne zamoczenie sprawia, że opada. Przy myciu twarzy omijaj brwi i delikatnie osusz skórę wokół nich.",
      },
      {
        name: "Co rano wyszczotkuj włoski ku górze",
        text: "Czystą szczoteczką do brwi zaczesz włoski ku górze w kierunku, który ustawiła stylistka. W kilka sekund brwi są uporządkowane, bez żelu i kredki. Szczotkuj lekko i nie ciągnij, bo włoski zmienią kierunek.",
        image: { src: img("chai-soi-len-theo-mot-nep-sau-khi-uon"), alt: "Stylistka w czarnych rękawiczkach metalowym narzędziem unosi każdą rzęsę na silikonową podkładkę, a nad nią widać pełne, uporządkowane brwi klientki" },
      },
      {
        name: "Co wieczór odżywiaj brwi",
        text: "Nałóż odrobinę olejku lub serum do brwi. Preparat do laminacji wysusza włoski, a regularne odżywianie pomaga im znów stać się miękkimi i błyszczącymi. Wystarczy niewielka ilość, a nadmiar zetrzyj, żeby nie spłynął do oczu.",
      },
      {
        name: "W pierwszym tygodniu unikaj gorąca i mocnych produktów",
        text: "W pierwszym tygodniu bez sauny, basenu, peelingów i kremu z retinolem w okolicy brwi. Ciepło, woda i te produkty mogą osłabić kształt albo podrażnić skórę wokół brwi.",
      },
      {
        name: "Powtórz po 6–8 tygodniach",
        text: "Następny zabieg umów za sześć do ośmiu tygodni, gdy odrosną nowe włoski. Nie rób go wcześniej, żeby włoski mogły odpocząć między dwiema laminacjami.",
      },
    ],
  },
  faq: [
    {
      q: "Czy po laminacji brwi można myć twarz?",
      a: "Przez pierwsze 24 godziny okolica brwi musi być zupełnie sucha: bez mycia brwi, bez potu i bez makijażu brwi. Resztę twarzy możesz oczyścić, ale trzymaj wodę z dala od brwi, bo zbyt wczesne zamoczenie sprawia, że kształt opada.",
    },
    {
      q: "Jak długo trzyma laminacja brwi?",
      a: "Kształt zwykle utrzymuje się około sześciu do ośmiu tygodni. Suche brwi przez pierwsze 24 godziny, szczotkowanie co rano i odżywianie co wieczór pomagają im dobrze wyglądać przez cały ten czas.",
    },
    {
      q: "Co ile można robić laminację brwi?",
      a: "Co sześć do ośmiu tygodni. Nie rób jej wcześniej, żeby włoski brwi mogły odpocząć, bo preparat je wysusza, a zbyt szybkie powtórzenie może zostawić je suche i kruche.",
    },
    {
      q: "Czy po laminacji brwi można iść do sauny?",
      a: "W pierwszym tygodniu po zabiegu unikaj sauny i basenu. Ciepło i woda mogą osłabić kształt, zanim zdąży się utrwalić.",
    },
    {
      q: "Co nakładać na brwi po laminacji?",
      a: "Co wieczór nałóż odrobinę olejku lub serum do brwi. Preparat do laminacji wysusza włoski, a regularne odżywianie utrzymuje je miękkie i błyszczące. Zapytaj stylistkę, który produkt pasuje do twoich brwi.",
    },
    {
      q: "Czy po laminacji brwi można używać retinolu?",
      a: "W pierwszym tygodniu nie nakładaj kremów z retinolem ani peelingów w okolicy brwi. Na resztę twarzy możesz stosować swoją zwykłą pielęgnację, ale te produkty trzymaj z dala od brwi.",
    },
  ],
  related: ["brow-lami-tint-phun", "mi-mong-mua-dong", "cham-soc-sau-lam-mi", "lash-lift-hieu-dung"],
};

export default article;
