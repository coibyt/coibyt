import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-khach-quen/${name}.webp`;
const shot = (name: string) => `/wiki/the-khach-quen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "cyfrowa-karta-lojalnosciowa-dla-salonu",
  lesson: "the-khach-quen",
  category: "marketing",
  title: "Cyfrowa karta lojalnościowa dla salonu: darmowa karta z kodem QR, którą wręczasz klientom i na której odbijasz każdą wizytę",
  metaTitle: "Cyfrowa karta lojalnościowa dla salonu: darmowa z kodem QR",
  metaDescription:
    "Jak zrobić darmową kartę pieczątkową z kodem QR dla salonu: ustaw pieczątki i nagrodę, wyślij kartę e-mailem, odbijaj każdą wizytę i wydaj nagrodę.",
  keyword: "cyfrowa karta lojalnościowa",
  keywords: [
    "karta stałego klienta",
    "karta lojalnościowa salon kosmetyczny",
    "karta lojalnościowa z kodem QR",
    "karta lojalnościowa bez aplikacji",
    "karta pieczątkowa dla salonu paznokci",
    "jak sprawić, żeby klienci wracali do salonu",
    "karta lojalnościowa bez drukowania",
  ],
  excerpt: "Bez drukowania kart papierowych i bez aplikacji do instalowania przez klientów. Wybierz liczbę pieczątek i nagrodę, wyślij kartę e-mailem i naciskaj „Add 1 stamp” przy każdej wizycie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-dua-the-tich-diem-tren-dien-thoai-de-quet"),
    alt: "Kobieta o kasztanowych włosach pokazuje ekran telefonu, a naprzeciw niej młody mężczyzna skanuje go własnym telefonem, w salonie z półkami z produktami",
  },
  takeaways: [
    "Karta pieczątkowa z kodem QR od VaraaAi jest **darmowa**: nie drukujesz kart papierowych, a klienci nie muszą instalować aplikacji.",
    "Zacznij od ustawienia karty: wybierz **„Stamps for a reward”** i wpisz **„Reward”**. Ustawienia dotyczą wszystkich kart, także tych już rozdanych.",
    "Klienci z adresem e-mail dostają kartę do skrzynki. Klienci bez e-maila po prostu fotografują kod QR na twoim ekranie.",
    "Naciskaj **„Add 1 stamp”** przy każdej wizycie. „Redeem reward” naciskaj dopiero wtedy, gdy klient wykorzystuje nagrodę.",
    "Jeśli zaczynasz od wersji próbnej, wpisz swój e-mail i naciśnij **„Save my salon”**, żeby karty nie przepadły po zmianie telefonu lub wyczyszczeniu przeglądarki.",
  ],
  intro: [
    "Cyfrowa karta lojalnościowa dla salonu rozwiązuje problem, który każdy właściciel zna z kart papierowych: klienci zostawiają je w domu, a salon nie wie, kto ma ile pieczątek. Dawny sposób to stos wydrukowanych kart i stempel. Ten poradnik pokazuje drugi sposób: kartę pieczątkową z kodem QR, która jest w telefonie klienta i którą w VaraaAi tworzy się w około trzydzieści sekund.",
    "Poradnik opiera się na lekcji VaraaAi Academy „A free stamp card in 30 seconds”. Na końcu będziesz umieć ustawić kartę pieczątkową, wręczyć pierwszemu klientowi kartę, odbijać ją przy każdej wizycie i wydać nagrodę, gdy karta jest pełna.",
  ],
  sections: [
    {
      id: "dlaczego-karta-lojalnosciowa-sprawia-ze-klienci-wracaja-do-s",
      title: "Dlaczego karta lojalnościowa sprawia, że klienci wracają do salonu",
      blocks: [
        { p: "Klient przychodzi raz i już nie wraca. Widział to każdy salon. Zwykle nic złego się nie stało: następnym razem, gdy potrzebował paznokci, poszedł po prostu tam, gdzie było mu po drodze. Karta lojalnościowa daje konkretny powód, żeby znowu wybrać ciebie. Każda wizyta to pieczątka, a odpowiednio dużo pieczątek daje nagrodę." },
        { p: "Karta w telefonie usuwa zwykłe problemy kart papierowych:" },
        {
          ul: [
            "**Nic nie trzeba drukować.** Karta to strona z kodem QR, gotowa od razu po utworzeniu.",
            "**Klienci o niej nie zapominają.** Otwiera się w telefonie wprost z e-maila, bez instalowania aplikacji.",
            "**Wiesz, kto ma ile pieczątek.** Każda karta ma swój kod i znajduje się na liście salonu.",
          ],
        },
        { p: "Karta z tego poradnika to osobne narzędzie, które działa nawet wtedy, gdy twój salon nie ma jeszcze strony rezerwacji VaraaAi. Salony, które prowadzą rezerwacje w panelu VaraaAi, mają program lojalnościowy powiązany z wizytami: zobacz poradnik o [programie lojalnościowym w panelu salonu](lesson:the-tich-diem)." },
      ],
    },
    {
      id: "zanim-zaczniesz-wybierz-liczbe-pieczatek-i-nagrode",
      title: "Zanim zaczniesz: wybierz liczbę pieczątek i nagrodę",
      blocks: [
        { p: "Karta pieczątkowa sprowadza się do dwóch decyzji i obie warto podjąć, zanim otworzysz stronę." },
        { h3: "Stamps for a reward" },
        { p: "Ekran pozwala wybrać od 3 do 20 pieczątek. Przykład w filmie z lekcji to 10. Dopasuj liczbę do tego, jak często przychodzą twoi klienci. Przy usłudze, na którą umawia się często, karta może mieć więcej pieczątek. Przy zabiegu, na który klienci umawiają się tylko od czasu do czasu, wybierz mniej, bo inaczej nagroda będzie wyglądać na zbyt odległą, żeby zbierać pieczątki." },
        { img: { src: shot("stamps-for-a-reward"), alt: "Sekcja Your stamp card z siatką Stamps for a reward od 3 do 20 obwiedzioną złotą ramką i wybraną liczbą 10", caption: "Wybierz od 3 do 20 pieczątek. Przykład z lekcji to 10." } },
        { h3: "Reward" },
        { p: "Pole „Reward” to wolny tekst. Przykład z lekcji to „15% off your next visit”. Napisz to tak, żeby klient na pierwszy rzut oka wiedział, co dostaje i kiedy może z tego skorzystać. Mglista obietnica w rodzaju „miła niespodzianka” nikogo nie sprowadzi z powrotem." },
        { note: "Ustawienia karty dotyczą każdej karty, także tych już rozdanych. To wygodne, gdy chcesz coś zmienić, ale oznacza też, że zmiana liczby pieczątek wpływa na klientów, którzy są w połowie karty. Wybierz dobrze na początku i zmieniaj jak najrzadziej.", kind: "warn", title: "Jedna zmiana dotyczy wszystkich kart" },
      ],
    },
    {
      id: "jak-zrobic-cyfrowa-karte-lojalnosciowa-online-najpierw-wersj",
      title: "Jak zrobić cyfrową kartę lojalnościową online: najpierw wersja próbna albo start z e-mailem",
      blocks: [
        { p: "Strona darmowych kart lojalnościowych ma dwa wejścia. Żadne nie wymaga ustawiania hasła." },
        {
          table: {
            head: ["Wejście", "Co robisz", "Najlepsze, gdy"],
            rows: [
              ["Wersja próbna", "Naciśnij „Try it now”. Przycisk informuje, że nie trzeba podawać e-maila", "Chcesz najpierw się rozejrzeć, na przykładowej karcie, na której możesz poćwiczyć"],
              ["Z e-mailem", "Wpisz „Salon name” i „Your email”, a potem naciśnij „Create free cards”", "Chcesz korzystać na stałe i zapisać salon od razu"],
            ],
          },
        },
        { p: "Jeśli wchodzisz przez wersję próbną, salon nie jest jeszcze zapisany. Istnieje tylko w przeglądarce, z której korzystasz, więc zmiana urządzenia albo wyczyszczenie danych przeglądarki oznacza utratę kart klientów. Studio kart przypomina o tym polem zatytułowanym „Your salon isn't saved yet”, z polem na e-mail i przyciskiem „Save my salon”. W filmie pole pokazuje też, ile kart próbnych rozdano, jako 0/3." },
        { note: "Jeśli zamierzasz dawać karty prawdziwym klientom, zapisz salon przy użyciu e-maila, zanim dasz pierwszą. Wersja próbna służy do rozeznania, a nie do długotrwałego prowadzenia karty.", kind: "tip", title: "Zapisz salon, zanim dasz prawdziwe karty" },
      ],
    },
    {
      id: "jak-wyglada-karta-pieczatkowa-z-kodem-qr-u-klienta",
      title: "Jak wygląda karta pieczątkowa z kodem QR u klienta",
      blocks: [
        { p: "Gdy klient ma kartę, ma własną stronę karty. Widać na niej nazwę salonu, imię klienta, kod QR, rząd pieczątek, kod karty i wpisaną przez ciebie nagrodę. Pod kartą napis mówi, ile pieczątek jeszcze brakuje do nagrody." },
        { img: { src: shot("customers-vip-card-qr-code"), alt: "Ciemnoróżowa karta pieczątkowa VIP w telefonie z nazwą salonu, Anna (sample card), dużym kodem QR i rzędem pieczątek pokazującym 3 z 10", caption: "Karta klienta: kod QR pośrodku, a pod nim pieczątki." } },
        { p: "Klienci z adresem e-mail dostają kartę do skrzynki i otwierają ją jednym dotknięciem. Strona karty podpowiada też zrobienie zrzutu ekranu, żeby w salonie otwierała się szybko. Klienci bez e-maila też dostają kartę: fotografują kod QR pokazany na twoim ekranie." },
        { p: "Możesz wysłać klientom poradnik o [karcie lojalnościowej salonu](lesson:the-thanh-vien), napisany z ich perspektywy, żeby rozumieli, jak zbierać pieczątki i korzystać z karty." },
      ],
    },
    {
      id: "odbijanie-kart-stalych-klientow-i-wydawanie-nagrody",
      title: "Odbijanie kart stałych klientów i wydawanie nagrody",
      blocks: [
        { p: "Dwa przyciski na karcie pełnią dwie różne funkcje, a mylenie ich to najczęstszy błąd nowych pracowników:" },
        {
          table: {
            head: ["Przycisk", "Kiedy go nacisnąć", "Co się dzieje"],
            rows: [
              ["„Add 1 stamp”", "Przy każdej wizycie", "Karta dostaje jedną pieczątkę więcej. Klient z adresem e-mail jest o tym informowany automatycznie"],
              ["„Redeem reward”", "Gdy karta jest pełna, a klient wykorzystuje nagrodę", "Karta zaczyna nową rundę"],
            ],
          },
        },
        { p: "Powiąż pieczątkę ze stałym momentem, na przykład z płatnością. Gdy staje się częścią rozliczenia, pracownicy rzadko o niej zapominają, a klienci przyzwyczajają się do wyciągania telefonu." },
        { p: "Sekcja „Scan a card at a visit” znajduje kartę na dwa sposoby: zeskanuj kod QR aparatem albo wpisz kod karty w polu. W filmie na ekranie jest też uwaga dla przeglądarek, które nie potrafią skanować na stronie. Wtedy otwierasz własny aparat w telefonie i kierujesz go na kod QR, a strona karty klienta pokazuje przycisk „Add 1 stamp”." },
        { img: { src: shot("customers-list-search-cards"), alt: "Zakładka Customers w studiu kart z polem wyszukiwania po imieniu, e-mailu lub kodzie karty oraz przykładową kartą z przyciskiem Add 1 stamp obwiedzionym złotą ramką", caption: "„Customers” pokazuje każdą rozdaną kartę. Szukaj po imieniu, e-mailu lub kodzie karty." } },
        { p: "W „Customers” widzisz wszystkie karty, możesz je przeszukiwać po imieniu, e-mailu lub kodzie karty, a nawet dodać pieczątkę wprost z listy." },
      ],
    },
    {
      id: "gdy-salon-ma-juz-karte-lojalnosciowa",
      title: "Gdy salon ma już kartę lojalnościową",
      blocks: [
        { p: "Karta działa tylko wtedy, gdy klienci o niej wiedzą. Zaproponuj ją przy pierwszej wizycie i dodaj pierwszą pieczątkę na ich oczach. Karta, która ma już jedną pieczątkę, wygląda jak coś, co klient już zaczął." },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Klient nie ma adresu e-mail", "Daj mu kartę mimo to. Klient fotografuje kod QR na ekranie"],
              ["Klient zapomniał telefonu albo nie może otworzyć karty", "Wpisz kod karty w polu wyszukiwania albo znajdź jego imię w „Customers”"],
              ["Klient usunął e-mail z kartą", "Znajdź go w „Customers” i wyślij kartę ponownie"],
              ["Ktoś nacisnął „Redeem reward” zamiast „Add 1 stamp”", "Przypomnij pracownikom, że „Redeem reward” służy tylko wtedy, gdy klient naprawdę wykorzystuje nagrodę"],
              ["Karty zostały rozdane w trakcie wersji próbnej", "Od razu wpisz swój e-mail i naciśnij „Save my salon”, żeby karty zostały zachowane"],
            ],
          },
        },
        { p: "Gdy stali klienci mają już karty, następny krok to sprawić, żeby przyprowadzali nowych. Poradnik o [poleceniach klientów](lesson:khach-dan-khach) wyjaśnia link zaproszeniowy, który jest dołączony do karty lojalnościowej w panelu salonu." },
        { p: "Studio kart wskazuje też pełne VaraaAi dla salonów, z rezerwacjami online i przypomnieniami. Według tekstu na ekranie karty i pieczątki klientów przenoszą się automatycznie, gdy zarejestrujesz się tym samym adresem e-mail. Rejestrację opisuje poradnik o [rejestracji i aktywacji salonu](lesson:dang-ky-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić darmową cyfrową kartę lojalnościową dla salonu w VaraaAi",
    id: "jak-zrobic-darmowa-cyfrowa-karte-lojalnosciowa-dla-salonu-w",
    after: "zanim-zaczniesz-wybierz-liczbe-pieczatek-i-nagrode",
    lead: "Dziewięć kroków idzie za filmem z lekcji w kolejności. Wszystko możesz zrobić w telefonie przy recepcji.",
    steps: [
      {
        name: "Otwórz stronę darmowych kart lojalnościowych",
        text: "Wejdź na varaaai.com, przewiń na dół strony i naciśnij „Free loyalty cards” w linkach dla firm. Możesz też przejść od razu na [stronę darmowej karty pieczątkowej](/loyalty-lite).",
        image: { src: shot("free-loyalty-cards-link-in-footer"), alt: "Dół strony głównej VaraaAi na telefonie, z linkiem Free loyalty cards obwiedzionym złotą ramką w grupie Firmy" },
      },
      {
        name: "Wybierz, jak zacząć",
        text: "Naciśnij „Try it now”, żeby od razu przejść do studia kart z przykładową kartą, bez e-maila. Albo wpisz „Salon name” i „Your email” i naciśnij „Create free cards”. Żadna z dróg nie wymaga hasła.",
        image: { src: shot("try-it-now-or-create-free-cards"), alt: "Okno Welcome to VaraaAi z różowym przyciskiem Try it now obwiedzionym złotą ramką i opcją utworzenia kart przy użyciu e-maila pod nim" },
      },
      {
        name: "Wybierz „Stamps for a reward”",
        text: "W studiu kart znajdź „Your stamp card”. Dotknij liczby w „Stamps for a reward”, na przykład 10. Tyle wizyt klient potrzebuje, żeby zdobyć nagrodę.",
      },
      {
        name: "Wpisz „Reward” i naciśnij „Save”",
        text: "Wpisz nagrodę w polu „Reward”, na przykład „15% off your next visit”, a potem naciśnij „Save”. Ustawienie dotyczy każdej karty, także już rozdanych, więc od początku napisz nagrodę jasno.",
        image: { src: shot("reward-and-save"), alt: "Pole Reward z tekstem 15% off your next visit, pod nim różowy przycisk Save, a niżej zakładki Customers, Guide i Profile" },
      },
      {
        name: "Daj klientowi kartę",
        text: "W „Give a customer a card” wpisz „Customer's name” i „Customer's email”. Gdy e-mail jest wpisany, przycisk wysyła kartę wprost do skrzynki klienta. Gdy pole e-mail zostaje puste, przycisk brzmi „Create card”: nadal możesz utworzyć kartę, a klient fotografuje kod QR na ekranie.",
        image: { src: shot("give-a-customer-a-card"), alt: "Sekcja Give a customer a card z polami Customer's name i Customer's email obwiedzionymi złotą ramką i przyciskiem Create card pod nimi" },
      },
      {
        name: "Zeskanuj kartę, gdy klient przyjdzie",
        text: "Przy każdej wizycie przejdź do „Scan a card at a visit”, otwórz aparat w telefonie i skieruj go na kod QR na karcie klienta. Jeśli kod się nie skanuje, wpisz kod karty w polu.",
        image: { src: shot("scan-a-card-at-a-visit"), alt: "Sekcja Scan a card at a visit obwiedziona złotą ramką, z uwagą o skanowaniu aparatem telefonu i polem na kod karty poniżej" },
      },
      {
        name: "Naciśnij „Add 1 stamp”",
        text: "Karta klienta się otwiera. Naciśnij „Add 1 stamp” w polu „For the salon”. Karta dostaje jedną pieczątkę więcej, a klient z adresem e-mail jest automatycznie informowany o nowej pieczątce.",
        image: { src: shot("add-1-stamp-for-the-salon"), alt: "Dół karty klienta z przyciskiem Add 1 stamp obwiedzionym złotą ramką w polu For the salon i napisem 7 more stamps to your reward poniżej" },
      },
      {
        name: "Naciśnij „Redeem reward”, gdy klient wykorzystuje nagrodę",
        text: "Ostatnią pieczątką na karcie jest gwiazdka. Gdy klient do niej dojdzie, zdobył nagrodę pokazaną na karcie. Gdy z niej korzysta, naciśnij „Redeem reward”. Karta zaczyna nową rundę, a klient zbiera od początku.",
      },
      {
        name: "Wpisz e-mail i naciśnij „Save my salon”",
        text: "Jeśli start był od „Try it now”, salon nie jest jeszcze zapisany. Wpisz swój e-mail w polu „Your salon isn't saved yet” i naciśnij „Save my salon”, żeby nie stracić kart klientów po zmianie telefonu lub wyczyszczeniu przeglądarki.",
        image: { src: shot("save-my-salon"), alt: "Pole Your salon isn't saved yet z nazwą salonu, polem na e-mail i różowym przyciskiem Save my salon obwiedzionym złotą ramką" },
      },
    ],
  },
  faq: [
    {
      q: "Czy cyfrowa karta lojalnościowa dla mojego salonu coś kosztuje w VaraaAi?",
      a: "Nie. Karta pieczątkowa z kodem QR jest darmowa. Nie drukujesz kart papierowych, a klienci nie muszą instalować aplikacji, bo karta otwiera się w telefonie wprost z e-maila.",
    },
    {
      q: "Jak klient bez e-maila dostaje kartę pieczątkową?",
      a: "Karta nadal jest tworzona. Klient po prostu fotografuje kod QR pokazany na twoim ekranie i przy każdej wizycie pokazuje to zdjęcie, żeby salon mógł je zeskanować.",
    },
    {
      q: "Jaki przycisk nacisnąć przy każdej wizycie?",
      a: "Naciśnij „Add 1 stamp”. „Redeem reward” służy tylko wtedy, gdy karta jest pełna, a klient wykorzystuje nagrodę. Po jej wydaniu karta zaczyna nową rundę.",
    },
    {
      q: "Ile pieczątek powinna mieć karta lojalnościowa salonu?",
      a: "Ekran pozwala wybrać od 3 do 20 pieczątek, a przykład z lekcji to 10. Dopasuj do tego, jak często przychodzą klienci: przy zabiegu, na który umawia się tylko od czasu do czasu, wybierz mniej pieczątek, żeby nagroda nie wydawała się zbyt odległa.",
    },
    {
      q: "Dlaczego po wersji próbnej muszę nacisnąć „Save my salon”?",
      a: "Salon z wersji próbnej istnieje tylko w przeglądarce, z której korzystasz, dopóki nie zapiszesz go przy użyciu e-maila. Jeśli tego nie zrobisz, możesz stracić karty klientów po zmianie telefonu lub wyczyszczeniu przeglądarki.",
    },
    {
      q: "Czy po zmianie pieczątek lub nagrody zmieniają się też karty już rozdane?",
      a: "Tak. Ustawienia w „Your stamp card” dotyczą każdej karty, także już rozdanych. Dlatego warto dobrze wybrać liczbę pieczątek i nagrodę na początku.",
    },
  ],
  related: ["the-tich-diem", "khach-dan-khach", "the-qua-tang-salon", "the-thanh-vien"],
};

export default article;
