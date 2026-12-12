import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thu-cung/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-salonu-groomerskiego",
  lesson: "web-thu-cung",
  category: "website",
  title: "Strona internetowa salonu groomerskiego, gabinetu weterynaryjnego, hotelu dla zwierząt lub szkoły dla psów: wizyty pielęgnacyjne i noclegi",
  metaTitle: "Strona internetowa salonu groomerskiego z rezerwacją online",
  metaDescription:
    "Jak zbudować stronę salonu groomerskiego, weterynarza lub hotelu dla zwierząt z szablonu: ceny według wagi, rezerwacja online i noclegi z limitem.",
  keyword: "strona internetowa salonu groomerskiego",
  keywords: [
    "strona internetowa hotelu dla zwierząt",
    "rezerwacja groomera online",
    "strona internetowa gabinetu weterynaryjnego",
    "nocleg dla psa i kota",
    "strona internetowa szkoły dla psów",
    "program do zarządzania sklepem zoologicznym",
  ],
  excerpt: "Pięć szablonów dla branży zwierzęcej: Happy Paws Pet Spa, Kind Paws Vet, Cozy Tails Pet Hotel, Good Boy Dog School i Paw Market. Jak ustalić ceny według wagi i włączyć „Pet hotel”, żeby przyjmować noclegi z określoną liczbą miejsc.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-spa-thu-cung-happy-paws", 1200, 675),
    alt: "Strona główna Happy Paws Pet Spa na laptopie w kolorach kremowym i pomarańczowym, ze zdjęciami psów i kotów oraz przyciskiem rezerwacji spa",
  },
  takeaways: [
    "Są szablony dla **salonów groomerskich**, **gabinetów weterynaryjnych**, **hoteli dla zwierząt**, **szkół dla psów** i **sklepów zoologicznych**.",
    "Podziel ceny kąpieli i strzyżenia według **wagi** i **rasy**, bo duży pies wymaga znacznie więcej czasu niż mały.",
    "Przy noclegach włącz **„Pet hotel”**: klienci wybierają liczbę zwierząt w polu **„Pets”**, datę **„Drop-off”** i datę **„Pick-up”**. Cena dotyczy jednego zwierzęcia za jedną noc.",
    "Na każdą noc obowiązuje maksymalna liczba zwierząt. Gdy noc jest pełna, klienci nie mogą jej wybrać, więc nigdy nie przyjmiesz więcej zwierząt, niż masz miejsca.",
    "Właściciele wypełniają pole **„About your pet”** z imieniem, rasą, wiekiem, karmą i lekami, żeby można było to przeczytać, zanim zwierzę przyjedzie.",
  ],
  intro: [
    "Właściciele psów i kotów traktują swoich pupili jak rodzinę. Zanim komuś powierzą zwierzę, uważnie oglądają zdjęcia, ceny i sposób opieki. Strona internetowa salonu groomerskiego z jasnymi cenami według wagi, prawdziwymi zdjęciami i rezerwacją online uspokaja klientów, a tobie mówi z wyprzedzeniem, ile zwierząt przyjdzie dziś i jak duże one będą.",
    "W tym poradniku korzystamy z szablonów z biblioteki [szablonów stron](/website) VaraaAi: Happy Paws Pet Spa i Kind Paws Vet w Ho Chi Minh oraz Cozy Tails Pet Hotel, Good Boy Dog School i Paw Market w Hanoi. Ceny w szablonach to przykłady demonstracyjne w VND, więc zastąp je własnymi. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-dla-swojej-uslugi",
      title: "Wybierz szablon dla swojej usługi",
      blocks: [
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Wbudowane grupy usług"],
            rows: [
              ["Happy Paws Pet Spa", "Salonów dla zwierząt, kąpieli, strzyżenia", "Bath & brush, Grooming, Extras"],
              ["Kind Paws Vet", "Gabinetów weterynaryjnych", "Check-ups & vaccinations, Care & treatment"],
              ["Cozy Tails Pet Hotel", "Hoteli dla zwierząt, żłobków dla psów", "Stays, Care & bath"],
              ["Good Boy Dog School", "Szkół szkolenia psów", "Group classes, Private training"],
              ["Paw Market", "Sklepów zoologicznych z kącikiem groomerskim", "Spa & grooming, plus a shop"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa-thu-cung"), alt: "Strona główna Happy Paws Pet Spa na telefonie z nagłówkiem o świeżych, puszystych i szczęśliwych zwierzakach i przyciskiem rezerwacji spa", caption: "Szablon Happy Paws Pet Spa." } },
        { img: { ...img("trang-chu-website-phong-kham-thu-y"), alt: "Strona główna Kind Paws Vet ze zdjęciem weterynarza przytulającego złotowłosego psa", caption: "Szablon Kind Paws dla gabinetów weterynaryjnych." } },
        { p: "Zmień nagłówek na stronie głównej, żeby mówił do właścicieli z twojej okolicy, i zostaw krótki, jasny główny przycisk, na przykład „Book a grooming” albo „Book a check-up”." },
      ],
    },
    {
      id: "cennik-salonu-groomerskiego-podziel-go-wedlug-wagi-i-rasy",
      title: "Cennik salonu groomerskiego: podziel go według wagi i rasy",
      blocks: [
        { p: "Kąpiel psa o wadze 5 kg i psa o wadze 25 kg to dwie zupełnie różne prace. Szablon Happy Paws rozdziela je tak:" },
        {
          table: {
            head: ["Usługa", "Cena", "Czas"],
            rows: [
              ["Small dog bath (under 10 kg)", "250 000 VND", "60 min"],
              ["Large dog bath (over 10 kg)", "400 000 VND", "90 min"],
              ["Cat bath & brush", "300 000 VND", "60 min"],
              ["Full groom, small dog", "450 000 VND", "120 min"],
              ["Breed-specific cut", "600 000 VND", "150 min"],
              ["Nail trim", "60 000 VND", "15 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-tam-cat-tia-long"), alt: "Cennik salonu dla zwierząt z kąpielą małego psa poniżej 10 kg za 250 000 VND, kąpielą dużego psa za 400 000 VND oraz rozczesywaniem i usuwaniem podszerstka za 300 000 VND", caption: "Ceny kąpieli podzielone według wagi." } },
        {
          ul: [
            "Ustaw **czas** dla największego zwierzęcia w każdej grupie, żeby twój dzień nie był zbyt napięty.",
            "Małe usługi, jak przycinanie pazurów i czyszczenie zębów, umieść w grupie dodatków. Klienci dodają je przy rezerwacji kąpieli.",
            "Szablon ma też krótki zabieg na start dla szczeniąt, 30 minut za 150 000 VND: młode psy przyzwyczajają się do dźwięku suszarki przed pierwszą prawdziwą kąpielą.",
            "Dodaj groomerów w zakładce **Personel**, żeby klienci mogli wybrać osobę, którą ich zwierzę już zna.",
          ],
        },
        { p: "Gabinet weterynaryjny dzieli listę na badania kontrolne i szczepienia (badanie ogólne za 200 000 VND, pakiet dla szczeniąt i kociąt, coroczne szczepienia) oraz opiekę i leczenie (skaling zębów, kontrola skóry i uszu, badania kontrolne starszych zwierząt). Ustalanie cen i wybór weterynarza przez klientów działa tak samo jak w poradniku o [stronie przychodni](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "noclegi-wlacz-pet-hotel",
      title: "Noclegi: włącz „Pet hotel”",
      blocks: [
        { p: "Nocleg nie przypomina wizyty o określonej godzinie. Klient wybiera zakres dat, a na każdą noc masz tylko określoną liczbę kojców lub pokoi. Oto jak to ustawić:" },
        {
          ol: [
            "Przejdź do **Ustawień**, otwórz **„Booking & policies”**, znajdź **„Extra features”** i włącz **„Pet hotel”**.",
            "Otwórz **„Pet hotel”** w menu panelu. Zaznacz **„Stay”** przy usłudze, której używasz do noclegów.",
            "Wpisz **„Pets per night”**, na przykład 8. Cena usługi to cena za jedno zwierzę za jedną noc, pokazana jako **„/ pet / night”**. Dotknij **„Zapisz”**.",
          ],
        },
        { p: "Klient otwiera usługę, wybiera liczbę zwierząt w polu **„Pets”**, a potem datę **„Drop-off”** i datę **„Pick-up”**. Przy każdym dniu widać, ile miejsc zostało, na przykład **„8 left”**, a dzień bez miejsc ma napis **„Full”**. Kwota łączna jest wyliczona za klienta jako liczba zwierząt razy liczba nocy i ma dopisek **„Total · pay on site”**. Przyjęcie i odbiór są domyślnie około 12:00 albo o godzinie uzgodnionej z tobą przez właściciela." },
        { img: { ...img("chon-ngay-gui-don-thu-cung"), alt: "Krok noclegu zwierzęcia z wyborem 1, 2 lub 3 zwierząt i kalendarzem przyjęcia z 8 wolnymi miejscami każdego dnia", caption: "Najpierw liczba zwierząt, potem daty." } },
        { p: "Klient wypełnia **„About your pet (name, breed, age, food, medicine…)”** i dotyka **„Book the stay”**. W **„Pet hotel”** widok **„On this day”** pokazuje, które zwierzęta dziś **„Arriving”**, które **„Staying”** i które **„Going home”**." },
        { img: { ...img("trang-chu-website-khach-san-thu-cung"), alt: "Strona główna Cozy Tails Pet Hotel z nagłówkiem, że twoje zwierzę też ma wakacje, gdy ty podróżujesz, i przyciskiem rezerwacji pokoju", caption: "Szablon Cozy Tails Pet Hotel." } },
        { note: "W okresach największych świąt właściciele rezerwują noclegi bardzo wcześnie. Przypomnij im na stronie głównej lub w mediach społecznościowych, żeby rezerwowali z wyprzedzeniem, i zastanów się nad zwiększeniem liczby zwierząt na noc, jeśli masz dodatkowe osoby do opieki.", kind: "tip", title: "Okres największego ruchu" },
      ],
    },
    {
      id: "szkolenie-psow-i-sposoby-na-powroty-klientow",
      title: "Szkolenie psów i sposoby na powroty klientów",
      blocks: [
        { p: "Szablon **Good Boy** ma zajęcia grupowe (przedszkole dla szczeniąt, codzienne posłuszeństwo, agility) i szkolenie indywidualne (sesja indywidualna za 600 000 VND, konsultacja behawioralna za 900 000 VND). Jeśli zajęcia grupowe odbywają się według stałego grafiku, włącz **„Group classes”**, żeby ograniczyć liczbę miejsc, jak wyjaśnia poradnik o [stronie dla siłowni i jogi](lesson:web-gym-yoga)." },
        { img: { ...img("trang-chu-website-huan-luyen-cho"), alt: "Strona główna Good Boy Dog School z nagłówkiem o szczęśliwych psach i szczęśliwych właścicielach i pomarańczowym przyciskiem rezerwacji zajęć", caption: "Szablon Good Boy dla szkół szkolenia psów." } },
        {
          ul: [
            "**Karta lojalnościowa**: po 10 kąpielach następna jest gratis.",
            "**Sklep**: sprzedawaj karmę, szampon i zabawki bezpośrednio na stronie. Sklep pojawia się dopiero po dodaniu produktów.",
            "**Karta podarunkowa** na pakiet 5 kąpieli dla stałych klientów.",
            "E-maile z przypomnieniem przed każdą wizytą sprawiają, że mniej klientów zapomina przyjść.",
          ],
        },
        { p: "Jak ustawić karty lojalnościowe, sklep i karty podarunkowe, wyjaśnia poradnik o [funkcjach szablonu strony](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom rezerwację online dla swojej firmy zwierzęcej",
    lead: "Zajmie to około 30 minut.",
    supplies: ["Cennik podzielony według wagi", "Liczba zwierząt, które możesz przyjąć na nocleg każdej nocy", "Prawdziwe zdjęcia zwierząt, którymi się opiekujesz"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz szablon odpowiedni dla twojej firmy: spa, weterynarz, hotel dla zwierząt lub szkolenie psów, a potem dotknij „Use this template”." },
      { name: "Zmień cennik", text: "Podziel ceny według wagi i rasy oraz ustaw odpowiedni czas dla każdej usługi." },
      { name: "Dodaj personel", text: "Przejdź do zakładki Personel i dodaj groomerów lub weterynarzy ze zdjęciem i zmianami." },
      { name: "Włącz „Pet hotel”", text: "Jeśli przyjmujesz noclegi: przejdź do Ustawień, „Booking & policies”, „Extra features”. Zaznacz „Stay” i wpisz liczbę zwierząt na noc." },
      { name: "Zmień zdjęcia", text: "Użyj prawdziwych zdjęć zwierząt po kąpieli lub strzyżeniu." },
      { name: "Zrób próbną rezerwację", text: "Z innego telefonu zarezerwuj jedną kąpiel i jeden nocleg na 2 noce." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa salonu groomerskiego jest darmowa?", a: "Tak. Strona, rezerwacja i noclegi są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Jak wycenia się noclegi?", a: "Cena usługi dotyczy jednego zwierzęcia za jedną noc. Kwota łączna to liczba zwierząt razy liczba nocy, wyliczona za klienta i płatna na miejscu." },
    { q: "Czy mogę mieć więcej zwierząt niż kojców?", a: "Nie. Gdy noc osiągnie ustaloną przez ciebie liczbę zwierząt, pokazuje się jako pełna i klienci nie mogą jej wybrać." },
    { q: "Czy klient może zostawić na nocleg dwa zwierzęta naraz?", a: "Tak. Klient wybiera liczbę zwierząt, o ile w każdą noc pobytu jest jeszcze dość miejsc." },
    { q: "Skąd mam wiedzieć, co zwierzę je i na co jest uczulone?", a: "Właściciel wpisuje to podczas rezerwacji w polu „About your pet”: imię, rasę, wiek, karmę i leki. Czytasz to przed przyjazdem zwierzęcia." },
    { q: "Który szablon pasuje do gabinetu weterynaryjnego?", a: "Szablon Kind Paws Vet z grupami badań kontrolnych, szczepień i leczenia. Klienci wybierają weterynarza podczas rezerwacji." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
