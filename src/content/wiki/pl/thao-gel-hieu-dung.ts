import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thao-gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "czy-hybryda-niszczy-paznokcie",
  lesson: "thao-gel-hieu-dung",
  category: "nail",
  title: "Czy hybryda niszczy paznokcie? Dlaczego po zdjęciu hybrydy są cienkie i słabe i kiedy dać im przerwę",
  metaTitle: "Czy hybryda niszczy paznokcie? Cienkie i słabe po zdjęciu",
  metaDescription:
    "Czy hybryda niszczy paznokcie? Szkodzi dopiero zdejmowanie: żel zdejmowany acetonem i twardy, aceton a skóra i paznokcie, kiedy dać przerwę.",
  keyword: "czy hybryda niszczy paznokcie",
  keywords: [
    "czy zdejmowanie hybrydy niszczy paznokcie",
    "cienkie i słabe paznokcie po hybrydzie",
    "jak długo odrastają paznokcie po hybrydzie",
    "hybryda zdejmowana acetonem a twardy żel",
    "czy aceton niszczy skórę",
    "czy paznokcie potrzebują przerwy od hybrydy",
    "zdejmowanie hybrydy frezarką",
  ],
  excerpt: "Większość uszkodzeń paznokci powstaje przy zdejmowaniu, a nie przy nakładaniu żelu. Winne jest odrywanie i zdrapywanie. Dlaczego i jak zdjąć żel, żeby paznokcie zostały grube i zdrowe.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("u-acetone-thao-gel-quan-giay-bac-nam-ngon"),
    alt: "Dłoń klientki leży na poduszce pod ramię, wszystkie pięć opuszków ciasno owiniętych folią do zdjęcia żelu, obok mała klepsydra",
  },
  takeaways: [
    "Większość uszkodzeń paznokci powstaje **przy zdejmowaniu**, a nie przy nakładaniu. Winne jest odrywanie i zdrapywanie, a nie sam żel.",
    "Przerzedzony paznokieć nie robi się znów grubszy. Paznokcie u rąk rosną około 3 mm na miesiąc, więc zupełnie nowy paznokieć to mniej więcej 4–6 miesięcy.",
    "Zanim zaczniesz, rozpoznaj produkt: **żel zdejmowany acetonem** mięknie w acetonie, **twardy żel** się nie rozpuszcza i trzeba go spiłować.",
    "Żel musi się wzdąć, popękać i odejść sam. Tam, gdzie jeszcze trzyma, zawiń ponownie i namaczaj dłużej; nigdy nie zdrapuj.",
    "Aceton jest wysoce łatwopalny, razem z oparami: pracuj z wentylacją, z dala od płomieni i ciepła, i zamykaj butelkę zaraz po użyciu.",
  ],
  intro: [
    "Czy hybryda niszczy paznokcie? To pytanie zwykle pada po zestawie, który zostawił paznokcie cienkie, szorstkie i bolesne. Klientka siada, wyciąga dłonie i mówi, że ostatnio jej paznokcie są takie słabe, to pewnie przez hybrydę. Zapytasz trochę więcej i okazuje się, że ostatnio zauważyła odchodzący róg i oderwała całość w domu albo że stylistka w pośpiechu zdrapała hybrydę kopytkiem. W większości przypadków paznokcie niszczy nie sama hybryda, tylko zły sposób jej zdejmowania.",
    "Artykuł opiera się na lekcji VaraaAi Academy „Zdejmowanie hybrydy: zrozum je, żeby paznokieć przetrwał” z kursu dla stylistek paznokci, czyli teoretycznej połowie tematu zdejmowania żelu. Zrozumiesz, co dzieje się z płytką, gdy żel się odrywa, dlaczego trzeba przełamać top, co aceton robi ze skórą i paznokciem i kiedy poradzić klientce, żeby dała paznokciom przerwę. Praktyczne kroki znajdziesz w artykule [jak zdjąć hybrydę](lesson:thao-gel).",
  ],
  sections: [
    {
      id: "czy-hybryda-niszczy-paznokcie-dlaczego-po-zdjeciu-sa-cienkie",
      title: "Czy hybryda niszczy paznokcie: dlaczego po zdjęciu są cienkie i słabe",
      blocks: [
        { p: "Płytka paznokcia składa się z keratyny w bardzo wielu cienkich warstwach, ułożonych jak kartki książki. Utwardzony żel łączy się z górną warstwą bardzo mocno, często mocniej, niż warstwy paznokcia trzymają się nawzajem." },
        { p: "Dlatego odrywany żel nie schodzi czysto. Ciągnie za sobą kilka warstw naturalnego paznokcia i zostawia białe, szorstkie plamy na paznokciu, który jest teraz cienki i słaby. Mocne zdrapywanie metalowym kopytkiem robi tę samą szkodę inną drogą." },
        { img: { src: img("mong-mong-san-trang-sau-khi-cao-gel"), alt: "Zbliżenie na paznokieć po zdrapaniu żelu, powierzchnia w szorstkie białe plamy i kilka resztek czerwonego żelu", caption: "Skutek zdjęcia na siłę: biała, szorstka powierzchnia, z której zeszły górne warstwy paznokcia." } },
        { img: { src: img("tu-lot-son-gel-o-nha"), alt: "Zbliżenie na dwie dłonie kobiety, paznokciem jednej ręki podważa i odrywa czerwoną hybrydę z paznokcia drugiej", caption: "Czego nie robić: zauważyć odchodzący róg i oderwać resztę." } },
        { note: "Odchodzący róg nie jest zaproszeniem do podważenia reszty. Pozostały żel nadal jest mocno połączony z naturalnym paznokciem.", kind: "warn", title: "Odchodzący róg nie znaczy, że żel puścił" },
      ],
    },
    {
      id: "czy-cienkie-paznokcie-moga-znow-zgrubiec-i-ile-odrastaja",
      title: "Czy cienkie paznokcie mogą znów zgrubieć i ile odrastają",
      blocks: [
        { p: "Część paznokcia, która została przerzedzona, nie może znów zgrubieć. Płytka paznokcia to martwa tkanka; nie goi się jak skóra. Jedyna droga to poczekać, aż odrośnie nowy paznokieć i go zastąpi." },
        { p: "Paznokcie u rąk rosną powoli, tylko około 3 mm na miesiąc. Oznacza to, że zupełnie nowy paznokieć odrasta przez cztery do sześciu miesięcy. Minuta szybkiego odrywania i klientka płaci za to przez pół roku." },
        { p: "Ta liczba jest też szczerą odpowiedzią, gdy klientka pyta, kiedy jej paznokcie znów będą mocne. Oliwka chroni paznokieć i skórę przed wysychaniem, ale nie zastąpi paznokcia, który został utracony." },
      ],
    },
    {
      id: "zel-zdejmowany-acetonem-a-twardy-zel-dlaczego-roznica-ma-zna",
      title: "Żel zdejmowany acetonem a twardy żel: dlaczego różnica ma znaczenie przy zdejmowaniu",
      blocks: [
        { p: "Żeby prawidłowo zdjąć żel, najpierw trzeba wiedzieć, co jest na paznokciu. Są dwie grupy i schodzą w zupełnie inny sposób." },
        {
          table: {
            head: ["Grupa", "Co obejmuje", "Jak się zdejmuje"],
            rows: [
              ["Żel zdejmowany acetonem", "Większość hybryd i niektóre miękkie żele budujące", "Moczy się w acetonie, aż zmięknie, a potem delikatnie zsuwa"],
              ["Twardy żel", "Produkty, których aceton nie rozłoży, choćby moczyć je bardzo długo", "Spiłowuje się do cienka, zostawiając cienką warstwę bazy"],
            ],
          },
        },
        { p: "Jeśli klientka przychodzi z innego salonu i nie wiesz, co ma na paznokciach, zapytaj ją, wypróbuj na jednym paznokciu i zawsze przeczytaj instrukcję zdejmowania marki." },
        { h3: "Top to płaszcz przeciwdeszczowy zestawu" },
        { p: "Top jest zrobiony tak, żeby opierał się chemii i zarysowaniom. Przy nienaruszonym topie aceton nie dostanie się do środka; po pół godzinie moczenia żel nadal jest nietknięty, stylistka się niecierpliwi i sięga po kopytko. Dlatego przed moczeniem lekko spiłuj pilnikiem 180, aż zniknie cały połysk. Piłuj tylko top: przestań, gdy tylko pył przybierze kolor lakieru, i nigdy nie piłuj naturalnego paznokcia." },
        { img: { src: img("lop-top-gel-da-dua-mat-do-bong"), alt: "Zbliżenie na lekko spiłowany czerwony paznokieć hybrydowy, powierzchnia równomiernie matowa bez śladu połysku, opuszka podtrzymywana czarną rękawiczką", caption: "Top został przełamany: równa, matowa powierzchnia, do której może wniknąć aceton." } },
        { h3: "Niech chemia pracuje, a nie twoje ręce" },
        { p: "Wacik nasączony acetonem kładzie się dokładnie na paznokciu, a potem ciasno owija folią albo przytrzymuje klipsem. Moczenie trwa zwykle 10–15 minut, ale każda marka jest inna, więc stosuj się do instrukcji produktu. Po otwarciu żel powinien się wzdąć i popękać sam, a delikatne pchnięcie drewnianym patyczkiem zsuwa go. Tam, gdzie jeszcze trzyma, nie zdrapuj. Zawiń ponownie i namaczaj jeszcze kilka minut. Pięć minut więcej cierpliwości oszczędza paznokieć klientki." },
        { h3: "Zdejmowanie żelu frezarką" },
        { p: "Frezarka jest tylko dla odpowiednio wyszkolonych rąk. W niepewnych rękach w kilka sekund może wciąć się w naturalny paznokieć: klientka czuje pieczenie, a na paznokciu zostają bruzdy i pierścienie. Osoby, które robią to dobrze, stosują jedną zasadę: nie zdejmuj wszystkiego, zawsze zostaw bardzo cienką warstwę bazy. Ta warstwa chroni naturalny paznokieć i odrasta razem z nim. Jeśli nie masz przeszkolenia w pracy frezarką, piłuj ręcznie. Jest wolniej, ale bezpiecznie." },
        { img: { src: img("thao-gel-bang-may-mai"), alt: "Dłoń w rękawiczce trzyma frezarkę, jej walcowata frezka dotyka powierzchni czerwonego paznokcia hybrydowego klientki", caption: "Frezarka zdejmuje żel bardzo szybko, dlatego jest tylko dla wyszkolonych stylistek." } },
      ],
    },
    {
      id: "co-aceton-robi-ze-skora-i-paznokciem-i-dlaczego-trzymac-go-z",
      title: "Co aceton robi ze skórą i paznokciem i dlaczego trzymać go z dala od płomieni",
      blocks: [
        { p: "Aceton bardzo dobrze zdejmuje żel, ale też wyciąga ze skóry i paznokci tłuszcz i wodę. Dlatego po zdjęciu paznokcie wyglądają biało i sucho. To przejściowe odwodnienie, a nie uszkodzenie, i oliwka pomaga." },
        { img: { src: img("mong-that-kho-trang-sau-khi-thao-gel"), alt: "Zbliżenie na goły naturalny paznokieć o matowej, lekko bladej powierzchni, opuszka podtrzymywana dłonią w czarnej rękawiczce", caption: "Paznokieć tuż po zdjęciu żelu często wygląda trochę biało i sucho z powodu przejściowego odwodnienia." } },
        { p: "Dwa sposoby, żeby zmniejszyć to, co aceton robi ze skórą:" },
        {
          ul: [
            "Przed moczeniem nałóż oliwkę albo krem na skórę wokół paznokcia, nie dopuszczając do płytki.",
            "Używaj tylko małego wacika, dokładnie wielkości paznokcia. Nie pozwól, żeby chemia zalała cały palec.",
          ],
        },
        { h3: "Dwie rzeczy o acetonie, które trzeba znać na pamięć" },
        {
          ol: [
            "**Aceton jest wysoce łatwopalny, a jego opary też się zapalają.** Przy stole do zdejmowania: bez świec, bez płomieni, bez palenia. Nigdy nie podgrzewaj acetonu nad ogniem ani w mikrofalówce.",
            "**W zamkniętym pomieszczeniu opary acetonu powodują bóle głowy i zawroty głowy.** Włącz wentylację, zamykaj butelkę zaraz po użyciu, a zużytą watę wrzucaj do kosza z pokrywą.",
          ],
        },
        { img: { src: img("chai-acetone-va-nen-dang-chay-tren-ban"), alt: "Szklana butelka z pompką z przezroczystym płynem na kamiennym stole obok wacików i folii, tuż obok stoi zapalona świeca", caption: "Scena, która nie ma miejsca przy stole do zdejmowania żelu: płonąca świeca obok butelki z acetonem." } },
      ],
    },
    {
      id: "pyl-z-pilowania-zelu-i-rekawiczki-to-co-chroni-ciebie",
      title: "Pył z piłowania żelu i rękawiczki: to, co chroni ciebie",
      blocks: [
        { p: "Piłowanie lub frezowanie żelu wzbija pył w powietrze. Jeśli żel nie był w pełni utwardzony, pył nadal zawiera nieutwardzony materiał, który powoduje alergię. Ten rodzaj alergii rozwija się powoli, ale gdy już ją masz, zwykle jest na całe życie." },
        {
          ul: [
            "Do zdejmowania żelu noś rękawiczki.",
            "Jeśli masz, używaj pochłaniacza pyłu.",
            "Nie zmiataj pyłu gołymi rękami i nie zdmuchuj go.",
            "Rękawiczki nitrylowe szybko rozkładają się w acetonie, więc zmieniaj je, gdy tylko zmokną.",
          ],
        },
        { img: { src: img("dua-gel-tren-mieng-hut-bui-tai-ban"), alt: "Stylistka paznokci w maseczce i czarnych rękawiczkach piłuje paznokieć klientki tuż nad okrągłym otworem pochłaniacza pyłu wbudowanym w stół" } },
        { p: "Jak rozwija się alergia na żel, wyjaśnia artykuł [Alergie i chemikalia](lesson:di-ung-hoa-chat), a o doborze i zmianie rękawiczek piszemy w artykule [Higiena rąk, rękawiczki i odzież ochronna](lesson:rua-tay-gang-tay)." },
      ],
    },
    {
      id: "kiedy-dac-paznokciom-przerwe-od-hybrydy",
      title: "Kiedy dać paznokciom przerwę od hybrydy",
      blocks: [
        { p: "Zdjęcie żelu nie kończy pracy. To jedyny moment, w którym widzisz naturalny paznokieć klientki, więc przyjrzyj mu się dokładnie." },
        {
          table: {
            head: ["Co widzisz", "Co zrobić"],
            rows: [
              ["Lekko biały, suchy paznokieć, niebolesny", "Przejściowe odwodnienie. Nałóż oliwkę; zdrowy paznokieć można zrobić od nowa"],
              ["Cienki, miękki paznokieć, bolesny przy ucisku", "Zalecić przerwę od hybrydy na pewien czas, z oliwką codziennie"],
              ["Płytka odklejająca się od łożyska, zielone albo żółte przebarwienie, pogrubienie, kruszenie; skóra wokół paznokcia obrzęknięta, zaczerwieniona, bolesna albo z ropą", "Przerwij, nie zakrywaj lakierem, żeby ukryć, i poradź wizytę u lekarza"],
            ],
          },
        },
        { p: "Wiele osób mówi, że paznokcie potrzebują przerwy, żeby „oddychać”. W rzeczywistości paznokcie nie oddychają; odżywia je krew od spodu. Przerwa jest potrzebna, żeby uszkodzona część miała czas całkowicie odrosnąć." },
        { img: { src: img("mong-doi-mau-tach-nen-sau-khi-thao-gel"), alt: "Zbliżenie na naturalny paznokieć z żółtawym obszarem, który lekko odstaje z boku, opuszka podtrzymywana dłonią w czarnej rękawiczce", caption: "Przebarwiony paznokieć odklejający się od łożyska: nie zakrywaj go lakierem; poradź wizytę u lekarza." } },
        { p: "Stylistki nie są lekarzami: nie stawiamy diagnoz i nie leczymy. Powiedz klientce delikatnie, co widzisz, i zaproponuj badanie. Jak to powiedzieć, żeby jej nie urazić, opisuje artykuł [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "higiena-po-zdjeciu-zelu-i-notatki-na-nastepna-wizyte",
      title: "Higiena po zdjęciu żelu i notatki na następną wizytę",
      blocks: [
        { p: "Folia, wata, drewniane patyczki i pilniki: nowy zestaw dla każdej klientki, wyrzucany po użyciu. Metalowe kopytka myje się, dezynfekuje i sterylizuje jak każde inne metalowe narzędzie. Klipsy do moczenia wielokrotnego użytku czyści się i dezynfekuje po każdej klientce. Przepisy dotyczące chemikaliów, wentylacji i odpadów różnią się w zależności od kraju i miasta, więc zapytaj organ zdrowia w miejscu, w którym pracujesz." },
        { p: "Rodzaj żelu na paznokciach klientki i stan paznokci po zdjęciu warto zapisać. W VaraaAi zanotuj je w [profilu klientki](lesson:khach-hang), żeby następnym razem nie musieć sprawdzać od nowa, i [dodaj zdejmowanie żelu jako usługę](lesson:dich-vu) z własnym czasem, żeby nikt nie musiał się spieszyć." },
        { note: "Dobra stylistka to taka, której klientki po wielu latach hybrydy mają paznokcie tak samo grube i zdrowe jak pierwszego dnia. Zdejmowanie żelu nie wymaga silnych rąk. Wymaga zrozumienia i cierpliwości.", kind: "tip", title: "Miara umiejętności" },
      ],
    },
  ],
  faq: [
    {
      q: "Czy hybryda niszczy paznokcie, czy dopiero jej zdejmowanie?",
      a: "Prawidłowo wykonane zdejmowanie nie przerzedza naturalnego paznokcia. Większość uszkodzeń powstaje, gdy żel jest odrywany albo zdrapywany, bo utwardzony żel zabiera ze sobą górne warstwy płytki. Prawidłowe zdjęcie to przełamanie topu, dość długie moczenie w acetonie i pozwolenie, żeby żel odszedł sam.",
    },
    {
      q: "Czy odrywanie hybrydy w domu szkodzi paznokciom?",
      a: "Tak. Utwardzony żel bardzo mocno trzyma się górnych warstw keratyny, więc odrywając żel, odrywasz prawdziwy paznokieć. Paznokieć zostaje z białymi, szorstkimi plamami i robi się cienki i słaby. Gdy róg zaczyna odchodzić, najlepiej wrócić do salonu i poprosić o prawidłowe zdjęcie.",
    },
    {
      q: "Ile czasu potrzebują paznokcie, żeby dojść do siebie po zdjęciu hybrydy?",
      a: "Przerzedzony paznokieć nie robi się znów grubszy; musi odróść i zostać zastąpiony nowym. Paznokcie u rąk rosną około 3 mm na miesiąc, więc zupełnie nowy paznokieć to mniej więcej 4–6 miesięcy. W tym czasie używaj oliwki codziennie.",
    },
    {
      q: "Dlaczego moja hybryda nie schodzi po moczeniu w acetonie?",
      a: "Są dwa częste powody. Albo top nie został przepiłowany i aceton nie mógł się dostać do środka, albo produkt to twardy żel, który nie rozpuszcza się w acetonie i trzeba go spiłować. W żadnym z tych przypadków nie wolno zdrapywać go siłą.",
    },
    {
      q: "Czy białe, suche paznokcie po zdjęciu hybrydy są uszkodzone?",
      a: "Zwykle nie. Aceton wyciąga ze skóry i paznokci tłuszcz i wodę, więc świeżo odsłonięty paznokieć wygląda biało i sucho z powodu przejściowego odwodnienia. Oliwka pomaga. Paznokieć cienki, miękki i bolesny przy ucisku to znak, że potrzebuje przerwy.",
    },
    {
      q: "Czy paznokcie potrzebują przerwy od hybrydy, żeby oddychać?",
      a: "Paznokcie nie oddychają; odżywia je krew od spodu. Zdrowy paznokieć można zrobić od nowa zaraz po zdjęciu. Cienki albo bolesny paznokieć powinien mieć przerwę od hybrydy na jakiś czas, żeby uszkodzona część miała czas odrosnąć.",
    },
  ],
  related: ["thao-gel", "gel-hieu-dung", "son-gel", "builder-gel-hieu-dung"],
};

export default article;
