import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xuat-excel/${name}.webp`;
const shot = (name: string) => `/wiki/xuat-excel/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "raport-sprzedazy-excel-w-salonie",
  lesson: "xuat-excel",
  category: "salon",
  title: "Raport sprzedaży w Excelu z salonu: pobierz arkusz przychodów, listę klientów i zamówienia",
  metaTitle: "Raport sprzedaży Excel z salonu: przychody i klienci",
  metaDescription:
    "Jak pobrać z VaraaAi arkusz przychodów salonu, listę klientów i zamówienia produktów jako pliki Excel dla księgowości i jak chronić dane klientów.",
  keyword: "raport sprzedaży excel",
  keywords: [
    "raport przychodów salonu w Excelu",
    "eksport listy klientów do Excela",
    "eksport zamówień do CSV",
    "wysłanie liczb salonu do księgowości",
    "sprzedaż według pracownika w Excelu",
    "co jest w arkuszu przychodów salonu",
  ],
  excerpt: "Trzy przyciski pobierania są w trzech miejscach: Income management, Klienci i Orders. Najpierw wybierz właściwy okres i grupę, bo plik zawiera dokładnie to, co widzisz na ekranie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-va-khach-ben-quay-da-cam-thach"),
    alt: "Mężczyzna w marynarce i kobieta w białej bluzce śmieją się razem przy marmurowej ladzie z dużym wazonem kwiatów, ona z telefonem w ręku",
  },
  takeaways: [
    "Przychody pobierasz w „Income management”: wybierz okres, naciśnij **„Spreadsheet”**, potem **„Download (Excel)”**.",
    "Plik z przychodami ma **jeden wiersz na rezerwację**, z gotówką, bankiem, MobilePay, kartą podarunkową i napiwkami w osobnych kolumnach oraz wierszem sum pod każdą osobą z zespołu.",
    "Plik z klientami zawiera **dokładnie tę grupę, którą wybrano**. Żeby pobrać wszystkich, wybierz „All” przed naciśnięciem „Export to Excel (CSV)”.",
    "Strona „Orders” też ma przycisk „Export to Excel (CSV)”, gdy salon ma zamówienia na produkty.",
    "Te pliki zawierają imiona i numery telefonów klientów. **Wysyłaj je tylko osobom, które naprawdę ich potrzebują**, na przykład księgowości.",
  ],
  intro: [
    "Na koniec miesiąca właściciele salonów zwykle chcą pobrać raport sprzedaży do Excela z jednego z dwóch powodów: księgowość prosi o liczby albo chcesz po swojemu coś policzyć. W VaraaAi przychody, listę klientów i zamówienia można pobrać, a pliki od razu otwierają się w Excelu.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Excel exports: income, customers, orders”. Na końcu będziesz wiedzieć, gdzie są trzy przyciski pobierania, co zawiera każdy plik i co wybrać przed naciśnięciem, żeby plik zawierał dokładnie to, czego potrzebujesz.",
  ],
  sections: [
    {
      id: "kiedy-potrzebujesz-liczb-salonu-na-wlasnym-komputerze",
      title: "Kiedy potrzebujesz liczb salonu na własnym komputerze",
      blocks: [
        { p: "Panel firmy już pokazuje przychody i klientów na ekranie. Są jednak rzeczy, których ekran za ciebie nie zrobi." },
        {
          ul: [
            "**Wysłanie liczb do księgowości na koniec miesiąca.** Księgowość nie potrzebuje loginu do twojego salonu. Potrzebuje pliku z każdą płatnością, podzieloną według tego, jak zapłacił klient.",
            "**Własne obliczenia.** W Excelu możesz dodawać kolumny, filtrować i sumować po swojemu, czego nie pozwala stała strona raportu.",
            "**Kopia każdego okresu.** Pobieraj arkusz przychodów raz w miesiącu i trzymaj w folderze, żeby był pod ręką, gdy trzeba coś później sprawdzić.",
          ],
        },
        { p: "Plik jest tak dokładny, jak liczby w systemie. Przychody pochodzą z raportów, które zespół składa przy każdej rezerwacji, jak opisuje poradnik o [raportach przychodów pracowników](lesson:doanh-thu-nhan-vien). Przejrzyj więc raporty z danego okresu, zanim pobierzesz i wyślesz arkusz." },
      ],
    },
    {
      id: "trzy-pliki-do-pobrania-przychody-lista-klientow-i-zamowienia",
      title: "Trzy pliki do pobrania: przychody, lista klientów i zamówienia",
      blocks: [
        { p: "Każdy rodzaj danych ma własną stronę w panelu i własny przycisk pobierania:" },
        {
          table: {
            head: ["Dane", "Dokąd przejść i co nacisnąć", "Co zawiera plik"],
            rows: [
              ["Przychody", "„Income management”, wybierz okres, naciśnij „Spreadsheet”, potem „Download (Excel)”", "Jeden wiersz na rezerwację, wiersz sum pod każdą osobą z zespołu"],
              ["Klienci", "„Klienci”, wybierz grupę, potem „Export to Excel (CSV)”", "Imię, numer telefonu, liczba wizyt i wydana kwota dla wybranej grupy"],
              ["Zamówienia", "„Orders”, potem „Export to Excel (CSV)”", "Zamówienia produktów salonu"],
            ],
          },
        },
        { note: "Przyciski na stronach „Klienci” i „Orders” mają napis „Export to Excel (CSV)”. CSV to prosty format tabeli, który Excel i inne arkusze kalkulacyjne otwierają bez problemu.", kind: "info", title: "Co znaczy CSV" },
      ],
    },
    {
      id: "co-jest-w-arkuszu-przychodow-salonu",
      title: "Co jest w arkuszu przychodów salonu",
      blocks: [
        { p: "Tabelę widzisz na ekranie przed pobraniem. Widok „Spreadsheet” grupuje rezerwacje według osób z zespołu: na górze imię, potem jeden wiersz na rezerwację z datą i godziną, klientem i usługą, a na końcu wiersz „Total”. Mały wiersz nad tabelą przypomina, że możesz dotknąć wiersza, żeby zobaczyć rezerwacje z tego dnia." },
        { img: { src: shot("income-spreadsheet-by-staff-member"), alt: "Arkusz przychodów dla osoby z zespołu Emma z kolumnami Date, Customer i Service, jedną rezerwacją Gel manicure i wierszem Total w złotym obrysie", caption: "Widok „Spreadsheet”: jeden blok na osobę z zespołu, jeden wiersz na rezerwację, wiersz „Total” na końcu każdego bloku." } },
        { p: "Pobrany plik Excel zachowuje tę strukturę i dodaje to, czego najbardziej potrzebuje księgowość: kwoty podzielone według tego, jak zapłacił klient." },
        {
          table: {
            head: ["W pliku", "Do czego służy"],
            rows: [
              ["Jeden wiersz na rezerwację", "Dopasowanie każdej płatności do twoich ksiąg albo wyciągu bankowego"],
              ["Gotówka, bank, MobilePay i karta podarunkowa w osobnych kolumnach", "Wiesz, co jest w kasie, a co dotarło na konto"],
              ["Napiwki w osobnej kolumnie", "Zsumowanie napiwków każdej osoby na koniec miesiąca"],
              ["Wiersz sum pod każdą osobą z zespołu", "Widzisz, ile każda osoba przyjęła w danym okresie"],
            ],
          },
        },
        { p: "Metoda płatności w pliku to ta, którą wybrano, gdy klient płacił. Jeśli przy kasie wybierze się złą metodę, plik też będzie zły, więc krok płatności z poradnika o [przyjmowaniu płatności i fakturach przy kasie](lesson:thanh-toan-hoa-don) wymaga uwagi." },
      ],
    },
    {
      id: "eksport-listy-klientow-do-excela-najpierw-wybierz-grupe",
      title: "Eksport listy klientów do Excela: najpierw wybierz grupę",
      blocks: [
        { p: "Tu najłatwiej się pomylić. Przycisk „Export to Excel (CSV)” na stronie „Klienci” domyślnie nie pobiera wszystkich klientów. Pobiera **dokładnie tę grupę, którą wybrano** w wierszu przycisków powyżej, na przykład „All”, „New” albo „Haven't been back”." },
        { p: "To wygodne, gdy potrzebujesz tylko jednej grupy. Wybierz „Haven't been back” i wyeksportuj, a dostaniesz listę klientów, których warto zaprosić z powrotem. Każdy wiersz w pliku ma imię, numer telefonu, liczbę wizyt i wydaną kwotę." },
        { p: "Grupy klientów są opisane dokładniej w poradniku o [książce klientów](lesson:khach-hang). Jeśli twoim celem jest wysłanie grupie oferty, plik nie jest ci w ogóle potrzebny: obok przycisku eksportu jest „Email this group”, a poradnik o [e-mailach promocyjnych](lesson:email-marketing) opisuje pisanie wiadomości." },
        { note: "Zanim naciśniesz eksport, spójrz jeszcze raz na przyciski grup. Podświetlona grupa to ta, która trafi do pliku. Dla wszystkich klientów najpierw dotknij „All”.", kind: "tip", title: "Sprawdź wybraną grupę" },
      ],
    },
    {
      id: "trzymaj-pliki-z-danymi-klientow-w-tajemnicy",
      title: "Trzymaj pliki z danymi klientów w tajemnicy",
      blocks: [
        { p: "W panelu dane są za loginem salonu. Po pobraniu plik traci tę ochronę: każdy, kto ma plik, może przeczytać imiona i numery telefonów klientów." },
        { note: "Te pliki zawierają dane klientów. Wysyłaj je tylko osobom, które naprawdę ich potrzebują, na przykład księgowości. Nie wrzucaj ich do mediów społecznościowych i nie wysyłaj klientom.", kind: "warn", title: "Przypomnienie z lekcji" },
        { p: "Z tego przypomnienia wynika kilka nawyków:" },
        {
          ul: [
            "Jeśli księgowość potrzebuje tylko arkusza przychodów, wyślij tylko arkusz przychodów, bez listy klientów.",
            "Wyślij plik do jednej wskazanej osoby, a nie na grupowy czat salonu.",
            "Jeśli pobierasz na wspólnym komputerze salonu, usuń plik z folderu pobranych, gdy skończysz.",
          ],
        },
      ],
    },
    {
      id: "typowe-sytuacje-przy-eksporcie-do-excela",
      title: "Typowe sytuacje przy eksporcie do Excela",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Nie możesz znaleźć „Download (Excel)”", "Jest w „Income management”, w tym samym rzędzie co „Spreadsheet” i „List”, pod przyciskami okresu"],
              ["W pliku z przychodami brakuje pierwszych dni miesiąca", "Sprawdź wybrany okres, na przykład „This month”, i pobierz ponownie"],
              ["Plik z klientami ma mniej osób, niż oczekujesz", "Wybrana jest mała grupa. Dotknij „All” i wyeksportuj ponownie"],
              ["Na stronie „Orders” nie ma czego eksportować", "Plik z zamówieniami ma zawartość dopiero wtedy, gdy salon ma zamówienia na produkty"],
            ],
          },
        },
        { img: { src: shot("orders-export-to-excel-csv"), alt: "Strona Product orders z przyciskiem Export to Excel (CSV) w złotym obrysie pod polem wyszukiwania i nad potwierdzonym zamówieniem na 18,00 €", caption: "Na stronie „Orders” „Export to Excel (CSV)” jest tuż pod polem wyszukiwania, nad listą zamówień." } },
        { p: "Jeśli salon nie sprzedaje jeszcze produktów, trzeci plik nie jest ci potrzebny. Gdy będziesz chcieć otworzyć mały sklep na stronie salonu, poradnik o [sprzedaży produktów i obsłudze zamówień](lesson:san-pham-don-hang) pokazuje, jak dodać produkty i obsłużyć każde zamówienie." },
      ],
    },
  ],
  howTo: {
    title: "Jak wyeksportować sprzedaż salonu do Excela, razem z listą klientów i zamówieniami: kroki",
    id: "jak-wyeksportowac-sprzedaz-salonu-do-excela-razem-z-lista-kl",
    after: "trzy-pliki-do-pobrania-przychody-lista-klientow-i-zamowienia",
    lead: "Sześć kroków prowadzi po kolei przez trzy strony panelu, w kolejności z filmu z lekcji.",
    steps: [
      {
        name: "Otwórz „Income management” i wybierz okres",
        text: "W panelu firmy dotknij „Income management”. W górnym rzędzie przycisków wybierz potrzebny okres, na przykład „This month”. Plik będzie zawierał tylko rezerwacje z tego okresu, więc wybierz go przed następnym krokiem.",
        image: { src: shot("choose-period-this-month"), alt: "Strona Income management z przyciskiem This month w złotym obrysie w rzędzie Today, 7 days, This month i Last month" },
      },
      {
        name: "Naciśnij „Spreadsheet”",
        text: "Naciśnij „Spreadsheet”. Ekran przełączy się na tabelę z każdą rezerwacją pod osobą z zespołu i wierszem sum. Rzuć okiem, czy liczby z okresu są kompletne.",
        image: { src: shot("press-spreadsheet"), alt: "Przyciski Download (Excel), Spreadsheet i List w Income management, z Spreadsheet w złotym obrysie" },
      },
      {
        name: "Naciśnij „Download (Excel)”",
        text: "Naciśnij „Download (Excel)”, tuż na lewo od „Spreadsheet”. Plik pobiera się od razu i otwiera w Excelu. Każda rezerwacja to jeden wiersz, a każda osoba z zespołu ma pod spodem wiersz sum.",
        image: { src: shot("download-excel-button"), alt: "Przycisk Download (Excel) w złotym obrysie nad tabelą przychodów osoby z zespołu Emma z jedną rezerwacją Gel manicure" },
      },
      {
        name: "Otwórz „Klienci” i wybierz grupę",
        text: "Dotknij „Klienci”. W rzędzie przycisków grup dotknij grupy, którą chcesz pobrać, na przykład „All”, „New” albo „Haven't been back”. Plik będzie zawierał dokładnie tę grupę, więc nie pomijaj tego kroku.",
        image: { src: shot("choose-customer-group-before-export"), alt: "Strona Klienci z przyciskami grup All, VIP i Regulars w złotym obrysie oraz polem wyszukiwania i przyciskiem Export to Excel (CSV) poniżej" },
      },
      {
        name: "Naciśnij „Export to Excel (CSV)”",
        text: "Naciśnij „Export to Excel (CSV)” pod polem wyszukiwania. Pobrana lista ma imię, numer telefonu, liczbę wizyt i wydaną kwotę każdego klienta z wybranej grupy.",
        image: { src: shot("customers-export-to-excel-csv"), alt: "Przycisk Export to Excel (CSV) w złotym obrysie na stronie Klienci, tuż nad złotym przyciskiem Email this group" },
      },
      {
        name: "Otwórz „Orders” i naciśnij „Export to Excel (CSV)”",
        text: "Gdy salon ma zamówienia na produkty, dotknij „Orders”, żeby otworzyć „Product orders”. Przewiń do pola wyszukiwania i naciśnij „Export to Excel (CSV)” tuż pod nim, żeby pobrać listę zamówień.",
        image: { src: shot("product-orders-page"), alt: "Strona Product orders z zaznaczoną zakładką Orders w menu między Products i Stock oraz okresem 30 days i kafelkiem To handle poniżej" },
      },
    ],
  },
  faq: [
    {
      q: "Gdzie jest przycisk pobierania przychodów do Excela w VaraaAi?",
      a: "Przycisk „Download (Excel)” jest w „Income management”. Wybierz okres, naciśnij „Spreadsheet”, żeby zobaczyć każdą rezerwację przy osobie z zespołu, a potem „Download (Excel)”, żeby pobrać plik.",
    },
    {
      q: "Co zawiera plik Excel z przychodami salonu?",
      a: "Każda rezerwacja to jeden wiersz. Kwoty są podzielone na gotówkę, bank, MobilePay, kartę podarunkową i napiwki. Każda osoba z zespołu ma pod spodem wiersz sum.",
    },
    {
      q: "Którzy klienci są na wyeksportowanej liście klientów?",
      a: "Dokładnie ta grupa, którą wybrano na stronie „Klienci”, gdy naciskasz „Export to Excel (CSV)”. Żeby pobrać wszystkich klientów, najpierw wybierz grupę „All”.",
    },
    {
      q: "Jakie kolumny ma plik z listą klientów?",
      a: "Ma imię, numer telefonu, liczbę wizyt i wydaną kwotę każdego klienta. Ponieważ zawiera dane kontaktowe, plik trzeba trzymać w tajemnicy.",
    },
    {
      q: "Czy mogę wyeksportować zamówienia na produkty?",
      a: "Tak. Gdy salon ma zamówienia na produkty, otwórz „Orders” i naciśnij „Export to Excel (CSV)”, żeby pobrać listę zamówień.",
    },
    {
      q: "Komu wysyłać pliki Excel z salonu?",
      a: "Tylko osobom, które naprawdę ich potrzebują, na przykład księgowości. Pliki zawierają imiona i numery telefonów klientów, więc nie wrzucaj ich do mediów społecznościowych i nie udostępniaj szeroko.",
    },
  ],
  related: ["doanh-thu-nhan-vien", "khach-hang", "thanh-toan-hoa-don", "san-pham-don-hang"],
};

export default article;
