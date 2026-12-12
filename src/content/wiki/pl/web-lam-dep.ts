import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-lam-dep/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-salonu-kosmetycznego",
  lesson: "web-lam-dep",
  category: "website",
  title: "Strona internetowa salonu kosmetycznego, studia rzęs i brwi, makijażu permanentnego, depilacji, makijażu ślubnego lub tatuażu: uzupełnienia, konsultacje i zaliczki",
  metaTitle: "Strona internetowa salonu kosmetycznego z rezerwacją online",
  metaDescription:
    "Jak zrobić z szablonu stronę studia rzęs, brwi i PMU, pielęgnacji skóry, depilacji, makijażu ślubnego lub tatuażu: cennik, uzupełnienia, zaliczki.",
  keyword: "strona internetowa salonu kosmetycznego",
  keywords: [
    "strona internetowa dla salonu kosmetycznego",
    "strona internetowa studia rzęs",
    "strona internetowa makijaż permanentny",
    "strona makijażystki ślubnej",
    "strona internetowa studia tatuażu",
    "strona internetowa gabinetu depilacji",
  ],
  excerpt: "Sześć szablonów dla wyspecjalizowanej urody: Flutter Lash Studio, Lumi Brow & Lip Studio, Glow Lab Beauty, Silk Wax & Laser, Rose Bridal Makeup i Black Lotus Tattoo. Jak wpisać uzupełnienia z terminem, zacząć od konsultacji, pobierać zaliczkę przy długich usługach i pisać zalecenia po zabiegu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-tiem-mi-flutter-lash", 1200, 675),
    alt: "Strona główna Flutter Lash Studio na laptopie z dużym nagłówkiem, trzema zdjęciami przedłużania rzęs i przyciskiem rezerwacji rzęs",
  },
  takeaways: [
    "Są szablony dla **studiów rzęs**, **makijażu permanentnego brwi i ust**, **pielęgnacji skóry**, **depilacji woskiem i laserem**, **makijażu ślubnego** i **studiów tatuażu**.",
    "Wpisz **uzupełnienia** do cennika jako osobną usługę, z terminem w nazwie, na przykład uzupełnianie rzęs po 2–3 tygodniach.",
    "Przy makijażu permanentnym, tatuażach i laserze pozwól klientom najpierw zarezerwować krótką **konsultację**, tanią lub darmową.",
    "Długie lub drogie usługi, takie jak brwi, makijaż ślubny czy całodniowy tatuaż, powinny mieć **zaliczkę**, ustawianą przy każdej usłudze.",
    "Użyj **opisu** na przygotowanie do zabiegu i zalecenia po nim, a **zdjęć usług**, żeby pokazać prawdziwe efekty.",
  ],
  intro: [
    "Osoby, które oglądają stronę internetową salonu kosmetycznego, studia rzęs, brwi albo makijażystki ślubnej, zwykle wiedzą, czego chcą. Sprawdzają trzy rzeczy: jak wyglądają efekty, ile to kosztuje i kiedy masz wolny termin. Strona, która odpowiada na wszystkie trzy pytania i ma przycisk rezerwacji, przyjmuje wizyty o północy, gdy ty śpisz.",
    "W tym poradniku korzystamy z sześciu szablonów z biblioteki [szablonów stron](/website) VaraaAi: Flutter Lash Studio i Lumi Brow & Lip Studio w Hanoi, Glow Lab Beauty i Rose Bridal Makeup w Ho Chi Minh, Silk Wax & Laser w Da Nang oraz Black Lotus Tattoo w Hanoi. Ceny w szablonach to przykłady demo w VND, więc wpisz własne. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-strony-internetowej-salonu-kosmetycznego-dla",
      title: "Wybierz szablon strony internetowej salonu kosmetycznego dla swojej branży",
      blocks: [
        { p: "Wszystkie sześć szablonów ma stronę główną, cennik, stronę rezerwacji, stronę o salonie i dane kontaktowe. Różnią się kolorem, krojem pisma i słowami na stronie głównej, napisanymi tak, jak mówią klienci danej branży." },
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Styl strony głównej"],
            rows: [
              ["Flutter Lash Studio", "Przedłużanie rzęs, lifting rzęs, laminacja brwi", "Pudrowy róż, delikatna kursywa"],
              ["Lumi Brow & Lip Studio", "Makijaż permanentny, microblading, lip blush", "Brąz i krem, wyrazisty, minimalistyczny"],
              ["Glow Lab Beauty", "Analiza skóry, zabiegi na twarz, sklep z kosmetykami", "Zdjęcie sklepu, przyciski sklepu i rezerwacji"],
              ["Silk Wax & Laser", "Depilacja woskiem, depilacja pastą cukrową, depilacja laserowa", "Jasny beż, spokojny i czysty"],
              ["Rose Bridal Makeup", "Makijaż ślubny, okolicznościowy, lekcje", "Duża czcionka, złota kursywa, elegancki"],
              ["Black Lotus Tattoo", "Tatuaże, piercing", "Czerń, brąz złoty, wersaliki"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-mi"), alt: "Strona główna Flutter Lash Studio na telefonie z nagłówkiem o budzeniu się z pięknymi rzęsami i przyciskiem rezerwacji rzęs", caption: "Szablon Flutter Lash Studio." } },
        { img: { ...img("trang-chu-website-phun-xam-chan-may"), alt: "Strona główna Lumi Brow & Lip Studio z nagłówkiem o budzeniu się z idealnymi brwiami i przyciskiem rezerwacji konsultacji", caption: "Lumi Brow & Lip: główny przycisk rezerwuje konsultację." } },
        { p: "Spójrz na główny przycisk na każdej stronie głównej. Studio rzęs rezerwuje rzęsy, studio brwi i studio tatuażu rezerwują konsultację, a szablon ślubny rezerwuje próbny makijaż. Twój główny przycisk powinien być pierwszym krokiem, który klienci naprawdę wykonują. Napisz nagłówek własnymi słowami i dodaj swoją okolicę, jeśli możesz, na przykład „Naturalne przedłużanie rzęs w Kallio”." },
      ],
    },
    {
      id: "cennik-z-uzupelnieniami-i-terminami",
      title: "Cennik z uzupełnieniami i terminami",
      blocks: [
        { p: "Firmy od rzęs i brwi żyją z powracających klientów. Nie chowaj uzupełnień w wiadomościach na czacie. Wpisz je do cennika jako osobną usługę, z terminem w nazwie. Tak robi to Flutter Lash Studio:" },
        {
          table: {
            head: ["Usługa", "Cena", "Czas trwania"],
            rows: [
              ["Rzęsy klasyczne 1:1", "350 000 VND", "90 min"],
              ["Rzęsy hybrydowe", "450 000 VND", "105 min"],
              ["Rzęsy objętościowe (volume)", "550 000 VND", "120 min"],
              ["Uzupełnianie rzęs (po 2–3 tygodniach)", "250 000 VND", "60 min"],
              ["Lifting rzęs z kolagenem i farbowaniem", "380 000 VND", "60 min"],
              ["Laminacja brwi", "350 000 VND", "50 min"],
              ["Bezpieczne zdejmowanie rzęs", "80 000 VND", "20 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-noi-mi-va-dam-mi"), alt: "Cennik rzęs na telefonie z rzęsami klasycznymi za 350 000 VND, hybrydowymi za 450 000 VND, objętościowymi za 550 000 VND i uzupełnianiem", caption: "Uzupełnianie jest od razu w grupie rzęs." } },
        { p: "Klient, który czyta „uzupełnianie rzęs (po 2–3 tygodniach)”, wie, kiedy wrócić, i nie musi pytać. Lumi Brow & Lip robi tak samo w grupie konsultacji i korekt: coroczne odświeżenie koloru za 1 200 000 VND, opisane jako odświeżenie po 12–18 miesiącach, a opis microbladingu mówi, że korekta po 6 tygodniach jest wliczona w cenę." },
        { img: { ...img("bang-gia-phun-xam-chan-may-moi"), alt: "Cennik Lumi Brow & Lip z microbladingiem za 3 500 000 VND, brwiami pudrowymi ombre za 3 000 000 VND i brwiami łączonymi", caption: "Każda usługa makijażu permanentnego pokazuje prawdziwy czas trwania, od 150 do 180 minut." } },
        {
          ul: [
            "Podaj **prawdziwy czas** każdej usługi. Brwi, które trwają 150 minut, a są wpisane jako 60, sprawią, że każdy kolejny klient będzie czekał.",
            "Jeśli potrzebujesz czasu na przygotowanie leżanki, wymianę igieł albo dezynfekcję, wpisz go w usłudze w polu **„Czas sprzątania po (minuty)”**.",
            "Małe dodatki, takie jak zdjęcie starych rzęs albo farbowanie brwi, mogą być **dodatkami**, które klienci wybierają przy rezerwacji.",
            "Klienci dostają e-maile z przypomnieniem przed wizytą, więc rzadziej o niej zapominają.",
          ],
        },
      ],
    },
    {
      id: "najpierw-konsultacja-potem-zabieg",
      title: "Najpierw konsultacja, potem zabieg",
      blocks: [
        { p: "Makijaż permanentny, tatuaże i laser denerwują klientów. Najprostszym rozwiązaniem jest krótka konsultacja, którą można zarezerwować online jak każdą inną usługę. Trzy szablony już ją mają:" },
        {
          table: {
            head: ["Szablon", "Konsultacja", "Cena", "Czas trwania"],
            rows: [
              ["Lumi Brow & Lip", "Konsultacja i próba koloru", "200 000 VND (odliczane od zabiegu)", "30 min"],
              ["Silk Wax & Laser", "Konsultacja i próba lasera na skórze", "Za darmo", "20 min"],
              ["Black Lotus Tattoo", "Konsultacja tatuażu", "Za darmo", "30 min"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-xam"), alt: "Strona główna Black Lotus Tattoo w czerni z nagłówkiem o sztuce, która zostaje na całe życie, i przyciskiem rezerwacji konsultacji", caption: "Black Lotus Tattoo zaprasza klientów najpierw na darmową konsultację." } },
        { p: "Darmowa usługa ma cenę 0, a klienci i tak wybierają godzinę i osobę, która ją wykona. Masz czytelny kalendarz zamiast odpowiadania na pytania o cenę na czacie jedno po drugim, a główną sesję rezerwujesz potem osobiście." },
        { img: { ...img("trang-chu-website-wax-triet-long"), alt: "Strona główna Silk Wax & Laser w beżu z nagłówkiem o gładkiej skórze w prosty sposób i przyciskiem rezerwacji", caption: "Silk Wax & Laser oferuje darmową próbę lasera na skórze." } },
        { p: "Studia tatuażu mogą wyceniać według rozmiaru i czasu zamiast według wzoru: mały tatuaż poniżej 5 cm za 800 000 VND, sesja półdniowa za 3 000 000 VND i całodniowa za 6 000 000 VND. Klienci dostają orientacyjną wycenę, a szczegóły uzgadnia się podczas konsultacji." },
      ],
    },
    {
      id: "rezerwacja-u-konkretnej-osoby-i-pobieranie-zaliczki",
      title: "Rezerwacja u konkretnej osoby i pobieranie zaliczki",
      blocks: [
        { p: "Każda usługa w tych szablonach jest rezerwowana w znany sposób. Klient wybiera usługę, klika **„Continue”**, wybiera osobę albo **„Dowolny dostępny pracownik”**, wybiera datę i godzinę, wpisuje swoje dane i klika **„Potwierdź rezerwację”**." },
        { img: { ...img("chon-chuyen-vien-dat-lich-noi-mi"), alt: "Krok rezerwacji rzęs klasycznych za 350 000 VND, w którym klient wybiera dowolną dostępną osobę albo jedną z dwóch stylistek rzęs, a potem datę", caption: "Klient wybiera osobę, potem datę." } },
        { p: "Klienci rzęs i brwi są wierni jednej osobie. W sekcji **„Personel”** dodaj zdjęcie, imię i nazwisko oraz czytelne stanowisko, na przykład stylistka ust PMU albo technik laserowy. W każdej usłudze wybierz, kto może ją wykonywać, żeby nikt nie rezerwował osoby, która nie oferuje danego zabiegu." },
        { p: "Długie, drogie lub wykonywane raz dziennie usługi zasługują na zaliczkę: brwi za 3 500 000 VND, makijaż ślubny za 3 500 000 VND, całodniowy tatuaż za 6 000 000 VND. Otwórz usługę w sekcji **„Usługi”** i wypełnij opcjonalne pole **„Zadatek”**. Gdy klient płaci online, płaci przy rezerwacji tylko zaliczkę, a resztę w studiu. Jeśli wybierze płatność w studiu albo przelewem, widzi pełną cenę." },
        { note: "Szablony nie mają ustawionych zaliczek. Kwotę dla każdej usługi ustal samodzielnie i napisz też zasady odwołań, zobacz poradnik o [zasadach odwoływania i płatności](lesson:thanh-toan-chinh-sach).", kind: "warn", title: "Zaliczki ustawia się ręcznie" },
        { img: { ...img("trang-chu-website-trang-diem-co-dau"), alt: "Strona główna Rose Bridal Makeup z dużym nagłówkiem o najpiękniejszym dniu w życiu i przyciskiem rezerwacji próbnego makijażu", caption: "Rose Bridal Makeup: zarezerwuj próbny makijaż przed ślubem." } },
        { p: "Rose Bridal Makeup ma grupę ślubną (makijaż próbny 800 000 VND, dzień ślubu 3 500 000 VND, druhny i matka panny młodej 700 000 VND za osobę) oraz grupę wydarzeń i lekcji. Najpierw jest makijaż próbny, potem panna młoda rezerwuje dzień ślubu u tej samej osoby. Jeśli pracujesz w domu klienta, zobacz poradnik o [stronach usług domowych](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "zdjecia-efektow-zalecenia-po-zabiegu-i-sprzedaz",
      title: "Zdjęcia efektów, zalecenia po zabiegu i sprzedaż",
      blocks: [
        { p: "Klienci rzęs, brwi i ust chcą zobaczyć efekty, zanim zarezerwują. Otwórz usługę i dodaj kilka zdjęć w sekcji **„Service photos”**. Pierwsze jest głównym zdjęciem w twoim cenniku i na stronie rezerwacji, a klienci przesuwają palcem, żeby zobaczyć resztę. Używaj własnych prawdziwych prac w tym samym świetle i pytaj klientów o zgodę, zanim opublikujesz zdjęcie, na którym widać twarz." },
        { p: "**„Opis”** pojawia się pod nazwą usługi, gdy klient ją wybiera. Pisz krótko i pożytecznie:" },
        {
          ul: [
            "Przed zabiegiem: bez kawy przed lip blush, bez opalania przez 2 tygodnie przed laserem.",
            "Po zabiegu: rzęsy trzymaj w suchości przez 24 godziny, brwi po zabiegu bez wody i makijażu przez 7 dni.",
            "Jak długo się utrzymuje, jak w liftingu rzęs we Flutter: 6–8 tygodni.",
            "Dla kogo jest, jak usługa neutralizacji koloru ust dla ciemniejszych ust.",
          ],
        },
        { img: { ...img("trang-chu-website-cham-soc-da"), alt: "Strona główna Glow Lab Beauty ze zdjęciem sklepu z kosmetykami, nagłówkiem o produktach dopasowanych do skóry, przyciskiem sklepu i przyciskiem rezerwacji analizy skóry", caption: "Glow Lab Beauty: zarezerwuj analizę skóry albo kup kosmetyki." } },
        { p: "Glow Lab Beauty ma analizę skóry kamerą za 99 000 VND i 12 produktów w sklepie. Gdy masz produkty, sklep sam pojawia się w menu strony. Studia rzęs mogą sprzedawać płyn do mycia rzęs, studia brwi balsam pielęgnacyjny po zabiegu, a studia tatuażu krem do tatuaży, więc klienci kupują dokładnie to, co im zalecisz." },
        { p: "Żeby klienci wracali o czasie, użyj **karty lojalnościowej** (darmowe uzupełnienie po określonej liczbie wizyt), **ofert** z odliczaniem na sezon ślubny i **kart podarunkowych** na urodziny. Konfigurację opisuje poradnik o [funkcjach szablonów stron](lesson:web-tinh-nang). Jeśli robisz też paznokcie, zobacz poradnik o [stronach salonów paznokci](lesson:web-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom rezerwację online w studiu rzęs, brwi lub makijażu",
    lead: "Zajmuje około 30–45 minut.",
    supplies: ["Twój cennik, czas trwania usług i terminy uzupełnień", "Imię i nazwisko, zdjęcie i stanowisko każdej osoby", "Kilka prawdziwych zdjęć efektów dla każdej usługi"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz szablon dla swojej branży: rzęsy, brwi, skóra, depilacja, makijaż ślubny lub tatuaż, i kliknij „Use this template”." },
      { name: "Edytuj cennik", text: "Zmień nazwy, ceny i prawdziwy czas trwania. Dodaj uzupełnienie z terminem i konsultację." },
      { name: "Napisz opisy i dodaj zdjęcia", text: "W każdej usłudze napisz zalecenia przed zabiegiem i po nim, a potem dodaj zdjęcia efektów." },
      { name: "Dodaj swój zespół", text: "W sekcji „Personel” dodaj zdjęcia, imiona i nazwiska oraz stanowiska i wybierz, kto wykonuje którą usługę." },
      { name: "Ustaw zaliczki", text: "Przy długich lub drogich usługach wypełnij „Zadatek” w usłudze i napisz zasady odwołań." },
      { name: "Przetestuj rezerwację", text: "Zarezerwuj wizytę z innego telefonu, żeby zobaczyć to, co widzą klienci, a potem ją anuluj." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa salonu kosmetycznego jest darmowa?", a: "Tak. Strona i rezerwacje online są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Jak sprawić, żeby klienci wracali na uzupełnienia?", a: "Wpisz uzupełnienie jako osobną usługę z terminem w nazwie. Klienci dostają e-maile z przypomnieniem przed wizytą, a karta lojalnościowa daje im powód do powrotu." },
    { q: "Czy mogę prosić o zaliczkę?", a: "Tak. Wypełnij „Zadatek” w każdej usłudze. Gdy klienci płacą online, płacą zaliczkę przy rezerwacji, a resztę w studiu." },
    { q: "Czy klienci mogą zarezerwować darmową konsultację?", a: "Tak. Utwórz usługę z ceną 0, trwającą 20–30 minut. Klienci wybierają termin i osobę jak przy każdej innej usłudze." },
    { q: "Gdzie dodać zdjęcia przed i po?", a: "W każdej usłudze, w sekcji „Service photos”. Pierwsze jest zdjęciem głównym, a resztę klienci przeglądają na stronie rezerwacji." },
    { q: "Jak studio tatuażu powinno pokazywać ceny?", a: "Wyceniaj według rozmiaru i godzin, na przykład mały, pół dnia i cały dzień, a szczegóły uzgadniaj na konsultacji." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nail", "web-spa"],
};

export default article;
