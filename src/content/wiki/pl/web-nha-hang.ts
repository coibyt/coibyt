import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nha-hang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-restauracji",
  lesson: "web-nha-hang",
  category: "website",
  title: "Strona internetowa restauracji, kawiarni lub baru karaoke: rezerwacja stolika online według liczby osób, menu, sale i pakiety imprezowe",
  metaTitle: "Strona internetowa restauracji z rezerwacją stolika online",
  metaDescription:
    "Jak zrobić stronę restauracji, kawiarni lub karaoke z szablonu: goście rezerwują stolik według liczby osób i godziny, duże grupy wysyłają zapytanie.",
  keyword: "strona internetowa restauracji",
  keywords: [
    "strona internetowa dla restauracji",
    "rezerwacja stolika online",
    "system rezerwacji stolików w restauracji",
    "strona internetowa kawiarni",
    "system rezerwacji stolików",
    "rezerwacja sali karaoke online",
  ],
  excerpt: "Szablon Olive & Ember Bistro dla restauracji i kawiarni oraz szablon Echo Lounge dla karaoke. Jak ustawić typy stolików, maksymalną liczbę gości jednocześnie, duże grupy potwierdzane osobiście, menu degustacyjne, sale karaoke i pakiety urodzinowe.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-nha-hang-olive-ember-bistro", 1200, 675),
    alt: "Strona główna restauracji Olive and Ember Bistro na laptopie w ciepłych brązach, ze zdjęciami potraw i przyciskiem rezerwacji stolika",
  },
  takeaways: [
    "Szablon **Olive & Ember Bistro** jest dla restauracji, bistro i kawiarni. Szablon **Echo Lounge Karaoke** jest dla karaoke, lounge'ów i barów.",
    "Goście **rezerwują stolik według liczby osób**: wybierają typ stolika, liczbę gości, datę, a potem wolną godzinę. Godziny pojawiają się co 30 minut w godzinach otwarcia.",
    "Każdy typ stolika ma **maksymalną liczbę gości jednocześnie** i **największą grupę rezerwującą online bezpośrednio**. Większe grupy wysyłają zapytanie, a ty je potwierdzasz.",
    "Rezerwacje stolików zostaw w **cenie 0**. Przy menu degustacyjnym lub pakiecie imprezowym dodaj cenę, a goście zobaczą sumę przed rezerwacją.",
    "Karaoke ma cennik **sal na godziny** i **pakietów urodzinowych**, a goście rezerwują salę tak samo jak wizytę.",
  ],
  intro: [
    "Osoby wychodzące na kolację albo spotykające się ze znajomymi chcą wiedzieć, że czeka na nich stolik, zanim wyjdą z domu. Jeśli zadzwonią w najgorętszej godzinie i nikt nie odbierze, po prostu pójdą gdzie indziej. Strona internetowa restauracji z rezerwacją stolika online przyjmuje rezerwacje, nawet gdy nie ma kiedy odetchnąć, i z góry mówi, ilu gości przyjdzie dziś wieczorem, żeby można było się przygotować.",
    "W tym poradniku korzystamy z dwóch szablonów z biblioteki [szablonów stron](/website) VaraaAi: Olive & Ember Bistro w Hanoi i Echo Lounge Karaoke w Ho Chi Minh. Ceny w demo są w dongach wietnamskich (VND), więc po prostu wpisz własne. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-restauracja-kawiarnia-lub-karaoke",
      title: "Wybierz szablon: restauracja, kawiarnia lub karaoke",
      blocks: [
        { p: "Szablon **Olive & Ember Bistro** ma ciepłą stronę główną z dużym nagłówkiem, przyciskiem **„Book”** i godzinami otwarcia tuż na górze. Mogą go używać kawiarnie, restauracje rodzinne, lokale z hot potem czy grillem. Wystarczy zmienić zdjęcia, teksty i typy stolików." },
        { img: { ...img("trang-chu-website-nha-hang"), alt: "Strona główna restauracji Olive and Ember Bistro na telefonie z nagłówkiem o sezonowym jedzeniu i ciepłych wieczorach oraz przyciskiem rezerwacji stolika", caption: "Szablon Olive & Ember Bistro dla restauracji i kawiarni." } },
        { p: "Szablon **Echo Lounge Karaoke** ma ciemne tło, neonowo różowe akcenty i przycisk rezerwacji sali. Pasuje do barów karaoke, lounge'ów, barów koktajlowych i miejsc z muzyką na żywo." },
        { img: { ...img("trang-chu-website-karaoke"), alt: "Strona główna karaoke Echo Lounge z ciemnym tłem, dużym nagłówkiem mówiącym, że dziś wieczorem to ty śpiewasz, i różowym przyciskiem rezerwacji sali", caption: "Szablon Echo Lounge Karaoke." } },
      ],
    },
    {
      id: "typy-stolikow-kazdy-to-usluga-rezerwacji-stolika",
      title: "Typy stolików: każdy to usługa rezerwacji stolika",
      blocks: [
        { p: "W szablonie restauracji grupa **„Table bookings”** ma trzy typy stolików. Każdy typ to usługa z włączoną **rezerwacją stolika** i ma trzy ważne liczby:" },
        {
          table: {
            head: ["Typ stolika", "Maks. liczba gości jednocześnie", "Największa grupa rezerwująca online", "Czas zajęcia stolika"],
            rows: [
              ["Stolik na 2–4 osoby", "40", "4", "120 min"],
              ["Duży stół (5–10)", "20", "10", "150 min"],
              ["Stolik na tarasie na dachu", "16", "6", "120 min"],
            ],
          },
        },
        { img: { ...img("chon-loai-ban-dat-ban-online"), alt: "Strona rezerwacji restauracji z grupą rezerwacji stolików: stolik na 2–4 osoby, duży stół na 5–10 osób i stolik na tarasie na dachu, każdy bezpłatny, z przyciskiem „Book”", caption: "Goście najpierw wybierają typ stolika." } },
        {
          ul: [
            "**„Most guests seated at once”**: łączna liczba gości, których ten typ stolika może przyjąć jednocześnie. Jeśli taras na dachu ma 16 miejsc, wpisz 16.",
            "**„Largest party booked online directly”**: grupa większa od tej liczby nie może zarezerwować od razu i zamiast tego wysyła zapytanie.",
            "**„Table held”**: jak długo stolik jest zajęty, zanim zwolni się dla kolejnych gości. To czas trwania usługi.",
          ],
        },
        { p: "Te liczby ustawiasz w panelu administratora w sekcji **„Table bookings”**. Jeśli nie widzisz jej w menu, wejdź w **„Ustawienia”**, do sekcji **„Booking & policies”**, **„Extra features”** i włącz **„Table bookings”**." },
        { note: "Zostaw cenę rezerwacji stolika na 0, jeśli nie pobierasz płatności z góry. Goście rezerwują o wiele chętniej, gdy widzą, że rezerwacja stolika jest bezpłatna.", kind: "tip", title: "Bezpłatna rezerwacja stolika" },
      ],
    },
    {
      id: "jak-goscie-rezerwuja-stolik",
      title: "Jak goście rezerwują stolik",
      blocks: [
        { p: "Goście wybierają typ stolika i klikają **„Continue”**. Następny ekran ma trzy części:" },
        {
          ol: [
            "**„Guests”**: kliknij 1, 2, 3, 4 i dalej, aż do największej grupy, która może rezerwować online. Przycisk **„Larger group”** jest dla grup powyżej tej liczby.",
            "**„Date”**: „Today”, „Tomorrow” lub późniejszy dzień.",
            "**„Time”**: godziny, w których jest jeszcze miejsce dla tej grupy, co 30 minut w godzinach otwarcia. Godziny, które są już pełne, się nie pojawiają.",
          ],
        },
        { img: { ...img("chon-so-nguoi-ngay-gio-dat-ban"), alt: "Krok rezerwacji stolika na 2–4 osoby z wybranymi 2 gośćmi, sobotą 12 grudnia i wolnymi godzinami od 10:30 do 18:00", caption: "Wybierz liczbę gości, datę, a potem godzinę." } },
        { p: "Na końcu gość wpisuje imię, e-mail, numer telefonu i uwagę, na przykład **o specjalnej okazji, krzesełku dla dziecka lub alergiach**. Jednocześnie powstaje konto VaraaAi, dzięki któremu gość może później zobaczyć swoją rezerwację i ją anulować. Od razu dostaje e-mail z potwierdzeniem." },
        { p: "Większa grupa jest wysyłana jako **zapytanie**, a gość widzi komunikat, że restauracja wkrótce potwierdzi. Otwierasz **„Table bookings”**, znajdujesz zapytanie oznaczone **„Awaiting confirmation”** i klikasz **„Confirm”** lub **„Decline”**. Gość dostaje e-mail, gdy stolik zostanie potwierdzony." },
        { note: "Dwóch gości może kliknąć ostatnią wolną godzinę w tej samej chwili. Jeśli właśnie się zapełniła, drugi gość jest proszony o wybranie innej godziny. Nigdy nie przyjmiesz więcej gości, niż ustawiona liczba.", kind: "info", title: "Żadnych podwójnych rezerwacji" },
      ],
    },
    {
      id: "menu-degustacyjne-wydarzenia-i-sprawdzanie-kto-przyszedl",
      title: "Menu degustacyjne, wydarzenia i sprawdzanie, kto przyszedł",
      blocks: [
        { p: "Grupa **„Menus & events”** w szablonie ma w demo **menu degustacyjne szefa kuchni** po 1 290 000 VND za osobę: siedem dań, 180 minut, do 12 gości naraz. Goście rezerwują je tak samo jak stolik i przed potwierdzeniem widzą sumę za swoją grupę." },
        { img: { ...img("thuc-don-nem-thu-va-dat-ban"), alt: "Strona usług restauracji z bezpłatnymi typami stolików i nagłówkiem drugiej grupy, „Menus and events”", caption: "Bezpłatne stoliki i płatne menu na tej samej stronie." } },
        { p: "Kolejne wydarzenia możesz dodać w ten sam sposób: wieczór muzyki na żywo, weekendowy brunch w formie bufetu albo świąteczne menu. Każde wydarzenie to usługa rezerwacji stolika z własną ceną." },
        { p: "W sekcji **„Table bookings”** w panelu administratora widzisz rezerwacje danego dnia i łączną liczbę gości, a każdą możesz oznaczyć jako **„Arrived”**, **„No-show”** lub **„Cancelled”**. Żeby pokazać menu z wyprzedzeniem, dodaj dania do strony **„Shop”**, jeśli oferujesz dania na wynos, albo opublikuj zdjęcia menu w **„News”** i na swoim **„Fanpage”**." },
      ],
    },
    {
      id: "karaoke-i-lounge-sale-na-godziny-i-pakiety-imprezowe",
      title: "Karaoke i lounge: sale na godziny i pakiety imprezowe",
      blocks: [
        { p: "Szablon Echo Lounge ma dwie grupy. **„Karaoke rooms”**: sala standardowa na 2 godziny za 400 000 VND dla maksymalnie 6 osób, sala VIP na 2 godziny za 900 000 VND dla maksymalnie 15 osób i pakiet urodzinowy za 2 500 000 VND na 180 minut z salą VIP, tortem i dekoracjami. **„Lounge & bar”**: rezerwacja stolika w lounge'u, degustacja koktajli i stoliki na wieczór akustyczny." },
        { img: { ...img("bang-gia-phong-karaoke"), alt: "Cennik sal karaoke z salą standardową na 2 godziny za 400 000 VND, salą VIP na 2 godziny za 900 000 VND i pakietem urodzinowym za 2 500 000 VND", caption: "Ceny sal karaoke i pakiet imprezowy." } },
        { p: "Goście wybierają salę, datę i godzinę tak jak przy rezerwacji każdej innej wizyty. W opisie każdej sali napisz, ile osób się w niej mieści i co obejmuje cena. W pakiecie urodzinowym wypisz, co jest zapewnione, a co goście mogą przynieść sami." },
        { p: "Utwórz **oferty** na godziny o mniejszym ruchu, takie jak popołudnia w dni powszednie. Każda oferta ma licznik odliczający i własny link do wysłania dawnym gościom. Zobacz poradnik o [funkcjach szablonów stron](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom stronę internetową restauracji z rezerwacją stolika online",
    lead: "Zajmuje około 20 minut.",
    supplies: ["Liczba miejsc w każdej strefie", "Twoje godziny otwarcia", "Zdjęcia jedzenia i twojego lokalu"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz Olive & Ember Bistro (albo Echo Lounge dla karaoke) i kliknij „Use this template”." },
      { name: "Włącz rezerwacje stolików", text: "Wejdź w „Ustawienia”, sekcję „Booking & policies”, „Extra features” i włącz „Table bookings”, jeśli jeszcze nie jest włączone." },
      { name: "Ustaw typy stolików", text: "Każda strefa to typ stolika. Wpisz maksymalną liczbę gości jednocześnie, największą grupę rezerwującą online i czas zajęcia stolika." },
      { name: "Wpisz godziny otwarcia", text: "Godziny rezerwacji pojawiają się tylko w godzinach otwarcia, co 30 minut." },
      { name: "Wymień zdjęcia i teksty", text: "Zmień zdjęcia jedzenia i wnętrza i napisz wstęp, który nazywa twoje strefy." },
      { name: "Zrób testową rezerwację", text: "Zarezerwuj stolik na 2 osoby z innego telefonu, a potem sprawdź go w „Table bookings”." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa restauracji jest darmowa?", a: "Tak. Strona i rezerwacja stolika online są darmowe. Nowe strony dostają 30-dniowy okres próbny Pro." },
    { q: "Co się stanie, gdy chce zarezerwować grupa 15 osób?", a: "Jeśli grupa jest większa niż największa dozwolona online, gość klika „Larger group” i wysyła zapytanie. Potwierdzasz je lub odrzucasz w „Table bookings”." },
    { q: "Czy mogę mieć więcej gości niż stolików?", a: "Nie. Każdy przedział czasowy przyjmuje najwyżej tyle gości, ile ustawiono jako „Most guests seated at once” dla danego typu stolika." },
    { q: "Czy to działa dla kawiarni?", a: "Tak. Użyj szablonu Olive & Ember, zmień nazwy typów stolików i zdjęcia tak, żeby pasowały do twojej kawiarni." },
    { q: "Czy goście muszą płacić przy rezerwacji stolika?", a: "Nie, jeśli zostawisz cenę 0. Przy menu z ceną lub pakiecie imprezowym goście widzą sumę przed rezerwacją." },
    { q: "Czy goście mogą anulować rezerwację?", a: "Tak. Goście dostają konto VaraaAi przy rezerwacji i mogą w nim zobaczyć i anulować własną rezerwację." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
