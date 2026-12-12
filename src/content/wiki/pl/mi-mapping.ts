import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mapping/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-zrobic-mapowanie-rzes-krok-po-kroku",
  lesson: "mi-mapping",
  category: "lash",
  title: "Jak zrobić mapowanie rzęs: 11 kroków od pomiaru rzęs naturalnych do aplikacji rzęs kotwiczących",
  metaTitle: "Jak zrobić mapowanie rzęs: mapa rzęs w 11 krokach",
  metaDescription:
    "Mapowanie rzęs krok po kroku: zmierz rzęsy naturalne, narysuj pięć stref na płatku, zapisz długość i skręt, odbij mapę na drugie oko, aplikuj kotwice.",
  keyword: "jak zrobić mapowanie rzęs",
  keywords: [
    "mapa rzęs",
    "mapowanie rzęs",
    "mapowanie rzęs dla początkujących",
    "mapa rzęs kocie oko",
    "strefy w mapowaniu rzęs",
    "jak zmierzyć rzęsy naturalne",
    "naklejki do mapowania rzęs",
  ],
  excerpt: "Narysuj mapę rzęs, a potem jej przestrzegaj: zmierz rzęsy naturalne, podziel płatek na pięć stref, zapisz długość i skręt, aplikuj rzęsy kotwiczące, uzupełnij i porównaj oboje oczu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-lam-theo-ban-do-mi-cho-khach-trong-studio"),
    alt: "Stylistka rzęs siedzi przy wezgłowiu leżanki w eleganckim gabinecie, pochylona nad leżącą klientką, a za nią stoi lustro w złotej ramie i łukowa lampa",
  },
  takeaways: [
    "Mapę rzęs rysujesz **na płatku pod oko**: kilka krótkich kresek dzieli linię rzęs na pięć stref, a pod każdą kreską zapisujesz długość i skręt.",
    "Rzęsy naturalne mierz, **patrząc prosto z góry**, nigdy z boku. Ich długość i moc wyznaczają granicę mapy.",
    "Drugie oko dostaje lustrzane odbicie mapy, a jego rzęsy naturalne **mierzysz od nowa**, zamiast kopiować liczby.",
    "Najpierw aplikuj **rzęsy kotwiczące**, po kilka w każdej strefie, żeby zobaczyć kształt stylizacji, gdy jeszcze łatwo go poprawić.",
    "Długości przechodzą płynnie ze strefy w strefę, bez skoków. Na końcu zapisz mapę na następne uzupełnianie.",
  ],
  intro: [
    "Jak zrobić mapowanie rzęs? Składa się z dwóch części: najpierw myślisz na płatku pod oko, potem aplikujesz dokładnie to, co zostało zapisane. Mapa dzieli linię rzęs na strefy i z góry ustala długość oraz skręt każdej z nich. Dzięki niej oczy wychodzą symetryczne, a stylizacja jest taka, jaką uzgodniono z klientką.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Mapowanie rzęs: rysowanie mapy krok po kroku” z kursu o rzęsach. Przykład to delikatne kocie oko dla klientki z oczami migdałowymi. Długości są tylko przykładem dla jednej klientki: prawdziwa mapa zawsze zależy od oczu i rzęs naturalnych osoby, która leży przed Tobą.",
  ],
  sections: [
    {
      id: "do-czego-sluzy-mapa-rzes",
      title: "Do czego służy mapa rzęs",
      blocks: [
        { p: "Mapa to przypominajka leżąca tuż przy linii rzęs. W trakcie pracy nie musisz pamiętać, ile milimetrów ma każda strefa, ani zgadywać, co zrobiono na drugim oku. Wszystko jest zapisane na płatku." },
        { p: "Ten artykuł dotyczy myślenia przed aplikacją. Aplikacja każdej rzęsy, od izolacji po odległość od powieki, wygląda dokładnie tak jak w artykule praktycznym [jak zrobić przedłużanie rzęs klasyczne](lesson:mi-classic). Który styl pasuje do jakiego kształtu oka i czym różnią się skręty J, B, C, CC, D i L, wyjaśnia artykuł teoretyczny [mapowanie rzęs: co to jest](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "przykladowa-mapa-rzes-na-delikatne-kocie-oko",
      title: "Przykładowa mapa rzęs na delikatne kocie oko",
      blocks: [
        { p: "To mapa z filmu lekcji, dla klientki z oczami migdałowymi." },
        {
          table: {
            head: ["Strefa", "Długość (przykład)", "Skręt (przykład)"],
            rows: [
              ["1, wewnętrzny kącik", "8 mm", "C"],
              ["2", "9 mm", "C"],
              ["3", "10 mm", "C"],
              ["4", "11 mm", "C"],
              ["5, zewnętrzny kącik", "12 mm", "C"],
            ],
          },
        },
        { img: { src: img("bo-mi-kieu-mat-meo-nhe-dai-dan-ve-duoi-mat"), alt: "Zbliżenie na zamknięte oko z gotowym klasycznym zestawem w stylu delikatnego kociego oka: rzęsy krótkie przy wewnętrznym kąciku i równomiernie coraz dłuższe w stronę zewnętrznego", caption: "Efekt przykładowej mapy: długość rośnie od wewnętrznego do zewnętrznego kącika, bez schodków." } },
        { note: "Te liczby są tylko przykładem dla jednej klientki. Długość w żadnej strefie nigdy nie może przekraczać tego, co udźwigną zmierzone rzęsy naturalne: tam, gdzie rzęsy są słabe, strefa dostaje krótszą i lżejszą rzęsę, choćby mapa wyglądała świetnie.", kind: "warn", title: "Nie kopiuj liczb" },
        { p: "Dwa częste warianty: przy stylu lalki najdłuższy punkt przypada dokładnie na kresce oznaczającej źrenicę. Przy lisim oku możesz też zapisać mocniejszy skręt dla strefy zewnętrznej, na przykład zmianę z C na D, żeby unieść zewnętrzny kącik." },
      ],
    },
    {
      id: "dwa-punkty-orientacyjne-do-zapamietania-i-kat-do-mierzenia",
      title: "Dwa punkty orientacyjne do zapamiętania i kąt do mierzenia",
      blocks: [
        { p: "Kiedy klientka jeszcze siedzi z otwartymi oczami i patrzy prosto przed siebie, zapamiętaj dwa punkty orientacyjne: **położenie źrenicy** i **najwyższy punkt brwi**. Gdy już leży z zamkniętymi oczami, nie możesz ich zobaczyć, a są ci potrzebne do ustawienia najdłuższego punktu stylizacji." },
        { p: "Podczas pomiaru i rysowania patrz na oko prosto z góry. Widok z boku przekłamuje długości i położenie stref, mapa jest błędna od początku i oczy nie będą się zgadzać." },
        { note: "Użyj cienkiego, nietoksycznego pisaka bezpiecznego dla skóry. Końcówka dotyka wyłącznie płatka, nigdy rzęs ani oka. Płatek musi być naprawdę płaski i równo przyklejony, bo to na nim rysujesz.", kind: "warn", title: "Pisak dotyka tylko płatka" },
      ],
    },
    {
      id: "czym-sa-rzesy-kotwiczace-i-dlaczego-aplikuje-sie-je-najpierw",
      title: "Czym są rzęsy kotwiczące i dlaczego aplikuje się je najpierw",
      blocks: [
        { p: "Rzęsy kotwiczące to kilka przedłużeń aplikowanych na początku w każdej strefie, dokładnie w długości z mapy. Są ramą całego zestawu. Patrząc na nie, od razu widzisz krzywą stylizacji: czy stopniowo unosi się ku zewnętrznemu kącikowi, czy gdzieś jest przerwa?" },
        { p: "To też najłatwiejszy moment na poprawki, bo na oku jest dopiero kilka rzęs. W niektórych salonach po aplikacji kotwic, gdy klej związał i oczy nie szczypią, klientka może usiąść i szybko spojrzeć w lustro. Jeśli w Twoim salonie tak się nie robi, stań przy wezgłowiu, spójrz z góry i porównaj oboje oczu, zanim zaczniesz uzupełniać." },
      ],
    },
    {
      id: "trzy-czeste-bledy-przy-pracy-wedlug-mapy-rzes",
      title: "Trzy częste błędy przy pracy według mapy rzęs",
      blocks: [
        {
          table: {
            head: ["Błąd", "Skutek", "Jak go uniknąć"],
            rows: [
              ["Mierzenie i rysowanie z boku", "Mapa jest błędna od początku, a oczy się nie zgadzają", "Patrz prosto z góry podczas mierzenia i rysowania"],
              ["Przepisanie mapy bez zmian na drugie oko", "Pomija się to, że rzęsy naturalne po obu stronach się różnią", "Odbij mapę, zmierz tę stronę od nowa i w razie potrzeby skoryguj długości"],
              ["Zbyt duży skok długości między strefami", "Linia rzęs wygląda schodkowo", "Pozwól długościom płynnie się zmieniać tam, gdzie strefy się stykają"],
            ],
          },
        },
        { p: "Wszystkich trzech błędów unikniesz, pracując powoli i uważnie patrząc na każdy krok." },
      ],
    },
    {
      id: "zapisz-mape-na-nastepne-uzupelnianie",
      title: "Zapisz mapę na następne uzupełnianie",
      blocks: [
        { p: "Płatek zdejmuje się na końcu wizyty, więc mapę trzeba przepisać, zanim klientka wyjdzie: styl oraz długość i skręt każdej strefy. Przy następnym [uzupełnianiu](lesson:mi-dam-thao) możesz ją powtórzyć dokładnie albo dostosować do życzeń klientki." },
        { p: "W VaraaAi miejscem na to są notatki wewnętrzne w [profilu klientki](lesson:khach-hang), widoczne tylko dla salonu. Każda stylistka, która zajmie się klientką następnym razem, może zastosować tę samą mapę. Termin uzupełnienia [zarezerwuj](lesson:lich-hen), gdy klientka jeszcze jest w salonie." },
        { note: "Długości w tym artykule (8–12 mm, skręt C) to tylko przykład dla jednej klientki; prawdziwa mapa zawsze zależy od oczu każdej klientki i mocy jej rzęs naturalnych, od tabeli producenta rzęs i zaleceń producenta kleju. Przepisy dotyczące usług i produktów kosmetycznych różnią się w poszczególnych krajach. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem do wykonywania usług.", kind: "info", title: "Uwaga" },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić mapowanie rzęs i pracować według mapy, krok po kroku",
    id: "jak-zrobic-mapowanie-rzes-i-pracowac-wedlug-mapy-krok-po-kro",
    after: "do-czego-sluzy-mapa-rzes",
    lead: "Jedenaście kroków w kolejności z filmu lekcji. Pierwsze sześć rysuje mapę, ostatnie pięć jej przestrzega.",
    supplies: [
      "Płatki pod oczy, przyklejone naprawdę płasko i równo",
      "Cienki, nietoksyczny pisak bezpieczny dla skóry albo gotowe naklejki do mapowania rzęs",
      "Przedłużenie o znanej długości do porównania albo mała linijka do rzęs",
      "Paletki rzęs w długościach z mapy oraz krótszy pasek na meszki",
      "Klej, pęsety i akcesoria jednorazowe jak w lekcji klasycznej",
    ],
    steps: [
      {
        name: "Konsultacja i wybór jednego stylu",
        text: "Klientka siedzi z otwartymi oczami i patrzy prosto przed siebie. Przyjrzyj się kształtowi oka i rzęsom naturalnym, zapytaj, czego oczekuje, pokaż jej przykładowe zdjęcia kilku stylów i wyjaśnij, który do niej pasuje i dlaczego. Zapamiętaj, gdzie jest źrenica i najwyższy punkt brwi. Nie zaczynaj, dopóki klientka się waha.",
        image: { src: img("tu-van-xem-anh-mau-kieu-mi-tren-may-tinh-bang"), alt: "Stylistka rzęs i klientka siedzą na kremowej sofie w gabinecie i oglądają na tablecie przykładowy styl rzęs; klientka uśmiecha się i wskazuje ekran" },
      },
      {
        name: "Przygotowanie jak w lekcji klasycznej",
        text: "Ułóż klientkę wygodnie, oczyść rzęsy, załóż płatki pod oczy i rozczesz rzęsy. Płatki muszą leżeć idealnie płasko i równo, bo za chwilę będziesz na nich rysować.",
      },
      {
        name: "Zmierz rzęsy naturalne",
        text: "Patrz na oko prosto z góry. Przy wewnętrznym kąciku, pośrodku i przy zewnętrznym kąciku trzymaj przedłużenie o znanej długości równolegle do rzęsy naturalnej, by porównać; niektóre stylistki używają małej linijki do rzęs. Zanotuj, jak długie i jak mocne są rzęsy w każdej strefie: to granica twojej mapy.",
        image: { src: img("do-mi-that-bang-mot-soi-mi-noi-da-biet-do-dai"), alt: "Pęseta w dłoni w czarnej rękawiczce trzyma przedłużenie równolegle do jednej z rzęs naturalnych klientki z zamkniętym okiem, żeby porównać długość" },
      },
      {
        name: "Podziel płatek na pięć stref",
        text: "Cienkim pisakiem narysuj na płatku kilka krótkich kresek, dzielących linię rzęs od wewnętrznego do zewnętrznego kącika na pięć stref. Można też użyć gotowych naklejek do mapowania. Zaznacz również położenie źrenicy zapamiętane, gdy klientka jeszcze siedziała.",
        image: { src: img("ve-vach-chia-nam-vung-tren-mieng-lot-mat"), alt: "Dłoń w czarnej rękawiczce trzyma cienki śliwkowy pisak i rysuje krótkie kreski na białym płatku pod zamkniętym okiem klientki, by zaznaczyć strefy", caption: "Pisak dotyka tylko płatka, daleko od rzęs i oka." },
      },
      {
        name: "Zapisz długość i skręt dla każdej strefy",
        text: "Zapisz je tuż pod każdą kreską. Dla delikatnego kociego oka z przykładu: 8, 9, 10, 11 i 12 mm od wewnętrznego do zewnętrznego kącika, wszystkie ze skrętem C. Tam, gdzie rzęsy naturalne są słabe, zapisz krótszą, lżejszą rzęsę.",
      },
      {
        name: "Odbij mapę na drugie oko",
        text: "Wewnętrzny kącik nadal jest strefą pierwszą, a zewnętrzny piątą. Zmierz rzęsy naturalne po tej stronie od nowa, bo oczy rzadko są identyczne, i w razie potrzeby skoryguj długości, żeby efekt był zrównoważony.",
      },
      {
        name: "Ułóż paletki w kolejności mapy",
        text: "Ułóż paski rzęs w kolejności mapy: najkrótsze na wewnętrzny kącik, potem coraz dłuższe. Miej pod ręką dodatkowy, krótszy pasek na meszki przy wewnętrznym kąciku. Dłonie nie muszą niczego szukać i mniej łatwo pomylić długości.",
        image: { src: img("xep-vi-mi-theo-thu-tu-ban-do"), alt: "Biała kamienna taca ze złotym obrzeżem widziana z góry: jasnoróżowa paletka z paskami rzęs ułożonymi od krótkich do długich, kamień jadeitowy z kroplą kleju, dwie pęsety i buteleczka kleju" },
      },
      {
        name: "Aplikuj rzęsy kotwiczące",
        text: "W każdej strefie najpierw zaaplikuj kilka rzęs dokładnie w długości z mapy. Technika jest klasyczna: wyizoluj jedną rzęsę naturalną, trzymaj podstawę z dala od powieki i nigdy na skórze. Spójrz na kotwice, by sprawdzić krzywą stylizacji.",
        image: { src: img("gan-mi-neo-o-tung-vung-theo-so-do"), alt: "Zbliżenie na zamknięte oko, na którym wzdłuż naturalnej linii rzęs w równych odstępach przyklejono kilka czarnych przedłużeń; oko spoczywa na białym płatku", caption: "Rzęsy kotwiczące: kilka rozmieszczonych w strefach, wystarczająco, by pokazać kształt stylizacji." },
      },
      {
        name: "Sprawdź kształt",
        text: "Jeśli twój salon pozwala, by klientka usiadła i spojrzała w lustro po aplikacji kotwic, zrób to, gdy klej już związał i oczy nie szczypią. W przeciwnym razie stań przy wezgłowiu, spójrz z góry i porównaj oczy. Popraw wszystko teraz, gdy jest na oku dopiero kilka rzęs.",
      },
      {
        name: "Uzupełniaj strefa po strefie",
        text: "Aplikuj pozostałe rzęsy strefa po strefie. Tam, gdzie strefy się stykają, pozwól, by długości zmieniały się stopniowo, aby linia pozostała miękka, bez schodków. Przeskakuj między strefami jak w lekcji klasycznej, żeby klej miał czas związać i nic się nie skleiło.",
      },
      {
        name: "Sprawdź symetrię, zakończ i zapisz mapę",
        text: "Stań przy wezgłowiu i spójrz z góry na oboje oczu jednocześnie: czy długość przy zewnętrznym kąciku, najdłuższy punkt i skręt są takie same po obu stronach? Dołóż kilka rzęs tam, gdzie czegoś brakuje, i rozczesz. Zdejmij płatki, gdy klientka ma jeszcze zamknięte oczy, podaj zalecenia pielęgnacyjne jak w lekcji klasycznej i zapisz mapę w jej profilu.",
        image: { src: img("kiem-tra-can-doi-hai-mat-tu-dau-giuong"), alt: "Klientka leżąca na leżance widziana od strony wezgłowia: oczy zamknięte, białe płatki nadal na miejscu, a dwie gotowe linie rzęs wyglądają podobnie" },
      },
    ],
  },
  faq: [
    {
      q: "Ile stref ma mapa rzęs?",
      a: "W tej lekcji linia rzęs jest podzielona na pięć stref, od wewnętrznego do zewnętrznego kącika, za pomocą kilku krótkich kresek narysowanych na płatku pod oko. Zamiast tego można użyć gotowych naklejek do mapowania. Długość i skręt każdej strefy zapisuje się pod jej kreską.",
    },
    {
      q: "Jakim pisakiem rysuje się mapę rzęs?",
      a: "Cienkim pisakiem, który jest nietoksyczny i bezpieczny dla skóry. Końcówka dotyka wyłącznie płatka pod oko, nigdy rzęs ani oka.",
    },
    {
      q: "Jakie długości wpisać w mapę rzęs na kocie oko?",
      a: "Przykład z lekcji to delikatne kocie oko: 8, 9, 10, 11 i 12 mm od wewnętrznego do zewnętrznego kącika, wszystkie ze skrętem C. To tylko przykład dla jednej klientki. Długość w żadnej strefie nigdy nie może przekraczać tego, co udźwigną tam rzęsy naturalne.",
    },
    {
      q: "Co to są rzęsy kotwiczące?",
      a: "Rzęsy kotwiczące to kilka przedłużeń aplikowanych na początku w każdej strefie, dokładnie w długości z mapy, jako rama zestawu. Pokazują, czy krzywa stylizacji jest dobra, a to najłatwiejszy moment na poprawki, bo na oku jest dopiero kilka rzęs.",
    },
    {
      q: "Czy mogę skopiować mapę rzęs z jednego oka na drugie?",
      a: "Nie bez zmian. Drugie oko dostaje lustrzane odbicie, z wewnętrznym kącikiem nadal jako strefą pierwszą i zewnętrznym jako piątą, ale rzęsy naturalne po tej stronie mierzysz od nowa i w razie potrzeby korygujesz długości. Celem jest zrównoważony wygląd, a nie dwie identyczne mapy.",
    },
    {
      q: "Dlaczego rzęsy naturalne mierzy się z góry?",
      a: "Patrzenie z boku przekłamuje długości i położenie stref. Jeśli mapa jest błędna od początku, oczy nie będą się zgadzać, choćby późniejsze kroki wykonano bardzo starannie.",
    },
  ],
  related: ["mi-mapping-hieu-dung", "mi-classic", "mi-hybrid", "mi-dam-thao"],
};

export default article;
