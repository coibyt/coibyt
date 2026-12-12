import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an-quan-ly/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "zarzadzanie-sprzedaza-mieszkan",
  lesson: "web-du-an-quan-ly",
  category: "website",
  title: "Zarządzanie sprzedażą mieszkań w VaraaAi Estate: jak założyć inwestycję, zaimportować cennik z Excela, narysować plan, ustawić zasady sprzedaży i zaprosić zespół",
  metaTitle: "Zarządzanie sprzedażą mieszkań: działki, plan i zespół",
  metaDescription:
    "Poradnik dla dewelopera po VaraaAi Estate: załóż projekt, wklej cennik z Excela, narysuj działki na planie, ustaw opłaty i rabaty, zaproś agentów.",
  keyword: "zarządzanie sprzedażą mieszkań",
  keywords: [
    "cennik mieszkań",
    "import cennika z Excela",
    "plan inwestycji dla agentów sprzedaży",
    "zespół sprzedaży dewelopera",
    "wstrzymanie lokali ze sprzedaży",
  ],
  excerpt: "Krok po kroku dla prawdziwej inwestycji: załóż ją, wpisz szczegóły i zasady sprzedaży, wklej cennik z Excela, narysuj rzędy działek na obrazie planu, wyślij linki zapraszające agentom i księgowości, otwieraj sprzedaż strefa po strefie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("varaaai-estate-tao-du-an-mo-ban", 1200, 675),
    alt: "Strona VaraaAi Estate na komputerze, wersja wietnamska, z nagłówkiem o jednym systemie na cały dzień startu sprzedaży i przyciskiem bezpłatnego okresu próbnego",
  },
  takeaways: [
    "Do startu wystarczy nazwa projektu. Każdy nowy projekt dostaje **14 dni Pro** za darmo, a potem działa dalej w planie Free bez utraty danych.",
    "Menedżer projektu ma pięć kart: **„Details”**, **„Price list”**, **„Master plan”**, **„Team”**, **„Plan”**.",
    "Wklej cennik prosto z Excela w 8 kolumnach: kod działki, strefa, powierzchnia, front, głębokość, orientacja, cena, narożna.",
    "Rysuj na własnym obrazie planu: przeciągnij przez cały rząd, a zostanie podzielony równo na działki według kolejności kodów.",
    "Agenci i księgowi dołączają przez **link zapraszający**. Wstrzymywanie działek, otwieranie stref i zmiany cen odbywają się na stronie z zestawieniem w roli „Developer”.",
  ],
  intro: [
    "Ten poradnik jest dla deweloperów i dystrybutorów sprzedaży, którzy chcą założyć w VaraaAi Estate projekt nieruchomości. Dzięki niemu zarządzanie sprzedażą mieszkań i działek odbywa się w jednym zestawieniu na żywo, wspólnym dla kupujących, agentów i księgowości. Wszystko działa na komputerze, a większość także na telefonie. Ceny w tym poradniku są w dongach wietnamskich (VND); wpisz własne.",
    "Jeśli nie znasz jeszcze zestawienia w działaniu, przeczytaj najpierw o [programie dla dewelopera do sprzedaży inwestycji](lesson:web-du-an) i wypróbuj przykład Marlowe Riverside. Biura pośrednictwa sprzedające w imieniu wielu właścicieli powinny zajrzeć do [poradnika o stronie agencji](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "zaloguj-sie-i-zaloz-projekt",
      title: "Zaloguj się i załóż projekt",
      blocks: [
        { p: "Otwórz [VaraaAi Estate](/estate) i kliknij **„Start a free 14-day trial”**. Trafisz do **„My projects”**. Bez zalogowania strona ma tylko **„Sign in”** i **„Create account”**. To zwykłe konto VaraaAi." },
        { img: { ...img("trang-gioi-thieu-varaaai-estate"), alt: "Strona VaraaAi Estate na telefonie, wersja wietnamska, z nagłówkiem, przyciskiem bezpłatnego okresu próbnego i przyciskiem przykładu Marlowe Riverside", caption: "Strona startowa VaraaAi Estate." } },
        { img: { ...img("dang-nhap-du-an-cua-toi"), alt: "Strona „My projects” bez zalogowania, wersja wietnamska, z informacją o konieczności zalogowania do VaraaAi i przyciskami logowania i tworzenia konta", caption: "Zaloguj się kontem VaraaAi." } },
        { p: "Po zalogowaniu pole **„New project”** pyta tylko o **„Project name”**. Kliknij **„Create project”** i od razu trafisz do menedżera. Nowy projekt ma jedną strefę, 30-minutowy czas rezerwacji i **„Pro trial”** na 14 dni." },
        { p: "**„My projects”** wyświetla każdy projekt z planem, liczbą pozostałych dni próbnych, twoją rolą i liczbą działek. Jako deweloper dostajesz też **„Manage”**. Jedno konto może prowadzić jednocześnie do 3 projektów bez płatnego planu." },
      ],
    },
    {
      id: "karta-details-opis-strefy-i-zasady-sprzedazy",
      title: "Karta „Details”: opis, strefy i zasady sprzedaży",
      blocks: [
        { p: "**„Details”** to jeden długi formularz z przyciskiem **„Save”** na końcu. Górna część to to, co widzą kupujący: nazwa, **„Short tagline”**, **„About the project”**, **„Location”**, **„Developer”**, wielkość, termin przekazania i status prawny. Wpisujesz to raz, a strona projektu pokazuje to w każdym języku." },
        { p: "**„Show the project to buyers”** decyduje, kto może otworzyć stronę. Gdy wyłączone, mogą ją otworzyć tylko członkowie projektu. Zostaw wyłączone na czas importu i rysowania, a potem włącz." },
        { h3: "Strefy" },
        { p: "Każda strefa ma nazwę, typ (**„Villa”**, **„Townhouse / land lot”**, **„Shophouse”**) i pole **„On sale”**. **„Add zone”** dodaje strefę, maksymalnie 12. Strefa, która nie jest w sprzedaży, jest szara na planie i nikt nie może zarezerwować jej działek." },
        { h3: "Sprzedaż" },
        {
          table: {
            head: ["Pole", "Znaczenie", "Domyślnie"],
            rows: [
              ["„Hold time (minutes)”", "Jak długo agent może trzymać rezerwację działki, zanim prześle potwierdzenie przelewu, od 5 do 240", "30"],
              ["„Fast payment discount (%)”", "Zniżka, gdy kupujący płaci od razu 95%, od 0 do 30", "0"],
              ["„Multi-lot discount (%)”", "Zniżka przy zakupie 2 lub więcej działek, od 0 do 30", "0"],
              ["„Holding deposit (VND)”", "Ustawiana osobno dla domu szeregowego, willi i shophouse", "100, 200 i 150 milionów"],
            ],
          },
        },
        { p: "**„Deposit account (VietQR)”**: wybierz bank przyciskiem **„Choose bank”** spośród 20 największych banków wietnamskich, potem wpisz **„Account number”** i **„Account holder”**. Kod QR w zestawieniu kieruje opłatę rezerwacyjną prosto na to konto, z kodem działki i telefonem kupującego w opisie przelewu." },
        { p: "**„Contact for buyers”**: **„Hotline”** i opcjonalny link do Zalo. Kupujący, którzy klikną dostępną działkę, widzą przycisk połączenia i przycisk Zalo." },
        { note: "Nowe projekty używają takiego harmonogramu płatności: 30% po 15 dniach od podpisania, 30% po 90 dniach, 35% po 180 dniach, 5% z dokumentem własności, a opłata rezerwacyjna jest odliczana od etapu 1. Kupujący płacący szybko dostaje wariant 95% i 5%. Menedżer nie ma jeszcze pola do zmiany harmonogramu.", kind: "info", title: "Harmonogram płatności" },
      ],
    },
    {
      id: "karta-price-list-import-dzialek-z-excela",
      title: "Karta „Price list”: import działek z Excela",
      blocks: [
        { p: "W części **„Import the price list from Excel”** pokazana jest kolejność kolumn:" },
        {
          table: {
            head: ["Kolumna", "Przykład", "Uwagi"],
            rows: [
              ["Kod działki", "A01", "Wymagany, zamieniany na wielkie litery"],
              ["Strefa", "Zone A", "Nazwa lub klucz strefy; brak dopasowania trafia do pierwszej strefy"],
              ["Powierzchnia (m²)", "100", "Wymagana"],
              ["Front (m)", "5", "Obliczany, jeśli puste"],
              ["Głębokość (m)", "20", "Obliczana z powierzchni i frontu, jeśli puste"],
              ["Orientacja", "South East", "Sprowadzana do North, South, East lub West"],
              ["Cena", "3.2 bn", "Wymagana"],
              ["Narożna (tak/nie)", "no", "yes, x lub 1 dla działki narożnej"],
            ],
          },
        },
        { p: "W Excelu zaznacz kolumny w tej kolejności (wiersz nagłówka jest pomijany), skopiuj i wklej do pola. Możesz też użyć **„Choose CSV file”**. **„Download template”** daje plik CSV z dwoma przykładowymi wierszami." },
        {
          ul: [
            "Ceny można zapisać jako „3.2 bn”, „3200 m” lub pełną liczbą. Liczba poniżej 1000 jest odczytywana jako miliardy.",
            "Orientacje łączone, jak South East, stają się South, bo plan używa czterech kierunków.",
            "**„Preview”** pokazuje wiersze i liczbę działek, które zostaną zaimportowane. Potem kliknij **„Import”**.",
            "Wiersze bez powierzchni lub ceny są pomijane i wypisane na liście.",
            "Ponowny import tego samego kodu działki aktualizuje tę działkę zamiast tworzyć kopię. Dzięki temu możesz zmienić wiele cen przed startem sprzedaży.",
          ],
        },
        { p: "**„Lots in the project”** wypisuje każdą działkę ze strefą, powierzchnią, ceną, statusem i **„On plan”**. Zaznacz działki i kliknij **„Delete selected”**; można usuwać tylko działki dostępne lub wstrzymane. Plan Free pozwala na 60 działek." },
      ],
    },
    {
      id: "karta-master-plan-rysowanie-rzedow-dzialek-na-obrazie-planu",
      title: "Karta „Master plan”: rysowanie rzędów działek na obrazie planu",
      blocks: [
        { p: "Najpierw zaimportuj cennik. Potem w **„Master plan”** kliknij **„Upload plan picture”** i wybierz JPG, PNG lub WebP: zdjęcie rysunku albo eksport pliku PDF lub CAD. Duże obrazy są zmniejszane przed wysłaniem." },
        {
          ol: [
            "Po prawej wybierz **„First lot”** rzędu, na przykład A01.",
            "Wpisz **„Lots in the row”**, na przykład 12.",
            "Wybierz **„Row direction”**: **„Horizontal”** lub **„Vertical”**. Dla rzędu ukośnego wpisz **„Tilt (°)”**.",
            "Przeciągnij przez cały rząd na obrazie, od rogu do rogu. Rząd zostanie podzielony równo na 12 działek według kolejności kodów. Przeciąganie od prawej do lewej numeruje je od prawej do lewej.",
            "Pomyłka? Kliknij **„Undo last row”**. Żeby zdjąć jedną działkę, kliknij ją i wybierz **„Remove from plan”**.",
          ],
        },
        { p: "**„Lots not on the plan”** pokazuje, co zostało do narysowania. Działki nienarysowane nadal można sprzedawać: w zestawieniu pojawiają się jako przyciski z kodami pod planem. Na końcu karty **„Cover render”** przesyła zdjęcie okładkowe strony projektu." },
        { note: "**„Project setup service”** (od 2 000 000 VND): VaraaAi narysuje plan i zaimportuje cennik za ciebie.", kind: "tip" },
      ],
    },
    {
      id: "karta-team-zapros-agentow-i-ksiegowosc",
      title: "Karta „Team”: zaproś agentów i księgowość",
      blocks: [
        { p: "**„Team”** ma trzy linki zapraszające: **„Sales”**, **„Accountant”** i **„Developer”**. Kliknij **„Make link”**, potem **„Copy”** i wyślij go przez Zalo lub e-mailem." },
        { p: "Osoba otwiera link, widzi **„Project invitation”** z rolą, loguje się do VaraaAi (albo zakłada konto) i klika **„Join project”**. Od tej pory **„Team sign-in”** na stronie projektu pokazuje jej zestawienie z jej własnymi uprawnieniami." },
        {
          ul: [
            "Link rozesłany zbyt szeroko? Kliknij **„New link (the old one stops working)”**.",
            "Agent odchodzi: kliknij kosz obok jego imienia w **„Project team”**.",
            "Plan Free pozwala na 3 agentów sprzedaży; Pro nie ma limitu.",
          ],
        },
      ],
    },
    {
      id: "wstrzymywanie-dzialek-otwieranie-stref-i-zmiana-cen",
      title: "Wstrzymywanie działek, otwieranie stref i zmiana cen",
      blocks: [
        { p: "Te trzy zadania wykonuje się na stronie z zestawieniem w roli **„Developer”**. Najpierw wypróbuj je w przykładzie Marlowe Riverside." },
        { p: "**Wstrzymaj działkę** dla kupujących VIP: kliknij dostępną działkę, przewiń na koniec i kliknij **„Keep lot back”**. Działka robi się szara, **„Not released”**, a agenci nie mogą jej zarezerwować. Żeby sprzedać ją później, kliknij ją i wybierz **„Release this lot”**." },
        { img: { ...img("khoa-lo-ngoai-giao-chu-dau-tu"), alt: "Panel działki w roli „Developer”, wersja wietnamska, z harmonogramem płatności, formularzem rezerwacji i przyciskiem wstrzymania działki na końcu", caption: "Przycisk wstrzymania na końcu panelu działki." } },
        { p: "**Otwieranie według stref**: każda strefa ma **„Open sales”** lub **„Close sales”**. Zamknięta strefa robi się szara; sprzedane działki zostają czerwone." },
        { p: "**Zmiana ceny niesprzedanych działek**: wpisz procent od minus 20 do plus 30 i kliknij **„Apply”**. Zmiana obejmuje działki dostępne i wstrzymane w strefie, zaokrąglone do 10 milionów VND. Działki zarezerwowane, oczekujące i sprzedane zachowują cenę. Każda zmiana widnieje w **„Latest activity”**." },
        { img: { ...img("mo-khoa-phan-khu-dieu-chinh-gia"), alt: "Panel otwierania według stref, wersja wietnamska, ze strefami The Oakwood, Willow Park i Harbor Lane, przyciskami otwierania i zamykania oraz polami procentowymi ceny", caption: "Otwieraj i zamykaj strefy oraz zmieniaj ceny." } },
      ],
    },
    {
      id: "karta-plan-free-i-pro",
      title: "Karta „Plan”: Free i Pro",
      blocks: [
        {
          table: {
            head: ["", "Free", "Pro"],
            rows: [
              ["Cena", "0 VND", "1 990 000 VND miesięcznie za projekt lub 19 104 000 VND rocznie"],
              ["Działki", "Do 60", "Bez limitu"],
              ["Agenci sprzedaży", "Do 3", "Bez limitu"],
              ["Plan, rezerwacje, zatwierdzanie wpłat", "Tak", "Tak"],
              ["VietQR, karta PDF, ekran LED", "Nie", "Tak"],
              ["Znak VaraaAi", "Tak", "Nie"],
            ],
          },
        },
        { img: { ...img("bang-gia-goi-mien-phi-va-pro"), alt: "Cennik VaraaAi Estate na telefonie, wersja wietnamska, z planem Free za 0 VND: jeden projekt, do 60 działek, do 3 agentów", caption: "Cennik na stronie VaraaAi Estate." } },
        { p: "Żeby przejść na wyższy plan, otwórz **„Plan”**, wybierz **„Pay 1 month”** lub **„Pay 1 year”** i zeskanuj kod QR. W opisie przelewu jest już kod projektu, a VaraaAi włącza Pro w godzinach pracy. Jest też **„Launch day package”** (4 990 000 VND) z obsługą na miejscu, konfiguracją ekranu LED i sprawdzeniem zestawienia przed otwarciem." },
      ],
    },
  ],
  howTo: {
    title: "Jak założyć projekt zarządzania sprzedażą mieszkań od zera",
    lead: "Około 1–2 godzin przy kilkuset działkach.",
    supplies: ["Konto VaraaAi", "Cennik w Excelu", "Obraz planu inwestycji", "Wizualizacja okładkowa", "Konto bankowe na opłaty rezerwacyjne"],
    steps: [
      { name: "Załóż projekt", text: "W „My projects” wpisz nazwę projektu i kliknij „Create project”." },
      { name: "Uzupełnij szczegóły", text: "W „Details” dodaj opis, strefy, czas rezerwacji, opłaty rezerwacyjne, rabaty, konto bankowe i hotline. Na razie zostaw projekt ukryty. Kliknij „Save”." },
      { name: "Zaimportuj działki", text: "W „Price list” wklej 8 kolumn z Excela, obejrzyj podgląd i zaimportuj." },
      { name: "Narysuj plan", text: "W „Master plan” prześlij obraz planu, narysuj każdy rząd i prześlij okładkę." },
      { name: "Zaproś zespół", text: "W „Team” utwórz linki zapraszające dla „Sales” i „Accountant” i wyślij je przez Zalo." },
      { name: "Wstrzymaj działki", text: "Na stronie projektu wstrzymaj działki zarezerwowane dla kupujących VIP." },
      { name: "Otwórz sprzedaż dla kupujących", text: "Włącz „Show the project to buyers” i udostępnij link do projektu." },
    ],
  },
  faq: [
    { q: "Czy założenie projektu do zarządzania sprzedażą mieszkań coś kosztuje?", a: "Nie. Nowy projekt dostaje 14 dni Pro za darmo. Potem działa w planie Free i zachowuje swoje dane." },
    { q: "Mój cennik ma dodatkowe kolumny. Co teraz?", a: "Przed skopiowaniem zaznacz tylko 8 kolumn w odpowiedniej kolejności albo najpierw przestaw kolumny w pliku CSV." },
    { q: "Jak zmienić cenę kilku działek?", a: "Zmień je w Excelu i wklej te wiersze ponownie. Ten sam kod działki aktualizuje istniejącą działkę." },
    { q: "Nie mam pliku CAD. Czy mimo to narysuję plan?", a: "Tak. Zrób wyraźne zdjęcie papierowego planu albo zrzut ekranu z pliku PDF, prześlij go i przeciągnij przez każdy rząd." },
    { q: "Czy były agent nadal może wejść?", a: "Usuń go w „Team” i utwórz nowy link zapraszający, żeby stary przestał działać." },
    { q: "Czy kupujący widzą wstrzymane działki?", a: "Tak, na szaro jako „Not released”. Nikt nie może ich zarezerwować, dopóki ich nie zwolnisz." },
  ],
  related: ["web-du-an", "web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
