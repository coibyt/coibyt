import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thanh-toan-chinh-sach/${name}.webp`;
const shot = (name: string) => `/wiki/thanh-toan-chinh-sach/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "regulamin-salonu-kosmetycznego",
  lesson: "thanh-toan-chinh-sach",
  category: "salon",
  title: "Regulamin salonu kosmetycznego: termin odwoływania wizyt, płatności przelewem i dane do faktur",
  metaTitle: "Regulamin salonu kosmetycznego: odwołanie wizyty, faktury",
  metaDescription:
    "Jak ustawić w VaraaAi zasady odwoływania wizyt w salonie: termin, krótki regulamin, dane bankowe do przelewów i dane potrzebne na fakturach.",
  keyword: "regulamin salonu kosmetycznego",
  keywords: [
    "termin odwołania wizyty w salonie",
    "opłata za nieodwołaną wizytę w salonie",
    "przykładowy regulamin salonu kosmetycznego",
    "płatności przelewem w salonie",
    "dane do faktury salonu",
    "późne odwołanie wizyty w salonie",
    "zadatek w salonie kosmetycznym",
  ],
  excerpt: "Trzy drobne rzeczy w „Ustawieniach” oszczędzają salonowi sporo kłopotów: termin odwoływania wizyt, dane do przelewu i dane potrzebne na fakturach.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-kiem-tra-cai-dat-tren-may-tinh-bang"),
    alt: "Właścicielka salonu z kręconymi włosami w śliwkowej jedwabnej bluzce trzyma tablet przy marmurowej ladzie w salonie z żyrandolami",
  },
  takeaways: [
    "**„Klienci mogą anulować do”** to termin: po jego upływie klienci nie mogą już sami odwołać wizyty online, a może to zrobić tylko salon.",
    "**„Polityka anulowania”** to tekst, który klienci czytają zaraz po rezerwacji i w e-mailu z potwierdzeniem.",
    "Dodaj dane bankowe, żeby klienci widzieli przy rezerwacji, gdzie **przelać pieniądze bezpośrednio na konto salonu**.",
    "**„Dane do faktur”** muszą być kompletne, zanim wystawisz faktury przy kasie.",
    "Każda z trzech części ma własny przycisk zapisu. Zapisz każdą część, gdy ją skończysz.",
  ],
  intro: [
    "Jasno napisany regulamin salonu kosmetycznego z zasadami odwoływania wizyt nie odstrasza klientów. Robi coś wręcz przeciwnego: klienci z góry wiedzą, jak późno mogą odwołać wizytę, a salon nie musi się spierać za każdym razem, gdy ktoś rezygnuje w ostatniej chwili. Irytuje reguła, o której dowiadujesz się dopiero po fakcie.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Payments, cancellation policy and invoice details”. Ustawisz termin odwoływania wizyt, napiszesz kilka wierszy regulaminu, dodasz konto, na które klienci mogą płacić, i uzupełnisz dane potrzebne na fakturach, wszystko na stronie „Ustawienia”.",
  ],
  sections: [
    {
      id: "dlaczego-salon-potrzebuje-spisanego-regulaminu-odwolywania-w",
      title: "Dlaczego salon potrzebuje spisanego regulaminu odwoływania wizyt",
      blocks: [
        { p: "Godziny pracy stylistki nie da się zmagazynować i sprzedać później. Jeśli klient odwoła wizytę z dniem wyprzedzenia, salon ma jeszcze czas, żeby wypełnić termin. Jeśli odwoła dziesięć minut przed albo po prostu nie przyjdzie, ta godzina przepada. Przy długich usługach, takich jak przedłużanie rzęs czy koloryzacja, jedna nieobecność może zabrać stylistce pół dnia." },
        { p: "Termin odwoływania wizyt rozwiązuje większość tych kłopotów bez podnoszenia głosu. Klienci widzą regułę przy rezerwacji, więc ci, którzy muszą przełożyć wizytę, robią to wcześniej. A gdy każdy klient czyta tę samą zasadę, nie musisz robić wyjątków dla jednej osoby i nie dla drugiej." },
        { p: "Pozostałe dwie części lekcji to też prace na jeden raz. Dzięki danym bankowym klienci nie muszą pisać do ciebie po numer konta. Dzięki danym do faktur możesz wystawić fakturę przy kasie w chwili, gdy klient o nią poprosi." },
      ],
    },
    {
      id: "termin-odwolywania-wizyt-i-regulamin-dwie-rozne-rzeczy",
      title: "Termin odwoływania wizyt i regulamin: dwie różne rzeczy",
      blocks: [
        { p: "W „Ustawienia salonu” są dwa wiersze tuż obok siebie, które łatwo wziąć za jeden. Mają zupełnie różne zadania:" },
        {
          table: {
            head: ["Wiersz", "Co to jest", "Co robi"],
            rows: [
              ["„Klienci mogą anulować do”", "Termin, który wybierasz, na przykład 24 godziny przed wizytą", "Po terminie klienci nie mogą już sami odwołać wizyty online. Może to zrobić tylko salon, z panelu"],
              ["„Polityka anulowania”", "Krótki tekst, który piszesz sam", "Klienci czytają go zaraz po rezerwacji i w e-mailu z potwierdzeniem"],
            ],
          },
        },
        { p: "Mówiąc prosto, pierwszy wiersz to zamek, a drugi to tabliczka tłumacząca zamek. Termin pilnuje za ciebie strona rezerwacji. Regulamin to to, co salon mówi klientom, na przykład czy za późne odwołania pobiera opłatę." },
        { note: "Oba wiersze muszą podawać tę samą liczbę. Jeśli wybierzesz 24 godziny, tekst regulaminu też powinien mówić o 24 godzinach. Za każdym razem, gdy zmieniasz termin, przeczytaj tekst pod nim i zaktualizuj go.", kind: "tip", title: "Pilnuj, żeby były zgodne" },
      ],
    },
    {
      id: "jak-napisac-krotki-regulamin-odwolywania-wizyt-ktory-klienci",
      title: "Jak napisać krótki regulamin odwoływania wizyt, który klienci rozumieją od razu",
      blocks: [
        { p: "Lekcja proponuje spisać zasady salonu w kilku wierszach, na przykład że za późne odwołania i nieobecności pobierana jest opłata. Dobry regulamin odpowiada na dwa pytania: do kiedy klient może odwołać lub przełożyć wizytę bez opłaty i co dzieje się później." },
        { p: "W filmie z lekcji przykładowy salon pisze, że klienci mogą odwołać lub przełożyć wizytę bez opłaty do 24 godzin przed terminem, a przy późniejszym odwołaniu lub nieobecności salon może pobrać 50% ceny usługi. Możesz użyć tej samej konstrukcji z dwóch zdań i wstawić liczby, które ustali twój salon." },
        {
          ul: [
            "**Pisz uprzejmie i pozytywnie.** Klienci czytają to tuż po rezerwacji, gdy są dobrze nastawieni do salonu.",
            "**Podaj konkretną liczbę.** „Odwołaj wcześnie” dla każdego znaczy co innego; „24 godziny przed wizytą” da się zrozumieć tylko jednym sposobem.",
            "**Pisz tylko to, co salon naprawdę robi.** Stali klienci szybko zauważą regułę, której nikt nie stosuje.",
          ],
        },
        { note: "Wysokość opłaty za późne odwołanie to decyzja każdego salonu, a przepisy o pobieraniu opłat od konsumentów różnią się w zależności od kraju. Zanim wpiszesz opłatę, sprawdź przepisy tam, gdzie działa twój salon.", kind: "warn", title: "O opłatach za późne odwołanie" },
      ],
    },
    {
      id: "jak-przyjmowac-w-salonie-platnosci-przelewem-bankowym",
      title: "Jak przyjmować w salonie płatności przelewem bankowym",
      blocks: [
        { p: "Pole „Przyjmuj płatności przelewem bankowym” jest w części „Payments & invoices”. Jego opis mówi: klienci zobaczą te dane, aby podczas rezerwacji przelać pieniądze bezpośrednio na konto salonu. Pieniądze idą prosto z konta klienta na konto salonu." },
        { img: { src: shot("receive-bank-transfer-payments"), alt: "Pole Receive bank transfer payments z polami Bank name, Account number, Account holder name i opcjonalnym kodem BIC/SWIFT", caption: "Wiersz pod nagłówkiem mówi, że klienci widzą te dane przy rezerwacji." } },
        { p: "Trzy pola do wypełnienia to „Nazwa banku”, „Numer konta” i „Właściciel konta”. W filmie jest też pole „Kod BIC/SWIFT” oznaczone jako opcjonalne. Numer konta skopiuj z aplikacji bankowej, zamiast wpisywać go z pamięci, a nazwę właściciela napisz dokładnie tak, jak ma bank. Przelew wysłany na złe konto przez jedną błędną cyfrę to strata czasu dla obu stron." },
        { p: "Ta część jest szczególnie przydatna, jeśli przy niektórych usługach pobierasz [zadatek](lesson:dich-vu), bo klienci mają wtedy gdzie od razu zapłacić." },
      ],
    },
    {
      id: "dane-do-faktur-twojego-salonu",
      title: "Dane do faktur twojego salonu",
      blocks: [
        { p: "Ostatnie pole to „Dane do faktur”. Jego opis jest prosty: uzupełnij je, zanim wystawisz fakturę przyciskiem „Pay at the counter”. Nazwa firmy, adres, identyfikator firmy i VAT są drukowane na fakturze." },
        {
          table: {
            head: ["Pole", "Co wpisać"],
            rows: [
              ["„Nazwa firmy”", "Pełna nazwa prawna firmy, która może się różnić od nazwy na szyldzie"],
              ["„Adres firmy”", "Adres siedziby firmy"],
              ["„NIP / numer identyfikacji podatkowej”", "Dokładnie tak, jak w rejestracji działalności"],
              ["„VAT (%)”", "Stawka VAT obowiązująca przy usługach twojego salonu"],
            ],
          },
        },
        { p: "Jeśli nie masz pewności co do identyfikatora firmy albo stawki VAT, zapytaj w księgowości przed zapisaniem, bo te liczby pojawiają się na każdej fakturze. Jak wystawić fakturę każdemu klientowi, opisuje poradnik o [przyjmowaniu płatności i wysyłaniu faktur przy kasie](lesson:thanh-toan-hoa-don)." },
      ],
    },
    {
      id: "typowe-sytuacje-pozne-odwolania-i-inne-pytania",
      title: "Typowe sytuacje: późne odwołania i inne pytania",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Klient chce odwołać wizytę po terminie", "Nie może już odwołać online. Kontaktuje się z salonem, a ty odwołujesz z panelu, jeśli się zgodzisz"],
              ["Klient pyta, gdzie jest regulamin odwołań", "Na ekranie zaraz po rezerwacji i w e-mailu z potwierdzeniem, który dostał"],
              ["Klient pyta, na jakie konto zapłacić", "Dane bankowe salonu pojawiają się przy rezerwacji"],
              ["Nie możesz wystawić faktury przy kasie", "Sprawdź, czy wszystkie cztery pola „Dane do faktur” są wypełnione i czy naciśnięto „Zapisz dane do faktur”"],
            ],
          },
        },
        { p: "Po stronie klienta odwołanie w terminie odbywa się w „Moje rezerwacje”, jak opisuje poradnik o [odwoływaniu wizyty w salonie](lesson:lich-hen-cua-toi). Po stronie salonu każdą wizytę obsługujesz w [kalendarzu wizyt](lesson:lich-hen) w panelu." },
      ],
    },
  ],
  howTo: {
    title: "Jak ustawić zasady odwoływania wizyt, przelewy i dane do faktur w VaraaAi: kroki",
    id: "jak-ustawic-zasady-odwolywania-wizyt-przelewy-i-dane-do-fakt",
    after: "termin-odwolywania-wizyt-i-regulamin-dwie-rozne-rzeczy",
    lead: "Osiem kroków prowadzi od góry do dołu „Ustawień”: cztery dla zasad odwoływania, dwa dla przelewów i dwa dla faktur.",
    steps: [
      {
        name: "Otwórz „Ustawienia” i znajdź „Ustawienia salonu”",
        text: "W panelu otwórz „Ustawienia” i przewiń do „Booking & policies”, gdzie jest pole „Ustawienia salonu”. Zbiera ono domyślny język salonu, domyślną walutę, termin odwoływania wizyt i regulamin odwołań.",
        image: { src: shot("salon-preferences-in-settings"), alt: "Część Booking & policies w Ustawieniach z nagłówkiem Salon preferences w złotym obrysie, Default language, Default currency i terminem odwołania" },
      },
      {
        name: "Wybierz termin w „Klienci mogą anulować do”",
        text: "Otwórz listę pod „Klienci mogą anulować do” i wybierz termin, na przykład 24 godz. przed. Po tym czasie klienci nie mogą już sami odwołać wizyty online. Wybierz termin, który zostawia salonowi dość czasu, żeby zapełnić wolny termin.",
        image: { src: shot("customers-can-cancel-up-to-24-hours"), alt: "Wiersz Customers can cancel up to ustawiony na 24 hours before, w złotym obrysie w polu Salon preferences" },
      },
      {
        name: "Napisz „Polityka anulowania”",
        text: "Tuż poniżej jest pole „Polityka anulowania”. Napisz zasady salonu w kilku wierszach, na przykład że za późne odwołania i nieobecności pobierana jest opłata. Klienci widzą ten tekst zaraz po rezerwacji i w e-mailu z potwierdzeniem.",
        image: { src: shot("cancellation-policy-text-box"), alt: "Pole Cancellation policy w złotym obrysie z zasadą o bezpłatnym odwołaniu lub przełożeniu wizyty do 24 godzin przed terminem" },
      },
      {
        name: "Naciśnij „Zapisz”",
        text: "Naciśnij przycisk „Zapisz” tuż pod polem regulaminu. Zapisuje on i termin, i napisany tekst regulaminu.",
        image: { src: shot("save-cancellation-policy"), alt: "Czarny przycisk Save pod polem Cancellation policy w złotym obrysie, a poniżej część Payments & invoices" },
      },
      {
        name: "Wypełnij „Przyjmuj płatności przelewem bankowym”",
        text: "Przewiń do „Payments & invoices”. W polu „Przyjmuj płatności przelewem bankowym” wpisz „Nazwa banku”, „Numer konta” i „Właściciel konta”. Odczytaj numer konta cyfra po cyfrze, zanim przejdziesz dalej.",
        image: { src: shot("bank-name-account-number-holder"), alt: "Pola Bank name, Account number i Account holder name w złotym obrysie w polu Receive bank transfer payments" },
      },
      {
        name: "Naciśnij „Zapisz dane bankowe”",
        text: "Naciśnij „Zapisz dane bankowe”. Od tej chwili klienci widzą dane przelewu salonu przy rezerwacji.",
        image: { src: shot("save-bank-details"), alt: "Przycisk Save bank details w złotym obrysie, a poniżej pole Invoice details z polem Company name" },
      },
      {
        name: "Wypełnij „Dane do faktur”",
        text: "W „Dane do faktur” wpisz „Nazwa firmy”, „Adres firmy”, „NIP / numer identyfikacji podatkowej” i „VAT (%)”. Wszystkie cztery muszą być wypełnione, zanim wystawisz faktury przy kasie.",
        image: { src: shot("invoice-details-business-id-vat"), alt: "Pole Invoice details z polami Company name, Company address, Business ID / tax number i VAT (%) w złotym obrysie" },
      },
      {
        name: "Naciśnij „Zapisz dane do faktur”",
        text: "Naciśnij „Zapisz dane do faktur” i gotowe. Te dane będą drukowane na fakturach salonu.",
        image: { src: shot("save-invoice-details"), alt: "Przycisk Save invoice details w złotym obrysie pod polami Business ID / tax number i VAT (%) w Ustawieniach" },
      },
    ],
  },
  faq: [
    {
      q: "Co znaczy „Klienci mogą anulować do 24 godz. przed”?",
      a: "Klienci mogą sami odwołać wizytę online do 24 godzin przed terminem. Po tym terminie nie mogą już odwołać sami, a wizytę może odwołać tylko salon, z panelu.",
    },
    {
      q: "Gdzie klienci widzą regulamin odwoływania wizyt w salonie?",
      a: "Klienci widzą tekst z pola „Polityka anulowania” zaraz po rezerwacji i w e-mailu z potwierdzeniem. Dlatego powinien być na tyle krótki, żeby zrozumieć go po jednym przeczytaniu.",
    },
    {
      q: "Co powinien zawierać regulamin salonu kosmetycznego albo fryzjerskiego w sprawie odwołań?",
      a: "Dwie rzeczy: do kiedy klient może odwołać lub przełożyć wizytę bez opłaty i co się dzieje później albo gdy nie przyjdzie, na przykład czy pobierana jest opłata. Liczba w regulaminie powinna być zgodna z terminem wybranym w „Klienci mogą anulować do”.",
    },
    {
      q: "Kiedy klienci widzą dane do przelewu salonu?",
      a: "Przy rezerwacji. Gdy wpiszesz nazwę banku, numer konta i właściciela konta i naciśniesz „Zapisz dane bankowe”, klienci je widzą i mogą przelać pieniądze bezpośrednio na konto salonu.",
    },
    {
      q: "Po co mam wypełniać „Dane do faktur”?",
      a: "Bo faktury przy kasie można wystawiać dopiero wtedy, gdy te dane są kompletne. Nazwa firmy, adres, identyfikator firmy i procent VAT są drukowane na fakturze.",
    },
    {
      q: "Co zrobić, gdy klient chce odwołać wizytę po terminie?",
      a: "Nie może już odwołać online sam, więc musi skontaktować się z salonem. Salon nadal może odwołać wizytę z panelu, a to, czy obowiązuje opłata, wynika z opublikowanego regulaminu.",
    },
  ],
  related: ["gio-mo-cua", "dich-vu", "thanh-toan-hoa-don", "lich-hen"],
};

export default article;
