import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tri-lieu/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-dla-dietetyka-psychologa-akupunktury",
  lesson: "web-tri-lieu",
  category: "website",
  title: "Strona internetowa dla dietetyka, psychologa, gabinetu akupunktury, badań w domu lub opieki nad mamą i dzieckiem: rezerwacja online z poszanowaniem prywatności",
  metaTitle: "Strona internetowa dla dietetyka i gabinetu akupunktury",
  metaDescription:
    "Jak zbudować stronę dla dietetyka, psychologa lub gabinetu akupunktury z szablonu: jasne ceny, rezerwacja online, wizyty domowe i ochrona danych o zdrowiu.",
  keyword: "strona internetowa dla dietetyka",
  keywords: [
    "strona internetowa psychologa",
    "strona internetowa gabinetu akupunktury",
    "rezerwacja wizyty u terapeuty online",
    "pobranie krwi w domu rezerwacja",
    "strona internetowa opieki nad mamą i dzieckiem",
    "strona internetowa gabinetu poradnictwa psychologicznego",
  ],
  excerpt: "Pięć szablonów dla gabinetów zdrowia i dobrego samopoczucia: Harmony Acupuncture & Chiropractic, Calm Mind Counselling, Green Plate Nutrition, VitaCheck Home Lab i Little Bloom Mom & Baby. Jak wycenić pierwsze wizyty, przyjmować wizyty domowe i dlaczego pytania o zdrowie nigdy nie trafiają do notatki przy rezerwacji.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-cham-cuu-harmony", 1200, 675),
    alt: "Strona główna Harmony Acupuncture & Chiropractic na laptopie w kolorze mchu, z drewnianą szafką na zioła i przyciskiem rezerwacji",
  },
  takeaways: [
    "Są szablony dla **akupunktury i medycyny tradycyjnej**, **poradnictwa psychologicznego**, **coachingu żywieniowego**, **badań laboratoryjnych w domu** i **opieki nad mamą i dzieckiem**.",
    "Zrób z pierwszej wizyty osobną usługę z własną ceną i dłuższym czasem, na przykład 60-minutową pierwszą konsultację.",
    "Przy pracy w domu klienta włącz **„At home”** przy usłudze. Klienci wpisują wtedy **„Your address”**, datę i **„Arrival time”**.",
    "Strona służy tylko do przyjmowania rezerwacji. Nigdy nie pytaj w notatce przy rezerwacji o objawy, historię choroby ani wyniki badań.",
    "Dokumentacja pacjentów, notatki z sesji i wyniki badań należą do własnego systemu twojego gabinetu, a nie do strony.",
  ],
  intro: [
    "Strona internetowa dla dietetyka, psychologa albo gabinetu akupunktury z jasnymi cenami, prawdziwymi zdjęciami specjalistów i rezerwacją online bardzo ułatwia pierwszy krok. Osoby szukające akupunkturzysty, psychologa lub dietetyka często myślą o tym od dawna. Chcą najpierw zobaczyć cenę, wiedzieć, kogo spotkają, i zarezerwować termin bez dzwonienia do obcej osoby, żeby opowiadać o czymś osobistym.",
    "W tym poradniku korzystamy z szablonów z biblioteki [szablonów stron](/website) VaraaAi: Harmony Acupuncture & Chiropractic i Calm Mind Counselling w Hanoi, Green Plate Nutrition i VitaCheck Home Lab w Ho Chi Minh oraz Little Bloom Mom & Baby w Hai Phong. Ceny w szablonach to przykłady demonstracyjne w VND, więc zastąp je własnymi. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-dla-swojego-sposobu-pracy",
      title: "Wybierz szablon dla swojego sposobu pracy",
      blocks: [
        { p: "Wszystkie pięć szablonów ma stronę główną, stronę usług, sekcję zespołu i przycisk rezerwacji przypięty do dołu ekranu telefonu. Różnią się wbudowanymi grupami usług i miejscem spotkania z klientami:" },
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Wbudowane grupy usług", "Miejsce spotkania"],
            rows: [
              ["Harmony Acupuncture & Chiropractic", "Akupunktury, medycyny tradycyjnej, chiropraktyki", "Acupuncture & traditional medicine, Chiropractic", "W Twoim gabinecie"],
              ["Calm Mind Counselling", "Doradców psychologicznych, psychologów, coachów", "Individual sessions, Couples & online", "W Twoim gabinecie lub przez wideo"],
              ["Green Plate Nutrition", "Dietetyków i żywieniowców", "Consultations, Meal plans & follow-up", "W Twoim gabinecie lub online"],
              ["VitaCheck Home Lab", "Pobierania próbek, pielęgniarskiej opieki domowej", "Lab tests at home, Health checks at home", "W domu klienta"],
              ["Little Bloom Mom & Baby", "Opieki w ciąży, po porodzie i nad niemowlętami", "For mums, For babies, plus a shop", "W Twoim salonie"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-cham-cuu"), alt: "Strona główna Harmony Acupuncture & Chiropractic na telefonie ze zdjęciem szafki na zioła i nagłówkiem o łagodnym powrocie do ruchu", caption: "Szablon Harmony dla akupunktury i medycyny tradycyjnej." } },
        { p: "Tekst, kolory, zdjęcia i usługi każdego szablonu możesz zmienić, więc Harmony pasuje także dla fizjoterapeuty, a Calm Mind dla life coacha. Wybierz nastrój, który chcesz uzyskać: Harmony jest ciepły i naturalny, Calm Mind łagodny i liliowy, Green Plate świeży i jasny, a VitaCheck czysty jak laboratorium." },
      ],
    },
    {
      id: "ceny-akupunktury-i-poradnictwa-oddziel-pierwsza-wizyte",
      title: "Ceny akupunktury i poradnictwa: oddziel pierwszą wizytę",
      blocks: [
        { p: "Pierwsza wizyta zawsze trwa dłużej: zadajesz pytania, sprawdzasz tętno i postawę oraz wyjaśniasz plan leczenia. Jeśli ma tę samą cenę i czas co zwykła sesja, cały twój dzień się opóźnia. Harmony dzieli to tak:" },
        {
          table: {
            head: ["Usługa", "Cena", "Czas"],
            rows: [
              ["First consultation and pulse reading", "400 000 VND", "60 min"],
              ["Acupuncture", "300 000 VND", "45 min"],
              ["Cupping", "200 000 VND", "30 min"],
              ["Acupressure and massage", "350 000 VND", "60 min"],
              ["First chiropractic consultation", "700 000 VND", "60 min"],
              ["Spinal adjustment", "500 000 VND", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-cham-cuu-nan-chinh-xuong-khop"), alt: "Cennik akupunktury na telefonie z pierwszą konsultacją za 400 000 dongów, akupunkturą za 300 000 dongów i bańkami za 200 000 dongów", caption: "Każda usługa ma własną cenę, czas i przycisk rezerwacji." } },
        { img: { ...img("trang-chu-website-tham-van-tam-ly"), alt: "Strona główna Calm Mind Counselling w łagodnym liliowym kolorze z nagłówkiem o spokojnym miejscu do rozmowy i przyciskiem rezerwacji bezpłatnej sesji", caption: "Szablon Calm Mind dla doradców psychologicznych." } },
        { p: "Calm Mind zaczyna od bezpłatnej 30-minutowej pierwszej rozmowy, żeby klienci mogli cię poznać, zanim zapłacą. Potem jest poradnictwo stacjonarne za 700 000 VND, coaching w stresie i wypaleniu oraz poradnictwo online przez wideo po 600 000 VND każde (wszystkie po 45 minut) i terapia dla par za 1 000 000 VND na 60 minut." },
        { img: { ...img("bang-gia-tham-van-tam-ly-online"), alt: "Cennik poradnictwa z bezpłatną pierwszą rozmową, poradnictwem stacjonarnym za 700 000 dongów i coachingiem w stresie za 600 000 dongów", caption: "Bezpłatne pierwsze spotkanie obniża barierę dla nowych klientów." } },
        {
          ul: [
            "Ustaw czas każdej usługi tak, żeby obejmował porządkowanie i krótką przerwę między klientami.",
            "Każdy specjalista ma zdjęcie i własne zmiany. Klienci wybierają znaną sobie osobę albo **„Dowolny dostępny pracownik”**.",
            "Sesje online rezerwuje się tak samo jak stacjonarne. Link do rozmowy wideo wyślij z własnej poczty lub komunikatora przed sesją.",
            "Opisy usług niech będą krótkie: co się dzieje, ile to trwa, w co się ubrać lub co zabrać.",
          ],
        },
        { p: "Dla lekarzy, dentystów i przychodni z kilkoma specjalnościami zobacz poradnik o [stronie przychodni](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "coaching-zywieniowy-konsultacje-jadlospisy-i-wizyty-kontroln",
      title: "Coaching żywieniowy: konsultacje, jadłospisy i wizyty kontrolne",
      blocks: [
        { p: "Dietetycy zwykle pracują etapami: pierwsze spotkanie, jadłospis, a potem wizyta kontrolna co kilka tygodni. Green Plate ma konsultację za 600 000 VND (60 min), konsultację online za 450 000 VND (45 min), żywienie sportowe za 650 000 VND (60 min), 4-tygodniowy indywidualny jadłospis za 1 200 000 VND i wizytę kontrolną za 300 000 VND (oba po 30 min)." },
        { img: { ...img("trang-chu-website-tu-van-dinh-duong"), alt: "Strona główna Green Plate Nutrition z nagłówkiem o dobrym jedzeniu i dobrym życiu i zielonym przyciskiem rezerwacji konsultacji", caption: "Szablon Green Plate dla dietetyków." } },
        { p: "Jadłospis ma ustawione 30 minut, bo to spotkanie, na którym go przekazujesz i omawiasz. Samo pisanie odbywa się poza wizytą. Żeby klienci wracali:" },
        {
          ul: [
            "**Karta lojalnościowa**: po określonej liczbie wizyt kontrolnych następna jest gratis.",
            "**Karty podarunkowe** na jedną usługę, z rabatem w %, ważnością w dniach i liczbą użyć. Każda karta ma kod QR, który sprawdzasz w gabinecie.",
            "E-maile z przypomnieniem wychodzą 24 godziny i 2 godziny przed wizytą.",
          ],
        },
        { p: "Karty lojalnościowe, karty podarunkowe, oferty z odliczaniem i kody rabatowe wyjaśniają [funkcje szablonu strony](lesson:web-tinh-nang)." },
      ],
    },
    {
      id: "badania-laboratoryjne-i-opieka-pielegniarska-w-domu-klienci",
      title: "Badania laboratoryjne i opieka pielęgniarska w domu: klienci wpisują adres",
      blocks: [
        { p: "VitaCheck różni się od pozostałych: każda usługa odbywa się w domu klienta. Ma podstawowe badanie krwi (450 000 VND), panel witamin i żelaza (650 000 VND), badanie tarczycy (350 000 VND), pełne badanie kontrolne zdrowia (1 890 000 VND), pomiar ciśnienia i EKG w domu (400 000 VND) oraz opiekę pielęgniarską w domu (300 000 VND)." },
        { img: { ...img("trang-chu-website-xet-nghiem-tai-nha"), alt: "Strona główna VitaCheck Home Lab z nagłówkiem o badaniach laboratoryjnych bez kolejek i przyciskiem rezerwacji pobrania próbek", caption: "VitaCheck: pielęgniarka przyjeżdża do klienta, żeby pobrać próbki." } },
        { p: "Gdy klient otwiera usługę domową, krok rezerwacji prosi o **„Your address”**, potem o **„Date”** i **„Arrival time”**. Nie ma wyboru pracownika, a wolne godziny jak zwykle wynikają z grafiku zespołu. Na końcu jest pole **„Note (optional)”**, a kwota łączna ma napis **„Total · pay when the job is done”**. Klient dotyka **„Book a home visit”**." },
        { img: { ...img("nhap-dia-chi-xet-nghiem-tai-nha"), alt: "Rezerwacja podstawowego badania krwi w domu za 450 000 dongów z polem adresu, wyborem daty i godzinami przyjazdu", caption: "Klient wpisuje adres, datę i godzinę przyjazdu." } },
        {
          ol: [
            "Przejdź do **Ustawień**, otwórz **„Booking & policies”**, znajdź **„Extra features”** i włącz **„At-home services”**.",
            "Otwórz **„At-home services”** w menu panelu i włącz **„At home”** przy każdej usłudze wykonywanej u klienta.",
            "**„Home visits (next 14 days)”** pokazuje nadchodzące wizyty z adresem i przyciskiem **„Directions”**.",
          ],
        },
        { note: "Czas usługi obejmuje wizytę, a nie dojazd. Jeśli twój zespół dojeżdża daleko między domami, wydłuż czas o trochę albo wpisz w opisie obszary, które obsługujesz.", kind: "tip", title: "Czas dojazdu" },
        { p: "Sprzątanie, naprawy i usługi kosmetyczne w domu korzystają z tej samej funkcji, zobacz poradnik o [stronie usług domowych](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "mama-i-dziecko-uslugi-w-salonie-i-sklep",
      title: "Mama i dziecko: usługi w salonie i sklep",
      blocks: [
        { p: "Little Bloom Mom & Baby w Hai Phong pracuje we własnym lokalu, nie w domu klienta. Dla mam ma masaż w ciąży (450 000 VND, 60 min) i opiekę po porodzie (650 000 VND, 90 min). Dla niemowląt ma kąpiel noworodka (200 000 VND, 45 min), zajęcia z masażu niemowląt (250 000 VND, 60 min) i poradę w wyborze wyprawki dla dziecka (100 000 VND, 30 min)." },
        { img: { ...img("trang-chu-website-me-va-be"), alt: "Strona główna Little Bloom Mom & Baby z mamą trzymającą dziecko, przyciskiem sklepu i przyciskiem rezerwacji opieki dla mamy i dziecka", caption: "Little Bloom przyjmuje rezerwacje i sprzedaje produkty dla dzieci." } },
        {
          ul: [
            "Szablon ma 12 produktów, więc strona główna pokazuje przycisk sklepu i sekcję sklepu. Sklep pojawia się tylko wtedy, gdy masz produkty.",
            "Jeśli odwiedzasz rodziny w domu, żeby wykąpać noworodka albo zapewnić opiekę po porodzie, włącz **„At home”** tylko przy tych usługach.",
            "Napisz w opisie, od którego miesiąca ciąży oferujesz masaż w ciąży i co zabrać dla dziecka.",
          ],
        },
      ],
    },
    {
      id: "prywatnosc-strona-przyjmuje-rezerwacje-nie-prowadzi-dokument",
      title: "Prywatność: strona przyjmuje rezerwacje, nie prowadzi dokumentacji zdrowia",
      blocks: [
        { p: "To najważniejsza część. Strona VaraaAi to miejsce, w którym klienci wybierają usługę i godzinę oraz zostawiają imię i nazwisko, e-mail i numer telefonu. Nie jest dokumentacją pacjenta, kartoteką sesji ani miejscem przekazywania wyników badań." },
        { note: "Nie pisz w opisie usługi takich rzeczy jak „opisz objawy w notatce” i nigdy nie pytaj o historię choroby, leki, rozpoznania ani wyniki badań w notatce przy rezerwacji. Zadawaj te pytania podczas sesji, a odpowiedzi przechowuj we własnym systemie gabinetu, gdzie widzą je tylko właściwe osoby.", kind: "warn", title: "Żadnych pytań o zdrowie w notatce przy rezerwacji" },
        {
          ul: [
            "W notatce pisz tylko o sprawach praktycznych: piętro, kod do drzwi, język, parking.",
            "Jeśli klient mimo to wpisze w notatce dane o zdrowiu, nie kopiuj ich nigdzie. Zapytaj jeszcze raz podczas sesji i zapisz to we własnych dokumentach.",
            "Wyniki badań przekazuj tak, jak robi to już twoje laboratorium, a nie przez stronę rezerwacji.",
            "W poradnictwie psychologicznym nadawaj usługom neutralne nazwy, takie jak Individual session, bo nazwa usługi pojawia się w e-mailach z potwierdzeniem i przypomnieniem.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Uruchom rezerwację online dla swojego gabinetu",
    lead: "Zajmie to około 30 minut.",
    supplies: ["Ceny i czas trwania sesji", "Prawdziwe zdjęcia twoich specjalistów", "Lista usług wykonywanych w domach klientów, jeśli takie są"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz najbliższy szablon: akupunktura, poradnictwo, dietetyka, badania w domu lub mama i dziecko, i dotknij „Use this template”." },
      { name: "Zmień cennik", text: "Zrób z pierwszej wizyty osobną usługę z właściwą ceną i czasem." },
      { name: "Dodaj zespół", text: "Dodaj specjalistów lub pielęgniarki ze zdjęciami i zmianami." },
      { name: "W razie potrzeby włącz wizyty domowe", text: "Ustawienia, „Booking & policies”, „Extra features”, „At-home services”. Potem włącz „At home” przy każdej usłudze." },
      { name: "Sprawdź opisy", text: "Usuń każdą linijkę, która prosi klientów o wpisanie objawów lub historii choroby przy rezerwacji." },
      { name: "Przetestuj", text: "Z innego telefonu zarezerwuj jedną sesję w gabinecie i jedną wizytę domową." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa dla dietetyka lub gabinetu akupunktury jest darmowa?", a: "Tak. Strona i rezerwacja online są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Czy klienci mogą rezerwować sesje wideo online?", a: "Tak. Utwórz osobną usługę, na przykład Online counselling (video). Klienci rezerwują ją jak każdą inną, a ty wysyłasz link do rozmowy wideo przed sesją." },
    { q: "Czy mogę zaproponować bezpłatne pierwsze spotkanie?", a: "Tak. Calm Mind ma 30-minutową pierwszą rozmowę z ceną 0." },
    { q: "Skąd pielęgniarka wie, dokąd jechać na badanie laboratoryjne w domu?", a: "Klient wpisuje adres podczas rezerwacji. Wizyty z adresem i przyciskiem „Directions” widzisz w „At-home services”." },
    { q: "Czy klienci powinni wpisywać historię choroby przy rezerwacji?", a: "Nie. Strona służy tylko do przyjmowania rezerwacji. O zdrowie pytaj podczas sesji i zapisuj to we własnym systemie gabinetu." },
    { q: "Czy Little Bloom robi wizyty domowe?", a: "Szablon Little Bloom działa w lokalu. Jeśli odwiedzasz rodziny w domu, włącz „At home” tylko przy tych usługach." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham", "web-tai-nha"],
};

export default article;
