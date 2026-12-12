import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-san-the-thao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "rezerwacja-kortow-online-strona-internetowa",
  lesson: "web-san-the-thao",
  category: "website",
  title: "Rezerwacja kortów online: strona dla badmintona, pickleballa, padla i golfa w symulatorze, na której gracze wybierają godzinę, kort i rezerwują kilka godzin z rzędu",
  metaTitle: "Rezerwacja kortów online: strona dla badmintona i padla",
  metaDescription:
    "Jak zbudować stronę z rezerwacją kortów online dla badmintona, pickleballa lub padla: dodaj każdy kort, a gracze wybiorą czas gry, godzinę i wolny kort.",
  keyword: "rezerwacja kortów online",
  keywords: [
    "rezerwacja kortu padel",
    "system rezerwacji kortów",
    "rezerwacja kortu do badmintona online",
    "rezerwacja kortów do pickleballa",
    "strona internetowa klubu padel",
    "rezerwacja symulatora golfa",
  ],
  excerpt: "Szablon Smash Point Courts dla badmintona, pickleballa i padla oraz Fairway Golf & Padel dla symulatorów golfa. Jak dodać każdy kort, włączyć „Book by court/room” i pozwolić graczom rezerwować od 1 do 4 godzin z rzędu na dokładnie wybranym korcie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-san-the-thao-smash-point", 1200, 675),
    alt: "Strona główna witryny Smash Point Courts na laptopie, na ciemnym tle, ze zdjęciem kortu w hali i limonkowozielonym przyciskiem rezerwacji",
  },
  takeaways: [
    "Szablon **Smash Point Courts** nadaje się do badmintona, pickleballa i padla, a **Fairway Golf & Padel** do stanowisk z symulatorem golfa i lekcji golfa.",
    "Każdy kort to osobne miejsce w zakładce **„Courts & rooms”**, na przykład Badminton 1 i Badminton 2. Kort przyjmuje **jedną rezerwację naraz**.",
    "Gracze wybierają **„Duration”** (od 1 do 4 slotów z rzędu), **„Date”**, **„Start time”** i dopiero potem **kort**. Przy każdej godzinie startu widać, ile kortów jest jeszcze wolnych.",
    "Cena na stronie to **cena jednego slotu**. Gdy gracze wybiorą 2, 3 lub 4 godziny, od razu widzą kwotę łączną.",
    "Sale na urodziny, sale konferencyjne i stanowiska z symulatorem golfa wynajmuje się na godziny dokładnie tak samo jak korty.",
  ],
  intro: [
    "Gracze w badmintona i pickleball zwykle najpierw umawiają się na grę na grupowym czacie, a dopiero potem szukają kortu. Jeśli muszą dzwonić i pytać, czy w sobotni wieczór coś jest wolne, często wybiorą obiekt, który ma rezerwację kortów online. Strona z kalendarzem wolnych kortów na żywo pozwala im samodzielnie wybrać godzinę i kort, a ty przestajesz prowadzić papierowy zeszyt i męczyć się z podwójnymi rezerwacjami.",
    "W tym poradniku korzystamy z dwóch szablonów z biblioteki [szablonów stron](/website) VaraaAi: Smash Point Courts w Ho Chi Minh i Fairway Golf & Padel w Hanoi. Ceny w szablonach to przykłady demonstracyjne w VND, więc zastąp je własnymi. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-dla-swoich-kortow",
      title: "Wybierz szablon dla swoich kortów",
      blocks: [
        { p: "**Smash Point Courts** ma ciemne tło, limonkowozielone akcenty, duży nagłówek mówiący, że kort jest gotowy, i duży przycisk rezerwacji. Pasuje do badmintona, pickleballa, padla, tenisa, tenisa stołowego i boisk do gry w piątkę." },
        { img: { ...img("trang-chu-website-san-cau-long-pickleball"), alt: "Strona główna Smash Point Courts na telefonie z napisami Badminton, Pickleball i Padel, nagłówkiem o gotowym korcie i przyciskiem rezerwacji", caption: "Szablon Smash Point Courts." } },
        { p: "**Fairway Golf & Padel** jest jaśniejszy i spokojniejszy. Pasuje do obiektów z symulatorami golfa, nauki golfa i klubów padla, które oferują też lekcje z trenerem." },
        { img: { ...img("trang-chu-website-golf-padel"), alt: "Strona główna Fairway Golf and Padel z nagłówkiem o grze na najwyższym poziomie bez względu na pogodę i zdjęciem stanowiska z symulatorem golfa", caption: "Szablon Fairway Golf & Padel." } },
      ],
    },
    {
      id: "dodaj-kazdy-kort-i-wlacz-book-by-court-room",
      title: "Dodaj każdy kort i włącz „Book by court/room”",
      blocks: [
        { p: "Szablon Smash Point ma 6 kortów i 1 salę na przyjęcia. Cennik jest podzielony na dwie grupy:" },
        {
          table: {
            head: ["Usługa", "Cena za slot", "Jeden slot", "Do rezerwacji na"],
            rows: [
              ["Badminton court · 1 hour", "120 000 VND", "60 min", "Badminton 1, 2, 3"],
              ["Pickleball court · 1 hour", "180 000 VND", "60 min", "Pickleball 1, 2"],
              ["Padel court · 90 minutes", "400 000 VND", "90 min", "Padel 1"],
              ["Party room · 2 hours", "500 000 VND", "120 min", "Party room"],
            ],
          },
        },
        { img: { ...img("chon-loai-san-dat-online"), alt: "Strona rezerwacji Smash Point Courts z grupą Courts: kort do badmintona za 120 000 VND, kort do pickleballa za 180 000 VND i kort do padla za 400 000 VND", caption: "Gracze najpierw wybierają rodzaj kortu." } },
        {
          ol: [
            "Przejdź do **Ustawień**, otwórz **„Booking & policies”**, znajdź **„Extra features”** i włącz **„Courts & rooms”**.",
            "Otwórz **„Courts & rooms”** w menu panelu. W polu **„Your courts / rooms”** wpisz nazwę każdego kortu, na przykład „Court 1”, wybierz **„Court”** albo **„Room”** i dotknij **„Add”**.",
            "W zakładce **Usługi** włącz **„Book by court/room”** przy każdej usłudze wynajmu kortu.",
            "Sprawdź **„One slot”** (na przykład 60 minut) i zaznacz korty w polu **„Bookable on:”**. Potem dotknij **„Zapisz”**.",
          ],
        },
        { note: "Jeśli kort jest w remoncie albo przez jakiś czas zamknięty, dotknij **„Hide”**. Gracze nie zarezerwują go, dopóki znów nie dotkniesz **„Show”**.", kind: "tip", title: "Zamknięcie jednego kortu na pewien czas" },
      ],
    },
    {
      id: "jak-gracze-korzystaja-z-rezerwacji-kortow-online",
      title: "Jak gracze korzystają z rezerwacji kortów online",
      blocks: [
        {
          ol: [
            "**„Duration”**: 1 h, 2 h, 3 h lub 4 h. Każdy przycisk pokazuje kwotę łączną, na przykład 360 000 VND za 2 godziny pickleballa.",
            "**„Date”**: **„Today”**, **„Tomorrow”** albo późniejszy dzień.",
            "**„Start time”**: godziny co 30 minut. Przy każdej widać, ile kortów jest wolnych, na przykład **„2 free”**.",
            "**„Choose a court / room”**: konkretny kort albo **„Any free one”**.",
            "Wpisują imię i nazwisko, e-mail oraz telefon i dotykają **„Book now”**. Kwota łączna ma dopisek **„Total · pay on site”**.",
          ],
        },
        { img: { ...img("chon-thoi-luong-gio-va-san"), alt: "Krok rezerwacji pickleballa: czas 1 godzina za 180 000 VND, sobota 12 grudnia jako data i godziny startu od 5:30, przy każdej 2 wolne korty", caption: "Najpierw czas gry, potem data, a na końcu godzina startu." } },
        { p: "Rezerwacja zostanie przyjęta tylko wtedy, gdy kort jest wolny przez **cały** czas wybrany przez gracza. Jeśli dwie osoby dotkną tego samego kortu w tej samej chwili, druga dostaje prośbę o wybranie innej godziny lub kortu, więc kort nigdy nie zostanie zarezerwowany podwójnie." },
        { p: "Po rezerwacji gracz dostaje e-mail z potwierdzeniem i jednocześnie powstaje jego konto VaraaAi, dzięki któremu może później zobaczyć rezerwację albo ją odwołać. Grupy znajomych często zmieniają plany w ostatniej chwili, więc w zakładce **Ustawienia**, **„Booking & policies”** ustaw termin odwołania i zasady odwoływania, na przykład „odwołaj co najmniej 6 godzin wcześniej, potem prosimy o telefon”. Zasady widać na stronie usług twojej witryny." },
        { p: "W opisie każdego rodzaju kortu napisz o to, o co gracze zawsze pytają: drewniana podłoga czy mata sportowa, czy można wypożyczyć rakiety i piłki, szatnie i parking. Prawdziwe zdjęcie twoich kortów z zapalonymi wieczorem światłami przekonuje bardziej niż zdjęcie z banku zdjęć." },
        { p: "W zakładce **„Courts & rooms”** widok **„Schedule by court”** pokazuje każdy kort na dany dzień: które godziny są zajęte, kto je zarezerwował i które korty są **„Free all day”**." },
      ],
    },
    {
      id: "symulatory-golfa-lekcje-i-sposoby-zeby-gracze-wracali",
      title: "Symulatory golfa, lekcje i sposoby, żeby gracze wracali",
      blocks: [
        { p: "Szablon Fairway ma **stanowisko z symulatorem golfa** za 600 000 VND za godzinę dla maksymalnie 4 osób, **lekcje golfa z trenerem PGA** za 900 000 VND i **kurs golfa dla początkujących** za 1 200 000 VND. Stanowisko z symulatorem wynajmuje się na godziny jak kort. Lekcje z trenerem rezerwuje się u trenera, tak jak każdą zwykłą wizytę." },
        { img: { ...img("bang-gia-golf-3d-padel"), alt: "Cennik Fairway Golf ze stanowiskiem z symulatorem golfa za 600 000 VND, lekcjami golfa z trenerem PGA za 900 000 VND i kursem golfa dla początkujących za 1 200 000 VND", caption: "Wynajem stanowiska i trener na jednej stronie." } },
        {
          ul: [
            "Przy zajęciach grupowych z padla lub badmintona według stałego grafiku włącz **„Group classes”**, żeby ograniczyć liczbę miejsc. Zobacz poradnik o [stronie dla siłowni i jogi](lesson:web-gym-yoga).",
            "Sprzedawaj **pakiet 10 godzin gry na korcie** jako kartę podarunkową do wielokrotnego użytku, dla grup, które grają co tydzień.",
            "Utwórz **ofertę poza godzinami szczytu**, na przykład 30% zniżki na korty w południe w dni robocze, z licznikiem czasu.",
          ],
        },
        { p: "Jak ustawić karty podarunkowe i oferty, wyjaśnia poradnik o [funkcjach szablonu strony](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom rezerwację kortów online",
    lead: "Zajmie to około 20 minut.",
    supplies: ["Nazwy i liczba twoich kortów", "Cena wynajmu za godzinę", "Twoje godziny otwarcia"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz Smash Point Courts albo Fairway Golf & Padel, a potem dotknij „Use this template”." },
      { name: "Włącz „Courts & rooms”", text: "Przejdź do Ustawień, „Booking & policies”, „Extra features” i włącz „Courts & rooms”." },
      { name: "Dodaj każdy kort", text: "W „Courts & rooms” dodaj Court 1, Court 2 i tak dalej oraz sale, które wynajmujesz." },
      { name: "Połącz usługi z kortami", text: "Włącz „Book by court/room” przy każdej usłudze wynajmu kortu, sprawdź długość jednego slotu i zaznacz korty." },
      { name: "Wpisz godziny otwarcia", text: "Godziny startu pojawiają się tylko w godzinach otwarcia." },
      { name: "Zrób próbną rezerwację", text: "Zarezerwuj kort na 2 godziny z innego telefonu, a potem sprawdź go w widoku „Schedule by court”." },
    ],
  },
  faq: [
    { q: "Czy strona z rezerwacją kortów online jest darmowa?", a: "Tak. Strona i rezerwacja kortów online są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Czy dwie osoby mogą zarezerwować ten sam kort w tym samym czasie?", a: "Nie. Każdy kort przyjmuje jedną rezerwację naraz. Druga osoba dostaje prośbę o wybranie innej godziny lub kortu." },
    { q: "Czy gracze mogą zarezerwować 2 godziny z rzędu?", a: "Tak. Mogą zarezerwować od 1 do 4 slotów z rzędu i od razu widzą kwotę łączną." },
    { q: "Czy gracze muszą płacić z góry?", a: "Nie. Kwota łączna ma dopisek, że płaci się na miejscu." },
    { q: "Co zrobić, gdy kort jest w remoncie?", a: "Dotknij „Hide” przy tym korcie w „Courts & rooms”. Gracze nie zarezerwują go, dopóki nie dotkniesz „Show”." },
    { q: "Czy mogę wynajmować salę konferencyjną albo salę na przyjęcia?", a: "Tak. Dodaj ją z typem „Room” i połącz z usługą wynajmu sali, tak samo jak kort." },
  ],
  related: ["web-chon-mau", "web-gym-yoga", "web-tinh-nang"],
};

export default article;
