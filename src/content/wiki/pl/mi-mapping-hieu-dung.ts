import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mapping-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "mapowanie-rzes-co-to-jest",
  lesson: "mi-mapping-hieu-dung",
  category: "lash",
  title: "Mapowanie rzęs: co to jest? Style przedłużania rzęs do kształtu oka i skręty J, B, C, CC, D, L",
  metaTitle: "Mapowanie rzęs co to jest? Style do kształtu oka i skręty",
  metaDescription:
    "Mapowanie rzęs planuje długość i skręt każdej strefy przed pierwszą rzęsą. Pięć stylów, co pasuje do oka okrągłego, opadającego i z opadającą powieką.",
  keyword: "mapowanie rzęs co to jest",
  keywords: [
    "mapa rzęs",
    "rzęsy kocie oko",
    "rzęsy efekt lalki",
    "rzęsy lisie oko",
    "rzęsy na opadającą powiekę",
    "skręty rzęs J B C CC D L",
    "rzęsy na opadające oczy",
  ],
  excerpt: "Mapa rzęs ustala długość i skręt każdej strefy linii rzęs. Pięć głównych stylów, do jakiego kształtu oka zwykle pasują i jak wybrać skręt.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-chon-do-dai-do-cong-tren-vi-mi-de-len-ban-do"),
    alt: "Stylistka rzęs z włosami upiętymi w wysoki kok siedzi przy oknie gabinetu, trzyma jasnoróżową paletkę z rzęsami i pęsetą wskazuje jeden z pasków",
  },
  takeaways: [
    "Mapowanie rzęs to **zaplanowanie długości i skrętu każdej strefy** linii rzęs, zanim zostanie nałożone pierwsze przedłużenie.",
    "O mapie decydują trzy rzeczy: kształt oka, rzęsy naturalne i życzenie klientki. Kształt oka oceniaj, gdy klientka **siedzi, ma otwarte oczy i patrzy prosto przed siebie**.",
    "Pięć głównych stylów to naturalny, lalka, kocie oko, wiewiórka i lisie oko. Różni je to, gdzie leży **najdłuższy punkt**.",
    "Skręty biegną od prawie prostych (J, B) do mocno podkręconych (CC, D); wybieraj według **kierunku wzrostu rzęsy naturalnej**, żeby podstawa przedłużenia przylegała wzdłuż niej.",
    "Zestawienia stylu i kształtu oka to częste tendencje, a nie reguły. Każdą klientkę trzeba obejrzeć osobiście.",
  ],
  intro: [
    "Mapowanie rzęs, co to jest? To narysowanie mapy linii rzęs: zdecydowanie, które przedłużenie trafi gdzie, zanim cokolwiek zaaplikujesz. Przy tych samych dłoniach i tej samej technice sama zmiana długości i skrętu strefa po strefie potrafi sprawić, że oczy wyglądają na większe, dłuższe albo smutniejsze. Mapowanie to myślowa część pracy z rzęsami.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Mapowanie rzęs: zrozum je, by wybrać styl pasujący do oka” z kursu o rzęsach. Nauczysz się odczytywać parę oczu, odróżniać pięć głównych stylów, rozumieć, dlaczego kocie oko może sprawić, że oczy opadające wyglądają na bardziej zmęczone, i dobierać skręt zgodny z kierunkiem wzrostu rzęs naturalnych.",
  ],
  sections: [
    {
      id: "czym-jest-mapowanie-rzes-i-dlaczego-zestaw-potrzebuje-mapy",
      title: "Czym jest mapowanie rzęs i dlaczego zestaw potrzebuje mapy",
      blocks: [
        { p: "Mapowanie to plan, który tworzysz przed pierwszą rzęsą. Stylistka dzieli linię rzęs na kilka stref od wewnętrznego do zewnętrznego kącika i dla każdej zapisuje dwie rzeczy: jak długie mają być rzęsy i jaki mają mieć skręt." },
        { p: "Z mapą oczy wychodzą jednakowo, a efekt jest dokładnie taki, jak ustalono z klientką. Bez niej pracuje się na wyczucie, a bardzo częsty skutek to klientka, która na końcu siada i widzi, że jedno oko wygląda na dłuższe od drugiego." },
        { p: "Ten artykuł dotyczy sposobu myślenia. Rysowanie kresek na płatku pod oko, zapisywanie liczb dla każdej strefy i aplikacja rzęs kotwiczących opisane są w artykule praktycznym [jak zrobić mapowanie rzęs](lesson:mi-mapping)." },
      ],
    },
    {
      id: "ocen-oczy-przed-wyborem-stylu-ksztalt-rzesy-naturalne-zyczen",
      title: "Oceń oczy przed wyborem stylu: kształt, rzęsy naturalne, życzenie klientki",
      blocks: [
        { h3: "Kształt oka" },
        {
          ul: [
            "**Migdałowe:** lekko wydłużone i zwężone na obu końcach.",
            "**Okrągłe:** szeroko otwarte, widać dużo tęczówki.",
            "**Z opadającą powieką:** fałd skóry od łuku brwiowego zwisa nad powieką.",
            "**Monolid:** gładka powieka bez załamania.",
            "**Opadające:** zewnętrzny kącik leży niżej niż wewnętrzny. **Uniesione:** zewnętrzny kącik leży wyżej.",
            "**Głęboko osadzone:** oczy leżą głęboko pod łukiem brwiowym.",
            "**Rozstaw:** oczy blisko osadzone lub szeroko rozstawione.",
          ],
        },
        { img: { src: img("dang-mat-hanh-nhan-tron-sup-mi-mot-mi"), alt: "Siatka czterech zbliżeń na oczy czterech Europejek patrzących prosto przed siebie, bez makijażu, z których każde ma inny kształt", caption: "Od lewej, od góry: oczy migdałowe, okrągłe, z opadającą powieką i monolid." } },
        { note: "Kształt oka oceniaj, gdy klientka siedzi z otwartymi oczami i patrzy prosto przed siebie. Gdy leży z zamkniętymi oczami, prawie wszystkie oczy wyglądają tak samo.", kind: "tip", title: "Oceń oczy, zanim klientka się położy" },
        { h3: "Rzęsy naturalne" },
        { p: "Długie lub krótkie, mocne lub cienkie, rosnące w dół, proste albo już podkręcone, z rzadszymi miejscami lub lukami. Zasada z [przedłużania rzęs klasycznego](lesson:mi-classic-hieu-dung) stoi ponad każdą mapą: przedłużenie nigdy nie jest dłuższe ani cięższe, niż rzęsa naturalna może unieść. Choćby mapa wyglądała świetnie, jeśli rzęsy naturalne jej nie udźwigną, nie zadziała." },
        { h3: "Czego chce klientka" },
        { p: "Naturalnego czy wyrazistego efektu, praca w biurze czy zbliżający się ślub. Zapytaj też, czy nosi okulary, bo zbyt długie lub zbyt mocno podkręcone rzęsy będą dotykać szkieł." },
      ],
    },
    {
      id: "glowne-style-przedluzania-rzes-naturalny-lalka-kocie-oko-wie",
      title: "Główne style przedłużania rzęs: naturalny, lalka, kocie oko, wiewiórka i lisie oko",
      blocks: [
        { p: "Tych pięć stylów to ogólne tendencje. Salony i marki rzęs nazywają je trochę inaczej, ale położenie najdłuższego punktu pozostaje takie samo." },
        {
          table: {
            head: ["Styl", "Jak rozłożona jest długość", "Jak wyglądają oczy"],
            rows: [
              ["Naturalny", "Idzie za naturalną linią rzęs: krótkie przy wewnętrznym kąciku, nieco dłuższe w stronę zewnętrznego, tylko trochę dłuższe od rzęs naturalnych", "Jak własne rzęsy klientki, tylko pełniejsze; pasuje prawie każdemu i jest bezpiecznym pierwszym zestawem"],
              ["Lalka (otwarte oko)", "Najdłuższe pośrodku oka, tuż nad źrenicą, krótsze ku obu końcom", "Większe, bardziej okrągłe i jaśniejsze"],
              ["Kocie oko", "Krótkie przy wewnętrznym kąciku, coraz dłuższe, najdłuższe przy zewnętrznym kąciku", "Wydłużone, z lekko uniesionym zewnętrznym kącikiem"],
              ["Wiewiórka", "Najdłuższe mniej więcej w zewnętrznej jednej trzeciej, a tuż przy zewnętrznym kąciku nieco krótsze", "Uniesione, bez ściągania zewnętrznego kącika w dół"],
              ["Lisie oko", "Wewnętrzna i środkowa część dość krótka i naturalna; tylko skrajna część dłuższa, zwykle mocniej podkręcona, skierowana w górę ku końcowi brwi", "Zewnętrzny kącik uniesiony, oko smukłe i wyraziste"],
            ],
          },
        },
        { img: { src: img("kieu-noi-mi-tu-nhien"), alt: "Blondynka patrzy prosto przed siebie w zestawie rzęs w stylu naturalnym: przedłużenia tylko nieznacznie dłuższe od jej własnych rzęs, stopniowo dłuższe ku zewnętrznym kącikom", caption: "Styl naturalny: idzie za własną linią rzęs klientki." } },
        { img: { src: img("kieu-noi-mi-bup-be-dai-nhat-o-giua-mat"), alt: "Blondynka patrzy prosto przed siebie w rzęsach w stylu lalki: najdłuższe przedłużenia pośrodku każdego oka, dzięki czemu oczy wyglądają na okrągłe i szeroko otwarte", caption: "Styl lalki: najdłuższy punkt jest pośrodku oka, nad źrenicą." } },
        { img: { src: img("kieu-noi-mi-mat-meo-dai-nhat-o-duoi-mat"), alt: "Blondynka patrzy prosto przed siebie w rzęsach kocie oko: krótkie przy wewnętrznych kącikach i najdłuższe przy zewnętrznych, co wydłuża oczy", caption: "Kocie oko: najdłuższy punkt jest przy zewnętrznym kąciku." } },
        { img: { src: img("kieu-noi-mi-mat-cao-nang-duoi-mat"), alt: "Blondynka patrzy prosto przed siebie w rzęsach lisie oko: rzęsy zewnętrzne dłuższe i skierowane w górę ku końcowi brwi", caption: "Lisie oko: długa jest tylko skrajna część, skierowana ku górze." } },
      ],
    },
    {
      id: "ktory-styl-rzes-zwykle-pasuje-do-jakiego-ksztaltu-oka",
      title: "Który styl rzęs zwykle pasuje do jakiego kształtu oka",
      blocks: [
        { p: "Tabela podaje to, co najczęściej się widuje. Daje punkt wyjścia do konsultacji i nigdy nie zastępuje oglądania prawdziwych oczu, które masz przed sobą." },
        {
          table: {
            head: ["Kształt oka", "Zwykle pasuje", "Na co uważać"],
            rows: [
              ["Migdałowe, małe oczy", "Lalka", "Styl naturalny nadal jest bezpiecznym wyborem na pierwszy zestaw"],
              ["Okrągłe", "Kocie oko, bo wydłuża oko", "Lalka może sprawić, że i tak okrągłe oko będzie zbyt okrągłe"],
              ["Blisko osadzone", "Kocie oko, bo przyciąga spojrzenie na zewnątrz", "Najdłuższy punkt leży przy zewnętrznym kąciku"],
              ["Szeroko rozstawione", "Akcent przy wewnętrznym kąciku i pośrodku", "Unikaj wydłużania zewnętrznego kącika"],
              ["Opadające", "Lalka albo przesunięcie najdłuższego punktu ku środkowi z większym skrętem w części zewnętrznej", "Unikaj najdłuższych rzęs przy zewnętrznym kąciku"],
              ["Z opadającą powieką, monolid", "Większy skręt, żeby rzęsy wznosiły się nad fałd i były widoczne", "Fałd skóry łatwo chowa rzęsy"],
              ["Głęboko osadzone", "Umiarkowana długość i skręt", "Zbyt długie lub zbyt podkręcone rzęsy mogą po otwarciu oczu dotykać górnej powieki lub łuku brwiowego"],
            ],
          },
        },
        { h3: "Oczy opadające i kocie oko: sytuacja, która zdarza się często" },
        { p: "Klientka z oczami opadającymi widzi w internecie zdjęcie kociego oka i chce dokładnie tego. Jeśli to zrobisz, najdłuższe, najcięższe rzęsy skupią się przy zewnętrznym kąciku i jeszcze bardziej go pociągną w dół. Oczy wyglądają na bardziej zmęczone i smutniejsze. Przy oczach opadających przesuń najdłuższy punkt bliżej środka i zastosuj mocniejszy skręt w części zewnętrznej, aby oko unieść." },
        { img: { src: img("loi-kieu-mat-meo-tren-mat-cup"), alt: "Zbliżenie na kobietę z oczami opadającymi w bardzo długich, gęstych przedłużeniach przy zewnętrznych kącikach, które zwisają poza kącik i sprawiają, że oczy wyglądają ciężko", caption: "Przykład błędu stylizacji: długie, ciężkie rzęsy skupione przy zewnętrznym kąciku jeszcze bardziej ciągną w dół oczy opadające." } },
        { img: { src: img("mat-sup-mi-voi-soi-mi-noi-cong-nhieu"), alt: "Zbliżenie na kobietę z opadającą powieką patrzącą prosto przed siebie: jej przedłużenia podkręcają się nad fałd skóry nad powieką, więc pozostają wyraźnie widoczne", caption: "Oczy z opadającą powieką: mocniejszy skręt pozwala rzęsom być widocznymi nad fałdem." } },
      ],
    },
    {
      id: "skrety-rzes-j-b-c-cc-d-l-i-kierunek-rzesy-naturalnej",
      title: "Skręty rzęs J, B, C, CC, D, L i kierunek rzęsy naturalnej",
      blocks: [
        { p: "Przedłużenia oznacza się literami, a idea jest prosta: biegną od prawie prostych do mocno podkręconych." },
        {
          table: {
            head: ["Skręt", "Kształt", "Efekt"],
            rows: [
              ["J, B", "Prawie proste", "Naturalny wygląd"],
              ["C", "Bardziej podkręcony niż J i B", "Najczęściej wybierany skręt"],
              ["CC, D", "Bardziej podkręcone niż C", "Wyraźniejsze rzęsy, bardziej otwarte oczy"],
              ["L", "Prosta podstawa, która potem wygina się w górę", "Niektóre stylistki wybierają go do rzęs naturalnych skierowanych w dół, żeby podstawa przylegała do rzęsy"],
            ],
          },
        },
        { img: { src: img("cac-do-cong-mi-noi-tu-gan-thang-den-cong-nhieu"), alt: "Sześć czarnych przedłużeń rzęs tej samej długości ułożonych w sześciu rzędach i widzianych z boku; skręt na końcu rośnie od górnego do dolnego rzędu", caption: "Skręt rośnie od góry do dołu; dolna rzęsa ma prostą podstawę, zanim wygnie się w górę jak litera L." } },
        { p: "Poza tymi sześcioma istnieje jeszcze kilka innych rodzajów. Każda marka podkręca rzęsy trochę inaczej, więc ta sama litera od dwóch producentów może nie wyglądać dokładnie tak samo." },
        { h3: "Dlaczego o skręcie decyduje rzęsa naturalna" },
        { p: "Podstawa przedłużenia musi przylegać płasko wzdłuż rzęsy naturalnej. Jeśli rzęsa naturalna rośnie prosto lub w dół, a przykleisz zbyt mocno podkręcone przedłużenie, dotyka jej tylko maleńki punkt: słabo się trzyma, szybko odpada i wygląda na wygięte. Przy rzęsach rosnących w dół niektóre stylistki wybierają typ z prostą podstawą, taki jak L, by podstawa przylegała do rzęsy, zanim się podkręci. Odwrotnie też jest źle: na rzęsie, która już jest podkręcona, zbyt proste przedłużenie sterczy." },
      ],
    },
    {
      id: "wyrownanie-obojga-oczu-i-szczera-konsultacja",
      title: "Wyrównanie obojga oczu i szczera konsultacja",
      blocks: [
        { p: "Oczy rzadko są identyczne. Rzęsy naturalne po jednej stronie mogą być dłuższe lub rzadsze niż po drugiej. Dlatego mapy nie kopiuje się dokładnie z jednego oka na drugie: celem jest zrównoważony wygląd i czasem oznacza to lekką korektę długości po jednej stronie." },
        { p: "Zanim zaczniesz, pokaż klientce przykładowe zdjęcia i szczerze powiedz, który styl pasuje do tych oczu i ile mogą unieść jej rzęsy naturalne. Nie kopiuj po prostu zdjęcia, które przyniosła. Powiedz, czy jej pasuje i dlaczego. Zaczynaj dopiero, gdy wspólnie się zgodzicie." },
        { note: "Zapisz styl oraz długość i skręt każdej strefy w notatkach wewnętrznych w [profilu klientki](lesson:khach-hang) w VaraaAi. Przy następnym [uzupełnianiu](lesson:mi-dam-thao-hieu-dung) każda stylistka salonu może powtórzyć tę samą mapę, a [termin uzupełnienia](lesson:lich-hen) możesz zarezerwować, zanim klientka wyjdzie.", kind: "tip", title: "Zachowaj mapę" },
        { note: "Style i propozycje do kształtów oka podane tutaj to ogólne tendencje z branży, a nie sztywne reguły; nazwy i skręty różnią się trochę między markami. Zawsze dobieraj według oczu każdej klientki i mocy jej rzęs naturalnych oraz stosuj zalecenia producentów rzęs i kleju. Przepisy dotyczące usług i produktów kosmetycznych różnią się w poszczególnych krajach. Ten artykuł jest materiałem szkoleniowym, a nie uprawnieniem do wykonywania usług.", kind: "info", title: "Uwaga" },
      ],
    },
  ],
  faq: [
    {
      q: "Mapowanie rzęs, co to jest?",
      a: "Mapowanie rzęs to plan przygotowany przed zestawem: linię rzęs dzieli się na kilka stref od wewnętrznego do zewnętrznego kącika i każda strefa dostaje długość oraz skręt. Z mapą oczy się zgadzają, a efekt jest taki, jak ustalono z klientką.",
    },
    {
      q: "Jaki styl rzęs jest najlepszy na oczy opadające?",
      a: "Przy oczach opadających zwykle najlepiej unikać najdłuższych rzęs przy zewnętrznym kąciku, bo długie, ciężkie rzęsy w tym miejscu jeszcze bardziej ciągną oko w dół. Pomaga styl lalki albo przesunięcie najdłuższego punktu ku środkowi z większym skrętem w części zewnętrznej. To częsta tendencja, a stylistka i tak musi obejrzeć konkretne oczy.",
    },
    {
      q: "Czy do oczu okrągłych lepsze jest kocie oko, czy styl lalki?",
      a: "Kocie oko zwykle pasuje do oczu okrągłych, bo je wydłuża. Styl lalki umieszcza najdłuższe rzęsy pośrodku oka, więc na oczach, które już są okrągłe, może sprawić, że będą wyglądać na zbyt okrągłe.",
    },
    {
      q: "Jaki skręt jest najlepszy na opadającą powiekę lub monolid?",
      a: "Przy opadającej powiece i monolidzie fałd skóry łatwo chowa rzęsy, więc zwykle potrzebują większego skrętu, żeby wznieść się nad fałd i być widoczne. Dokładny skręt nadal zależy od kierunku wzrostu rzęs naturalnych, bo podstawa przedłużenia musi przylegać wzdłuż rzęsy naturalnej.",
    },
    {
      q: "Czym różnią się skręty J, B, C, CC, D i L?",
      a: "Litery biegną od prawie prostych do mocno podkręconych: J i B są prawie proste i dają naturalny wygląd, C jest najczęściej wybieranym skrętem, a CC i D są bardziej podkręcone i sprawiają, że oczy wyglądają na bardziej otwarte. L ma prostą podstawę, a potem wygina się w górę. Marki podkręcają rzęsy trochę inaczej, więc ta sama litera może nie wyglądać identycznie.",
    },
    {
      q: "Czy mogę mieć długie, podkręcone rzęsy, jeśli noszę okulary?",
      a: "Zbyt długie lub zbyt mocno podkręcone rzęsy będą dotykać szkieł. Powiedz o tym stylistce rzęs na konsultacji, żeby długość i skręt dobrano do Twoich okularów.",
    },
  ],
  related: ["mi-mapping", "mi-classic-hieu-dung", "mi-hybrid-hieu-dung", "mi-mega-wispy-hieu-dung"],
};

export default article;
