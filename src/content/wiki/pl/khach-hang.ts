import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-hang/${name}.webp`;
const shot = (name: string) => `/wiki/khach-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "baza-klientow-salonu",
  lesson: "khach-hang",
  category: "salon",
  title: "Baza klientów salonu: grupy, prywatne notatki i historia każdego klienta w książce klientów VaraaAi",
  metaTitle: "Baza klientów salonu: książka klientów, VIP i notatki",
  metaDescription:
    "Jak używać książki klientów VaraaAi w salonie: czytaj kluczowe liczby, filtruj VIP-ów, stałych i nieobecnych klientów oraz pisz prywatne notatki o każdym.",
  keyword: "baza klientów salonu",
  keywords: [
    "baza klientów salonu kosmetycznego",
    "ewidencja klientów w salonie",
    "notatki o klientach, alergie i preferencje",
    "jak znaleźć klientów, którzy nie wrócili",
    "wskaźnik powrotów klientów w salonie",
    "historia wizyt klienta",
    "lista klientów salonu paznokci",
  ],
  excerpt: "Książka klientów buduje się sama z rezerwacji. Filtrujesz ją według sześciu grup, wysyłasz e-mail lub eksportujesz właściwą grupę i otwierasz profil każdego klienta z historią i notatkami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("hai-nguoi-phu-nu-om-chao-nhau-trong-salon"),
    alt: "Dwie uśmiechnięte kobiety witają się uściskiem w jasnym salonie, a za nimi dwie klientki siedzą na krzesłach z filiżankami kawy",
  },
  takeaways: [
    "Książka klientów **buduje się sama z rezerwacji salonu**. Nie musisz niczego wpisywać ręcznie.",
    "Kluczowe liczby u góry: klienci, nowi w ciągu 30 dni, **wskaźnik powrotów** i średnie wydatki na klienta.",
    "Sześć grup do filtrowania: „All”, „VIP”, „Regulars”, „New”, „Booked ahead” i „Haven't been back”.",
    "**„Private note”** jest tylko dla salonu. Klient nigdy jej nie widzi.",
    "Grupa „Haven't been back” razem z przyciskiem „Email this group” to najszybszy sposób na zaproszenie klientów, którzy dawno nie byli.",
  ],
  intro: [
    "Baza klientów salonu zaczyna się od trzech codziennych pytań: kim są twoi stali klienci, kto dawno nie wrócił i kto wydaje najwięcej. W małym salonie odpowiedzi zwykle są w głowie właściciela, a pamięci nie da się przekazać nowej stylistce. Książka klientów VaraaAi zapisuje te odpowiedzi na podstawie rezerwacji salonu.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Customer book”. Nauczysz się czytać liczby na górze strony, filtrować potrzebną grupę klientów, otwierać profil jednego klienta i decydować, co należy do prywatnej notatki.",
  ],
  sections: [
    {
      id: "baza-klientow-salonu-ktorej-nie-musisz-wpisywac",
      title: "Baza klientów salonu, której nie musisz wpisywać",
      blocks: [
        { p: "Papierowy zeszyt przy recepcji ma dwie słabości. Jest kompletny tylko wtedy, gdy ktoś znajdzie czas, żeby do niego pisać, i sam nie policzy, ile razy klient był. Własnoręcznie zrobiony arkusz jest lepszy, ale ktoś nadal musi go aktualizować po każdym dniu pracy." },
        { p: "Książka klientów w panelu firmy VaraaAi powstaje z rezerwacji. Każdy klient, który umówił się w salonie, znajduje się w niej, razem z tym, co zapisały jego rezerwacje. Twoje zadanie to utrzymywać kalendarz zgodny z tym, co się wydarzyło, jak opisuje poradnik o [terminarzu](lesson:lich-hen): gdy klient przychodzi, rezerwacja zostaje zakończona, a gdy anuluje, zostaje anulowana." },
        { p: "Linia pod tytułem strony mówi, do czego służy książka: żeby wiedzieć, kim są twoi klienci, jak często wracają, co lubią i kto dawno nie był." },
      ],
    },
    {
      id: "kluczowe-liczby-klienci-nowi-klienci-wskaznik-powrotow-i-sre",
      title: "Kluczowe liczby: klienci, nowi klienci, wskaźnik powrotów i średnie wydatki",
      blocks: [
        { p: "Na górze strony „Klienci” jest zestaw kafelków z liczbami. Dają szybki obraz tego, jak idzie salonowi, zanim spojrzysz na któregokolwiek klienta." },
        { img: { src: shot("customer-book-key-numbers"), alt: "Kafelki z liczbami książki klientów obwiedzione złotą ramką: Customers, New 30 days, Return rate, Avg. spend per customer i Haven't been back (widok angielski)", caption: "Kluczowe liczby znajdują się tuż pod tytułem „Your salon's customer book”." } },
        {
          table: {
            head: ["Liczba", "Co ci mówi"],
            rows: [
              ["„Klienci”", "Ile osób jest w książce salonu"],
              ["„New, 30 days”", "Ilu nowych klientów salon zyskał w ostatnich 30 dniach"],
              ["„Return rate”", "Czy klienci, którzy przyszli, wrócili"],
              ["Średnie wydatki na klienta", "Ile przeciętnie wydaje w salonie jeden klient"],
              ["„Haven't been back”", "Ilu klientów jest teraz w tej grupie"],
            ],
          },
        },
        { p: "Czytaj liczby razem. Wielu nowych klientów przy niskim wskaźniku powrotów oznacza, że salon przyciąga ludzi, ale jeszcze ich nie zatrzymuje, więc praca leży w doświadczeniu na fotelu lub w zapraszaniu klientów z powrotem. Dobry wskaźnik powrotów przy niewielu nowych klientach oznacza, że czas poświęcony na promocję się opłaci." },
      ],
    },
    {
      id: "szesc-grup-klientow-vip-stali-nowi-i-tacy-ktorzy-nie-wrocili",
      title: "Sześć grup klientów: VIP, stali, nowi i tacy, którzy nie wrócili",
      blocks: [
        { p: "Pod liczbami jest rząd przycisków grup. Stuknij grupę, a lista poniżej pokaże tylko klientów z niej. Każda grupa odpowiada na inne pytanie właściciela:" },
        {
          table: {
            head: ["Grupa", "Użyj jej, gdy chcesz"],
            rows: [
              ["„All”", "Zobaczyć całą książkę albo pobrać pełną listę"],
              ["„VIP”", "Poznać najważniejszych klientów, żeby zająć się nimi osobiście"],
              ["„Regulars”", "Wyłowić osoby, które przychodzą regularnie, czyli grupę wartą podziękowania i zatrzymania"],
              ["„New”", "Śledzić klientów, którzy przyszli pierwszy raz, i sprawdzać, czy umówią się drugi raz"],
              ["„Booked ahead”", "Zobaczyć z wyprzedzeniem, kto wkrótce przyjdzie"],
              ["„Haven't been back”", "Znaleźć klientów, którzy się oddalili, i zaprosić ich z powrotem"],
            ],
          },
        },
        { p: "Lekcja nie mówi, ile wizyt ani jakie wydatki wpisują klienta do „VIP” czy „Regulars”. Nikogo nie przypisujesz ręcznie: książka powstaje z rezerwacji, a mała liczba przy nazwie grupy pokazuje, ilu klientów ma ona teraz." },
        { p: "Gdy szukasz konkretnej osoby, pole wyszukiwania jest szybsze niż filtrowanie. Wpisz imię i nazwisko klienta, e-mail lub numer telefonu." },
        { img: { src: shot("search-customers-by-name-email-or-phone"), alt: "Pole wyszukiwania Search by name, email or phone obwiedzione złotą ramką pod przyciskami grup All, VIP i Regulars, a pod nim przyciski Export i Email (widok angielski)", caption: "Gdy klient dzwoni, wpisz tutaj jego imię i nazwisko lub numer, żeby znaleźć jego profil." } },
      ],
    },
    {
      id: "notatki-o-klientach-co-wpisac-w-private-note",
      title: "Notatki o klientach: co wpisać w „Private note”",
      blocks: [
        { p: "Profil każdego klienta ma jasnożółte pole „Private note”. Linia tuż pod tytułem jasno określa zasadę: widzi je tylko twój salon, nigdy klient. To pole zamienia listę nazwisk w zapis, który przydaje się osobie wykonującej zabieg." },
        { p: "Lekcja podpowiada trzy rodzaje informacji: alergie, preferencje i nawyki rezerwacyjne. Przykładowy tekst w pustym polu brzmi jak prawdziwa notatka: uczulenie na aceton, uwielbia nude, zwykle rezerwuje w sobotnie popołudnia." },
        {
          ul: [
            "**Alergie i rzeczy do unikania.** To najważniejszy rodzaj notatek, bo chroni klienta podczas następnej wizyty, nawet jeśli wykonuje ją inna stylistka. Poradnik o [alergii na lakier hybrydowy, klej do rzęs i farbę do włosów](lesson:di-ung-hoa-chat) wyjaśnia, dlaczego trzeba to zapisać.",
            "**Preferencje.** Kolor, który zwykle wybiera, ulubiony kształt paznokci, skręt rzęs, jaki lubi, napój, który woli. Klienci zauważają, że ktoś ich pamięta i nie muszą się powtarzać.",
            "**Nawyki rezerwacyjne.** Na przykład klient, który jest wolny tylko w weekendy. Wiedząc to, możesz zarezerwować dla niego ten termin albo wysłać zaproszenie we właściwym momencie.",
          ],
        },
        { note: "Pisz krótkie, rzeczowe notatki, jakby nowa koleżanka lub nowy kolega miał je przeczytać w dziesięć sekund, zanim klient usiądzie. Unikaj osobistych opinii o kliencie: notatka służy temu, żeby lepiej go obsłużyć.", kind: "tip", title: "Pisz dla następnej osoby w zespole" },
      ],
    },
    {
      id: "znajdz-klientow-ktorzy-nie-wrocili-i-zapros-ich-ponownie",
      title: "Znajdź klientów, którzy nie wrócili, i zaproś ich ponownie",
      blocks: [
        { p: "Zatrzymanie dotychczasowego klienta zwykle jest łatwiejsze niż znalezienie nowego, bo zna już drogę do twoich drzwi i był zadowolony. Grupa „Haven't been back” zbiera tych ludzi za ciebie." },
        { p: "Tuż pod polem wyszukiwania są dwa przyciski, które oba działają na **grupę, którą aktualnie oglądasz**:" },
        {
          ul: [
            "**„Export to Excel (CSV)”** pobiera listę oglądanej grupy. Plik omawia poradnik o [eksporcie przychodów i list klientów do Excela](lesson:xuat-excel).",
            "**„Email this group”** wysyła ofertę dokładnie do tej grupy. Pisanie wiadomości omawia poradnik o [e-mailach promocyjnych](lesson:email-marketing).",
          ],
        },
        { img: { src: shot("email-this-group-button"), alt: "Złoty przycisk Email this group obwiedziony złotą ramką, pod przyciskiem Export to Excel (CSV) i nad listą klientów (widok angielski)", caption: "Najpierw wybierz grupę, a potem naciśnij „Email this group”." } },
        { p: "Oferta na powrót pasuje tylko do osób, które się oddaliły. Wyślij ją do całej książki, a klient, który był w zeszłym tygodniu, też ją dostanie i może się zastanawiać, po co płacił pełną cenę. Dlatego wybierz grupę, zanim naciśniesz przycisk. Żeby dać klientom stały powód do powrotu, zobacz poradnik o [karcie lojalnościowej](lesson:the-tich-diem)." },
      ],
    },
    {
      id: "codzienne-sytuacje-z-ksiazka-klientow",
      title: "Codzienne sytuacje z książką klientów",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Klient dzwoni, a ty nie pamiętasz, co miał ostatnio", "Wpisz jego imię i nazwisko lub numer w polu wyszukiwania, otwórz profil i sprawdź „Favourite service” i „Booking history”"],
              ["Nowa stylistka ma przyjąć stałego klienta", "Otwórz profil klienta i przeczytaj „Private note” i „Usual staff” przed jego przyjściem"],
              ["Chcesz wysłać ofertę, ale boisz się dotrzeć do niewłaściwych osób", "Najpierw stuknij właściwą grupę, sprawdź listę poniżej, a potem naciśnij „Email this group”"],
              ["W książce jest jeszcze mało klientów", "Zapełnia się wraz z rezerwacjami. Wprowadź wizyty salonu do systemu, a książka rośnie sama"],
            ],
          },
        },
        { p: "Książka klientów nie zastępuje rozpoznawania twarzy i pytania klientów, jak się mają. Pozwala całemu salonowi pamiętać te same rzeczy i utrzymuje tę wiedzę na miejscu, gdy stylistka odchodzi albo salon jest tak zajęty, że właściciel nie stoi już przy recepcji." },
      ],
    },
  ],
  howTo: {
    title: "Jak korzystać z książki klientów do prowadzenia bazy klientów salonu krok po kroku",
    id: "jak-korzystac-z-ksiazki-klientow-do-prowadzenia-bazy-kliento",
    after: "kluczowe-liczby-klienci-nowi-klienci-wskaznik-powrotow-i-sre",
    lead: "Siedem kroków prowadzi od góry do dołu strony „Klienci”, a potem do profilu jednego klienta.",
    steps: [
      {
        name: "Otwórz „Klienci”",
        text: "W panelu firmy stuknij „Klienci” w menu. Otworzy się strona „Your salon's customer book” z kluczowymi liczbami u góry: klienci, nowi w ciągu 30 dni, wskaźnik powrotów i średnie wydatki na klienta.",
        image: { src: shot("open-customers-your-salons-customer-book"), alt: "Menu panelu firmy z zakładką Customers obwiedzioną złotą ramką, a pod nim nagłówek Your salon's customer book z pierwszymi kafelkami z liczbami (widok angielski)" },
      },
      {
        name: "Filtruj według grupy lub wyszukaj jednego klienta",
        text: "Stuknij jedną z grup „All”, „VIP”, „Regulars”, „New”, „Booked ahead” lub „Haven't been back”, żeby przefiltrować listę. Żeby znaleźć jedną osobę, wpisz jej imię i nazwisko, e-mail lub numer telefonu w polu wyszukiwania.",
        image: { src: shot("filter-customers-by-group-all-vip-regulars"), alt: "Przyciski grup All, VIP i Regulars obwiedzione złotą ramką, z zaznaczoną grupą All i liczbą 4, nad polem wyszukiwania i listą klientów (widok angielski)" },
      },
      {
        name: "Eksportuj lub wyślij e-mail do oglądanej grupy",
        text: "Naciśnij „Export to Excel (CSV)”, żeby pobrać listę grupy widocznej na ekranie. Naciśnij „Email this group”, gdy chcesz wysłać ofertę do tej grupy. Oba przyciski działają na wybraną grupę, więc najpierw przefiltruj.",
      },
      {
        name: "Stuknij klienta, żeby otworzyć jego profil",
        text: "Na liście stuknij wiersz klienta. Każdy wiersz pokazuje już imię i nazwisko, numer telefonu lub e-mail, liczbę wizyt i wydaną kwotę. Pełny profil otwiera się po stuknięciu.",
        image: { src: shot("tap-a-customer-to-open-profile"), alt: "Lista klientów z wierszem Anny Müller obwiedzionym złotą ramką, przy każdym kliencie numer telefonu, liczba wizyt i wydana kwota (widok angielski)" },
      },
      {
        name: "Przeczytaj liczby w profilu",
        text: "Profil zaczyna się od imienia i nazwiska klienta oraz numeru telefonu, a potem kafelki z liczbami, w tym „Completed visits” i „Suma wydatków”. Niżej są „Favourite service” i „Usual staff”. Przeczytaj to przed przyjściem klienta, żeby wiedzieć, co zwykle robi i z kim.",
        image: { src: shot("customer-profile-completed-visits-total-spent"), alt: "Profil Anny Müller z kafelkami Completed visits, Total spent, Average per visit i Cancelled or no-show obwiedzionymi złotą ramką oraz ulubioną usługą i stałą osobą z personelu poniżej (widok angielski)" },
      },
      {
        name: "Napisz „Private note”",
        text: "Przewiń do „Private note” i napisz, co cały salon ma pamiętać o tym kliencie, na przykład alergię lub ulubiony kolor. Tę notatkę widzi tylko salon. Klient nigdy jej nie widzi.",
        image: { src: shot("private-note-only-your-salon-sees"), alt: "Jasnożółte pole Private note obwiedzione złotą ramką w profilu klienta, z przykładowym tekstem o uczuleniu na aceton i kolorach nude oraz historią rezerwacji poniżej (widok angielski)" },
      },
      {
        name: "Sprawdź „Booking history”",
        text: "Na dole profilu jest „Booking history” klienta. Każda rezerwacja pokazuje usługę, datę, osobę z personelu i kwotę. Gdy klient prosi o dokładnie to samo co ostatnio, odpowiedź jest tutaj.",
        image: { src: shot("customer-booking-history"), alt: "Sekcja Booking history obwiedziona złotą ramką w profilu klienta, z zakończoną rezerwacją Classic lashes za 80,00 € u Sofii (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Czy muszę wpisywać listę klientów do książki klientów?",
      a: "Nie. Książka klientów VaraaAi buduje się sama z rezerwacji salonu. Każdy klient, który ma rezerwację w salonie, pojawia się w niej bez ręcznego wprowadzania.",
    },
    {
      q: "Czy klienci widzą notatki, które salon o nich pisze?",
      a: "Nie. „Private note” widzi tylko salon, nigdy klient. Używaj jej do alergii, preferencji i nawyków rezerwacyjnych.",
    },
    {
      q: "Jak znaleźć klientów, którzy dawno nie wrócili?",
      a: "Na stronie „Klienci” stuknij grupę „Haven't been back”. Lista pokazuje wtedy tylko klientów, którzy się oddalili. Naciśnij „Email this group”, żeby wysłać im ofertę z zaproszeniem do powrotu.",
    },
    {
      q: "Jakie grupy klientów ma książka klientów?",
      a: "Jest ich sześć: „All”, „VIP”, „Regulars”, „New”, „Booked ahead” i „Haven't been back”. Stuknij grupę, żeby przefiltrować listę klientów.",
    },
    {
      q: "Co pokazuje profil klienta?",
      a: "Pokazuje zakończone wizyty, łączną wydaną kwotę, ulubioną usługę i stałą osobę z personelu. Niżej są „Private note” salonu i „Booking history” klienta.",
    },
    {
      q: "Jak pobrać listę klientów salonu?",
      a: "Wybierz grupę, którą chcesz, i naciśnij „Export to Excel (CSV)”. Plik zawiera oglądaną grupę, więc wybierz „All”, jeśli chcesz pełną listę.",
    },
  ],
  related: ["xuat-excel", "lich-hen", "email-marketing", "the-tich-diem"],
};

export default article;
