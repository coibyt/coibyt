import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lich-hen/${name}.webp`;
const shot = (name: string) => `/wiki/lich-hen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "terminarz-do-salonu-kosmetycznego",
  lesson: "lich-hen",
  category: "salon",
  title: "Terminarz do salonu kosmetycznego: wizyty według stylistki, rezerwacje telefoniczne i przekładanie terminów",
  metaTitle: "Terminarz do salonu kosmetycznego: wizyty, telefon, zmiany",
  metaDescription:
    "Jak używać strony „Rezerwacje” VaraaAi w salonie: kolumna na stylistkę, widok dnia, tygodnia i miesiąca, rezerwacje telefoniczne i przekładanie wizyt.",
  keyword: "terminarz do salonu kosmetycznego",
  keywords: [
    "program do rezerwacji wizyt online",
    "terminarz online dla salonu paznokci",
    "dodać rezerwację dla klienta, który zadzwonił",
    "kalendarz wizyt według pracownika",
    "przełożyć wizytę klienta",
    "jak oznaczyć nieobecność klienta",
    "terminarz salonu na telefonie",
  ],
  excerpt: "Jedna kolumna na pracownika, jeden blok na rezerwację. Przytrzymaj puste miejsce, żeby dodać rezerwację, stuknij rezerwację, żeby zmienić jej status, i przeciągnij ją, żeby przenieść.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("salon-toc-co-dien-tho-dang-lam-toc-cho-khach"),
    alt: "W klasycznym salonie ze złoconymi lustrami i żyrandolem stylistka czesze blondynkę siedzącą w fioletowym aksamitnym fotelu",
  },
  takeaways: [
    "Strona **„Rezerwacje”** daje każdej osobie z personelu kolumnę, a każdej rezerwacji blok, więc jedno spojrzenie pokazuje cały dzień.",
    "Blok z **ikoną globu** został zarezerwowany online przez klienta. Pozostałe dodał salon.",
    "Żeby dodać rezerwację dla klienta, który zadzwonił lub wszedł z ulicy, **przytrzymaj puste miejsce przez około sekundę**, o właściwej godzinie i w kolumnie właściwej osoby.",
    "Stuknij rezerwację, żeby zmienić jej status: „Pay at the counter”, „Complete”, „No-show” lub „Cancel”.",
    "Przenieś rezerwację, **przeciągając jej blok** na nową godzinę. System prosi o potwierdzenie, zanim ją przeniesie.",
  ],
  intro: [
    "Terminarz do salonu kosmetycznego jest coś wart tylko wtedy, gdy w chwili telefonu od razu odpowiada na trzy pytania: kto dziś kogo obsługuje, które terminy są wolne i gdzie wpisać dzwoniącego. Papierowy kalendarz radzi sobie z tym przy jednej stylistce. Dodaj drugą i trzecią oraz klientów rezerwujących online o północy, a kalendarz zapełnia się skreśleniami i podwójnymi rezerwacjami.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Bookings: view, add and update”. Nauczysz się czytać stronę „Rezerwacje”, dodawać rezerwację dla klienta telefonicznego na swoim telefonie, aktualizować status po każdym kliencie i przenosić wizytę na inny termin.",
  ],
  sections: [
    {
      id: "wizyty-wedlug-osoby-z-personelu-co-pokazuje-strona-rezerwacj",
      title: "Wizyty według osoby z personelu: co pokazuje strona „Rezerwacje”",
      blocks: [
        { p: "Strona „Rezerwacje” to miejsce, w którym codziennie pracują właściciel i zespół. Kolumny to osoby z personelu, wiersze to godziny, a każda rezerwacja jest blokiem w miejscu, gdzie się spotykają. Blok pokazuje godzinę rozpoczęcia i zakończenia, imię i nazwisko klienta oraz usługę." },
        { img: { src: shot("bookings-calendar-one-column-per-staff"), alt: "Strona Rezerwacje na telefonie z kolumnami Emma, Sofia i Léa, blokami rezerwacji z godzinami, nazwiskami i usługami oraz licznikami 4 appts, 4 done i 250,00 € obwiedzionymi złotą ramką (widok angielski)", caption: "Trzy liczniki u góry: dzisiejsze wizyty, ile już zrobiono i spodziewany przychód." } },
        {
          table: {
            head: ["Element", "Znaczenie"],
            rows: [
              ["Trzy liczniki u góry", "Dzisiejsze wizyty, ile już zrobiono i spodziewany przychód"],
              ["Blok z ikoną globu", "Zarezerwowany online przez klienta"],
              ["Blok bez globu", "Dodany przez salon"],
              ["Imiona osób z personelu u góry", "Stuknij jedno, żeby ukryć lub pokazać kolumnę tej osoby; „Ukryj wszystkich” ukrywa wszystkie kolumny"],
              ["Pasek na dole", "Strzałki do zmiany dnia, data do wyboru dowolnego dnia i trzy widoki „Dzień”, „Tydzień” i „Miesiąc”"],
            ],
          },
        },
        { img: { src: shot("tap-staff-name-to-hide-column"), alt: "Rząd przycisków nad kalendarzem, Hide all, Emma, Sofia i Léa, obwiedziony złotą ramką nad licznikami i trzema kolumnami dnia (widok angielski)", caption: "Stuknij imię osoby z personelu, żeby ukryć lub pokazać jej kolumnę." } },
        { p: "Nad kalendarzem mała linia mówi „Calendar shown in the salon's time”, wraz ze strefą czasową i twoim aktualnym czasem lokalnym. Strefa czasowa wynika z kraju wybranego przy [rejestracji salonu](lesson:dang-ky-salon), więc właściciel w podróży nadal widzi kalendarz w czasie salonu." },
        { p: "Dwa rodzaje rezerwacji mają też dwa różne kolory, więc od razu widać, które klienci zarezerwowali sami. Kolor dla każdego rodzaju możesz wybrać; zobacz poradnik o [kolorach rezerwacji](lesson:mau-lich-hen)." },
      ],
    },
    {
      id: "widok-dnia-tygodnia-lub-miesiaca-ktory-kiedy",
      title: "Widok dnia, tygodnia lub miesiąca: który kiedy",
      blocks: [
        { p: "Trzy widoki na dolnym pasku odpowiadają na trzy różne pytania. Oto jak pasują do zwykłego tygodnia pracy:" },
        {
          table: {
            head: ["Widok", "Co widzisz", "Przydaje się do"],
            rows: [
              ["„Dzień”", "Jedna kolumna na osobę z personelu, każda rezerwacja według godziny", "Prowadzenia dnia i wpasowywania klientów telefonicznych w wolne miejsca"],
              ["„Tydzień”", "Jedna kolumna na dzień z rezerwacjami całego tygodnia", "Sprawdzania, które dni są zajęte, a które spokojne, przy planowaniu personelu"],
              ["„Miesiąc”", "Cały miesiąc z liczbą rezerwacji w każdym dniu", "Patrzenia w przód i szukania wolnego dnia dla klienta, który rezerwuje z dużym wyprzedzeniem"],
            ],
          },
        },
        { img: { src: shot("bookings-week-view"), alt: "Strona Rezerwacje w widoku tygodnia z kolumnami poniedziałek, wtorek i środa, fioletowymi blokami rezerwacji i zielonym blokiem z ikoną globu oznaczającym rezerwację online" } },
        { img: { src: shot("bookings-month-view"), alt: "Strona Rezerwacje w widoku miesiąca z dniami listopada, zaznaczonym 16. i małymi znaczkami pod dniami, w których są rezerwacje", caption: "W widoku „Miesiąc” każdy dzień pokazuje, ile ma rezerwacji." } },
        { note: "Przy większym zespole widok „Dzień” robi się na telefonie zatłoczony. Stuknij imiona osób, które dziś nie pracują, żeby ukryć ich kolumny, a ekran pokaże tylko osoby, które mają klientów.", kind: "tip", title: "Ukryj kolumny, żeby zobaczyć więcej" },
      ],
    },
    {
      id: "jak-dodac-rezerwacje-dla-klientow-telefonicznych-i-tych-ktor",
      title: "Jak dodać rezerwację dla klientów telefonicznych i tych, którzy wchodzą z ulicy",
      blocks: [
        { p: "Rezerwacje online pojawiają się na stronie same. Ale każdy salon ma też klientów, którzy dzwonią, i klientów, którzy wchodzą z ulicy. Dla nich rezerwację wpisujesz ręcznie, żeby nikt inny nie zajął tego terminu." },
        { p: "Przytrzymaj puste miejsce w kalendarzu przez około sekundę. Formularz „Book for a customer” otworzy się na godzinie i w kolumnie osoby z personelu, przy której przytrzymano miejsce, więc nie musisz ponownie wybierać daty i godziny. Formularz ma te pola:" },
        {
          table: {
            head: ["Pole", "Uwagi"],
            rows: [
              ["„Service”", "Wybierana z oferty salonu. Cena usługi pojawia się tuż poniżej"],
              ["„Customer name”", "Imię, którym stylistka zwraca się do klienta, gdy ten przyjdzie"],
              ["„Phone number”", "Żeby salon mógł skontaktować się z klientem, gdyby coś się zmieniło"],
              ["E-mail", "Opcjonalne. Potrzebne, jeśli chcesz wysłać e-mail z potwierdzeniem"],
              ["Note", "Opcjonalne"],
            ],
          },
        },
        { img: { src: shot("book-for-a-customer-form"), alt: "Formularz Book for a customer z polami Service i Service price, polem Customer name obwiedzionym złotą ramką oraz Phone number, Email (optional) i Note (optional) poniżej (widok angielski)" } },
        { p: "Jeśli chcesz, żeby klient dostał potwierdzenie i przypomnienie, wpisz jego e-mail i zaznacz „Send the customer a confirmation and reminder emails”. Klient, który zarezerwował telefonicznie, nie ma do czego wrócić, a e-mail z potwierdzeniem wypełnia tę lukę." },
        { img: { src: shot("send-confirmation-and-reminder-emails"), alt: "Dół formularza Book for a customer z polem Send the customer a confirmation and reminder emails obwiedzionym złotą ramką i przyciskami Book i Cancel poniżej (widok angielski)" } },
      ],
    },
    {
      id: "aktualizacja-statusu-zakoncz-nieobecnosc-anuluj",
      title: "Aktualizacja statusu: zakończ, nieobecność, anuluj",
      blocks: [
        { p: "Stuknij rezerwację, żeby otworzyć jej szczegóły: usługę, godzinę, osobę z personelu i kwotę do pobrania. Mała linia mówi, kiedy rezerwację zrobiono: „Booked online at …” albo „Added by the salon at …”." },
        { img: { src: shot("added-by-the-salon-at"), alt: "Szczegóły rezerwacji masażu Relax za 70,00 € z linią Added by the salon at 09:53, 16/11/2026 obwiedzioną złotą ramką oraz kwotą do pobrania i przyciskami statusu poniżej (widok angielski)", caption: "Linia „Added by the salon at …” mówi, że rezerwację wpisał salon, i kiedy." } },
        { p: "Poniżej są cztery przyciski. Naciśnij właściwy po każdym kliencie, a licznik „done” na górze strony będzie na koniec dnia prawidłowy:" },
        {
          table: {
            head: ["Przycisk", "Kiedy go nacisnąć"],
            rows: [
              ["„Pay at the counter”", "Klient został obsłużony i podchodzi do kasy zapłacić"],
              ["„Complete”", "Klient przyszedł i został obsłużony, a ty oznaczasz rezerwację jako zrobioną"],
              ["„No-show”", "Klient się nie pojawił. Zostaje to zapisane, więc widzisz, kto ma skłonność do niepojawiania się"],
              ["„Cancel”", "Wizyta już się nie odbędzie"],
            ],
          },
        },
        { p: "Nie usuwaj ani nie ignoruj rezerwacji, na którą klient nie przyszedł. Naciśnij „No-show”, żeby została w zapisie. Po kilku takich przypadkach masz konkretny temat do rozmowy z tym klientem i powód, żeby przejrzeć [politykę anulowania salonu](lesson:thanh-toan-chinh-sach)." },
        { p: "„Pay at the counter” otwiera kasę i fakturowanie, opisane w poradniku o [przyjmowaniu płatności i fakturach przy kasie](lesson:thanh-toan-hoa-don). W szczegółach jest też przycisk „Report income”, w którym personel wpisuje, ile przyjął; zobacz poradnik o [raportach przychodu personelu](lesson:doanh-thu-nhan-vien)." },
      ],
    },
    {
      id: "przekladanie-wizyty-klienta-i-inne-codzienne-sytuacje",
      title: "Przekładanie wizyty klienta i inne codzienne sytuacje",
      blocks: [
        { p: "Klienci proszący o zmianę godziny to codzienność. Nie musisz anulować i tworzyć rezerwacji od nowa. Przeciągnij blok rezerwacji na nową godzinę, system zapyta „Move this booking?”, a ty potwierdzasz. Takie pytanie chroni cię przed palcem, który przypadkowo przeciągnie blok na ekranie telefonu." },
        { img: { src: shot("drag-booking-to-new-time"), alt: "Kalendarz dnia z blokiem Classic lashes Anny Müller o 13:15–14:45 w środkowej kolumnie obwiedzionym złotą ramką, gotowym do przeciągnięcia na inną godzinę (widok angielski)" } },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Klient dzwoni, żeby się umówić, a ty masz zajęte ręce", "Przytrzymaj puste miejsce o właściwej godzinie i u właściwej osoby przez około sekundę, wpisz imię i numer telefonu i naciśnij „Book”"],
              ["Klient prosi o przyjście godzinę później", "Przeciągnij blok rezerwacji na nową godzinę i potwierdź, gdy system o to zapyta"],
              ["Czas minął, a klient się nie pojawił", "Otwórz rezerwację i naciśnij „No-show”"],
              ["Chcesz wiedzieć, czy rezerwację zrobił klient, czy salon", "Poszukaj ikony globu na bloku albo otwórz szczegóły i przeczytaj „Booked online at …” lub „Added by the salon at …”"],
              ["Musisz zobaczyć inny dzień", "Użyj strzałek na dolnym pasku albo stuknij datę, żeby wybrać dowolny dzień"],
            ],
          },
        },
        { p: "Strona „Rezerwacje” zapełnia się tylko wtedy, gdy klienci mają jak rezerwować. Jeśli większość rezerwacji nadal dodaje salon, umieść [link do rezerwacji online](lesson:chia-se-link) w większej liczbie miejsc, żeby klienci rezerwowali sami, a telefon dzwonił rzadziej." },
      ],
    },
  ],
  howTo: {
    title: "Jak używać strony „Rezerwacje” jako terminarza do salonu kosmetycznego krok po kroku",
    id: "jak-uzywac-strony-rezerwacje-jako-terminarza-do-salonu-kosme",
    after: "wizyty-wedlug-osoby-z-personelu-co-pokazuje-strona-rezerwacj",
    lead: "Sześć kroków odpowiada filmowi lekcji, od oglądania kalendarza po dodawanie, aktualizowanie i przenoszenie rezerwacji. Wszystkie działają na telefonie.",
    steps: [
      {
        name: "Otwórz „Rezerwacje”",
        text: "W panelu stuknij „Rezerwacje”. Każda osoba z personelu ma kolumnę, a każda rezerwacja jest blokiem. U góry widać dzisiejsze wizyty, ile już zrobiono i spodziewany przychód.",
      },
      {
        name: "Odróżnij rezerwacje online od rezerwacji salonu",
        text: "Blok z ikoną globu został zarezerwowany online przez klienta; pozostałe dodał salon. Stuknij imię osoby z personelu u góry, żeby ukryć lub pokazać jej kolumnę, gdy chcesz bardziej uporządkowany widok.",
        image: { src: shot("booked-online-globe-icon"), alt: "Kalendarz dnia z zielonym blokiem o 15:00–16:15 z ikoną globu obwiedzioną złotą ramką, podczas gdy fioletowe bloki dodał salon (widok angielski)" },
      },
      {
        name: "Zmień dzień i widok na dolnym pasku",
        text: "Na dolnym pasku stuknij strzałki, żeby przejść do innego dnia, albo stuknij datę, żeby wybrać dowolny dzień. Po prawej są trzy widoki: „Dzień”, „Tydzień” i „Miesiąc”.",
        image: { src: shot("bottom-bar-day-week-month"), alt: "Dolny pasek strony Rezerwacje ze strzałkami dnia, datą Mon, 11/16 oraz przyciskami Day, Week i Month obwiedzionymi złotą ramką (widok angielski)" },
      },
      {
        name: "Przytrzymaj puste miejsce, żeby dodać rezerwację",
        text: "Przytrzymaj puste miejsce przez około sekundę, o właściwej godzinie i w kolumnie właściwej osoby z personelu. W „Book for a customer” wybierz „Service” i wpisz „Customer name” i „Phone number”. Żeby wysłać potwierdzenie, dodaj e-mail i zaznacz pole poniżej, a potem naciśnij „Book”.",
        image: { src: shot("hold-empty-slot-to-add-booking"), alt: "Kalendarz dnia z pustym miejscem około 16:00 w drugiej kolumnie personelu obwiedzonym złotą ramką, czyli miejscem do przytrzymania w celu utworzenia rezerwacji (widok angielski)" },
      },
      {
        name: "Stuknij rezerwację, żeby zmienić jej status",
        text: "Stuknij rezerwację, żeby zobaczyć usługę, godzinę i kwotę do pobrania. Gdy klient został obsłużony, naciśnij „Pay at the counter” lub „Complete”. Jeśli się nie pojawił, naciśnij „No-show”, a żeby anulować, naciśnij „Cancel”.",
        image: { src: shot("pay-at-the-counter-complete-no-show-cancel"), alt: "Szczegóły rezerwacji z przyciskiem Pay at the counter obwiedzionym złotą ramką obok Complete, No-show i Cancel oraz paskiem Report income poniżej (widok angielski)" },
      },
      {
        name: "Przeciągnij rezerwację, żeby ją przenieść",
        text: "Żeby zmienić termin, przeciągnij blok rezerwacji na nową godzinę i puść. System prosi o potwierdzenie, zanim ją przeniesie. Od razu powiedz klientowi nową godzinę, żebyście oboje pamiętali tę samą.",
      },
    ],
  },
  faq: [
    {
      q: "Jak na telefonie dodać rezerwację dla klienta, który zadzwonił?",
      a: "Na stronie „Rezerwacje” przytrzymaj puste miejsce przez około sekundę. „Book for a customer” otworzy się na godzinie i w kolumnie personelu, przy których przytrzymano miejsce. Wybierz usługę, wpisz imię klienta i numer telefonu i naciśnij „Book”.",
    },
    {
      q: "Co oznacza ikona globu przy rezerwacji?",
      a: "Oznacza, że klient zarezerwował online. Rezerwacje dodane przez salon mają inną ikonę i kolor, więc w kalendarzu odróżnisz jedne od drugich.",
    },
    {
      q: "Który przycisk nacisnąć, gdy klient się nie pojawił?",
      a: "Otwórz rezerwację klienta i naciśnij „No-show”. Zostaje to zapisane, więc widzisz, którzy klienci mają skłonność do niepojawiania się.",
    },
    {
      q: "Jak przełożyć wizytę klienta na inny termin?",
      a: "Przeciągnij blok rezerwacji w kalendarzu na nową godzinę. System prosi o potwierdzenie, zanim ją przeniesie, a po potwierdzeniu rezerwacja zostaje przeniesiona.",
    },
    {
      q: "Czy klient dostaje e-mail z potwierdzeniem, jeśli rezerwację dodaje salon?",
      a: "Tak, jeśli wpiszesz e-mail klienta i zaznaczysz „Send the customer a confirmation and reminder emails” w „Book for a customer”. E-mail jest opcjonalny, a rezerwacja zostanie utworzona także wtedy, gdy zostawisz go pusty.",
    },
    {
      q: "Jak sprawdzić, kiedy zrobiono rezerwację?",
      a: "Stuknij rezerwację, żeby otworzyć jej szczegóły. Mała linia mówi „Booked online at …” przy rezerwacjach zrobionych przez samych klientów albo „Added by the salon at …” przy rezerwacjach wpisanych przez salon.",
    },
  ],
  related: ["mau-lich-hen", "thanh-toan-hoa-don", "doanh-thu-nhan-vien", "khach-hang"],
};

export default article;
