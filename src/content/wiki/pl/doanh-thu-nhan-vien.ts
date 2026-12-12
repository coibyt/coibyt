import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/doanh-thu-nhan-vien/${name}.webp`;
const shot = (name: string) => `/wiki/doanh-thu-nhan-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "rozliczanie-pracownikow-w-salonie-kosmetycznym",
  lesson: "doanh-thu-nhan-vien",
  category: "salon",
  title: "Rozliczanie pracowników w salonie kosmetycznym: raport po każdym kliencie, akceptacja właściciela, sumy i napiwki",
  metaTitle: "Rozliczanie pracowników w salonie: utarg i napiwki",
  metaDescription:
    "Raporty przychodów w VaraaAi dla salonów paznokci, fryzjerskich i spa: pracownik wpisuje, ile przyjął po kliencie, a właściciel akceptuje i widzi sumy.",
  keyword: "rozliczanie pracowników w salonie kosmetycznym",
  keywords: [
    "utarg każdego pracownika w salonie",
    "raport przychodów personelu",
    "jak policzyć prowizję stylistki paznokci",
    "ewidencja napiwków w salonie",
    "rozliczenie gotówki i kart na koniec dnia",
    "program do rozliczeń w salonie",
    "przypomnienie dla personelu o raportowaniu przychodu",
  ],
  excerpt: "Po każdym kliencie pracownik naciska „Report income” i wpisuje kwotę w odpowiednie pole. Właściciel otwiera „Income management”, porównuje ją z kwotą należną i akceptuje.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-tra-tien-tai-quay-salon-voi-nhan-vien"),
    alt: "Jasnowłosy mężczyzna w swetrze i brunetka z telefonem w ręku śmieją się razem przy jasnej drewnianej ladzie obok dużego okna salonu",
  },
  takeaways: [
    "Pracownicy raportują zaraz po każdym kliencie: otwierają jego rezerwację na stronie „Rezerwacje” i naciskają **„Report income”**.",
    "Kwotę wpisuje się w odpowiednie pole: gotówka, przelew lub karta, MobilePay, zapłacone online z góry albo karta podarunkowa. Przycisk **„Fill in”** wpisuje pełną kwotę.",
    "**Napiwki należą do pracownika**: nie są doliczane do przychodu salonu i liczą się tylko do miesięcznej sumy napiwków.",
    "Właściciel otwiera **„Income management”**, porównuje każdy raport z kwotą należną i naciska „Approve” albo „Don't approve”, żeby pracownik go poprawił.",
    "Sekcja **„By staff member”** pokazuje, ile przyjęła każda osoba w wybranym okresie.",
  ],
  intro: [
    "Rozliczanie pracowników w salonie kosmetycznym najbardziej komplikuje jedno pytanie na koniec dnia: ile utargu zrobiła każda osoba z zespołu i czy była to gotówka, czy karta? Gdy płatności przyjmują trzy lub cztery osoby, gotówka w szufladzie, pieniądze na koncie i pamięć każdego z nich rzadko zgadzają się same z siebie. Rozwiązanie jest proste: zapisywać każdą płatność w chwili, gdy się wydarzy, i to przez osobę, która ją właśnie przyjęła.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Staff income reports”. Zobaczysz, jak pracownicy raportują rezerwację, jak właściciel ją zatwierdza, gdzie liczone są napiwki i jak odczytać przychód każdej osoby za dany okres.",
  ],
  sections: [
    {
      id: "dlaczego-personel-powinien-raportowac-przychod-po-kazdym-kli",
      title: "Dlaczego personel powinien raportować przychód po każdym kliencie",
      blocks: [
        { p: "W wielu salonach znana rutyna wygląda tak: przy zamknięciu wszyscy siadają, każdy odczytuje swoje liczby, a właściciel dodaje je na kartce. Opiera się to całkowicie na pamięci po długim dniu. Wystarczy jeden klient, który płaci połowę gotówką, a połowę kartą, albo jeden z kartą podarunkową, żeby suma się rozjechała." },
        { p: "Gdy raport jest powiązany z każdą rezerwacją, sprawdzanie staje się proste. Rezerwacja zawiera już kwotę należną. Pracownik wpisuje tylko to, ile klient faktycznie zapłacił i w jaki sposób. Właściciel nie musi nikogo dopytywać; po prostu patrzy i akceptuje." },
        { p: "Jest to też uczciwe wobec zespołu. Napiwki są zapisywane osobno dla każdej osoby, a to, ile każda przyjęła w danym okresie, widać od razu na ekranie, więc nikt nie musi spierać się o zeszyt." },
      ],
    },
    {
      id: "co-zawiera-formularz-raportu-przychodu-personelu",
      title: "Co zawiera formularz raportu przychodu personelu",
      blocks: [
        { p: "Formularz otwiera się, gdy pracownik naciśnie „Report income” w szczegółach rezerwacji. U góry widać imię i nazwisko klienta, usługę i linię „Due for this booking”. Poniżej są pola na każdy sposób, w jaki klient mógł zapłacić:" },
        {
          table: {
            head: ["Pole", "Co wpisać"],
            rows: [
              ["„Cash payment”", "Gotówka, którą klient wręczył"],
              ["„Bank / card payment”", "Kwota zapłacona przelewem lub kartą"],
              ["„MobilePay payment”", "Kwota zapłacona przez MobilePay"],
              ["„Paid online in advance”", "Kwota zapłacona wcześniej online, z polem „Channel” na miejsce, w którym klient zapłacił"],
              ["„Gift card 1”, „Gift card 2”", "Kwoty zapłacone kartą podarunkową. Pole „Card code (optional)” może zostać puste"],
              ["„Tip”", "Dodatkowe pieniądze od klienta, które należą do pracownika"],
              ["„Note”", "Wszystko, co wymaga wyjaśnienia, na przykład rabat dla stałego klienta"],
            ],
          },
        },
        { img: { src: shot("cash-bank-card-mobilepay-payment"), alt: "Raport przychodu z kwotą Due for this booking 70,00 € u góry oraz polami Cash payment, Bank / card payment i MobilePay payment obwiedzionymi złotą ramką, każde z przyciskiem Fill in (widok angielski)", caption: "Każde pole ma przycisk „Fill in”, który wpisuje pełną kwotę należną." } },
        { p: "Jeśli klient zapłacił na dwa sposoby, pracownik wypełnia dwa pola. Linia „Total collected” sama je sumuje, a gdy suma równa się kwocie należnej, pojawia się napis „Matches the amount due”. Dzięki temu personel wyłapie własne pomyłki w pisaniu przed wysłaniem." },
        { img: { src: shot("paid-online-in-advance-and-gift-cards"), alt: "Dolna część raportu z polem Paid online in advance i jego polem Channel oraz polami Gift card 1 i Gift card 2 z opcjonalnymi kodami kart i wyborem rabatu (widok angielski)" } },
      ],
    },
    {
      id: "ewidencja-napiwkow-w-salonie-zapisywane-osobno-niedoliczane",
      title: "Ewidencja napiwków w salonie: zapisywane osobno, niedoliczane do przychodu",
      blocks: [
        { p: "Jeśli klient zostawił napiwek, pracownik wpisuje go w polu „Tip”. Linia pod polem podaje zasadę: to „Your own tip”, nie jest doliczany do przychodu salonu i służy do miesięcznej sumy napiwków." },
        { img: { src: shot("tip-not-added-to-salon-income"), alt: "Linia Total collected z kwotą 70,00 € i napisem Matches the amount due, a pod nią pole Tip obwiedzione złotą ramką z notatką, że napiwki nie są doliczane do przychodu salonu (widok angielski)" } },
        { p: "Oddzielenie napiwków od przychodu pomaga na dwa sposoby. Przychód salonu nie jest zawyżony o pieniądze, które do salonu nie należą. A każda stylistka ma czytelną miesięczną sumę napiwków bez prowadzenia własnego zeszytu. Na stronie właściciela napiwki mają też własne pole obok sum przychodu." },
        { note: "Sposób zapisywania i deklarowania napiwków różni się w zależności od kraju. Lekcja omawia tylko ich liczenie w aplikacji. Zasady podatkowe dotyczące napiwków omów z księgowym w kraju, w którym działa salon.", kind: "warn", title: "Zasady dotyczące napiwków zależą od kraju" },
      ],
    },
    {
      id: "wlasciciel-sprawdza-i-zatwierdza-raporty-w-income-management",
      title: "Właściciel sprawdza i zatwierdza raporty w „Income management”",
      blocks: [
        { p: "Strona właściciela to „Income management”. U góry są pola dla wyświetlanego okresu. Pod nimi widać każdy raport, który wysłał twój personel." },
        {
          table: {
            head: ["Pole", "Znaczenie"],
            rows: [
              ["Total collected", "Suma wszystkich raportów, z liczbą raportów"],
              ["Approved", "Kwota, którą sprawdzono i zaakceptowano"],
              ["Waiting", "Kwota zgłoszona przez personel, która czeka na ciebie"],
              ["Not approved, to fix", "Kwota z raportów odesłanych do poprawy"],
              ["Tips", "Suma napiwków zapisanych przez personel, niedoliczanych do przychodu"],
            ],
          },
        },
        { img: { src: shot("income-management-totals"), alt: "Góra Income management z polami Total collected 115,00 €, Approved 45,00 €, Waiting 70,00 € i Not approved obwiedzionymi złotą ramką oraz polem Tips 0,00 € poniżej (widok angielski)" } },
        { p: "Każdy raport pokazuje klienta, usługę, pracownika, kwotę przyjętą każdym sposobem i kwotę „Due”. Porównaj je, a jeśli się zgadzają, naciśnij „Approve”. Kwota przechodzi z „Waiting” do „Approved”." },
        {
          table: {
            head: ["Przycisk", "Kiedy go użyć"],
            rows: [
              ["„Approve”", "Zgłoszona kwota zgadza się z kwotą należną i z pieniędzmi, które faktycznie wpłynęły"],
              ["„Don't approve”", "Kwota jest błędna. Raport wraca do pracownika do poprawy"],
              ["„Approve all … waiting”", "Przejrzano wszystko i wszystkie oczekujące raporty są poprawne"],
            ],
          },
        },
        { img: { src: shot("dont-approve-report"), alt: "Raport Waiting for approval z przyciskiem Don't approve obwiedzionym złotą ramką, obok Update report i zielonego przycisku Approve (widok angielski)", caption: "„Don't approve” odsyła raport do pracownika do poprawy." } },
        { note: "Zatwierdzanie wszystkiego naraz jest wygodne przy zamknięciu, ale dopiero po przeliczeniu gotówki i sprawdzeniu konta. Zatwierdzenie to potwierdzenie właściciela, że liczba jest właściwa.", kind: "tip", title: "Najpierw policz, potem zatwierdź" },
      ],
    },
    {
      id: "utarg-kazdego-pracownika-i-liczenie-prowizji",
      title: "Utarg każdego pracownika i liczenie prowizji",
      blocks: [
        { p: "Sekcja „By staff member” wymienia każdą osobę z liczbą raportów i sumą, którą przyjęła w wybranym okresie. To liczba, której wielu właścicieli potrzebuje najbardziej, bo w wielu salonach paznokci wynagrodzenie stylistki zależy od przychodu, który przynosi." },
        { img: { src: shot("income-by-staff-member"), alt: "Sekcja By staff member obwiedziona złotą ramką z Léą na 70,00 € i Emmą na 45,00 €, po jednym raporcie, oraz karta Remind staff to report poniżej (widok angielski)" } },
        { p: "Lekcja nie pokazuje żadnego automatycznego liczenia wynagrodzenia ani prowizji. Ta strona daje ci wiarygodną liczbę bazową: sumę, którą przyjęła każda osoba w okresie, po sprawdzeniu i zatwierdzeniu raportów. Potem stosujesz podział, który ustaliły salon i stylistka. Napiwki nie wchodzą do tej liczby, bo są zapisywane osobno." },
        { p: "Liczba jest właściwa tylko wtedy, gdy raportowana jest każda rezerwacja, więc włącz „Remind staff to report”. Gdy opcja jest włączona, a rezerwacja skończyła się ponad 24 godziny temu bez raportu, aplikacja przypomina pracownikowi." },
        { p: "Żeby przenieść liczby do arkusza do wypłat lub dla księgowego, możesz pobrać tabelę przychodów jako plik Excel z „Income management”, z wierszem sumy pod każdym pracownikiem. Pokazuje to lekcja o [eksporcie do Excela](lesson:xuat-excel)." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-sledzeniu-utargu-kazdej-stylistki",
      title: "Typowe sytuacje przy śledzeniu utargu każdej stylistki",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Klient zapłacił część gotówką, a część kartą", "Pracownik wpisuje dwie kwoty w dwóch polach. „Total collected” je sumuje"],
              ["Klient już zapłacił online", "Wpisz to w „Paid online in advance”"],
              ["Klient zostawił napiwek", "Wpisz go w „Tip”, a nie w polach płatności"],
              ["Raport nie zgadza się z otrzymanymi pieniędzmi", "Właściciel naciska „Don't approve”, żeby pracownik go poprawił"],
              ["Personel ciągle zapomina raportować", "Włącz „Remind staff to report”"],
              ["Potrzebujesz dowodu przelewu", "Pracownik robi zdjęcie paragonu i dołącza je do raportu"],
            ],
          },
        },
        { p: "Raporty przychodu i kasa to dwie różne czynności przy tej samej rezerwacji. Kasa zapisuje płatność i wystawia klientowi fakturę; zobacz poradnik o [programie kasowym dla salonu](lesson:thanh-toan-hoa-don). Raport przychodu to potwierdzenie pracownika dla właściciela, jakimi pieniędzmi się zajmował. Żeby personel mógł otwierać swoje rezerwacje i wysyłać raporty, każda osoba potrzebuje loginu z odpowiednim dostępem, jak opisuje poradnik o [zarządzaniu personelem salonu](lesson:nhan-vien)." },
        { p: "Obie czynności zaczynają się od kalendarza, więc jeśli salon nie jest jeszcze przyzwyczajony do codziennej pracy z nim, przeczytaj najpierw poradnik o [terminarzu salonu](lesson:lich-hen). Ogólny obraz salonu w czasie jest na stronie [Przegląd](lesson:tong-quan)." },
      ],
    },
  ],
  howTo: {
    title: "Jak zgłaszać i zatwierdzać utarg każdego pracownika w VaraaAi krok po kroku",
    id: "jak-zglaszac-i-zatwierdzac-utarg-kazdego-pracownika-w-varaaa",
    after: "dlaczego-personel-powinien-raportowac-przychod-po-kazdym-kli",
    lead: "Pierwsze trzy kroki to zadanie pracownika po każdym kliencie. Ostatnie trzy należą do właściciela, w kolejności z filmu lekcji.",
    steps: [
      {
        name: "Pracownik otwiera rezerwację i naciska „Report income”",
        text: "Gdy klient jest obsłużony, pracownik otwiera jego rezerwację na stronie „Rezerwacje” i naciska „Report income”. Raport otwiera się z kwotą należną za rezerwację u góry. Ponieważ raport należy do tej rezerwacji, łatwo go sprawdzić.",
        image: { src: shot("report-income-button-in-booking"), alt: "Szczegóły rezerwacji z kwotą 70,00 € do pobrania i złotym przyciskiem Report income, obok linii Enter what you collected from this customer (widok angielski)" },
      },
      {
        name: "Wpisz to, co zapłacił klient, w odpowiednim polu",
        text: "Wpisz kwotę w odpowiednim polu: gotówka, przelew lub karta albo MobilePay. Naciśnij „Fill in”, żeby wpisać pełną kwotę naraz. Zapłata online z góry i kartą podarunkową też mają własne pola. Sprawdź, czy „Total collected” pokazuje, że kwota zgadza się z należną.",
        image: { src: shot("total-collected-matches-amount-due"), alt: "Linia Total collected na 70,00 € z napisem Matches the amount due, pod polem Gift card 2 i nad polem Tip (widok angielski)" },
      },
      {
        name: "Dodaj „Tip”, notatkę i naciśnij „Send report”",
        text: "Jeśli klient zostawił napiwek, wpisz go w „Tip”. Można też dodać notatkę i zdjęcie paragonu. Potem naciśnij „Send report”. Raport czeka teraz na zatwierdzenie przez właściciela.",
        image: { src: shot("send-income-report"), alt: "Koniec raportu przychodu z Total collected, polami Tip i Note oraz złotym przyciskiem Send report obok Close (widok angielski)" },
      },
      {
        name: "Właściciel otwiera „Income management”",
        text: "Stuknij „Income management”. U góry są suma przyjęta, kwota zatwierdzona, kwota oczekująca i napiwki. Poniżej widać każdy raport wysłany przez twój personel.",
      },
      {
        name: "Porównaj, a potem naciśnij „Approve” albo „Don't approve”",
        text: "Porównaj kwotę w każdym raporcie z kwotą należną, a potem naciśnij „Approve”. Jeśli kwota jest błędna, naciśnij „Don't approve”, żeby pracownik mógł ją poprawić. Żeby było szybciej, naciśnij przycisk zatwierdzania wszystkiego. Po zatwierdzeniu kwota przechodzi do „Approved”.",
        image: { src: shot("compare-report-with-amount-due"), alt: "Raport Waiting for approval obwiedziony złotą ramką z Sofią Rossi, masażem Relax, płatnością gotówką 70,00 €, kwotą Due 70,00 € oraz przyciskami Approve i Don't approve (widok angielski)" },
      },
      {
        name: "Sprawdź „By staff member” i włącz „Remind staff to report”",
        text: "Przewiń do „By staff member”, żeby zobaczyć, ile przyjęła każda osoba w danym okresie. Tuż poniżej włącz „Remind staff to report”: gdy rezerwacja skończyła się ponad 24 godziny temu bez raportu, aplikacja przypomina pracownikowi.",
        image: { src: shot("remind-staff-to-report"), alt: "Karta Remind staff to report obwiedziona złotą ramką z wyłączonym przełącznikiem i notatką o rezerwacjach zakończonych ponad 24 godziny temu bez raportu (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Gdzie personel raportuje pieniądze, które przyjął?",
      a: "Otwiera rezerwację klienta na stronie „Rezerwacje” i naciska „Report income”. Raport jest powiązany z tą rezerwacją, więc właściciel łatwo porówna go z kwotą należną.",
    },
    {
      q: "Czy napiwki są doliczane do przychodu salonu?",
      a: "Nie. Napiwki należą do pracownika i nie są doliczane do przychodu salonu. Zapisuje się je tylko do miesięcznej sumy napiwków.",
    },
    {
      q: "Co ma zrobić właściciel, jeśli kwota w raporcie jest błędna?",
      a: "Nacisnąć „Don't approve” przy tym raporcie. Raport niezatwierdzony wraca do pracownika do poprawy, a potem sprawdzasz go ponownie i zatwierdzasz.",
    },
    {
      q: "Jak zobaczyć, ile każda stylistka przyjęła w tym miesiącu?",
      a: "Otwórz „Income management” i spójrz na „By staff member”. Widać tam, ile przyjęła każda osoba w wybranym okresie, wraz z liczbą jej raportów.",
    },
    {
      q: "Jak personel raportuje klienta, który zapłacił pół gotówką, pół kartą?",
      a: "Wpisuje każdą kwotę w jej własne pole: część gotówkową w „Cash payment”, resztę w „Bank / card payment”. „Total collected” je sumuje i pokazuje, kiedy zgadzają się z kwotą należną.",
    },
    {
      q: "Co zrobić, jeśli personel zapomina raportować?",
      a: "Włącz „Remind staff to report” w „Income management”. Gdy opcja jest włączona, a rezerwacja skończyła się ponad 24 godziny temu bez raportu, aplikacja przypomina pracownikowi.",
    },
  ],
  related: ["thanh-toan-hoa-don", "lich-hen", "xuat-excel", "nhan-vien"],
};

export default article;
