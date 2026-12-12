import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-tich-diem/${name}.webp`;
const shot = (name: string) => `/wiki/the-tich-diem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "program-lojalnosciowy-dla-klientow-salonu",
  lesson: "the-tich-diem",
  category: "marketing",
  title: "Program lojalnościowy dla klientów salonu: ustaw karty QR, dodawaj punkty i wydawaj stałym klientom rabat",
  metaTitle: "Program lojalnościowy dla klientów salonu z kartami QR",
  metaDescription:
    "Jak prowadzić program lojalnościowy w salonie w VaraaAi: ustal liczbę wizyt do rabatu, aktywuj karty QR i dodawaj punkt przy każdej wizycie klienta.",
  keyword: "program lojalnościowy dla klientów",
  keywords: [
    "program lojalnościowy dla spa",
    "karta lojalnościowa dla salonu paznokci",
    "rabat dla stałych klientów",
    "oprogramowanie lojalnościowe dla salonu",
    "jak zatrzymać stałych klientów w salonie fryzjerskim",
    "dodawanie punktów lojalnościowych kodem QR",
    "jaki rabat dać stałym klientom",
  ],
  excerpt: "Każda wizyta daje punkt, a odpowiednia liczba punktów daje rabat. Ustaw raz trzy liczby, wyślij każdemu klientowi e-mailem kartę QR i naciskaj „Add 1 ticket”, gdy przyjdzie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("le-tan-don-khach-tai-quay-salon-sang-trong"),
    alt: "Uśmiechnięta recepcjonistka w śliwkowym kostiumie wyciąga rękę, żeby przywitać klientkę w kremowym płaszczu przy marmurowej ladzie salonu, a za nimi czekają klienci",
  },
  takeaways: [
    "Program działa według jednej zasady: **każda wizyta daje punkt, a odpowiednia liczba punktów daje rabat**. Na ekranie punkty nazywają się „tickets”.",
    "Wypełnij trzy pola w „Program settings”: „Visits needed for a discount”, „Discount (%)” i „Card price (0 = free)”.",
    "Żeby dać klientowi kartę, potrzebujesz tylko jego imienia i e-maila: naciśnij **„Activate and email the QR”**.",
    "Gdy klient przyjdzie, zeskanuj kod QR albo wpisz kod wydrukowany na karcie, a potem naciśnij **„Add 1 ticket”**.",
    "Punkt jest dodawany tylko wtedy, gdy klient ma wizytę z przeszłości, która nie została jeszcze zeskanowana, więc punkty nigdy nie wyprzedzą prawdziwych wizyt.",
  ],
  intro: [
    "Program lojalnościowy dla klientów salonu nie musi być tak skomplikowany jak ten linii lotniczej czy supermarketu. Salon kosmetyczny potrzebuje jednej łatwej do zrozumienia obietnicy: przyjdź określoną liczbę razy, a dostaniesz rabat. Stali klienci to najcenniejsze, co ma twój salon, a ta obietnica daje im jeszcze jeden powód, żeby nie próbować gdzie indziej.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „QR loyalty cards in the dashboard”. Nauczysz się ustawiać program, aktywować kartę klientowi, dodawać punkty przy wizytach i sprawdzać, kto jest blisko swojego rabatu.",
  ],
  sections: [
    {
      id: "jak-dziala-program-lojalnosciowy-dla-klientow-w-salonie-spa",
      title: "Jak działa program lojalnościowy dla klientów w salonie spa lub paznokci",
      blocks: [
        { p: "W VaraaAi program lojalnościowy znajdziesz w zakładce „Karty lojalnościowe” w panelu salonu. Linijka na górze strony podsumowuje cały proces: daj klientom kartę lojalnościową, skanuj ją przy każdej wizycie i przyznawaj nagrody." },
        {
          ol: [
            "Raz ustalasz zasadę: ile wizyt daje rabat i ile procent wynosi.",
            "Aktywujesz kartę dla klienta. Dostaje ją e-mailem z kodem QR.",
            "Przy każdej wizycie skanujesz kod i dodajesz jeden punkt.",
            "Gdy klient ma wystarczająco punktów, jego karta pokazuje czekającą nagrodę. Dajesz mu rabat i dalej dodajesz punkty jak zwykle.",
          ],
        },
        { p: "W panelu jednostka, którą klient zbiera, nazywa się **ticket** (u nas: punkt), a ekran skanowania nazywa kartę klienta kartą członkowską programu lojalnościowego. To, co widzi klient, pokazuje poradnik o [karcie lojalnościowej salonu](lesson:the-thanh-vien), napisany z jego perspektywy." },
      ],
    },
    {
      id: "kiedy-karty-lojalnosciowe-sie-otwieraja-i-co-przygotowac",
      title: "Kiedy „Karty lojalnościowe” się otwierają i co przygotować",
      blocks: [
        { note: "„Karty lojalnościowe” odblokowują się, gdy profil twojego salonu jest wypełniony co najmniej w 85%. Wartość widać na karcie „Profile completeness” w Ustawieniach. Jeśli salon jeszcze nie osiągnął tego progu, poradnik o [profilu salonu](lesson:ho-so-salon) pokazuje, jak uzupełnić opis, logo i zdjęcie w tle.", kind: "info", title: "Profil wypełniony co najmniej w 85%" },
        { p: "Zanim cokolwiek wpiszesz, zdecyduj na papierze o trzech sprawach:" },
        {
          ul: [
            "**Ile wizyt daje rabat.** Przykład w filmie z lekcji to 5 wizyt.",
            "**Jak duży jest rabat.** Przykład z filmu to 15%.",
            "**Czy karta jest darmowa, czy sprzedawana.** Zostaw cenę 0 dla darmowej karty albo ustaw cenę, jeśli chcesz ją sprzedawać.",
          ],
        },
        { p: "Potrzebujesz też e-maila klienta, żeby wysłać kartę. Jeśli twój zespół przyzwyczai się pytać o e-mail przy rezerwacji lub płatności, aktywowanie kart będzie dużo szybsze." },
      ],
    },
    {
      id: "jaki-rabat-dla-stalych-klientow-trzy-pola-w-program-settings",
      title: "Jaki rabat dla stałych klientów: trzy pola w „Program settings”",
      blocks: [
        {
          table: {
            head: ["Pole", "Co oznacza", "Jak o nim myśleć"],
            rows: [
              ["„Visits needed for a discount”", "Ile punktów klient potrzebuje do nagrody", "Na tyle blisko, żeby klient, który przychodzi regularnie, widział, że to w jego zasięgu"],
              ["„Discount (%)”", "Rabat, który klient dostaje po zebraniu kompletu punktów", "Wart zbierania dla klienta i do udźwignięcia dla ciebie, gdy wielu klientów osiągnie go naraz"],
              ["„Card price (0 = free)”", "Cena karty, z walutą", "Zostaw 0, jeśli chcesz, żeby jak najwięcej klientów miało kartę"],
            ],
          },
        },
        { p: "Lekcja nie zaleca konkretnej liczby, bo zależy ona od twoich cen i od tego, jak często przychodzą klienci. Jeden sposób na sprawdzenie siebie: policz, jak długo przeciętny stały klient zbierałby wystarczającą liczbę punktów. Jeśli trwa to tak długo, że zapomina, że zbiera, nagroda jest zbyt odległa." },
        { p: "Po zapisaniu krótka linijka podsumowania pod „Program settings” opisuje zasadę w kilku słowach. W filmie brzmi: 5 wizyt, 15% zniżki i darmowa karta. Przeczytanie tej linijki to najszybszy sposób, żeby upewnić się, że wpisano to, co miało być." },
      ],
    },
    {
      id: "dlaczego-punkty-sa-powiazane-z-wizytami-ktore-sie-odbyly",
      title: "Dlaczego punkty są powiązane z wizytami, które się odbyły",
      blocks: [
        { p: "Papierowa karta pieczątkowa ma znaną słabość: kto ma pieczątkę, może dobić jeszcze jedną. Program w panelu zamyka tę lukę jedną zasadą. Punkt jest dodawany tylko wtedy, gdy klient ma wizytę z przeszłości, która nie została jeszcze zeskanowana, więc liczba punktów nigdy nie może przekroczyć liczby prawdziwych wizyt." },
        { p: "Ta zasada oznacza dla salonu jedno: wizyta klienta musi być w kalendarzu salonu. Jeśli już [zarządzasz wizytami](lesson:lich-hen) w VaraaAi, nie musisz robić nic więcej. Przy klientach bez rezerwacji też wpisz wizytę do kalendarza, bo punkt idzie za wizytą." },
        { img: { src: shot("scanned-plus-1-point-loyalty-member"), alt: "Loyalty member card dla Nam obwiedziona złotą ramką pod komunikatem Scanned! +1 point (2/5), z pierścieniem pokazującym 2 z 5 punktów i napisem 3 more tickets for 15% off", caption: "Po skanowaniu ekran pokazuje kartę klienta: ile ma punktów i ile jeszcze brakuje do rabatu." } },
      ],
    },
    {
      id: "sledz-posiadaczy-kart-i-wydawaj-rabat-gdy-karta-jest-pelna",
      title: "Śledź posiadaczy kart i wydawaj rabat, gdy karta jest pełna",
      blocks: [
        { p: "Góra strony „Karty lojalnościowe” ma cztery liczniki: „Cardholders”, „Total scans”, „Rewards given” i „Rewards waiting”. Na ostatni warto spojrzeć każdego ranka, bo mówi, ilu klientów ma rabat, którego jeszcze nie wykorzystali." },
        { img: { src: shot("cardholders-total-scans-rewards-waiting"), alt: "Cztery liczniki Cardholders, Total scans, Rewards given i Rewards waiting obwiedzione złotą ramką na górze strony Loyalty cards, nad polem skanowania", caption: "Cztery liczby programu, tuż nad polem do skanowania karty podczas wizyty klienta." } },
        { p: "Gdy klient ma wystarczająco punktów, jego karta pokazuje czekającą nagrodę. Daj mu rabat podczas tej wizyty, a potem dalej dodawaj punkty jak zwykle. Powiedz klientowi przy ladzie, że dzisiejsza wizyta jest ze zniżką: to moment, w którym program odwdzięcza się za jego lojalność, i klienci to zapamiętują." },
        { p: "Lista „Cardholders” niżej pokazuje, ile punktów ma każdy klient i ile razy jego karta została zeskanowana. Klienci, którym brakuje jednego punktu, to najlepsze osoby do zaproszenia z powrotem. Poradnik o [email marketingu](lesson:email-marketing) ma gotową grupę dla posiadaczy kart lojalnościowych, więc możesz napisać dokładnie do osób, które zbierają punkty." },
      ],
    },
    {
      id: "darmowa-karta-pieczatkowa-a-program-lojalnosciowy-w-panelu-p",
      title: "Darmowa karta pieczątkowa a program lojalnościowy w panelu: porównanie",
      blocks: [
        { p: "VaraaAi ma dwa sposoby prowadzenia karty lojalnościowej, opisane w dwóch różnych lekcjach. Mają wspólny pomysł, ale pasują do innych sytuacji:" },
        {
          table: {
            head: ["Punkt", "Darmowa karta pieczątkowa", "Program lojalnościowy w panelu"],
            rows: [
              ["Start", "Z dołu strony głównej, od razu z wersją próbną", "„Karty lojalnościowe”, odblokowane przy 85% wypełnienia profilu"],
              ["Jednostka", "Pieczątki, z „Add 1 stamp” przy każdej wizycie", "Punkty (tickets) powiązane z wizytami, które się odbyły"],
              ["Nagroda", "Linijka tekstu, którą wpisujesz", "Rabat procentowy"],
              ["Zapraszanie znajomych", "Nieopisane w lekcji", "Każda karta ma własny link zaproszeniowy"],
            ],
          },
        },
        { p: "Salon bez strony rezerwacji VaraaAi może zacząć od [darmowej karty pieczątkowej](lesson:the-khach-quen). Salonowi, który już przyjmuje rezerwacje w VaraaAi, lepiej służy program w panelu, bo punkty idą za kalendarzem, a stali klienci mogą przyprowadzać nowych przez swój link zaproszeniowy, jak wyjaśnia poradnik o [poleceniach klientów](lesson:khach-dan-khach)." },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Nie widzisz „Karty lojalnościowe”", "Sprawdź „Profile completeness” w Ustawieniach. Strona otwiera się przy 85%"],
              ["Po naciśnięciu „Add 1 ticket” liczba nie wzrosła", "Punkt jest dodawany tylko za wizytę z przeszłości, która nie została zeskanowana. Sprawdź wizyty klienta"],
              ["Aparat nie odczytuje kodu QR", "Wpisz kod wydrukowany na karcie w polu, a potem naciśnij „Add 1 ticket”"],
              ["Chcesz sprzedawać kartę zamiast ją rozdawać", "Wpisz cenę w „Card price (0 = free)” i naciśnij „Save”"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Jak ustawić program lojalnościowy salonu w VaraaAi",
    id: "jak-ustawic-program-lojalnosciowy-salonu-w-varaaai",
    after: "kiedy-karty-lojalnosciowe-sie-otwieraja-i-co-przygotowac",
    lead: "Sześć kroków idzie za filmem z lekcji w kolejności: ustawiasz wszystko raz, a potem powtarzasz ostatnie kroki przy każdej wizycie klienta.",
    steps: [
      {
        name: "Otwórz „Karty lojalnościowe” i znajdź „Program settings”",
        text: "W panelu salonu naciśnij „Karty lojalnościowe” i znajdź „Program settings”. Wpisz „Visits needed for a discount”, czyli ile razy klient musi przyjść, a potem „Discount (%)”.",
        image: { src: shot("program-settings-visits-needed-for-a-discount"), alt: "Nagłówek Program settings obwiedziony złotą ramką, z polami Visits needed for a discount ustawionym na 5, Discount (%) ustawionym na 15 i Card price (0 = free)" },
      },
      {
        name: "Wpisz „Card price (0 = free)” i naciśnij „Save”",
        text: "Zostaw cenę 0, jeśli karta jest darmowa, albo wpisz cenę, jeśli chcesz ją sprzedawać. Naciśnij „Save”. Przeczytaj linijkę podsumowania pod nagłówkiem, żeby sprawdzić, czy zasada jest taka, jak zamierzano.",
        image: { src: shot("card-price-0-free-and-save"), alt: "Program settings z 5 wizytami, rabatem 15 procent i ceną karty 0 EUR oraz czarnym przyciskiem Save obwiedzionym złotą ramką obok Cancel" },
      },
      {
        name: "Aktywuj kartę dla klienta",
        text: "W „Activate a card for a customer” wpisz imię i e-mail klienta. „Phone (optional)” może zostać puste. Naciśnij „Activate and email the QR”, a klient od razu dostanie e-mailem swoją kartę z kodem QR.",
        image: { src: shot("activate-and-email-the-qr"), alt: "Sekcja Activate a card for a customer wypełniona imieniem Nam i adresem e-mail, z czarnym przyciskiem Activate and email the QR obwiedzionym złotą ramką" },
      },
      {
        name: "Zeskanuj kartę podczas wizyty i naciśnij „Add 1 ticket”",
        text: "Przy każdej wizycie klienta zeskanuj kod QR z jego karty aparatem telefonu albo wpisz kod wydrukowany na karcie w polu pod „Scan a card when a customer visits”. Potem naciśnij „Add 1 ticket”.",
        image: { src: shot("add-1-ticket-at-each-visit"), alt: "Pole Scan a card when a customer visits z wpisanym kodem karty i pomarańczowym przyciskiem Add 1 ticket obwiedzionym złotą ramką, nad listą Cardholders" },
      },
      {
        name: "Sprawdź potwierdzenie skanowania",
        text: "Ekran potwierdza skanowanie i pokazuje kartę klienta: ile ma punktów i ile jeszcze potrzebuje do rabatu. Powiedz klientowi tę liczbę, żeby wiedział, jak daleko jest od nagrody.",
      },
      {
        name: "Daj rabat, gdy karta jest pełna",
        text: "Gdy klient ma wystarczająco punktów, jego karta pokazuje czekającą nagrodę. Daj mu rabat, a potem dalej dodawaj punkty jak zwykle. Na liście „Cardholders” widać, ile punktów ma każdy klient i ile razy jego karta została zeskanowana.",
        image: { src: shot("cardholders-list-tickets"), alt: "Lista Cardholders z kartą Nam obwiedzioną złotą ramką, pokazującą 2 z 5 punktów, 2 skany i 0 nagród, z przyciskami Summary i Details" },
      },
    ],
  },
  faq: [
    {
      q: "Jak działa program lojalnościowy dla klientów salonu w VaraaAi?",
      a: "Przy każdej wizycie klienta dodajesz jeden punkt do jego karty lojalnościowej z kodem QR. Gdy osiągnie ustaloną przez ciebie liczbę punktów, dostaje wybrany przez ciebie rabat procentowy. Potem dalej dodajesz punkty jak zwykle.",
    },
    {
      q: "Dlaczego nie widzę „Karty lojalnościowe” w panelu?",
      a: "„Karty lojalnościowe” odblokowują się, gdy profil salonu jest wypełniony co najmniej w 85%. Sprawdź kartę „Profile completeness” w Ustawieniach i uzupełnij to, czego brakuje.",
    },
    {
      q: "Jak klient dostaje kartę lojalnościową?",
      a: "Wpisz imię i e-mail klienta w „Activate a card for a customer” i naciśnij „Activate and email the QR”. Klient od razu dostaje e-mailem kartę z kodem QR.",
    },
    {
      q: "Jak dodać punkt, gdy klient przyjdzie na wizytę?",
      a: "Zeskanuj kod QR z karty klienta aparatem telefonu albo wpisz kod wydrukowany na karcie, a potem naciśnij „Add 1 ticket”. Ekran potwierdza skanowanie i pokazuje punkty klienta.",
    },
    {
      q: "Co oznacza cena karty 0?",
      a: "Oznacza, że karta jest darmowa. Jeśli chcesz ją sprzedawać, wpisz cenę w „Card price (0 = free)” i naciśnij „Save”.",
    },
    {
      q: "Czy klient może zebrać więcej punktów niż odbył wizyt?",
      a: "Nie. Punkt jest dodawany tylko wtedy, gdy klient ma wizytę z przeszłości, która nie została jeszcze zeskanowana. Dlatego liczba punktów nigdy nie może przekroczyć liczby prawdziwych wizyt.",
    },
  ],
  related: ["khach-dan-khach", "the-khach-quen", "the-qua-tang-salon", "email-marketing"],
};

export default article;
