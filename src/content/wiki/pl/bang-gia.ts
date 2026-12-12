import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/bang-gia/${name}.webp`;
const shot = (name: string) => `/wiki/bang-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "cennik-uslug-kosmetycznych-wzor",
  lesson: "bang-gia",
  category: "marketing",
  title: "Wzór cennika usług kosmetycznych: 9 kroków do darmowego, wielojęzycznego cennika z kodem QR do rezerwacji",
  metaTitle: "Cennik usług kosmetycznych wzór: zrób go za darmo w 9 krokach",
  metaDescription:
    "Zrób cennik dla salonu paznokci, fryzjerskiego lub kosmetycznego w darmowym narzędziu VaraaAi: dodaj usługi, tłumaczenia i kod QR, pobierz PDF lub PNG.",
  keyword: "cennik usług kosmetycznych wzór",
  keywords: [
    "cennik salonu paznokci",
    "cennik salonu fryzjerskiego",
    "cennik salonu kosmetycznego",
    "przykładowy cennik usług kosmetycznych",
    "cennik usług kosmetycznych wzór pdf",
    "wielojęzyczny cennik salonu",
    "cennik z kodem QR do rezerwacji",
  ],
  excerpt: "Wpisz usługi i ceny, wybierz języki, wklej link do rezerwacji, dobierz styl i format papieru, a potem pobierz PDF lub PNG. Za darmo, bez umiejętności graficznych.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-noi-mi-cho-khach-trong-spa"),
    alt: "Kosmetyczka w kremowym uniformie pęsetą aplikuje przedłużane rzęsy klientce leżącej na leżance, obok lampy pierścieniowej i złotej tacki z narzędziami",
  },
  takeaways: [
    "Kreator cennika VaraaAi jest **darmowy** i nie wymaga umiejętności graficznych. Logujesz się tylko wtedy, gdy chcesz zapisać cennik i później go edytować.",
    "Na cenniku mogą stać obok siebie **1–3 języki**. Pierwszy to język główny, a przycisk **„Przetłumacz automatycznie”** tłumaczy za ciebie nazwy usług.",
    "Jeśli cena jest tylko ceną wyjściową, zaznacz pole **Cena „od”**, a cennik pokaże „od …” przed kwotą.",
    "Wklej link do swojej strony rezerwacji w sekcji „Kod QR do rezerwacji”, żeby klienci mogli zeskanować cennik i zarezerwować wizytę.",
    "**„Pobierz PDF”** służy do wydruku na ladę, **„Pobierz PNG”** do mediów społecznościowych.",
  ],
  intro: [
    "Kto szuka, jak wygląda dobry wzór cennika usług kosmetycznych, zwykle potrzebuje czegoś bardzo konkretnego: estetycznej kartki, którą da się odczytać zza lady, z każdą usługą i ceną, gotowej w jeden wieczór. Pobranie wzoru i poprawianie go w programie graficznym zajmuje sporo czasu, a przy każdej zmianie ceny trzeba znowu prosić kogoś o pomoc. Szybciej jest skorzystać z narzędzia, w którym układ jest już gotowy, a ty tylko wpisujesz usługi i ceny.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Make a multilingual price list”. Przygotujesz kompletny cennik dla salonu paznokci, fryzjerskiego lub spa, w kilku językach i z kodem QR do rezerwacji, a potem pobierzesz go do wydruku albo do opublikowania w sieci.",
  ],
  sections: [
    {
      id: "dlaczego-salon-potrzebuje-czytelnego-ladnego-cennika",
      title: "Dlaczego salon potrzebuje czytelnego, ładnego cennika",
      blocks: [
        { p: "Czytelny cennik pomaga klientom szybciej się zdecydować. Kiedy na papierze widzą usługę, cenę i czas zabiegu, wybierają sami i nie czują skrępowania, że muszą pytać o każdą pozycję. Zespół też nie odpowiada w kółko na to samo pytanie, gdy ma ręce zajęte przy innej klientce." },
        { p: "Jeśli klienci salonu mówią w różnych językach, cennik częściowo robi też za tłumacza. Przykład z lekcji to cennik jednocześnie po fińsku, angielsku i wietnamsku. Każdy czyta w swoim języku, a klient i stylistka mogą wskazać palcem tę samą linijkę." },
        { p: "Cennik z tego poradnika to kartka do wydruku albo obraz do opublikowania. To nie to samo co menu usług na twojej stronie rezerwacji, które steruje kalendarzem i które wpisuje się w panelu. Ma ono osobny poradnik o [menu usług salonu](lesson:dich-vu)." },
      ],
    },
    {
      id: "co-przygotowac-zanim-zrobisz-wzor-cennika-uslug-kosmetycznyc",
      title: "Co przygotować, zanim zrobisz wzór cennika usług kosmetycznych",
      blocks: [
        { p: "Narzędzie prowadzi cię od góry do dołu przez kolejne sekcje. Kiedy masz poniższe rzeczy pod ręką, wypełnisz je za jednym razem:" },
        {
          ul: [
            "**Nazwa salonu, adres i numer telefonu**, dokładnie tak jak na szyldzie.",
            "**Plik z logo**, jeśli go masz. Pole logo w filmie przyjmuje pliki PNG, JPG lub SVG do 2 MB.",
            "**Lista usług** pogrupowana w kategorie, każda z ceną i czasem trwania w minutach.",
            "**Języki, w których czytają twoi klienci**, oraz waluta, w której rozliczasz się z klientami.",
            "**Link do twojej strony rezerwacji**, jeśli chcesz mieć na cenniku kod QR. Poradnik o [linku do rezerwacji w salonie](lesson:chia-se-link) pokazuje, gdzie go znaleźć.",
          ],
        },
        { note: "W sekcji „Kod QR do rezerwacji” jest opcja „Bez kodu QR”, więc cennik zrobisz nawet wtedy, gdy nie przyjmujesz jeszcze rezerwacji online. Link zdobędziesz, korzystając z poradnika o [rejestracji i aktywacji salonu](lesson:dang-ky-salon). Ona również jest darmowa.", kind: "info", title: "Nie masz jeszcze linku do rezerwacji" },
      ],
    },
    {
      id: "wielojezyczny-cennik-salonu-dla-klientow-z-zagranicy",
      title: "Wielojęzyczny cennik salonu dla klientów z zagranicy",
      blocks: [
        { p: "Sekcja „Języki i waluta” pozwala wybrać od jednego do trzech języków, wyświetlanych obok siebie na tym samym cenniku. Pierwszy wybrany język jest językiem głównym, więc warto przemyśleć kolejność: na początku wstaw język, którym posługuje się najwięcej twoich klientów." },
        { img: { src: shot("languages-and-currency-on-price-list"), alt: "Sekcja Języki i waluta z listą języków obwiedzioną złotą ramką, angielskim oznaczonym jako język główny, przyciskiem Dodaj język i walutą EUR", caption: "Podpowiedź w narzędziu: wybierz 1–3 języki wyświetlane obok siebie, a pierwszy jest językiem głównym." } },
        { p: "Jeśli nie chcesz wpisywać nazwy każdej usługi w każdym języku, naciśnij „Przetłumacz automatycznie”, a narzędzie przetłumaczy nazwy usług za ciebie. Przed drukiem przeczytaj tłumaczenia, szczególnie przy nazwach usług, które są specyficzne dla twojego salonu, bo to właśnie te słowa klienci przeczytają." },
        { p: "Walutę wybierz tuż poniżej, w polu „Waluta”. Przykładowy cennik z filmu używa EUR. Wybierz walutę, w której rozliczasz się z klientami, żeby kwota na cenniku zgadzała się z tą przy kasie." },
      ],
    },
    {
      id: "jak-pokazac-ceny-stale-ceny-ceny-od-i-opisy",
      title: "Jak pokazać ceny: stałe ceny, ceny „od” i opisy",
      blocks: [
        { p: "Każdy wiersz usługi ma trzy główne pola: nazwę usługi, cenę i „Minuty”, a pod nimi dwie małe opcje. Dobrze dobrana opcja oszczędza klientowi niespodzianek przy kasie." },
        {
          table: {
            head: ["Opcja", "Kiedy jej użyć", "Co widzą klienci"],
            rows: [
              ["Sama cena", "Usługa ma jedną stałą cenę", "Wpisana kwota z walutą"],
              ["Zaznacz Cena „od”", "Cena jest tylko ceną wyjściową i zależy od długości włosów albo stopnia skomplikowania wzoru", "„od …” przed kwotą"],
              ["„Dodaj opis”", "Trzeba krótko wyjaśnić, co obejmuje usługa", "Krótka linijka pod nazwą usługi"],
            ],
          },
        },
        { p: "Pole „Minuty” podpowiada klientom, ile czasu zarezerwować. W filmie z lekcji przykładowe usługi w kategorii „Paznokcie” to manicure hybrydowy na 60 minut, pedicure hybrydowy na 75 minut i zdobienie paznokci na 30 minut. To tylko przykłady, wpisz prawdziwe czasy w swoim salonie." },
        { note: "Warto dodać opis do usługi, o której cenę klienci często pytają. Jedna linijka o tym, czy cena obejmuje na przykład zdjęcie starego produktu, oszczędza niezręcznej rozmowy przy ladzie.", kind: "tip", title: "Krótkie opisy we właściwym miejscu" },
      ],
    },
    {
      id: "wybierz-styl-cennika-i-format-papieru-do-miejsca-w-ktorym-be",
      title: "Wybierz styl cennika i format papieru do miejsca, w którym będzie wisiał",
      blocks: [
        { p: "Sekcja „Wygląd” ma trzy style: „Minimalistyczny”, „Luksusowy” i „Kolorowy”. Pod nimi jest paleta „Kolor główny”, żeby cennik pasował do salonu, a dalej „Format”. To cztery formaty z filmu, z podpowiedzią, gdzie każdy się sprawdza:" },
        {
          table: {
            head: ["Format", "Proponowane użycie"],
            rows: [
              ["„A4 pionowo”", "Wydruk na ladę albo do teczki z ofertą"],
              ["„A5 pionowo”", "Na stanowisku pracy, blisko miejsca, gdzie siedzą klienci"],
              ["„Plakat A3”", "Na ścianie albo na szklanych drzwiach, czytelny z daleka"],
              ["Instagram 1080×1080", "Kwadratowy obraz do mediów społecznościowych"],
            ],
          },
        },
        { img: { src: shot("main-color-and-paper-format"), alt: "Sekcja Wygląd z paletą Kolor główny obwiedzioną złotą ramką, a pod nią opcje formatu: A4 pionowo, A5 pionowo, Plakat A3 i Instagram" } },
        { p: "Powyższe propozycje wynikają ze zwykłej praktyki w salonach, a nie z reguł narzędzia. Ten sam cennik możesz pobrać w kilku formatach: kopię A4 na ladę i kwadratową wersję na stronę w mediach społecznościowych." },
        { p: "Tuż pod formatami jest pole z małą linijką informującą, że cennik powstał za darmo na VaraaAi.com. Według podpowiedzi na ekranie salony zarejestrowane w VaraaAi mogą tę linijkę ukryć." },
      ],
    },
    {
      id: "po-pobraniu-cennika-wydruk-publikacja-i-aktualizacja-przy-zm",
      title: "Po pobraniu cennika: wydruk, publikacja i aktualizacja przy zmianie cen",
      blocks: [
        { p: "Zanim wydrukujesz wiele kopii, przeczytaj jeszcze raz każdy wiersz z ceną i zeskanuj kod QR telefonem. Literówka na kartce, która już leży na ladzie, kończy się tłumaczeniem przed każdym klientem." },
        { p: "Ceny będą się zmieniać. Żeby następnym razem nie wpisywać wszystkiego od nowa, zaloguj się i naciśnij „Zapisz na koncie”. Cennik zostanie zachowany i w każdej chwili możesz go otworzyć oraz edytować." },
        { img: { src: shot("save-price-list-to-my-account"), alt: "Napis Zaloguj się, aby zapisać cenniki i edytować je później, z linkiem Zapisz na koncie obwiedzionym złotą ramką, nad przyciskami Edytuj i Podgląd", caption: "„Zapisz na koncie” znajduje się nad przyciskami „Edytuj” i „Podgląd”." } },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Cena jest inna dla różnych klientów", "Zaznacz Cena „od”, a cennik pokaże „od …”"],
              ["Nie chcesz wpisywać nazw usług w kilku językach", "Naciśnij „Przetłumacz automatycznie” w sekcji „Języki i waluta”, a potem sprawdź tłumaczenia"],
              ["Salon nie ma jeszcze strony rezerwacji", "Wybierz „Bez kodu QR” albo załóż stronę rezerwacji i wróć wkleić link"],
              ["Chcesz później edytować cennik", "Zaloguj się i naciśnij „Zapisz na koncie”"],
            ],
          },
        },
        { p: "Jeśli chcesz mieć też tabliczkę, która tylko zaprasza klientów do zeskanowania kodu i rezerwacji, zajrzyj do poradnika o [plakacie z kodem QR do rezerwacji w salonie](lesson:poster-qr). Oba narzędzia mają style Minimalistyczny i Luksusowy oraz paletę „Kolor główny”. Wybierz ten sam styl i kolor, a cennik i plakat położone obok siebie będą wyglądać jak komplet." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić darmowy cennik salonu w VaraaAi",
    id: "jak-zrobic-darmowy-cennik-salonu-w-varaaai",
    after: "co-przygotowac-zanim-zrobisz-wzor-cennika-uslug-kosmetycznyc",
    lead: "Tych dziewięć kroków odpowiada kolejności sekcji w narzędziu, od góry do dołu, tak jak w filmie z lekcji.",
    steps: [
      {
        name: "Otwórz kreator cennika",
        text: "Wejdź na varaaai.com, przewiń na sam dół i dotknij „Darmowy cennik” w grupie „Firmy”, albo przejdź od razu do [kreatora cennika](/tools/price-list). Możesz zacząć wpisywać od razu.",
        image: { src: shot("free-price-list-maker-link-in-footer"), alt: "Dół strony głównej VaraaAi na telefonie, z linkiem Darmowy cennik obwiedzionym złotą ramką w grupie Firmy" },
      },
      {
        name: "Wypełnij sekcję „Dane salonu”",
        text: "W sekcji „Dane salonu” wpisz nazwę, adres i numer telefonu salonu. Jeśli masz logo, wgraj je w polu „Logo” tuż poniżej. Nazwa salonu pojawia się na górze cennika, więc napisz ją tak jak na szyldzie.",
        image: { src: shot("salon-details-name-address-phone"), alt: "Sekcja Dane salonu z nazwą Lumi Beauty Paris w polu Nazwa salonu obwiedzionym złotą ramką, a niżej pola Adres, Telefon i Logo" },
      },
      {
        name: "Wybierz języki i walutę",
        text: "W sekcji „Języki i waluta” naciśnij „Dodaj język”, żeby wybrać języki cennika, na przykład fiński, angielski i wietnamski, a potem wybierz walutę. Jeśli nie chcesz wpisywać każdego języka ręcznie, naciśnij „Przetłumacz automatycznie”, aby przetłumaczyć nazwy usług.",
      },
      {
        name: "Wybierz kategorię i naciśnij „Dodaj usługę”",
        text: "W sekcji „Usługi i ceny” dotknij gotowej kategorii, na przykład „Paznokcie”, „Salon fryzjerski” albo „Spa i masaż”. Potem naciskaj „Dodaj usługę” dla każdej pozycji. Podział na kategorie pomaga klientom znaleźć swoją sekcję bez czytania całej kartki.",
        image: { src: shot("add-a-category-nails-hair-spa"), alt: "Pole Dodaj kategorię obwiedzione złotą ramką z przyciskami Paznokcie, Salon fryzjerski, Barber, Brwi i rzęsy, Spa i masaż, Pielęgnacja skóry i zabiegi na twarz, Makijaż, Wellness oraz Inna kategoria" },
      },
      {
        name: "Wpisz nazwę usługi, cenę i „Minuty”",
        text: "Przy każdej usłudze wpisz nazwę, cenę i liczbę minut. Używaj nazw, którymi posługują się klienci. Minuty powinny odpowiadać rzeczywistemu czasowi zabiegu, żeby klienci mogli zaplanować wizytę.",
        image: { src: shot("service-name-price-and-minutes"), alt: "Kategoria Paznokcie z wierszem manicure hybrydowy obwiedzionym złotą ramką, polem ceny z liczbą 45 i polem minut z liczbą 60, a niżej pedicure hybrydowy" },
      },
      {
        name: "Zaznacz Cena „od” i w razie potrzeby dodaj opis",
        text: "Jeśli cena jest tylko ceną wyjściową, zaznacz pole Cena „od” pod daną usługą. Żeby coś wyjaśnić, naciśnij „Dodaj opis” i napisz krótką linijkę. Obie opcje ustawia się osobno dla każdej usługi.",
        image: { src: shot("from-price-and-add-description"), alt: "Pole wyboru Cena „od” pod usługą manicure hybrydowy obwiedzione złotą ramką, pod nim link Dodaj opis, a niżej pedicure hybrydowy" },
      },
      {
        name: "Wklej link w sekcji „Kod QR do rezerwacji”",
        text: "W sekcji „Kod QR do rezerwacji” wklej w polu na link adres strony rezerwacji swojego salonu. Kod QR na cenniku prowadzi wtedy klientów prosto na tę stronę, więc wystarczy go zeskanować, żeby zarezerwować wizytę. Jeśli nie przyjmujesz jeszcze rezerwacji online, wybierz „Bez kodu QR”.",
        image: { src: shot("booking-qr-code-link-for-price-list"), alt: "Sekcja Kod QR do rezerwacji z opcjami własnego linku i braku kodu QR oraz polem z adresem strony rezerwacji salonu obwiedzionym złotą ramką" },
      },
      {
        name: "Wybierz styl, „Kolor główny” i format",
        text: "W sekcji „Wygląd” wybierz jeden z trzech stylów: „Minimalistyczny”, „Luksusowy” lub „Kolorowy”. Potem dobierz „Kolor główny” i format. Dopasuj styl i kolor do wnętrza salonu oraz logo, żeby cennik wyglądał jak część recepcji.",
        image: { src: shot("price-list-style-minimal-luxury-colorful"), alt: "Sekcja Wygląd z trzema stylami Minimalistyczny, Luksusowy i Kolorowy obwiedzionymi złotą ramką, wybranym stylem Luksusowy i paletą Kolor główny poniżej" },
      },
      {
        name: "Naciśnij „Podgląd” i pobierz plik",
        text: "Naciśnij „Podgląd”, żeby zobaczyć gotowy cennik z nazwą salonu, kategoriami usług, cenami, minutami i kodem QR na dole. Jeśli ci odpowiada, naciśnij „Pobierz PDF”, żeby wydrukować go na ladę, albo „Pobierz PNG”, żeby opublikować w mediach społecznościowych.",
        image: { src: shot("price-list-preview-with-qr-code"), alt: "Podgląd czarnego cennika A4 pionowo dla Lumi Beauty Paris z usługami paznokci i cenami oraz kodem QR Scan to book na dole" },
      },
    ],
  },
  faq: [
    {
      q: "Czy wzór cennika usług kosmetycznych dla salonu paznokci w VaraaAi jest darmowy?",
      a: "Tak. Kreator cennika jest w pełni darmowy i nie potrzebujesz umiejętności graficznych. Po zalogowaniu możesz też zapisać cennik na koncie i później go edytować.",
    },
    {
      q: "Ile języków może pokazywać cennik naraz?",
      a: "Możesz wybrać od jednego do trzech języków, wyświetlanych obok siebie na tym samym cenniku, na przykład fiński, angielski i wietnamski. Pierwszy wybrany język jest językiem głównym.",
    },
    {
      q: "Co robi „Przetłumacz automatycznie” w kreatorze cennika?",
      a: "Przycisk znajduje się w sekcji „Języki i waluta” i tłumaczy nazwy usług na wybrane języki. Nie musisz wpisywać ręcznie każdej nazwy usługi w każdym języku.",
    },
    {
      q: "Kiedy zaznaczyć pole Cena „od” w cenniku?",
      a: "Gdy cena jest tylko ceną wyjściową i może być wyższa w zależności od klienta. Cennik pokaże wtedy „od …” przed kwotą, więc klienci wiedzą, że to nie jest cena ostateczna.",
    },
    {
      q: "Po co dodawać kod QR do rezerwacji na cenniku?",
      a: "Kod QR prowadzi klientów prosto na stronę rezerwacji twojego salonu. Klientowi patrzącemu na cennik wystarczy zeskanować go telefonem, żeby zarezerwować wizytę, bez dzwonienia i szukania salonu w internecie.",
    },
    {
      q: "Pobrać cennik jako PDF czy PNG?",
      a: "Naciśnij „Pobierz PDF”, gdy chcesz wydrukować cennik na ladę. Naciśnij „Pobierz PNG”, gdy chcesz go opublikować w mediach społecznościowych.",
    },
  ],
  related: ["poster-qr", "chia-se-link", "website-salon", "dich-vu"],
};

export default article;
