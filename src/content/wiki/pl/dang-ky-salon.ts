import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-ky-salon/${name}.webp`;
const shot = (name: string) => `/wiki/dang-ky-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "darmowy-system-rezerwacji-dla-salonu",
  lesson: "dang-ky-salon",
  category: "salon",
  title: "Darmowy system rezerwacji dla salonu: jak zarejestrować i uruchomić swój salon w VaraaAi",
  metaTitle: "Darmowy system rezerwacji dla salonu: rejestracja w minutę",
  metaDescription:
    "Jak właściciele salonów paznokci, fryzjerskich, rzęs i spa rejestrują się w VaraaAi: załóż konto, wpisz dane salonu, wybierz kraj i potwierdź e-mail.",
  keyword: "darmowy system rezerwacji dla salonu",
  keywords: [
    "rejestracja salonu w VaraaAi",
    "strona rezerwacji online dla salonu paznokci",
    "darmowy system rezerwacji dla salonu fryzjerskiego",
    "aplikacja do rezerwacji bez opłat miesięcznych",
    "czy rejestracja salonu wymaga zatwierdzenia",
    "program do rezerwacji dla spa i salonów kosmetycznych",
  ],
  excerpt: "Załóż konto, wpisz dane salonu, wybierz właściwy kraj i potwierdź e-mail. Salon działa od razu, bez weryfikacji i bez opłat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("salon-lam-dep-dong-khach-nhan-dat-lich-online"),
    alt: "Wnętrze eleganckiego salonu fryzjerskiego z wysokimi okrągłymi oknami, w którym kilka stylistek pracuje przy klientach siedzących w fioletowych fotelach",
  },
  takeaways: [
    "Rejestracja salonu w VaraaAi jest **bezpłatna**, zajmuje kilka minut i możesz ją zrobić na telefonie.",
    "Naciśnij **„Verify email”** w e-mailu od VaraaAi i salon działa od razu, bez zatwierdzania przez kogokolwiek.",
    "Pole **„Kraj”** ustawia strefę czasową twojego kalendarza, więc wybierz kraj, w którym salon naprawdę działa.",
    "Nie przyszedł e-mail weryfikacyjny? Zanim cokolwiek zrobisz, sprawdź folder Spam lub zakładkę Oferty.",
    "Gdy salon jest aktywny, naciśnij „Go to dashboard” i dodaj usługi, personel i godziny otwarcia.",
  ],
  intro: [
    "Większość właścicieli zaczyna szukać darmowego systemu rezerwacji dla salonu w dniu, w którym telefon dzwoni, gdy ręce mają pełne pędzelków do hybrydy, a wiadomości z pytaniem o wolne terminy przychodzą o północy. Własna strona rezerwacji pozwala klientom samodzielnie wybrać usługę i wolny termin o każdej porze, a ty nie płacisz za to abonamentu.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Register and activate your salon”. Na końcu będziesz wiedzieć, co przygotować przed otwarciem formularza, jak wypełnić każde pole i dlaczego drobny wybór, taki jak „Kraj”, wpływa na każdą kolejną wizytę.",
  ],
  sections: [
    {
      id: "dlaczego-salony-paznokci-fryzjerskie-rzes-i-spa-potrzebuja-s",
      title: "Dlaczego salony paznokci, fryzjerskie, rzęs i spa potrzebują strony rezerwacji online",
      blocks: [
        { p: "Wielu klientów ma czas pomyśleć o paznokciach czy włosach dopiero wieczorem, gdy salon jest już zamknięty. Jeśli jedynym sposobem rezerwacji jest telefon, muszą pamiętać o zadzwonieniu następnego ranka, a wielu o tym zapomina. Strona rezerwacji pozwala zająć termin w chwili, gdy ktoś o tym pomyśli." },
        { p: "Dla salonu każdy telefon z pytaniem, czy jest miejsce jutro, oznacza, że stylistka przerywa pracę, zdejmuje rękawiczki i otwiera kalendarz. Strona rezerwacji odpowiada za ciebie: klienci widzą usługi, ceny i naprawdę wolne terminy i wybierają jeden z nich. Cały proces z perspektywy klienta obejrzysz w poradniku o [rezerwacji wizyty w salonie online](lesson:dat-lich-online)." },
        { p: "Pomaga to również wtedy, gdy klient i salon nie mają wspólnego pierwszego języka. Klient czyta nazwy usług i wybiera datę i godzinę na ekranie, więc mniej rezerwacji zależy od rozmowy telefonicznej w drugim języku." },
        { p: "VaraaAi jest bezpłatne dla właścicieli salonów i dla klientów, którzy rezerwują. Rejestracja nie ma też etapu weryfikacji: wpisujesz dane, potwierdzasz e-mail i salon działa." },
      ],
    },
    {
      id: "co-przygotowac-przed-rejestracja-salonu",
      title: "Co przygotować przed rejestracją salonu",
      blocks: [
        { p: "Strona rejestracji ma dwie części: twoje konto i dane salonu. Żeby wypełnić ją bez przerw na szukanie informacji, przygotuj:" },
        {
          ul: [
            "**Adres e-mail, do którego masz od razu dostęp.** Trafia tam e-mail weryfikacyjny, a salon zostaje aktywowany dopiero po naciśnięciu przycisku w nim.",
            "**Nazwę firmy** zapisaną dokładnie tak, jak na szyldzie, żeby klient, który widzi nazwę na drzwiach, znalazł właściwy salon w internecie.",
            "**Kilka zdań wprowadzenia:** czym zajmuje się salon i co sprawia, że klienci wracają.",
            "**Pełny adres**, miasto i kraj, w którym salon działa.",
            "**Numer telefonu salonu**, pod którym klienci mogą się dodzwonić w godzinach otwarcia.",
            "**Główną kategorię usług**, na przykład paznokcie, fryzjerstwo lub spa.",
          ],
        },
        { note: "Napisz wprowadzenie najpierw w aplikacji do notatek i wklej je. Lekcja o [profilu salonu](lesson:ho-so-salon) zaleca co najmniej 80 znaków, więc staranne napisanie go raz teraz oszczędzi poprawek później.", kind: "tip", title: "Mała podpowiedź" },
      ],
    },
    {
      id: "pole-kraj-i-strefa-czasowa-twojego-kalendarza",
      title: "Pole „Kraj” i strefa czasowa twojego kalendarza",
      blocks: [
        { p: "Ze wszystkich pól na stronie to jest to, które najczęściej wybiera się w pośpiechu. VaraaAi używa wybranego kraju do ustawienia strefy czasowej salonu i w niej pokazuje każdą późniejszą godzinę wizyty. Wybierz zły kraj, a godziny w kalendarzu nie będą się zgadzać z zegarem na ścianie salonu." },
        { p: "Jeśli mieszkasz w jednym kraju, a prowadzisz salon w innym, wybierz kraj, w którym salon otwiera swoje drzwi. Osoby rezerwujące mieszkają w okolicy salonu i muszą widzieć swój czas lokalny." },
        { note: "Mały tekst pod polem „Kraj” brzmi „Ustawia strefę czasową twojego salonu” i informuje, że możesz to później zmienić w ustawieniach. Mimo to wybierz właściwy kraj od początku, zanim pojawi się pierwsza wizyta.", kind: "info", title: "Wybrano zły kraj?" },
      ],
    },
    {
      id: "po-aktywacji-co-dalej-w-panelu",
      title: "Po aktywacji: co dalej w panelu",
      blocks: [
        { p: "„Go to dashboard” prowadzi do miejsca, w którym prowadzisz salon. Salon już działa, ale strona jest jeszcze pusta: nie ma usług do wyboru, nikogo, kto je wykona, ani godzin otwarcia. Kolejne lekcje pierwszego kursu Academy omawiają każdą część, w kolejności, którą warto zachować:" },
        {
          ol: [
            "[Uzupełnij profil salonu](lesson:ho-so-salon): logo, zdjęcie w tle i dane kontaktowe.",
            "[Dodaj usługi i ceny](lesson:dich-vu): nazwę, czas trwania i cenę każdej usługi.",
            "[Dodaj personel](lesson:nhan-vien) i wybierz, które usługi wykonuje każda osoba.",
            "[Ustaw godziny otwarcia i dni wolne](lesson:gio-mo-cua), bo klienci mogą rezerwować tylko w godzinach otwarcia.",
            "[Ustaw politykę anulowania i sposób przyjmowania płatności](lesson:thanh-toan-chinh-sach).",
          ],
        },
        { img: { src: img("le-tan-don-khach-tai-quay-salon"), alt: "Recepcjonistka w śliwkowym kostiumie wita kobietę w kremowym trenczu przy marmurowej ladzie salonu, a za nią czekają inni klienci", caption: "Gdy usługi, personel i godziny otwarcia są ustawione, klienci rezerwujący online przychodzą na czas jak na każdą inną wizytę." } },
        { p: "Gdy te pięć rzeczy jest gotowe, możesz [udostępnić link do rezerwacji](lesson:chia-se-link) na Facebooku i Instagramie albo wysłać go wprost stałym klientom." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-rejestracji-salonu",
      title: "Typowe sytuacje przy rejestracji salonu",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Wysłano formularz, ale nie przyszedł e-mail", "Sprawdź folder Spam lub zakładkę Oferty. E-mail weryfikacyjny czasem trafia właśnie tam"],
              ["Masz już konto VaraaAi z rezerwacji jako klient", "Zamiast zakładać nowe konto, naciśnij „Zaloguj się” w wierszu „Masz już konto?” na dole formularza"],
              ["Salon oferuje kilka rodzajów usług", "W polu „Kategoria usług” wybierz główny rodzaj usług salonu"],
              ["Nie masz jeszcze dobrego wprowadzenia", "Napisz kilka szczerych zdań o salonie. Możesz je przepisać, gdy będziesz uzupełniać profil"],
              ["Nie masz pewności, czy kraj jest właściwy", "Sprawdź go, zanim naciśniesz „Wyślij zgłoszenie”, bo kraj ustawia strefę czasową kalendarza"],
            ],
          },
        },
        { p: "Jeśli utkniesz na którymś kroku, otwórz [VaraaAi dla salonów](/business), żeby jeszcze raz przeczytać przegląd, albo wyślij pytanie przez [stronę wsparcia](/support)." },
      ],
    },
  ],
  howTo: {
    title: "Jak zarejestrować salon w darmowym systemie rezerwacji VaraaAi",
    id: "jak-zarejestrowac-salon-w-darmowym-systemie-rezerwacji-varaa",
    after: "co-przygotowac-przed-rejestracja-salonu",
    lead: "Siedem kroków odpowiada kolejnym ekranom z filmu lekcji. Nazwy w cudzysłowie to słowa, które zobaczysz na stronie.",
    steps: [
      {
        name: "Otwórz varaaai.com i naciśnij wiersz dla właścicieli salonów",
        text: "Na stronie głównej [varaaai.com](/) znajdź wiersz „Own a salon? Bring it to VaraaAi for free” i naciśnij go. Znajduje się nad przyciskiem „Get the app” i sekcją „Przeglądaj według kategorii”.",
        image: { src: shot("own-a-salon-link-on-home-page"), alt: "Strona główna VaraaAi na tablecie z wierszem Own a salon? Bring it to VaraaAi for free obwiedzionym złotą ramką (widok angielski)" },
      },
      {
        name: "Naciśnij „Register your salon free”",
        text: "Otworzy się strona dla właścicieli salonów. Naciśnij pomarańczowy przycisk „Register your salon free”, żeby przejść do formularza rejestracji. Wiersz pod przyciskiem brzmi „No credit card needed”.",
        image: { src: shot("register-your-salon-free-button"), alt: "Strona VaraaAi dla właścicieli salonów z pomarańczowym przyciskiem Register your salon free obwiedzionym złotą ramką i napisem No credit card needed pod nim (widok angielski)" },
      },
      {
        name: "Załóż konto",
        text: "Jeśli nie masz jeszcze konta, strona zaczyna się od „Utwórz konto”. Wpisz „Imię i nazwisko”, „E-mail”, „Hasło” i „Potwierdź hasło”. Użyj adresu, który od razu otworzysz na telefonie, bo przyda się w ostatnim kroku. To konto jest twoim loginem właściciela salonu i jednocześnie twoim własnym kontem klienta VaraaAi.",
        image: { src: shot("create-your-account-form-salon-owner"), alt: "Formularz Create your account z polami Full name, Email, Password i Confirm password obwiedzionymi złotą ramką (widok angielski)" },
      },
      {
        name: "Wpisz nazwę, opis i kategorię salonu",
        text: "Przewiń w dół do danych salonu. Wpisz „Nazwa firmy”, napisz kilka zdań w polu „Krótki opis” i wybierz „Kategoria usług”, na przykład paznokcie, fryzjerstwo lub spa. Nazwa firmy to to, co widzą klienci, więc zapisz ją dokładnie tak jak na szyldzie.",
        image: { src: shot("business-name-short-description-service-category"), alt: "Część formularza z danymi salonu: Business name, pole Short description obwiedzione złotą ramką i lista Service category (widok angielski)" },
      },
      {
        name: "Wpisz adres, kraj, miasto i numer telefonu",
        text: "Wypełnij „Adres”, wybierz „Kraj”, a potem wpisz „Miasto” i „Numer telefonu”. Zatrzymaj się na chwilę przy polu „Kraj”: ustawia ono strefę czasową kalendarza, więc musi to być kraj, w którym salon działa.",
        image: { src: shot("address-country-city-salon"), alt: "Pole Address obwiedzione złotą ramką nad polem Country z notatką Sets your salon's timezone, a niżej pola City i Phone number (widok angielski)" },
      },
      {
        name: "Sprawdź wszystko i naciśnij „Wyślij zgłoszenie”",
        text: "Przeczytaj formularz raz od góry do dołu, przede wszystkim adres e-mail i kraj. Gdy wszystko się zgadza, naciśnij czarny przycisk „Wyślij zgłoszenie” na dole strony.",
        image: { src: shot("submit-application-button"), alt: "Koniec formularza rejestracji z polami City i Phone number oraz czarnym przyciskiem Submit application obwiedzionym złotą ramką (widok angielski)" },
      },
      {
        name: "Potwierdź e-mail i otwórz panel",
        text: "VaraaAi wysyła ci e-mail. Otwórz go i naciśnij „Verify email”, a salon zostanie aktywowany od razu. Jeśli go nie widzisz, sprawdź folder Spam lub zakładkę Oferty. Potem naciśnij „Go to dashboard”, żeby zacząć dodawać usługi, personel i godziny otwarcia.",
        image: { src: shot("verify-email-salon-activated"), alt: "Kobieta z kręconymi włosami uśmiecha się do telefonu na sofie, obok złotego znaczka potwierdzającego, że jej e-mail został zweryfikowany" },
      },
    ],
  },
  faq: [
    {
      q: "Czy rejestracja salonu w VaraaAi coś kosztuje?",
      a: "Nie. VaraaAi jest bezpłatne dla właścicieli salonów i dla klientów, którzy rezerwują, a abonamentu nie ma. Strona dla właścicieli salonów informuje też, że do rejestracji nie jest potrzebna karta kredytowa.",
    },
    {
      q: "Po jakim czasie od wysłania formularza salon zaczyna działać?",
      a: "Gdy tylko naciśniesz „Verify email” w e-mailu od VaraaAi. Nie ma kilkudniowej weryfikacji, więc możesz zarejestrować się i zacząć dodawać usługi podczas jednego posiedzenia.",
    },
    {
      q: "Co zrobić, jeśli e-mail weryfikacyjny nie przychodzi?",
      a: "Najpierw sprawdź folder Spam lub zakładkę Oferty w skrzynce, bo e-mail czasem trafia właśnie tam. Nie musisz rejestrować się od nowa tylko dlatego, że wiadomości nie ma w głównej skrzynce.",
    },
    {
      q: "Dlaczego przy rejestracji kraj musi być właściwy?",
      a: "Kraj ustawia strefę czasową twojego kalendarza, a godziny wizyt są pokazywane w tej strefie. Wybierz kraj, w którym salon otwiera swoje drzwi, żeby kalendarz zgadzał się z prawdziwą godziną w salonie.",
    },
    {
      q: "Mam już konto klienta VaraaAi. Czy potrzebuję nowego?",
      a: "Nie. „Utwórz konto” jest dla osób bez konta. Jeśli już je masz, naciśnij „Zaloguj się” na dole strony rejestracji. Jedno konto działa w obu rolach: właściciela salonu i klienta.",
    },
    {
      q: "Czy klienci mogą rezerwować od razu po mojej rejestracji?",
      a: "Salon działa po potwierdzeniu e-maila, ale klienci muszą mieć usługi do wyboru i mogą rezerwować tylko w godzinach otwarcia. Zanim wyślesz klientom link, wejdź do panelu i dodaj usługi, personel i godziny otwarcia.",
    },
  ],
  related: ["ho-so-salon", "dich-vu", "nhan-vien", "gio-mo-cua"],
};

export default article;
