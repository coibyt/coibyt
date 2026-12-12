import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ve-sinh-dung-cu/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "dezynfekcja-narzedzi-do-manicure-i-sterylizacja",
  lesson: "ve-sinh-dung-cu",
  category: "safety",
  title: "Dezynfekcja narzędzi do manicure, rzęs, fryzjerskich i spa: jak czyścić, dezynfekować i sterylizować po każdym kliencie",
  metaTitle: "Dezynfekcja narzędzi do manicure: czyszczenie i sterylizacja",
  metaDescription:
    "Procedura dla narzędzi po każdym kliencie: czyszczenie, dezynfekcja, sterylizacja i przechowywanie, jaki poziom dla jakiego narzędzia i skróty, które zawodzą.",
  keyword: "dezynfekcja narzędzi do manicure",
  keywords: ["sterylizacja narzędzi do manicure", "dezynfekcja a sterylizacja", "jak czyścić cążki do skórek", "autoklaw do salonu kosmetycznego", "dezynfekcja narzędzi w salonie kosmetycznym", "dezynfekcja narzędzi w salonie fryzjerskim"],
  excerpt: "Czyszczenie, dezynfekcja i sterylizacja to trzy różne poziomy. Ten przewodnik pokazuje, które narzędzie wymaga którego, i procedurę po każdym kliencie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-cam-tui-dung-cu-da-tiet-trung"),
    alt: "Stylistka w kremowej bluzce stoi przy stanowisku do przygotowywania narzędzi i trzyma torebkę sterylizacyjną z cążkami do skórek w środku",
  },
  takeaways: [
    "Są trzy poziomy: **czyszczenie**, **dezynfekcja** i **sterylizacja**. Wyższy poziom nigdy nie zastępuje poprzedniego.",
    "Zawsze najpierw szoruj. Brud pozostawiony na narzędziu osłania drobnoustroje i sprawia, że dwa kolejne kroki nie mają sensu.",
    "Narzędzia, które mogą przekłuć lub przeciąć skórę albo dotykać uszkodzonej skóry (cążki do skórek, ostrza, igły, ekstraktory, narzędzia do pedicure), trzeba **sterylizować ciepłem**.",
    "Przedmioty jednorazowe, takie jak pilniki papierowe, drewniane patyczki i patyczki do rzęs, wyrzuca się do kosza po jednym kliencie.",
    "Spryskanie alkoholem i przetarcie to nie jest prawidłowa dezynfekcja, a płyn do moczenia nie zastępuje autoklawu.",
  ],
  intro: [
    "Dezynfekcja narzędzi do manicure to coś, z czym każda stylistka ma do czynienia wiele razy dziennie, i właśnie ten obowiązek jest pierwszym, który się odpuszcza, gdy w salonie jest ruch. To samo dotyczy pęset do rzęs, nożyczek fryzjerskich i ekstraktorów w spa. Choćby ręce były bardzo zręczne, nieczyste narzędzia mogą zakazić klienta.",
    "Ten artykuł powstał na podstawie lekcji „Narzędzia po każdym kliencie: procedura krok po kroku” z kursu „Higiena i bezpieczeństwo” w VaraaAi Academy. Nauczysz się odróżniać trzy poziomy, będziesz wiedzieć, które narzędzie wymaga którego poziomu, i dostaniesz stałą procedurę do stosowania po każdym kliencie.",
  ],
  sections: [
    {
      id: "jak-infekcje-rozprzestrzeniaja-sie-w-salonie-kosmetycznym",
      title: "Jak infekcje rozprzestrzeniają się w salonie kosmetycznym",
      blocks: [
        { p: "Bakterie, grzyby i wirusy, w tym wirusy zapalenia wątroby, przenoszą się z jednego klienta na drugiego na trzy sposoby: przez **narzędzia**, przez **dłonie pracownika** i przez **powierzchnie**, takie jak stół, podłokietnik, łóżko do zabiegów i fotel." },
        { p: "Ryzyko jest największe, gdy narzędzie dotyka zadrapanej lub uszkodzonej skóry albo błony śluzowej, na przykład okolicy oczu przy pracy z rzęsami. Wystarczy małe nacięcie cążkami do skórek, żeby zarazki dostały się do środka. Dlatego poziom przygotowania każdego narzędzia zależy od tego, gdzie dotyka klienta." },
      ],
    },
    {
      id: "czyszczenie-dezynfekcja-i-sterylizacja-jaka-jest-roznica",
      title: "Czyszczenie, dezynfekcja i sterylizacja: jaka jest różnica",
      blocks: [
        { p: "Te trzy słowa często są używane tak, jakby znaczyły to samo. Tak nie jest." },
        {
          table: {
            head: ["Poziom", "Co robisz", "Co to daje"],
            rows: [
              ["1. Czyszczenie", "Szorowanie wodą, mydłem i szczoteczką", "Usuwa widoczny brud. Wymagane przed obydwoma pozostałymi poziomami"],
              ["2. Dezynfekcja", "Całkowite zanurzenie w preparacie do dezynfekcji narzędzi o właściwym stężeniu, przez pełny czas", "Obniża liczbę drobnoustrojów do bezpiecznego poziomu, ale może nie zabić form przetrwalnikowych"],
              ["3. Sterylizacja", "Ciepło, w autoklawie lub sterylizatorze na suche gorące powietrze", "Zabija wszystkie drobnoustroje, łącznie z formami przetrwalnikowymi"],
            ],
          },
        },
        { note: "Płyn do moczenia sprzedawany jako „sterylizujący” nie zastępuje autoklawu ani sterylizatora na suche gorące powietrze.", kind: "warn", title: "Nie ufaj etykiecie na butelce" },
      ],
    },
    {
      id: "ktore-narzedzia-w-salonie-wymagaja-ktorego-poziomu",
      title: "Które narzędzia w salonie wymagają którego poziomu",
      blocks: [
        { p: "Łatwy sposób, żeby to zapamiętać: im bardziej prawdopodobne, że narzędzie naruszy skórę, tym wyższy poziom jest potrzebny." },
        {
          table: {
            head: ["Grupa narzędzi", "Przykłady", "Minimum po każdym kliencie"],
            rows: [
              ["Dotyka klienta, nie narusza skóry", "Grzebienie, nożyczki fryzjerskie, maszynki, pęsety do rzęs", "Wyczyścić i zdezynfekować"],
              ["Może przekłuć lub przeciąć skórę albo dotykać uszkodzonej skóry", "Cążki do skórek, ostrza, igły, ekstraktory do zaskórników, narzędzia do pedicure", "Wyczyścić, potem wysterylizować"],
              ["Jednorazowe", "Pilniki papierowe, drewniane patyczki, patyczki do rzęs, patyczki kosmetyczne", "Do kosza, nigdy nie używać ponownie"],
            ],
          },
        },
        { img: { src: img("phan-loai-dung-cu-ban-va-do-dung-mot-lan"), alt: "Stalowa tacka z zużytymi cążkami, zatrzymywaczem do skórek i nożyczkami ułożonymi osobno, a dłoń w rękawiczce wrzuca do kosza pilnik i drewniany patyczek", caption: "Klient właśnie wstał: przedmioty jednorazowe do kosza, metalowe narzędzia na tackę na zużyte." } },
      ],
    },
    {
      id: "dlonie-i-powierzchnie-dwie-pozostale-drogi",
      title: "Dłonie i powierzchnie: dwie pozostałe drogi",
      blocks: [
        { p: "Czyste narzędzia w brudnych dłoniach nic nie dają. Przed każdym klientem i przed założeniem rękawiczek umyj ręce mydłem, osusz je, a potem zdezynfekuj. Rękawiczki chronią tylko przez krótki czas, więc zmieniaj je często. W rękawiczkach nie dotykaj telefonu, klamek ani lampy; jeśli to zrobisz, załóż nową parę." },
        { p: "Po każdym kliencie przetrzyj stół, podłokietnik, łóżko i fotel, a potem zdezynfekuj powierzchnie, które dotykały skóry klienta. Ręczniki i papierowe podkłady są świeże dla każdej osoby. Ta część ma własną lekcję: [Higiena rąk, rękawiczki i odzież ochronna](lesson:rua-tay-gang-tay)." },
      ],
    },
    {
      id: "uwagi-dla-pracy-z-wlosami-rzesami-pedicure-i-akrylem",
      title: "Uwagi dla pracy z włosami, rzęsami, pedicure i akrylem",
      blocks: [
        {
          ul: [
            "**Salony fryzjerskie:** jednorazowy pasek na szyję pod peleryną. Grzebienie, nożyczki i maszynki są czyszczone i dezynfekowane po każdym kliencie.",
            "**Przedłużanie rzęs:** pęsety są czyszczone i dezynfekowane po każdym kliencie. Patyczki do rzęs i patyczki kosmetyczne są używane tylko raz.",
            "**Pedicure:** jednorazowa wkładka do wanienki na stopy, a narzędzia do pedicure trzymane osobno od narzędzi do manicure.",
            "**Paznokcie akrylowe:** odciąg pyłu tuż przy stole.",
          ],
        },
        { img: { src: img("giay-quan-co-dung-mot-lan-o-tiem-toc"), alt: "Fryzjer owija klienta białym jednorazowym paskiem na szyję przed założeniem peleryny, a na blacie stoi słoik z moczącymi się grzebieniami", caption: "W salonie fryzjerskim jednorazowy pasek na szyję sprawia, że peleryna nie dotyka bezpośrednio skóry klienta." } },
      ],
    },
    {
      id: "jesli-przypadkiem-spowodujesz-krwawienie-u-klienta",
      title: "Jeśli przypadkiem spowodujesz krwawienie u klienta",
      blocks: [
        {
          ol: [
            "Natychmiast przerwij.",
            "Załóż nowe rękawiczki.",
            "Oczyść, zdezynfekuj i zabezpiecz ranę.",
            "Zdezynfekuj każdą powierzchnię z krwią.",
            "Od razu przekaż to narzędzie do przygotowania; nie używa się go ponownie, dopóki nie zostanie wyczyszczone i wysterylizowane.",
          ],
        },
        { p: "Jeśli skóra lub paznokcie klienta już wykazują objawy infekcji, grzecznie odmów i poradź mu najpierw wizytę u lekarza. Te przypadki szczegółowo omawia lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam), a wypadkami w salonie zajmuje się lekcja [Incydenty: krwawienie, reakcje alergiczne, oparzenia](lesson:xu-ly-su-co)." },
      ],
    },
    {
      id: "przepisy-roznia-sie-w-zaleznosci-od-kraju-i-miasta",
      title: "Przepisy różnią się w zależności od kraju i miasta",
      blocks: [
        { p: "Każdy kraj i każde miasto ustala własne wymagania higieniczne dla firm kosmetycznych. W Finlandii na przykład większość lokali kosmetycznych oferujących zabiegi na skórze musi powiadomić miejski organ ochrony zdrowia co najmniej 30 dni przed otwarciem i prowadzić plan samokontroli. Przykłady w tym artykule pochodzą z wytycznych miasta Helsinki, podanych jako źródło na końcu artykułu." },
        { p: "Zanim otworzysz salon, zapytaj organ ochrony zdrowia tam, gdzie pracujesz, o dokładne wymagania dotyczące sterylizacji sprzętu, dokumentacji i kontroli." },
        { note: "Czystość to najlepsza reklama, jaką może mieć salon. Gdy twoja procedura już działa, wspomnij o niej w opisie na [profilu salonu](lesson:ho-so-salon), żeby klienci mogli o niej przeczytać przed rezerwacją.", kind: "tip", title: "Pozwól klientom zobaczyć, jak dbasz o higienę" },
      ],
    },
  ],
  howTo: {
    title: "Dezynfekcja narzędzi do manicure i sterylizacja po każdym kliencie",
    id: "dezynfekcja-narzedzi-do-manicure-i-sterylizacja-po-kazdym-kl",
    after: "ktore-narzedzia-w-salonie-wymagaja-ktorego-poziomu",
    lead: "Postępuj w tej kolejności przy każdym metalowym narzędziu wielokrotnego użytku. Kroki sterylizacji dotyczą grupy narzędzi, które mogą naruszyć skórę.",
    supplies: [
      "Osobna tacka na zużyte narzędzia",
      "Rękawiczki, szczoteczka i mydło",
      "Preparat do dezynfekcji narzędzi i pojemnik do moczenia z pokrywą",
      "Torebki sterylizacyjne ze wskaźnikiem",
      "Autoklaw lub sterylizator na suche gorące powietrze",
      "Suche, czyste, wolne od kurzu miejsce do przechowywania",
    ],
    steps: [
      {
        name: "Posortuj, gdy tylko klient wstanie",
        text: "Przedmioty jednorazowe wyrzuć do kosza. Metalowe narzędzia odłóż na osobną tackę na zużyte, nigdy nie mieszaj ich z czystymi.",
      },
      {
        name: "Wyczyść pod bieżącą wodą",
        text: "W rękawiczkach całkowicie rozłóż każde narzędzie i wyszoruj je szczoteczką z mydłem pod bieżącą wodą, zwracając uwagę na stawy i rowki. Rób to od razu, zanim brud zaschnie. Następnie spłucz czystą wodą i dokładnie osusz.",
        image: { src: img("cha-rua-kem-cat-da-bang-ban-chai-duoi-voi-nuoc"), alt: "Dłoń w czarnej rękawiczce szoruje szczoteczką całkowicie rozłożone cążki do skórek pod bieżącą wodą", caption: "Rozłóż cążki do końca, żeby szczoteczka dosięgła stawu, w którym zbiera się brud." },
      },
      {
        name: "Dezynfekuj przez pełny czas działania",
        text: "Całkowicie zanurz narzędzia w preparacie przeznaczonym do dezynfekcji narzędzi. Przygotuj go w odpowiednim stężeniu i zostaw w nim narzędzia na cały czas podany na etykiecie, nigdy krócej. Wymieniaj roztwór zgodnie z zaleceniami producenta.",
        image: { src: img("ngam-dung-cu-trong-dung-dich-khu-khuan"), alt: "Przezroczysty plastikowy pojemnik z niebieskim środkiem dezynfekującym i całkowicie zanurzonymi metalowymi narzędziami, obok stoi klepsydra" },
      },
      {
        name: "Zamknij narzędzia w torebce",
        text: "Dla narzędzi, które mogą przekłuć lub przeciąć skórę: włóż czyste, suche narzędzia do torebki sterylizacyjnej i zaklej ją. Narzędzie, które jest jeszcze mokre lub brudne, nie trafia do torebki.",
        image: { src: img("cho-dung-cu-vao-tui-tiet-trung"), alt: "Dłoń w rękawiczce wsuwa osuszone cążki do skórek do przezroczystej torebki sterylizacyjnej" },
      },
      {
        name: "Uruchom autoklaw lub sterylizator na suche gorące powietrze",
        text: "Włóż torebki do autoklawu lub sterylizatora na suche gorące powietrze i uruchom właściwy program urządzenia. Na torebce zwykle jest pasek wskaźnikowy, który zmienia kolor, pokazując, że cykl się udał; jeśli się nie zmienił, uruchom cykl ponownie.",
        image: { src: img("noi-hap-tiet-trung-dung-cu-nail"), alt: "Siatkowa tacka z torebkami z narzędziami wkładana do autoklawu na kamiennym blacie" },
      },
      {
        name: "Opisz torebkę datą i przechowuj osobno",
        text: "Napisz na torebce datę i przechowuj ją w suchym, czystym miejscu wolnym od kurzu, osobno od niewysterylizowanych przedmiotów.",
      },
      {
        name: "Otwórz torebkę przy kliencie",
        text: "Otwieraj torebkę dopiero na początku zabiegu, przy kliencie. Widok otwieranej torebki od razu uspokaja klientów.",
        image: { src: img("mo-tui-dung-cu-tiet-trung-truoc-mat-khach"), alt: "Stylistka paznokci rozrywa torebkę sterylizacyjną na oczach klientki siedzącej przy stole do manicure" },
      },
      {
        name: "Przetrzyj i zdezynfekuj powierzchnie",
        text: "Przetrzyj stół, podłokietnik, łóżko i fotel i zdezynfekuj powierzchnie, które dotykały skóry klienta. Przygotuj świeże ręczniki i papier dla następnej osoby.",
      },
    ],
  },
  faq: [
    {
      q: "Jaka jest różnica między dezynfekcją a sterylizacją?",
      a: "Dezynfekcja obniża liczbę drobnoustrojów do bezpiecznego poziomu, ale może nie zabić form przetrwalnikowych. Sterylizacja zabija wszystkie drobnoustroje, łącznie z formami przetrwalnikowymi, i odbywa się za pomocą ciepła w autoklawie lub sterylizatorze na suche gorące powietrze. Obie następują po dokładnym wyszorowaniu narzędzia.",
    },
    {
      q: "Czy spryskanie cążek do skórek alkoholem to wystarczająca dezynfekcja narzędzi do manicure?",
      a: "Nie. Szybkie spryskanie alkoholem i przetarcie to nie jest prawidłowa dezynfekcja. Cążki do skórek mogą przeciąć skórę, więc trzeba je wyszorować, osuszyć, a następnie wysterylizować w autoklawie lub sterylizatorze na suche gorące powietrze.",
    },
    {
      q: "Dlaczego narzędzia trzeba umyć przed dezynfekcją?",
      a: "Dlatego, że brud pozostawiony na narzędziu osłania drobnoustroje, przez co dezynfekcja i sterylizacja przestają działać. Myj narzędzia zaraz po użyciu, zanim brud zdąży zaschnąć.",
    },
    {
      q: "Czy pilniki papierowe i drewniane patyczki można dezynfekować i używać ponownie?",
      a: "Nie. To przedmioty jednorazowe, których nie da się prawidłowo wyczyścić, więc po jednym kliencie trafiają do kosza.",
    },
    {
      q: "Co zrobić, jeśli mały salon nie ma autoklawu?",
      a: "Narzędzia, które mogą przekłuć lub przeciąć skórę, nadal wymagają sterylizacji ciepłem, w autoklawie lub sterylizatorze na suche gorące powietrze; płyn do moczenia jej nie zastąpi. Wymagania dotyczące sprzętu różnią się w zależności od kraju i miasta, więc zapytaj organ ochrony zdrowia tam, gdzie pracujesz.",
    },
    {
      q: "Jak przechowywać torebki ze zsterylizowanymi narzędziami?",
      a: "Napisz na torebce datę i trzymaj ją w suchym, czystym miejscu wolnym od kurzu, osobno od niewysterylizowanych przedmiotów. Otwieraj torebkę dopiero wtedy, gdy zaczynasz pracę z klientem.",
    },
  ],
  related: ["rua-tay-gang-tay", "ve-sinh-tiem", "khi-nao-khong-lam", "xu-ly-su-co"],
};

export default article;
