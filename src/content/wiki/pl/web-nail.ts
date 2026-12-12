import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nail/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-salonu-paznokci",
  lesson: "web-nail",
  category: "website",
  title: "Strona internetowa salonu paznokci z rezerwacją online: cennik, zdjęcia paznokci, wybór stylistki i usługi dodatkowe",
  metaTitle: "Strona internetowa salonu paznokci z rezerwacją online",
  metaDescription:
    "Jak zrobić stronę salonu paznokci z szablonu Pearl Nail Studio: ceny hybrydy i przedłużania, prawdziwe zdjęcia, wybór stylistki i rezerwacja online.",
  keyword: "strona internetowa salonu paznokci",
  keywords: [
    "strona dla salonu paznokci",
    "paznokcie rezerwacja online",
    "cennik paznokci",
    "cennik stylizacji paznokci",
    "szablon strony dla salonu paznokci",
    "rezerwacja wizyty w salonie paznokci online",
  ],
  excerpt: "Na podstawie szablonu Pearl Nail Studio: podziel cennik na grupy, dodaj prawdziwe zdjęcia paznokci, ustaw czas każdej usługi, żeby rezerwacje nigdy się nie nakładały, i pozwól klientom wybrać stylistkę i dodać zdobienie przy rezerwacji.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-tiem-nail-pearl-nail-studio", 1200, 675),
    alt: "Strona główna strony salonu paznokci Pearl Nail Studio na laptopie, w delikatnym różu, ze zdjęciem manicure i przyciskiem rezerwacji",
  },
  takeaways: [
    "Szablon **Pearl Nail Studio** ma 12 usług w 3 grupach: **„Manicure”**, **„Extensions & Nail Art”** i **„Pedicure & Spa”**. Zmieniasz tylko ceny i zdjęcia.",
    "Wpisz **prawdziwy czas** każdej usługi (hybryda 60 minut, przedłużanie 120 minut), żeby strona proponowała tylko naprawdę wolne terminy.",
    "Klienci rezerwują **usługę główną z dodatkami**, takimi jak zdobienie, w jednej wizycie i od razu widzą łączną cenę.",
    "Klienci **wybierają swoją stałą stylistkę** albo **„Dowolny dostępny pracownik”**, żeby zobaczyć więcej terminów.",
    "Prawdziwe zdjęcia paznokci wykonanych w twoim salonie pomagają klientom zdecydować szybciej niż cokolwiek innego. Wymień zdjęcia z szablonu najszybciej, jak to możliwe.",
  ],
  intro: [
    "Osoby szukające nowego miejsca na paznokcie najpierw oglądają zdjęcia, a dopiero potem wybierają salon. Chcą wiedzieć, ile kosztuje hybryda, ile przedłużanie, kto tam pracuje i czy jest wolny termin, a wszystko w telefonie. Dobra strona internetowa salonu paznokci odpowiada na każde z tych pytań, a potem pozwala klientowi zarezerwować wizytę samodzielnie, bez wymiany wiadomości.",
    "W tym poradniku korzystamy z szablonu [Pearl Nail Studio](/website) z biblioteki szablonów stron VaraaAi, salonu paznokci w Sajgonie, żeby pokazać każdy krok potrzebny do własnego salonu. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "strona-glowna-powiedz-jednym-zdaniem-czym-zajmuje-sie-twoj-s",
      title: "Strona główna: powiedz jednym zdaniem, czym zajmuje się twój salon",
      blocks: [
        { p: "U góry strony głównej szablonu jest mała linijka z głównymi usługami („Hybryda · Przedłużanie · Zdobienia · Pedicure”), duży nagłówek, jedno zdanie wstępu i dwa przyciski: **„Book now”** i **„View all services”**. Pod nimi są godziny otwarcia i linki do mediów społecznościowych." },
        { img: { ...img("trang-chu-website-tiem-nail"), alt: "Strona główna salonu paznokci Pearl Nail Studio na telefonie z nagłówkiem o paznokciach, które ciągle podziwiasz, przyciskiem „Book now” i godzinami otwarcia (wersja wietnamska)", caption: "Strona główna szablonu na telefonie." } },
        { p: "Napisz wstęp od nowa tak, żeby zawierał **nazwę twojej okolicy** i **to, w czym twój salon jest najlepszy**, na przykład „Salon paznokci w centrum miasta, znany z przedłużania i ślubnych zdobień”. Klienci od razu widzą, czy do nich pasujesz, a Google też rozumie, gdzie jesteś i czym się zajmujesz." },
        { p: "Niżej strona główna ma pasek grup usług, który można przesuwać na boki, i krótki **cennik usług**. Każdy wiersz ma małe zdjęcie, nazwę, czas trwania i cenę. Klienci klikają **„View all services”**, żeby otworzyć pełny cennik." },
        { img: { ...img("anh-mau-mong-tren-trang-chu"), alt: "Cennik usług na stronie głównej salonu paznokci z grupą „Manicure”, hybrydą za 250 000 VND i manicure rosyjskim za 320 000 VND", caption: "Krótki cennik na stronie głównej." } },
      ],
    },
    {
      id: "cennik-paznokci-grupy-ceny-i-czas-trwania-uslug",
      title: "Cennik paznokci: grupy, ceny i czas trwania usług",
      blocks: [
        { p: "Szablon dzieli usługi na trzy grupy. Tak klienci paznokci są przyzwyczajeni szukać, więc zostaw grupy i zmień tylko nazwy i ceny:" },
        {
          table: {
            head: ["Grupa", "Usługi w szablonie", "Czas trwania"],
            rows: [
              ["Manicure", "Hybryda, manicure rosyjski, french, paznokcie z chromem", "60–75 minut"],
              ["Extensions & Nail Art", "Przedłużanie żelem, przedłużanie z ombre, minimalistyczne zdobienia, ślubne paznokcie 3D", "30–150 minut"],
              ["Pedicure & Spa", "Pedicure spa, hybryda na stopach, głęboka pielęgnacja stóp, parafina na dłonie", "20–75 minut"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nail"), alt: "Strona usług salonu paznokci z manicure rosyjskim za 320 000 VND, french za 280 000 VND i paznokciami z chromem za 350 000 VND, każdy ze zdjęciem i przyciskiem „Book”", caption: "Strona usług: zdjęcie, opis, czas trwania, cena i przycisk „Book”." } },
        { p: "W panelu administratora w sekcji **„Usługi”** kliknij każdą usługę, żeby zmienić jej nazwę, opis, cenę, **czas trwania** i zdjęcia. Opis powinien odpowiadać na to, o co klienci często pytają: czy w cenie jest praca przy skórkach, czy kształtowanie, jak długo się trzyma. Szablon pisze na przykład „Kształtowanie, pielęgnacja skórek i hybryda w wybranym kolorze. Trzyma 3 tygodnie.”" },
        { note: "Czas usługi decyduje o tym, które terminy są wolne na stronie. Jeśli przedłużanie naprawdę trwa 2 godziny, a wpiszesz 60 minut, strona przyjmie kolejną osobę, gdy stylistka jeszcze pracuje. Przyjmij czas potrzebny twojej najwolniejszej stylistce.", kind: "warn", title: "Wpisz prawdziwy czas" },
        { p: "Jeśli chcesz mieć kilka minut na wyczyszczenie stanowiska między dwiema wizytami, ustaw w danej usłudze **przerwę po usłudze**. Jak to zrobić, opisuje poradnik o [zarządzaniu usługami](lesson:dich-vu)." },
      ],
    },
    {
      id: "zdjecia-paznokci-wymien-zdjecia-z-szablonu-na-wlasne-prace",
      title: "Zdjęcia paznokci: wymień zdjęcia z szablonu na własne prace",
      blocks: [
        { p: "Każda usługa ma od 2 do 5 zdjęć. Gdy klient kliknie usługę, widzi duże zdjęcia, które może przesuwać. Zdjęcia z szablonu wyglądają dobrze, ale to nie są prace twojego salonu. Klient, który przyjdzie i dostanie coś niepodobnego do zdjęcia, łatwo się rozczaruje." },
        { img: { ...img("nhom-dich-vu-noi-mong-ve-mong"), alt: "Grupa usług 02, „Extensions and Nail Art”, na stronie z przedłużaniem żelem za 550 000 VND trwającym 120 minut", caption: "Grupa „Extensions & Nail Art”: tu prawdziwe zdjęcia mają największe znaczenie." } },
        {
          ul: [
            "Zrób zdjęcie zaraz po skończeniu stylizacji, w świetle dziennym albo pod białym światłem, na jednolitym tle.",
            "Zrób je z bliska, żeby kształt i linia skórek były dobrze widoczne.",
            "Przy każdej usłudze daj jako pierwsze najwyraźniejsze zdjęcie, bo staje się zdjęciem okładkowym.",
            "Zapytaj klientów o zgodę, zanim opublikujesz zdjęcia ich dłoni.",
          ],
        },
        { p: "Zdjęcia w grupie **„Extensions & Nail Art”** wymień najpierw. To usługi, które klienci najczęściej wybierają po zdjęciu, a mają też najwyższe ceny." },
      ],
    },
    {
      id: "jak-klienci-rezerwuja-wizyte-na-paznokcie-na-stronie",
      title: "Jak klienci rezerwują wizytę na paznokcie na stronie",
      blocks: [
        { p: "Na stronie **„Booking”** klienci szukają usług albo przeglądają je według grup i klikają usługę, żeby ją wybrać. Mogą wybrać kilka usług naraz: fioletowy pasek na dole ekranu pokazuje **„2 services selected”** z łączną ceną, a obok jest przycisk **„Continue”**." },
        { img: { ...img("chon-dich-vu-dat-lich-nail"), alt: "Strona rezerwacji salonu paznokci z zaznaczoną hybrydą i paskiem „2 services selected” za 350 000 VND z przyciskiem „Continue”", caption: "Krok 1: wybierz jedną lub więcej usług." } },
        { p: "W następnym kroku usługa główna jest na górze, a dodatkowa w części **„Also booking”**. Na przykład hybryda za 250 000 VND plus minimalistyczne zdobienie za 100 000 VND daje razem 350 000 VND. Czasy obu usług są sumowane, więc stylistka ma dość czasu." },
        { img: { ...img("dich-vu-kem-them-khi-dat-lich"), alt: "Krok „Your services” z hybrydą za 250 000 VND na 60 minut i dodanym minimalistycznym zdobieniem za 100 000 VND na 30 minut", caption: "Usługa główna i dodatek w tej samej wizycie." } },
        { p: "Dalej klient **wybiera stylistkę**: klika zdjęcie osoby, którą zna, albo **„Dowolny dostępny pracownik”**, żeby zobaczyć więcej terminów. Potem wybiera dzień w kalendarzu miesiąca i wolną godzinę, wpisuje imię i numer telefonu i klika **„Potwierdź rezerwację”**." },
        { img: { ...img("chon-ngay-gio-dat-lich-nail"), alt: "Krok „Choose staff” z trzema opcjami: dowolna dostępna osoba, Linh i Mai, oraz krok daty z kalendarzem na grudzień 2026", caption: "Wybierz stylistkę, potem dzień. Wolne godziny pojawiają się zaraz pod spodem." } },
        { p: "Jeśli wybrany dzień jest pełny, klient klika **„Join the wait list”**. Gdy ktoś zrezygnuje, salon od razu wie, kto czeka. Klienci mogą też wpisać kod rabatowy i kliknąć **„Apply”**, jeśli salon prowadzi promocję." },
      ],
    },
    {
      id: "stylistki-paznokci-i-godziny-pracy",
      title: "Stylistki paznokci i godziny pracy",
      blocks: [
        { p: "Każda stylistka ma zdjęcie, imię i listę usług, które wykonuje. Stylistka, która robi tylko hybrydę, nie pojawi się, gdy klient wybierze przedłużanie. Godziny pracy każdej stylistki decydują o wolnych terminach na stronie, więc wpisz każdy dzień wolny i każdą zmianę, zanim wyślesz klientom link." },
        { p: "Jak dodać stylistki, przypisać usługi i ustawić zmiany, opisują poradniki o [personelu](lesson:nhan-vien) i [godzinach otwarcia](lesson:gio-mo-cua). Stali klienci często rezerwują tę samą stylistkę, więc wyraźne, uśmiechnięte zdjęcie każdej osoby pomaga im od razu znaleźć właściwą." },
        { note: "Przy długich usługach, takich jak ślubne paznokcie 3D (150 minut), możesz poprosić o **zaliczkę**, żeby klienci nie rezerwowali terminu, a potem się nie pojawiali. Zaliczkę ustawia się osobno w każdej usłudze.", kind: "tip", title: "Zaliczka przy długich usługach" },
      ],
    },
    {
      id: "sprzedawaj-wiecej-produkty-karty-podarunkowe-i-oferty",
      title: "Sprzedawaj więcej: produkty, karty podarunkowe i oferty",
      blocks: [
        {
          ul: [
            "**Sklep**: oliwka do skórek, krem do rąk, zestawy pilników do zabrania do domu. Klienci zamawiają na stronie i odbierają przy wizycie na paznokcie. Zobacz poradnik o [produktach i zamówieniach](lesson:san-pham-don-hang).",
            "**Karty podarunkowe**: klienci kupują je znajomym na Dzień Kobiet, urodziny i Księżycowy Nowy Rok. Zobacz poradnik o [kartach podarunkowych dla salonów](lesson:the-qua-tang-salon).",
            "**Oferty**: na przykład 15% zniżki na hybrydę na stopach w dni powszednie. Oferty mają licznik odliczający i same znikają po zakończeniu.",
            "**Karty lojalnościowe**: na przykład po 5 wizytach klient dostaje 1 hybrydę gratis. Zobacz poradnik o [kartach lojalnościowych](lesson:the-tich-diem).",
          ],
        },
        { p: "Wszystko to jest już w szablonie. Jeśli twój salon nie sprzedaje produktów, ukryj je wszystkie, a strona sklepu zniknie z menu sama." },
      ],
    },
  ],
  howTo: {
    title: "Zamień szablon Pearl Nail Studio w stronę internetową swojego salonu paznokci",
    lead: "Możesz to zrobić na telefonie. Zajmuje około 30 minut.",
    supplies: ["Aktualny cennik twojego salonu", "5–10 zdjęć prawdziwych paznokci", "Zdjęcie każdej stylistki", "Godziny pracy każdej stylistki"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "W bibliotece stron wybierz Pearl Nail Studio, kliknij „Use this template” i wpisz nazwę swojego salonu." },
      { name: "Edytuj stronę główną", text: "Kliknij „Edit website”, napisz wstęp od nowa z nazwą swojej okolicy i zmień numer telefonu i adres." },
      { name: "Edytuj cennik", text: "W sekcji „Usługi” zmień cenę i czas trwania każdej usługi i usuń usługi, których twój salon nie oferuje." },
      { name: "Wymień zdjęcia", text: "Najpierw wymień zdjęcia w grupie „Extensions & Nail Art”, potem w pozostałych." },
      { name: "Dodaj stylistki i godziny", text: "Dodaj każdą stylistkę, przypisz usługi, które wykonuje, i wpisz jej zmiany i dni wolne." },
      { name: "Zrób testową rezerwację", text: "Zarezerwuj hybrydę ze zdobieniem z innego telefonu i sprawdź, czy wizyta pojawia się w panelu administratora." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa salonu paznokci coś kosztuje?", a: "Strona, rezerwacje online, sklep i karty podarunkowe są darmowe. Nowe strony dostają 30-dniowy okres próbny Pro." },
    { q: "Czy klienci mogą wybrać stylistkę?", a: "Tak. Klienci klikają zdjęcie stylistki albo wybierają „Dowolny dostępny pracownik”, żeby zobaczyć więcej terminów." },
    { q: "Jak klient może zarezerwować i manicure, i pedicure?", a: "Wybiera kilka usług w jednej rezerwacji. Strona sumuje ceny i czasy trwania, więc stylistka ma dość czasu." },
    { q: "Czy muszę używać zdjęć z szablonu?", a: "Nie. Zdjęcia z szablonu są tylko po to, żeby strona dobrze wyglądała od pierwszego dnia. Wymień je na zdjęcia własnych prac, jak tylko możesz." },
    { q: "Co, jeśli cena na stronie różni się od ceny w salonie?", a: "Klienci zapytają o to przy płaceniu. Za każdym razem, gdy zmieniasz cenę w salonie, zmień ją też w sekcji „Usługi”, a strona zaktualizuje się od razu." },
    { q: "Czy strona jest dostępna po angielsku dla zagranicznych klientów?", a: "Tak. Klienci klikają przycisk języka na górze, żeby czytać ją po angielsku lub fińsku." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "dat-lich-online"],
};

export default article;
