import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-co-ban-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "podstawy-strzyzenia-meskiego",
  lesson: "cat-nam-co-ban-hieu-dung",
  category: "hair",
  title: "Podstawy strzyżenia męskiego: nakładki do maszynki, trzymanie nożyczek i 6 częstych błędów",
  metaTitle: "Podstawy strzyżenia męskiego: nakładki, nożyczki, błędy",
  metaDescription:
    "Podstawy strzyżenia męskiego: części fryzury, numery nakładek, dźwignia maszynki, trzymanie nożyczek, nożyczki po grzebieniu, wtapianie, kontur i 6 błędów.",
  keyword: "podstawy strzyżenia męskiego",
  keywords: [
    "numery nakładek do maszynki",
    "jaką nakładkę wybrać na początek",
    "jak prawidłowo trzymać nożyczki fryzjerskie",
    "nożyczki po grzebieniu technika",
    "strzyżenie pod włos czy z włosem",
    "błędy w strzyżeniu męskim",
    "co ile tygodni strzyc się mężczyzna",
  ],
  excerpt: "Im krótsze męskie strzyżenie, tym bardziej widać każdy błąd. Co sprawia, że męska fryzura jest czysta i zrównoważona, wyjaśnione, zanim włączysz maszynkę.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-cat-toc-tu-van-kieu-toc-nam-cho-khach"),
    alt: "Barber w fioletowej kamizelce stoi obok klienta siedzącego przy lustrze w mosiężnej ramie i unosi włosy na czubku jego głowy, rozmawiając z nim",
  },
  takeaways: [
    "Przejście z krótkiego w długie zwykle leży wokół dwóch punktów orientacyjnych: **guza ciemieniowego** i **kości potylicznej**.",
    "Numer nakładki mówi tylko mniej więcej, ile długości zostaje, i zależy od marki. Zawsze zaczynaj od **dłuższej nakładki**.",
    "Strzyż pod włos, nakładka płasko, powoli, pociągnięciami zachodzącymi na siebie. Mocny nacisk albo przechylenie maszynki robią dziury.",
    "Najsłabsze miejsce to połączenie boków z górą: wtapiaj stopniowo z krótkiego w długie, aż przy przesunięciu dłoni w górę nie wyczujesz krawędzi.",
    "Krótkie strzyżenie zwykle trzyma kształt przez około **3–5 tygodni**. Powiedz o tym klientowi, żeby następną wizytę umówić we właściwym czasie.",
  ],
  intro: [
    "Kiedy ktoś zaczyna uczyć się podstaw strzyżenia męskiego, często zakłada, że krótkie cięcie jest łatwe. Jest odwrotnie: ponieważ włosy są krótkie, widać każdy błąd. Wgłębienie, krawędź, baczki, które do siebie nie pasują, i klient od razu widzi to w lustrze.",
    "Artykuł opiera się na lekcji VaraaAi Academy „Podstawy strzyżenia męskiego: zrozum je, żeby fryzura była czysta i zrównoważona” z kursu Fryzjerstwo, czyli na części teoretycznej tematu. Po jego przeczytaniu nazwiesz części męskiego strzyżenia, zrozumiesz numery nakładek, poprawnie chwycisz nożyczki i użyjesz lustra, żeby znaleźć własne błędy. Pracę na fotelu opisuje artykuł [strzyżenie męskie krok po kroku](lesson:cat-nam-co-ban).",
  ],
  sections: [
    {
      id: "czesci-meskiego-strzyzenia-i-dwa-punkty-orientacyjne-ktore-t",
      title: "Części męskiego strzyżenia i dwa punkty orientacyjne, które trzeba znać",
      blocks: [
        { p: "Barber i klient mogą rozmawiać o cięciu tylko wtedy, gdy oboje nazywają każdy obszar tak samo. Krótkie strzyżenie męskie ma pięć części." },
        {
          table: {
            head: ["Część", "Gdzie jest"],
            rows: [
              ["Góra", "Wierzch głowy, zwykle zostawiany najdłuższy"],
              ["Boki", "Po obu stronach, nad uszami"],
              ["Tył", "Okolica potyliczna z tyłu głowy"],
              ["Kark", "Sam dół z tyłu"],
              ["Kontur", "Wokół uszu, baczki i linia karku"],
            ],
          },
        },
        { img: { src: img("kieu-toc-nam-ngan-co-dien-nhin-nghieng"), alt: "Klient z profilu po strzyżeniu: krótkie boki miękko przechodzą w dłuższą górę zaczesaną do tyłu, ucho w pełni odsłonięte, z zaokrąglonym konturem wokół", caption: "Z boku widać górę, boki, baczek i kontur wokół ucha, bez wyraźnej linii między bokami a górą." } },
        { p: "Poza nazwami są dwa punkty orientacyjne, o których wspomina każda lekcja strzyżenia męskiego. **Guz ciemieniowy** to najszerszy fragment głowy po każdej stronie. **Kość potyliczna** to część, która lekko wystaje z tyłu. Przejście z krótkiego w długie zwykle leży wokół tych dwóch miejsc, więc znajdź je palcami na głowie klienta, zanim włączysz maszynkę." },
        { img: { src: img("kieu-toc-nam-ngan-nhin-tu-phia-sau-gay-tron"), alt: "Głowa mężczyzny widziana prosto od tyłu: kark i tył ostrzyżone krótko i stopniowo wydłużają się w dłuższe włosy powyżej, linia karku zaokrąglona", caption: "Od tyłu: kark na dole, okolica potyliczna nad nim. Włosy robią się dłuższe od karku w górę, wokół kości potylicznej." } },
      ],
    },
    {
      id: "numery-nakladek-do-maszynki-rozmiary-dzwignia-i-zaczynanie-o",
      title: "Numery nakładek do maszynki: rozmiary, dźwignia i zaczynanie od dłuższej",
      blocks: [
        { p: "Nakładka to plastikowy grzebień zapinany na ostrze maszynki. Numer na niej mówi mniej więcej, ile długości zostanie: im większy numer, tym dłuższe włosy. Ale każda marka jest trochę inna i ten sam numer może zostawić odrobinę więcej albo mniej. Tabelą, która dla ciebie obowiązuje, jest ta od marki maszynki, której używasz." },
        { img: { src: img("cac-cu-tong-do-tu-ngan-den-dai"), alt: "Pięć czarnych plastikowych nakładek do maszynki ustawionych od najmniejszej do największej na marmurowym blacie, obok maszynki i czarnego grzebienia", caption: "Nakładki w kolejności od krótkich do długich. Im dłuższe zęby, tym więcej zostaje włosów." } },
        { p: "Wiele maszynek ma też dźwignię z boku. Przesunięcie jej w górę lub w dół odrobinę przesuwa ostrze, więc przy tej samej nakładce włosy zostają trochę dłuższe albo krótsze. Barberzy często używają jej do płynnego przejścia między dwiema sąsiednimi nakładkami." },
        { p: "Najważniejsza zasada dotycząca nakładek jest krótka: zawsze zaczynaj od dłuższej. Zawsze możesz zdjąć więcej. Gdy jest za krótko, zostaje tylko czekać, aż odrośnie." },
        { note: "W razie wątpliwości załóż nakładkę o rozmiar dłuższą. Przejście jeszcze raz krótszą zajmuje minutę, a zbyt krótkie cięcie każe klientowi czekać tygodniami.", kind: "tip", title: "Z praktyki zawodowej" },
      ],
    },
    {
      id: "jak-trzymac-nozyczki-fryzjerskie-i-jak-prowadzic-maszynke",
      title: "Jak trzymać nożyczki fryzjerskie i jak prowadzić maszynkę",
      blocks: [
        { h3: "Trzymanie nożyczek: rusza się tylko jedno ostrze" },
        { p: "Kciuk w jednym oczku, palec serdeczny w drugim, mały palec opiera się na ogonku. Podczas cięcia rusza się tylko ostrze z kciukiem, a drugie stoi w miejscu. Dzięki temu linia jest prosta i włosy nie są spychane z miejsca." },
        { p: "Podczas czesania wielu barberów zdejmuje kciuk i chwyta nożyczki w dłoń, żeby grzebień i nożyczki sobie nie przeszkadzały. Niezależnie od tego, czy tniesz, czy czeszesz, nigdy nie kieruj końcówek w stronę twarzy klienta." },
        { h3: "Maszynka: pod kierunek wzrostu włosów" },
        { p: "Strzyżenie pod włos unosi włosy, więc ostrze tnie równiej. Trzymaj nakładkę płasko na głowie i poruszaj się powoli i równo, a każde pociągnięcie niech trochę zachodzi na poprzednie. Na karku i wokół wirów włosy rosną w kilku kierunkach, więc te miejsca przejdź też z kilku innych stron." },
        { note: "Jeśli mocno wciśniesz maszynkę w głowę albo ją przechylisz, tak że ostrze wbije się we włosy, to miejsce będzie krótsze niż reszta: dziura, którą naprawdę widać. Wystarczy lekka ręka i płaska nakładka.", kind: "warn", title: "Błąd początkującego przy maszynce" },
      ],
    },
    {
      id: "nozyczki-po-grzebieniu-i-maszynka-po-grzebieniu-wtapianie-kr",
      title: "Nożyczki po grzebieniu i maszynka po grzebieniu: wtapianie krótkiego w długie",
      blocks: [
        { p: "Są dwa sposoby wtapiania krótkich włosów w długie i oba działają na tej samej zasadzie. Grzebień leży blisko głowy, zębami lekko odchylonymi na zewnątrz. Wszystko, co wystaje między zębami, jest ścinane. Kąt grzebienia decyduje o tym, czy włosy zostaną dłuższe, czy krótsze." },
        {
          table: {
            head: ["Metoda", "Jak", "Efekt"],
            rows: [
              ["Nożyczki po grzebieniu", "Ostrze biegnie równolegle do grzebienia", "Miękkie przejście"],
              ["Maszynka po grzebieniu", "Maszynka biegnie wzdłuż grzebienia", "Szybciej i równiej"],
            ],
          },
        },
        { img: { src: img("tong-do-tren-luoc-noi-hai-ben-len-dinh"), alt: "Barber trzyma czarny grzebień unoszący warstwę włosów klienta, a drugą ręką prowadzi maszynkę bez nakładki wzdłuż grzbietu grzebienia", caption: "Maszynka po grzebieniu: grzebień unosi włosy, a maszynka zbiera to, co wychodzi między zębami." } },
        { p: "Z nożyczkami czy z maszynką grzebień zawsze idzie w górę, równo, bez dłuższego zatrzymywania się w jednym miejscu. Jeśli się zatrzymasz, powstaje stopień." },
        { h3: "Krawędź między bokami a górą" },
        { p: "Najczęściej męskie strzyżenie psuje się w miejscu, gdzie boki spotykają górę. Boki są ścięte krótko maszynką, góra zostaje długa i pośrodku zostaje twarda krawędź. Z boku wygląda to jak stopień." },
        { img: { src: img("loi-duong-go-cung-giua-hai-ben-va-dinh"), alt: "Mężczyzna z profilu z bardzo krótkimi bokami kończącymi się ostrą poziomą linią na skroni, a długie włosy z góry zwisają nad nią jak dach", caption: "Przykład błędu: boki i góra nie są wtopione, zostaje twarda pozioma linia." } },
        { p: "Naprawa polega na stopniowym wtapianiu z krótkiego w długie, nożyczkami po grzebieniu albo dłuższą nakładką przeprowadzoną przez obszar pośredni. Rób to tak długo, aż przesuwając dłoń w górę, przestaniesz wyczuwać krawędź." },
      ],
    },
    {
      id: "rownowaga-kontur-i-6-czestych-bledow-w-strzyzeniu-meskim",
      title: "Równowaga, kontur i 6 częstych błędów w strzyżeniu męskim",
      blocks: [
        { p: "O profesjonalnym wyglądzie męskiego strzyżenia decydują równowaga i kontur. Linia wokół uszu jest czysta i naturalna, nieprzycięta zbyt wysoko. Obie baczki mają tę samą długość. Linia karku jest kwadratowa albo zaokrąglona, zależnie od preferencji klienta." },
        { p: "Nierówne baczki to bardzo częsty błąd, zwłaszcza gdy klient przechyla głowę. Poproś klienta, żeby trzymał głowę prosto i patrzył wprost w lustro, a potem przyłóż palec u dołu każdej baczki, żeby porównać obie naraz. Nie patrz też tylko z jednej strony: sprawdź w lustrze, z boku i od tyłu." },
        { img: { src: img("so-hai-ben-toc-mai-bang-hai-ngon-tay"), alt: "Barber stojący za klientem, który patrzy prosto przed siebie, przykłada oba palce wskazujące na tej samej wysokości po obu stronach jego twarzy, żeby porównać baczki", caption: "Głowa prosto, wzrok w lustro, dwa palce porównują obie strony jednocześnie." } },
        {
          table: {
            head: ["Błąd", "Dlaczego się zdarza", "Jak go uniknąć"],
            rows: [
              ["Dziura w bokach lub na karku", "Maszynka mocno wciśnięta albo przechylona, ostrze się wbiło", "Nakładka płasko, lekka ręka, ruch powolny"],
              ["Stopień w przejściu", "Grzebień zatrzymany w jednym miejscu", "Grzebień cały czas równo w górę"],
              ["Twarda krawędź na styku boków z górą", "Brak stopniowego wtopienia z krótkiego w długie", "Nożyczki po grzebieniu albo dłuższa nakładka pośrednio, aż krawędź zniknie"],
              ["Nierówne baczki", "Klient przechylił głowę, barber patrzył z jednej strony", "Głowa prosto, wzrok w lustro, dwa palce porównują"],
              ["Kontur za wysoko wokół ucha", "Linia wyszła ponad naturalną linię włosów", "Podążaj za naturalną linią wokół ucha"],
              ["Włosy sterczą jak jeż", "Gęste, sztywne włosy ścięte za krótko albo zbyt blisko wiru", "Zostaw trochę dłużej albo zdejmij trochę objętości, nie tnij krótko przy wirze"],
            ],
          },
        },
      ],
    },
    {
      id: "czyszczenie-maszynek-po-kazdym-kliencie-i-kiedy-nie-strzyc",
      title: "Czyszczenie maszynek po każdym kliencie i kiedy nie strzyc",
      blocks: [
        { p: "Po każdym kliencie wyczyść ostrze maszynki z włosów pędzelkiem, zdezynfekuj ostrze i nakładki zgodnie z instrukcją środka, a potem naoliwij ostrze. Naoliwione ostrze pracuje płynnie, mniej się nagrzewa i mniej szarpie. Grzebienie i nożyczki też czyści się i dezynfekuje po każdym kliencie. Ostrza brzytwy są jednorazowe." },
        { img: { src: img("chai-sach-toc-trong-luoi-tong-do"), alt: "Dwie dłonie w czarnych rękawiczkach nitrylowych małym pędzelkiem czyszczą ostrze maszynki z włosów na kamiennym blacie, obok leżą nakładki i spryskiwacz", caption: "Najpierw wyczyść włosy z ostrza pędzelkiem, potem zdezynfekuj i naoliwij." } },
        { note: "Rana, stan zapalny albo wszy na skórze głowy oznaczają brak strzyżenia. Zasady higieny w salonach różnią się w zależności od kraju, więc sprawdź przepisy obowiązujące tam, gdzie pracujesz. Szczegóły znajdziesz w lekcjach [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu) i [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam).", kind: "warn", title: "Zanim założysz pelerynę" },
      ],
    },
    {
      id: "czytanie-wlosow-i-szczerosc-wobec-klienta",
      title: "Czytanie włosów i szczerość wobec klienta",
      blocks: [
        { p: "Ta sama fryzura na dwóch różnych włosach daje dwa różne efekty. Przed cięciem przeczytaj włosy klienta, jak w artykule o [konsultacji włosów](lesson:toc-tu-van-chia-vung-hieu-dung)." },
        {
          ul: [
            "**Gęste, sztywne włosy.** Ścięte za krótko, sterczą prosto w górę i wyglądają jak jeż. Zostaw je trochę dłuższe albo zdejmij część objętości.",
            "**Cienkie włosy na górze.** Zostawione za długie, opadają płasko, rozdzielają się i jeszcze bardziej odsłaniają skórę głowy. Krótsze cięcie często wygląda na gęstsze.",
            "**Wiry na ciemieniu i karku.** Nie tnij tam zbyt blisko skóry.",
          ],
        },
        { img: { src: img("xoay-toc-o-dinh-dau"), alt: "Zbliżenie na ciemię mężczyzny od tyłu, ciemnobrązowe włosy rozchodzące się z jednego punktu wyraźną spiralą", caption: "Wir na ciemieniu. Włosy wokół niego rosną w kilku kierunkach i sterczą, jeśli ściąć je zbyt blisko." } },
        { p: "Gdy przeczytasz włosy, bądź szczery i zrób to przed cięciem, nie po nim. Jeśli klient chce bardzo krótkiego ciemienia, a jest tam silny wir, powiedz mu, że włosy będą sterczeć. Jeśli przynosi zdjęcie kogoś z gęstymi, sztywnymi włosami, a jego własne są cienkie i delikatne, powiedz wyraźnie, że kształt da się zrobić, ale nie będzie wyglądać dokładnie jak na zdjęciu. Jeśli chce fryzury, która wymaga produktu każdego ranka, a nigdy go nie używa, zaproponuj łatwiejszą." },
        { p: "Warto też powiedzieć klientowi, że krótkie strzyżenie zwykle trzyma kształt przez około 3–5 tygodni. W VaraaAi możesz zapisać nakładkę i długość każdego klienta w [kartotece klientów](lesson:khach-hang), a potem przypomnieć o ponownej wizycie po kilku tygodniach z pomocą [karty lojalnościowej](lesson:the-khach-quen) albo wiadomości, żeby fryzura zawsze była wyraźna." },
      ],
    },
  ],
  faq: [
    {
      q: "Co oznaczają numery nakładek do maszynki?",
      a: "Numer na nakładce mówi mniej więcej, ile długości zostaje po strzyżeniu: im większy numer, tym dłuższe włosy. Rzeczywista długość dla tego samego numeru różni się między markami, więc sprawdź tabelę maszynki, której używasz. W razie wątpliwości zacznij od dłuższej nakładki.",
    },
    {
      q: "Od jakiej nakładki powinien zacząć początkujący?",
      a: "Zacznij od nakładki dłuższej niż docelowa długość. Przejście jeszcze raz krótszą nakładką zajmuje minutę, a zbyt krótko ścięte włosy odrastają tygodniami. Ta zasada obowiązuje przy każdej marce maszynek.",
    },
    {
      q: "Strzyże się pod włos czy z włosem?",
      a: "Pod kierunek wzrostu włosów. Unosi to włosy, więc ostrze tnie równiej. Trzymaj nakładkę płasko na głowie, poruszaj się powoli i zachodź pociągnięciami trochę na siebie. Na karku i wokół wirów włosy rosną w kilku kierunkach, więc przejdź je też z kilku innych stron.",
    },
    {
      q: "Jak prawidłowo trzymać nożyczki fryzjerskie?",
      a: "Kciuk w jednym oczku, palec serdeczny w drugim, mały palec opiera się na ogonku. Podczas cięcia rusza się tylko ostrze z kciukiem, a drugie stoi w miejscu, dzięki czemu linia jest prosta i włosy nie są spychane na bok. Nigdy nie kieruj końcówek w stronę twarzy klienta.",
    },
    {
      q: "Dlaczego w męskim strzyżeniu widać linię między bokami a górą?",
      a: "Bo boki ścięto krótko maszynką, a górę zostawiono długą, bez stopniowego wtopienia z krótkiego w długie. Napraw to nożyczkami po grzebieniu albo dłuższą nakładką przeprowadzoną przez obszar pośredni, aż po przesunięciu dłoni w górę nie wyczujesz krawędzi.",
    },
    {
      q: "Co ile tygodni mężczyzna powinien się strzyc?",
      a: "Krótkie strzyżenie zwykle trzyma kształt przez około 3–5 tygodni. Barber powinien powiedzieć o tym klientowi po skończeniu, żeby następną wizytę umówić we właściwym czasie, a fryzura pozostała zadbana.",
    },
  ],
  related: ["cat-nam-co-ban", "toc-tu-van-chia-vung-hieu-dung", "cat-nam-fade-hieu-dung", "ve-sinh-dung-cu"],
};

export default article;
