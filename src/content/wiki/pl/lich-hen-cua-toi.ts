import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lich-hen-cua-toi/${name}.webp`;
const shot = (name: string) => `/wiki/lich-hen-cua-toi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "anulowac-wizyte-w-salonie",
  lesson: "lich-hen-cua-toi",
  category: "booking",
  title: "Jak anulować wizytę w salonie online i sprawdzić swoje rezerwacje w VaraaAi",
  metaTitle: "Jak anulować wizytę w salonie online | VaraaAi",
  metaDescription:
    "Jak sprawdzić i anulować wizytę w salonie w „Moich rezerwacjach” na VaraaAi: szczegóły rezerwacji, polityka anulowania salonu i co zrobić, gdy jest już za późno.",
  keyword: "anulować wizytę w salonie",
  keywords: [
    "jak odwołać wizytę kosmetyczną",
    "sprawdzić swoją rezerwację w salonie",
    "odwołać wizytę na paznokcie",
    "polityka anulowania wizyt w salonie",
    "przełożyć wizytę w salonie",
    "Moje rezerwacje VaraaAi",
  ],
  excerpt: "Otwórz „Moje rezerwacje”, żeby sprawdzić godzinę wizyty i adres salonu, a w terminie ustalonym przez salon anuluj ją samodzielnie, bez telefonu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-xem-lai-lich-hen-lam-dep-tren-dien-thoai"),
    alt: "Blondynka w śliwkowej chuście siedzi przy oknie i uważnie patrzy w telefon, na stoliku filiżanka kawy",
  },
  takeaways: [
    "Wszystkie twoje rezerwacje są w **„Moich rezerwacjach”**, które otwierasz, stukając swoje imię u góry.",
    "Naciśnij „View booking details”, żeby zobaczyć osobę wykonującą usługę, godzinę oraz **adres i numer telefonu** salonu.",
    "Żeby anulować: naciśnij „Anuluj rezerwację”, przeczytaj „Cancellation policy”, a potem naciśnij „Confirm cancellation”.",
    "Każdy salon ustala własny **termin samodzielnego anulowania**, na przykład do 24 godzin przed wizytą. Potem skontaktuj się bezpośrednio z salonem.",
    "Anulowana rezerwacja zmienia status na „Anulowana”. Wczesne anulowanie daje salonowi czas, żeby zaproponować ten termin komuś innemu.",
  ],
  intro: [
    "Gdy coś ci wypadnie i musisz anulować wizytę w salonie albo po prostu chcesz sprawdzić, na którą godzinę i gdzie masz umówioną wizytę, nie musisz dzwonić do salonu i czekać, aż ktoś odbierze. W VaraaAi robisz jedno i drugie samodzielnie w „Moich rezerwacjach”.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „See and cancel a booking”. Dowiesz się, gdzie znaleźć swoje rezerwacje, jak czytać ich szczegóły, jak prawidłowo anulować w terminie salonu i co zrobić, gdy ten termin minie.",
  ],
  sections: [
    {
      id: "co-mowia-ci-moje-rezerwacje",
      title: "Co mówią ci „Moje rezerwacje”",
      blocks: [
        { p: "To lista wszystkich rezerwacji zrobionych z twojego konta. Każda rezerwacja jest osobną kartą, a sama karta daje najważniejsze informacje, bez otwierania czegokolwiek więcej." },
        {
          table: {
            head: ["Chcesz wiedzieć", "Gdzie patrzeć"],
            rows: [
              ["Który salon i która usługa", "Pierwsze dwie linie karty: nazwa salonu i usługa"],
              ["Data i godzina", "Linia tuż pod usługą"],
              ["Cena", "Kwota w lewym dolnym rogu karty"],
              ["Czy salon przyjął rezerwację", "Etykieta statusu, na przykład „Potwierdzona”"],
              ["Kto wykona usługę, gdzie jest salon i pod jaki numer zadzwonić", "Naciśnij „View booking details”"],
            ],
          },
        },
        { img: { src: shot("leave-a-review-button-after-visit"), alt: "Lista My bookings z kartami rezerwacji, cenami, etykietami Confirmed i Cancelled, przyciskiem View booking details i zaznaczonym przyciskiem Leave a review (widok angielski)", caption: "Każda rezerwacja to karta z ceną, statusem i przyciskami akcji (widok angielski)." } },
        { p: "Tę sekcję zobaczysz po zalogowaniu. Jeśli w kroku ze szczegółami pierwszej rezerwacji podano e-mail i hasło, konto już istnieje. Jeśli nie wiesz, jak się zalogować, albo nie pamiętasz hasła, zobacz [załóż konto i zaloguj się](lesson:tai-khoan)." },
      ],
    },
    {
      id: "termin-samodzielnego-anulowania-i-polityka-anulowania-salonu",
      title: "Termin samodzielnego anulowania i polityka anulowania salonu",
      blocks: [
        { p: "VaraaAi nie ustala jednego terminu anulowania dla wszystkich salonów. Każdy salon zapisuje własny w swojej polityce anulowania, a tę politykę widzisz dwa razy: gdy potwierdzasz rezerwację i gdy naciskasz „Anuluj rezerwację”. W filmie z lekcji polityka przykładowego salonu mówi, że można anulować lub przełożyć wizytę bezpłatnie do 24 godzin przed terminem, a późniejsze anulowanie lub nieobecność mogą być płatne." },
        { p: "Termin ma praktyczny powód. Termin, który zwalnia się w ostatniej chwili, salon prawie nie jest w stanie zapełnić, a osoba przypisana do zabiegu czeka bez pracy. Im wcześniej anulujesz, tym większa szansa, że ten czas dostanie inny klient, który go potrzebuje." },
        { note: "Jeśli termin samodzielnego anulowania minął, skontaktuj się bezpośrednio z salonem. Salon może anulować lub przesunąć rezerwację za ciebie. Jego numer telefonu jest w „View booking details”.", kind: "warn", title: "Po terminie" },
      ],
    },
    {
      id: "chcesz-zmienic-godzine-zamiast-anulowac",
      title: "Chcesz zmienić godzinę zamiast anulować?",
      blocks: [
        { p: "Lekcja obejmuje dwie rzeczy, które klient robi w tej sekcji: sprawdzanie i anulowanie. Przesunięcie rezerwacji na inną godzinę robi dla ciebie salon. Gdy chcesz inny termin, najprościej powiedzieć salonowi, kiedy wolisz przyjść." },
        {
          ul: [
            "**Zadzwoń:** numer telefonu salonu jest w „View booking details”.",
            "**Wyślij wiadomość:** otwórz stronę salonu i skorzystaj z [czatu z salonem](lesson:chat-voi-salon); salon odpowie w tym samym czacie.",
            "**Zarezerwuj ponownie samodzielnie:** jeśli mieścisz się jeszcze w terminie samodzielnego anulowania, anuluj starą rezerwację i [zrób nową](lesson:dat-lich-online) na lepszą godzinę.",
          ],
        },
        { note: "Gdy rezerwujesz ponownie samodzielnie, zanim anulujesz starą rezerwację, sprawdź, czy salon ma jeszcze wolny termin w wybranym dniu. Jeśli najpierw anulujesz, a potem okaże się, że dzień jest pełny, tracisz oba terminy.", kind: "tip", title: "Z doświadczenia" },
      ],
    },
    {
      id: "typowe-sytuacje-z-juz-zrobiona-rezerwacja",
      title: "Typowe sytuacje z już zrobioną rezerwacją",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Nie pamiętasz godziny wizyty", "Otwórz „Moje rezerwacje”: data i godzina są na karcie"],
              ["Nie pamiętasz adresu salonu", "Naciśnij „View booking details”: adres i numer telefonu są w oknie ze szczegółami"],
              ["Przez pomyłkę naciśnięto „Anuluj rezerwację”", "Na ekranie z polityką naciśnij „Keep booking” zamiast „Confirm cancellation”. Nic się nie zmieni"],
              ["Termin samodzielnego anulowania minął", "Skontaktuj się bezpośrednio z salonem i poproś o anulowanie lub przesunięcie rezerwacji"],
              ["Wizyta została anulowana, ale jednak chcesz przyjść", "Zrób nową rezerwację na stronie salonu"],
              ["Na liście nie ma żadnych rezerwacji", "Sprawdź, czy korzystasz z konta użytego przy rezerwacji"],
            ],
          },
        },
      ],
    },
    {
      id: "po-wizycie-wroc-zeby-wystawic-opinie",
      title: "Po wizycie: wróć, żeby wystawić opinię",
      blocks: [
        { p: "„Moje rezerwacje” przydają się także po zabiegu. Na karcie rezerwacji jest przycisk „Zostaw opinię”. Naciśnij go, żeby dać gwiazdki i napisać kilka zdań o przebiegu wizyty. Jak to zrobić, pokazuje lekcja [napisz opinię po wizycie](lesson:viet-danh-gia)." },
        { p: "Jeśli chodzisz do tego samego salonu regularnie, zapytaj o [kartę lojalnościową](lesson:the-thanh-vien): każda wizyta daje punkt, a pełna karta daje rabat. Żeby szybciej otwierać swoje rezerwacje, możesz też [zainstalować aplikację VaraaAi](/app) na ekranie głównym telefonu." },
      ],
    },
  ],
  howTo: {
    title: "Jak sprawdzić i anulować wizytę w salonie w VaraaAi",
    id: "jak-sprawdzic-i-anulowac-wizyte-w-salonie-w-varaaai",
    after: "co-mowia-ci-moje-rezerwacje",
    lead: "Pierwsze trzy kroki służą do sprawdzenia rezerwacji, ostatnie trzy do jej anulowania. Jeśli potrzebujesz tylko godziny, zatrzymaj się po trzecim kroku.",
    steps: [
      {
        name: "Otwórz „Moje rezerwacje”",
        text: "Zaloguj się do VaraaAi. Stuknij swoje imię u góry strony i wybierz „Moje rezerwacje” z menu, które się otworzy. Twoje rezerwacje pojawią się jako osobne karty.",
        image: { src: shot("open-my-bookings-from-account-menu"), alt: "Strona My bookings na tablecie z przyciskiem konta zaznaczonym na złoto w prawym górnym rogu i dwiema kartami rezerwacji poniżej (widok angielski)" },
      },
      {
        name: "Przeczytaj kartę rezerwacji",
        text: "Każda karta pokazuje salon, usługę, datę i godzinę, cenę oraz status, na przykład „Potwierdzona”. Znajdź właściwą rezerwację, zanim cokolwiek naciśniesz, zwłaszcza jeśli masz kilka w tym samym salonie.",
        image: { src: shot("booking-card-salon-service-time-price"), alt: "Karta rezerwacji zaznaczona na złoto z salonem, masażem relaksacyjnym, datą i godziną, ceną 70 € i etykietą Confirmed (widok angielski)" },
      },
      {
        name: "Naciśnij „View booking details”",
        text: "Otworzy się okno ze szczegółami: imię osoby wykonującej usługę, godzina oraz adres i numer telefonu salonu. Tu znajdziesz adres do nawigacji albo numer, gdy chcesz zadzwonić.",
        image: { src: shot("view-booking-details-staff-address-phone"), alt: "Okno szczegółów rezerwacji z salonem, usługą, osobą z personelu o imieniu Emma, godziną, adresem, numerem telefonu i ceną (widok angielski)" },
      },
      {
        name: "Naciśnij „Anuluj rezerwację”",
        text: "Jeśli musisz anulować, przycisk „Anuluj rezerwację” jest na dole tego okna. Jego naciśnięcie nie anuluje od razu: najpierw zobaczysz politykę salonu.",
        image: { src: shot("press-cancel-booking"), alt: "Okno szczegółów rezerwacji w VaraaAi z czerwono obrysowanym przyciskiem Cancel booking zaznaczonym na złoto na dole (widok angielski)" },
      },
      {
        name: "Przeczytaj „Cancellation policy”, a potem naciśnij „Confirm cancellation”",
        text: "„Cancellation policy” mówi, do kiedy możesz anulować samodzielnie, na przykład do 24 godzin przed wizytą. Gdy ją przeczytasz, naciśnij „Confirm cancellation”, żeby anulować. Jeśli zmienisz zdanie, naciśnij „Keep booking”.",
        image: { src: shot("cancellation-policy-confirm-cancellation"), alt: "Tekst polityki anulowania salonu z czerwonym przyciskiem Confirm cancellation zaznaczonym i opcją Keep booking obok (widok angielski)" },
      },
      {
        name: "Sprawdź status „Anulowana”",
        text: "Po powrocie na listę anulowana rezerwacja ma etykietę „Anulowana” zamiast „Potwierdzona”. Gdy ją widzisz, anulowanie jest zakończone, a ten termin znów jest wolny dla salonu.",
        image: { src: shot("booking-status-cancelled"), alt: "Lista My bookings z rezerwacją masażu relaksacyjnego zaznaczoną na złoto i jej etykietą statusu Cancelled (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Gdzie anulować wizytę w salonie w VaraaAi?",
      a: "Zaloguj się, stuknij swoje imię u góry i wybierz „Moje rezerwacje”. Przy rezerwacji, którą chcesz anulować, naciśnij „View booking details”, a potem „Anuluj rezerwację”, przeczytaj politykę anulowania i naciśnij „Confirm cancellation”.",
    },
    {
      q: "Z jakim wyprzedzeniem mogę anulować?",
      a: "To zależy od salonu. Każdy salon ustala własny termin samodzielnego anulowania w swojej „Cancellation policy”, którą widzisz po naciśnięciu „Anuluj rezerwację”. W przykładzie z lekcji możesz anulować samodzielnie do 24 godzin przed wizytą.",
    },
    {
      q: "Co zrobić, gdy termin anulowania minął?",
      a: "Skontaktuj się bezpośrednio z salonem. Salon może anulować lub przesunąć rezerwację za ciebie. Jego numer telefonu jest w „View booking details” przy tej rezerwacji.",
    },
    {
      q: "Jak zmienić godzinę wizyty?",
      a: "Poproś salon telefonicznie lub wiadomością o przesunięcie rezerwacji. Jeśli mieścisz się jeszcze w terminie samodzielnego anulowania, możesz też anulować starą rezerwację i zrobić nową na inną godzinę.",
    },
    {
      q: "Skąd wiem, że anulowanie się udało?",
      a: "Po naciśnięciu „Confirm cancellation” rezerwacja na liście zmienia status na „Anulowana”. Jeśli karta nadal pokazuje „Potwierdzona”, rezerwacja nie została anulowana.",
    },
    {
      q: "Gdzie zobaczę adres i numer telefonu salonu z mojej rezerwacji?",
      a: "W „Moich rezerwacjach” naciśnij „View booking details” przy rezerwacji. Okno ze szczegółami pokazuje osobę wykonującą usługę, godzinę oraz adres i numer telefonu salonu.",
    },
  ],
  related: ["chat-voi-salon", "viet-danh-gia", "dat-lich-online", "tai-khoan"],
};

export default article;
