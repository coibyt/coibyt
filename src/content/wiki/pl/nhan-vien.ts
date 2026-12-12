import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nhan-vien/${name}.webp`;
const shot = (name: string) => `/wiki/nhan-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "zarzadzanie-pracownikami-w-salonie",
  lesson: "nhan-vien",
  category: "salon",
  title: "Zarządzanie pracownikami w salonie: dodaj zespół, przypisz usługi i ustaw, co kto widzi",
  metaTitle: "Zarządzanie pracownikami w salonie: usługi i uprawnienia",
  metaDescription:
    "Jak dodać pracowników do strony rezerwacji salonu w VaraaAi: profil, usługi każdej osoby, własny login i trzy role Stylist, Reception i Manager.",
  keyword: "zarządzanie pracownikami w salonie",
  keywords: [
    "uprawnienia pracowników w salonie",
    "dodawanie pracowników w programie do rezerwacji",
    "indywidualne godziny pracy stylistki",
    "role stylist, reception i manager",
    "wybór stylistki przy rezerwacji online",
    "login dla pracownika salonu",
  ],
  excerpt: "Każda osoba z zespołu ma własny kalendarz, usługi i dostęp. Klienci wybierają osobę, którą znają, a ty decydujesz, kto co widzi.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-cat-toc-nam-dang-cat-cho-khach"),
    alt: "Brodaty fryzjer w kamizelce strzyże młodego uśmiechniętego mężczyznę siedzącego w skórzanym fotelu w eleganckim barber shopie",
  },
  takeaways: [
    "W VaraaAi każda osoba z zespołu ma **własny kalendarz, własne usługi i własny dostęp**.",
    "Klienci mogą zarezerwować daną osobę tylko na usługi, które zaznaczysz w **„Services they perform”**.",
    "E-mail i hasło są potrzebne tylko wtedy, gdy chcesz, żeby ta osoba **sama się logowała** i widziała grafik.",
    "Trzy szybkie role: **Stylist** widzi tylko własne rezerwacje, **Reception** widzi cały kalendarz i klientów, **Manager** widzi wszystko.",
    "Na liście „Schedule” ustawia własne godziny pracy jednej osoby, a „Remove” służy do usunięcia, gdy ktoś odchodzi.",
  ],
  intro: [
    "Zarządzanie pracownikami w salonie w papierowym kalendarzu działa, dopóki są dwie osoby. Przy trzeciej i czwartej zaczyna się sypać: kto robi jaką usługę, kto ma w który dzień wolne, kto może widzieć numery telefonów klientów. Dobry system rezerwacji musi odpowiedzieć na wszystkie trzy pytania dla każdej osoby.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Add staff and set permissions”. Dodasz pełny profil osoby z zespołu, przypiszesz jej właściwe usługi i wybierzesz poziom dostępu odpowiedni do jej pracy.",
  ],
  sections: [
    {
      id: "dlaczego-kazda-stylistka-i-kazdy-stylista-potrzebuje-wlasneg",
      title: "Dlaczego każda stylistka i każdy stylista potrzebuje własnego profilu",
      blocks: [
        { p: "W branży beauty klienci wracają bardziej do osoby niż do nazwy nad drzwiami. Klient, któremu podoba się, jak jedna stylistka robi paznokcie albo jak jeden fryzjer strzyże, chce tej samej osoby następnym razem. Gdy każda osoba z zespołu ma profil, klient przy rezerwacji może wybrać tę, którą zna." },
        { p: "Osobne profile utrzymują też porządek w kalendarzu. Każda osoba ma własny kalendarz, więc dwóch klientów nie trafi do tej samej osoby w tym samym czasie. Każda osoba jest przypisana tylko do usług, które potrafi wykonać, więc klient rezerwujący przedłużanie rzęs nigdy nie trafi do kogoś, kto robi tylko paznokcie." },
        { p: "Trzeci powód to dostęp. Salon przechowuje listy klientów, przychody i inne informacje, których nie wszyscy muszą widzieć. Ustawienie dostępu dla każdej osoby pozwala rozdzielić pracę i jednocześnie zachować dla siebie to, co powinno zostać u ciebie." },
      ],
    },
    {
      id: "co-przygotowac-zanim-dodasz-pracownikow-do-programu-do-rezer",
      title: "Co przygotować, zanim dodasz pracowników do programu do rezerwacji",
      blocks: [
        {
          ul: [
            "**Wyraźne zdjęcie** twarzy każdej osoby. Klienci poznają swoją stylistkę po zdjęciu.",
            "**Imię**, którego klienci używają w salonie, i **stanowisko**, na przykład stylistka paznokci albo stylistka rzęs.",
            "**Kilka zdań opisu** o tym, w czym dana osoba jest najlepsza.",
            "**Lista usług**, które osoba wykonuje samodzielnie.",
            "**Własny adres e-mail tej osoby**, jeśli chcesz, żeby się logowała i widziała grafik.",
          ],
        },
        { p: "Najpierw przygotuj menu usług, bo „Services they perform” pozwala wybierać spośród usług, które już istnieją. Jeśli jeszcze tego nie zrobiono, zajrzyj do poradnika o [dodawaniu usług i cen](lesson:dich-vu)." },
      ],
    },
    {
      id: "uprawnienia-pracownikow-w-salonie-stylist-reception-i-manage",
      title: "Uprawnienia pracowników w salonie: Stylist, Reception i Manager",
      blocks: [
        { p: "W części „Login & access” są trzy „Quick roles”. Każda to gotowy zestaw praw dostępu:" },
        {
          table: {
            head: ["Rola", "Co widzi", "Dla kogo"],
            rows: [
              ["Stylist", "Tylko własne rezerwacje", "Stylistki paznokci, fryzjerzy, stylistki rzęs, terapeuci spa"],
              ["Reception", "Cały kalendarz, klientów i dane kontaktowe", "Osoba, która odbiera telefony, umawia klientów i wita ich w salonie"],
              ["Manager", "Wszystko, także inne strony (tylko do podglądu)", "Osoba, która prowadzi salon pod twoją nieobecność"],
            ],
          },
        },
        { p: "Jeśli żadna z trzech ról nie pasuje do sposobu pracy twojego salonu, dostosuj przełączniki w „Can view these sections”. Każda część panelu ma własny przełącznik, na przykład „Bookings”, „Customers”, „Customer phone & email”, „Services” i „Opening hours”." },
        { img: { src: shot("can-view-these-sections-toggles"), alt: "Lista Can view these sections z przełącznikami Bookings, Customers, Customer phone & email, Services, Products, Opening hours, Reviews i Stock", caption: "Każdy wiersz to jedna część panelu. Przestaw przełącznik, żeby ją pokazać albo ukryć." } },
        { note: "Numery telefonów i adresy e-mail klientów powinny być dostępne dla jak najmniejszej liczby osób. Zacznij od niskiego poziomu, na przykład od roli Stylist, i otwieraj więcej tylko wtedy, gdy praca tej osoby naprawdę tego wymaga.", kind: "warn", title: "Dane klientów" },
      ],
    },
    {
      id: "services-they-perform-zeby-klienci-rezerwowali-wlasciwa-osob",
      title: "„Services they perform”: żeby klienci rezerwowali właściwą osobę na daną usługę",
      blocks: [
        { p: "Ta część decyduje, gdzie dana osoba pojawia się na stronie rezerwacji. Klient wybiera usługę, a strona proponuje tylko osoby przypisane do tej usługi. Kogo nie zaznaczysz, tego na liście nie będzie." },
        { p: "Zaznaczaj więc tylko usługi, które osoba potrafi wykonać sama od początku do końca. Nowa stylistka, która dopiero uczy się rzęs objętościowych (volume), nie powinna jeszcze przyjmować takich rezerwacji samodzielnie. Gdy nabierze pewności, na przykład po kursach rzemieślniczych w [VaraaAi Academy](/academy), naciśnij „Edit” na jej karcie i zaznacz dodatkową usługę." },
        { p: "Możesz też przypisać w drugą stronę. Gdy tworzysz lub edytujesz usługę, część „Who performs it” pozwala wybrać osoby, które ją wykonują." },
      ],
    },
    {
      id: "lista-pracownikow-indywidualne-godziny-pracy-i-usuwanie-osob",
      title: "Lista pracowników: indywidualne godziny pracy i usuwanie osoby",
      blocks: [
        { p: "Po zapisaniu nowa osoba pojawia się na liście jako karta. Karta pokazuje imię, stanowisko oraz rezerwacje i przychód z ostatnich 30 dni. Jeśli chodzi o wynagrodzenie każdej osoby, Academy ma osobną lekcję o [raportach przychodów pracowników](lesson:doanh-thu-nhan-vien)." },
        { img: { src: shot("staff-card-schedule-button"), alt: "Karta osoby z zespołu na liście z przyciskiem Edit, przyciskiem Schedule w złotym obrysie i przyciskiem Remove" } },
        {
          ul: [
            "**„Edit”:** zmień zdjęcie, imię, usługi lub dostęp.",
            "**„Schedule”:** ustaw własne godziny pracy tej osoby. Użyj tego przy osobach pracujących w niepełnym wymiarze albo mających inne dni wolne niż wynika z [ogólnych godzin otwarcia](lesson:gio-mo-cua) salonu.",
            "**„Remove”:** gdy osoba nie pracuje już w salonie.",
          ],
        },
      ],
    },
    {
      id: "typowe-sytuacje-przy-dodawaniu-pracownikow",
      title: "Typowe sytuacje przy dodawaniu pracowników",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Osoba nie musi się logować", "Zostaw puste pola e-maila i hasła. Na karcie zobaczysz wtedy „Brak logowania”"],
              ["Klienci nie widzą stylistki przy rezerwacji usługi", "Naciśnij „Edit” i zaznacz tę usługę w „Services they perform”"],
              ["Ktoś pracuje tylko kilka dni w tygodniu", "Naciśnij „Schedule” na jej karcie, żeby ustawić własne godziny"],
              ["Recepcja musi widzieć kalendarz wszystkich", "Wybierz rolę „Reception” zamiast „Stylist”"],
              ["Ktoś odszedł na dobre", "Naciśnij „Remove” na jej karcie"],
            ],
          },
        },
        { p: "Gdy zespół jest gotowy, cały dzień salonu śledzisz w [kalendarzu wizyt](lesson:lich-hen) w panelu." },
      ],
    },
  ],
  howTo: {
    title: "Jak dodać pracownika i ustawić uprawnienia w VaraaAi krok po kroku",
    id: "jak-dodac-pracownika-i-ustawic-uprawnienia-w-varaaai-krok-po",
    after: "co-przygotowac-zanim-dodasz-pracownikow-do-programu-do-rezer",
    lead: "Siedem kroków prowadzi od góry do dołu formularza osoby z zespołu, tak jak w filmie z lekcji.",
    steps: [
      {
        name: "Otwórz „Personel” i naciśnij „Add staff”",
        text: "W panelu dotknij „Personel” w menu. Ta strona zbiera w jednym miejscu profil, usługi, grafik, dostęp i wyniki każdej osoby. Naciśnij złoty przycisk „Add staff”.",
        image: { src: shot("staff-tab-add-staff-button"), alt: "Panel firmy VaraaAi z zakładką Staff w złotym obrysie i kartą Your salon's staff z przyciskiem Add staff" },
      },
      {
        name: "Wypełnij „Profile”",
        text: "Prześlij zdjęcie profilowe, potem wpisz „Imię pracownika”, „Stanowisko” i krótki „Opis”. Użyj imienia, które klienci znają już z salonu, żeby rozpoznali tę osobę.",
        image: { src: shot("staff-profile-photo-name-title"), alt: "Część Profile formularza osoby z zespołu z przyciskiem Upload photo, polem Staff name z wpisanym Léa w złotym obrysie i stanowiskiem Massage therapist" },
      },
      {
        name: "Wybierz „Services they perform”",
        text: "Dotknij usług, które ta osoba potrafi wykonać. Klienci będą mogli ją zarezerwować tylko na te usługi, więc pomiń wszystko, czego nie robi jeszcze samodzielnie.",
        image: { src: shot("services-they-perform"), alt: "Część Services they perform z zaznaczonymi usługami Gel manicure, Gel pedicure, Classic lashes, Lash lift & tint i Relax massage oraz przyciskiem Select all" },
      },
      {
        name: "W razie potrzeby nadaj login",
        text: "W „Login & access” wpisz e-mail i hasło o długości co najmniej 8 znaków, jeśli chcesz, żeby ta osoba logowała się i widziała własny grafik. Gdy nadajesz komuś login, od razu dostaje e-mail powitalny z wyjaśnieniem, jak się zalogować. Jeśli login nie jest potrzebny, zostaw oba pola puste.",
        image: { src: shot("login-and-access-email-password"), alt: "Część Login & access z informacją o e-mailu powitalnym oraz polami e-maila i hasła w złotym obrysie" },
      },
      {
        name: "Wybierz szybką rolę",
        text: "Wybierz jedną z trzech ról: „Stylist” widzi tylko własne rezerwacje, „Reception” widzi cały kalendarz, klientów i dane kontaktowe, a „Manager” widzi wszystko. Wybieraj według faktycznej pracy tej osoby, a nie według tego, jak długo u ciebie pracuje.",
        image: { src: shot("quick-roles-stylist-reception-manager"), alt: "Szybkie role Stylist, Reception i Manager, z rolą Reception w złotym obrysie i jej opisem Whole calendar, customers and contact details" },
      },
      {
        name: "Dopasuj w „Can view these sections”",
        text: "Jeśli potrzebujesz czegoś innego niż gotowa rola, przestaw poszczególne przełączniki, żeby pokazać albo ukryć daną część. Możesz na przykład pozwolić stylistce widzieć rezerwacje, ale wyłączyć „Customer phone & email”.",
      },
      {
        name: "Naciśnij „Save”",
        text: "Naciśnij „Save”. Nowa osoba pojawi się na liście z rezerwacjami i przychodem z ostatnich 30 dni. Powtórz kroki dla każdej osoby w salonie.",
        image: { src: shot("staff-card-bookings-revenue"), alt: "Karta osoby z zespołu na liście z imieniem, stanowiskiem, dzisiejszymi godzinami, rezerwacjami, przychodem, liczbą usług i napisem No login yet" },
      },
    ],
  },
  faq: [
    {
      q: "Czym różnią się role Stylist, Reception i Manager w VaraaAi?",
      a: "Stylist widzi tylko własne rezerwacje. Reception widzi cały kalendarz, klientów i dane kontaktowe. Manager widzi wszystko, także inne strony, w trybie tylko do podglądu. Poszczególne części możesz nadal włączać i wyłączać w „Can view these sections”.",
    },
    {
      q: "Czy każda osoba z zespołu musi mieć login?",
      a: "Nie. E-mail i hasło są potrzebne tylko wtedy, gdy chcesz, żeby ta osoba logowała się i widziała własny grafik. Jeśli zostawisz je puste, osoba nadal jest na liście pracowników salonu.",
    },
    {
      q: "Po co wybierać usługi, które wykonuje każda osoba z zespołu?",
      a: "Bo strona rezerwacji proponuje tylko osoby przypisane do usługi, którą chce klient. Dzięki temu klienci mogą zarezerwować daną osobę tylko na usługi, które ona naprawdę wykonuje.",
    },
    {
      q: "Gdzie ustawić własne godziny pracy jednej osoby z zespołu?",
      a: "Na liście pracowników naciśnij „Schedule” na karcie tej osoby. Tam ustawiasz godziny pracy tylko dla niej.",
    },
    {
      q: "Co zrobić w systemie, gdy ktoś odchodzi z salonu?",
      a: "Na liście pracowników naciśnij „Remove” na karcie tej osoby. Przestaje dostawać rezerwacje i nie może się już logować.",
    },
    {
      q: "Czy pracownicy widzą numery telefonów klientów?",
      a: "To zależy od dostępu, który nadasz. Stylist widzi tylko własne rezerwacje, a Reception widzi klientów i dane kontaktowe. W „Can view these sections” jest też osobny przełącznik „Customer phone & email”.",
    },
  ],
  related: ["dich-vu", "gio-mo-cua", "lich-hen", "doanh-thu-nhan-vien"],
};

export default article;
