import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/builder-gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "zel-budujacy-co-to-jest",
  lesson: "builder-gel-hieu-dung",
  category: "nail",
  title: "Żel budujący co to jest? BIAB, czym różni się od hybrydy, komu pasuje i po co mu apex",
  metaTitle: "Żel budujący co to jest? Biab a hybryda, apex, uzupełnianie",
  metaDescription:
    "Żel budujący co to jest: czym biab różni się od hybrydy, żel zdejmowany w acetonie czy twardy, komu pasuje, apex, odspajanie przy skórkach i uzupełnianie.",
  keyword: "żel budujący co to",
  keywords: ["żel budujący do paznokci co to jest", "żel budujący a hybryda", "czy żel budujący niszczy paznokcie", "apex w żelu budującym", "dlaczego żel budujący odchodzi przy skórkach", "co ile uzupełniać żel budujący", "co to jest rubber base"],
  excerpt: "Żel budujący (BIAB) to gęsty żel, który tworzy ramkę wspierającą naturalną płytkę. Czym różni się od hybrydy, komu pasuje, jaka ma być jego budowa i dlaczego się odspaja.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bo-mong-builder-gel-hong-sua-tu-nhien"),
    alt: "Dwie dłonie klientki spoczywają na kremowej poduszce, dziesięć krótkich paznokci pokrytych błyszczącym, naturalnym, mlecznoróżowym żelem budującym",
  },
  takeaways: [
    "Hybryda to powłoka, **żel budujący to ramka**: gęsty żel, który sam się wyrównuje i po utwardzeniu tworzy warstwę wspierającą naturalną płytkę.",
    "Żel budujący pasuje do cienkich, miękkich paznokci, które łatwo się łamią. **Nie przyspiesza wzrostu paznokci** i ich nie leczy.",
    "Nakładka jest cienka przy skórkach, cienka na końcu i najgrubsza w **apexie**, który leży nad strefą stresu.",
    "Odspajanie przy skórkach zwykle wynika ze zbyt szybkiego przygotowania, żelu dotykającego skóry, grubego progu na brzegu albo nakładki bez apexu.",
    "Uzupełnianie **co 3–4 tygodnie** to norma, bo odbudowuje apex. Jeśli stara warstwa nadal dobrze się trzyma, nie trzeba jej zdejmować w całości.",
  ],
  intro: [
    "Żel budujący, co to właściwie jest i dlaczego każda klientka ze słabymi paznokciami o niego pyta? To gęsty żel, często nazywany BIAB, od angielskiego „builder in a bottle”. Nałożony na naturalną płytkę tworzy ramkę, która sprawia, że paznokieć jest mocny, a nadal wygląda naturalnie. Ten sam zabieg wykonany bez zrozumienia, jak działa, odspaja się, łamie, a klientka nie wraca.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Żel budujący: zrozum go, by robić mocne, piękne paznokcie” z kursu Paznokcie. Na końcu będziesz umieć odróżnić żel budujący od hybrydy, wiedzieć, którym klientkom pasuje, a które powinny poczekać, rozumieć, dlaczego żel potrzebuje kształtu, i wyjaśnić klientce, po co regularne uzupełnianie.",
  ],
  sections: [
    {
      id: "zel-budujacy-biab-a-hybryda-jaka-jest-roznica",
      title: "Żel budujący (BIAB) a hybryda: jaka jest różnica",
      blocks: [
        { p: "Oba idą pod lampę i oba są w butelce, więc klientki często zakładają, że to to samo. Mają jednak inne zadania. Hybryda jest rzadka i cienka, służy głównie do koloru. Jest elastyczna i wygina się razem z paznokciem, ale nie czyni go sztywniejszym. Żel budujący jest znacznie gęstszy, jak miód. Położony na paznokciu sam się rozlewa i wyrównuje, co stylistki nazywają samopoziomowaniem. Po utwardzeniu w lampie staje się ramką podpierającą naturalną płytkę." },
        { img: { src: img("builder-gel-dac-sanh-nhu-mat-ong"), alt: "Dłoń w rękawiczce wyciąga pędzelek z butelki, gęsty, przezroczysty różowy żel budujący powoli spływa z powrotem do szyjki grubym strumieniem", caption: "Żel budujący jest gęsty i wolno płynie. Ta gęstość pozwala stylistce nadać nakładce kształt." } },
        {
          table: {
            head: ["Porównanie", "Hybryda", "Żel budujący"],
            rows: [
              ["Konsystencja", "Rzadka i cienka", "Gęsta jak miód, sama się wyrównuje"],
              ["Główne zadanie", "Kolor", "Ramka wspierająca naturalną płytkę"],
              ["Po utwardzeniu", "Elastyczna, wygina się z paznokciem, nie dodaje sztywności", "Sztywna warstwa, która nie pozwala paznokciowi się uginać"],
              ["Grubość i ciepło", "Cienka warstwa", "Grubsza warstwa; klientki często czują ciepło w pierwszych sekundach"],
            ],
          },
        },
        { p: "Najkrócej to zapamiętać tak: hybryda to powłoka, żel budujący to ramka. Jeden zestaw może mieć obie rzeczy, ramkę pod spodem i kolor na wierzchu. Jeśli nie czujesz się jeszcze pewnie z częścią kolorową, przeczytaj najpierw [czym jest hybryda i dlaczego się trzyma](lesson:gel-hieu-dung)." },
      ],
    },
    {
      id: "dwie-rodziny-zelu-budujacego-zdejmowany-w-acetonie-i-twardy",
      title: "Dwie rodziny żelu budującego: zdejmowany w acetonie i twardy",
      blocks: [
        { p: "Zanim otworzysz nową butelkę, sprawdź, do której rodziny należy, bo schodzą z paznokcia zupełnie inaczej." },
        {
          table: {
            head: ["Rodzina", "Co obejmuje", "Zdejmowanie"],
            rows: [
              ["Zdejmowany w acetonie", "Większość żeli budujących w butelce sprzedawanych jako BIAB oraz gęste bazy i rubber base", "Rozpuszcza się w acetonie"],
              ["Żel twardy", "Żel budujący, który nie rozpuszcza się w acetonie", "Spiłowuje się"],
            ],
          },
        },
        { img: { src: img("tho-nail-doc-huong-dan-tren-chai-gel"), alt: "Stylistka paznokci w kremowej bluzce stoi przy kamiennej półce z butelkami żelu i trzyma małą butelkę, czytając etykietę z tyłu" } },
        { note: "Trzy rzeczy do przeczytania w instrukcji producenta przed użyciem produktu: jak się go zdejmuje, jak długo się utwardza i pod jaką lampą. Nigdy nie stosuj wartości jednej marki do butelki innej marki.", kind: "info", title: "Czytaj instrukcję producenta" },
        { p: "Jak zdjąć każdy z tych typów, nie ścieniając naturalnej płytki, opisuje lekcja [jak prawidłowo zdjąć żel](lesson:thao-gel)." },
      ],
    },
    {
      id: "komu-pasuje-zel-budujacy-a-kto-powinien-poczekac",
      title: "Komu pasuje żel budujący, a kto powinien poczekać",
      blocks: [
        { p: "Najlepsza kandydatka ma cienkie, miękkie paznokcie, które łatwo się uginają, rozdwajają na końcu i łamią, gdy tylko trochę urosną. Ramka sprawia, że paznokieć nie jest codziennie wyginany, więc klientka może zachować długość własnych paznokci." },
        { img: { src: img("mong-mong-tach-lop-o-dau-mong"), alt: "Zbliżenie na cienki naturalny paznokieć, którego koniec rozdwoił się na warstwy i łuszczy się przezroczystymi łuskami", caption: "Cienkie paznokcie rozdwajające się na końcu: takie, które ramka z żelu budującego chroni najlepiej." } },
        { note: "Żel budujący nie przyspiesza wzrostu paznokci i ich nie leczy. Chroni je, żeby się nie łamały, gdy rosną. Nie obiecuj klientce, że po żelu paznokcie będą zdrowsze.", kind: "warn", title: "Mów dokładnie, co żel robi" },
        { p: "Są trzy przypadki, w których nie należy go robić albo jeszcze nie teraz:" },
        {
          ul: [
            "**Paznokcie, które wymagają lekarza.** Paznokieć odstający od łożyska, przebarwiony lub zgrubiały albo skóra wokół paznokcia opuchnięta, czerwona lub z ropą. Nie wykonuj zabiegu i zaproponuj wizytę u lekarza.",
            "**Klientka, która już reagowała na żel.** Objawy to swędzenie, zaczerwienienie lub pęcherze wokół paznokci po wcześniejszych zestawach.",
            "**Paznokcie obgryzione do końca.** Żel musi się połączyć z naturalną płytką. Gdy jej prawie nie ma, nie ma się czego trzymać, a żel ląduje blisko skóry. W takich przypadkach często lepiej przez jakiś czas zadbać o paznokcie, aż odrosną, a nakładkę zrobić potem.",
          ],
        },
        { img: { src: img("mong-can-sat-chua-nen-lam-builder-gel"), alt: "Dwie dłonie leżą na kremowym ręczniku, paznokcie obgryzione bardzo krótko, z postrzępionymi brzegami i suchą skórą wokół" } },
        { p: "Jak rozpoznać oznaki, przy których trzeba odmówić, opisuje lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam) w kursie Higiena i bezpieczeństwo." },
      ],
    },
    {
      id: "czym-jest-apex-i-jak-ma-byc-zbudowana-nakladka-z-zelu-buduja",
      title: "Czym jest apex i jak ma być zbudowana nakładka z żelu budującego",
      blocks: [
        { p: "Dobry zestaw z żelu budującego nie jest równo gruby jak deska. Ma kształt: cienki tuż przy skórkach, cienki na końcu i najgrubszy w jednym punkcie, zwanym **apexem**." },
        { p: "Powód to sposób, w jaki paznokieć znosi obciążenie. Codziennie klientka pisze na klawiaturze, otwiera pokrywki i zapina guziki. Paznokieć jest wypychany do góry i najchętniej łamie się w jednym miejscu: tam, gdzie wychodzi z łożyska i zaczyna się wolny brzeg. To strefa stresu. Apex leży dokładnie nad nią, odrobinę za nią. Żel jest tam najgrubszy i działa jak belka nośna, więc paznokieć się nie ugina. Zupełnie płaska nakładka robi odwrotnie: paznokieć codziennie dalej się wygina w górę i w dół, a żel stopniowo się odspaja." },
        { img: { src: img("diem-apex-builder-gel-nhin-tu-canh-ben"), alt: "Palec widziany z boku, przezroczysty różowy żel budujący tworzy łagodną krzywiznę, najwyższą mniej więcej pośrodku paznokcia", caption: "Widok z boku: cienko przy skórkach i na końcu, najwyżej w apexie." } },
        { p: "Patrząc na paznokieć od czoła, od strony końca, widać krzywiznę jak litera C. Żel ma ją równo odwzorowywać po obu stronach. Wzdłuż wałów bocznych żel pozostaje smukły i zgrabny, prosto wzdłuż brzegu paznokcia, nigdy nie wybrzusza się i nie wpływa na skórę." },
        { img: { src: img("do-cong-chu-c-nhin-tu-dau-mong"), alt: "Czubek palca skierowany prosto w obiektyw, pokryty żelem wolny brzeg pokazuje równy łuk w kształcie litery C po obu stronach" } },
        { note: "Wyrób sobie nawyk sprawdzania każdego paznokcia w trzech widokach: z góry, z boku i od czoła. Sam widok z góry bardzo słabo pokazuje nakładkę płaską albo przechyloną na jedną stronę.", kind: "tip", title: "Trzy widoki" },
      ],
    },
    {
      id: "dlaczego-zel-budujacy-odchodzi-przy-skorkach-po-tygodniu",
      title: "Dlaczego żel budujący odchodzi przy skórkach po tygodniu",
      blocks: [
        { p: "Klientka, która wraca po tygodniu z żelem odspojonym przy skórkach, to jeden z najczęstszych problemów przy tym zabiegu. Zwykle sprowadza się do jednej z czterech przyczyn." },
        {
          table: {
            head: ["Przyczyna", "Co się dzieje", "Jak tego uniknąć"],
            rows: [
              ["Pośpiech przy przygotowaniu", "Na płytce został tłuszcz, wilgoć lub połysk albo cienki film skórek, więc żel nie może się związać", "Pracuj na sucho, usuń film, zmatuj połysk, odtłuść i nie dotykaj płytki palcami"],
              ["Żel dotyka skóry", "Żel wpływa w kąciki lub na skórki, a rosnąca skóra go podnosi", "Zostaw szczelinę cienką jak włos między żelem a skórą"],
              ["Zbyt grube brzegi", "Przy brzegu powstaje próg, który odskakuje przy lada zahaczeniu", "Przy skórkach i wzdłuż wałów bocznych żel ma być cienki"],
              ["Brak apexu", "Paznokieć codziennie się ugina, aż żel tego nie wytrzyma", "Zbuduj najwyższy punkt nad strefą stresu"],
            ],
          },
        },
        { img: { src: img("loi-gel-tran-vao-da-o-chan-mong"), alt: "Zbliżenie na czerwony paznokieć z żelem, który rozlał się poza płytkę na skórę przy skórkach i w kącikach", caption: "To zdjęcie pokazuje błąd: żel zalał skórę przy skórkach. Taka warstwa odspaja się, gdy skóra rośnie, a niewyutwardzony żel na skórze może też prowadzić do uczulenia." } },
      ],
    },
    {
      id: "zel-budujacy-pieczacy-w-lampie-i-ryzyko-uczulenia-na-zel",
      title: "Żel budujący pieczący w lampie i ryzyko uczulenia na żel",
      blocks: [
        { p: "Żel podczas utwardzania wydziela ciepło, a im grubsza warstwa, tym więcej. Żel budujący jest grubszy niż hybryda, więc klientki często czują pieczenie w pierwszych sekundach. Wiele lamp ma tryb o niskim cieple, a niektórzy producenci zalecają krótkie wstępne utwardzenie przez kilka sekund, żeby ustalić żel przed pełnym utwardzaniem. Postępuj według instrukcji marki, której używasz." },
        { img: { src: img("den-led-ho-builder-gel"), alt: "Biała kopułowa lampa LED do paznokci na kamiennym stole, żarówki w środku świecą fioletowo-niebieskim światłem" } },
        {
          ul: [
            "Jeśli klientka czuje ciepło, niech na kilka sekund wyjmie dłoń, a potem włoży ją z powrotem i nadal utwardzaj przez pełny czas. Nigdy nie każ klientce znosić bólu: zbyt duże ciepło może uszkodzić łożysko paznokcia.",
            "Pracuj w dwóch umiarkowanych warstwach zamiast jednej bardzo grubej. Cieńsza warstwa nagrzewa się mniej i równiej się utwardza.",
            "Nie przerywaj utwardzania w połowie. Niedoutwardzony żel łatwo odstaje i częściej powoduje uczulenie.",
          ],
        },
        { h3: "Trzy zasady dotyczące uczulenia" },
        {
          ol: [
            "Niewyutwardzony żel nigdy nie dotyka skóry klientki ani twojej.",
            "Żel musi się utwardzić całkowicie: lampa zalecana przez producenta, pełny czas i żadnych zbyt grubych warstw.",
            "Pył z piłowania się odciąga, nigdy nie zdmuchuje, bo pył z niedoutwardzonego żelu też może uczulać.",
          ],
        },
        { note: "W UE produkty do paznokci zawierające HEMA muszą mieć oznaczenie „wyłącznie do użytku profesjonalnego” i „może powodować reakcję alergiczną” ([rozporządzenie (UE) 2020/1682](https://eur-lex.europa.eu/eli/reg/2020/1682/oj/eng)). Produkty do paznokci zawierające TPO są zakazane, więc sprawdź zapasy w swoim salonie. Przepisy różnią się w zależności od kraju, dlatego sprawdź te, które obowiązują tam, gdzie pracujesz.", kind: "warn", title: "Przepisy dotyczące składników" },
        { p: "Więcej na ten temat jest w lekcji [Alergie i chemikalia](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "co-ile-uzupelniac-zel-budujacy-i-co-powiedziec-klientce",
      title: "Co ile uzupełniać żel budujący i co powiedzieć klientce",
      blocks: [
        { p: "Gdy paznokieć rośnie, żel powoli przesuwa się ku końcowi i zabiera ze sobą apex. Ramka przesuwa się do przodu, paznokieć staje się przeciążony na końcu i łatwiej się łamie i odspaja. Dlatego klientka zwykle wraca co 3–4 tygodnie na uzupełnianie: stylistka spiłowuje starą warstwę cieniej, pokrywa nowy odrost przy skórkach i odbudowuje apex we właściwym miejscu." },
        { img: { src: img("builder-gel-moc-ra-can-dam-lai"), alt: "Zbliżenie na odrośnięty paznokieć z żelem budującym, widać pasek gołej naturalnej płytki bez żelu przy skórkach", caption: "Po kilku tygodniach odrost widać przy skórkach, a apex przesunął się ku końcowi." } },
        { p: "Jeśli stara warstwa nadal dobrze się trzyma, możesz zrobić wiele uzupełnień, nie zdejmując jej w całości. Naturalna płytka unika wtedy kolejnych zdejmowań." },
        { p: "Reszta to szczera rozmowa z klientką. Wystarczy jedno zdanie: „Ta warstwa chroni twoje paznokcie przed łamaniem, żeby mogły rosnąć dłuższe. Nie sprawi, że będą rosnąć szybciej”. Potem dodaj:" },
        {
          ul: [
            "Jeśli się odspoi, nie odrywaj go ani nie podważaj. Wróć do salonu.",
            "Do zmywania i sprzątania noś rękawiczki.",
            "Codziennie nakładaj oliwkę do skórek wokół paznokci.",
          ],
        },
        { p: "Klientka, która rozumie, pomaga ci dbać o jej paznokcie. Gdy teoria jest jasna, przejdź do artykułu praktycznego [biab paznokcie: jak zrobić](lesson:builder-gel) i przepracuj go krok po kroku." },
      ],
    },
    {
      id: "wpisz-uzupelnianie-zelu-budujacego-do-kalendarza-rezerwacji",
      title: "Wpisz uzupełnianie żelu budującego do kalendarza rezerwacji swojego salonu",
      blocks: [
        { p: "Żel budujący żyje rytmem uzupełniania, więc salon powinien oferować je jako osobną usługę. W VaraaAi [dodajesz usługę](lesson:dich-vu) o nazwie „Uzupełnianie żelu budującego” z czasem, który naprawdę zajmuje w twoim salonie, a następne uzupełnianie rezerwujesz w [kalendarzu wizyt](lesson:lich-hen), zanim klientka wyjdzie. Klientka, która ma już termin, rzadko zapuszcza żel i nie dłubie w nim w domu." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy żel budujący to to samo co BIAB?",
      a: "BIAB, od angielskiego „builder in a bottle”, to nazwa, którą wiele salonów daje żelowi budującemu sprzedawanemu w butelce. Większość żeli budujących w butelce da się zdjąć w acetonie, to ta sama rodzina co gęste bazy i rubber base. Istnieje też żel twardy, który nie rozpuszcza się w acetonie i trzeba go spiłować.",
    },
    {
      q: "Czym różni się żel budujący od hybrydy?",
      a: "Hybryda jest cienka i rzadka, służy głównie do koloru i nie czyni paznokcia sztywniejszym. Żel budujący jest znacznie gęstszy, sam się wyrównuje i po utwardzeniu tworzy ramkę wspierającą naturalną płytkę. Hybrydę można nałożyć na wierzch nakładki z żelu budującego.",
    },
    {
      q: "Czy żel budujący sprawia, że paznokcie rosną szybciej lub są mocniejsze?",
      a: "Nie. Żel budujący nie przyspiesza wzrostu paznokci i ich nie leczy. Chroni paznokieć przed uginaniem się i łamaniem, gdy rośnie, dzięki czemu klientka zachowuje długość swoich naturalnych paznokci.",
    },
    {
      q: "Gdzie powinien być apex w żelu budującym?",
      a: "Apex to miejsce, gdzie żel jest najgrubszy. Leży nad strefą stresu, tam gdzie płytka wychodzi z łożyska i zaczyna się wolny brzeg, odrobinę za tym punktem. Okolica skórek i koniec paznokcia pozostają cienkie.",
    },
    {
      q: "Dlaczego żel budujący piecze w lampie?",
      a: "Żel podczas utwardzania wydziela ciepło, tym więcej, im grubsza warstwa, a żel budujący jest grubszy niż hybryda. Jeśli piecze, klientka wyjmuje dłoń na kilka sekund, potem wkłada ją z powrotem i kończy pełne utwardzanie. Pomaga też tryb o niskim cieple lub krótkie wstępne utwardzenie, jeśli zaleca je producent, oraz dwie umiarkowane warstwy zamiast jednej grubej.",
    },
    {
      q: "Co ile uzupełniać żel budujący?",
      a: "Zwykle co 3–4 tygodnie. Gdy paznokieć rośnie, apex przesuwa się ku końcowi, paznokieć jest przeciążony na końcu i łatwiej się łamie lub odspaja. Podczas uzupełniania stara warstwa jest spiłowywana cieniej, odrost zostaje pokryty, a apex odbudowany. Jeśli stara warstwa nadal dobrze się trzyma, nie trzeba jej zdejmować w całości.",
    },
  ],
  related: ["builder-gel", "gel-hieu-dung", "thao-gel-hieu-dung", "fill-mong-hieu-dung"],
};

export default article;
