import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thanh-toan-hoa-don/${name}.webp`;
const shot = (name: string) => `/wiki/thanh-toan-hoa-don/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "wystawianie-faktur-w-salonie-kosmetycznym",
  lesson: "thanh-toan-hoa-don",
  category: "salon",
  title: "Wystawianie faktur w salonie kosmetycznym: płatność przy kasie i faktura e-mailem lub kodem QR",
  metaTitle: "Wystawianie faktur w salonie kosmetycznym: płatność i QR",
  metaDescription:
    "Jak rozliczyć klienta w VaraaAi w salonie paznokci, fryzjerskim lub spa: dane do faktur, metoda płatności i faktura wysłana e-mailem lub kodem QR.",
  keyword: "wystawianie faktur w salonie kosmetycznym",
  keywords: [
    "rozliczenie klienta w salonie paznokci",
    "płatność przy kasie w salonie",
    "jak wystawić fakturę klientce salonu",
    "wysłanie faktury klientowi e-mailem",
    "faktura z kodem QR w salonie",
    "dane do faktury salonu",
    "rejestrowanie płatności gotówką, przelewem i kartą podarunkową",
  ],
  excerpt: "Dane do faktur uzupełniasz raz. Potem każdy klient to kilka dotknięć: otwórz rezerwację, „Pay at the counter”, wybierz metodę, potwierdź i wyślij fakturę.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-va-nhan-vien-cam-dien-thoai-tai-quay-salon"),
    alt: "Rudowłosa kobieta i jasnowłosy mężczyzna w garniturze stoją po obu stronach marmurowej lady salonu, każde z telefonem w ręku, uśmiechnięci",
  },
  takeaways: [
    "Zrób to najpierw raz: uzupełnij **„Dane do faktur”** w „Ustawieniach”. Dopóki nie są kompletne, nie można potwierdzać płatności.",
    "Gdy klient przychodzi zapłacić: otwórz „Rezerwacje”, dotknij jego rezerwacji i naciśnij **„Pay at the counter”**.",
    "Są trzy metody płatności: **„Cash”, „Bank transfer” i „Gift card”**. Wybierz właściwą, żeby raporty przychodów były dokładne.",
    "Po naciśnięciu „Confirm payment” ekran pokazuje „Payment confirmed” z numerem faktury.",
    "Trzy sposoby przekazania faktury klientowi: „View / download invoice”, jego e-mail i „Send” albo „Show QR code” do zeskanowania.",
  ],
  intro: [
    "Właściciele, którzy szukają, jak ogarnąć wystawianie faktur w salonie kosmetycznym, rzadko potrzebują skomplikowanej kasy. Potrzebują trzech rzeczy, które przy ladzie mają przebiegać gładko: wiedzieć, ile klient jest winien, zapisać, jak zapłacił, i wręczyć porządną fakturę. Gdy wizyta jest już w VaraaAi, wszystkie trzy zaczynają się od rezerwacji klienta, bo usługa i cena są już na miejscu.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Checkout and invoices”. Uzupełnisz dane do faktur, zapiszesz płatność od początku do końca i wyślesz fakturę każdemu klientowi w sposób, który mu odpowiada.",
  ],
  sections: [
    {
      id: "dlaczego-zapisywac-platnosci-przy-kasie-prosto-z-rezerwacji",
      title: "Dlaczego zapisywać płatności przy kasie, prosto z rezerwacji",
      blocks: [
        { p: "W wielu salonach pieniądze przyjmuje się przy ladzie, a księgi uzupełnia na koniec dnia z pamięci. Właśnie w tych kilku godzinach wkradają się błędy: zapomniany przelew, karta podarunkowa zapamiętana jako gotówka. Zapisanie płatności, gdy klient stoi jeszcze przy ladzie, ustala liczby, póki wszystko masz przed oczami." },
        { p: "Robienie tego z rezerwacji oszczędza też pisanie. Usługa, cena i imię klienta są już w kalendarzu. Sprawdzasz kwotę, wybierasz metodę płatności i potwierdzasz, wszystko w kilku dotknięciach." },
        { p: "Korzysta też klient. Dostaje fakturę w telefonie albo w skrzynce, z nazwą firmy salonu, adresem i identyfikatorem firmy. Klient, który potrzebuje dokumentu, ma od razu jasną fakturę, zamiast czekać na odręczną." },
      ],
    },
    {
      id: "dane-do-faktur-twojego-salonu-praca-na-jeden-raz-przed-pierw",
      title: "Dane do faktur twojego salonu: praca na jeden raz przed pierwszą płatnością",
      blocks: [
        { p: "Przed pierwszą płatnością uzupełnij „Dane do faktur” w „Ustawieniach”. Uwaga na ekranie mówi to wprost: uzupełnij je, zanim wystawisz fakturę przyciskiem „Pay at the counter”. Są cztery pola:" },
        {
          table: {
            head: ["Pole", "Co wpisać", "Przykładowy salon z filmu"],
            rows: [
              ["„Nazwa firmy”", "Pełna nazwa prawna firmy, która może się różnić od nazwy na szyldzie", "Lumi Beauty SARL"],
              ["„Adres firmy”", "Adres siedziby firmy", "10 Rue de Rivoli, 75004 Paris"],
              ["„NIP / numer identyfikacji podatkowej”", "Numer nadany w miejscu, gdzie firma jest zarejestrowana", "FR 00 000 000 000"],
              ["„VAT (%)”", "Stawka VAT obowiązująca przy twoich usługach", "20"],
            ],
          },
        },
        { img: { src: shot("invoice-details-company-name-address"), alt: "Część Invoice details w Ustawieniach z polem Company name, polem Company address w złotym obrysie, Business ID / tax number, VAT (%) i przyciskiem Save invoice details" } },
        { p: "Te cztery dane pojawiają się na każdej fakturze wystawianej przez salon, więc skopiuj je z rejestracji działalności zamiast wpisywać z pamięci. Gdy skończysz, naciśnij „Zapisz dane do faktur”." },
        { note: "Stawki VAT i to, co musi znaleźć się na fakturze, różnią się w zależności od kraju. 20 w filmie to tylko przykład przykładowego salonu. Zapytaj w księgowości albo w urzędzie skarbowym tam, gdzie działasz, żeby wpisać właściwe liczby.", kind: "warn", title: "Przepisy podatkowe różnią się w zależności od kraju" },
        { p: "Ta część jest opisana także w poradniku o [regulaminie salonu i płatnościach](lesson:thanh-toan-chinh-sach), gdzie ustawiasz też termin odwoływania wizyt i dane bankowe do przelewów." },
      ],
    },
    {
      id: "zapisywanie-platnosci-gotowka-przelewem-i-karta-podarunkowa",
      title: "Zapisywanie płatności gotówką, przelewem i kartą podarunkową",
      blocks: [
        { p: "Kasa ma trzy wybory w „Payment method”. Wybierz ten, który odpowiada temu, jak klient przed chwilą zapłacił:" },
        {
          table: {
            head: ["Metoda", "Kiedy wybrać"],
            rows: [
              ["„Cash”", "Klient płaci gotówką przy ladzie"],
              ["„Bank transfer”", "Klient płaci przez bank, na przykład przelewem"],
              ["„Gift card”", "Klient płaci jedną z kart podarunkowych salonu"],
            ],
          },
        },
        { img: { src: shot("payment-method-cash-bank-transfer-gift-card"), alt: "Okno Pay at the counter z masażem Relax za 70 EUR, sumą 70,00 € i metodami płatności Cash, Bank transfer i Gift card, z Bank transfer w złotym obrysie" } },
        { p: "Wybór właściwej metody sprawia, że raporty przychodów są dokładne. Na koniec dnia gotówka w kasetce powinna zgadzać się z sumą wszystkich płatności „Cash”. Jeden błędny wybór oznacza kasę, która się nie zgadza, i brak pojęcia dlaczego." },
        { p: "Nad metodą płatności widać usługę z ceną i wiersz „Total”. Cenę możesz w razie potrzeby zmienić, na przykład gdy klient coś dodał lub zrezygnował w porównaniu z rezerwacją. Poniżej jest „Add info to the receipt” na notatkę do tej płatności." },
        { p: "Jeśli salon nie sprzedaje jeszcze kart podarunkowych, zajrzyj do lekcji o [kartach podarunkowych salonu](lesson:the-qua-tang-salon), żeby je uruchomić." },
      ],
    },
    {
      id: "trzy-sposoby-wyslania-faktury-pobranie-e-mail-lub-kod-qr",
      title: "Trzy sposoby wysłania faktury: pobranie, e-mail lub kod QR",
      blocks: [
        { p: "Gdy naciśniesz „Confirm payment”, ekran pokazuje „Payment confirmed” z numerem faktury i kwotą. Tuż pod spodem są trzy sposoby przekazania faktury klientowi:" },
        {
          table: {
            head: ["Sposób", "Co robisz", "Dla kogo"],
            rows: [
              ["Otwarcie faktury", "Naciskasz „View / download invoice”", "Sprawdzenie faktury albo pobranie pliku"],
              ["E-mail", "Wpisujesz e-mail klienta w „Email the invoice” i naciskasz „Send”", "Klienci, którzy chcą mieć fakturę w skrzynce, żeby ją zachować lub przesłać dalej"],
              ["Kod QR", "Naciskasz „Show QR code” i pozwalasz klientowi zeskanować ekran", "Klienci, którzy chcą mieć fakturę od razu w telefonie, bez e-maila"],
            ],
          },
        },
        { img: { src: shot("payment-confirmed-view-download-invoice"), alt: "Ekran Payment confirmed z numerem faktury, 70,00 €, przyciskiem View / download invoice w złotym obrysie, polem Email the invoice i Show QR code" } },
        { p: "Kod QR to najszybsza opcja, gdy klient stoi przed tobą: skanuje go i faktura otwiera się w jego telefonie, a ty nie musisz pytać o adres e-mail i go wpisywać. Stronę klienta, czyli skanowanie i ponowne otwieranie faktury, opisuje poradnik o [fakturze z salonu przez kod QR](lesson:hoa-don)." },
        { img: { src: shot("show-qr-code-for-invoice"), alt: "Ekran Payment confirmed z przyciskiem Show QR code w złotym obrysie, a poniżej View / download invoice i pole Email the invoice" } },
      ],
    },
    {
      id: "typowe-sytuacje-przy-kasie",
      title: "Typowe sytuacje przy kasie",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Naciskasz potwierdzenie, ale strona prosi o dane do faktur", "Przejdź do „Ustawienia”, uzupełnij „Dane do faktur” i naciśnij „Zapisz dane do faktur”. Potem wróć i potwierdź płatność"],
              ["Przyjęta kwota różni się od ceny w rezerwacji", "Zmień cenę w kasie, zanim naciśniesz „Confirm payment”"],
              ["Klient nie chce e-maila", "Naciśnij „Show QR code”, żeby mógł zeskanować i pobrać fakturę"],
              ["Klient płaci kartą podarunkową", "Wybierz „Gift card” w „Payment method”"],
              ["Potrzebujesz notatki do tej płatności", "Wpisz ją w „Add info to the receipt”"],
            ],
          },
        },
        { p: "Kasa zapisuje, ile klient zapłacił. Jeśli w salonie pracuje kilka osób i chcesz wiedzieć, ile przyjęła każda z nich, napiwki łącznie, przeczytaj poradnik o [raportach przychodów pracowników](lesson:doanh-thu-nhan-vien). Wszystko inne w kalendarzu, od dodawania rezerwacji po oznaczanie nieobecności, jest w poradniku o [kalendarzu wizyt w salonie](lesson:lich-hen)." },
      ],
    },
  ],
  howTo: {
    title: "Jak rozliczyć klienta i wysłać fakturę w VaraaAi: kroki",
    id: "jak-rozliczyc-klienta-i-wyslac-fakture-w-varaaai-kroki",
    after: "dane-do-faktur-twojego-salonu-praca-na-jeden-raz-przed-pierw",
    lead: "Pierwszy krok robi się raz. Kolejnych pięć powtarza się przy każdym kliencie, który przychodzi zapłacić, w kolejności z filmu z lekcji.",
    steps: [
      {
        name: "Uzupełnij „Dane do faktur” w „Ustawieniach”",
        text: "Otwórz „Ustawienia” i przewiń do „Dane do faktur”. Wpisz „Nazwa firmy”, „Adres firmy”, „NIP / numer identyfikacji podatkowej” i „VAT (%)”, potem naciśnij „Zapisz dane do faktur”. Robisz to tylko raz.",
        image: { src: shot("vat-and-save-invoice-details"), alt: "Pola Company address, Business ID / tax number i VAT (%) z polem VAT w złotym obrysie i przyciskiem Save invoice details poniżej" },
      },
      {
        name: "Otwórz „Rezerwacje” i dotknij rezerwacji klienta",
        text: "Gdy klient został obsłużony i podchodzi do lady, otwórz „Rezerwacje” i dotknij jego rezerwacji. W szczegółach zobaczysz usługę, godzinę i kwotę do pobrania.",
        image: { src: shot("open-the-customers-booking"), alt: "Kalendarz dnia z trzema osobami z zespołu i rezerwacją masażu Relax Sofii Rossi w godzinach 10:45–11:45 w kolumnie Léa w złotym obrysie" },
      },
      {
        name: "Naciśnij „Pay at the counter”",
        text: "W szczegółach rezerwacji naciśnij „Pay at the counter”. Kasa otwiera się z usługą i ceną wziętą z rezerwacji, więc nie wpisujesz ich ponownie.",
        image: { src: shot("pay-at-the-counter-in-booking-details"), alt: "Szczegóły rezerwacji masażu Relax z 70,00 € do pobrania i przyciskiem Pay at the counter w złotym obrysie obok Complete" },
      },
      {
        name: "Sprawdź kwotę i wybierz „Payment method”",
        text: "Przejrzyj wiersz „Total” i w razie potrzeby zmień cenę. Potem wybierz „Payment method”: „Cash”, „Bank transfer” albo „Gift card”, zgodnie z tym, jak klient przed chwilą zapłacił.",
        image: { src: shot("check-total-before-payment"), alt: "Okno Pay at the counter z wierszem masażu Relax za 70 EUR i sumą Total 70,00 € w złotym obrysie, poniżej metody płatności" },
      },
      {
        name: "Naciśnij „Confirm payment”",
        text: "W razie potrzeby dopisz notatkę w „Add info to the receipt”. Potem naciśnij „Confirm payment”. Ekran pokazuje „Payment confirmed” z numerem faktury.",
        image: { src: shot("add-info-to-receipt-confirm-payment"), alt: "Okno Pay at the counter z polem Add info to the receipt i czarnym przyciskiem Confirm payment w złotym obrysie obok Cancel" },
      },
      {
        name: "Wyślij fakturę klientowi",
        text: "Naciśnij „View / download invoice”, żeby ją otworzyć. Żeby ją wysłać, wpisz e-mail klienta w „Email the invoice” i naciśnij „Send”. Albo naciśnij „Show QR code”: klient skanuje go i faktura otwiera się w jego telefonie.",
        image: { src: shot("email-the-invoice-send"), alt: "Ekran Payment confirmed z polem Email the invoice i przyciskiem Send w złotym obrysie, a poniżej Show QR code i Close" },
      },
    ],
  },
  faq: [
    {
      q: "Co muszę zrobić przed potwierdzeniem pierwszej płatności w VaraaAi?",
      a: "Uzupełnić dane do faktur w „Ustawieniach”: nazwę firmy, adres firmy, identyfikator firmy lub numer podatkowy i VAT. Pojawiają się one na fakturze. Dopóki nie są uzupełnione, nie można potwierdzać płatności, a strona przypomina, żeby najpierw uzupełnić je w Ustawieniach.",
    },
    {
      q: "Ile metod płatności mogę wybrać przy kasie?",
      a: "Trzy: „Cash”, „Bank transfer” i „Gift card”. Wybierz tę, która odpowiada temu, jak klient zapłacił, żeby raporty przychodów były dokładne.",
    },
    {
      q: "Jak klient dostaje fakturę od razu w telefonie?",
      a: "Po potwierdzeniu płatności naciśnij „Show QR code” i pozwól klientowi zeskanować kod. Faktura otworzy się w jego telefonie. Możesz też wpisać jego e-mail i nacisnąć „Send”.",
    },
    {
      q: "Czy mogę zmienić cenę w kasie?",
      a: "Tak. Kasa pokazuje kwotę wziętą z rezerwacji i w razie potrzeby możesz zmienić cenę, zanim naciśniesz „Confirm payment”.",
    },
    {
      q: "Od czego zacząć rozliczanie klienta?",
      a: "Od strony „Rezerwacje”. Dotknij rezerwacji klienta, żeby otworzyć szczegóły, potem naciśnij „Pay at the counter”. Kasa otworzy się z usługą i kwotą tej rezerwacji.",
    },
    {
      q: "Jaką stawkę VAT wpisać na fakturach salonu?",
      a: "Stawkę w polu „VAT (%)” wpisujesz samodzielnie w „Dane do faktur”. Stawki różnią się w zależności od kraju, więc zapytaj w księgowości albo w urzędzie skarbowym tam, gdzie działa salon, żeby wpisać właściwą.",
    },
  ],
  related: ["lich-hen", "doanh-thu-nhan-vien", "thanh-toan-chinh-sach", "the-qua-tang-salon"],
};

export default article;
