import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/poster-qr/${name}.webp`;
const shot = (name: string) => `/wiki/poster-qr/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "plakat-z-kodem-qr-dla-salonu",
  lesson: "poster-qr",
  category: "marketing",
  title: "Plakat z kodem QR do rezerwacji w salonie: zrób darmowy plakat „Zeskanuj i zarezerwuj” w kilka minut",
  metaTitle: "Plakat z kodem QR dla salonu: zrób darmowy w kilka minut",
  metaDescription:
    "Jak zrobić plakat z kodem QR do rezerwacji w darmowym narzędziu VaraaAi: wklej link, wybierz nagłówek, styl i rozmiar, a potem pobierz PDF lub PNG.",
  keyword: "plakat z kodem qr",
  keywords: [
    "generator kodów qr za darmo",
    "generator kodów qr bez logowania",
    "plakat QR do rezerwacji",
    "kod QR do rezerwacji wizyt w salonie paznokci",
    "drukowanie kodu QR w formacie A4, A5 lub A6",
    "gdzie umieścić kod QR w salonie",
    "podstawka na stół z kodem QR dla salonu",
  ],
  excerpt: "Wpisz link, wybierz nagłówek, styl i rozmiar, a potem pobierz PDF lub PNG. Narzędzie jest darmowe, nie wymaga logowania ani umiejętności graficznych.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-va-chu-tiem-ben-the-dung-tai-quay-salon"),
    alt: "Mężczyzna i kobieta śmieją się razem przy marmurowej ladzie salonu, oboje patrzą w telefon obok tabliczki w złotej ramce",
  },
  takeaways: [
    "Kreator plakatu QR VaraaAi jest **darmowy i nie wymaga logowania**. Konto salonu tylko wypełnia za ciebie link.",
    "Kod QR otwiera dokładnie ten link, który wkleisz: stronę rezerwacji, stronę internetową, Facebooka lub Instagram.",
    "**„Pobierz PDF”** służy do druku, **„Pobierz PNG”** do mediów społecznościowych.",
    "**Zeskanuj kod własnym telefonem**, zanim wydrukujesz pokaźny stos kopii.",
    "Cztery miejsca, które działają: szklane drzwi, kasa, stanowisko do manicure i lustro przed fotelem klienta.",
  ],
  intro: [
    "Plakat z kodem QR do rezerwacji w salonie działa w dwóch momentach, do których nie dotrze link w internecie: gdy ktoś przechodzi obok twoich drzwi i gdy klient czeka przy ladzie. Wystarczy raz unieść telefon, a strona rezerwacji się otwiera, bez pytania kogokolwiek i bez zapamiętywania nazwy salonu, żeby poszukać go później.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy o tworzeniu plakatu QR „Scan to book”. Zrobisz gotowy plakat w kilka minut, dobierzesz rozmiar do każdego miejsca w salonie i sprawdzisz kod, zanim pójdzie do druku.",
  ],
  sections: [
    {
      id: "dlaczego-salon-potrzebuje-plakatu-zeskanuj-i-zarezerwuj",
      title: "Dlaczego salon potrzebuje plakatu „Zeskanuj i zarezerwuj”",
      blocks: [
        { p: "Klient, któremu właśnie zrobiono piękne paznokcie, najchętniej zarezerwuje następną wizytę. Ale w tej chwili stoi przy ladzie z portfelem w ręku i nie otworzy przeglądarki, żeby wpisać adres strony. Kod QR tuż przed nim zamienia tę chęć w rezerwację, zanim wyjdzie." },
        { p: "Plakat działa też wtedy, gdy salon jest zamknięty. Ktoś, kto późnym wieczorem przechodzi obok, widzi plakat na szklanych drzwiach, skanuje kod i rezerwuje wizytę na inny dzień." },
        { p: "Taki plakat kiedyś oznaczał zatrudnienie grafika. Narzędzie z tej lekcji zaprojektuje go za ciebie: wpisujesz dane i wybierasz styl. Jest darmowe i działa od razu, bez logowania." },
      ],
    },
    {
      id: "co-przygotowac-zanim-zrobisz-kod-qr-dla-salonu",
      title: "Co przygotować, zanim zrobisz kod QR dla salonu",
      blocks: [
        {
          ul: [
            "**Link, który klienci otworzą po zeskanowaniu.** Najlepsza jest strona rezerwacji salonu; poradnik o [udostępnianiu linku do rezerwacji](lesson:chia-se-link) pokazuje, gdzie ją znaleźć. Możesz też użyć własnego linku, na przykład do strony internetowej, Facebooka lub Instagramu.",
            "**Nazwa salonu**, zapisana dokładnie tak jak na szyldzie.",
            "**Plik z logo**, jeśli go masz.",
            "**Gdzie plakat zawiśnie.** Drzwi, stół albo Instagram decydują o tym, jaki rozmiar wybierzesz.",
          ],
        },
        { note: "Jeśli nie masz jeszcze strony rezerwacji online, możesz ją założyć w kilka minut bez kosztów. Zajrzyj do poradnika o [rejestracji i aktywacji salonu](lesson:dang-ky-salon). Gdy zalogujesz się na konto salonu, kreator plakatu może wypełnić link za ciebie.", kind: "info", title: "Nie masz jeszcze linku do rezerwacji" },
      ],
    },
    {
      id: "co-umiescic-na-plakacie-jezyki-naglowek-i-dodatkowe-wiersze",
      title: "Co umieścić na plakacie: języki, nagłówek i dodatkowe wiersze",
      blocks: [
        { p: "Sekcja „Teksty na plakacie” ma trzy wybory. Dokonaj każdego z nich z myślą o swoich klientach, a nie o własnym guście." },
        { h3: "Języki" },
        { p: "Plakat może pokazywać do trzech języków obok siebie, a pierwszy wybrany jest językiem głównym. To pasuje do salonów, których klienci pochodzą z wielu krajów: na początku wstaw język lokalny, a potem języki, którymi posługują się twoje stałe grupy klientów." },
        { h3: "Nagłówek" },
        { p: "Wybierz gotowy „Nagłówek”, na przykład „Zeskanuj i zarezerwuj” albo „Zarezerwuj tutaj”. Nagłówek czyta się z daleka, więc powinien mówić tylko jedno: co się stanie po zeskanowaniu tego kodu." },
        { h3: "Dodatkowe wiersze" },
        { p: "Pod nagłówkiem możesz dodać „Dodatkowe wiersze (opcjonalnie)”: „Oferta”, „Godziny otwarcia”, „Telefon” i „Wi-Fi”. Żaden z nich nie jest wymagany. Wiersz z Wi-Fi ma pożyteczny skutek uboczny: czekający klienci często szukają hasła do Wi-Fi, a gdy znajdą je na plakacie, widzą też kod QR." },
        { note: "Nie wypełniaj każdego wiersza tylko dlatego, że pole jest. Im mniej tekstu na plakacie, tym bardziej wyróżniają się kod QR i nagłówek. Wybierz jeden lub dwa dodatkowe wiersze, które będą najprzydatniejsze tam, gdzie plakat zawiśnie.", kind: "tip", title: "Mniej tekstu, łatwiejsze skanowanie" },
      ],
    },
    {
      id: "kod-qr-w-formacie-a4-a5-a6-albo-jako-naklejka-wybierz-wedlug",
      title: "Kod QR w formacie A4, A5, A6 albo jako naklejka: wybierz według miejsca",
      blocks: [
        { p: "Sekcja „Wygląd” ma cztery style: „Minimalistyczny”, „Luksusowy”, „Pastelowy” i „Sezonowy”, a także paletę „Kolor główny”, żeby plakat pasował do salonu. Dalej jest „Format”. Oto dostępne rozmiary i miejsca, do których pasują:" },
        {
          table: {
            head: ["Format", "Gdzie go użyć"],
            rows: [
              ["„A4 pionowo” albo „A5 pionowo”", "Na drzwiach"],
              ["„A6 (na stół)”", "Na stole"],
              ["„Składana podstawka na stół”", "Postawiona na ladzie lub biurku"],
              ["„Okrągła naklejka 10 cm”", "Na małych powierzchniach"],
              ["„Instagram 1080×1080” i „Story 1080×1920”", "Publikacja na Instagramie"],
            ],
          },
        },
        { p: "Nie musisz wybierać tylko jednego. Gdy plakat A4 na szklane drzwi jest gotowy, zmień format na A6 i pobierz kolejną kopię na stanowisko do manicure. Tekst i styl zostają te same, więc wszystko, co wydrukujesz w salonie, wygląda jak jeden komplet." },
        { img: { src: shot("download-pdf-or-png"), alt: "Pod gotowym plakatem fioletowy przycisk Pobierz PDF i przycisk Pobierz PNG, a niżej trzy krótkie kroki narzędzia", caption: "„Pobierz PDF” daje plik do druku, „Pobierz PNG” obraz do mediów społecznościowych." } },
      ],
    },
    {
      id: "gdzie-umiescic-kod-qr-w-salonie",
      title: "Gdzie umieścić kod QR w salonie",
      blocks: [
        { p: "Lekcja wymienia cztery miejsca: szklane drzwi, kasę, stanowisko do manicure i lustro przed fotelem klienta. Każde łapie klientów w innym momencie:" },
        {
          table: {
            head: ["Miejsce", "Kiedy klienci to widzą"],
            rows: [
              ["Szklane drzwi", "Gdy przechodzą obok, nawet po zamknięciu"],
              ["Kasa", "Gdy właśnie skończyli i płacą, czyli w najłatwiejszym momencie, żeby umówić się ponownie"],
              ["Stanowisko do manicure", "Przez cały zabieg, z kodem w zasięgu ręki"],
              ["Lustro przed fotelem", "Podczas wizyty u fryzjera, gdy klient patrzy w lustro"],
            ],
          },
        },
        { p: "Jeśli kod QR prowadzi na twoją stronę rezerwacji VaraaAi, strona [Przegląd](lesson:tong-quan) zlicza skany z ostatnich 30 dni. Ta liczba mówi, czy plakat jest używany i czy powinien zawisnąć gdzie indziej." },
      ],
    },
    {
      id: "sprawdz-przed-drukiem-i-kilka-typowych-sytuacji",
      title: "Sprawdź przed drukiem i kilka typowych sytuacji",
      blocks: [
        { p: "Zanim wydrukujesz wiele kopii, zeskanuj kod raz telefonem, żeby upewnić się, że otwiera właściwą stronę rezerwacji. Jeden błędny znak w linku i cały stos papieru ląduje w koszu." },
        { img: { src: shot("edit-and-preview-buttons"), alt: "Kreator plakatu QR na telefonie z przyciskami Edytuj i Podgląd obwiedzionymi złotą ramką oraz sekcją Dane salonu z nazwą salonu poniżej", caption: "Na telefonie narzędzie ma dwa przyciski: „Edytuj”, żeby wpisać dane, i „Podgląd”, żeby zobaczyć plakat." } },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Kod otwiera niewłaściwą stronę", "Sprawdź link w sekcji „Kod QR i link do rezerwacji”, popraw go i pobierz plakat ponownie"],
              ["Nie widzisz plakatu na telefonie", "Naciśnij przycisk „Podgląd” u góry"],
              ["Chcesz opublikować plakat w mediach społecznościowych", "Wybierz format kwadratowy lub story, a potem naciśnij „Pobierz PNG”"],
              ["Logujesz się na konto salonu", "Wybierz „Moja strona rezerwacji VaraaAi”, żeby link wypełnił się za ciebie"],
            ],
          },
        },
        { p: "Jeśli salon potrzebuje więcej drukowanych materiałów z kodem QR, zajrzyj do poradnika o [wielojęzycznym cenniku](lesson:bang-gia), w którym możesz też dodać swój kod QR do rezerwacji na cenniku." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić plakat z kodem QR dla salonu",
    id: "jak-zrobic-plakat-z-kodem-qr-dla-salonu",
    after: "co-przygotowac-zanim-zrobisz-kod-qr-dla-salonu",
    lead: "Te osiem kroków idzie w kolejności sekcji w narzędziu. Działają na telefonie i na komputerze.",
    steps: [
      {
        name: "Otwórz kreator plakatu",
        text: "Wejdź na varaaai.com, przewiń na sam dół i dotknij „Plakat QR do rezerwacji”, albo przejdź od razu do [kreatora plakatu QR](/tools/qr-poster). Możesz z niego korzystać od razu, bez logowania. Na telefonie zobaczysz dwa przyciski: „Edytuj” i „Podgląd”.",
        image: { src: shot("qr-booking-poster-maker-link-in-footer"), alt: "Dół strony głównej VaraaAi na telefonie, z linkiem Plakat QR do rezerwacji obwiedzionym złotą ramką w grupie Firmy" },
      },
      {
        name: "Wpisz „Nazwa salonu” i wgraj logo",
        text: "W sekcji „Dane salonu” wpisz „Nazwa salonu” i wgraj logo, jeśli je masz. Nazwa salonu pojawia się nad nagłówkiem plakatu, więc napisz ją tak jak na szyldzie, żeby klienci ją rozpoznali.",
        image: { src: shot("salon-name-and-logo-on-qr-poster"), alt: "Sekcja Dane salonu w kreatorze plakatu z nazwą Lumi Beauty Paris w polu Nazwa salonu i polem wgrywania logo obwiedzonym złotą ramką" },
      },
      {
        name: "Wklej link w sekcji „Kod QR i link do rezerwacji”",
        text: "Wklej link, który klienci otworzą po zeskanowaniu. Może to być twój własny link, na przykład do strony internetowej, Facebooka lub Instagramu. Jeśli zalogujesz się na konto salonu VaraaAi, wybierz „Moja strona rezerwacji VaraaAi”, a link wypełni się za ciebie.",
        image: { src: shot("paste-booking-link-for-qr-code"), alt: "Sekcja Kod QR i link do rezerwacji z wybranym własnym linkiem i polem z adresem strony rezerwacji salonu obwiedzonym złotą ramką" },
      },
      {
        name: "Wybierz języki i nagłówek",
        text: "W sekcji „Teksty na plakacie” wybierz od jednego do trzech języków. Potem wybierz gotowy „Nagłówek”, na przykład „Zeskanuj i zarezerwuj” albo „Zarezerwuj tutaj”.",
        image: { src: shot("headline-scan-to-book"), alt: "Pole Nagłówek z propozycjami Zeskanuj i zarezerwuj, Zarezerwuj kolejną wizytę i Zarezerwuj tutaj, wybrane Zeskanuj i zarezerwuj obwiedzione złotą ramką" },
      },
      {
        name: "W razie potrzeby dodaj dodatkowe wiersze",
        text: "Wypełnij dodatkowe wiersze, które chcesz mieć na plakacie: „Oferta”, „Godziny otwarcia”, „Telefon”, „Wi-Fi”. Są opcjonalne, więc wypełnij tylko te, które naprawdę pomagają tam, gdzie plakat zawiśnie.",
        image: { src: shot("extra-lines-offer-opening-hours-wifi"), alt: "Opcjonalne dodatkowe wiersze Oferta, Godziny otwarcia, Telefon i Wi-Fi obwiedzione złotą ramką, a pod nimi sekcja Wygląd" },
      },
      {
        name: "Wybierz styl i „Kolor główny”",
        text: "W sekcji „Wygląd” wybierz jeden z czterech stylów: „Minimalistyczny”, „Luksusowy”, „Pastelowy” albo „Sezonowy”. Potem wybierz „Kolor główny” pasujący do ścian, foteli lub logo twojego salonu.",
        image: { src: shot("poster-style-and-main-color"), alt: "Cztery style plakatu Minimalistyczny, Luksusowy, Pastelowy i Sezonowy obwiedzione złotą ramką, a pod nimi paleta Kolor główny" },
      },
      {
        name: "Wybierz format",
        text: "Wybierz format dopasowany do miejsca, w którym plakat będzie używany: A4 lub A5 na drzwi, A6 na stół, składana podstawka na stół, okrągła naklejka albo rozmiary kwadratowy i story na Instagram.",
        image: { src: shot("poster-format-a4-a5-a6-sticker-instagram"), alt: "Opcje formatu A4 pionowo, A5 pionowo, A6 (na stół), Składana podstawka na stół, Okrągła naklejka 10 cm, Instagram i Story obwiedzione złotą ramką" },
      },
      {
        name: "Naciśnij „Podgląd” i pobierz plik",
        text: "Naciśnij „Podgląd”, żeby zobaczyć gotowy plakat. Jeśli ci odpowiada, naciśnij „Pobierz PDF”, żeby go wydrukować, albo „Pobierz PNG”, żeby opublikować w mediach społecznościowych. Przed wydrukiem wielu kopii zeskanuj kod raz telefonem.",
        image: { src: shot("scan-to-book-poster-preview"), alt: "Podgląd czarnego plakatu z nazwą salonu, nagłówkiem Scan to book, linijką Book online 24/7 i dużym kodem QR w złotej ramce" },
      },
    ],
  },
  faq: [
    {
      q: "Czy kreator plakatu QR VaraaAi jest darmowy i czy trzeba się logować?",
      a: "Jest darmowy i nie trzeba się logować. Narzędzie jest otwarte dla każdego i działa od razu. Konto salonu tylko wypełnia twój link do rezerwacji, gdy wybierzesz „Moja strona rezerwacji VaraaAi”.",
    },
    {
      q: "Dokąd prowadzi kod QR na plakacie?",
      a: "Dokładnie do linku, który wkleisz w sekcji „Kod QR i link do rezerwacji”. Może to być strona rezerwacji salonu albo twój własny link, na przykład do strony internetowej, Facebooka lub Instagramu.",
    },
    {
      q: "Pobrać plakat jako PDF czy PNG?",
      a: "Naciśnij „Pobierz PDF” do druku i „Pobierz PNG” do mediów społecznościowych. Z tego samego plakatu możesz pobrać oba pliki.",
    },
    {
      q: "Gdzie w salonie umieścić plakat z kodem QR?",
      a: "Dobrze sprawdzają się cztery miejsca: szklane drzwi, kasa, stanowisko do manicure i lustro przed fotelem klienta. To miejsca, które klienci widzą, gdy przechodzą obok, płacą i podczas zabiegu.",
    },
    {
      q: "Czy plakat QR może pokazywać więcej niż jeden język?",
      a: "Tak. Możesz wybrać od jednego do trzech języków, a wszystkie pojawią się obok siebie na plakacie. To pasuje do salonów, których klienci mówią różnymi językami.",
    },
    {
      q: "Jak sprawdzić, ile osób zeskanowało mój kod QR?",
      a: "Jeśli kod QR prowadzi na twoją stronę rezerwacji VaraaAi, strona Przegląd w panelu zlicza skany z ostatnich 30 dni.",
    },
    {
      q: "Co zrobić przed wydrukowaniem wielu kopii?",
      a: "Zeskanuj kod raz telefonem, żeby upewnić się, że otwiera właściwą stronę rezerwacji. Jeśli otwiera inną stronę, popraw link w narzędziu i pobierz plakat ponownie.",
    },
  ],
  related: ["chia-se-link", "bang-gia", "website-salon", "tong-quan"],
};

export default article;
