import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "program-dla-dewelopera",
  lesson: "web-du-an",
  category: "website",
  title: "Program dla dewelopera do sprzedaży inwestycji: plan na żywo, rezerwacje działek na czas, zatwierdzanie opłat rezerwacyjnych i ekran LED na dzień startu sprzedaży",
  metaTitle: "Program dla dewelopera: plan inwestycji na żywo i rezerwacje",
  metaDescription:
    "Jak działa portal VaraaAi Estate dla dewelopera: plan inwestycji na żywo, kalkulator ceny, rezerwacje działek na czas, opłaty przez VietQR i ekran LED.",
  keyword: "program dla dewelopera",
  keywords: [
    "interaktywna mapa inwestycji mieszkaniowych",
    "kalkulator ceny mieszkania",
    "rezerwacja mieszkania online",
    "program do sprzedaży mieszkań",
    "ekran LED na starcie sprzedaży inwestycji",
  ],
  excerpt: "Przegląd przykładowej inwestycji Marlowe Riverside: kolory działek według statusu, filtry, kalkulator rabatów i płatności, rezerwacje na czas, opłaty rezerwacyjne przez VietQR, zatwierdzanie przez księgowość, karta rezerwacji i ekran LED.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("gio-hang-du-an-bat-dong-san-truc-tuyen", 1200, 675),
    alt: "Zestawienie działek Marlowe Riverside na komputerze z paskiem ról, filtrami i planem inwestycji z zielonymi, żółtymi, czerwonymi i szarymi działkami",
  },
  takeaways: [
    "Każda działka ma kolor: zielony **„Available”**, żółty **„On hold”**, pomarańczowy **„Deposit pending”**, czerwony **„Sold”**, szary **„Not released”**. Wszyscy widzą te same dane.",
    "Kliknij działkę, żeby zobaczyć jej wielkość, cenę, **„Price calculator”** z rabatami, opłatę rezerwacyjną i **„Payment schedule”**.",
    "Cztery role: **„Buyer”**, **„Sales agent”**, **„Accountant”**, **„Developer”**. Kupujący nigdy nie widzą, kto kupił działkę.",
    "Agenci rezerwują działki z odliczaniem czasu. Jeśli w terminie nie wpłynie potwierdzenie przelewu, działka sama wraca do sprzedaży. Gdy dwóch agentów kliknie jednocześnie, wygrywa tylko jeden.",
    "Księgowość sprawdza potwierdzenie i klika **„Confirm deposit received”**. Działka robi się czerwona na wszystkich ekranach, także na ekranie LED w sali.",
  ],
  intro: [
    "W dniu startu sprzedaży wielu deweloperów nadal prowadzi zestawienie lokali w arkuszu udostępnianym na czatach grupowych. Agenci dzwonią z pytaniem, czy działka jest wolna, księgowość ręcznie sprawdza wyciągi bankowe, a czasem dwóch agentów zamyka tę samą działkę. Program dla dewelopera do sprzedaży inwestycji zbiera to wszystko na jednym planie na żywo: każdy w ciągu kilku sekund widzi, które działki są wolne, zarezerwowane lub sprzedane.",
    "W tym poradniku korzystamy z Marlowe Riverside, przykładowej inwestycji w [VaraaAi Estate](/estate). Jest wymyślona, a jej dane resetują się co 6 godzin, więc wypróbuj każdą rolę. Ceny w przykładzie są w dongach wietnamskich (VND); wpisz własne. Żeby założyć własną inwestycję, przeczytaj poradnik o [konfiguracji projektu, działek i zespołu](lesson:web-du-an-quan-ly). Jeśli jako biuro pośrednictwa sprzedajesz w imieniu wielu właścicieli, zobacz [poradnik o stronie agencji](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "marlowe-riverside-przyklad-jak-dziala-program-dla-dewelopera",
      title: "Marlowe Riverside: przykład, jak działa program dla dewelopera",
      blocks: [
        { p: "Otwórz stronę VaraaAi Estate i kliknij **„See the Marlowe Riverside sample”** albo wejdź na varaaai.com/estate/marlowe-riverside. Strona inwestycji ma wizualizację na okładce, nazwę, hasło, przyciski **„See the inventory”** i **„LED screen”** oraz kluczowe liczby: 86 hektarów, 304 jednostki, 3 strefy, przekazanie w IV kwartale 2027, deweloper Marlowe Land." },
        { img: { ...img("trang-du-an-marlowe-riverside-dien-thoai"), alt: "Strona inwestycji Marlowe Riverside na telefonie, wersja wietnamska, z wizualizacją na okładce, plakietką przykładowej inwestycji i przyciskami zestawienia oraz LED", caption: "Strona przykładowej inwestycji na telefonie." } },
        {
          table: {
            head: ["Strefa", "Typ", "Wielkość", "Opłata rezerwacyjna"],
            rows: [
              ["The Oakwood", "Willa z ogrodem", "240–280 m²", "500 mln VND"],
              ["Willow Park", "Dom szeregowy", "120–160 m²", "200 mln VND"],
              ["Harbor Lane", "Shophouse", "154–198 m²", "300 mln VND"],
            ],
          },
        },
        { p: "Harbor Lane jest **„Not released”**: cała strefa jest szara i kreskowana, a nikt nie może zarezerwować w niej działki, dopóki deweloper jej nie otworzy. Tak działa sprzedaż etapami." },
      ],
    },
    {
      id: "plan-inwestycji-i-piec-statusow-dzialek",
      title: "Plan inwestycji i pięć statusów działek",
      blocks: [
        { p: "Kliknij **„See the inventory”**, żeby przejść do **„Live master plan”**. Nad planem jest legenda z liczbą działek w każdym statusie:" },
        {
          table: {
            head: ["Kolor", "Status", "Znaczenie"],
            rows: [
              ["Zielony", "„Available”", "Można zarezerwować od razu"],
              ["Żółty", "„On hold”", "Agent ją rezerwuje, trwa odliczanie"],
              ["Pomarańczowy", "„Deposit pending”", "Potwierdzenie przelewu przesłane, czeka na księgowość"],
              ["Czerwony", "„Sold”", "Księgowość potwierdziła wpłatę"],
              ["Szary", "„Not released”", "Wstrzymana albo strefa nie jest otwarta"],
            ],
          },
        },
        { img: { ...img("so-do-phan-lo-mau-trang-thai"), alt: "Plan na telefonie, wersja wietnamska, z licznikami w legendzie: 102 dostępne, 8 zarezerwowanych, 2 oczekujące, 68 sprzedanych, 124 niewprowadzone do sprzedaży, oraz z filtrami", caption: "Legenda, filtry i plan." } },
        { p: "Plan działa jak mapa: rozsuń palce, żeby powiększyć, przeciągnij, żeby przesunąć, albo użyj **„Zoom in”**, **„Zoom out”** i **„Fit”**. Po powiększeniu na każdej działce pojawia się jej kod. Strona sama odświeża statusy co kilka sekund." },
        { h3: "Filtry" },
        {
          ul: [
            "**„Available only”** wygasza każdą działkę, której nie możesz sprzedać.",
            "**„All zones”** pozwala wybrać jedną strefę.",
            "**„Price”**: poniżej 5 mld, 5–8 mld, 8–12 mld, powyżej 12 mld VND.",
            "**„Area”**: poniżej 130 m², 130–200 m², powyżej 200 m².",
            "**„Facing”**: „North” lub „South”.",
          ],
        },
        { p: "Podczas filtrowania pasek pokazuje, ile działek pasuje (**„lots match”**). Gdy kupujący mówi: „Mam 5 miliardów i chcę wystawę południową”, odpowiedź widać po dwóch kliknięciach." },
      ],
    },
    {
      id: "szczegoly-dzialki-i-kalkulator-ceny",
      title: "Szczegóły działki i kalkulator ceny",
      blocks: [
        { p: "Kliknij działkę, a na telefonie wysunie się panel. Pokazuje strefę, typ, kod działki, status, plakietkę **„Corner lot”**, jeśli to działka narożna, potem powierzchnię, szerokość frontu i orientację, **„List price”** oraz **„Unit price”** za m²." },
        { p: "**„Price calculator”** ma dwa pola: **„Pay 95% up front”** (w przykładzie 8% zniżki) i **„Buying 2 or more lots”** (2% zniżki). Zaznacz jedno, a **„Price after discount”** i harmonogram zaktualizują się od razu." },
        { img: { ...img("bang-tinh-gia-chiet-khau-lich-thanh-toan"), alt: "Kalkulator ceny dla działki z domem szeregowym za 3,86 mld VND z dwoma polami rabatu, opłatą rezerwacyjną 200 mln i pięcioetapowym harmonogramem płatności", caption: "Kalkulator ceny dla domu szeregowego." } },
        { p: "Przykład: dom szeregowy 120 m² z ceną katalogową 3,86 mld VND, bez rabatu. **„Holding deposit”** wynosi 200 mln. Etap 1 to 30% po piętnastu dniach od podpisania, pomniejszone o opłatę rezerwacyjną (958 mln). Potem 20% po 90 dniach, 20% po 180 dniach, 25% po 360 dniach i ostatnie 5% wraz z dokumentem własności. Przy **„Pay 95% up front”** są tylko dwa etapy: 95% po 15 dniach i 5% z dokumentem własności." },
        { note: "Kupujący widzą ceny katalogowe, kalkulator i statusy. Imiona, nazwiska i numery telefonów osób, które rezerwują lub kupują działki, nigdy się im nie pokazują. Na liście aktywności kupujący widzi tylko „A buyer”.", kind: "info", title: "Co widzą kupujący" },
      ],
    },
    {
      id: "cztery-role",
      title: "Cztery role",
      blocks: [
        { p: "W przykładzie pasek **„You're viewing as”** pozwala przełączać role. W prawdziwej inwestycji rola wynika z konta: odwiedzający są kupującymi, a agenci i księgowość dołączają przez link zapraszający." },
        {
          table: {
            head: ["Rola", "Widzi", "Może"],
            rows: [
              ["„Buyer”", "Ceny katalogowe i statusy", "Filtrować, oglądać działki, używać kalkulatora, dzwonić na infolinię inwestycji lub pisać na Zalo"],
              ["„Sales agent”", "Imiona i nazwiska kupujących we własnych transakcjach", "Rezerwować, przesyłać potwierdzenia przelewów, anulować rezerwacje, drukować kartę rezerwacji"],
              ["„Accountant”", "Każdą transakcję i każde potwierdzenie", "Potwierdzać lub zwracać wpłaty, anulować rezerwacje, drukować karty"],
              ["„Developer”", "Wszystko", "Otwierać lub zamykać strefy, wstrzymywać działki, zmieniać ceny, a do tego wszystkie zadania księgowości"],
            ],
          },
        },
        { p: "Agenci dostają listę **„My deals”** ze swoimi rezerwacjami i licznikami. Księgowość i deweloper dostają **„Deposits to check”**. Wszyscy widzą **„Latest activity”** z godzinami." },
      ],
    },
    {
      id: "rezerwacja-dzialki-odliczanie-i-automatyczne-zwolnienie",
      title: "Rezerwacja działki: odliczanie i automatyczne zwolnienie",
      blocks: [
        { p: "Agent klika zieloną działkę i wpisuje dane kupującego: **„Buyer's full name”**, **„Phone number”**, **„ID card number (optional)”**, **„Address (optional)”**. Potem zaznacza pole zgody na przetwarzanie danych osobowych, po uprzednim zapytaniu kupującego. Dopóki pole nie jest zaznaczone, przycisk **„Hold this lot”** pozostaje szary." },
        { img: { ...img("sales-giu-cho-lo-nhap-thong-tin-khach"), alt: "Formularz rezerwacji dla agenta sprzedaży, wersja wietnamska, z polami na imię i nazwisko, telefon, numer dokumentu i adres, polem zgody i przyciskiem rezerwacji", caption: "Dane kupującego i zgoda przed rezerwacją." } },
        { p: "Po rezerwacji działka robi się żółta i rusza odliczanie: w przykładzie 15 minut, w twojej inwestycji tyle, ile ustawisz. Jeśli do tego czasu nie będzie potwierdzenia przelewu, działka wraca do sprzedaży. Gdy zostaje mniej niż 2 minuty, licznik robi się czerwony." },
        {
          ul: [
            "**Dwa kliknięcia w tej samej sekundzie**: wygrywa tylko jedno. Drugi agent widzi komunikat „Sorry, someone held this lot just before you.”",
            "**Ten sam kupujący dwa razy**: jeśli inny agent zarejestrował już ten telefon lub numer dokumentu, rezerwacja jest zablokowana i wskazany jest tamten agent. Żadnych późniejszych sporów o prowizję.",
            "**Limit**: agent może mieć jednocześnie najwyżej 3 zarezerwowane działki.",
            "**Zamknięta strefa**: żadnych rezerwacji.",
          ],
        },
        { note: "Przykład wyraźnie mówi, że to dane testowe. Wypróbowując go, nie wpisuj prawdziwych imion i nazwisk ani numerów kupujących.", kind: "warn", title: "Wypróbowanie wersji demo" },
      ],
    },
    {
      id: "oplata-rezerwacyjna-przez-vietqr",
      title: "Opłata rezerwacyjna przez VietQR",
      blocks: [
        { p: "Na zarezerwowanej działce agent widzi **„Transfer the deposit”**. Kod VietQR ma już kwotę opłaty rezerwacyjnej oraz opis z kodem działki i telefonem kupującego. Zeskanuje go każda wietnamska aplikacja bankowa." },
        { img: { ...img("ma-vietqr-chuyen-khoan-tien-coc"), alt: "Okno przelewu opłaty rezerwacyjnej, wersja wietnamska, z kodem VietQR oznaczonym DEMO, kwotą 500 000 000 VND, Vietcombank i przyciskiem przesłania potwierdzenia", caption: "Kod VietQR zawiera kwotę i opis." } },
        { p: "Gdy kupujący zapłaci, agent klika **„Upload the transfer receipt”** i wybiera zdjęcie. Działka robi się pomarańczowa, **„Deposit pending”**, a licznik się zatrzymuje. Nie zwolni się już sama." },
        { note: "Kod QR w przykładzie to konto DEMO. Nie wysyłaj prawdziwych pieniędzy. W prawdziwej inwestycji pieniądze trafiają prosto na konto bankowe dewelopera; VaraaAi nigdy ich nie przechowuje.", kind: "warn" },
      ],
    },
    {
      id: "zatwierdzenie-przez-ksiegowosc-i-karta-rezerwacji",
      title: "Zatwierdzenie przez księgowość i karta rezerwacji",
      blocks: [
        { p: "Księgowość otwiera **„Deposits to check”**, klika działkę i widzi potwierdzenie wraz z agentem, kupującym i telefonem. Po sprawdzeniu wyciągu bankowego:" },
        {
          ul: [
            "**„Confirm deposit received”**: działka robi się czerwona, **„Sold”**, na wszystkich ekranach.",
            "**„Money not in yet, return”**: działka znów jest żółta, z nową rezerwacją, więc kupujący może zapłacić jeszcze raz.",
            "**„Cancel hold”**: działka znów jest dostępna, a dane kupującego są z niej usunięte.",
          ],
        },
        { img: { ...img("ke-toan-duyet-bien-lai-coc"), alt: "Widok księgowości, wersja wietnamska, z przykładowym potwierdzeniem na 200 000 000 VND, przyciskami potwierdzenia i zwrotu oraz przyciskiem karty rezerwacji", caption: "Księgowość sprawdza potwierdzenie i zatwierdza." } },
        { p: "Dla działek zarezerwowanych, oczekujących lub sprzedanych agent tej transakcji, księgowość i deweloper mogą otworzyć **„Reservation slip (PDF)”**. Zawiera kupującego, działkę, powierzchnię, orientację, cenę katalogową, opłatę rezerwacyjną, agenta, harmonogram płatności według ceny katalogowej, trzy warunki i trzy linie na podpisy. **„Print / Save PDF”** drukuje kartę albo zapisuje plik." },
        { img: { ...img("phieu-dat-cho-pdf"), alt: "Karta rezerwacji działki WP-C27 Willow Park, wersja wietnamska, z danymi kupującego, powierzchnią 120 m², ceną katalogową i przyciskiem drukowania", caption: "Karta gotowa do podpisania przy biurku." } },
      ],
    },
    {
      id: "ekran-led-na-wydarzenia-z-okazji-startu-sprzedazy",
      title: "Ekran LED na wydarzenia z okazji startu sprzedaży",
      blocks: [
        { p: "Przycisk **„LED screen”** otwiera stronę na duży ekran w sali: plan inwestycji, liczniki **„Sold”**, **„Available”** i **„On hold”**, pasek z udziałem sprzedanych działek i najnowsze sprzedaże. **„Full screen”** ukrywa paski przeglądarki." },
        { img: { ...img("man-hinh-led-le-mo-ban", 1200, 675), alt: "Ekran LED na start sprzedaży Marlowe Riverside z planem inwestycji, 68 sprzedanych, 102 dostępnymi, 10 zarezerwowanymi i 22 procentami sprzedanych", caption: "Ekran LED aktualizuje się w miarę sprzedaży działek." } },
        { p: "Za każdym razem, gdy księgowość potwierdzi działkę, ekran odtwarza krótką animację świętowania z napisem **„Congratulations”** i kodem działki. Imiona kupujących są skracane, na przykład „Anh N.”, więc żadne pełne imię i nazwisko nie pokazuje się tłumowi." },
      ],
    },
    {
      id: "dane-osobowe-kupujacych",
      title: "Dane osobowe kupujących",
      blocks: [
        { p: "Dane kupującego są zapisywane dopiero po zaznaczeniu przez agenta pola zgody, więc najpierw przeczytaj ją kupującemu. Każdy agent widzi tylko swoich kupujących; księgowość i deweloper widzą wszystkich. Gdy rezerwacja się kończy lub zostaje anulowana, imię i nazwisko, telefon, numer dokumentu i adres kupującego są z działki usuwane." },
      ],
    },
  ],
  howTo: {
    title: "Przećwicz całą transakcję w przykładowej inwestycji",
    lead: "Około 10 minut, bez logowania.",
    supplies: ["Telefon lub komputer", "Wymyślone imię i nazwisko oraz numer telefonu"],
    steps: [
      { name: "Otwórz przykład", text: "Otwórz VaraaAi Estate, kliknij „See the Marlowe Riverside sample”, potem „See the inventory”." },
      { name: "Filtruj", text: "Kliknij „Available only”, wybierz Willow Park i przedział cenowy." },
      { name: "Policz cenę", text: "Kliknij zieloną działkę i zaznacz „Pay 95% up front”, żeby zobaczyć zmianę harmonogramu." },
      { name: "Zarezerwuj", text: "Przełącz na „Sales agent”, wpisz wymyślone imię i nazwisko oraz telefon, zaznacz zgodę, kliknij „Hold this lot”." },
      { name: "Prześlij potwierdzenie", text: "W „Transfer the deposit” prześlij dowolne zdjęcie jako testowe potwierdzenie." },
      { name: "Zatwierdź", text: "Przełącz na „Accountant”, otwórz „Deposits to check” i kliknij „Confirm deposit received”." },
      { name: "Obejrzyj ekran LED", text: "Otwórz „LED screen” w drugiej karcie, żeby zobaczyć sprzedaną działkę." },
    ],
  },
  faq: [
    { q: "Co, jeśli dwóch agentów zarezerwuje tę samą działkę jednocześnie?", a: "Wygrywa tylko jeden. Drugi dostaje komunikat, że ktoś zarezerwował ją pierwszy, a jego plan się aktualizuje." },
    { q: "Co, jeśli rezerwacja wygaśnie, zanim kupujący zapłaci?", a: "Działka wraca do „Available”, a dane kupującego są usuwane. Agent musi zarezerwować ją ponownie, jeśli nadal jest wolna." },
    { q: "Czy kupujący widzą, kto kupił działkę obok?", a: "Nie. Kupujący widzą tylko statusy i ceny. Ekran LED pokazuje wyłącznie skrócone imiona." },
    { q: "Dokąd trafia opłata rezerwacyjna?", a: "Na konto bankowe, które deweloper wpisze w ustawieniach inwestycji. Kod VietQR zawiera kwotę oraz kod działki z telefonem kupującego." },
    { q: "Co, jeśli księgowość przez pomyłkę zwróci transakcję?", a: "Działka wraca do „On hold” z nowym licznikiem. Agent ponownie przesyła potwierdzenie, a księgowość je zatwierdza." },
    { q: "Czy ekran LED i karta rezerwacji w programie dla dewelopera są darmowe?", a: "Nie. Ekran LED, VietQR i karta rezerwacji to funkcje Pro. Każda nowa inwestycja dostaje 14-dniowy okres próbny Pro." },
  ],
  related: ["web-du-an-quan-ly", "web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;
