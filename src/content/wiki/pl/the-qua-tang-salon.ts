import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-qua-tang-salon/${name}.webp`;
const shot = (name: string) => `/wiki/the-qua-tang-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-sprzedawac-bony-podarunkowe-w-salonie",
  lesson: "the-qua-tang-salon",
  category: "marketing",
  title: "Jak sprzedawać bony podarunkowe w salonie: stwórz szablon karty, wyślij kartę e-mailem i sprawdź kod podczas wizyty",
  metaTitle: "Jak sprzedawać bony podarunkowe w salonie: szablon i kod QR",
  metaDescription:
    "Jak sprzedawać karty podarunkowe w VaraaAi: stwórz szablon, wyślij kartę z kodem QR e-mailem, potwierdź płatność i zarejestruj każde użycie karty.",
  keyword: "jak sprzedawać bony podarunkowe",
  keywords: [
    "bon podarunkowy salon kosmetyczny",
    "bon podarunkowy salon fryzjerski",
    "karta podarunkowa do salonu paznokci",
    "karta podarunkowa z kodem QR",
    "sprzedaż bonów podarunkowych online na stronie salonu",
    "jak sprawdzić kod karty podarunkowej",
    "ważność karty podarunkowej i liczba użyć",
  ],
  excerpt: "Stwórz szablon karty, wyślij klientowi e-mailem obraz karty z kodem QR, a gdy przyjdzie, zeskanuj kod i zarejestruj użycie. Karty kupione na twojej stronie wymagają potwierdzenia płatności.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("nhan-vien-spa-mang-tra-cho-khach-ben-ho-nuoc"),
    alt: "Pracownica spa w czarnym uniformie niesie tacę z herbatą do gościa w białym szlafroku, który siedzi przy oświetlonym świecami basenie z orchideami",
  },
  takeaways: [
    "Zacznij od **stworzenia co najmniej jednego szablonu karty**. Szablon ustala usługę, rabat, ważność, liczbę użyć i cenę.",
    "Żeby wysłać kartę, potrzebujesz tylko imienia i e-maila obdarowanej osoby. System tworzy **obraz karty z kodem QR** i wysyła go od razu e-mailem.",
    "Karta działa dopiero po **aktywacji**: zaznacz pole zapłaty przy wysyłce albo naciśnij „Confirm payment” przy karcie kupionej na twojej stronie.",
    "Gdy klient przyjdzie: zeskanuj kod QR albo wpisz kod, naciśnij „Check code”, a potem **„Record a use”**.",
    "Lista „Cards sold / sent” pozwala obejrzeć kartę, pobrać jej obraz i wysłać e-mail ponownie.",
  ],
  intro: [
    "Jak sprzedawać bony podarunkowe w salonie, żeby zyskać podwójnie? Salon dostaje pieniądze, zanim zabieg zostanie wykonany, i zdobywa nowych klientów: ludzie kupują karty dla przyjaciół i rodziny, a osoba, która je dostaje, przychodzi do ciebie. W salonie paznokci, fryzjerskim czy spa karta podarunkowa to też delikatny sposób, w jaki stali klienci przedstawiają salon komuś innemu.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Gift cards”. Nauczysz się tworzyć szablon karty, wysyłać kartę klientowi e-mailem, aktywować ją po otrzymaniu zapłaty i sprawdzać kod, gdy obdarowana osoba przyniesie kartę.",
  ],
  sections: [
    {
      id: "dlaczego-salon-paznokci-lub-spa-powinien-oferowac-karty-poda",
      title: "Dlaczego salon paznokci lub spa powinien oferować karty podarunkowe",
      blocks: [
        { p: "Manicure albo zabieg na twarz to łatwy prezent: osoba kupująca nie musi zgadywać rozmiaru ani koloru, a obdarowana ma powód, żeby zrobić sobie przyjemność. Większość właścicieli słyszała, jak klient pyta, czy salon sprzedaje bony podarunkowe. Gdy odpowiedź brzmi tak, salon przyjmuje zapłatę za zabieg, którego jeszcze nie wykonał, i wita klienta, który nigdy wcześniej nie był." },
        { p: "Karty podarunkowe w VaraaAi nie wymagają drukowania. Każda karta to obraz z kodem QR, wysłany e-mailem, a sprawdzenie, czy karta jest nadal ważna, odbywa się w panelu salonu. Nie potrzebujesz ręcznie prowadzonego zeszytu, które karty zostały wykorzystane." },
        { p: "To, co widzą kupujący i obdarowana osoba, opisuje osobny poradnik o [karcie podarunkowej do salonu](lesson:the-qua-tang). Ten artykuł jest po stronie właściciela." },
      ],
    },
    {
      id: "jak-zrobic-bon-podarunkowy-do-spa-lub-salonu-szesc-pol-szabl",
      title: "Jak zrobić bon podarunkowy do spa lub salonu: sześć pól szablonu",
      blocks: [
        { p: "Zanim wyślesz jakąkolwiek kartę, potrzebujesz co najmniej jednego szablonu karty. Szablon to wzór: tworzysz go raz, a przy każdej sprzedaży karty po prostu wybierasz go ponownie. Szablon ma sześć pól:" },
        {
          table: {
            head: ["Pole", "Co oznacza", "Przykład z filmu z lekcji"],
            rows: [
              ["„Service”", "Usługa, której dotyczy karta, wybrana z menu salonu", "Manicure hybrydowy"],
              ["„Card name”", "Nazwa pokazywana na karcie i na liście", "Karta podarunkowa na manicure hybrydowy"],
              ["„Discount (%)”", "Rabat z karty w procentach", "20"],
              ["„Valid for (days after activation)”", "Przez ile dni można korzystać z karty, licząc od aktywacji", "90"],
              ["„Times it can be used”", "Ile razy można użyć karty", "1"],
              ["„Value / price”", "Ile klient płaci za kartę, z walutą", "36 EUR"],
            ],
          },
        },
        { p: "Pole „Service” bierze opcje z listy usług salonu, więc menu musi najpierw istnieć. Jeśli jeszcze go nie masz, zajrzyj do poradnika o [menu usług salonu](lesson:dich-vu)." },
        { p: "Dwa pola, nad którymi warto się najbardziej zastanowić, to ważność i liczba użyć. Ważność liczy się od dnia aktywacji karty, a nie od dnia stworzenia szablonu. Obdarowane osoby rzadko rezerwują od razu, więc bardzo krótki okres może skończyć się klientem, który przychodzi z przeterminowaną kartą, a to kłopotliwe dla wszystkich. Więcej niż jedno użycie pasuje do kart, z którymi chcesz, żeby klienci wracali kilka razy." },
        { img: { src: shot("times-it-can-be-used-value-price"), alt: "Pola szablonu Discount (%) 20 i Valid for 90 days, z Times it can be used ustawionym na 1, obwiedzione złotą ramką nad Value / price 36 EUR i przyciskiem Create template" } },
        { note: "Nazwij kartę od usługi i napisz tak, żeby obdarowana osoba od razu rozumiała, co dostaje. Nazwa karty pojawia się na obrazie, który klient dostaje e-mailem.", kind: "tip", title: "Nazwa karty to pierwsze, co czyta obdarowana osoba" },
      ],
    },
    {
      id: "jak-sprzedawac-bony-podarunkowe-wysylka-z-panelu-albo-sprzed",
      title: "Jak sprzedawać bony podarunkowe: wysyłka z panelu albo sprzedaż kart online na stronie salonu",
      blocks: [
        { p: "Karty podarunkowe trafiają do klientów na dwa sposoby. Kluczowa różnica to to, kto i kiedy aktywuje kartę." },
        {
          table: {
            head: ["Sposób sprzedaży", "Jak to wygląda", "Aktywacja karty"],
            rows: [
              ["Ty wysyłasz kartę", "Klient kupuje przy ladzie albo prosi w wiadomości. Wypełniasz „Send a gift card” i wysyłasz e-mailem", "Zaznacz pole zapłaty przed wysyłką, a karta jest aktywowana od razu"],
              ["Klient kupuje na stronie salonu", "Klient wybiera kartę i ją zamawia. Pojawia się na liście „Cards sold / sent”", "Naciskasz „Confirm payment”, gdy pieniądze dotrą"],
            ],
          },
        },
        { p: "W drugim sposobie klient dostaje kod e-mailem zaraz po zamówieniu, ale karta działa dopiero wtedy, gdy salon potwierdzi, że została opłacona. Ta zasada chroni salon: nikt nie może wykorzystać karty, która nie została opłacona." },
        { img: { src: shot("confirm-payment-button"), alt: "Karta oznaczona Awaiting payment na liście Cards sold / sent z przyciskami View card, Download i Resend email oraz czarnym przyciskiem Confirm payment obwiedzionym złotą ramką", caption: "Karta kupiona na stronie czeka jako „Awaiting payment”, dopóki nie naciśniesz „Confirm payment”." } },
        { note: "Sprawdzaj listę „Cards sold / sent” codziennie. Karta, za którą klient zapłacił, a której nie potwierdzisz, nadal nie działa, gdy obdarowana osoba przyjdzie, a to psuje prezent.", kind: "warn", title: "Nie zostawiaj opłaconych kart w kolejce" },
        { p: "Karty podarunkowe na stronie internetowej są dostępne dopiero wtedy, gdy salon ma stronę. Poradnik o [darmowej stronie internetowej salonu](lesson:website-salon) pokazuje, jak ją założyć." },
      ],
    },
    {
      id: "sprawdzanie-kodu-karty-podarunkowej-gdy-klient-przynosi-kart",
      title: "Sprawdzanie kodu karty podarunkowej, gdy klient przynosi kartę",
      blocks: [
        { p: "Osoba, która przynosi kartę, to często nowy klient, który dostał ją w prezencie. Jej pierwsze wrażenie o salonie zaczyna się, gdy bierzesz kartę, więc ten krok musi być szybki i pewny." },
        { p: "W „Check and redeem a card” zeskanuj kod QR z karty aparatem telefonu albo wpisz kod i naciśnij „Check code”. Karta pojawia się z tym, co musisz wiedzieć przed zabiegiem:" },
        {
          ul: [
            "Nazwa karty, usługa i rabat.",
            "Status, na przykład „Active”.",
            "Imię i nazwisko klienta, któremu karta została dana.",
            "Liczba pozostałych użyć.",
            "Data ważności.",
          ],
        },
        { img: { src: shot("check-and-redeem-card-code"), alt: "Pole Check and redeem a card z kodem karty obwiedzionym złotą ramką, przyciskiem Check code i aktywną kartą podarunkową na manicure hybrydowy z 1 z 1 użyć do wykorzystania" } },
        { p: "Jeśli karta jest ważna i ma pozostałe użycia, wykonaj zabieg i naciśnij „Record a use”. Z karty zostaje odjęte jedno użycie. Sprawdź kod zaraz po przyjściu klienta, przed rozpoczęciem, żeby wszelkie pytania o datę ważności wyjaśnić od początku." },
        { p: "Gdy przyjmujesz płatność przy kasie, „Gift card” jest jedną z metod płatności, jak pokazuje poradnik o [rozliczeniu i fakturach](lesson:thanh-toan-hoa-don). Wybranie właściwej metody sprawia, że płatności kartami podarunkowymi są oddzielone w raportach przychodów." },
      ],
    },
    {
      id: "lista-cards-sold-sent-podglad-pobieranie-i-ponowna-wysylka",
      title: "Lista „Cards sold / sent”: podgląd, pobieranie i ponowna wysyłka",
      blocks: [
        { p: "Niżej na stronie jest lista wszystkich sprzedanych i wysłanych kart. Każda pozycja pokazuje imię klienta, e-mail, kod karty, nazwę szablonu, cenę, pozostałe użycia i ważność wraz ze statusem karty." },
        { img: { src: shot("cards-sold-sent-list"), alt: "Lista Cards sold / sent z kartą dla Nam oznaczoną Awaiting payment, obwiedzioną złotą ramką, z kodem, kartą podarunkową na manicure hybrydowy, ceną 36 euro i przyciskami akcji", caption: "Każda karta ma przyciski „View card”, „Download” i „Resend email”." } },
        {
          table: {
            head: ["Przycisk", "Kiedy go użyć"],
            rows: [
              ["„View card”", "Chcesz zobaczyć kartę, którą dostał klient"],
              ["„Download”", "Chcesz mieć obraz karty jako plik, żeby wysłać go innym kanałem"],
              ["„Resend email”", "Klient nie może znaleźć e-maila albo go usunął"],
              ["„Confirm payment”", "Karta kupiona przez klienta na twojej stronie, gdy masz już pieniądze"],
            ],
          },
        },
        { p: "Kupujący często lubią sami wręczyć prezent. Po prostu przesyłają dalej e-mail z kodem karty obdarowanej osobie. Jeśli klient chce wręczyć prezent po swojemu, pobierz obraz karty i wyślij mu go." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-sprzedazy-kart-podarunkowych-w-salonie",
      title: "Typowe sytuacje przy sprzedaży kart podarunkowych w salonie",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Przy wysyłce karty nie ma szablonu do wyboru", "Naciśnij „New template” i najpierw stwórz co najmniej jeden"],
              ["Klient, który kupił online, mówi, że karta nie działa", "Sprawdź, czy pieniądze dotarły, a potem naciśnij „Confirm payment” na liście kart"],
              ["Klient zgubił e-mail z kartą", "Znajdź kartę w „Cards sold / sent” i naciśnij „Resend email”"],
              ["Klient nie może otworzyć kodu QR", "Wpisz kod karty ręcznie i naciśnij „Check code”"],
              ["Klient pyta, ile użyć zostało", "Sprawdź kod. Karta pokazuje pozostałe użycia i datę ważności"],
            ],
          },
        },
        { p: "Karta podarunkowa przyprowadza nowego klienta jeden raz. Zatrzymanie go to zadanie tej wizyty i [programu lojalnościowego salonu](lesson:the-tich-diem): aktywuj kartę lojalnościową dla obdarowanej osoby w dniu, w którym przyjdzie wykorzystać prezent." },
      ],
    },
  ],
  howTo: {
    title: "Jak tworzyć, wysyłać i realizować karty podarunkowe salonu w VaraaAi",
    id: "jak-tworzyc-wysylac-i-realizowac-karty-podarunkowe-salonu-w",
    after: "jak-zrobic-bon-podarunkowy-do-spa-lub-salonu-szesc-pol-szabl",
    lead: "Siedem kroków idzie za życiem jednej karty, w tej samej kolejności co film z lekcji.",
    steps: [
      {
        name: "Otwórz „Karty podarunkowe” i naciśnij „New template”",
        text: "W panelu salonu naciśnij „Karty podarunkowe”. W „Gift card templates” naciśnij „New template”, żeby otworzyć pola. Potrzebujesz co najmniej jednego szablonu, zanim wyślesz kartę.",
        image: { src: shot("gift-card-templates-new-template"), alt: "Sekcja Gift card templates z przyciskiem New template u góry, polem Service ustawionym na manicure hybrydowy i polem Card name obwiedzonym złotą ramką" },
      },
      {
        name: "Wypełnij szablon i naciśnij „Create template”",
        text: "Wybierz „Service”, wpisz „Card name” i „Discount (%)”, liczbę dni w „Valid for (days after activation)”, „Times it can be used” i „Value / price”. Przeczytaj całość raz, a potem naciśnij „Create template”.",
      },
      {
        name: "Wybierz „Card template” i wpisz dane obdarowanej osoby",
        text: "W „Send a gift card” wybierz „Card template”. Wpisz „Recipient name”, „Email” i „Message on the card”, na przykład życzenia urodzinowe. Pole telefonu jest opcjonalne.",
        image: { src: shot("send-a-gift-card-recipient-name-email"), alt: "Sekcja Send a gift card z wybranym szablonem karty podarunkowej na manicure hybrydowy i polami Recipient name oraz Email obwiedzionymi złotą ramką" },
      },
      {
        name: "Zaznacz pole zapłaty i wyślij kartę",
        text: "Jeśli klient już zapłacił, zaznacz pole „Paid”, które od razu aktywuje kartę. Potem naciśnij „Create card image & email it”. Klient dostaje obraz karty z kodem QR, a „Preview of the card” tuż poniżej pokazuje ci, co dostanie.",
        image: { src: shot("paid-box-and-create-card-image-button"), alt: "Zaznaczone pole Paid, activate the card now obwiedzione złotą ramką nad czarnym przyciskiem Create card image & email it i podglądem karty" },
      },
      {
        name: "Gdy klient przyjdzie, naciśnij „Check code”",
        text: "Przejdź do „Check and redeem a card”. Zeskanuj kod QR z karty aparatem telefonu albo wpisz kod i naciśnij „Check code”. Karta się pojawia i pokazuje, czy jest jeszcze ważna i ile użyć zostało.",
      },
      {
        name: "Naciśnij „Record a use”",
        text: "Gdy klient wykorzystuje kartę na zabieg, naciśnij „Record a use”. Z karty zostaje odjęte jedno użycie. Nie pomijaj tego kroku, bo karta zachowa wszystkie użycia.",
        image: { src: shot("record-a-use-button"), alt: "Wynik sprawdzenia kodu z aktywną kartą podarunkową na manicure hybrydowy dla Claire i czarnym przyciskiem Record a use obwiedzionym złotą ramką" },
      },
      {
        name: "Potwierdź płatność za karty kupione online",
        text: "Karty kupione przez klientów na stronie salonu też pojawiają się na liście „Cards sold / sent”. Gdy pieniądze dotrą, naciśnij „Confirm payment”, żeby aktywować kartę.",
      },
    ],
  },
  faq: [
    {
      q: "Jak sprzedawać bony podarunkowe w VaraaAi i co zrobić najpierw?",
      a: "Stwórz co najmniej jeden szablon karty. Szablon ustala usługę, rabat, ważność, liczbę użyć i cenę. Dopiero wtedy możesz wysyłać karty klientom.",
    },
    {
      q: "Jak klient dostaje kartę podarunkową?",
      a: "Wybierasz szablon, wpisujesz imię obdarowanej osoby, e-mail i wiadomość, a potem naciskasz „Create card image & email it”. Klient dostaje do skrzynki obraz karty z kodem QR.",
    },
    {
      q: "Kiedy aktywuje się karta podarunkowa kupiona na stronie salonu?",
      a: "Gdy naciśniesz „Confirm payment”. Klient dostaje kod e-mailem zaraz po zamówieniu, ale karta działa dopiero wtedy, gdy salon potwierdzi, że została opłacona.",
    },
    {
      q: "Co zrobić, gdy klient przynosi kartę podarunkową do salonu?",
      a: "Zeskanuj kod QR z karty albo wpisz kod, a potem naciśnij „Check code”, żeby zobaczyć, czy karta jest ważna i ile użyć zostało. Następnie naciśnij „Record a use”.",
    },
    {
      q: "Od kiedy liczy się ważność karty podarunkowej?",
      a: "Pole ważności to liczba dni po aktywacji. Okres zaczyna się w chwili aktywacji karty, a data ważności pojawia się przy sprawdzaniu kodu.",
    },
    {
      q: "Co zrobić, gdy klient zgubi e-mail z kartą podarunkową?",
      a: "Znajdź kartę na liście „Cards sold / sent” i naciśnij „Resend email”. Stamtąd możesz też obejrzeć kartę i pobrać jej obraz.",
    },
  ],
  related: ["the-tich-diem", "khach-dan-khach", "thanh-toan-hoa-don", "the-qua-tang"],
};

export default article;
