import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tai-khoan/${name}.webp`;
const shot = (name: string) => `/wiki/tai-khoan/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "zalozyc-konto-do-rezerwacji-wizyt",
  lesson: "tai-khoan",
  category: "booking",
  title: "Jak założyć konto do rezerwacji wizyt kosmetycznych w VaraaAi: rejestracja, logowanie i reset hasła",
  metaTitle: "Założyć konto do rezerwacji wizyt w VaraaAi w minutę",
  metaDescription:
    "Jak założyć konto do rezerwacji wizyt w VaraaAi: bezpłatna rejestracja w minutę, logowanie, reset zapomnianego hasła i opis każdej sekcji twojego konta.",
  keyword: "założyć konto do rezerwacji wizyt",
  keywords: [
    "rejestracja w VaraaAi",
    "logowanie do VaraaAi",
    "zapomniane hasło do VaraaAi",
    "reset hasła do konta rezerwacji",
    "czy konto w VaraaAi jest darmowe",
    "zmiana e-maila i hasła",
  ],
  excerpt: "Załóż konto za darmo w minutę, zaloguj się, zresetuj zapomniane hasło i dowiedz się, do czego służy każda sekcja konta.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-thu-gian-tai-spa-sau-khi-co-tai-khoan-varaaai"),
    alt: "Kobieta w białym szlafroku odpoczywa przy basenie eleganckiego spa, a pracownica przynosi jej tacę z herbatą",
  },
  takeaways: [
    "Założenie konta w VaraaAi jest **bezpłatne** i zajmuje około minuty.",
    "Wypełniasz pięć pól: „Imię i nazwisko”, „E-mail”, „Numer telefonu”, „Hasło” i „Potwierdź hasło”.",
    "Oferty zależą od ciebie: zaznacz „By email”, „By text message”, oba albo żadne.",
    "Nie pamiętasz hasła? Naciśnij „Forgot password?”, wpisz e-mail i skorzystaj z **linku do resetu** wysłanego na skrzynkę.",
    "Po zalogowaniu stuknij **swoje imię u góry**, żeby otworzyć wszystkie części konta; w „My profile” zmieniasz e-mail i hasło.",
  ],
  intro: [
    "Założyć konto do rezerwacji wizyt kosmetycznych w VaraaAi zajmuje około minuty i nic nie kosztuje. Z kontem możesz ponownie zobaczyć swoje rezerwacje, anulować wizytę, gdy coś ci wypadnie, zbierać punkty lojalnościowe w odwiedzanych salonach i pisać do salonu bez dzwonienia.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Create an account and sign in”. Na końcu będziesz umieć się zarejestrować, logować przy kolejnych wizytach, samodzielnie zresetować zapomniane hasło i wiedzieć, do czego służy każda sekcja konta.",
  ],
  sections: [
    {
      id: "do-czego-sluzy-konto-w-varaaai",
      title: "Do czego służy konto w VaraaAi",
      blocks: [
        { p: "Salony możesz szukać i porównywać ceny bez logowania. Konto przydaje się w chwili, gdy masz wizytę: wszystko, co jej dotyczy, jest w jednym miejscu, a większość spraw, które dawniej wymagały telefonu do salonu, załatwiasz samodzielnie." },
        {
          ul: [
            "**Zobacz swoje rezerwacje:** data, godzina, usługa i adres salonu są w [Moich rezerwacjach](lesson:lich-hen-cua-toi).",
            "**Anuluj, gdy coś ci wypadnie:** anulujesz samodzielnie w czasie, który pozwala salon, bez pytania kogokolwiek.",
            "**Zbieraj punkty lojalnościowe:** twój stały salon aktywuje dla ciebie [kartę lojalnościową](lesson:the-thanh-vien), a karta jest w twoim koncie.",
            "**Pisz do salonu:** pytaj o ceny, wolne terminy lub cokolwiek przed wizytą przez [czat z salonem](lesson:chat-voi-salon).",
          ],
        },
        { note: "Jeśli rezerwowano już w VaraaAi i w kroku ze szczegółami wpisano imię i nazwisko, numer telefonu, e-mail i hasło, konto zostało utworzone właśnie wtedy. Nie musisz rejestrować się ponownie: po prostu zaloguj się tym e-mailem i hasłem.", kind: "info", title: "Rezerwowano już wcześniej?" },
      ],
    },
    {
      id: "sekcje-konta-po-zalogowaniu",
      title: "Sekcje konta po zalogowaniu",
      blocks: [
        { p: "Po zalogowaniu u góry strony widać twoje imię. Stuknij je, a otworzy się menu z sześcioma sekcjami. To droga do wszystkiego, co należy do ciebie w VaraaAi." },
        {
          table: {
            head: ["Sekcja", "Do czego służy"],
            rows: [
              ["My profile", "Zmiana zdjęcia, e-maila i hasła"],
              ["Moje rezerwacje", "Podgląd każdej wizyty, anulowanie jej i napisanie opinii po wizycie"],
              ["Karty lojalnościowe", "Karty lojalnościowe twoich stałych salonów, twoje punkty i kod QR"],
              ["Wiadomości", "Ponowne czytanie rozmów z salonami"],
              ["Obserwowane", "Salony, które wybrano do obserwowania"],
              ["Aktualności", "Nowe wpisy salonów, które obserwujesz"],
            ],
          },
        },
        { img: { src: img("khach-mo-tai-khoan-varaaai-tren-dien-thoai"), alt: "Blondynka w śliwkowej chuście siedzi przy kawiarnianym oknie i patrzy w telefon, obok filiżanka kawy", caption: "Każda część konta otwiera się na telefonie po jednym stuknięciu w twoje imię." } },
        { p: "Z tych sześciu warto raz otworzyć „My profile” zaraz po rejestracji, żeby sprawdzić, czy e-mail jest poprawny. Jeden błędny znak w adresie i nie dotrą do ciebie ani potwierdzenia rezerwacji, ani link do resetu hasła." },
      ],
    },
    {
      id: "wybor-e-maila-i-hasla-tak-zeby-uniknac-klopotow",
      title: "Wybór e-maila i hasła tak, żeby uniknąć kłopotów",
      blocks: [
        { p: "E-mail jest w koncie najważniejszy. Logujesz się nim, na niego przychodzą potwierdzenia rezerwacji, a gdy zapomnisz hasła, tam wysyłany jest link do resetu. Użyj adresu, który naprawdę czytasz na telefonie, a nie starej skrzynki, do której nigdy nie zaglądasz." },
        { p: "Hasło wpisujesz dwa razy, w polach „Hasło” i „Potwierdź hasło”. Oba wpisy muszą zgadzać się co do znaku, więc pisz powoli i uważaj na wielkie litery. Hasło używane tylko w VaraaAi, inne niż do poczty czy banku, to bezpieczny nawyk przy każdym koncie w sieci." },
        { note: "Pod koniec formularza pojawia się pytanie „How would you like to receive marketing messages?” z dwoma polami: „By email” i „By text message”. Zostaw zaznaczenie, jeśli chcesz słyszeć o ofertach salonów; jeśli nie, odznacz oba przed naciśnięciem „Utwórz konto”.", kind: "tip", title: "Oferty zależą od ciebie" },
      ],
    },
    {
      id: "typowe-sytuacje-przy-rejestracji-i-logowaniu",
      title: "Typowe sytuacje przy rejestracji i logowaniu",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Nie pamiętasz hasła", "Na stronie logowania naciśnij „Forgot password?”, wpisz e-mail i naciśnij „Send reset link”. Otwórz wiadomość i skorzystaj z niej, żeby wybrać nowe hasło"],
              ["E-mail z resetem nie dociera", "Sprawdź, czy wpisano ten sam e-mail, którym się rejestrowano, i zajrzyj do folderu ze spamem"],
              ["Otwarto stronę rejestracji, a konto już jest", "Naciśnij „Zaloguj się” w wierszu „Masz już konto?” pod przyciskiem „Utwórz konto”"],
              ["Otwarto stronę logowania, a konta jeszcze nie ma", "Naciśnij „Zarejestruj się” w wierszu „Nie masz konta?” pod przyciskiem „Zaloguj się”"],
              ["Chcesz zmienić e-mail lub hasło", "Zaloguj się, stuknij swoje imię u góry i otwórz „My profile”"],
              ["Chcesz zmienić zdjęcie", "Również w „My profile”"],
            ],
          },
        },
        { p: "Zakładanie nowego konta tylko dlatego, że zapomniano hasła, to jedyne rozwiązanie, którego trzeba unikać. Twoje rezerwacje, karty lojalnościowe i wiadomości z salonami należą do starego konta, więc reset jego hasła to najkrótsza droga powrotu." },
      ],
    },
    {
      id: "co-zrobic-po-rejestracji",
      title: "Co zrobić po rejestracji",
      blocks: [
        { p: "Zwykle najpierw zajmujesz miejsce w salonie. Otwórz [wyszukiwarkę salonów](/search), wybierz usługę i okolicę, a potem przejdź przez poradnik o [rezerwacji wizyty w salonie online](lesson:dat-lich-online). Skoro jesteś już w swoim koncie, na końcu nie musisz ponownie wpisywać danych osobowych." },
        { p: "Jeśli rezerwujesz często, [zainstaluj aplikację VaraaAi na telefonie](lesson:cai-app), żeby otwierała się prosto z ekranu głównego. Gdy masz już ulubiony salon, możesz [obserwować salon](lesson:theo-doi-salon), a jego nowe wpisy pojawią się w „Aktualnościach”." },
      ],
    },
  ],
  howTo: {
    title: "Jak założyć konto, zalogować się i zresetować hasło",
    id: "jak-zalozyc-konto-zalogowac-sie-i-zresetowac-haslo",
    after: "do-czego-sluzy-konto-w-varaaai",
    lead: "Pierwsze trzy kroki to rejestracja, którą robisz raz. Ostatnie trzy będziesz powtarzać: logowanie i reset hasła, gdy je zapomnisz.",
    steps: [
      {
        name: "Naciśnij „Załóż konto” w prawym górnym rogu",
        text: "Otwórz [varaaai.com](/) na telefonie lub komputerze. W prawym górnym rogu są dwa przyciski: „Zaloguj się” i „Załóż konto”. Naciśnij „Załóż konto”, a otworzy się strona „Utwórz konto”.",
        image: { src: shot("press-sign-up-top-right"), alt: "Strona VaraaAi na tablecie z przyciskiem Sign up zaznaczonym na złoto w prawym górnym rogu i formularzem Create your account poniżej (widok angielski)" },
      },
      {
        name: "Wypełnij swoje dane",
        text: "Wpisz „Imię i nazwisko”, „E-mail”, „Numer telefonu”, „Hasło” i „Potwierdź hasło”. Użyj e-maila, z którego naprawdę korzystasz, bo wysyłane są na niego potwierdzenia rezerwacji i linki do resetu hasła. Pole potwierdzenia musi dokładnie zgadzać się z hasłem.",
        image: { src: shot("create-your-account-form"), alt: "Formularz Create your account z polami Full name, Email, Phone number, Password i Confirm password (widok angielski)" },
      },
      {
        name: "Wybierz, jak chcesz słyszeć o ofertach, i naciśnij „Utwórz konto”",
        text: "Pod polami są dwie opcje: „By email” i „By text message”. Zaznacz, jak chcesz dostawać oferty, albo odznacz je, jeśli wolisz nie. Potem naciśnij „Utwórz konto”. Drobny druk pod spodem mówi, że kontynuując, akceptujesz Warunki korzystania i Politykę prywatności VaraaAi.",
        image: { src: shot("marketing-messages-and-create-account"), alt: "Koniec formularza rejestracji z polami By email i By text message zaznaczonymi na złoto nad przyciskiem Create account (widok angielski)" },
      },
      {
        name: "Logowanie przy kolejnych wizytach",
        text: "Następnym razem naciśnij „Zaloguj się” u góry. Na stronie „Zaloguj się do VaraaAi” wpisz „E-mail” i „Hasło”, którymi się rejestrowano, i naciśnij przycisk „Zaloguj się”. Gdy u góry pojawi się twoje imię, jesteś na swoim koncie.",
        image: { src: shot("sign-in-to-varaaai-email-password"), alt: "Strona Sign in to VaraaAi z polami Email i Password zaznaczonymi na złoto i przyciskiem Sign in poniżej (widok angielski)" },
      },
      {
        name: "Nie pamiętasz? Naciśnij „Forgot password?”",
        text: "Jeśli nie pamiętasz hasła, nie zgaduj w kółko. Tuż nad polem „Hasło” na stronie logowania jest link „Forgot password?”. Naciśnij go, żeby otworzyć stronę „Reset your password”.",
        image: { src: shot("forgot-password-link-on-sign-in"), alt: "Strona logowania VaraaAi z linkiem Forgot password zaznaczonym na złoto po prawej stronie etykiety Password (widok angielski)" },
      },
      {
        name: "Wyślij link do resetu i wybierz nowe hasło",
        text: "Wpisz e-mail konta w polu „Email” i naciśnij „Send reset link”. Otwórz skrzynkę, znajdź wiadomość, która właśnie przyszła, i wykonaj jej kroki, żeby wybrać nowe hasło. Potem wróć na stronę logowania i zaloguj się nowym.",
        image: { src: shot("reset-your-password-send-reset-link"), alt: "Strona Reset your password z polem Email i przyciskiem Send reset link zaznaczonymi na złoto (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Czy konto w VaraaAi coś kosztuje?",
      a: "Nie. Klienci zakładają konto i korzystają z VaraaAi całkowicie bezpłatnie. Płacisz tylko salonowi za zabieg, który masz wykonany.",
    },
    {
      q: "Czy muszę się zarejestrować, zanim zarezerwuję?",
      a: "Nie. Przy pierwszej rezerwacji w kroku ze szczegółami wpisujesz imię i nazwisko, numer telefonu, e-mail i hasło, a konto powstaje na miejscu. Wcześniejsza rejestracja tylko przyspiesza ten krok, bo jesteś już w swoim koncie.",
    },
    {
      q: "Jak zresetować zapomniane hasło do VaraaAi?",
      a: "Na stronie logowania naciśnij „Forgot password?”, wpisz e-mail konta i naciśnij „Send reset link”. VaraaAi wyśle link na ten e-mail; otwórz go i wykonaj kroki, żeby wybrać nowe hasło.",
    },
    {
      q: "Gdzie zmienić e-mail lub hasło?",
      a: "Zaloguj się, stuknij swoje imię u góry i wybierz „My profile”. Tam zmienisz zdjęcie, e-mail i hasło.",
    },
    {
      q: "Czy po rejestracji dostanę reklamy?",
      a: "To twój wybór. Formularz rejestracji pyta, czy chcesz wiadomości marketingowe „By email” czy „By text message”. Odznacz oba pola, jeśli nie chcesz żadnych.",
    },
    {
      q: "Gdzie są moje rezerwacje i karty lojalnościowe po zalogowaniu?",
      a: "Stuknij swoje imię u góry strony. Menu pokazuje „My profile”, „Moje rezerwacje”, „Karty lojalnościowe”, „Wiadomości”, „Obserwowane” i „Aktualności”. Wizyty są w drugiej sekcji, a karty w trzeciej.",
    },
  ],
  related: ["dat-lich-online", "cai-app", "lich-hen-cua-toi", "chat-voi-salon"],
};

export default article;
