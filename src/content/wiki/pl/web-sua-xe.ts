import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-sua-xe/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-warsztatu-samochodowego",
  lesson: "web-sua-xe",
  category: "website",
  title: "Strona internetowa warsztatu samochodowego, myjni, studia detailingu lub serwisu telefonów: jasne ceny i rezerwacja online",
  metaTitle: "Strona internetowa warsztatu samochodowego z rezerwacją",
  metaDescription:
    "Jak zbudować stronę warsztatu, myjni, detailingu lub serwisu telefonów z szablonu: ceny za usługę, oględziny przed wyceną i sprzedaż części.",
  keyword: "strona internetowa warsztatu samochodowego",
  keywords: [
    "strona internetowa myjni samochodowej",
    "rezerwacja myjni samochodowej online",
    "strona internetowa studia detailingu",
    "rezerwacja serwisu samochodowego online",
    "strona internetowa serwisu telefonów",
    "program do zarządzania warsztatem",
  ],
  excerpt: "Trzy szablony dla pielęgnacji i napraw: Gloss Garage Auto Detailing i Torque Auto Service w Da Nang oraz FixPoint Phone & Laptop w Ho Chi Minh. Jak ustalić cenę za usługę i za wielkość auta, zaproponować oględziny przed wyceną, planować rezerwacje według mechaników i sprzedawać części na stronie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-rua-xe-gloss-garage", 1200, 675),
    alt: "Strona główna Gloss Garage Auto Detailing na laptopie, na ciemnym tle, ze zdjęciem sportowego auta i pomarańczowym przyciskiem rezerwacji",
  },
  takeaways: [
    "Są szablony dla **myjni i detailingu** (Gloss Garage), **warsztatów samochodowych** (Torque Auto Service) oraz **serwisu telefonów i laptopów** (FixPoint).",
    "Wypisz każdą usługę z prawdziwą ceną i czasem. Jeśli duże auta wymagają więcej czasu, zrób osobną usługę dla każdej wielkości auta przyciskiem **„Duplicate”**.",
    "Gdy cena zależy od tego, co znajdziesz, zaproponuj tanie lub bezpłatne **oględziny**. Klient rezerwuje termin, ty oglądasz, a potem wyceniasz.",
    "Jeden mechanik przyjmuje jedną rezerwację naraz. Dodaj zespół w zakładce **Personel**, przypisz mu usługi, a opcja **„Dowolny dostępny pracownik”** pilnuje, żeby w warsztacie nie było podwójnych rezerwacji.",
    "Dodaj produkty, a pojawi się menu **Sklep**: olej silnikowy, wycieraczki, szkła ochronne na ekran, ładowarki, zestawy do pielęgnacji auta.",
  ],
  intro: [
    "Osoby, które oddają auto lub telefon do naprawy, martwią się o dwie rzeczy: ile to kosztuje i jak długo potrwa. Strona internetowa warsztatu samochodowego, myjni albo serwisu telefonów z jasnymi cenami, czasem usług i przyciskiem rezerwacji odpowiada na oba pytania. Klienci przychodzą punktualnie, wiesz z góry, ilu podnośników i mechaników potrzebujesz danego dnia, i dostajesz mniej telefonów z pytaniem o ceny.",
    "W tym poradniku korzystamy z trzech szablonów z biblioteki [szablonów stron](/website) VaraaAi: Gloss Garage Auto Detailing i Torque Auto Service w Da Nang oraz FixPoint Phone & Laptop w Ho Chi Minh. Ceny w szablonach to przykłady demonstracyjne w VND, więc zastąp je własnymi. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-dla-swojego-warsztatu",
      title: "Wybierz szablon dla swojego warsztatu",
      blocks: [
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Wbudowane grupy usług"],
            rows: [
              ["Gloss Garage Auto Detailing", "Myjni, detailingu, wyklejania szyb folią", "Wash & interior, Paint & protection, Glass & lights"],
              ["Torque Auto Service", "Warsztatu serwisowego, opon, hamulców", "Service & oil change, Tyres & wheels"],
              ["FixPoint Phone & Laptop", "Naprawy telefonów, tabletów i laptopów", "Phones & tablets, Laptops"],
            ],
          },
        },
        { p: "Każdy szablon ma trzy przykładowe osoby z zespołu, sześć produktów w sklepie i zwykły przebieg rezerwacji: klient wybiera usługę, osobę i godzinę. Zmieniasz tylko nazwę, zdjęcia, ceny i godziny otwarcia." },
        { img: { ...img("trang-chu-website-rua-xe-detailing"), alt: "Strona główna Gloss Garage na telefonie z dużym nagłówkiem o blasku jak w nowym aucie i pomarańczowym przyciskiem rezerwacji pielęgnacji auta", caption: "Szablon Gloss Garage dla myjni i detailingu." } },
        { img: { ...img("trang-chu-website-garage-sua-xe"), alt: "Strona główna Torque Auto Service z nagłówkiem o uczciwych naprawach i jasnych cenach oraz złotym przyciskiem rezerwacji", caption: "Szablon Torque Auto Service dla warsztatów samochodowych." } },
        { img: { ...img("trang-chu-website-sua-dien-thoai"), alt: "Strona główna FixPoint Phone & Laptop z nagłówkiem o wymianie ekranu w jeden dzień i zdjęciem serwisanta", caption: "Szablon FixPoint dla serwisu telefonów i laptopów." } },
      ],
    },
    {
      id: "ceny-w-myjni-i-detailingu-za-usluge-i-za-wielkosc-auta",
      title: "Ceny w myjni i detailingu: za usługę i za wielkość auta",
      blocks: [
        { p: "Gloss Garage dzieli menu na trzy grupy. Kilka przykładów:" },
        {
          table: {
            head: ["Usługa", "Cena", "Czas"],
            rows: [
              ["Premium hand wash", "250 000 VND", "60 min"],
              ["Engine bay cleaning", "400 000 VND", "45 min"],
              ["Deep interior cleaning", "1 200 000 VND", "150 min"],
              ["One-step polish", "2 500 000 VND", "240 min"],
              ["Ceramic coating", "8 000 000 VND", "480 min"],
              ["Front-end PPF", "12 000 000 VND", "480 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-rua-xe-phu-ceramic"), alt: "Cennik Gloss Garage na telefonie z ręcznym myciem premium, gruntownym czyszczeniem wnętrza i czyszczeniem komory silnika", caption: "Każda usługa ma zdjęcie, krótki opis, cenę i czas." } },
        {
          ul: [
            "Szablon ma jedną cenę na usługę. Jeśli SUV-a myje się dłużej niż małe auto, naciśnij **„Duplicate”** i zmień kopię, na przykład „Hand wash, small car” i „Hand wash, SUV”.",
            "Ustaw czas na tyle, ile naprawdę trwa praca. Powłoka ceramiczna na 480 minut zajmuje tę osobę na cały dzień.",
            "Możesz dodać czas na sprzątanie po każdej rezerwacji, żeby stanowisko było gotowe na następne auto.",
            "Drobne dodatki, jak nabłyszczanie opon, wpisz w **Dodatki**, żeby klienci dodawali je do mycia.",
            "Przy dużych pracach, takich jak powłoka ceramiczna czy PPF, możesz prosić o zadatek.",
          ],
        },
      ],
    },
    {
      id: "warsztaty-samochodowe-planuj-wedlug-mechanikow-i-podnosnikow",
      title: "Warsztaty samochodowe: planuj według mechaników i podnośników",
      blocks: [
        { p: "Torque Auto Service ma wymianę oleju i filtra za 650 000 VND (45 min), przegląd okresowy za 1 800 000 VND (120 min), diagnostykę komputerową za 300 000 VND (30 min) i klocki hamulcowe za 900 000 VND. Grupa opon obejmuje wymianę lub rotację opon, ustawienie geometrii kół i kontrolę akumulatora." },
        { img: { ...img("bang-gia-bao-duong-thay-dau"), alt: "Cennik Torque Auto Service z wymianą oleju i filtra, przeglądem okresowym i diagnostyką komputerową", caption: "Ceny usług w szablonie Torque." } },
        { p: "Warsztat nie wynajmuje podnośników na godziny, więc wszystkie trzy szablony używają zwykłej rezerwacji według osoby, a nie kortów i sal. Prosty sposób ustawienia:" },
        {
          ol: [
            "Policz każdego mechanika lub podnośnik jako jedną osobę w zakładce **Personel**. Trzy podnośniki to trzy osoby, które przyjmują rezerwacje jednocześnie.",
            "Przypisz każdej osobie tylko te usługi, które wykonuje. Specjalista od opon dostaje opony i geometrię, doradca serwisowy nie przyjmuje rezerwacji napraw.",
            "Wpisz godziny pracy każdej osoby. Gdy terminy są zajęte, klienci nie zarezerwują więcej aut, niż jesteś w stanie obsłużyć.",
          ],
        },
        { p: "Klienci mogą wybrać kilka usług naraz, na przykład wymianę oleju i rotację opon, a potem nacisnąć **„Dalej”**. W kroku **„Wybierz pracownika”** wskazują mechanika albo **„Dowolny dostępny pracownik”**, wybierają godzinę i naciskają **„Potwierdź rezerwację”**. W polu **„Wiadomość do salonu (opcjonalnie)”** wpisują model auta, rok, numer rejestracyjny i ewentualny dziwny dźwięk." },
        { note: "Po otwarciu auta może się okazać, że potrzeba więcej pracy. Napisz w opisie, że cena obejmuje robociznę, a dodatkowe części są wyceniane przed rozpoczęciem pracy.", kind: "warn", title: "Wycena dodatków z góry" },
      ],
    },
    {
      id: "serwis-telefonow-i-laptopow-najpierw-bezplatne-ogledziny-pot",
      title: "Serwis telefonów i laptopów: najpierw bezpłatne oględziny, potem wycena",
      blocks: [
        { p: "Dwa telefony, które się nie włączają, mogą wymagać wyczyszczenia gniazda ładowania albo nowej płyty. Gdy cena nie jest pewna, nie każ klientom rezerwować drogiej naprawy. FixPoint ma bezpłatną usługę oględzin za 0 VND, 15 minut, opisaną jako znalezienie usterki i wycena przed naprawą." },
        { img: { ...img("dat-lich-kiem-tra-mien-phi-chon-ky-thuat-vien"), alt: "Krok rezerwacji bezpłatnych 15-minutowych oględzin z listą wyboru pracownika, kafelkiem any available staff i serwisantem", caption: "Klient rezerwuje termin oględzin i wybiera serwisanta albo kogokolwiek wolnego." } },
        { img: { ...img("bang-gia-sua-dien-thoai-laptop"), alt: "Cennik FixPoint z wymianą ekranu, wymianą baterii i naprawą gniazda ładowania, każde z przyciskiem rezerwacji", caption: "Wymiana ekranu 1 200 000 VND, baterii 600 000 VND, gniazda ładowania 400 000 VND." } },
        {
          ul: [
            "Usługi o stałej cenie, jak wymiana baterii, można rezerwować bezpośrednio.",
            "Ceny ekranów zależą od modelu. Pokaż najniższą cenę i napisz w opisie „zależy od modelu” albo zrób osobną usługę dla każdego popularnego modelu.",
            "Czas usługi to czas, przez który klient czeka. Jeśli zatrzymujesz urządzenie na noc, napisz o tym w opisie.",
          ],
        },
      ],
    },
    {
      id: "sprzedawaj-czesci-i-akcesoria-i-zachecaj-klientow-do-powrotu",
      title: "Sprzedawaj części i akcesoria i zachęcaj klientów do powrotu",
      blocks: [
        { p: "Gdy dodasz produkty, na stronie pojawi się menu **Sklep**. Torque sprzedaje syntetyczny olej silnikowy 5 l, pióra wycieraczek, płyn chłodzący i zestaw awaryjny. Gloss Garage sprzedaje spray z powłoką ceramiczną i ściereczki z mikrofibry. FixPoint sprzedaje szkła ochronne na ekran, szybkie ładowarki, kable, powerbanki i słuchawki douszne." },
        { img: { ...img("cua-hang-phu-tung-garage"), alt: "Sklep Torque Auto Service z olejem silnikowym 5 l, piórami wycieraczek i zestawem awaryjnym ze zniżką 14 procent", caption: "Sklep ma wyszukiwarkę, filtry i produkty w promocji." } },
        {
          ul: [
            "E-maile z przypomnieniem 24 godziny i 2 godziny przed terminem pomagają klientom pamiętać o przyjeździe z autem.",
            "**Karty lojalnościowe**: darmowe mycie po określonej liczbie myć pasuje do stałych klientów, którzy przyjeżdżają co tydzień.",
            "**Karty podarunkowe** na jedną usługę, na przykład czyszczenie wnętrza, z datą ważności i kodem QR, który sprawdzasz w warsztacie.",
            "Oferty z licznikiem czasu i kody rabatowe na porę deszczową lub święta.",
            "**„Wait list”**: w dni, gdy nie ma miejsc, klienci mogą poczekać na wolny termin.",
          ],
        },
        { p: "Ustawienia każdej funkcji opisuje poradnik o [funkcjach szablonu strony](lesson:web-tinh-nang). Jeśli pracujesz też u klienta w domu, na przykład myjesz auta mobilnie, przeczytaj poradnik o [stronach usług domowych](lesson:web-tai-nha). Ten tryb włącza się w **Ustawieniach**, **„Booking & policies”**, **„Extra features”**." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom rezerwację online dla warsztatu lub serwisu",
    lead: "Zajmie to około 30 minut.",
    supplies: ["Ceny za usługę i za wielkość auta", "Twój zespół i jego godziny pracy", "Prawdziwe zdjęcia warsztatu i gotowych aut"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz Gloss Garage, Torque Auto Service albo FixPoint i naciśnij „Use this template”." },
      { name: "Zmień cennik", text: "Wpisz prawdziwe ceny i czasy. Użyj „Duplicate”, żeby podzielić usługi według wielkości auta lub modelu telefonu." },
      { name: "Dodaj oględziny", text: "Utwórz tanią lub bezpłatną usługę oględzin albo diagnostyki dla prac, których nie możesz wycenić z góry." },
      { name: "Dodaj zespół", text: "Każdy mechanik lub podnośnik to jedna osoba w zakładce Personel, z jej usługami i godzinami." },
      { name: "Dodaj produkty", text: "Dodaj części i akcesoria, żeby pojawiło się menu Sklep." },
      { name: "Przetestuj", text: "Zarezerwuj z innego telefonu wymianę oleju i rotację opon i sprawdź godziny." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa warsztatu samochodowego jest darmowa?", a: "Tak. Strona, rezerwacja i sklep są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Jak wycenić mycie według wielkości auta?", a: "Zrób jedną usługę na każdą wielkość, na przykład małe auto i SUV. Naciśnij „Duplicate” i zmień nazwę, cenę i czas." },
    { q: "Co rezerwują klienci, gdy nie mogę jeszcze wycenić naprawy?", a: "Oględziny lub diagnostykę. Oglądasz auto lub telefon i wyceniasz przed naprawą, jak w bezpłatnych oględzinach w szablonie FixPoint." },
    { q: "Czy warsztat może mieć podwójne rezerwacje?", a: "Każda osoba przyjmuje jedną rezerwację naraz. Jeśli liczba osób przyjmujących rezerwacje odpowiada liczbie podnośników, nigdy nie dostaniesz więcej aut, niż jesteś w stanie obsłużyć." },
    { q: "Czy klient może zarezerwować kilka usług naraz?", a: "Tak. Wybiera kilka usług, na przykład wymianę oleju i rotację opon, a potem naciska „Dalej”, żeby wybrać osobę i godzinę." },
    { q: "Czy mogę sprzedawać części i akcesoria na stronie?", a: "Tak. Dodaj produkty, a pojawi się menu Sklep z wyszukiwarką, filtrami i produktami w promocji." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-tai-nha"],
};

export default article;
