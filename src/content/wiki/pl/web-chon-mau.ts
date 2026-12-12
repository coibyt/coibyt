import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-chon-mau/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "darmowe-szablony-stron-internetowych",
  lesson: "web-chon-mau",
  category: "website",
  title: "Darmowe szablony stron internetowych: wybierz szablon i miej własną stronę w 5 minut, krok po kroku na telefonie",
  metaTitle: "Darmowe szablony stron internetowych: strona w 5 minut",
  metaDescription:
    "Jak wybrać darmowy szablon strony w VaraaAi: filtr branż, demo na żywo, „Use this template”, nazwa salonu i e-mail. Twoja strona działa od razu.",
  keyword: "darmowe szablony stron internetowych",
  keywords: [
    "darmowe szablony stron www",
    "darmowa strona internetowa",
    "darmowe szablony do tworzenia stron internetowych",
    "darmowa strona internetowa sklep",
    "darmowa strona internetowa z własną domeną",
    "strona internetowa dla małej firmy bez programowania",
  ],
  excerpt: "Otwórz bibliotekę, wybierz branżę, wypróbuj demo na żywo, kliknij „Use this template” i wpisz nazwę firmy oraz e-mail. Twoja strona działa od razu, z 30-dniowym okresem próbnym Pro.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-mau-lam-dep-aurelia-tren-may-tinh", 1200, 675),
    alt: "Strona główna szablonu strony Aurelia Beauty na laptopie: eleganckie zdjęcie salonu, nazwa salonu i przycisk rezerwacji",
  },
  takeaways: [
    "Biblioteka na stronie [Website](/website) ma około 50 szablonów, podzielonych według branży i rynku: **„Vietnam”** lub **„Europe”**.",
    "Każdy szablon to działająca strona: kliknij **„View website”**, żeby jak prawdziwy klient przetestować rezerwację, przejrzeć usługi, sklep i oferty.",
    "Kliknij **„Use this template”**, wpisz nazwę salonu, e-mail i hasło, a strona powstanie od razu, z twoją nazwą w miejscu nazwy szablonu.",
    "Strona jest **darmowa na stałe**. Nowe strony dostają 30-dniowy okres próbny Pro, bez karty płatniczej.",
    "Potem zmieniasz teksty, zdjęcia, usługi i ceny prosto w telefonie, bez kodu.",
  ],
  intro: [
    "Wielu właścicieli małych firm potrzebuje strony, na której klienci zobaczą usługi i zarezerwują wizytę, ale odkładają to na później, bo projektant strony kosztuje, a każda zmiana ceny oznacza prośbę o pomoc. Darmowe szablony stron internetowych VaraaAi rozwiązują ten problem: wybierasz szablon, w którym są już teksty, zdjęcia, usługi i produkty, i zmieniasz tylko to, co dotyczy twojej firmy.",
    "Ten poradnik prowadzi przez każdy krok, od otwarcia biblioteki szablonów do chwili, gdy twoja strona działa, ze zrzutami ekranu z telefonu. Całość zajmuje około 5 minut.",
  ],
  sections: [
    {
      id: "czym-jest-szablon-strony-i-czym-rozni-sie-od-budowania-od-ze",
      title: "Czym jest szablon strony i czym różni się od budowania od zera",
      blocks: [
        { p: "Szablon strony w VaraaAi to kompletna przykładowa firma: strona główna, lista usług z cenami i czasem trwania, zdjęcia wnętrza, zespół, opinie, sklep z produktami, strona z ofertami i przycisk rezerwacji. Gdy użyjesz szablonu, to wszystko kopiuje się na twoje konto, a nazwa szablonu zmienia się na nazwę firmy, którą wpiszesz." },
        { p: "Budując stronę od zera, musisz zaplanować układ, znaleźć zdjęcia, napisać każde zdanie wstępu i wpisać usługi jedna po drugiej. Przy szablonie zaczynasz od strony, która już dobrze wygląda i działa, i poprawiasz ją po trochu. Większości właścicieli wystarczy zmienić nazwę, kilka zdjęć, ceny usług i numer telefonu, zanim wyślą klientom link." },
        {
          table: {
            head: ["", "Budowanie od zera", "Szablon strony"],
            rows: [
              ["Czas do uruchomienia strony", "Od kilku dni do kilku tygodni", "Około 5 minut"],
              ["Zdjęcia i teksty", "Musisz je znaleźć i napisać", "Są już gotowe, z czasem wymieniasz je na własne"],
              ["Rezerwacje online", "Trzeba dodać osobne narzędzie", "Wbudowane w szablon"],
              ["Sklep, oferty, opinie", "Często za dodatkową opłatą", "Wbudowane, za darmo"],
              ["Zmiany później", "Zlecasz je projektantowi strony", "Zmieniasz je samodzielnie w telefonie"],
            ],
          },
        },
        { note: "Szablon strony to nie szkic do obejrzenia. Każdy szablon jest działającą stroną, więc to, co widzisz po kliknięciu „View website”, dokładnie to zobaczą twoi klienci.", kind: "info", title: "Wypróbować znaczy użyć" },
      ],
    },
    {
      id: "otworz-biblioteke-szablonow-stron-i-wybierz-rynek",
      title: "Otwórz bibliotekę szablonów stron i wybierz rynek",
      blocks: [
        { p: "Wejdź na stronę [Website](/website) w serwisie varaaai.com i przewiń w dół do **„Website templates”**. Na górze są dwa przyciski: **„Vietnam”** i **„Europe”**. Szablony z rynku „Vietnam” mają ceny w dongach wietnamskich i teksty po wietnamsku. Szablony z rynku „Europe” mają ceny w euro i teksty po angielsku lub fińsku." },
        { img: { ...img("thu-vien-mau-website"), alt: "Biblioteka szablonów na telefonie z dwoma przyciskami rynków, przyciskiem „All” i trzema grupami branż (wersja wietnamska)", caption: "Biblioteka szablonów: na górze wybierasz rynek, potem filtrujesz według grupy branż." } },
        { p: "Strona sama dobiera rynek na podstawie twojej lokalizacji, ale możesz go zmienić w każdej chwili. Jeśli twoja firma działa w Europie, wybierz szablony „Europe”, żeby ceny i teksty od początku były właściwe i żeby było mniej do zmiany." },
      ],
    },
    {
      id: "filtruj-szablony-wedlug-branzy-uroda-gastronomia-uslugi-nier",
      title: "Filtruj szablony według branży: uroda, gastronomia, usługi, nieruchomości",
      blocks: [
        { p: "Pod dwoma przyciskami rynków są przyciski filtrów. **„All”** pokazuje wszystkie szablony, pogrupowane według branż. Pozostałe trzy przyciski otwierają szczegółową listę branż:" },
        {
          ul: [
            "**„Beauty & Health”**: paznokcie, fryzjerstwo, rzęsy, spa, kliniki medycyny estetycznej, opieka zdrowotna, siłownie, opieka nad zwierzętami.",
            "**„Food & Leisure”**: restauracje, kawiarnie, karaoke, boiska sportowe, warsztaty, fotografia, moda i suknie ślubne.",
            "**„Services & Education”**: studia za granicą i doradztwo, szkoły językowe, naprawa samochodów i telefonów, usługi domowe, nieruchomości i agencje mieszkaniowe.",
          ],
        },
        { img: { ...img("loc-mau-theo-nganh"), alt: "Otwarte menu „Services & Education” z listą branż, takich jak doradztwo, edukacja, motoryzacja, usługi domowe i agencje nieruchomości, wraz z liczbą szablonów", caption: "Przy każdej branży po prawej widać liczbę szablonów. Branże bez szablonu mają napis „Coming soon”." } },
        { p: "Branża, która nie ma jeszcze własnego szablonu, jest oznaczona **„Coming soon”**. Na razie wybierz szablon najbardziej zbliżony i zmień teksty, zdjęcia i usługi. Na przykład head spa może użyć szablonu spa, a firma naprawiająca klimatyzację szablonu usług domowych." },
      ],
    },
    {
      id: "wyprobuj-demo-na-zywo-zanim-wybierzesz",
      title: "Wypróbuj demo na żywo, zanim wybierzesz",
      blocks: [
        { p: "Każda karta szablonu ma obraz strony głównej w ramce przeglądarki i trzy przyciski. **„View website”** otwiera przykładową stronę w nowej karcie. Możesz wszystko wypróbować tak jak prawdziwy klient: przeglądać usługi, wybrać termin rezerwacji, dodać produkt do koszyka, otworzyć stronę z ofertami. Zamówienia i rezerwacje w szablonie to dane testowe, więc nikogo nie niepokoisz." },
        { p: "**„See details”** otwiera stronę z opisem szablonu: zrzuty ekranu podstron, informację, jakim firmom szablon odpowiada, jakie ma podstrony, i opinie osób, które go oglądały. Na tej stronie jest też duży przycisk **„View live demo”** i przycisk **„Use this template”**." },
        { img: { ...img("trang-mo-ta-mau-website"), alt: "Strona opisu szablonu Flutter Lash Studio ze stroną pokazaną na telefonie i laptopie, paskiem zrzutów ekranu demo i przyciskiem demo na żywo", caption: "Strona szczegółów szablonu: zrzuty ekranu podstron, przycisk otwierający demo na żywo i przycisk użycia szablonu." } },
        { note: "Otwórz szablon na własnym telefonie. Większość klientów ogląda strony i rezerwuje wizyty w telefonie, więc szablon, który dobrze wygląda i łatwo go obsługiwać kciukiem, to ten, który pasuje do twojej firmy.", kind: "tip", title: "Obejrzyj go na telefonie" },
      ],
    },
    {
      id: "kliknij-use-this-template-zeby-utworzyc-strone",
      title: "Kliknij „Use this template”, żeby utworzyć stronę",
      blocks: [
        { p: "Gdy znajdziesz szablon, który ci się podoba, kliknij **„Use this template”**. Od dołu ekranu wysunie się mały panel z następującymi polami:" },
        {
          ul: [
            "**„Salon name”**: nazwa, która zastąpi nazwę szablonu w całej stronie, na przykład Lily Nail & Spa.",
            "**„Email”** i **„Password (at least 8 characters)”**: tworzą konto do zarządzania stroną. Jeśli masz już firmę w VaraaAi i po zalogowaniu otwierasz panel, nie pyta on o nazwę, e-mail ani hasło: szablon zostaje zastosowany do firmy, którą już masz.",
            "**„Gift code (if you have one)”**: kod z reklamy VaraaAi, który daje plan Pro za darmo na dłużej. Jeśli nie masz kodu, zostaw pole puste.",
          ],
        },
        { img: { ...img("bang-dung-mau-website"), alt: "Panel użycia szablonu Aurelia Beauty Lounge z polami na nazwę salonu, e-mail, hasło, kod podarunkowy i przyciskiem tworzenia", caption: "Tylko cztery pola. Jeśli nie masz kodu podarunkowego, zostaw to pole puste." } },
        { p: "Kliknij **„Create my website”**. Kilka sekund później trafisz prosto na swoją nową stronę. Wszystkie usługi, zdjęcia, produkty i oferty z szablonu zostały skopiowane, już z nazwą twojej firmy. Na górze jest pasek właściciela z przyciskiem **„Edit website”**, który widzisz tylko ty." },
      ],
    },
    {
      id: "na-ile-darmowe-sa-szablony-stron-internetowych-i-co-dodaje-p",
      title: "Na ile darmowe są szablony stron internetowych i co dodaje Pro",
      blocks: [
        { p: "Strona jest darmowa na stałe, bez limitu czasu i bez karty płatniczej. Plan Free ma już wszystko, czego firma potrzebuje, żeby przyjmować klientów:" },
        {
          table: {
            head: ["Plan Free", "Pro dodaje"],
            rows: [
              ["Strona z 7 podstronami, nielimitowane rezerwacje online", "Czat AI, który odpowiada klientom 24/7"],
              ["Sklep z produktami i karty podarunkowe", "E-mail marketing do wybranych grup klientów"],
              ["Usługi, zdjęcia, oferty, opinie, fanpage", "Linki afiliacyjne z prowizją"],
              ["Wizyty, klienci, personel i przychody", "Własna domena, na przykład twojsalon.com"],
              ["Napis „Free website by VaraaAi” na dole strony", "Brak napisu VaraaAi"],
            ],
          },
        },
        { p: "Nowe strony dostają 30-dniowy okres próbny Pro. Po 30 dniach strona działa dalej w planie Free, a twoje rezerwacje i wszystkie wprowadzone zmiany zostają bez zmian. Miesięczne i roczne ceny Pro znajdziesz w części **„Pricing”** na stronie [Website](/website)." },
      ],
    },
    {
      id: "co-zrobic-zaraz-po-uruchomieniu-strony",
      title: "Co zrobić zaraz po uruchomieniu strony",
      blocks: [
        { p: "Twoja strona działa, ale nadal ma zdjęcia i ceny z szablonu. Zrób te pięć rzeczy po kolei. Każda zajmuje kilka minut:" },
        {
          ol: [
            "Zmień **logo, numer telefonu, adres i godziny otwarcia**, żeby klienci dzwonili i trafiali we właściwe miejsce.",
            "Zmień **cenę i czas trwania każdej usługi** i usuń usługi, których nie oferujesz.",
            "Wymień **zdjęcie w nagłówku** na prawdziwe zdjęcie swojej firmy. Najlepiej wyglądają jasne, ostre zdjęcia poziome.",
            "Napisz własnymi słowami **nagłówek i wstęp** na stronie głównej.",
            "**Zrób testową rezerwację** z innego telefonu, żeby mieć pewność, że wszystko działa, a potem wyślij link klientom.",
          ],
        },
        { p: "Kliknij **„Edit website”** na pasku właściciela, a każdy tekst i zdjęcie, które możesz zmienić, dostanie złoty obrys. Kliknij go, żeby edytować. Zmianę układu, zestawu kolorów i sekcji strony głównej szczegółowo opisuje poradnik o [tworzeniu strony salonu](lesson:website-salon). Funkcje, które ma każdy szablon, opisuje poradnik o [funkcjach szablonów stron](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Jak utworzyć stronę z gotowego szablonu krok po kroku",
    lead: "Możesz to zrobić na telefonie lub komputerze. Zajmuje około 5 minut.",
    supplies: ["Nazwa twojej firmy", "Adres e-mail, który często sprawdzasz", "Kod podarunkowy, jeśli go masz"],
    steps: [
      { name: "Otwórz bibliotekę szablonów", text: "Wejdź na varaaai.com/website i przewiń w dół do „Website templates”." },
      { name: "Wybierz rynek", text: "Kliknij „Vietnam”, jeśli twoja firma jest w Wietnamie, albo „Europe”, jeśli jest w Europie." },
      { name: "Przefiltruj szablony według branży", text: "Otwórz grupę branż i wybierz swoją branżę albo zostaw „All”, żeby zobaczyć wszystko." },
      { name: "Wypróbuj demo na żywo", text: "Kliknij „View website”, żeby wypróbować stronę jak prawdziwy klient, albo „See details”, żeby obejrzeć zrzuty ekranu podstron." },
      { name: "Kliknij „Use this template”", text: "Wpisz nazwę salonu, e-mail, hasło i kod podarunkowy, jeśli go masz." },
      { name: "Kliknij „Create my website”", text: "Twoja strona otwiera się od razu. Kliknij „Edit website”, żeby zmienić teksty, zdjęcia i ceny." },
    ],
  },
  faq: [
    { q: "Czy szablony stron internetowych w VaraaAi są naprawdę darmowe?", a: "Tak. Strona, rezerwacje online, sklep, karty podarunkowe i prowadzenie firmy są darmowe, bez limitu czasu. Płatny plan Pro dodaje tylko czat AI, e-mail marketing, linki afiliacyjne, własną domenę i usuwa napis VaraaAi." },
    { q: "Słabo znam się na komputerach. Czy poradzę sobie bez pomocy?", a: "Tak. Szablon ma już teksty, zdjęcia i usługi. Wystarczy kliknąć wszystko, co ma złoty obrys, i zmienić to prosto w telefonie. Jeśli potrzebujesz pomocy, napisz do VaraaAi." },
    { q: "Czy po utworzeniu strony mogę zmienić szablon na inny?", a: "Zdjęcia, teksty, zestaw kolorów i układ strony głównej możesz zmieniać w każdej chwili. Jeśli chcesz zacząć od zupełnie innego szablonu, napisz do VaraaAi, a pokażemy, jak to zrobić bez utraty rezerwacji i klientów." },
    { q: "Jaki adres ma strona?", a: "W planie Free działa pod adresem varaaai.com/site/twoj-salon. W planie Pro możesz użyć własnej domeny, takiej jak twojsalon.com." },
    { q: "Co, jeśli dla mojej branży nie ma jeszcze szablonu?", a: "Wybierz najbliższy szablon i zmień teksty, zdjęcia i usługi. Branża z napisem „Coming soon” to taka, dla której VaraaAi robi własny szablon." },
    { q: "Czy firma z Wietnamu może użyć szablonu „Europe”?", a: "Tak, ale ceny w szablonie są w euro, a teksty po angielsku lub fińsku, więc będzie więcej do zmiany. Szybciej pójdzie z szablonem „Vietnam”." },
  ],
  related: ["web-tinh-nang", "website-salon", "web-moi-gioi"],
};

export default article;
