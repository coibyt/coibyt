import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-spa/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-spa-i-gabinetu-masazu",
  lesson: "web-spa",
  category: "website",
  title: "Strona internetowa spa, salonu masażu lub head spa: ceny zabiegów, kosmetyki, oferty i rezerwacja online",
  metaTitle: "Strona internetowa spa i salonu masażu z rezerwacją online",
  metaDescription:
    "Jak zbudować stronę spa lub gabinetu masażu z szablonów Lumiere Spa i Kumo Head Spa: ceny zabiegów, kosmetyki, sklep, karty podarunkowe i rezerwacja online.",
  keyword: "strona internetowa spa",
  keywords: [
    "strona internetowa salonu masażu",
    "strona internetowa head spa",
    "cennik spa online",
    "rezerwacja masażu online",
    "sprzedaż kosmetyków w salonie spa",
    "karta podarunkowa do spa",
  ],
  excerpt: "Trzy szablony dla spa: Lumiere Spa & Skin (masaż, pielęgnacja skóry, makijaż), Kumo Head Spa (head spa w japońskim stylu) i Sen Vang Massage (masaż tajski i wietnamski). Jak zapisać ceny zabiegów, sprzedawać kosmetyki, oferować karty podarunkowe i zapełniać ciche godziny.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-spa-lumiere-ha-noi", 1200, 675),
    alt: "Strona główna witryny Lumiere Spa and Skin Hanoi na laptopie, w delikatnym różu, ze zdjęciem odprężonej klientki i przyciskiem rezerwacji",
  },
  takeaways: [
    "Do wyboru są trzy szablony dla spa: **Lumiere Spa & Skin** (masaż, pielęgnacja skóry, makijaż), **Kumo Head Spa** (head spa i pielęgnacja skóry głowy) oraz **Sen Vang Massage** (masaż tajski i wietnamski).",
    "Klienci spa kupują **poczucie spokoju**. Zdjęcia wnętrza, opis każdego zabiegu krok po kroku i jasny czas trwania znaczą więcej niż reklamowe słowa.",
    "Wpisz **prawdziwy czas** każdego zabiegu, plus czas na przygotowanie gabinetu, żeby gabinety i terapeuci nie byli zarezerwowani podwójnie.",
    "**Sklep z kosmetykami** i **karty podarunkowe** są już w szablonach i bardzo dobrze pasują do spa.",
    "**Oferty z licznikiem czasu** pomagają zapełnić ciche godziny w ciągu dnia.",
  ],
  intro: [
    "Osoby szukające spa są często zmęczone i chcą, żeby ktoś się nimi zaopiekował. Wybierają miejsce z przyjemnym wnętrzem, jasnymi zabiegami i terminem, który mogą zarezerwować od razu, bez pisania wiadomości i czekania na odpowiedź. Dobra strona internetowa spa daje klientom to poczucie już na pierwszej stronie, a potem pozwala im wybrać zabieg, terapeutę i godzinę.",
    "W tym poradniku korzystamy z szablonów dla spa z biblioteki [szablonów stron](/website) VaraaAi, głównie z Lumiere Spa & Skin w Hanoi i Kumo Head Spa w Da Nang. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-odpowiedni-szablon-strony-internetowej-spa",
      title: "Wybierz odpowiedni szablon strony internetowej spa",
      blocks: [
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Grupy usług"],
            rows: [
              ["Lumiere Spa & Skin", "Spa, gabinetów pielęgnacji skóry, spa, które robią też makijaż", "Spa & Massage; Facials; Make-up"],
              ["Kumo Head Spa", "Head spa i pielęgnacji skóry głowy", "Head Spa; Scalp Care; Body Relaxation"],
              ["Sen Vang Massage", "Masażu tajskiego, masażu wietnamskiego i akupresury", "Thai Massage; Vietnamese Massage; Foot & Couples Massage"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa"), alt: "Strona główna Lumiere spa na telefonie z nagłówkiem o jednej delikatnej, rozświetlającej godzinie tylko dla ciebie i przyciskiem „Book now”", caption: "Szablon Lumiere Spa & Skin: delikatny, z dużą ilością białej przestrzeni." } },
        { img: { ...img("trang-chu-website-goi-dau-duong-sinh"), alt: "Strona główna Kumo Head Spa z dużym zdjęciem klientki leżącej podczas mycia włosów pod bieżącą wodą, w zielonych kolorach", caption: "Szablon Kumo Head Spa dla head spa." } },
        { p: "Firma, która oferuje zarówno head spa, jak i masaż, może użyć Kumo i dodać grupę z masażem albo użyć Lumiere i dodać grupę z head spa. Wybierz szablon, w którym są twoje główne usługi, a resztę dodasz później." },
      ],
    },
    {
      id: "ceny-zabiegow-nazwa-czas-cena-i-opis-krok-po-kroku",
      title: "Ceny zabiegów: nazwa, czas, cena i opis krok po kroku",
      blocks: [
        { p: "Szablon Lumiere ma relaksacyjny masaż całego ciała za 450 000 VND na 60 minut, masaż olejkami aromatycznymi za 500 000 VND, masaż gorącymi kamieniami za 750 000 VND na 75 minut i nawilżający zabieg na twarz za 550 000 VND na 60 minut. Szablon Kumo ma sztandarowe head spa za 199 000 VND na 60 minut i head spa z płynącą wodą za 259 000 VND na 75 minut. Zmień te liczby na własne ceny w zakładce **Usługi**." },
        { img: { ...img("bang-gia-massage-cham-soc-da"), alt: "Cennik spa na stronie: relaksacyjny masaż całego ciała za 450 000 VND, masaż aromaterapeutyczny za 500 000 VND, masaż gorącymi kamieniami za 750 000 VND i przycisk Book", caption: "Grupa Spa & Massage w szablonie Lumiere." } },
        { p: "To opis zabiegu odróżnia jedno spa od drugiego. Pisz krótko i w kolejności, w jakiej klient będzie przeżywać zabieg:" },
        {
          ol: [
            "Ziołowa kąpiel stóp i herbata na powitanie.",
            "Masaż pleców, ramion i karku olejkiem z trawy cytrynowej.",
            "Masaż nóg i rąk.",
            "Gorące ręczniki i 10 minut odpoczynku z herbatą imbirową.",
          ],
        },
        { p: "Klienci, którzy to przeczytają, potrafią sobie wyobrazić wizytę i rozumieją, dlaczego trwa tak długo." },
        { note: "Między jedną wizytą a drugą trzeba posprzątać gabinet i zmienić ręczniki. Ustaw **przerwę po usłudze** na około 10–15 minut, a strona sama zostawi ten czas wolny. Jak to zrobić, opisuje poradnik o [zarządzaniu usługami](lesson:dich-vu).", kind: "warn", title: "Nie zapomnij o czasie na przygotowanie gabinetu" },
        { p: "Przy zabiegach dla dwóch osób, takich jak masaż dla par, napisz w opisie wyraźnie, że cena dotyczy dwóch klientów i że potrzeba dwóch terapeutów jednocześnie. Przy długich lub drogich zabiegach włącz **zadatek**, żeby rezerwacja była pewniejsza." },
      ],
    },
    {
      id: "sprzedawaj-kosmetyki-i-produkty-do-pielegnacji-w-domu",
      title: "Sprzedawaj kosmetyki i produkty do pielęgnacji w domu",
      blocks: [
        { p: "Klienci po zabiegu na twarz często chcą kupić produkty, których użyło spa. Strona **Sklep** w szablonie Lumiere ma już olejek do masażu, serum z witaminą C, szminkę i zestawy upominkowe, podzielone na grupy, z wyszukiwarką, etykietą **„On sale”** i koszykiem." },
        { img: { ...img("cua-hang-my-pham-spa"), alt: "Strona sklepu spa Lumiere z sekcją Therapist's picks, w której jest olejek do masażu za 420 000 VND i serum z witaminą C za 650 000 VND", caption: "Sklep z kosmetykami: klienci zamawiają online i odbierają w spa." } },
        { p: "Wystaw tylko produkty, które spa naprawdę sprzedaje, z prawdziwymi zdjęciami i właściwymi cenami. W opisie napisz, dla jakiego typu skóry produkt jest przeznaczony i jak go używać. Nowe zamówienia pojawiają się w panelu administracyjnym, a jak je obsługiwać, opisuje poradnik o [produktach i zamówieniach](lesson:san-pham-don-hang)." },
      ],
    },
    {
      id: "karty-podarunkowe-i-oferty-na-ciche-godziny",
      title: "Karty podarunkowe i oferty na ciche godziny",
      blocks: [
        { p: "Wizyta w spa to jeden z najpopularniejszych prezentów na Dzień Kobiet, urodziny i Księżycowy Nowy Rok. **Karta podarunkowa** jest powiązana z zabiegiem, z rabatem procentowym, liczbą dni ważności i liczbą użyć. Karta to obrazek z kodem QR wysyłany e-mailem, a spa sprawdza kod, gdy klient przychodzi. Jak włączyć i sprzedawać karty podarunkowe, wyjaśnia poradnik o [kartach podarunkowych dla salonów](lesson:the-qua-tang-salon)." },
        { p: "W spa często jest cicho w dni robocze rano i tłoczno w weekendy. Strona **„Offers”** pomaga zapełnić ciche godziny: każda oferta ma zdjęcie, rabat procentowy, przekreśloną starą cenę, nową cenę i licznik czasu." },
        { img: { ...img("uu-dai-spa-co-dong-ho-dem-nguoc"), alt: "Karta oferty na masaż aromaterapeutyczny ze zniżką 20 procent, 400 000 VND zamiast 500 000 VND, z odliczaniem pozostałego czasu", caption: "Oferta z nową ceną, starą ceną i czasem, który został." } },
        { p: "Każda oferta ma własny link, który możesz wysłać przez Zalo lub Facebooka albo wykorzystać w reklamie. Gdy oferta się kończy, sama znika ze strony." },
      ],
    },
    {
      id: "terapeuci-godziny-pracy-i-sposob-rezerwacji-przez-klientow",
      title: "Terapeuci, godziny pracy i sposób rezerwacji przez klientów",
      blocks: [
        { p: "Klienci rezerwują spa tak samo jak w innych firmach: wybierają jeden lub kilka zabiegów, wskazują terapeutę albo **„Dowolny dostępny pracownik”**, wybierają dzień i godzinę, wpisują imię i nazwisko oraz numer telefonu i potwierdzają. Kroki ze zrzutami ekranu są w poradniku o [stronie salonu paznokci](lesson:web-nail)." },
        {
          ul: [
            "Przypisz właściwe zabiegi każdemu terapeucie. Osoba, która robi tylko masaże, nie pojawi się, gdy klient wybierze zabieg na twarz.",
            "Wpisz zmiany i dni wolne każdej osoby, a strona zaproponuje tylko godziny, w których ktoś pracuje. Zobacz poradnik o [personelu](lesson:nhan-vien).",
            "Uwagi od klienta, takie jak bolące ramię albo ciąża, widać w wizycie, żeby terapeuta mógł się przygotować.",
            "Klienci dostają wiadomość z potwierdzeniem i przypomnienie przed wizytą.",
          ],
        },
        { note: "Przy masażu w ciąży, głębokiej akupresurze lub zabiegach na twarz z oczyszczaniem napisz w opisie, kiedy klient powinien najpierw zapytać lekarza. Klienci bardziej ufają spa, w którym widać ostrożność.", kind: "info", title: "Dodaj uwagi dotyczące zdrowia" },
      ],
    },
  ],
  howTo: {
    title: "Zbuduj stronę internetową spa z gotowego szablonu",
    lead: "Zajmie to około 30–45 minut.",
    supplies: ["Lista zabiegów z cenami i czasem trwania", "Zdjęcia wnętrza twojego spa", "Lista kosmetyków, które sprzedajesz"],
    steps: [
      { name: "Wybierz szablon", text: "Wybierz Lumiere Spa & Skin, Kumo Head Spa albo Sen Vang Massage zależnie od głównych usług, a potem dotknij „Use this template”." },
      { name: "Zmień zabiegi", text: "Zmień nazwę, cenę i czas trwania oraz napisz opis każdego zabiegu krok po kroku." },
      { name: "Ustaw czas na przygotowanie gabinetu", text: "Dodaj przerwę 10–15 minut po każdym zabiegu." },
      { name: "Zmień zdjęcia", text: "Zastąp zdjęcie w nagłówku i zdjęcia zabiegów zdjęciami swoich prawdziwych gabinetów." },
      { name: "Dodaj produkty i karty podarunkowe", text: "Dodaj do sklepu kosmetyki, które sprzedajesz, i włącz karty podarunkowe." },
      { name: "Utwórz ofertę", text: "Utwórz ofertę na ciche godziny i wyślij link dotychczasowym klientom." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa spa jest darmowa?", a: "Tak. Strona, rezerwacja online, sklep i karty podarunkowe są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Który szablon wybrać dla head spa?", a: "Szablon Kumo Head Spa. Ma już grupy head spa, pielęgnacja skóry głowy i relaks dla ciała." },
    { q: "Jak zrobić, żeby dwoje klientów nie zostało zapisanych do tego samego gabinetu?", a: "Wpisz prawdziwy czas każdego zabiegu, ustaw czas na przygotowanie gabinetu i przypisz zabiegi właściwym terapeutom zgodnie z ich zmianami." },
    { q: "Czy spa może sprzedawać pakiet kilku wizyt?", a: "Tak. Utwórz kartę podarunkową na dany zabieg z określoną liczbą użyć, na przykład 5 użyć w ciągu 90 dni. Przy każdej wizycie klienta spa sprawdza kod na karcie." },
    { q: "Czy mogą rezerwować klienci z zagranicy?", a: "Tak. Strona jest dostępna po angielsku i fińsku. Klienci dotykają przycisku języka u góry." },
    { q: "Czy muszę wyłączyć ofertę, gdy się skończy?", a: "Nie. Oferta sama znika ze strony, gdy minie jej czas." },
  ],
  related: ["web-chon-mau", "web-nail", "the-qua-tang-salon"],
};

export default article;
