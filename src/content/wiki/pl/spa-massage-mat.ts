import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "masaz-twarzy-krok-po-kroku",
  lesson: "spa-massage-mat",
  category: "spa",
  title: "Masaż twarzy krok po kroku: 12 etapów od pierwszego dotyku po przytrzymanie przy skroniach",
  metaTitle: "Masaż twarzy krok po kroku: 12 etapów, właściwy kierunek",
  metaDescription:
    "Masaż twarzy krok po kroku: pytania o alergie, pozycja, olejek, szyja i ramiona, żuchwa i policzki, czoło, okolice oczu, ucisk z przytrzymaniem i notatki.",
  keyword: "masaż twarzy krok po kroku",
  keywords: [
    "masaż relaksacyjny twarzy krok po kroku",
    "masaż klasyczny twarzy krok po kroku",
    "masaż twarzy ruchy krok po kroku",
    "w którą stronę masować twarz",
    "ile powinien trwać masaż twarzy",
    "jak masować okolice oczu",
  ],
  excerpt: "Kompletny masaż twarzy: od ramion i szyi w górę do żuchwy, policzków, czoła i oczu, potem ucisk z przytrzymaniem i zakończenie. Z liczbą powtórzeń, ilością olejku i czterema częstymi błędami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("dat-tay-len-vai-khach-truoc-khi-massage-mat"),
    alt: "Kosmetyczka stoi przy wezgłowiu leżanki z obiema otwartymi dłońmi lekko ułożonymi na ramionach klientki leżącej z zamkniętymi oczami; za nimi łukowe okno i biała orchidea",
  },
  takeaways: [
    "Masaż twarzy wykonuje się na czystej skórze, przez około **10–20 minut**, zależnie od zabiegu w salonie.",
    "Stała kolejność: ramiona i szyja, żuchwa i policzki, okolice ust, czoło, okolice oczu, ucisk z przytrzymaniem, zakończenie. Od dołu do góry, a oczy na końcu.",
    "Każde pociągnięcie na twarzy biegnie **w górę i na zewnątrz**; każdy ruch powtórz mniej więcej trzy do sześciu razy.",
    "Przy zmianie ruchu zawsze zostawiaj jedną dłoń na klientce, żeby się nie wzdrygnęła.",
    "Tam, gdzie skóra szybko się czerwieni, zmniejsz nacisk albo pomiń to miejsce. Zaczerwienienie z pieczeniem lub swędzeniem: przerwij, delikatnie przetrzyj skórę i przyłóż chłodny ręcznik.",
  ],
  intro: [
    "Masaż twarzy krok po kroku to żadna tajemnica: kilka ruchów głaskania, małych kółek i ucisku z przytrzymaniem, wykonywanych w niezmiennej kolejności. Trudne jest utrzymanie lekkiego nacisku, równego rytmu i dłoni na klientce przez całe dziesięć do dwudziestu minut.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Masaż twarzy krok po kroku” z kursu Spa i pielęgnacja skóry. Po lekturze wykonasz masaż twarzy w dwunastu etapach, od pierwszego pytania po notatki i posprzątaną leżankę. Czas masażu zależy od zabiegu w twoim salonie; olejki i kremy stosuje się zgodnie z instrukcją producenta.",
  ],
  sections: [
    {
      id: "kolejnosc-masazu-twarzy-od-dolu-do-gory-oczy-na-koncu",
      title: "Kolejność masażu twarzy: od dołu do góry, oczy na końcu",
      blocks: [
        { p: "Masaż twarzy wykonuje się zwykle po oczyszczeniu skóry, jako część zabiegu na twarz. Sekwencja z lekcji przechodzi przez siedem etapów:" },
        {
          ol: [
            "Ramiona i szyja",
            "Żuchwa i policzki",
            "Okolice ust",
            "Czoło",
            "Okolice oczu",
            "Ucisk z przytrzymaniem",
            "Zakończenie",
          ],
        },
        { p: "Kolejność biegnie od dołu do góry i od miejsc najmniej wrażliwych do najbardziej wrażliwego, czyli okolic oczu. Gdy dłonie docierają do oczu, klientka zdążyła się przyzwyczaić do twojego nacisku i rytmu." },
        { note: "Trzymaj się za każdym razem tej samej kolejności. Dłonie ją zapamiętują, rytm pozostaje równy i żadne miejsce nie zostaje pominięte.", kind: "tip", title: "Z praktyki zawodowej" },
        { p: "Ten artykuł dotyczy tylko praktycznej części. Dlaczego pociągnięcia biegną w górę, kiedy przełożyć wizytę i co masaż twarzy może, a czego nie może, opisuje lekcja [Masaż twarzy: korzyści](lesson:spa-massage-mat-hieu-dung)." },
      ],
    },
    {
      id: "liczba-powtorzen-ilosc-olejku-i-nacisk",
      title: "Liczba powtórzeń, ilość olejku i nacisk",
      blocks: [
        { p: "Poniższe liczby i nawyki dotyczą każdego etapu sekwencji." },
        {
          table: {
            head: ["Pamiętaj", "Jak", "Dlaczego"],
            rows: [
              ["Powtórzenia", "Około trzech do sześciu razy każdy ruch, zanim przejdziesz dalej", "Klientka ma czas poczuć ruch i się rozluźnić"],
              ["Ilość olejku", "Zacznij od odrobiny; dodaj trochę, jeśli dłonie ciągną skórę", "Za dużo zostawia twarz tłustą, a dłonie śliskie i trudne do kontrolowania"],
              ["Nacisk", "Uprzedź klientkę wcześniej, zapytaj ponownie przy ucisku z przytrzymaniem", "Każdy lubi inny nacisk"],
              ["Twoje dłonie", "Przy zmianie ruchu zawsze zostawiaj jedną dłoń na klientce", "Klientka się nie wzdryga i rozluźnia się głębiej"],
            ],
          },
        },
        { p: "Przy klientce z czerwoną, wrażliwą skórą sekwencję się skraca: ucisk z przytrzymaniem bardzo lekki albo wcale, bez oklepywania." },
      ],
    },
    {
      id: "cztery-czeste-bledy-w-masazu-twarzy",
      title: "Cztery częste błędy w masażu twarzy",
      blocks: [
        {
          table: {
            head: ["Błąd", "Skutek", "Jak naprawić"],
            rows: [
              ["Gwałtowne zdejmowanie obu dłoni i kładzenie ich z powrotem", "Klientka się wzdryga", "Zawsze zostawiaj jedną dłoń na klientce"],
              ["Paznokcie dotykające skóry", "Jest niekomfortowo, a skóra łatwo się rysuje", "Krótkie paznokcie, tylko opuszki palców"],
              ["Ciągłe rozmawianie", "Klientka nie może się odprężyć", "Zapytaj o nacisk, a potem pozwól jej odpoczywać"],
              ["Brak obserwacji skóry", "Umyka ci miejsce, które się czerwieni", "Tam, gdzie skóra szybko się czerwieni, zmniejsz nacisk albo pomiń to miejsce"],
            ],
          },
        },
      ],
    },
    {
      id: "kiedy-ominac-dane-miejsce-a-kiedy-przerwac-masaz",
      title: "Kiedy ominąć dane miejsce, a kiedy przerwać masaż",
      blocks: [
        {
          ul: [
            "Opryszczka, uszkodzona skóra lub oparzenie słoneczne: omiń to miejsce.",
            "Niedawne iniekcje, laser lub peeling: stosuj się do zaleceń osoby, która wykonała zabieg.",
            "Zaczerwienienie z pieczeniem lub swędzeniem w trakcie masażu: przerwij, delikatnie przetrzyj skórę i przyłóż chłodny ręcznik, tak jak w lekcji [Incydenty w salonie](lesson:xu-ly-su-co).",
          ],
        },
        { p: "Przypadki, w których odmawia się od razu, zebrano w lekcji [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
        { note: "Przepisy i nazwy zawodów dotyczące masażu różnią się w zależności od kraju. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Przepisy różnią się w zależności od kraju" },
      ],
    },
    {
      id: "po-masazu-twarzy-notatki-zeby-kazdy-mogl-kontynuowac",
      title: "Po masażu twarzy: notatki, żeby każdy mógł kontynuować",
      blocks: [
        { p: "Po każdym masażu warto zanotować trzy rzeczy: jakiego olejku użyto, jaki nacisk lubi klientka i które miejsca omijać. W VaraaAi wpisujesz je w notatkach wewnętrznych przy klientce na [liście klientów](lesson:khach-hang). Następnym razem, niezależnie od tego, czy zabieg zrobisz ty, czy ktoś z zespołu, klientka nie musi się powtarzać." },
        { img: { src: img("ghi-chu-noi-bo-sau-khi-massage-mat"), alt: "Kosmetyczka siedzi przy małym kamiennym biurku przy oknie i wpisuje notatki na tablecie; za nią stoi pusta leżanka", caption: "Zapisz notatki od razu po wyjściu klientki, póki wszystko dobrze pamiętasz." } },
        { p: "Jeśli twój salon sprzedaje masaż twarzy jako osobną usługę albo jako część pakietu zabiegów na twarz, [dodaj usługę](lesson:dich-vu) z dokładnym czasem trwania zabiegu w twoim salonie, żeby klienci mogli rezerwować ją online sami." },
      ],
    },
  ],
  howTo: {
    title: "Masaż twarzy krok po kroku: etapy po kolei",
    id: "masaz-twarzy-krok-po-kroku-etapy-po-kolei",
    after: "kolejnosc-masazu-twarzy-od-dolu-do-gory-oczy-na-koncu",
    lead: "Dwanaście etapów idzie w kolejności z filmu w lekcji, na czystej skórze bez makijażu.",
    supplies: [
      "Karta konsultacji klientki",
      "Olejek lub krem do masażu twarzy w butelce z pompką",
      "Czyste ręczniki, koc, opaska na włosy i pościel dla klientki",
      "Taboret z regulowaną wysokością przy wezgłowiu leżanki",
      "Gąbki kosmetyczne i ciepła woda, jeśli po masażu jest maska",
    ],
    steps: [
      {
        name: "Zapytaj klientkę i przygotuj dłonie",
        text: "Przeczytaj jeszcze raz kartę konsultacji i zapytaj o alergie na olejki, orzechy lub zapachy oraz o niedawne iniekcje, laser lub peelingi. Jeśli takie były, stosuj się do zaleceń osoby, która je wykonała; omijaj opryszczkę, uszkodzoną skórę i oparzenie słoneczne. Poproś klientkę o zdjęcie soczewek kontaktowych. Zdejmij pierścionki i zegarek, umyj ręce mydłem, osusz je i rozgrzej, jeśli są zimne.",
      },
      {
        name: "Ustaw klientkę i siebie",
        text: "Klientka leży na plecach pod ręcznikiem i kocem, widać tylko twarz, szyję i ramiona; zapytaj, czy jest jej ciepło i czy poduszka jest dobrze ustawiona. Usiądź na taborecie przy wezgłowiu, wyregulowanym tak, żeby plecy były proste, ramiona rozluźnione, a nadgarstki proste. Uprzedź klientkę, żeby powiedziała, jeśli nacisk będzie za mocny albo za słaby.",
      },
      {
        name: "Weź olejek",
        text: "Wypompuj odrobinę na dłoń i potrzyj dłonie o siebie, żeby ogrzać olejek. Zacznij od odrobiny i dodaj trochę, jeśli dłonie ciągną skórę. Za dużo zostawia twarz tłustą, a dłonie śliskie i trudne do opanowania.",
      },
      {
        name: "Pierwszy dotyk",
        text: "Połóż obie dłonie lekko na ramionach klientki i zostaw je w bezruchu na kilka oddechów, a potem delikatnie dociśnij ramiona w dół. Ten dotyk daje klientce znać, że masaż się zaczął i może się rozluźnić.",
        image: { src: img("cai-cham-dau-tien-hai-tay-dat-len-vai"), alt: "Widok z góry: dwie dłonie kosmetyczki leżą płasko na obu ramionach klientki w białej opasce, która ma zamknięte oczy", caption: "Obie dłonie na ramionach, w bezruchu przez kilka oddechów, a potem delikatny nacisk w dół." },
      },
      {
        name: "Głaskanie szyi i ramion",
        text: "Przesuń lekko dłonie po bokach szyi w stronę obojczyków, a potem na zewnątrz po ramionach. Nie dotykaj przodu gardła i nie naciskaj głęboko na boki szyi, gdzie leżą naczynia krwionośne i tchawica. Powtórz kilka razy, powoli i równo.",
        image: { src: img("vuot-nhe-hai-ben-co-xuong-xuong-quai-xanh"), alt: "Dłonie kosmetyczki leżą lekko po obu stronach szyi klientki z zamkniętymi oczami, a palce wskazują w dół, w stronę obojczyków" },
      },
      {
        name: "Głaskanie żuchwy i policzków",
        text: "Głaszcz od środka brody wzdłuż linii żuchwy aż przed uszy. Potem głaszcz od boków nosa, pod kośćmi policzkowymi, w górę do skroni. Obie dłonie poruszają się symetrycznie i równo, zawsze w górę i na zewnątrz, nigdy nie ciągnąc skóry w dół.",
        image: { src: img("vuot-tu-cam-theo-duong-ham-len-tai"), alt: "Dłonie kosmetyczki obejmują brodę i linię żuchwy klientki, a palce schodzą się na środku brody, gotowe do głaskania w stronę uszu", caption: "Od środka brody, wzdłuż żuchwy, do miejsca przed uszami." },
      },
      {
        name: "Małe kółka na policzkach, a potem wokół ust",
        text: "Opuszkami palca środkowego i serdecznego rysuj małe, lekkie kółka na policzkach i wzdłuż linii żuchwy, z każdym kółkiem przesuwając się trochę w górę od brody do skroni. Następnie połóż opuszki palców środkowych na środku brody i bardzo lekko zataczaj kółka wokół ust aż do boków nosa, a potem głaszcz od kącików ust na zewnątrz w stronę uszu. Nie ciągnij kącików ust i nie dopuść, żeby olejek dostał się na usta.",
      },
      {
        name: "Głaskanie czoła",
        text: "Połóż dłonie na czole i głaszcz od brwi w górę do linii włosów, jedna dłoń za drugą. Potem głaszcz poziomo od środka czoła na zewnątrz do skroni. Wiele osób trzyma napięcie na czole, gdy są zmęczone albo zmartwione, więc tutaj idź trochę wolniej i pozwól klientce oddychać równo.",
        image: { src: img("vuot-tran-tu-chan-may-len-chan-toc"), alt: "Jedna dłoń kosmetyczki leży płasko na czole klientki, a druga czeka, by podążyć za nią; klientka odpoczywa z zamkniętymi oczami na białym ręczniku", caption: "Jedna dłoń podąża za drugą, od brwi do linii włosów." },
      },
      {
        name: "Ślizg wokół oczu palcem serdecznym",
        text: "Używaj tylko palca serdecznego i najlżejszego nacisku. Przesuwaj go wzdłuż brwi na zewnątrz do skroni, a potem bardzo lekko zataczaj kółka wzdłuż kości pod okiem w stronę nasady nosa. Nigdy nie naciskaj na powieki i uważaj, żeby olejek nie dostał się do oczu.",
        image: { src: img("massage-quanh-mat-bang-ngon-ap-ut"), alt: "Opuszki palców kosmetyczki leżą lekko wzdłuż obu brwi klientki z zamkniętymi oczami i wskazują na zewnątrz, w stronę skroni" },
      },
      {
        name: "Ucisk z przytrzymaniem i lekkie oklepywanie, jeśli skóra nie jest wrażliwa",
        text: "Powoli naciskaj opuszkami palców między brwiami, potem pod kośćmi policzkowymi, potem przy skroniach; każdy punkt przytrzymaj kilka sekund i powoli zwolnij. Zapytaj, czy nacisk jest dobry. Przy czerwonej, wrażliwej skórze naciskaj bardzo lekko albo pomiń ten etap. Jeśli chcesz oklepywać, niech opuszki palców dotykają policzków szybko i lekko jak krople deszczu; na skórze wrażliwej bez oklepywania.",
        image: { src: img("an-giu-duoi-go-ma-khi-massage-mat"), alt: "Opuszki palców kosmetyczki delikatnie naciskają pod obiema kośćmi policzkowymi klientki z zamkniętymi oczami", caption: "Ucisk z przytrzymaniem pod kośćmi policzkowymi: naciskaj powoli, przytrzymaj kilka sekund, powoli zwolnij." },
      },
      {
        name: "Zakończ masaż",
        text: "Wykonaj kilka długich pociągnięć po całej twarzy, od brody przez policzki i czoło na zewnątrz do skroni, stopniowo zwalniając. Zakończ lekkim przytrzymaniem przy skroniach, a potem bardzo powoli unieś dłonie. Jeśli po masażu jest maska, zbierz nadmiar olejku ciepłą, wilgotną gąbką.",
      },
      {
        name: "Zapytaj klientkę, zrób notatki i posprzątaj",
        text: "Zapytaj klientkę, jak się czuje i czy nacisk był odpowiedni, i poproś, żeby od razu skontaktowała się z salonem, jeśli zaczerwienienie, pieczenie lub swędzenie nie mija. Zanotuj użyty olejek, nacisk, który lubi, i miejsca do ominięcia. Potem wrzuć ręczniki i opaskę do zamykanego kosza na pranie, przetrzyj leżankę i [umyj ręce](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Ile powinien trwać masaż twarzy?",
      a: "Podczas zabiegu na twarz masaż trwa zwykle około dziesięciu do dwudziestu minut, zależnie od zabiegu w danym salonie. Wykonuje się go po oczyszczeniu skóry, gdy nie ma już makijażu.",
    },
    {
      q: "W którą stronę masować twarz?",
      a: "Pociągnięcia na twarzy biegną w górę i na zewnątrz: od środka brody wzdłuż żuchwy do miejsca przed uszami, od boków nosa pod kośćmi policzkowymi do skroni i od brwi do linii włosów. Nigdy nie ciągnij skóry w dół ani nie pocieraj w tę i z powrotem. Tylko na szyi dłonie lekko suną w dół po bokach w stronę obojczyków.",
    },
    {
      q: "Od czego zacząć masaż twarzy?",
      a: "Zacznij od położenia obu dłoni na ramionach klientki i zostawienia ich w bezruchu na kilka oddechów. Potem trzymaj się kolejności: ramiona i szyja, żuchwa i policzki, okolice ust, czoło, okolice oczu, ucisk z przytrzymaniem i zakończenie. Sekwencja biegnie od dołu do góry i od miejsc najmniej wrażliwych do oczu.",
    },
    {
      q: "Ile razy powtarzać każdy ruch w masażu twarzy?",
      a: "Około trzech do sześciu razy każdy ruch, zanim przejdziesz do następnego. To wystarczy, żeby klientka poczuła ruch i się rozluźniła. Przy zmianie ruchu zawsze zostawiaj jedną dłoń na klientce.",
    },
    {
      q: "Jak masować okolice oczu, żeby nie zaszkodzić skórze?",
      a: "Używaj tylko palca serdecznego i najlżejszego nacisku. Przesuwaj go wzdłuż brwi do skroni, a potem lekko zataczaj kółka wzdłuż kości pod okiem w stronę nasady nosa. Nigdy nie naciskaj na powieki, nie dopuść do kontaktu olejku z oczami i poproś klientki z soczewkami kontaktowymi, żeby najpierw je zdjęły.",
    },
    {
      q: "Na co uważać przy masażu wrażliwej, łatwo czerwieniącej się skóry?",
      a: "Wykonuj mało ruchów i używaj najlżejszego nacisku. Ucisk z przytrzymaniem jest bardzo lekki albo go nie ma, bez oklepywania. W trakcie masażu zmniejsz nacisk albo pomiń każde miejsce, które szybko się czerwieni; jeśli skóra piecze lub swędzi, przerwij, delikatnie przetrzyj ją i przyłóż chłodny ręcznik.",
    },
  ],
  related: ["spa-massage-mat-hieu-dung", "spa-facial", "spa-massage-body", "spa-soi-da"],
};

export default article;
