import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-dla-agencji-nieruchomosci",
  lesson: "web-moi-gioi",
  category: "website",
  title: "Strona internetowa dla agencji nieruchomości: strony dla kupujących, baza ofert, rozdzielanie leadów i prowizje w jednym systemie",
  metaTitle: "Strona internetowa dla agencji nieruchomości z bazą ofert",
  metaDescription:
    "Szablon strony agencji nieruchomości VaraaAi: klienci szukają domów i umawiają oglądanie, a zespół dodaje oferty, rozdziela leady i śledzi prowizje.",
  keyword: "strona internetowa dla agencji nieruchomości",
  keywords: [
    "program dla biura nieruchomości",
    "strona internetowa biura nieruchomości",
    "darmowy szablon strony agencji nieruchomości",
    "strona z ofertami mieszkań i domów",
    "wyszukiwarka nieruchomości na stronie",
    "strona agencji nieruchomości",
  ],
  excerpt: "Jedna strona dla osób, które chcą kupić lub wynająć, i jedna przestrzeń robocza dla dyrektora, liderów zespołów i agentów sprzedaży. Poradnik obejmuje obie strony i to, jak założyć własną firmę.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("chuyen-vien-moi-gioi-dan-khach-xem-can-ho", 1200, 675),
    alt: "Agent nieruchomości oprowadzający młodą parę po mieszkaniu z dużymi przeszklonymi oknami z widokiem na miasto",
  },
  takeaways: [
    "Strona internetowa dla agencji nieruchomości ma tu **dwie strony**: podstrony, na których klienci szukają domu, oraz **„Staff area”** do zarządzania ofertami, leadami i pieniędzmi.",
    "Klienci filtrują według **zakupu lub wynajmu, typu domu, dzielnicy, ceny i liczby sypialni**, oglądają zdjęcia i szczegóły, liczą kredyt i zostawiają numer, żeby **umówić oglądanie**.",
    "Dokładny numer domu **nigdy nie jest pokazywany publicznie**. Klienci widzą tylko okolicę, dopóki nie umówią oglądania.",
    "Są trzy role: **„Director”, „Team leader” i „Sales agent”**. Każda widzi i robi co innego.",
    "Demo **An Cu Realty** ma 20 przykładowych domów i możesz wypróbować każdą rolę bez rejestracji.",
  ],
  intro: [
    "Strona internetowa dla agencji nieruchomości jest często tylko miejscem na ogłoszenia. Oferty leżą w pliku Excel, leady w Zalo każdego agenta, a prowizję liczy się ręcznie pod koniec miesiąca. Szablon strony biura pośrednictwa VaraaAi zbiera to wszystko w jednym miejscu: klienci oglądają domy na stronie, a zespół dodaje oferty, dzwoni do właścicieli, prowadzi leady i sprawdza swoją prowizję w telefonie.",
    "Ten poradnik pokazuje cały system na przykładzie demo An Cu Realty, wymyślonego biura pośrednictwa w Ho Chi Minh. Dwa kolejne poradniki wchodzą głębiej w [dodawanie ofert i zarządzanie bazą](lesson:web-moi-gioi-nhap-can) oraz [rozdzielanie leadów i prowizje](lesson:web-moi-gioi-hoa-hong).",
  ],
  sections: [
    {
      id: "obejrzyj-demo-an-cu-realty",
      title: "Obejrzyj demo An Cu Realty",
      blocks: [
        { p: "Wejdź na stronę [Website](/website), otwórz grupę **„Services & Education”** i wybierz **„Real Estate Agencies”**. Karta szablonu An Cu Realty ma trzy przyciski: **„View site”** otwiera strony dla klientów, **„Try the back office”** otwiera „Staff area”, a **„Use this template”** tworzy twoją własną firmę." },
        { img: { ...img("the-mau-moi-gioi"), alt: "Karta szablonu An Cu Realty w bibliotece stron z obrazem strony głównej i przyciskami do obejrzenia strony, wypróbowania zaplecza i użycia szablonu", caption: "Karta szablonu biura pośrednictwa w bibliotece stron." } },
        { p: "Demo możesz też otworzyć bezpośrednio pod adresem [varaaai.com/estate/agency/an-cu-realty](/estate/agency/an-cu-realty). Żółty pasek na górze przypomina, że to strona przykładowa: nazwiska i numery telefonów nie są prawdziwe, a dane resetują się co 6 godzin. Śmiało wypróbuj każdy przycisk." },
      ],
    },
    {
      id: "strona-klienta-wyszukiwanie-domow-szeregowych-i-mieszkan",
      title: "Strona klienta: wyszukiwanie domów szeregowych i mieszkań",
      blocks: [
        { p: "Strona główna otwiera się dużym zdjęciem, hasłem firmy i wyszukiwarką. Klienci wybierają **„Buy”** lub **„Rent”**, a potem filtrują według:" },
        {
          ul: [
            "**„Type”**: dom szeregowy lub mieszkanie.",
            "**„District”**: dzielnice, w których firma ma oferty.",
            "**„Price”**: przedziały ceny sprzedaży lub miesięcznego czynszu.",
            "**„Bedrooms”**.",
          ],
        },
        { img: { ...img("web-moi-gioi-trang-chu"), alt: "Strona główna serwisu biura An Cu Realty ze zdjęciem miasta, nagłówkiem o domach szeregowych i mieszkaniach ze sprawdzonymi dokumentami oraz wyszukiwarką „Buy” lub „Rent”", caption: "Wyszukiwarka jest tuż na górze strony głównej." } },
        { p: "Gdy klienci klikną **„Search”**, widzą listę pasujących domów. Każda karta ma zdjęcie, cenę, status, na przykład **„For sale”**, typ, dzielnicę, kod oferty, powierzchnię oraz liczbę sypialni, łazienek i pięter. Pod wyszukiwarką są **„Featured homes”**, **„Just listed”** i powody, dla których warto kupować przez biuro." },
        { img: { ...img("web-moi-gioi-tim-can"), alt: "Wyniki wyszukiwania z 2 pasującymi domami, każdy ze zdjęciem domu szeregowego, ceną 9,8 mld i 23,5 mld VND, kodem oferty, powierzchnią i liczbą pokoi", caption: "Wyniki wyszukiwania: zdjęcie, cena, kod oferty i główne dane." } },
      ],
    },
    {
      id: "strona-kazdego-domu-zdjecia-szczegoly-kalkulator-kredytu-i-u",
      title: "Strona każdego domu: zdjęcia, szczegóły, kalkulator kredytu i umówienie oglądania",
      blocks: [
        { p: "Gdy klienci klikną dom, widzą zdjęcia do przesuwania, kod oferty, nagłówek, ulicę i dzielnicę, cenę, a potem tabelę szczegółów: powierzchnia, piętra, sypialnie, łazienki, orientacja, front, uliczka lub droga oraz **dokumenty** (własny „pink book”, wspólny tytuł, umowa sprzedaży, obciążenie hipoteczne)." },
        { img: { ...img("web-moi-gioi-chi-tiet-can"), alt: "Strona szczegółów oferty AC101, czteropiętrowego domu szeregowego przy uliczce dla samochodów, ze zdjęciami, ceną 9,8 mld VND, powierzchnią 72 metrów kwadratowych i przyciskami „Call now” i „Book a viewing”", caption: "Strona jednego domu: zdjęcia, cena, szczegóły i dwa przyciski, które zostają na dole ekranu." } },
        { p: "Dokładny numer domu nie jest pokazywany. Klienci widzą tylko ulicę, rejon, dzielnicę i mapę okolicy. Dzięki temu nie mogą pójść prosto do właściciela z pominięciem biura." },
        { p: "Niżej jest **kalkulator kredytu**: klienci przesuwają suwaki procentu kredytu, liczby lat i oprocentowania, żeby zobaczyć pierwszą miesięczną ratę. Na dole strony jest formularz **„Book a viewing”**: klienci zostawiają imię i numer telefonu, a zgłoszenie trafia prosto do agenta razem z kodem oglądanego domu." },
        { img: { ...img("web-moi-gioi-hen-xem-nha"), alt: "Kalkulator kredytu z pierwszą miesięczną ratą około 82,9 mln VND i formularz „Book a viewing” z polami na imię, telefon i potrzeby oraz przyciskiem wysyłania", caption: "Kalkulator kredytu i formularz umówienia oglądania." } },
        { note: "Przycisk **„Call now”** dzwoni na infolinię firmy, nie na numer właściciela. Każdy klient przechodzi przez biuro.", kind: "info" },
      ],
    },
    {
      id: "staff-area-i-trzy-role",
      title: "„Staff area” i trzy role",
      blocks: [
        { p: "Na dole strony głównej jest link **„Staff area”**. W demo wybierasz jedną z sześciu osób, żeby zobaczyć system tak, jak ona go widzi. W prawdziwej firmie każdy członek zespołu loguje się własnym kontem VaraaAi." },
        { img: { ...img("web-moi-gioi-chon-vai-tro"), alt: "Ekran „Try as” z listą: dyrektor Tran Minh Quan, lider zespołu Le Thu Ha i czterech agentów sprzedaży, którzy albo pozyskują oferty, albo sprzedają kupującym", caption: "Demo: wybierz osobę, żeby wypróbować jej rolę." } },
        {
          table: {
            head: ["Rola", "Co może robić"],
            rows: [
              ["„Director”", "Zatwierdzać oferty, zamykać transakcje, wypłacać prowizje, zmieniać podział i premie, dodawać pracowników lub ich dezaktywować"],
              ["„Team leader”", "Zatwierdzać nowe oferty, przypisywać leady innym osobom, widzieć całą bazę ofert zespołu"],
              ["„Sales agent”", "Dodawać nowe oferty, dzwonić do właścicieli, prowadzić przydzielone leady, widzieć własną prowizję"],
            ],
          },
        },
        { p: "„Staff area” ma takie karty: **„Today”** (rzeczy do zrobienia teraz), **„Stock”**, **„Add home”**, **„Review”** (dla menedżerów), **„Leads”**, **„Commission”** i **„Ustawienia”** (dla dyrektora)." },
      ],
    },
    {
      id: "utworz-strone-internetowa-dla-agencji-nieruchomosci-dla-wlas",
      title: "Utwórz stronę internetową dla agencji nieruchomości dla własnej firmy",
      blocks: [
        {
          ol: [
            "Zaloguj się lub załóż konto VaraaAi.",
            "W bibliotece stron na karcie An Cu Realty kliknij **„Use this template”**.",
            "Wpisz **„Firm / office name”**, **„Hotline”** i **„City”**, potem kliknij **„Create site”**.",
            "Trafiasz do „Staff area” jako **„Director”**. Strona dla klientów ma już własny adres oparty na nazwie twojej firmy.",
            "Wejdź w **„Ustawienia”**, dodaj pracowników i wyślij im link zapraszający przez Zalo. Jak to zrobić, opisuje poradnik o [rozdzielaniu leadów i prowizjach](lesson:web-moi-gioi-hoa-hong).",
            "Twój zespół zaczyna [dodawać pierwszą ofertę](lesson:web-moi-gioi-nhap-can) prosto w telefonach.",
          ],
        },
        { p: "Strona jest darmowa. Nowe firmy dostają 30-dniowy okres próbny Pro, a na górze „Staff area” widać, ile dni zostało. Każde konto może utworzyć jedną firmę." },
        { note: "Dodaj kilka prawdziwych domów i zatwierdź je, zanim wyślesz klientom link do strony. Pusta strona sprawia, że klienci tracą zaufanie.", kind: "tip", title: "Miej oferty, zanim zaczniesz reklamę" },
      ],
    },
  ],
  howTo: {
    title: "Wypróbuj cały system na demo w 10 minut",
    steps: [
      { name: "Otwórz stronę klienta", text: "Wejdź na varaaai.com/estate/agency/an-cu-realty, wybierz „Buy” i „Townhouse”, potem kliknij „Search”." },
      { name: "Umów oglądanie jednego domu", text: "Otwórz ofertę AC101, przewiń do formularza „Book a viewing” i wpisz testowe imię i numer telefonu." },
      { name: "Wejdź do „Staff area”", text: "Kliknij „Staff area” na dole strony i wybierz „Sales agent”." },
      { name: "Znajdź właśnie zostawiony lead", text: "W karcie „Today” lub „Leads” zgłoszenie, które właśnie wysłano, zostało już przydzielone agentowi." },
      { name: "Przełącz na „Director”", text: "Kliknij „Switch role”, wybierz „Director” i obejrzyj karty „Commission” i „Ustawienia”." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa dla agencji nieruchomości jest darmowa?", a: "Strona jest darmowa. Nowe firmy dostają 30-dniowy okres próbny Pro." },
    { q: "Czy klienci widzą numer telefonu właściciela?", a: "Nie. Klienci widzą tylko infolinię firmy i okolicę domu, bez dokładnego numeru domu i numeru właściciela." },
    { q: "Czy mogę dodawać domy na wynajem?", a: "Tak. Każda oferta ma ustawione „Buy” lub „Rent”. Domy na wynajem pokazują miesięczny czynsz." },
    { q: "Ilu pracowników może mieć firma?", a: "Dyrektor może dodać tylu pracowników, ilu potrzeba, i przypisać ich do zespołów z liderem." },
    { q: "Czy inne osoby widzą dane demo?", a: "Demo to wspólna, wymyślona firma. Każdy może ją wypróbować, a dane resetują się po 6 godzinach. Firma, którą utworzysz, jest tylko twoja." },
    { q: "Czy strona jest dostępna w trzech językach?", a: "Tak. Klienci i pracownicy przełączają się między wietnamskim, angielskim i fińskim przyciskiem na górze." },
  ],
  related: ["web-moi-gioi-nhap-can", "web-moi-gioi-hoa-hong", "web-chon-mau"],
};

export default article;
