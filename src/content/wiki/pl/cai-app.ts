import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cai-app/${name}.webp`;
const shot = (name: string) => `/wiki/cai-app/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "aplikacja-do-rezerwacji-wizyt-w-salonie",
  lesson: "cai-app",
  category: "booking",
  title: "Jak zainstalować aplikację do rezerwacji wizyt w salonie na Androidzie, iPhonie i komputerze: aplikacja VaraaAi",
  metaTitle: "Aplikacja do rezerwacji wizyt w salonie: VaraaAi na telefon",
  metaDescription:
    "Jak zainstalować aplikację VaraaAi na ekranie głównym: jeden przycisk na Androidzie i komputerze, Safari na iPhonie. Za darmo, bez Google Play i App Store.",
  keyword: "aplikacja do rezerwacji wizyt w salonie",
  keywords: [
    "zainstaluj aplikację VaraaAi",
    "dodaj do ekranu początkowego na iPhonie",
    "instalacja aplikacji bez Google Play",
    "darmowa aplikacja do rezerwacji w salonie",
    "VaraaAi na komputer",
    "aplikacja do zapisów na paznokcie",
  ],
  excerpt: "Umieść VaraaAi na ekranie głównym jednym dotknięciem na Androidzie i komputerze albo kilkoma na iPhonie. Za darmo i bez sklepu z aplikacjami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-mo-app-varaaai-tren-dien-thoai-o-quan-ca-phe"),
    alt: "Blondynka w śliwkowej chuście siedzi przy kawiarnianym oknie i trzyma telefon w obu dłoniach, obok filiżanka kawy",
  },
  takeaways: [
    "Aplikację VaraaAi instalujesz **prosto z przeglądarki** na stronie varaaai.com/app. Nie potrzebujesz Google Play ani App Store, a aplikacja jest darmowa.",
    "**Android i komputer:** otwórz stronę w Chrome, Edge lub Samsung Internet, naciśnij „Install the app”, a potem „Zainstaluj”.",
    "**iPhone i iPad:** otwórz stronę w Safari, stuknij przycisk Udostępnij, wybierz „Do ekranu początkowego” i stuknij „Dodaj”.",
    "Aplikacja aktualizuje się razem ze stroną, więc nigdy nie ma nowej wersji do pobrania.",
    "Nie musisz pamiętać adresu: na dole każdej strony VaraaAi są przyciski instalacji na Androida, iPhone'a i komputer.",
  ],
  intro: [
    "Jeśli często rezerwujesz paznokcie, strzyżenie lub rzęsy online, warto mieć na telefonie aplikację do rezerwacji wizyt w salonie: nie musisz otwierać przeglądarki ani wpisywać adresu. W VaraaAi wystarczy jedno dotknięcie na Androidzie, kilka na iPhonie i żaden sklep z aplikacjami.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Install the VaraaAi app”. Dowiesz się, której przeglądarki użyć na jakim urządzeniu, jakie przyciski nacisnąć i co zrobić, gdy przycisk instalacji się nie pojawia.",
  ],
  sections: [
    {
      id: "czym-jest-aplikacja-varaaai-i-po-co-ja-instalowac",
      title: "Czym jest aplikacja VaraaAi i po co ją instalować",
      blocks: [
        { p: "Aplikacja VaraaAi to sama strona varaaai.com umieszczona na ekranie głównym telefonu z własną ikoną, dzięki czemu otwiera się jak każda inna aplikacja. Skoro instaluje się prosto z przeglądarki, nie znajdziesz jej w Google Play ani w App Store i nie potrzebujesz konta w żadnym sklepie." },
        { p: "Strona instalacji podaje cztery powody, wszystkie dla osób, które rezerwują regularnie:" },
        {
          ul: [
            "**Rezerwacja w kilka sekund:** po otwarciu aplikacji od razu widzisz swoje salony, wybierasz godzinę i rezerwujesz bez wpisywania adresu.",
            "**Przypomnienia o wizytach:** przypomnienia, potwierdzenia i zmiany od salonu dostajesz prosto na telefon.",
            "**Oferty od salonów, które obserwujesz:** promocje, nowe stylizacje i nowości pojawiają się w twoich aktualnościach.",
            "**Zawsze aktualna wersja:** aplikacja aktualizuje się razem ze stroną, więc nie pobierasz niczego ponownie i nie zajmuje miejsca w pamięci.",
          ],
        },
        { img: { src: shot("why-install-the-app"), alt: "Sekcja Why install the app na tablecie z kartami Book in seconds i Appointment reminders (widok angielski)", caption: "„Why install the app?” na stronie instalacji VaraaAi (widok angielski)." } },
        { p: "Bez aplikacji nadal możesz [zarezerwować wizytę w salonie online](lesson:dat-lich-online) w przeglądarce, jak zwykle. Aplikacja tylko skraca drogę: jedno dotknięcie ikony zamiast otwierania przeglądarki, wpisywania adresu i czekania na stronę." },
      ],
    },
    {
      id: "wybierz-odpowiednia-przegladarke-do-swojego-urzadzenia",
      title: "Wybierz odpowiednią przeglądarkę do swojego urządzenia",
      blocks: [
        { p: "Jedyne, co trzeba zrobić dobrze, to otworzyć stronę instalacji we właściwej przeglądarce. Większość przypadków „nie widzę przycisku instalacji” wynika z otwarcia strony w innej przeglądarce niż ta, którą podaje instrukcja." },
        {
          table: {
            head: ["Urządzenie", "Przeglądarka", "Co nacisnąć"],
            rows: [
              ["Telefon z Androidem", "Chrome, Edge lub Samsung Internet", "„Install the app”, a potem „Zainstaluj”"],
              ["Komputer", "Chrome lub Edge", "„Install the app”, a potem „Zainstaluj”"],
              ["iPhone i iPad", "Safari", "Przycisk Udostępnij, „Do ekranu początkowego”, a potem „Dodaj”"],
            ],
          },
        },
        { note: "Jeśli klikniesz link VaraaAi w komunikatorze lub aplikacji społecznościowej, strona często otwiera się we wbudowanej przeglądarce tej aplikacji. Zanim zaczniesz instalację, otwórz varaaai.com/app jeszcze raz: w Safari na iPhonie albo w Chrome na Androidzie.", kind: "tip", title: "Link otwarty z innej aplikacji" },
      ],
    },
    {
      id: "nie-pamietasz-adresu-strony-instalacji",
      title: "Nie pamiętasz adresu strony instalacji?",
      blocks: [
        { p: "Nie musisz znać na pamięć adresu varaaai.com/app. Przewiń dowolną stronę VaraaAi na sam dół, a znajdziesz pole „Pobierz aplikację VaraaAi” z trzema przyciskami: instalacja na Androidzie, na iPhonie i na komputerze („Zainstaluj na”). Naciśnij ten, który pasuje do twojego urządzenia, i zacznij od razu, bez wracania na stronę główną i szukania w menu." },
        { img: { src: shot("install-buttons-at-bottom-of-every-page"), alt: "Pole Get the VaraaAi app na dole strony z trzema ciemnymi przyciskami instalacji na Androida, iPhone'a i komputer (widok angielski)", caption: "Trzy przyciski instalacji są na dole każdej strony VaraaAi (widok angielski)." } },
        { p: "Na stronie instalacji jest też kod QR pod napisem „On a computer?”. Jeśli oglądasz VaraaAi na komputerze, ale chcesz mieć aplikację w telefonie, zeskanuj kod aparatem telefonu: strona instalacji otworzy się od razu na telefonie, bez przepisywania adresu." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-instalacji-aplikacji-varaaai",
      title: "Typowe sytuacje przy instalacji aplikacji VaraaAi",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Szukasz w Google Play lub App Store i nic nie znajdujesz", "Aplikacji nie ma w sklepach. Otwórz varaaai.com/app w przeglądarce i zainstaluj ją stamtąd"],
              ["Android: nacisnęło się „Install the app”, ale przeglądarka o nic nie pyta", "Sprawdź, czy jesteś w Chrome, Edge lub Samsung Internet. Jeśli nie, otwórz stronę ponownie w jednej z tych trzech"],
              ["iPhone: brakuje opcji „Do ekranu początkowego”", "Sprawdź, czy jesteś w Safari, a potem przewiń w dół arkusz Udostępnij: opcja jest pod pierwszym rzędem wyborów"],
              ["Nie wiesz, który przycisk to Udostępnij", "To kwadrat ze strzałką w górę, na dole ekranu Safari"],
              ["Chcesz mieć aplikację na komputerze w domu lub przy recepcji", "Otwórz varaaai.com/app w Chrome lub Edge i wykonaj kroki jak dla Androida"],
              ["Aplikacja jest zainstalowana, ale nie możesz jej znaleźć", "Poszukaj ikony VaraaAi na ekranie głównym telefonu"],
            ],
          },
        },
      ],
    },
    {
      id: "korzystanie-z-aplikacji-po-instalacji",
      title: "Korzystanie z aplikacji po instalacji",
      blocks: [
        { p: "Stuknij ikonę VaraaAi na ekranie głównym, a aplikacja otworzy się z tym wszystkim, co znasz ze strony. Jeśli nie masz jeszcze konta, [załóż konto i zaloguj się](lesson:tai-khoan) jednorazowo, żeby twoje rezerwacje, karty lojalnościowe i wiadomości z salonami były zawsze przy tobie." },
        { p: "Odtąd najczęściej będziesz w aplikacji robić dwie rzeczy: rezerwować wizytę w ulubionym salonie i otwierać [Moje rezerwacje](lesson:lich-hen-cua-toi), żeby sprawdzić godzinę. Jeśli [obserwujesz salon](lesson:theo-doi-salon), jego oferty i nowe stylizacje czekają w aktualnościach, ilekroć otworzysz aplikację." },
        { note: "Prowadzisz salon? Twoi klienci instalują aplikację dokładnie według kroków z tego poradnika. Zobacz [VaraaAi dla salonów](/business), żeby bezpłatnie umieścić swój salon na VaraaAi.", kind: "info", title: "Dla właścicieli salonów" },
      ],
    },
  ],
  howTo: {
    title: "Jak zainstalować aplikację do rezerwacji wizyt VaraaAi",
    id: "jak-zainstalowac-aplikacje-do-rezerwacji-wizyt-varaaai",
    after: "wybierz-odpowiednia-przegladarke-do-swojego-urzadzenia",
    lead: "Pierwsze dwa kroki dotyczą Androida i komputera, kolejne dwa iPhone'a i iPada. Wykonaj tylko część odpowiednią dla twojego urządzenia.",
    steps: [
      {
        name: "Android i komputer: otwórz stronę instalacji",
        text: "Otwórz [varaaai.com/app](/app) w Chrome, Edge lub Samsung Internet. Sekcja „Install in 3 steps” podaje dokładną kolejność dla każdego rodzaju urządzenia, więc możesz czytać i naciskać jednocześnie.",
        image: { src: shot("install-in-3-steps-android-and-computer"), alt: "Sekcja Install in 3 steps na stronie instalacji z instrukcją dla Androida i komputera zaznaczoną na złoto (widok angielski)" },
      },
      {
        name: "Naciśnij „Install the app”, a potem wybierz „Zainstaluj”",
        text: "Naciśnij przycisk „Install the app” u góry strony. Przeglądarka poprosi o potwierdzenie: wybierz „Zainstaluj”. Ikona VaraaAi od razu pojawi się na ekranie głównym i na Androidzie oraz komputerze to już wszystko.",
        image: { src: shot("press-install-the-app-android"), alt: "Strona Install the VaraaAi app na tablecie z przyciskiem Install the app zaznaczonym na złoto (widok angielski)" },
      },
      {
        name: "iPhone i iPad: otwórz stronę w Safari i stuknij Udostępnij",
        text: "Otwórz [varaaai.com/app](/app) w Safari. Stuknij przycisk Udostępnij, czyli kwadrat ze strzałką w górę na dole ekranu. Od dołu wysunie się arkusz z opcjami.",
        image: { src: shot("iphone-tap-share-button-safari"), alt: "Instrukcja dla iPhone'a i iPada na stronie instalacji z wierszem o stuknięciu przycisku Udostępnij zaznaczonym na złoto (widok angielski)" },
      },
      {
        name: "Wybierz „Do ekranu początkowego”, a potem stuknij „Dodaj”",
        text: "Przewiń arkusz w dół, aż zobaczysz „Do ekranu początkowego”, i stuknij tę opcję. Potwierdź przyciskiem „Dodaj”. Ikona VaraaAi jest teraz na ekranie głównym jak każda inna aplikacja.",
        image: { src: shot("iphone-add-to-home-screen"), alt: "Instrukcja dla iPhone'a i iPada z wierszem Choose Add to Home Screen, then tap Add zaznaczonym na złoto (widok angielski)" },
      },
      {
        name: "Otwórz aplikację z ekranu głównego",
        text: "Znajdź ikonę VaraaAi na ekranie głównym i stuknij ją. Odtąd wchodzisz do VaraaAi bez przeglądarki, a rezerwacja jest o kilka dotknięć stąd.",
      },
    ],
  },
  faq: [
    {
      q: "Czy aplikacja VaraaAi jest darmowa?",
      a: "Tak. Aplikacja VaraaAi jest darmowa i instaluje się prosto ze strony varaaai.com/app. Dla klientów darmowe jest też szukanie salonów i rezerwowanie w VaraaAi.",
    },
    {
      q: "Dlaczego nie mogę znaleźć VaraaAi w Google Play ani w App Store?",
      a: "Bo aplikacja nie jest publikowana w sklepach. Instalujesz ją z przeglądarki: otwórz varaaai.com/app i na Androidzie oraz komputerze naciśnij „Install the app”, a na iPhonie użyj przycisku Udostępnij w Safari.",
    },
    {
      q: "Jak zainstalować aplikację VaraaAi na iPhonie?",
      a: "Otwórz varaaai.com/app w Safari. Stuknij przycisk Udostępnij, czyli kwadrat ze strzałką w górę na dole ekranu, przewiń w dół do „Do ekranu początkowego” i stuknij „Dodaj”.",
    },
    {
      q: "Czy aplikację trzeba aktualizować i czy zajmuje miejsce w pamięci?",
      a: "Aplikacja aktualizuje się razem ze stroną, więc zawsze masz najnowszą wersję i niczego nie pobierasz ponownie. Według strony instalacji VaraaAi nie zajmuje miejsca w pamięci.",
    },
    {
      q: "Czy mogę rezerwować bez instalowania aplikacji?",
      a: "Tak. Rezerwujesz na varaaai.com w dowolnej przeglądarce, jak zwykle. Aplikacja po prostu szybciej otwiera się z ekranu głównego i przynosi na telefon przypomnienia o wizytach.",
    },
    {
      q: "Czy mogę zainstalować aplikację VaraaAi na komputerze?",
      a: "Tak. Otwórz varaaai.com/app w Chrome lub Edge na komputerze, naciśnij „Install the app” i wybierz „Zainstaluj”, gdy przeglądarka o to zapyta, tak samo jak na Androidzie.",
    },
  ],
  related: ["dat-lich-online", "tai-khoan", "lich-hen-cua-toi", "theo-doi-salon"],
};

export default article;
