import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chi-nhanh/${name}.webp`;
const shot = (name: string) => `/wiki/chi-nhanh/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "zarzadzanie-kilkoma-salonami",
  lesson: "chi-nhanh",
  category: "salon",
  title: "Zarządzanie kilkoma salonami: jak dodać nowy oddział i używać jednego linku rezerwacji dla całej sieci",
  metaTitle: "Zarządzanie kilkoma salonami na jednym koncie VaraaAi",
  metaDescription:
    "Jak prowadzić sieć salonów w VaraaAi: dodaj oddział w ustawieniach, ustaw usługi i personel, przełączaj lokalizacje i udostępniaj wspólną stronę rezerwacji.",
  keyword: "zarządzanie kilkoma salonami",
  keywords: [
    "zarządzanie salonem z kilkoma oddziałami",
    "otwarcie drugiego salonu paznokci",
    "program dla sieci salonów",
    "dodać oddział w VaraaAi",
    "jedna strona rezerwacji dla sieci salonów",
    "kilka lokalizacji na jednym koncie",
  ],
  excerpt: "Wszystkie oddziały działają na jednym koncie, a każda lokalizacja ma własną stronę rezerwacji, kalendarz i personel. Przełączenie między nimi to jedno stuknięcie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-toc-cho-khach-tai-chi-nhanh-moi"),
    alt: "Stylistka w kremowej marynarce szczotkuje włosy blondynce siedzącej w fioletowym aksamitnym fotelu, w pomieszczeniu z trzema lustrami w złoconych ramach",
  },
  takeaways: [
    "Otwarcie kolejnej lokalizacji **nie wymaga nowego konta**: każdy oddział działa na tym samym koncie.",
    "Dodajesz go w **„Ustawienia”, w sekcji „Branches”, przyciskiem „Dodaj oddział”**, wypełniasz dane i naciskasz „Wyślij zgłoszenie”.",
    "Każdy oddział ma **własną stronę rezerwacji, kalendarz i personel**, więc liczby z różnych lokalizacji się nie mieszają.",
    "Gdy masz co najmniej dwa oddziały, u góry panelu pojawia się wybór **„Oddział”**, którym przełączasz się między lokalizacjami.",
    "**Wspólna strona rezerwacji sieci** to jeden link dla wszystkich: klient wybiera oddział, a potem rezerwuje.",
  ],
  intro: [
    "Zarządzanie kilkoma salonami zaczyna się w dniu, w którym podpisujesz umowę najmu drugiego lokalu. Od tej chwili jeden kalendarz przestaje wystarczać: dwa adresy, dwa zespoły, dwa komplety godzin otwarcia i klienci, którzy muszą mieć pewność, do której lokalizacji się umawiają.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Several branches”. Dodasz nowy oddział do konta, z którego już korzystasz, dowiesz się, co trzeba ustawić od nowa dla tej lokalizacji, jak przełączać się między salonami w trakcie pracy i kiedy wysłać klientom jeden wspólny link dla całej sieci.",
  ],
  sections: [
    {
      id: "dlaczego-zarzadzanie-kilkoma-salonami-wymaga-rozdzielenia-lo",
      title: "Dlaczego zarządzanie kilkoma salonami wymaga rozdzielenia lokalizacji",
      blocks: [
        { p: "Wielu właścicieli po otwarciu drugiego salonu wpada w ten sam nawyk: wpisuje wszystko do jednego kalendarza, a przed nazwiskiem klienta dopisuje skrót lokalizacji. To szybko przestaje działać. Klient umawia się w jednym salonie, a przychodzi do drugiego. Pracownicy z obu miejsc trafiają na jedną listę. Na koniec miesiąca nie wiadomo, która lokalizacja zarabia." },
        { p: "VaraaAi robi to odwrotnie: jedno konto, wiele oddziałów, a każdy oddział to pełnoprawny salon. Każda lokalizacja ma własną stronę rezerwacji, kalendarz i personel. Kalendarz i liczby każdej lokalizacji pozostają oddzielne, a logujesz się nadal tylko raz." },
        { img: { src: img("tho-cat-toc-nam-tai-co-so-thu-hai"), alt: "Brodaty barber w ciemnozielonej kamizelce strzyże klienta siedzącego w brązowym skórzanym fotelu przy dużym oknie", caption: "Każda lokalizacja ma własny zespół i własnych klientów, więc potrzebuje też własnego kalendarza." } },
        { p: "Rozdzielenie lokalizacji pomaga także klientom. Osoba mieszkająca blisko nowego salonu musi zobaczyć tylko jego wolne terminy i jego zespół. Nie musi przeglądać listy pracowników z drugiego końca miasta." },
      ],
    },
    {
      id: "co-przygotowac-przed-dodaniem-nowego-oddzialu",
      title: "Co przygotować przed dodaniem nowego oddziału",
      blocks: [
        { p: "Formularz nowego oddziału pyta o te same dane, co [rejestracja pierwszego salonu](lesson:dang-ky-salon). Jeśli przygotujesz poniższe rzeczy, wypełnisz go za jednym razem:" },
        {
          ul: [
            "**Nazwa oddziału.** Po nazwie salonu dopisz dzielnicę lub nazwę ulicy, żeby klienci odróżniali obie lokalizacje już po samej nazwie.",
            "**Krótki opis** nowej lokalizacji.",
            "**Główna kategoria usług** tej lokalizacji. Dwa salony nie muszą oferować tych samych usług.",
            "**Pełny adres, kraj i miasto.**",
            "**Własny numer telefonu nowej lokalizacji**, żeby klienci dzwonili tam, dokąd faktycznie idą.",
          ],
        },
        { note: "Notatka pod polem „Kraj” wyjaśnia, że kraj ustawia strefę czasową salonu, którą możesz później zmienić w ustawieniach. Jeśli nowy oddział leży w innym kraju niż pierwszy, wybierz kraj tego oddziału, żeby godziny wizyt zgadzały się z czasem lokalnym.", kind: "info", title: "Pole „Kraj” i strefy czasowe" },
      ],
    },
    {
      id: "co-jest-oddzielne-a-co-wspolne-dla-oddzialow",
      title: "Co jest oddzielne, a co wspólne dla oddziałów",
      blocks: [
        { p: "Zrozumienie tej granicy, zanim zaczniesz, oszczędzi ci zmieniania rzeczy w złym miejscu." },
        {
          table: {
            head: ["Element", "Oddzielny czy wspólny", "Co to oznacza"],
            rows: [
              ["Konto do logowania", "Wspólne", "Jedno logowanie, a ty widzisz wszystkie swoje lokalizacje"],
              ["Strona rezerwacji", "Oddzielna dla każdego oddziału", "Każda lokalizacja ma własną stronę, którą wysyłasz klientom"],
              ["Kalendarz", "Oddzielny dla każdego oddziału", "Rezerwacje z jednej lokalizacji nie pojawiają się w drugiej"],
              ["Personel", "Oddzielny dla każdego oddziału", "Klienci widzą tylko zespół lokalizacji, w której rezerwują"],
              ["Wspólna strona rezerwacji sieci", "Wspólna", "Jeden link dla całej sieci, klient najpierw wybiera oddział"],
            ],
          },
        },
        { p: "Ponieważ kalendarze i personel są oddzielne, każda liczba w panelu dotyczy aktualnie wybranej lokalizacji. W sekcji „Branches” ta lokalizacja ma oznaczenie „Viewing”. Wyrób sobie nawyk zerkania na tę plakietkę, zanim zmienisz cenę lub godziny otwarcia." },
      ],
    },
    {
      id: "konfiguracja-nowego-oddzialu-uslugi-personel-i-godziny-otwar",
      title: "Konfiguracja nowego oddziału: usługi, personel i godziny otwarcia",
      blocks: [
        { p: "Po naciśnięciu „Wyślij zgłoszenie” nowy oddział ma własną stronę rezerwacji, ale jest ona pusta. Lekcja wymienia trzy rzeczy do dodania dla tego oddziału, tak samo jak przy pierwszym salonie:" },
        {
          ol: [
            "[Usługi i ceny](lesson:dich-vu). Nowa lokalizacja może mieć krótszą ofertę lub inne ceny, więc wpisz to, co naprawdę tam oferujesz.",
            "[Personel](lesson:nhan-vien) pracujący w nowej lokalizacji, razem z usługami, które wykonuje każda osoba.",
            "[Godziny otwarcia i dni wolne](lesson:gio-mo-cua), bo klienci mogą rezerwować tylko w godzinach otwarcia.",
          ],
        },
        { img: { src: img("le-tan-don-khach-tai-quay-mot-chi-nhanh"), alt: "Recepcjonistka w fioletowym żakiecie podaje szklankę wody klientce w kremowym płaszczu przy marmurowej ladzie, a za nią czekają klienci na aksamitnych krzesłach", caption: "Nowy oddział przyjmuje rezerwacje dopiero wtedy, gdy ma usługi, personel i godziny otwarcia." } },
        { p: "Nie wysyłaj klientom linku do nowego oddziału, dopóki te trzy rzeczy nie są gotowe. Strona rezerwacji bez usług do wyboru sprawia, że klienci myślą, że lokalizacja jeszcze nie działa." },
        { note: "Otwórz stronę rezerwacji nowego oddziału na telefonie i zrób na niej testową rezerwację. Od razu zobaczysz, której usługi lub których godzin otwarcia jeszcze brakuje.", kind: "tip", title: "Zrób testową rezerwację" },
      ],
    },
    {
      id: "jedna-strona-rezerwacji-dla-sieci-salonow-czy-osobny-link-do",
      title: "Jedna strona rezerwacji dla sieci salonów czy osobny link do każdej lokalizacji",
      blocks: [
        { p: "W „Ustawienia” znajdziesz też wspólną stronę rezerwacji sieci. To jeden wspólny link: klienci go otwierają, wybierają oddział, a potem rezerwują. Dla całej sieci wystarczy udostępniać jeden link." },
        { p: "Każdy oddział ma też własny link. Którego użyć, zależy od tego, czy klient już wie, o którą lokalizację mu chodzi. Poniższa tabela to propozycja z tego poradnika:" },
        {
          table: {
            head: ["Gdzie trafia link", "Którego użyć"],
            rows: [
              ["Wspólny profil marki na Facebooku lub Instagramie", "Wspólnej strony rezerwacji sieci, bo odbiorcy mieszkają w różnych miejscach"],
              ["Plakat z kodem QR na drzwiach jednej lokalizacji", "Linku tej lokalizacji, bo klient stoi tuż przy niej"],
              ["Wiadomość do stałych klientów jednej lokalizacji", "Linku lokalizacji, w której klient już bywa"],
              ["Wizytówki lub ulotki wspólne dla całej sieci", "Wspólnej strony rezerwacji sieci"],
            ],
          },
        },
        { img: { src: img("chu-salon-cam-may-tinh-bang-quan-ly-chuoi-salon"), alt: "Kobieta z kręconymi włosami w fioletowej jedwabnej bluzce stoi przy marmurowej ladzie z tabletem w ręku, a za nią widać jasny salon i lustra w złoconych ramach", caption: "Dzięki wspólnemu linkowi pamiętasz i udostępniasz jeden adres dla wszystkich lokalizacji." } },
        { p: "Jak zdobyć link i kod QR każdej lokalizacji, opisuje poradnik o [udostępnianiu linku do rezerwacji](lesson:chia-se-link). Jak wydrukować kod na naklejkę na drzwi, znajdziesz w poradniku o [plakacie z kodem QR](lesson:poster-qr)." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-zarzadzaniu-kilkoma-lokalizacjami",
      title: "Typowe sytuacje przy zarządzaniu kilkoma lokalizacjami",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Nie widzisz wyboru „Oddział” u góry panelu", "Pojawia się dopiero wtedy, gdy konto ma co najmniej dwa oddziały"],
              ["Nie masz pewności, którą lokalizację edytujesz", "Wejdź w „Ustawienia”, sekcja „Branches”. Lokalizacja, którą zarządzasz, ma oznaczenie „Viewing”"],
              ["Klient prosi o link do rezerwacji i nie mówi, o którą lokalizację chodzi", "Wyślij wspólną stronę rezerwacji sieci, żeby klient sam wybrał oddział"],
              ["Nowy oddział nie ma jeszcze rezerwacji", "Sprawdź, czy dla tego oddziału dodano usługi, personel i godziny otwarcia"],
            ],
          },
        },
        { p: "Przy kilku lokalizacjach warto przeczytać jeszcze dwa poradniki: [przegląd panelu](lesson:tong-quan), żeby co rano widzieć, jak idzie biznes, oraz [magazyn salonu](lesson:kho-hang), w którym sprawdzisz, ile zapasów ma każdy oddział." },
      ],
    },
  ],
  howTo: {
    title: "Jak dodać oddział w VaraaAi: zarządzanie kilkoma salonami krok po kroku",
    id: "jak-dodac-oddzial-w-varaaai-zarzadzanie-kilkoma-salonami-kro",
    after: "co-przygotowac-przed-dodaniem-nowego-oddzialu",
    lead: "Siedem kroków prowadzi od otwarcia „Ustawienia” do jednego wspólnego linku rezerwacji dla całej sieci.",
    steps: [
      {
        name: "Wejdź w „Ustawienia” i przewiń do „Branches”",
        text: "W panelu firmy stuknij „Ustawienia” i przewiń do sekcji „Branches”. Znajdziesz tam listę swoich lokalizacji. Ta, którą aktualnie zarządzasz, ma oznaczenie „Viewing”.",
        image: { src: shot("branches-section-in-settings"), alt: "Sekcja Branches w ustawieniach, obwiedziona złotą ramką, z informacją, że każdy oddział ma własną stronę rezerwacji, kalendarz i personel; Lumi Beauty Paris jest oznaczony jako Viewing, a niżej widać przycisk Add branch (widok angielski)" },
      },
      {
        name: "Naciśnij „Dodaj oddział”",
        text: "Naciśnij „Dodaj oddział” tuż pod listą lokalizacji. Otworzy się formularz z danymi nowego oddziału. Zostajesz na swoim dotychczasowym koncie i nie musisz rejestrować się od początku.",
        image: { src: shot("add-branch-button"), alt: "Przycisk Add branch obwiedziony złotą ramką, tuż pod aktywnym salonem w sekcji Branches (widok angielski)" },
      },
      {
        name: "Wpisz nazwę, krótki opis i kategorię",
        text: "Wypełnij „Nazwa firmy” oddziału, napisz kilka zdań w polu „Krótki opis” i wybierz „Kategoria usług”. Wybierz nazwę, którą klienci odróżnią od pierwszej lokalizacji, bo dwie identyczne nazwy sprawiają, że klienci wybierają złą.",
        image: { src: shot("new-branch-business-name-description"), alt: "Formularz nowego oddziału z polami Business name i Short description obwiedzionymi złotą ramką, kategorią Spa & massage oraz polem Address poniżej (widok angielski)" },
      },
      {
        name: "Wpisz adres, kraj, miasto i numer telefonu",
        text: "Wpisz adres, wybierz kraj, a potem podaj miasto i numer telefonu nowego oddziału. Tego adresu klienci będą szukać, więc podaj pełną nazwę ulicy i numer.",
        image: { src: shot("new-branch-country-city-phone"), alt: "Pole Country z notatką o strefie czasowej oraz pola City i Phone number nowego oddziału, obwiedzione złotą ramką nad przyciskiem Submit application (widok angielski)" },
      },
      {
        name: "Naciśnij „Wyślij zgłoszenie”",
        text: "Przeczytaj całość jeszcze raz i naciśnij „Wyślij zgłoszenie” na dole formularza. Nowy oddział dostaje własną stronę rezerwacji.",
        image: { src: shot("submit-application-new-branch"), alt: "Dół formularza nowego oddziału z polami Address, Country, City i Phone number oraz czarnym przyciskiem Submit application obwiedzionym złotą ramką (widok angielski)" },
      },
      {
        name: "Dodaj usługi, personel i godziny otwarcia nowego oddziału",
        text: "Dodaj usługi, personel i godziny otwarcia dla tego oddziału, tak samo jak przy pierwszym salonie. Dopiero wtedy klienci mają co wybierać i kiedy rezerwować.",
      },
      {
        name: "Przełączaj się wyborem „Oddział” i udostępnij link dla sieci",
        text: "Gdy masz co najmniej dwa oddziały, u góry panelu pojawia się wybór „Oddział”. Stuknij go, żeby jednym ruchem przełączyć się między lokalizacjami. W „Ustawienia” znajdziesz wspólną stronę rezerwacji sieci, czyli jeden wspólny link dla klientów.",
      },
    ],
  },
  faq: [
    {
      q: "Czy do otwarcia kolejnego oddziału potrzebuję nowego konta w VaraaAi?",
      a: "Nie. Każdy oddział działa na tym samym koncie. Nową lokalizację dodajesz w sekcji „Branches” w „Ustawienia” i logujesz się tak jak dotąd.",
    },
    {
      q: "Gdzie w VaraaAi dodaje się nowy oddział?",
      a: "Wejdź w „Ustawienia”, przewiń do sekcji „Branches” i naciśnij „Dodaj oddział”. Wpisz nazwę, krótki opis, kategorię usług, adres, kraj, miasto i numer telefonu, a potem naciśnij „Wyślij zgłoszenie”.",
    },
    {
      q: "Co ma własnego każdy oddział?",
      a: "Każdy oddział ma własną stronę rezerwacji, kalendarz i personel. Dzięki temu kalendarz i liczby każdej lokalizacji pozostają oddzielne.",
    },
    {
      q: "Jak przełączać się między oddziałami podczas zarządzania nimi?",
      a: "Gdy konto ma co najmniej dwa oddziały, u góry panelu pojawia się wybór „Oddział”. Stuknij go i wybierz lokalizację, którą chcesz zarządzać.",
    },
    {
      q: "Do czego służy wspólna strona rezerwacji sieci?",
      a: "To jeden wspólny link dla całej sieci. Klienci go otwierają, wybierają oddział i rezerwują, więc udostępniasz jeden link zamiast kilku.",
    },
    {
      q: "Czy klienci mogą rezerwować w nowym oddziale zaraz po jego dodaniu?",
      a: "Nowy oddział ma własną stronę rezerwacji od razu po wysłaniu zgłoszenia. Dodaj dla niego usługi, personel i godziny otwarcia, tak jak przy pierwszym salonie, żeby klienci mieli co wybierać.",
    },
  ],
  related: ["tong-quan", "kho-hang", "dang-ky-salon", "chia-se-link"],
};

export default article;
