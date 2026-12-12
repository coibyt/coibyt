import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/viet-danh-gia/${name}.webp`;
const shot = (name: string) => `/wiki/viet-danh-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "napisac-opinie-o-salonie",
  lesson: "viet-danh-gia",
  category: "booking",
  title: "Jak napisać opinię o salonie po zabiegu: ocena w gwiazdkach i kilka szczerych słów w VaraaAi",
  metaTitle: "Jak napisać opinię o salonie po wizycie | VaraaAi",
  metaDescription:
    "Jak napisać opinię o salonie w VaraaAi: otwórz ją z e-maila lub z „Moich rezerwacji”, daj od 1 do 5 gwiazdek, dopisz kilka zdań i wyślij. Co napisać.",
  keyword: "napisać opinię o salonie",
  keywords: [
    "opinia o salonie paznokci",
    "opinia o salonie fryzjerskim",
    "ocenić salon",
    "napisać opinię o spa",
    "opinia po zabiegu kosmetycznym",
    "czy opinie w VaraaAi są prawdziwe",
  ],
  excerpt: "Daj gwiazdki i kilka słów o wizycie z e-maila z zaproszeniem do opinii albo z „Moich rezerwacji”. Zajmuje to około pół minuty.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-lam-cho-khach-truoc-khi-khach-viet-danh-gia"),
    alt: "Stylistka rzęs w kremowym uniformie wykonuje przedłużanie rzęs klientce leżącej na leżance w eleganckim salonie z lampą pierścieniową",
  },
  takeaways: [
    "Są dwie drogi: przycisk „Zostaw opinię” w **e-mailu z zaproszeniem do opinii** albo przycisk „Zostaw opinię” przy twojej rezerwacji w „Moich rezerwacjach”.",
    "W polu „Jakość usługi” wybierz **od 1 do 5 gwiazdek**, napisz kilka zdań i naciśnij „Wyślij opinię”.",
    "Całość zajmuje około **pół minuty**.",
    "Opinię o salonie mogą wystawić tylko klienci, którzy **zarezerwowali** w nim wizytę.",
    "Twoja opinia pojawia się na stronie salonu, gdy salon ją przeczyta i opublikuje.",
  ],
  intro: [
    "Wiedza, jak napisać opinię o salonie krótko i z pożytkiem, to mała umiejętność, która pomaga obu stronom: salon dowiaduje się, co robi dobrze i co poprawić, a kolejni klienci mają więcej informacji przy wyborze. W VaraaAi zajmuje to około pół minuty po każdej wizycie.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Leave a review after your visit”. Dowiesz się, gdzie otworzyć okno opinii, jak ocenić i wysłać, co napisać i kiedy twoja opinia pojawi się na stronie salonu.",
  ],
  sections: [
    {
      id: "po-co-zostawiac-opinie-po-zabiegu-kosmetycznym",
      title: "Po co zostawiać opinię po zabiegu kosmetycznym",
      blocks: [
        { p: "Stylistki rzadko słyszą szczerą opinię. Zadowolona osoba zwykle dziękuje i wychodzi, a niezadowolona po cichu nie wraca. Kilka zdań w opinii to najprostszy sposób, żeby salon dowiedział się, co działa, a co trzeba poprawić." },
        { p: "Dla osoby szukającej salonu opinie to pierwsza rzecz, którą czyta. Wyniki wyszukiwania VaraaAi pokazują ocenę każdego salonu, a na stronie każdego salonu jest zakładka „Opinie”. To, co napiszesz dziś, pomoże komuś zdecydować w przyszłym tygodniu." },
        { note: "W VaraaAi opinię o salonie mogą napisać tylko klienci, którzy zarezerwowali w nim wizytę. Osoby, które nigdy nie rezerwowały, nie mogą. Dlatego opinie, które czytasz na stronie salonu, pochodzą od prawdziwych klientów.", kind: "info", title: "Kto może napisać opinię" },
      ],
    },
    {
      id: "co-napisac-w-opinii-o-salonie",
      title: "Co napisać w opinii o salonie",
      blocks: [
        { p: "W polu tekstowym wystarczy kilka zdań. W filmie z lekcji klientka pisze, że praca była piękna i staranna, obsługa miła i na pewno wróci. Taka krótka opinia wystarcza. Jeśli chcesz, żeby twoja bardziej pomogła innym czytelnikom, dodaj jeden lub dwa konkretne szczegóły." },
        {
          table: {
            head: ["Warto wspomnieć", "Dlaczego to pomaga"],
            rows: [
              ["Wykonana usługa", "Czytelnicy wiedzą, czy chodzi o hybrydę, przedłużanie rzęs czy strzyżenie"],
              ["Umiejętności i staranność", "To najbardziej interesuje nowych klientów i trudno to ocenić na podstawie zdjęć"],
              ["Podejście i porady", "Pokazuje, czy salon słucha i jasno tłumaczy"],
              ["Punktualność albo czekanie", "Pomaga zapracowanym osobom zaplanować dzień"],
              ["Wszystko, co ci się nie podobało, powiedziane konkretnie", "Salon wie dokładnie, co poprawić, a czytelnicy widzą rzetelną opinię"],
            ],
          },
        },
        { note: "Gwiazdki powinny pasować do słów. Pięć gwiazdek przy tekście pełnym skarg albo jedna gwiazdka bez wyjaśnienia sprawia, że opinii trudno zaufać. Oceń jakość usługi tak, jak naprawdę wypadła w twoim odczuciu, a potem kilkoma zdaniami wyjaśnij dlaczego.", kind: "tip", title: "Gwiazdki i słowa powinny się zgadzać" },
        { p: "Gdy coś poszło nie tak, nadal warto napisać, spokojnie i trzymając się faktów. W sprawach, które salon może szybko naprawić, na przykład gdy paznokieć za wcześnie odchodzi, możesz też najpierw [napisać do salonu](lesson:chat-voi-salon), żeby miał szansę to poprawić." },
      ],
    },
    {
      id: "po-wyslaniu-kiedy-opinia-pojawi-sie-na-stronie-salonu",
      title: "Po wysłaniu: kiedy opinia pojawi się na stronie salonu",
      blocks: [
        { img: { src: shot("thanks-for-your-review"), alt: "Okno z napisem Thanks for your review, pięcioma pomarańczowymi gwiazdkami i czarnym przyciskiem OK, widoczne nad listą My bookings (widok angielski)", caption: "„Dziękujemy za opinię!” potwierdza, że opinia została wysłana (widok angielski: „Thanks for your review!”)." } },
        { p: "Opinia nie pojawia się na żywo w chwili naciśnięcia wyślij. Salon najpierw ją czyta, a potem publikuje na swojej stronie. Po opublikowaniu ocena i liczba opinii są tuż pod nazwą salonu, gdzie widzi je każdy odwiedzający stronę." },
        { img: { src: shot("rating-shown-on-salon-page"), alt: "Strona Lumi Beauty Paris w VaraaAi z oceną 5.0 i liczbą opinii zaznaczonymi na złoto tuż pod nazwą salonu", caption: "Ocena pojawia się tuż pod nazwą salonu." } },
        { p: "Jeśli twojej opinii nie widać jeszcze na stronie, nadal czeka, aż salon ją przeczyta i opublikuje. Nie trzeba wysyłać jej ponownie." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-pisaniu-opinii",
      title: "Typowe sytuacje przy pisaniu opinii",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Nie przyszedł e-mail z zaproszeniem", "Nie trzeba na niego czekać. Zaloguj się, otwórz „Moje rezerwacje”, znajdź rezerwację i naciśnij „Zostaw opinię”"],
              ["Chcesz ocenić salon, w którym nigdy nie rezerwowano przez VaraaAi", "To niemożliwe. Opinię o salonie mogą wystawić tylko klienci, którzy w nim zarezerwowali"],
              ["Nie wiesz, co napisać", "Najpierw daj gwiazdki, a potem napisz dwa zdania: jaką usługę wykonano i co najbardziej zapamiętujesz z wizyty"],
              ["Opinia została wysłana, ale nie ma jej na stronie salonu", "Opinie pojawiają się, gdy salon je przeczyta i opublikuje"],
            ],
          },
        },
      ],
    },
    {
      id: "korzystanie-z-cudzych-opinii-przy-wyborze-salonu",
      title: "Korzystanie z cudzych opinii przy wyborze salonu",
      blocks: [
        { p: "Z cudzych opinii też korzystasz. Gdy [szukasz salonu](/search), spójrz na ocenę w wynikach, a potem otwórz stronę salonu i przeczytaj jego „Opinie”, zanim [zarezerwujesz wizytę w salonie online](lesson:dat-lich-online). Salon z kilkoma konkretnymi komentarzami o dokładnie tej usłudze, której szukasz, to lepszy znak niż sama ocena." },
        { p: "Po wizycie wszystko wraca do [Moich rezerwacji](lesson:lich-hen-cua-toi): widzisz tam swoje minione rezerwacje i od razu naciskasz „Zostaw opinię”." },
        { note: "Salony czytają opinie, publikują je na swojej stronie i odpowiadają klientom w panelu. Zobacz lekcję [Opinie i Google](lesson:danh-gia-google).", kind: "info", title: "Prowadzisz salon?" },
      ],
    },
  ],
  howTo: {
    title: "Jak napisać opinię o salonie w VaraaAi",
    id: "jak-napisac-opinie-o-salonie-w-varaaai",
    after: "po-co-zostawiac-opinie-po-zabiegu-kosmetycznym",
    lead: "Pięć krótkich kroków, które zrobisz na telefonie zaraz po wyjściu z salonu.",
    steps: [
      {
        name: "Otwórz rezerwację z e-maila lub z „Moich rezerwacji”",
        text: "Po każdej wizycie VaraaAi wysyła ci e-mail z zaproszeniem do opinii; naciśnij przycisk w tej wiadomości. Możesz też samodzielnie zalogować się, stuknąć swoje imię u góry i wybrać „Moje rezerwacje”.",
        image: { src: shot("open-my-bookings"), alt: "Strona My bookings na tablecie z nagłówkiem My bookings zaznaczonym na złoto i kartami rezerwacji poniżej (widok angielski)" },
      },
      {
        name: "Naciśnij „Zostaw opinię” przy rezerwacji",
        text: "Znajdź rezerwację wizyty, którą chcesz ocenić, i naciśnij jej przycisk „Zostaw opinię”. Otworzy się małe okno „Oceń swoje doświadczenie”.",
        image: { src: shot("press-leave-a-review-on-booking"), alt: "Karta rezerwacji masażu relaksacyjnego w My bookings z przyciskiem Leave a review zaznaczonym na złoto (widok angielski)" },
      },
      {
        name: "Wybierz gwiazdki w polu „Jakość usługi”",
        text: "W wierszu „Jakość usługi” stuknij gwiazdkę odpowiadającą twojej ocenie, od 1 do 5.",
        image: { src: shot("choose-stars-service-quality"), alt: "Okno Rate your experience z rzędem pięciu gwiazdek pod Service quality zaznaczonym na złoto (widok angielski)" },
      },
      {
        name: "Napisz kilka zdań",
        text: "Stuknij pole „Podziel się swoją opinią...” pod gwiazdkami i napisz kilka zdań o wizycie: co wykonano oraz co ci się spodobało lub nie. Nie musi być długo; wystarczy konkretnie.",
        image: { src: shot("write-share-your-experience"), alt: "Okno opinii w VaraaAi z polem tekstowym zaznaczonym na złoto, w którym są dwa zdania chwalące staranną pracę i miłą obsługę" },
      },
      {
        name: "Naciśnij „Wyślij opinię” i sprawdź podziękowanie",
        text: "Przeczytaj jeszcze raz gwiazdki i tekst, a potem naciśnij „Wyślij opinię” na dole okna. Ekran pokazuje „Dziękujemy za opinię!” z twoimi gwiazdkami; naciśnij „OK”, żeby je zamknąć. Salon przeczyta wtedy twoją opinię i opublikuje ją na swojej stronie.",
        image: { src: shot("press-submit-review"), alt: "Okno opinii z pięcioma gwiazdkami i wypełnionym komentarzem oraz czarnym przyciskiem Submit review zaznaczonym na złoto (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Kto może wystawić opinię o salonie w VaraaAi?",
      a: "Tylko klienci, którzy zarezerwowali w tym salonie wizytę. Osoby, które nigdy nie rezerwowały, nie mogą napisać opinii, dlatego opinie w VaraaAi pochodzą od prawdziwych klientów.",
    },
    {
      q: "Gdzie napisać opinię o salonie?",
      a: "Są dwie drogi. Naciśnij przycisk w e-mailu z zaproszeniem do opinii, który VaraaAi wysyła po wizycie, albo otwórz „Moje rezerwacje”, znajdź rezerwację i naciśnij „Zostaw opinię”.",
    },
    {
      q: "Ile trwa napisanie opinii?",
      a: "Około pół minuty. Wybierasz od 1 do 5 gwiazdek w polu „Jakość usługi”, piszesz kilka zdań i naciskasz „Wyślij opinię”.",
    },
    {
      q: "Czy moja opinia pojawia się na stronie salonu od razu?",
      a: "Nie od razu. Salon najpierw czyta opinię, a potem publikuje ją na swojej stronie. Po opublikowaniu ocena i liczba opinii pojawiają się pod nazwą salonu.",
    },
    {
      q: "Co zrobić, gdy nie przyszedł e-mail z zaproszeniem do opinii?",
      a: "Możesz zostawić opinię i bez niego. Zaloguj się, stuknij swoje imię u góry, otwórz „Moje rezerwacje”, znajdź rezerwację i naciśnij „Zostaw opinię”.",
    },
    {
      q: "Czy mogę ufać opiniom w VaraaAi?",
      a: "Każda opinia jest powiązana z klientem, który zarezerwował wizytę w salonie, bo osoby, które nigdy nie rezerwowały, nie mogą jej napisać. To różnica w porównaniu ze stronami, na których komentarz może zostawić każdy.",
    },
  ],
  related: ["lich-hen-cua-toi", "chat-voi-salon", "dat-lich-online", "the-thanh-vien"],
};

export default article;
