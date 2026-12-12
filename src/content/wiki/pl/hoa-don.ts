import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hoa-don/${name}.webp`;
const shot = (name: string) => `/wiki/hoa-don/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "faktura-z-salonu-przez-kod-qr",
  lesson: "hoa-don",
  category: "booking",
  title: "Faktura z salonu przez kod QR: dokument zakupu na telefonie przy ladzie lub w e-mailu",
  metaTitle: "Faktura z salonu przez kod QR: dokument na twoim telefonie",
  metaDescription:
    "Jak dostać fakturę z salonu przez kod QR po zabiegu: zeskanuj kod z ekranu salonu, przeczytaj usługi, VAT i sumę, zapisz link albo poproś o wysłanie e-mailem.",
  keyword: "faktura z salonu przez kod QR",
  keywords: [
    "elektroniczny paragon z salonu",
    "zeskanować kod QR po fakturę",
    "faktura za zabieg kosmetyczny na firmę",
    "faktura z salonu e-mailem",
    "jak zapisać dokument zakupu z salonu fryzjerskiego",
    "elektroniczna faktura z salonu",
  ],
  excerpt: "Zeskanuj kod QR z ekranu salonu przy płatności, a faktura otworzy się na twoim telefonie. Nie jesteś przy ladzie? Poproś obsługę o wysłanie jej e-mailem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-thanh-toan-tai-quay-salon-va-nhan-hoa-don-tren-dien-thoai"),
    alt: "Kobieta z telefonem w ręku stoi przy ladzie salonu naprzeciw uśmiechniętej blond recepcjonistki, na ladzie leży terminal kartowy",
  },
  takeaways: [
    "Gdy płacisz przy ladzie, poproś obsługę o naciśnięcie **„Show QR code”** na ekranie salonu.",
    "Otwórz aparat w telefonie i zeskanuj kod: faktura od razu otworzy się w przeglądarce.",
    "Faktura pokazuje nazwę salonu, numer faktury, datę i godzinę, usługi, podatek, sumę i sposób płatności.",
    "**Zrób zrzut ekranu** albo **zapisz link**, żeby w każdej chwili móc ją obejrzeć ponownie.",
    "Nie jesteś przy ladzie? Poproś obsługę o wysłanie faktury e-mailem, a potem stuknij link w wiadomości.",
  ],
  intro: [
    "Papierowy paragon po zabiegu kosmetycznym zwykle leży parę dni w kieszeni płaszcza, a potem znika, akurat gdy trzeba sprawdzić wydatki albo wysłać go do firmy. W salonach korzystających z VaraaAi dostajesz fakturę z salonu przez kod QR: jedno skanowanie przy ladzie i faktura jest na twoim telefonie.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Open your invoice with a QR code”. Dowiesz się, który przycisk naciska obsługa, jak zeskanować kod, co mówi każda część faktury, jak ją zachować, żeby później łatwo ją znaleźć, i co zrobić, gdy nie jesteś przy ladzie.",
  ],
  sections: [
    {
      id: "do-czego-przydaje-sie-faktura-na-telefonie",
      title: "Do czego przydaje się faktura na telefonie",
      blocks: [
        { p: "Lekcja podaje dwa powody, dla których klienci chcą zachować fakturę: żeby sprawdzić ją później i żeby wysłać do firmy. Pierwszy zna każdy, kto pilnuje wydatków: co było robione ostatnio, ile kosztowało i jak zapłacono. Drugi dotyczy osób, którym pracodawca zwraca część kosztów i potrzebuje na to dokumentu." },
        { p: "Oba są prostsze, gdy faktura to link, a nie świstek papieru. Link się nie gniecie ani nie blaknie, a przekazanie go komuś zajmuje kilka sekund." },
        { note: "Nie potrzebujesz osobnej aplikacji, żeby dostać fakturę. W lekcji kod skanuje aparat w telefonie, a faktura otwiera się w przeglądarce.", kind: "info", title: "Czego potrzebujesz" },
      ],
    },
    {
      id: "jak-czytac-fakture-co-mowi-kazda-czesc",
      title: "Jak czytać fakturę: co mówi każda część",
      blocks: [
        { p: "Faktura czyta się od góry do dołu: kto sprzedał, komu, co i za ile. Tabela odpowiada przykładowej fakturze z filmu w lekcji." },
        {
          table: {
            head: ["Część faktury", "Co pokazuje"],
            rows: [
              ["Nazwa salonu", "Nazwa i adres miejsca, w którym wykonano zabieg"],
              ["Numer faktury, data i godzina", "Własny numer faktury i moment jej wystawienia. Podaj go, gdy pytasz salon o płatność"],
              ["Kod QR „Zeskanuj, aby zobaczyć tę fakturę”", "Kod, który później znów otworzy tę samą fakturę"],
              ["Usługi", "Każda usługa, którą wykonano, z ilością, ceną jednostkową i sumą"],
              ["Podatek i suma", "Suma częściowa, VAT i zapłacona kwota razem"],
              ["Forma płatności", "Jak zapłacono, na przykład gotówką"],
            ],
          },
        },
        { img: { src: shot("vat-total-and-payment-method"), alt: "Koniec faktury na telefonie zaznaczony na złoto, z sumą częściową, VAT 20%, kwotą razem i formą płatności Cash (widok angielski)", caption: "Podatek, suma i forma płatności są na końcu faktury." } },
        { p: "Przejrzyj fakturę, gdy jeszcze stoisz przy ladzie. Jeśli brakuje jakiejś usługi albo kwota różni się od tej, którą właśnie zapłacono, znacznie łatwiej wyjaśnić to od razu niż po kilku dniach." },
      ],
    },
    {
      id: "skan-przy-ladzie-albo-faktura-e-mailem",
      title: "Skan przy ladzie albo faktura e-mailem",
      blocks: [
        { p: "Faktura może do ciebie dotrzeć na dwa sposoby i oba prowadzą do tej samej strony z fakturą." },
        {
          table: {
            head: ["Sposób", "Co robisz", "Kiedy to dla ciebie"],
            rows: [
              ["Skan kodu QR przy ladzie", "Poproś obsługę o naciśnięcie „Show QR code” i zeskanuj kod aparatem w telefonie", "Stoisz przy ladzie z telefonem w ręku"],
              ["E-mailem", "Poproś obsługę o wysłanie faktury e-mailem, otwórz wiadomość i stuknij link", "Salon jest już za tobą, telefon się rozładował albo za usługę zapłacił ktoś inny"],
            ],
          },
        },
        { note: "Gdy prosisz o fakturę e-mailem, przeliteruj adres powoli i poproś obsługę o odczytanie go z powrotem. Jeden błędny znak i faktura trafi w niewłaściwe miejsce.", kind: "tip", title: "Przeliteruj e-mail wyraźnie" },
      ],
    },
    {
      id: "jak-zachowac-fakture-zeby-ja-pozniej-znalezc",
      title: "Jak zachować fakturę, żeby ją później znaleźć",
      blocks: [
        { p: "Lekcja proponuje dwa sposoby zachowania faktury: zrzut ekranu albo zapisany link. Każdy ma swoje zalety." },
        {
          ul: [
            "**Zrzut ekranu:** najszybszy i działa bez połączenia. Długa faktura może wymagać dwóch zrzutów, żeby objąć i usługi, i sumę.",
            "**Zapisany link:** ponownie otwiera całą fakturę. Dodaj stronę do zakładek w przeglądarce albo wyślij link sobie w komunikatorze.",
            "**Kod QR na fakturze:** faktura ma własny kod „Zeskanuj, aby zobaczyć tę fakturę”. Jeśli zrobisz zrzut ekranu górnej części faktury, następnym razem możesz po prostu zeskanować kod z tego zdjęcia.",
          ],
        },
        { img: { src: shot("services-and-prices-on-invoice"), alt: "Faktura na telefonie z wierszem usługi Gel manicure, ilością, ceną jednostkową i sumą zaznaczonymi na złoto (widok angielski)", caption: "Robiąc zrzut ekranu, uwzględnij i usługi, i sumę." } },
        { note: "To, jakie dokumenty firma przyjmuje do zwrotu kosztów, zależy od firmy i kraju. Zanim wyślesz fakturę, zapytaj dział finansowy, czy wystarczy link lub zrzut ekranu, czy potrzebuje więcej danych od salonu.", kind: "warn", title: "Wysyłanie faktury do firmy" },
      ],
    },
    {
      id: "typowe-sytuacje-przy-odbiorze-faktury-z-salonu",
      title: "Typowe sytuacje przy odbiorze faktury z salonu",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Obsługa nie proponuje kodu", "Powiedz, że chcesz fakturę, i poproś o naciśnięcie „Show QR code” na ekranie salonu"],
              ["Aparat nie odczytuje kodu", "Trzymaj telefon trochę bliżej i nieruchomo oraz unikaj odblasków na ekranie"],
              ["Przypominasz sobie dopiero po wyjściu", "Skontaktuj się z salonem i poproś o fakturę e-mailem"],
              ["Strona faktury została przypadkiem zamknięta", "Otwórz zapisany link jeszcze raz albo zeskanuj kod QR ze zrzutu ekranu faktury"],
              ["Na fakturze brakuje usługi lub jest błędna", "Powiedz od razu obsłudze przy ladzie, żeby salon mógł to sprawdzić"],
            ],
          },
        },
        { p: "Żeby skontaktować się z salonem już w domu, możesz [napisać do salonu](lesson:chat-voi-salon) w VaraaAi albo znaleźć jego numer telefonu w [Moich rezerwacjach](lesson:lich-hen-cua-toi). Ta sekcja pokazuje też datę, godzinę i cenę każdej wizyty." },
        { p: "Jeśli płacisz [kartą podarunkową](lesson:the-qua-tang) albo zbierasz punkty na [karcie lojalnościowej](lesson:the-thanh-vien), przy ladzie jest też moment, żeby pokazać obsłudze kod tej karty." },
        { note: "Salony przyjmują płatność przy ladzie, wysyłają faktury e-mailem albo pozwalają klientom zeskanować kod QR ze swojego panelu. Zobacz lekcję [Płatność i faktury](lesson:thanh-toan-hoa-don).", kind: "info", title: "Prowadzisz salon?" },
      ],
    },
  ],
  howTo: {
    title: "Jak otworzyć fakturę z salonu przez kod QR",
    id: "jak-otworzyc-fakture-z-salonu-przez-kod-qr",
    after: "do-czego-przydaje-sie-faktura-na-telefonie",
    lead: "Pierwsze trzy kroki dzieją się przy ladzie i zajmują mniej niż minutę. Pozostałe są na wypadek, gdy nie jesteś przy ladzie albo chcesz ponownie otworzyć fakturę.",
    steps: [
      {
        name: "Poproś obsługę o naciśnięcie „Show QR code”",
        text: "Po zapłacie ekran salonu pokazuje „Payment confirmed” z numerem faktury i kwotą. Poproś obsługę o naciśnięcie „Show QR code”. Na ekranie pojawi się kod QR do zeskanowania.",
        image: { src: shot("salon-screen-payment-confirmed"), alt: "Ekran salonu z napisem Payment confirmed, numerem faktury i kwotą 45 €, nad przyciskiem View / download invoice i polem Email the invoice (widok angielski)" },
      },
      {
        name: "Zeskanuj kod aparatem w telefonie",
        text: "Otwórz aparat w telefonie i skieruj go na kod QR. Stuknij link, który zaproponuje telefon. Faktura od razu otworzy się w przeglądarce.",
        image: { src: shot("invoice-qr-code-on-salon-screen"), alt: "Kod QR na ekranie salonu zaznaczony na złoto, pod nim wiersz Customer scans to download the invoice (widok angielski)" },
      },
      {
        name: "Przeczytaj fakturę",
        text: "Sprawdź u góry nazwę salonu, numer faktury, datę i godzinę. Przewiń w dół do usług, podatku, sumy i formy płatności. Jeśli coś wygląda źle, od razu zapytaj obsługę.",
        image: { src: shot("invoice-opens-on-phone-after-scan"), alt: "Górna część faktury na telefonie zaznaczona na złoto, z nazwą salonu, adresem, numerem faktury, datą i godziną oraz małym kodem QR" },
      },
      {
        name: "Zrób zrzut ekranu albo zapisz link",
        text: "Zrób zrzut ekranu faktury albo zapisz link do strony, żeby móc ją obejrzeć, kiedy zechcesz. Jeśli musisz wysłać ją do firmy, najłatwiej przesłać dalej link.",
      },
      {
        name: "Nie jesteś przy ladzie: poproś o fakturę e-mailem",
        text: "Jeśli nie jesteś przy ladzie, obsługa może wysłać ci fakturę e-mailem. Otwórz wiadomość i stuknij link, a faktura otworzy się dokładnie tak samo jak po zeskanowaniu kodu.",
        image: { src: shot("email-the-invoice-to-customer"), alt: "Ekran salonu z polem Email the invoice i przyciskiem Send zaznaczonymi na złoto oraz przyciskiem Show QR code poniżej (widok angielski)" },
      },
      {
        name: "Następnym razem: zeskanuj kod QR z faktury",
        text: "Faktura ma własny kod QR z napisem „Zeskanuj, aby zobaczyć tę fakturę”. Gdy znów jej potrzebujesz, zeskanuj ten kod zamiast szukać starego linku.",
        image: { src: shot("scan-to-view-this-invoice-qr"), alt: "Faktura salonu na telefonie z małym kodem QR obok numeru faktury zaznaczonym na złoto" },
      },
    ],
  },
  faq: [
    {
      q: "Jak dostać fakturę na telefon przy ladzie w salonie?",
      a: "Poproś obsługę o naciśnięcie „Show QR code” na ekranie salonu, a potem otwórz aparat w telefonie i zeskanuj kod. Faktura od razu otworzy się w przeglądarce.",
    },
    {
      q: "Co pokazuje faktura z salonu?",
      a: "Nazwę salonu, numer faktury, datę i godzinę, wykonane usługi, podatek, sumę i sposób płatności. To wystarczy, żeby ją zachować albo wysłać do firmy.",
    },
    {
      q: "Jestem już po wyjściu z salonu. Jak dostać fakturę?",
      a: "Poproś obsługę o wysłanie faktury e-mailem. W wiadomości jest link; stuknij go, a zobaczysz fakturę bez wracania do salonu.",
    },
    {
      q: "Jak znów znaleźć starą fakturę?",
      a: "Otwórz zrzut ekranu lub zapisany link. Faktura ma też własny kod QR „Zeskanuj, aby zobaczyć tę fakturę”, więc następnym razem możesz po prostu zeskanować go.",
    },
    {
      q: "Czy muszę instalować aplikację, żeby zeskanować kod z faktury?",
      a: "W lekcji kod skanuje aparat w telefonie, a faktura otwiera się w przeglądarce. Potrzebujesz tylko telefonu.",
    },
    {
      q: "Czy mogę wysłać tę fakturę do firmy?",
      a: "Faktura pokazuje nazwę salonu, numer faktury, usługi, podatek, sumę i formę płatności, a ty możesz przesłać ją dalej jako link lub zrzut ekranu. To, jakie dokumenty przyjmie twoja firma, zależy od jej własnych zasad, więc zapytaj dział finansowy.",
    },
  ],
  related: ["the-qua-tang", "the-thanh-vien", "theo-doi-salon", "lich-hen-cua-toi"],
};

export default article;
