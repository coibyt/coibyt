import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dap-bot-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "akryl-do-paznokci-co-to-jest",
  lesson: "dap-bot-hieu-dung",
  category: "nail",
  title: "Akryl do paznokci co to jest? Jak wiąże akryl, proporcje płynu do pudru i bezpieczna praca",
  metaTitle: "Akryl do paznokci co to jest? Proporcje, primer, MMA",
  metaDescription:
    "Akryl do paznokci co to jest: jak wiąże bez lampy, kulka zbyt mokra lub sucha, primer, odspajanie, opary i pył, MMA, uzupełnianie i zdejmowanie.",
  keyword: "akryl do paznokci co to",
  keywords: ["proporcje płynu do pudru w akrylu", "kulka akrylu za mokra", "dlaczego akryl odpada przy skórkach", "co to jest MMA w akrylu", "czy akryl wymaga lampy UV", "co ile uzupełniać akryl", "jak zdjąć akryl z paznokci"],
  excerpt: "Paznokcie akrylowe powstają z płynu i pudru, które wiążą na powietrzu bez lampy. Proporcje, budowa, primer, MMA i jak nie zostawiać oparów ani pyłu w salonie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dap-bot-acrylic-cho-khach-tai-salon"),
    alt: "Stylistka paznokci z ciemnymi włosami w niskim koku i w czarnych rękawiczkach nakłada akryl blondynce przy kamiennym stole z wbudowanym odciągiem pyłu",
  },
  takeaways: [
    "Akryl to **płyn plus puder**. Gdy się spotkają, reakcja zaczyna się od razu na otwartym powietrzu, bez lampy, a kulka wiąże w ciągu minut.",
    "Najważniejsze są **proporcje płynu do pudru**: dobra kulka jest wilgotna, błyszcząca i okrągła, trzyma kształt i tylko trochę się rozpływa.",
    "Primer nakłada się bardzo cienko, tylko na płytkę. Płyn, primer i niezwiązany akryl **nigdy nie dotykają skóry**.",
    "Płyn ma silny zapach, a jego opary są łatwopalne: miejscowy odciąg przy stole, zamknięte pojemniki, żadnego ognia i żadnych resztek płynu wylanych do zlewu.",
    "Jeśli akryl się odspoił, **przed uzupełnianiem spiłuj odspojoną część**; nigdy nie buduj na niej. Uzupełnianie zwykle co 2–3 tygodnie.",
  ],
  intro: [
    "Akryl do paznokci, co to takiego? To przedłużenie budowane z akrylu, technika znana od bardzo dawna, bardzo mocna i nadal wybierana przez wiele klientek. Ale akryl nie wybacza niestaranności. Złe proporcje, zła budowa albo produkt na skórze i paznokcie się odspajają, łamią, a czasem u klientki pojawia się uczulenie.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Akryl: zrozum go, by robić trwałe i bezpieczne paznokcie” z kursu Paznokcie. Na końcu będziesz rozumieć, jak wiąże akryl, po kulce poznasz, czy jest zbyt mokra czy zbyt sucha, będziesz wiedzieć, dlaczego akryl się odspaja, i jak urządzić stanowisko, żeby opary i pył nie zostawały w salonie.",
  ],
  sections: [
    {
      id: "jak-akryl-wiaze-bez-lampy",
      title: "Jak akryl wiąże bez lampy",
      blocks: [
        { p: "System składa się z dwóch części: płynu, który w zawodzie nazywa się po prostu płynem, i pudru. Gdy pędzelek zwilżony płynem dotyka pudru, oba się mieszają i reakcja zaczyna się natychmiast, na otwartym powietrzu. W ciągu kilku minut miękka kulka twardnieje w zwartą masę." },
        { p: "To największa różnica w porównaniu z żelem. Żel twardnieje dopiero w lampie; akryl na nikogo nie czeka. Czas na położenie i rozprowadzenie kulki jest bardzo krótki, więc ręka musi być pewna i zdecydowana. Dlatego też każdy, kto uczy się akrylu, powinien ćwiczyć na paznokciach treningowych, zanim zacznie pracować na klientkach." },
      ],
    },
    {
      id: "proporcje-plynu-do-pudru-dobra-kulka-zbyt-mokra-zbyt-sucha",
      title: "Proporcje płynu do pudru: dobra kulka, zbyt mokra, zbyt sucha",
      blocks: [
        { p: "Prawidłowa kulka jest wilgotna, błyszcząca i okrągła. Położona na paznokciu trzyma kształt, a potem powoli lekko się rozpływa, nie spływając. Każda marka ma własne proporcje, więc czytaj instrukcję producenta i trenuj rękę, aż stanie się to odruchem." },
        { img: { src: img("hat-bot-acrylic-tron-bong-tren-dau-co"), alt: "Czubek pędzelka do akrylu dotyka słoiczka z różowym pudrem, na pędzelku leży okrągła, gładka, wilgotna kulka", caption: "Dobra kulka: okrągła i wilgotno błyszcząca, ani nie ścieka, ani nie jest sucha i krucha." } },
        {
          table: {
            head: ["Kulka", "Oznaki", "Skutek"],
            rows: [
              ["Dobre proporcje", "Wilgotna, błyszcząca, okrągła; trzyma kształt i tylko trochę się rozpływa", "Gładka, wilgotno błyszcząca powierzchnia bez dziurek po dociśnięciu"],
              ["Zbyt mokra (dużo płynu, mało pudru)", "Spływa, zalewa wały boczne i okolicę skórek", "Wiąże wolno, a po związaniu jest słaba. Nieprzereagowany płyn może zostać na skórze, co jest jedną z dróg do uczulenia"],
              ["Zbyt sucha (mało płynu, dużo pudru)", "Ziarnista powierzchnia z drobnymi dziurkami, krucha na wolnym brzegu", "Słabo się łączy i łatwo się odspaja. Porowata powierzchnia wchłania brud i przebarwienia"],
            ],
          },
        },
        { img: { src: img("loi-hat-bot-qua-uot-chay-tran-len-da"), alt: "Zbliżenie na paznokieć z różową warstwą akrylu, który jest znacznie za mokry, produkt spływa na skórę przy skórkach i wzdłuż boku palca", caption: "To zdjęcie pokazuje błąd: zbyt mokra kulka spłynęła na skórę wokół paznokcia." } },
        { img: { src: img("loi-hat-bot-qua-kho-mat-bot-san-co-lo"), alt: "Zbliżenie na różowy paznokieć akrylowy z chropowatą powierzchnią pełną drobnych dziurek i kruchym brzegiem", caption: "To zdjęcie pokazuje błąd: zbyt sucha kulka daje ziarnistą, dziurkowaną powierzchnię i kruchy brzeg." } },
        { note: "Żeby sprawdzić własne proporcje, spójrz na powierzchnię, właśnie rozprowadzoną: gładka, wilgotno błyszcząca i bez dziurek oznacza, że jest dobrze.", kind: "tip", title: "Jak sprawdzić samą siebie" },
      ],
    },
    {
      id: "budowa-paznokcia-akrylowego-i-do-czego-sluzy-primer",
      title: "Budowa paznokcia akrylowego i do czego służy primer",
      blocks: [
        { p: "Pod względem budowy akryl jest taki sam jak [żel budujący](lesson:builder-gel-hieu-dung): cienki tuż przy skórkach, cienki na końcu i najgrubszy w apexie nad strefą stresu, tam gdzie płytka wychodzi z łożyska, odrobinę bliżej tyłu. Widziany od czoła, łuk C jest równy po obu stronach, a boki są proste i zgrabne. Przy przedłużaniu ma to jeszcze większe znaczenie, bo im dłuższe przedłużenie, tym większa siła, która codziennie wygina paznokieć." },
        { img: { src: img("cau-truc-mong-bot-diem-apex-nhin-tu-canh-ben"), alt: "Różowe przedłużenie akrylowe widziane z boku, cienkie przy skórkach, najwyższe pośrodku i delikatnie zwężające się ku końcowi" } },
        { p: "To, czy akryl dobrze się połączy, rozstrzyga się przy przygotowaniu: pracuj na sucho, bez moczenia, odsuń skórki i usuń cienką warstwę naskórka, która nadal przylega do płytki, lekko zmatuj połysk, a potem usuń pył i tłuszcz. Dopiero wtedy przychodzi pora na primer." },
        { img: { src: img("thoa-primer-mong-chi-tren-mat-mong"), alt: "Stylistka paznokci w czarnych rękawiczkach małym pędzelkiem z zakrętki butelki nakłada cienką warstwę primera na naturalny paznokieć, daleko od skóry", caption: "Primer zostaje tylko na płytce, daleko od skóry przy skórkach i w kącikach." } },
        { note: "Są primery kwasowe i bezkwasowe. Tak czy inaczej nakładaj bardzo cienką warstwę tylko na płytkę i nigdy nie dopuść, żeby dotknął skóry, bo może poparzyć. Który wybrać, jak go nałożyć i jak długo schnie, zawsze wynika z instrukcji marki akrylu, której używasz.", kind: "warn", title: "Trzymaj primer z dala od skóry" },
      ],
    },
    {
      id: "dlaczego-akryl-odspaja-sie-przy-skorkach",
      title: "Dlaczego akryl odspaja się przy skórkach",
      blocks: [
        { p: "Klientka wraca po tygodniu, a akryl odspoił się przy skórkach. Przyczyną jest zwykle jedna z tych sześciu:" },
        {
          ul: [
            "Paznokieć nie został dokładnie przygotowany.",
            "Zbyt mało primera albo zbyt dużo.",
            "Akryl dotykający skóry albo zalewający kąciki.",
            "Zbyt gruby brzeg przy skórkach.",
            "Zbyt sucha kulka.",
            "Brak apexu, więc paznokieć jest codziennie wyginany.",
          ],
        },
        { img: { src: img("mong-bot-bi-ho-o-chan-mong"), alt: "Zbliżenie na różowy paznokieć akrylowy odspojony przy skórkach, brzeg akrylu uniesiony, pod nim jasna szczelina w kształcie półksiężyca", caption: "Akryl odspojony przy skórkach: brzeg się uniósł i pod spodem została szczelina." } },
        { note: "Gdy widzisz odspojenie, nie buduj na nim. Pod odspojoną częścią może zostać woda i brud, a kolejny akryl je zamknie. Najpierw spiłuj odspojoną część, potem zrób uzupełnianie.", kind: "warn", title: "Nigdy nie przykrywaj odspojonego miejsca" },
      ],
    },
    {
      id: "opary-akrylu-pyl-z-pilowania-i-bezpieczne-stanowisko",
      title: "Opary akrylu, pył z piłowania i bezpieczne stanowisko",
      blocks: [
        { p: "Płyn ma bardzo silny zapach, szybko paruje i jest łatwopalny. [Wytyczne higieniczne miasta Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) mówią to wprost: tam, gdzie wykonuje się paznokcie akrylowe, stanowisko pracy musi mieć dostatecznie wydajną miejscową wentylację wyciągową, a pył z piłowania trzeba też odciągać u źródła, żeby nie rozchodził się po salonie. Przepisy różnią się w zależności od kraju i miasta, ale zasada jest ta sama: odciągaj opary i pył dokładnie tam, gdzie powstają, a przy piłowaniu noś maseczkę." },
        { img: { src: img("dua-mong-bot-tren-mieng-hut-bui-tai-ban"), alt: "Stylistka paznokci w maseczce i czarnych rękawiczkach piłuje paznokcie klientki bezpośrednio nad okrągłym otworem odciągu pyłu wbudowanym w kamienny stół", caption: "Piłowanie tuż nad odciągiem: pył jest ściągany w dół, zamiast unosić się ku stylistce i klientce." } },
        { p: "Kilka małych nawyków przy płynie warto zachować na co dzień:" },
        {
          ul: [
            "Nalewaj tylko trochę, tyle co na jedną klientkę, do małego naczynia dappen z pokrywką. Zakrywaj je, gdy go nie używasz.",
            "Dużą butelkę zamykaj od razu po nalaniu.",
            "Trzymaj z dala od ognia i źródeł ciepła.",
            "Resztek płynu nigdy nie wylewaj do zlewu. Zutylizuj je tak, jak podaje karta charakterystyki produktu i przepisy o odpadach obowiązujące tam, gdzie pracujesz.",
            "Ręczniki papierowe nasączone płynem wyrzucaj do kosza z pokrywą.",
          ],
        },
        { img: { src: img("day-nap-chai-liquid-va-chen-nho-co-nap"), alt: "Dłoń w czarnej rękawiczce zakręca małą szklaną butelkę, obok zamykane szklane naczynie i żółty kosz z pokrywą" } },
        { p: "Co do uczulenia, wystarczy tu jedno zdanie: płyn i akryl, który jeszcze nie związał, nie mogą nigdy dotykać skóry klientki ani twojej. Resztę opisuje lekcja [Alergie i chemikalia](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "co-to-jest-mma-w-plynie-do-akrylu-i-dlaczego-go-unikac",
      title: "Co to jest MMA w płynie do akrylu i dlaczego go unikać",
      blocks: [
        { p: "Niektóre płyny są robione z MMA. W Stanach Zjednoczonych już w latach 70. Agencja Żywności i Leków (FDA) kazała wycofać z rynku płyny zrobione w całości z tej substancji po wielu przypadkach uszkodzenia paznokci i skóry ([informacja FDA](https://www.fda.gov/cosmetics/cosmetic-products/nail-care-products)). W Niemczech Federalny Instytut Oceny Ryzyka (BfR) radzi producentom, żeby nie stosowali MMA w systemach pudru i płynu ([opinia BfR 014/2012](https://www.bfr.bund.de/cm/349/liquid-agents-for-nail-modelling-with-high-methyl-methacrylate-contents-present-a-health-risk.pdf)). Płyny dla profesjonalistów zwykle zawierają inne monomery, takie jak EMA." },
        { note: "Kupuj tylko wyraźnie oznaczone produkty z kartą charakterystyki, od zaufanego dostawcy. Nietypowo tanie, bez wyraźnej etykiety, bez karty charakterystyki: nie kupuj.", kind: "warn", title: "Wybór płynu" },
      ],
    },
    {
      id: "co-ile-akryl-wymaga-uzupelniania-i-jak-go-zdjac",
      title: "Co ile akryl wymaga uzupełniania i jak go zdjąć",
      blocks: [
        { p: "Gdy paznokieć rośnie, akryl powoli przesuwa się ku końcowi i zabiera ze sobą apex. Paznokieć staje się przeciążony na końcu, łatwiej się łamie i odspaja. Zwykle klientka powinna wracać co 2–3 tygodnie na uzupełnianie. Bądź wobec niej szczera: akryl jest bardzo mocny, ale naturalny paznokieć pod spodem nadal wymaga delikatnej troski. Żadnego dłubania i żadnego używania paznokci jako narzędzi do podważania czy otwierania." },
        { p: "Akryl rozpuszcza się w acetonie, ale trwa to znacznie dłużej niż przy żelu. Najpierw spiłuj większość akrylu, namocz go w acetonie i delikatnie zsuń tylko te części, które zmiękły. Nigdy nie podważaj i nigdy nie odłamuj. Kroki są takie same jak w artykule [jak prawidłowo zdjąć żel](lesson:thao-gel); po prostu trzeba więcej cierpliwości." },
        { img: { src: img("u-acetone-bang-giay-bac-de-thao-bot"), alt: "Dłoń klientki na poduszce z pięcioma opuszkami palców owiniętymi folią, obok stoi mała klepsydra", caption: "Moczenie w acetonie trwa, a przy akrylu dłużej niż przy żelu." } },
        { p: "Gdy to jest jasne, przejdź do artykułu praktycznego [akryl na formie krok po kroku](lesson:dap-bot-acrylic), żeby ćwiczyć nabieranie kulki i budowanie trzema kulkami na formie." },
      ],
    },
    {
      id: "pilnuj-zapasow-plynu-i-pudru-do-akrylu",
      title: "Pilnuj zapasów płynu i pudru do akrylu",
      blocks: [
        { p: "Płyn i puder muszą pochodzić z właściwego źródła, a gdy zabraknie ich w połowie dnia, lepiej nie kupować w pośpiechu czegoś bez etykiety. W VaraaAi możesz dodać te produkty do [magazynu](lesson:kho-hang), żeby wiedzieć, kiedy domówić. Historię alergii każdej klientki zapisuj w jej [karcie klienta](lesson:khach-hang), żeby osoba, która przyjmie ją następnym razem, wiedziała o tym, zanim otworzy płyn." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy akryl do paznokci wymaga lampy UV lub LED?",
      a: "Nie. Gdy pędzelek zwilżony płynem dotyka pudru, reakcja zaczyna się od razu na otwartym powietrzu, a kulka wiąże w ciągu kilku minut bez żadnej lampy. Ponieważ akryl nie czeka, stylistka musi zdecydowanie układać i rozprowadzać każdą kulkę.",
    },
    {
      q: "Jakie są prawidłowe proporcje płynu do pudru w akrylu?",
      a: "Prawidłowa kulka jest wilgotna, błyszcząca i okrągła. Położona na paznokciu trzyma kształt, potem lekko się rozpływa, nie spływając, a po rozprowadzeniu powierzchnia jest gładka, wilgotno błyszcząca i bez dziurek. Każda marka ma własne proporcje, więc przeczytaj instrukcję i najpierw poćwicz na paznokciach treningowych.",
    },
    {
      q: "Dlaczego mój akryl odspaja się przy skórkach?",
      a: "Zwykle z powodu pośpiechu przy przygotowaniu, zbyt małej lub zbyt dużej ilości primera, akrylu na skórze, zbyt grubego brzegu przy skórkach, zbyt suchej kulki albo nakładki bez apexu. Nigdy nie buduj na odspojonym miejscu: najpierw spiłuj odspojoną część, potem zrób uzupełnianie.",
    },
    {
      q: "Co to jest MMA w paznokciach akrylowych?",
      a: "MMA to substancja, której używano do produkcji płynu do akrylu. Amerykańska FDA kazała wycofać z rynku płyny zrobione w całości z MMA po wielu przypadkach uszkodzenia paznokci i skóry, a niemiecki BfR radzi producentom, żeby nie stosowali MMA w systemach pudru i płynu. Płyny profesjonalne zwykle zawierają inne monomery, takie jak EMA.",
    },
    {
      q: "Co ile uzupełniać akryl?",
      a: "Zwykle co 2–3 tygodnie. Gdy paznokieć rośnie, akryl i apex przesuwają się ku końcowi, więc paznokieć jest przeciążony na końcu i łatwiej się łamie oraz odspaja. Uzupełnianie w terminie przywraca budowę tam, gdzie powinna być.",
    },
    {
      q: "Czy akryl da się zdjąć acetonem?",
      a: "Tak. Akryl rozpuszcza się w acetonie, ale trwa to znacznie dłużej niż przy żelu. Stylistka spiłowuje większość, moczy paznokcie w acetonie i delikatnie zsuwa tylko zmiękczony produkt. Akrylu nigdy nie wolno podważać ani odłamywać od paznokcia.",
    },
  ],
  related: ["dap-bot-acrylic", "fill-mong-hieu-dung", "noi-mong-form-hieu-dung", "di-ung-hoa-chat"],
};

export default article;
