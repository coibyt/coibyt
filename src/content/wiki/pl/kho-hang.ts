import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/kho-hang/${name}.webp`;
const shot = (name: string) => `/wiki/kho-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "inwentaryzacja-w-salonie-kosmetycznym",
  lesson: "kho-hang",
  category: "salon",
  title: "Inwentaryzacja w salonie kosmetycznym i magazyn na telefonie: skanuj dostawy, skanuj rozchód i drukuj listę zakupów",
  metaTitle: "Inwentaryzacja w salonie kosmetycznym: skanowanie i zakupy",
  metaDescription:
    "Jak pilnować materiałów w salonie z VaraaAi: dodaj produkty, ustaw minima, skanuj dostawy i rozchód telefonem, zrób inwentaryzację i wydrukuj listę zakupów.",
  keyword: "inwentaryzacja w salonie kosmetycznym",
  keywords: [
    "magazyn w salonie kosmetycznym",
    "kontrola zapasów w salonie",
    "stan magazynowy kosmetyków i lakierów",
    "co to jest minimalny stan magazynowy",
    "skanowanie kodów kreskowych telefonem",
    "lista zakupów materiałów do salonu",
    "miesięczna inwentaryzacja w salonie",
  ],
  excerpt: "Wiedz z telefonu, co salon ma, w której szafce to leży i co kupić: skanuj przy dostawie, skanuj przy wyjęciu i licz na koniec miesiąca.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("salon-toc-dong-khach-can-quan-ly-vat-tu"),
    alt: "Duży salon fryzjerski z wysokimi sufitami i okrągłymi oknami, w którym kilka stylistek pracuje przy klientach siedzących w rzędzie foteli przed lustrami",
  },
  takeaways: [
    "**„Minimum”** to najważniejsza liczba przy każdej pozycji: gdy ilość spadnie do niej, pozycja sama trafia na listę zakupów.",
    "Gdy przychodzi dostawa, naciśnij **„Scan in”**, a gdy wyjmujesz coś do pracy, naciśnij **„Scan out”**. Jeśli skanowanie jest niewygodne, użyj „+1” lub „−1”.",
    "Przy czymś nowym, czego nie ma jeszcze w magazynie, **zrób zdjęcie produktu**: AI odczyta nazwę, markę i kolor, a ty wpiszesz tylko ilość.",
    "Na koniec miesiąca policz, co jest w szafce, wpisz to w „Count” i naciśnij **„Update the count”**.",
    "Zakładka **„To buy”** zbiera wszystko, co osiągnęło minimum, z szacunkowym kosztem, gotowe do skopiowania lub wydruku.",
  ],
  intro: [
    "Inwentaryzacja w salonie kosmetycznym i pilnowanie zapasów zwykle przychodzą na myśl w najgorszym momencie: w środku zabiegu okazuje się, że skończył się lakier hybrydowy albo zmywacz. Większość salonów nadal śledzi materiały w głowie jednej osoby, a ta osoba nie może liczyć szafek, gdy zajmuje się klientami.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Inventory: scan in, scan out”. Ustawisz materiały salonu na telefonie, nadasz każdej pozycji minimalny stan, zapiszesz skanowaniem to, co przychodzi i wychodzi, i dostaniesz listę zakupów przed każdą wizytą u dostawcy.",
  ],
  sections: [
    {
      id: "dlaczego-salony-paznokci-i-fryzjerskie-powinny-pilnowac-mate",
      title: "Dlaczego salony paznokci i fryzjerskie powinny pilnować materiałów",
      blocks: [
        { p: "Salon paznokci zużywa mnóstwo drobiazgów: lakier hybrydowy w każdym odcieniu, bazę, top, zmywacz, waciki, folię. W salonach fryzjerskich i spa jest tak samo z farbami, szamponem i woskiem. Każda pozycja jest tania, ale jeden brakujący drobiazg oznacza odmowę usługi albo zmianę koloru wybranego przez klienta." },
        { p: "Bez ewidencji zwykle dzieją się trzy rzeczy. Popularna pozycja się kończy i nikt o tym nie mówi. Inna zostaje kupiona dwa razy, bo nikt nie był pewien, czy jeszcze jest. A butelki leżą na dnie szuflady, aż ktoś znajdzie je po terminie ważności." },
        { p: "Magazyn VaraaAi odpowiada na trzy pytania: co salon ma, gdzie to leży i co kupić, a wszystko z telefonu. U góry strony „Stock” są cztery kafelki: „Items”, „Running low”, „Out of stock” i „Taken in 7 days”. Pod nimi jest wartość zapasów." },
        { img: { src: shot("your-salons-supplies-items-running-low"), alt: "Ekran Your salon's supplies z czterema kafelkami Items, Running low, Out of stock i Taken in 7 days obwiedzionymi złotą ramką oraz wartością zapasów poniżej (widok angielski)", caption: "Cztery kafelki na górze „Stock”. „Running low” i „Out of stock” to dwa, które warto sprawdzać każdego ranka." } },
        { note: "Magazyn służy do rzeczy, których salon używa w pracy. Produkty, które sprzedajesz klientom do domu, są wypisane gdzie indziej; zobacz poradnik o [sprzedaży produktów i obsłudze zamówień](lesson:san-pham-don-hang).", kind: "info", title: "Materiały, a nie produkty na sprzedaż" },
      ],
    },
    {
      id: "co-przygotowac-przed-ustawieniem-magazynu-na-telefonie",
      title: "Co przygotować przed ustawieniem magazynu na telefonie",
      blocks: [
        {
          ul: [
            "**Telefon z aparatem**, bo zarówno dodawanie, jak i wyjmowanie zapasów odbywa się przez skanowanie.",
            "**Listę materiałów według rodzaju.** Przejdź obok szafek i zapisz je, na przykład lakier hybrydowy, zwykły lakier, płyny.",
            "**Jednostkę liczenia dla każdej pozycji.** W filmie lakier hybrydowy liczy się w butelkach. Wybierz jednostki, które cały zespół rozumie tak samo.",
            "**Minimum dla każdej pozycji**, czyli ile sztuk zostaje, gdy czas kupić więcej.",
            "**Nazwy szafek i półek**, jeśli chcesz też zapisywać, gdzie co leży.",
          ],
        },
        { p: "Nie musisz wpisywać całego magazynu podczas jednej sesji. Zacznij od pozycji, których brak zatrzymałby pracę, a resztę dodawaj stopniowo przy kolejnych dostawach." },
      ],
    },
    {
      id: "czym-jest-minimalny-stan-magazynowy-i-jak-wysoko-go-ustawic",
      title: "Czym jest minimalny stan magazynowy i jak wysoko go ustawić",
      blocks: [
        { p: "Minimum to linia ostrzegawcza pozycji. Notatka tuż pod polem „Minimum” mówi to wprost: przy tej ilości lub poniżej pozycja trafia na listę zakupów. Dzięki temu dokupujesz, zanim się skończy, a nie po tym, jak stylistka otworzy szafkę i zobaczy pustą półkę." },
        { img: { src: shot("set-minimum-level-for-item"), alt: "Formularz nowej pozycji z polem Counted in ustawionym na bottles i polem Minimum z wartością 2 obwiedzionym złotą ramką, z notatką At or below this it goes on the shopping list (widok angielski)", caption: "Przykład z filmu: odcień lakieru hybrydowego liczony w butelkach, z minimum 2." } },
        { p: "Lekcja nie podaje jednej liczby, bo każda pozycja jest inna. Praktyczny sposób myślenia: ile sztuk tej pozycji salon zużywa między złożeniem zamówienia a dostawą? Minimum powinno pokryć to oczekiwanie." },
        {
          table: {
            head: ["Rodzaj materiału", "Propozycja minimum"],
            rows: [
              ["Używany codziennie, na przykład baza, top, zmywacz", "Ustaw wyżej, bo jego brak zatrzymuje cały salon"],
              ["Odcienie, które wybiera niewielu klientów", "Ustaw nisko, żeby butelki nie leżały do końca terminu ważności"],
              ["Trudno dostępny, zamawiany z daleka", "Ustaw tak, żeby pokrywał cały czas dostawy"],
            ],
          },
        },
        { p: "Tabela to propozycja tego poradnika, a nie reguła programu. Po miesiącu lub dwóch zobaczysz, które pozycje za późno trafiają do zakładki „To buy”, i podniesiesz ich minimum." },
      ],
    },
    {
      id: "zeskanowac-kod-zrobic-zdjecie-czy-stuknac-czego-kiedy-uzyc",
      title: "Zeskanować kod, zrobić zdjęcie czy stuknąć: czego kiedy użyć",
      blocks: [
        { p: "Magazyn jest dokładny tylko wtedy, gdy zapisana jest każda sztuka, która przychodzi i wychodzi. Dlatego jest kilka sposobów zapisu, tak żeby zawsze jeden był wystarczająco szybki." },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Przychodzi dostawa, pozycja już jest w magazynie", "Naciśnij „Scan in” i przyłóż kod kreskowy produktu do aparatu"],
              ["Przychodzi dostawa, pozycja jest nowa", "Zrób zdjęcie produktu. AI odczyta nazwę, markę i kolor, a ty dodasz ilość"],
              ["Wyjmujesz butelkę do pracy", "Naciśnij „Scan out” i zeskanuj kod"],
              ["Masz zajęte ręce i skanowanie jest niewygodne", "Stuknij pozycję na liście, a potem „−1” lub „+1”"],
              ["Produkt nie ma kodu kreskowego", "Wydrukuj dla niego etykietę QR w „Cupboards & labels” i ją naklej"],
            ],
          },
        },
        { note: "Po sfotografowaniu nowej pozycji przeczytaj nazwę, markę i kolor, zanim zapiszesz. Bliskie sobie odcienie łatwo pomylić, a błędna nazwa idzie za pozycją do każdej kolejnej listy.", kind: "tip", title: "Sprawdź po zdjęciu" },
      ],
    },
    {
      id: "miesieczna-inwentaryzacja-szafki-i-terminy-waznosci",
      title: "Miesięczna inwentaryzacja, szafki i terminy ważności",
      blocks: [
        { p: "Choćby zespół skanował najstaranniej, liczba na ekranie i butelki w szafce się rozjeżdżają: butelka się rozleje, ktoś zapomni zeskanować. Inwentaryzacja to moment, w którym to korygujesz. Lekcja radzi robić ją na koniec miesiąca: policz, co naprawdę jest w szafce, wpisz liczbę w „Count” i naciśnij „Update the count”." },
        { p: "Na tym samym ekranie dla każdej pozycji możesz zapisać, w której szafce jest „Kept in”, oraz jej termin ważności. Lokalizacja pozwala nowej osobie w zespole znaleźć rzeczy bez pytania. Termin ważności pozwala zużyć butelki bliskie końca terminu i usunąć te, które go przekroczyły, zamiast odkrywać to w środku zabiegu." },
        { img: { src: shot("cupboards-and-qr-labels"), alt: "Zakładka Cupboards & labels z This branch's cupboards, polem na nazwę szafki, przyciskiem Add oraz przyciskami Print cupboard QR labels i Print QR labels for items without a barcode obwiedzionymi złotą ramką (widok angielski)", caption: "Zakładka „Cupboards & labels”: twórz szafki i półki, a potem drukuj etykiety QR do naklejenia." } },
        { p: "W zakładce „Cupboards & labels” tworzysz szafki i półki oraz drukujesz dla nich etykiety QR. Przy skanowaniu dostawy najpierw zeskanuj etykietę szafki, a pozycje zostaną automatycznie zapisane w tej szafce. To znacznie szybsze niż wybieranie lokalizacji dla każdej pozycji." },
      ],
    },
    {
      id: "lista-zakupow-materialow-i-historia-przyjec-i-wydan",
      title: "Lista zakupów materiałów i historia przyjęć i wydań",
      blocks: [
        { p: "Zakładka „To buy” zbiera wszystko, co jest na poziomie minimum lub poniżej. Każdy wiersz pokazuje, ile zostało, minimum i sugerowaną ilość do kupienia. U góry listy jest szacunkowy koszt, więc wiesz mniej więcej, ile kosztuje ta wyprawa do dostawcy." },
        { p: "Są stąd dwa przyciski. „Copy the list” pasuje do zamawiania u dostawcy wiadomością lub e-mailem. „Print the list” pasuje do osobistego odbioru towaru z kartką, na której odhaczasz linijka po linijce." },
        { img: { src: shot("stock-history-who-took-what"), alt: "Zakładka History magazynu z dwoma zapisami liczenia lakieru hybrydowego, nude pink i wine red, z datą i godziną, nazwiskiem osoby i zmianą ilości (widok angielski)", caption: "Zakładka „History” zapisuje każdą zmianę: która pozycja, kiedy, kto i o ile." } },
        { p: "Zakładka „History” zapisuje, kto dodał lub wyjął zapasy i kiedy. Nie służy do pilnowania personelu. Jej wartość polega na tym, że gdy liczba się nie zgadza, możesz prześledzić, co się stało, zamiast zgadywać." },
        { p: "Magazyn działa tylko wtedy, gdy cały salon ma jeden nawyk: kto coś wyjmuje, skanuje to. Powiedz to jasno, gdy [dodajesz personel](lesson:nhan-vien), a jeśli salon korzysta już z [narzędzi zespołu](lesson:tien-ich-nhom), opublikuj ogłoszenie lub krótkie szkolenie ze skanowania. Salony z kilkoma lokalizacjami powinny też przeczytać poradnik o [kilku oddziałach](lesson:chi-nhanh), bo magazyn pokazuje, ile ma każdy oddział." },
      ],
    },
  ],
  howTo: {
    title: "Inwentaryzacja w salonie kosmetycznym w VaraaAi krok po kroku",
    id: "inwentaryzacja-w-salonie-kosmetycznym-w-varaaai-krok-po-krok",
    after: "co-przygotowac-przed-ustawieniem-magazynu-na-telefonie",
    lead: "Siedem kroków odpowiada kolejności filmu lekcji: ustaw magazyn, zapisz przyjęcia, zapisz wydania, policz i zrób zakupy.",
    steps: [
      {
        name: "Otwórz „Stock”",
        text: "W panelu firmy stuknij „Stock”. U góry widać liczbę pozycji, to, co się kończy, to, czego brakuje, i wartość zapasów. Zanim zrobisz cokolwiek innego w magazynie, spójrz na te liczby.",
      },
      {
        name: "Naciśnij „Add an item” i wypełnij pozycję",
        text: "Naciśnij „Add an item”, wpisz nazwę, kolor lub odcień, markę, rodzaj, jednostkę liczenia i „Minimum”, a potem naciśnij „Zapisz”. Wpisz kod koloru w polu odcienia, bo przy lakierze hybrydowym sama nazwa koloru nie wystarcza, żeby odróżnić odcienie.",
      },
      {
        name: "Przychodzi dostawa: naciśnij „Scan in”",
        text: "Gdy przychodzi dostawa, naciśnij „Scan in” i przyłóż kod kreskowy produktu do aparatu. Skanuj od razu po otwarciu kartonu, zanim odłożysz rzeczy do szafki. Jeśli zostawisz to na koniec dnia, czegoś zabraknie.",
        image: { src: shot("scan-in-and-scan-out-buttons"), alt: "Strona Stock z zielonym przyciskiem Scan in obwiedzionym złotą ramką, różowym przyciskiem Scan out obok i przyciskiem Add an item poniżej (widok angielski)" },
      },
      {
        name: "Coś nowego: zrób zdjęcie produktu",
        text: "Jeśli przyszła pozycja, której jeszcze nie ma w magazynie, naciśnij „Take a photo of the product”. AI odczyta nazwę, markę i kolor, a ty wpiszesz tylko ilość. Ekran skanowania ma też pole do ręcznego wpisania kodu kreskowego, gdy aparat się nie otwiera.",
        image: { src: shot("scan-barcode-or-take-photo"), alt: "Ekran skanowania z zakładkami Scan in, Scan out i Count, ramką aparatu obwiedzioną złotą ramką i przyciskiem Take a photo of the product poniżej (widok angielski)" },
      },
      {
        name: "Wyjmowanie z magazynu: „Scan out” albo „−1”",
        text: "Za każdym razem, gdy wyjmujesz coś do użycia, naciśnij „Scan out” i zeskanuj kod. Jeśli skanowanie jest niewygodne, stuknij pozycję na liście, a potem „−1”. Stuknij „+1”, jeśli odkładasz coś nieużytego.",
        image: { src: shot("plus-one-minus-one-buttons"), alt: "Ekran lakieru hybrydowego wine red z 6 butelkami i minimum 2, z przyciskami −1 i +1 obwiedzionymi złotą ramką (widok angielski)" },
      },
      {
        name: "Policz i naciśnij „Update the count”",
        text: "Stuknij pozycję, policz, co naprawdę jest w szafce, wpisz to w „Count” i naciśnij „Update the count”. Tuż poniżej możesz zapisać, w której szafce leży, i jej termin ważności.",
        image: { src: shot("count-and-update-the-count"), alt: "Sekcja Count z liczbą 6 i przyciskiem Update the count obwiedzionymi złotą ramką oraz polami Kept in i Expiry date (if any) poniżej (widok angielski)" },
      },
      {
        name: "Otwórz „To buy”, zanim pojedziesz do dostawcy",
        text: "Otwórz zakładkę „To buy”, żeby zobaczyć wszystko, co osiągnęło minimum, z szacunkowym kosztem. Naciśnij „Copy the list” lub „Print the list” i jedź. Gdy zapasy przyjadą, wróć do kroku skanowania dostawy.",
        image: { src: shot("to-buy-shopping-list"), alt: "Zakładka To buy z listą Shopping list, szacunkowym kosztem 30,00 € oraz przyciskami Copy the list i Print the list obwiedzionymi złotą ramką, a poniżej dwie pozycje do kupienia (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Do czego służy minimum w magazynie?",
      a: "To poziom, który mówi, że czas kupić więcej. Gdy ilość pozycji spadnie do minimum, sama trafia na listę zakupów, więc uzupełniasz zapas, zanim się skończy.",
    },
    {
      q: "Jaki jest najszybszy sposób dodania czegoś nowego do magazynu?",
      a: "Naciśnij „Scan in” i wybierz „Take a photo of the product”. AI odczyta nazwę, markę i kolor produktu, a ty wpiszesz tylko ilość.",
    },
    {
      q: "Co zrobić, jeśli skanowanie kodu kreskowego przy wyjmowaniu jest niewygodne?",
      a: "Stuknij pozycję na liście, a potem „−1”, gdy wyjmujesz jedną sztukę, lub „+1”, gdy dodajesz. Ilość aktualizuje się bez przykładania kodu do aparatu.",
    },
    {
      q: "Gdzie zobaczyć, które materiały trzeba kupić?",
      a: "W zakładce „To buy” na stronie „Stock”. Zbiera pozycje, które osiągnęły minimum, z szacunkowym kosztem. Naciśnij „Copy the list” lub „Print the list”, żeby zabrać listę ze sobą.",
    },
    {
      q: "Jak często salon powinien robić inwentaryzację?",
      a: "Lekcja radzi robić ją na koniec każdego miesiąca. Policz, co jest w szafce, wpisz liczbę w „Count” przy każdej pozycji i naciśnij „Update the count”.",
    },
    {
      q: "Czy mogę zobaczyć, kto wyjął coś z magazynu?",
      a: "Tak. Zakładka „History” zapisuje, kto dodał lub wyjął zapasy i kiedy. Gdy ilość się nie zgadza, sprawdź tę zakładkę, żeby zobaczyć, skąd wzięła się zmiana.",
    },
    {
      q: "Do czego służą etykiety QR szafek?",
      a: "W „Cupboards & labels” tworzysz szafki i półki i drukujesz etykiety QR do naklejenia na nie. Przy skanowaniu dostawy najpierw zeskanuj etykietę szafki, a pozycje zostaną tam zapisane, więc każdy wie, gdzie co leży.",
    },
  ],
  related: ["chi-nhanh", "tong-quan", "san-pham-don-hang", "nhan-vien"],
};

export default article;
