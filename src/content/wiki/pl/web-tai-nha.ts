import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tai-nha/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-firmy-sprzatajacej-i-uslug-domowych",
  lesson: "web-tai-nha",
  category: "website",
  title: "Strona internetowa firmy sprzątającej i usług domowych: klienci wpisują adres i rezerwują termin, w którym do nich przyjedziesz",
  metaTitle: "Strona internetowa firmy sprzątającej z rezerwacją online",
  metaDescription:
    "Jak zbudować stronę firmy sprzątającej lub usług domowych z szablonu: klienci wpisują adres i godzinę przyjazdu, a ty widzisz wskazówki dojazdu.",
  keyword: "strona internetowa firmy sprzątającej",
  keywords: [
    "strona internetowa do rezerwacji usług domowych",
    "rezerwacja czyszczenia klimatyzacji online",
    "strona internetowa złotej rączki",
    "program dla firmy sprzątającej",
    "rezerwacja serwisanta do domu",
    "strona internetowa prania tapicerki",
  ],
  excerpt: "Dwa szablony dla usług wykonywanych w domu klienta: Sparkle Home Cleaning (sprzątanie, pranie sof) i CoolFix Home (klimatyzacja, hydraulika i elektryka). Klienci wpisują adres podczas rezerwacji, a ty widzisz każdą wizytę domową z przyciskiem Directions.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-don-dep-nha-sparkle-home", 1200, 675),
    alt: "Strona główna Sparkle Home Cleaning na laptopie z nagłówkiem o powrocie do świeżego domu, osobą odkurzającą i przyciskiem rezerwacji",
  },
  takeaways: [
    "Są szablony dla **sprzątania, generalnych porządków i prania sof** (Sparkle Home Cleaning) oraz **klimatyzacji, hydrauliki i elektryki** (CoolFix Home).",
    "Zaznacz **„At home”** przy każdej usłudze wykonywanej u klienta. Podczas rezerwacji klient najpierw wpisuje **„Your address”**, a potem wybiera dzień i godzinę.",
    "Klienci wybierają **„Arrival time”**, a nie pracownika. System przydziela zlecenie osobie, która jest wtedy wolna.",
    "Lista **„Home visits (next 14 days)”** pokazuje imię i nazwisko klienta, telefon, adres oraz przycisk **„Directions”**, który otwiera Mapy Google.",
    "Czas dojazdu nie jest liczony automatycznie. Dodaj go w polu **„Czas sprzątania po (minuty)”** i wpisz na stronie obszar, który obsługujesz.",
  ],
  intro: [
    "Osoby, które rezerwują sprzątanie albo serwisanta klimatyzacji, pytają o trzy rzeczy: ile to kosztuje, kiedy możesz przyjechać i czy obsługujesz moją okolicę. Strona internetowa firmy sprzątającej odpowiada na wszystkie trzy w telefonie klienta: jasne ceny, prawdziwe wolne terminy i pole na adres w rezerwacji. Spędzasz mniej czasu na rozmowach, dopytywaniu o adresy i wpisywaniu zleceń do zeszytu.",
    "W tym poradniku korzystamy z dwóch szablonów z Ho Chi Minh z biblioteki [szablonów stron](/website) VaraaAi: Sparkle Home Cleaning i CoolFix Home Technicians. Ceny w szablonach to przykłady demonstracyjne w VND, więc zastąp je własnymi. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-dla-swojego-rodzaju-pracy",
      title: "Wybierz szablon dla swojego rodzaju pracy",
      blocks: [
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Wbudowane grupy usług"],
            rows: [
              ["Sparkle Home Cleaning", "Sprzątania na godziny, generalnych porządków, prania sof i dywanów", "Regular cleaning, Deep cleaning, Sofa & carpets"],
              ["CoolFix Home", "Serwisantów klimatyzacji, hydrauliki i sprzętu AGD", "Air conditioners, Plumbing & electrics"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-don-dep-nha"), alt: "Strona główna Sparkle Home Cleaning na telefonie z dużym nagłówkiem o czystym, świeżym domu i zielonym przyciskiem rezerwacji", caption: "Szablon Sparkle Home Cleaning." } },
        { img: { ...img("trang-chu-website-sua-may-lanh"), alt: "Strona główna CoolFix Home Technicians z serwisantem w niebieskim mundurze czyszczącym klimatyzator ścienny", caption: "Szablon CoolFix Home dla serwisantów." } },
        { p: "Oba szablony mają stronę główną, cennik, oferty, sklep i rezerwację, a także trzy osoby z zespołu i sześć produktów (płyny do sprzątania i ściereczki z mikrofibry w Sparkle, filtry do klimatyzatorów, żarówki LED i filtry do wody w CoolFix). Zastąp je tym, co naprawdę sprzedajesz, albo usuń wszystkie produkty, a sklep zniknie z menu." },
      ],
    },
    {
      id: "ceny-za-godzine-lub-za-zlecenie",
      title: "Ceny: za godzinę lub za zlecenie",
      blocks: [
        { p: "Sprzątanie dobrze się sprzedaje na godziny, bo klient od razu zna koszt. Sparkle ma sprzątanie 2-godzinne (300 000 VND, 120 min), 3-godzinne (420 000 VND), pranie i składanie (150 000 VND), generalne porządki (1 200 000 VND, 300 min), sprzątanie przed wyprowadzką (1 600 000 VND) i pranie sofy (600 000 VND)." },
        { img: { ...img("bang-gia-don-nha-theo-gio"), alt: "Cennik regularnego sprzątania na telefonie: sprzątanie 2-godzinne 300 000 VND, 3-godzinne 420 000 VND, pranie i składanie 150 000 VND", caption: "Sprzątanie sprzedawane na godziny, każde z przyciskiem Book." } },
        { p: "Serwisanci sprzedają za zlecenie. CoolFix ma czyszczenie klimatyzatora za 200 000 VND na 60 minut, uzupełnienie i kontrolę czynnika za 350 000 VND, wizyty naprawcze w domu za 250 000 VND i montaż podgrzewacza wody za 400 000 VND." },
        { img: { ...img("bang-gia-ve-sinh-sua-may-lanh"), alt: "Ceny CoolFix za klimatyzację: czyszczenie 200 000 VND, uzupełnienie i kontrola czynnika 350 000 VND, naprawa w domu 250 000 VND", caption: "Prace przy klimatyzacji wyceniane za zlecenie." } },
        {
          ul: [
            "Przy naprawach cena na stronie obejmuje dojazd i robociznę. W opisie napisz, że części są dodatkowo płatne.",
            "Ustaw **czas trwania**, który obejmuje najtrudniejszy przypadek, bo inaczej zespół spóźni się na następne zlecenie.",
            "Jeśli domy bardzo różnią się wielkością, zrób osobne usługi: małe mieszkanie, dom, duży dom.",
          ],
        },
      ],
    },
    {
      id: "jak-klienci-rezerwuja-i-podaja-adres",
      title: "Jak klienci rezerwują i podają adres",
      blocks: [
        { p: "Klient dotyka **Book** przy usłudze. Strona rezerwacji usługi w domu klienta różni się od zwykłej na dwa sposoby: najpierw trzeba podać adres i nie ma wyboru pracownika." },
        {
          ol: [
            "**„Your address”**: ulica, numer, kod pocztowy, miasto. Podpowiedź pod polem mówi, żeby w razie potrzeby dopisać piętro lub kod do drzwi. Adres musi mieć od 5 do 300 znaków.",
            "**„Date”**: **„Today”**, **„Tomorrow”** albo dowolny dzień w ciągu następnych 21 dni. Pełny dzień pokazuje komunikat z prośbą, żeby klient wybrał inny.",
            "**„Arrival time”**: jeden przycisk na każdą wolną godzinę. Jeśli o 9:00 wolnych jest dwóch pracowników, nadal jest tylko jeden przycisk 9:00.",
          ],
        },
        { img: { ...img("nhap-dia-chi-dat-lich-tai-nha"), alt: "Rezerwacja sprzątania 2-godzinnego z wypełnionym polem adresu oraz sekcjami daty i godziny przyjazdu poniżej", caption: "Adres jest przed datą i godziną." } },
        { img: { ...img("chon-gio-tho-den-tong-tien"), alt: "Wybór godziny przyjazdu: zaznaczone Tomorrow i siatka godzin od 07:00 co 15 minut", caption: "Klient wybiera, kiedy przyjedzie serwisant." } },
        { p: "Po wybraniu godziny pojawia się pole **„Note (optional)”**. Klient wpisuje tu na przykład „cieknie klimatyzator w sypialni”, „mamy psa” albo „parkować można w garażu podziemnym”. Klienci, którzy nie są zalogowani, wypełniają **„Your details”**: imię i nazwisko, e-mail, telefon i hasło, a jednocześnie powstaje ich konto VaraaAi, dzięki któremu mogą zobaczyć rezerwację i ją odwołać." },
        { img: { ...img("ghi-chu-thong-tin-khach-dat-tai-nha"), alt: "Pole notatki z opisem cieknącego klimatyzatora w sypialni oraz polami imienia i nazwiska, e-maila, telefonu i hasła poniżej", caption: "Dobra notatka sprawia, że serwisant zabierze właściwe narzędzia." } },
        { p: "Na dole jest **„Total · pay when the job is done”** i przycisk **„Book a home visit”**. Wizyty domowe nie mają zadatku online." },
        { note: "Szablony demonstracyjne nie przyjmują prawdziwych rezerwacji. Możesz przejść do kroku wyboru godziny, żeby zobaczyć, co widzą klienci, ale żeby przyjmować rezerwacje, potrzebujesz własnej strony.", kind: "info", title: "Wypróbuj wersję demonstracyjną" },
      ],
    },
    {
      id: "ustawienia-wlasciciela-wlacz-at-home-i-ogladaj-wizyty-z-adre",
      title: "Ustawienia właściciela: włącz „At home” i oglądaj wizyty z adresami",
      blocks: [
        {
          ol: [
            "Utwórz usługi jak zwykle w zakładce **Usługi**.",
            "Otwórz **„At-home services”** w menu panelu. Jeśli go nie ma, przejdź do **Ustawień**, otwórz **„Booking & policies”**, znajdź **„Extra features”** i włącz **„At-home services”**.",
            "Zaznacz **„At home”** przy każdej usłudze wykonywanej u klienta. Zapisuje się od razu po zaznaczeniu.",
          ],
        },
        { p: "Firma może łączyć oba tryby: salon paznokci może zaznaczyć „At home” tylko przy usłudze „Nails at home”, a wszystkie pozostałe usługi rezerwuje się jak dotychczas z wyborem pracownika." },
        { p: "Gdy zaczną napływać rezerwacje, strona pokazuje **„Home visits (next 14 days)”**: godzinę, imię i nazwisko klienta oraz telefon, usługę, przydzielonego pracownika i adres, z przyciskiem **„Directions”** do Map Google. Adres jest też wpisany na początku notatki do rezerwacji, więc widać go w zwykłym kalendarzu." },
        { note: "System nie sprawdza, gdzie mieszka klient, i nie dolicza czasu dojazdu. Podaj na stronie głównej i w opisach usług obszary, które obsługujesz, i zadzwoń do klienta, jeśli adres jest za daleko.", kind: "warn", title: "Obszar obsługi" },
      ],
    },
    {
      id: "czas-dojazdu-zmiany-i-stali-klienci",
      title: "Czas dojazdu, zmiany i stali klienci",
      blocks: [
        { p: "Wolne godziny zależą od zmian każdego członka zespołu. Żeby zostawić czas na dojazd, otwórz usługę i wpisz minuty w polu **„Czas sprzątania po (minuty)”**, na przykład 30. Klienci nadal widzą 60 minut, ale pracownik jest zajęty o 30 minut dłużej." },
        {
          ul: [
            "Zaproponuj **kartę lojalnościową** dla stałych klientów sprzątania, na przykład dziesiąte sprzątanie gratis.",
            "Uruchom letnią **ofertę** na czyszczenie klimatyzatorów z licznikiem czasu albo **kod rabatowy** dla dotychczasowych klientów.",
            "Sprzedawaj **karty podarunkowe** na generalne porządki jako prezent na parapetówkę.",
          ],
        },
        { p: "Jak je ustawić, opisują [funkcje szablonu strony](lesson:web-tinh-nang). Jeśli klienci przynoszą pracę do ciebie, przeczytaj poradnik o [stronie warsztatu i myjni](lesson:web-sua-xe)." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom rezerwację online wizyt domowych",
    lead: "Zajmie to około 30 minut.",
    supplies: ["Twój cennik", "Obszary, które obsługujesz", "Zmiany każdego pracownika"],
    steps: [
      { name: "Utwórz stronę", text: "Wybierz Sparkle Home Cleaning albo CoolFix Home i dotknij „Use this template”." },
      { name: "Zmień ceny", text: "Zmień nazwy, ceny i czas trwania zgodnie ze swoją pracą i napisz, kiedy części są dodatkowo płatne." },
      { name: "Włącz „At home”", text: "Otwórz „At-home services” i zaznacz „At home” przy każdej usłudze wykonywanej u klienta." },
      { name: "Dodaj czas dojazdu", text: "W każdej usłudze wpisz minuty dojazdu w polu „Czas sprzątania po (minuty)”." },
      { name: "Dodaj zespół", text: "Dodaj pracowników ze zdjęciami i prawdziwymi zmianami." },
      { name: "Przetestuj", text: "Otwórz usługę w telefonie i sprawdź, czy jest pole na adres." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa firmy sprzątającej jest darmowa?", a: "Tak. Strona i rezerwacja usług w domu klienta są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Gdzie klient wpisuje adres?", a: "W polu „Your address” u góry strony rezerwacji. Bez niego przycisk rezerwacji pozostaje wyłączony." },
    { q: "Czy klienci mogą wybrać pracownika?", a: "Nie. Wybierają godzinę przyjazdu, a system przydziela wolną osobę. Kto jedzie, widzisz na liście wizyt domowych i w kalendarzu." },
    { q: "Czy mogę ograniczyć obszar obsługi?", a: "Nie automatycznie. Podaj na stronie obszary, które obsługujesz, i zadzwoń do klienta, jeśli adres jest za daleko." },
    { q: "Jak klienci płacą?", a: "Po wykonaniu zlecenia. Informuje o tym strona rezerwacji i nie pobiera się zadatku online." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-sua-xe", "web-tri-lieu"],
};

export default article;
