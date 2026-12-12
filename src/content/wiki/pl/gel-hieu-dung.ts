import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "co-to-jest-hybryda-na-paznokciach",
  lesson: "gel-hieu-dung",
  category: "nail",
  title: "Co to jest hybryda na paznokciach? Dlaczego trzyma 2–3 tygodnie, dlaczego odchodzi i czy szkodzi paznokciom",
  metaTitle: "Co to jest hybryda na paznokciach? Trwałość i odchodzenie",
  metaDescription:
    "Co to jest hybryda na paznokciach: jak przywiera do płytki, po co lampa i cienkie warstwy, ile trzyma, trzy rodzaje odchodzenia i przyczyny, alergia i TPO.",
  keyword: "co to jest hybryda na paznokciach",
  keywords: [
    "ile trzyma hybryda na paznokciach",
    "co daje hybryda na paznokciach",
    "czy hybryda szkodzi paznokciom",
    "hybryda pali w lampie",
    "lepka warstwa po utwardzeniu hybrydy",
    "jak utwardza się hybryda w lampie",
    "TPO w hybrydzie",
  ],
  excerpt: "Hybryda nie wsiąka w paznokieć, tylko przywiera do jego powierzchni. Gdy to zrozumiesz, wiesz, dlaczego hybryda trzyma, dlaczego odchodzi i jak sprawić, by nie szkodziła paznokciom.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("thay-day-nail-giang-ve-son-gel-cho-tho-tre"),
    alt: "Siwowłosa instruktorka paznokci w lnianym fartuchu siedzi przy kamiennym stole i coś tłumaczy dwóm młodym stylistkom w kremowych bluzkach",
  },
  takeaways: [
    "Hybryda **nie wnika w paznokieć**; przywiera tylko do powierzchni płytki. Ta powierzchnia musi być pozbawiona martwego naskórka, odtłuszczona i sucha.",
    "Hybryda utwardza się tylko pod lampą, którą podaje jej marka, przez pełny czas i gdy warstwa jest dość cienka, by światło przez nią przeszło.",
    "Wykonana prawidłowo, hybryda wygląda dobrze przez **2–3 tygodnie**. Noszona dłużej, paznokieć odrasta i hybryda łatwiej się łamie i odchodzi.",
    "Miejsce odchodzenia mówi, dlaczego: przy skórkach, została skórka na płytce; na końcówce, wolny brzeg nie był zabezpieczony; całymi płatami, tłuszcz, wilgoć albo niedoutwardzony żel.",
    "Szkodzą paznokciom i ludziom mocne szlifowanie, odrywanie hybrydy i nieutwardzony żel dotykający skóry.",
  ],
  intro: [
    "Co to jest hybryda na paznokciach, że jedna stylistka potrafi sprawić, że ta sama buteleczka trzyma trzy tygodnie, a u innej odchodzi po trzech dniach? Krótka odpowiedź: hybryda to lakier, który nie schnie na powietrzu. Twardnieje tylko pod odpowiednią lampą i przywiera do powierzchni paznokcia, zamiast w niego wnikać. Z tych dwóch faktów wynika wszystko: czy hybryda trzyma, czy odchodzi i czy pozostaje bezpieczna, czy wywołuje alergię.",
    "Artykuł opiera się na lekcji VaraaAi Academy „Hybryda: zrozum ją, żeby trzymała” z kursu dla stylistek paznokci, czyli teoretycznej połowie tematu hybrydy. Nie uczy pracy pędzelkiem. Wyjaśnia, dlaczego każdy krok robi się właśnie tak, żeby samodzielnie ustalić, co poszło nie tak, gdy zestaw klientki ma problem. Praktyczną rutynę znajdziesz w artykule [jak nakładać hybrydę](lesson:son-gel).",
  ],
  sections: [
    {
      id: "budowa-paznokcia-do-czego-tak-naprawde-przywiera-hybryda",
      title: "Budowa paznokcia: do czego tak naprawdę przywiera hybryda",
      blocks: [
        { p: "Twarda część, którą malujemy, to **płytka paznokcia**. Składa się z keratyny ułożonej w wielu cienkich warstwach. Paznokieć rośnie z **macierzy**, ukrytej pod skórą u nasady paznokcia. Zbyt mocne piłowanie albo ucisk w tym miejscu może sprawić, że paznokieć odrośnie z bruzdami, czasem na stałe." },
        { img: { src: img("cau-tao-mong-tay-mat-cat-dau-ngon"), alt: "Ilustracja opuszki palca w przekroju wzdłużnym: płytka paznokcia na górze, korzeń paznokcia ukryty pod fałdem skóry, kość pośrodku", caption: "Płytka paznokcia to część, którą widać. Macierz, w której powstaje paznokieć, ukryta jest pod fałdem skóry przy nasadzie." } },
        { p: "U nasady paznokcia są dwa rodzaje skóry, które początkujące często mylą:" },
        {
          table: {
            head: ["Skóra", "Do czego służy", "Co robi stylistka"],
            rows: [
              ["Żywy fałd nad nasadą paznokcia", "Zamyka macierz, żeby nie dostały się do niej bakterie", "Nigdy nie obcina"],
              ["Cienka, przezroczysta błonka przyklejona do płytki", "Martwy naskórek, niczego już nie chroni", "Usuwa przed malowaniem"],
            ],
          },
        },
        { h3: "Trzy warunki, żeby hybryda przywarła" },
        { p: "Ponieważ hybryda przywiera tylko do powierzchni, płytka musi spełniać trzy warunki:" },
        {
          ul: [
            "**Bez martwego naskórka.** Jeśli zostanie cienka błonka, hybryda przylgnie do skóry zamiast do paznokcia i odejdzie w ciągu kilku dni.",
            "**Bez tłuszczu.** Tłuszcz ze skóry dłoni sprawia, że hybryda się ślizga.",
            "**Sucha.** Płytka paznokcia chłonie wodę jak gąbka: puchnie, a potem kurczy się, gdy wysycha. Hybryda nie może się razem z nią skurczyć.",
          ],
        },
        { img: { src: img("ngam-tay-trong-nuoc-truoc-khi-son-gel"), alt: "Opuszki palców klientki zanurzone w białej porcelanowej misce z ciepłą wodą i płatkami róży, obok kremowy ręcznik na kamiennym stole", caption: "Namaczanie sprawia, że paznokieć chłonie wodę i puchnie. Wiele dobrych stylistek pomija je przed hybrydą." } },
        { p: "Dlatego wiele dobrych stylistek pracuje przed hybrydą na sucho, bez namaczania. A ponieważ hybryda potrzebuje tylko powierzchni, której może się uchwycić, polerowanie służy wyłącznie zdjęciu połysku. Mocne szlifowanie nie sprawia, że hybryda trzyma lepiej. Tylko przerzedza paznokieć, a następnym razem klientka czuje pieczenie pod lampą." },
      ],
    },
    {
      id: "dlaczego-hybryda-potrzebuje-lampy-i-cienkich-warstw",
      title: "Dlaczego hybryda potrzebuje lampy i cienkich warstw",
      blocks: [
        { p: "Hybryda zawiera substancję zwaną fotoinicjatorem. Gdy trafi na odpowiednie światło, uruchamia reakcję, która zamienia żel z płynnego w stały. W branży mówimy, że żel się utwardził." },
        { p: "Każda marka komponuje swój żel pod konkretną lampę i konkretny czas. Przy lampie innej marki albo starej, osłabionej lampie powierzchnia może być twarda, a żel pod spodem nadal nie jest w pełni utwardzony. Niedoutwardzony żel łatwo odchodzi i jest jedną z głównych przyczyn alergii." },
        { img: { src: img("den-led-ho-gel-va-den-cu"), alt: "Biała kopułkowa lampa LED do żelu świecąca fioletowo-niebieskim światłem na kamiennym stole, a za nią stara, zżółkła lampa", caption: "Stara, osłabiona lampa nadal się świeci, ale może już nie utwardzać żelu na wylot." } },
        { h3: "Grube warstwy się marszczą" },
        { p: "Światło nie przechodzi na wylot przez grubą warstwę żelu, zwłaszcza w ciemnym kolorze. Góra utwardza się pierwsza, kurczy się i marszczy płynną jeszcze warstwę pod spodem. Dwie cienkie warstwy są zawsze lepsze niż jedna gruba." },
        { img: { src: img("son-gel-bi-nhan-do-son-qua-day"), alt: "Zbliżenie na ciemnoczerwony paznokieć hybrydowy ze zmarszczoną, pofalowaną powierzchnią, podtrzymywany od spodu dłonią w czarnej rękawiczce", caption: "Zbyt gruba warstwa: powierzchnia się zmarszczyła, a żel pod spodem jest nieutwardzony." } },
        { h3: "Gdy klientka czuje pieczenie w lampie" },
        { p: "Żel wydziela ciepło podczas utwardzania. Jeśli klientka mówi, że pali w lampie, nie każ jej wytrzymać. Pozwól jej wyjąć dłoń na kilka sekund, a potem włożyć z powrotem, i następnym razem maluj cieniej." },
        { h3: "Lepka warstwa po utwardzeniu to nie wada żelu" },
        { p: "Po utwardzeniu na powierzchni często zostaje lepka warstwa. To bardzo cienka błonka żelu, która nie może się utwardzić, bo styka się z powietrzem. To nadal nieutwardzony żel, więc zdejmuje się ją cleanerem i nie dopuszcza do skóry klientki ani twojej." },
      ],
    },
    {
      id: "ile-trzyma-hybryda-i-dlaczego-odchodzi",
      title: "Ile trzyma hybryda i dlaczego odchodzi",
      blocks: [
        { p: "Wykonana prawidłowo, hybryda wygląda dobrze od dwóch do trzech tygodni i taką liczbę warto podawać klientkom szczerze od początku. Jeśli nosi się ją dłużej, paznokieć odrasta, punkt naprężenia się przesuwa, a zestaw łatwiej się łamie i odchodzi." },
        { p: "Jeśli hybryda odchodzi wcześnie, po kilku dniach, nie spiesz się ze zmianą marki ani nie obwiniaj klientki. Spójrz, gdzie odeszła. Każdy rodzaj odchodzenia wskazuje inną przyczynę." },
        {
          table: {
            head: ["Gdzie odchodzi", "Zwykła przyczyna"],
            rows: [
              ["Przy skórkach", "Na płytce została cienka błonka naskórka"],
              ["Na końcówce", "Wolny brzeg nie został zabezpieczony albo paznokcie służyły do podważania i otwierania rzeczy"],
              ["Całymi płatami", "Tłuszcz albo wilgoć na płytce albo niedoutwardzony żel"],
            ],
          },
        },
        { img: { src: img("son-gel-bong-o-chan-mong"), alt: "Zbliżenie na czerwony paznokieć hybrydowy, którego brzeg przy skórkach odkleił się i odstaje od płytki", caption: "Odchodzenie przy skórkach: zwykle skórka zostawiona na płytce." } },
        { img: { src: img("son-gel-bong-o-dau-mong"), alt: "Zbliżenie na ciemnoczerwony paznokieć hybrydowy z odpryśniętym kawałkiem na rogu końcówki, pod spodem widać naturalny paznokieć", caption: "Odchodzenie na końcówce: niezabezpieczony wolny brzeg albo paznokieć użyty do podważania." } },
        { note: "Każdy rodzaj odchodzenia przypomina, żeby poprawić właściwy krok. Stylistka z pięknym pędzelkiem może mieć klientki wracające raz po raz z odchodzeniem przy skórkach, zmieniać marki żeli i lampy bez skutku i rozwiązać problem dopiero wtedy, gdy jeszcze raz przyjrzy się temu, jak usuwa cienką błonkę naskórka.", kind: "tip", title: "Przeczytaj zestaw, zanim zmienisz produkty" },
        { img: { src: img("khach-quay-lai-vi-son-gel-bi-bong"), alt: "Klientka w ciemnozielonej koszuli wskazuje jeden czerwony paznokieć hybrydowy na swojej dłoni, żeby pokazać go młodej stylistce paznokci" } },
      ],
    },
    {
      id: "czy-hybryda-szkodzi-paznokciom-przerzedzenie-alergia-i-tpo",
      title: "Czy hybryda szkodzi paznokciom? Przerzedzenie, alergia i TPO",
      blocks: [
        { p: "W pełni utwardzona hybryda po prostu leży na paznokciu. Ryzyko wynika ze sposobu nakładania i zdejmowania, a warto znać trzy." },
        { h3: "Paznokcie przerzedzone mocnym szlifowaniem i odrywaniem" },
        { p: "Mocne szlifowanie przy każdej wizycie zdejmuje warstwy płytki. Odrywanie hybrydy w domu jest jeszcze gorsze: zabiera ze sobą warstwy naturalnego paznokcia. Paznokieć staje się cieńszy, następny zestaw trzyma słabiej, a klientka dochodzi do wniosku, że stylistka nie jest zbyt dobra. Żel trzeba zdejmować prawidłowo; zobacz [Zdejmowanie hybrydy: zrozum je, żeby paznokieć przetrwał](lesson:thao-gel-hieu-dung)." },
        { img: { src: img("khach-tu-cay-son-gel-bang-tay"), alt: "Zbliżenie na dwie dłonie kobiety, paznokciem jednej dłoni podważa czerwoną hybrydę na paznokciu drugiej", caption: "Czego nie robić: odrywanie hybrydy zabiera ze sobą warstwy naturalnego paznokcia." } },
        { h3: "Alergia na żel pojawia się powoli" },
        { p: "Alergia na żel nie pojawia się od razu. Przychodzi po wielu miesiącach, czasem latach kontaktu. Na początku jest swędzenie wokół paznokci, zaczerwieniona skóra, małe pęcherzyki, a czasem odklejanie się paznokcia od łożyska. Gdy już się uczulisz, zwykle jest to na całe życie, a niektóre stylistki musiały odejść z zawodu, bo nie mogą już dotykać żelu. Dermatolodzy ostrzegają też, że ta alergia może powodować problemy później przy zabiegach dentystycznych albo wymianie stawu, ponieważ te materiały należą do tej samej rodziny co żel." },
        { p: "Zasada zapobiegania jest krótka: **nieutwardzony żel nigdy nie dotyka skóry**." },
        {
          ul: [
            "Noś rękawiczki nitrylowe i zmieniaj je, gdy pobrudzą się żelem.",
            "Przecieraj rączki pędzelków i szyjki buteleczek.",
            "Nigdy nie ścieraj nadmiaru żelu palcem.",
            "Jeśli żel dostanie się na skórę klientki, zetrzyj go przed utwardzeniem.",
            "Zawsze utwardzaj przez pełny czas.",
          ],
        },
        { img: { src: img("gel-tran-ra-da-quanh-mong"), alt: "Zbliżenie na świeżo pomalowany, jeszcze mokry czerwony paznokieć hybrydowy z żelem rozlanym na skórę u nasady i wzdłuż obu boków", caption: "Błąd, którego należy unikać: żel na skórze. Zetrzyj go, zanim dłoń trafi do lampy." } },
        { note: "Jeśli ty albo klientka poczujecie swędzenie, zaczerwienienie lub pęcherzyki wokół paznokci, przerwij kontakt z żelem i zgłoś się do dermatologa. Artykuł [Alergie i chemikalia](lesson:di-ung-hoa-chat) opisuje objawy i zapobieganie bardziej szczegółowo.", kind: "warn", title: "Gdy pojawiają się objawy alergii" },
        { h3: "TPO i skąd pochodzi twój żel" },
        { p: "W Unii Europejskiej fotoinicjator o nazwie TPO jest zakazany w produktach do paznokci od 1 września 2025 roku. Salony nie mogą go już stosować, nawet z zapasów kupionych wcześniej, więc sprawdź skład na każdej buteleczce żelu, którą masz. Kupuj żele od dostawców z Europy, z czytelną etykietą i listą składników. Przy tanich produktach nieznanego pochodzenia ryzyko spada na ciebie i twoje klientki." },
      ],
    },
    {
      id: "cztery-nawyki-w-pracy-z-klientkami-na-hybrydzie",
      title: "Cztery nawyki w pracy z klientkami na hybrydzie",
      blocks: [
        {
          ol: [
            "**Patrz i pytaj, zanim zaczniesz.** Przebarwione, pogrubiałe albo kruszące się paznokcie albo zaczerwieniona i obrzęknięta skóra: bez zabiegu i z propozycją wizyty u lekarza. Odmowa jednej klientce dziś chroni reputację całego salonu. Zobacz [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam).",
            "**Mów szczerze, jak długo trzyma.** Hybryda wygląda dobrze dwa do trzech tygodni, potem trzeba ją zdjąć i zrobić od nowa.",
            "**Powiedz klientkom, żeby nie odrywały jej.** Wyjaśnij, że odrywanie zabiera ze sobą warstwy naturalnego paznokcia i następny zestaw będzie trzymał słabiej.",
            "**Gdy klientka wraca z odchodzeniem, nie obwiniaj jej od razu.** Spójrz, gdzie odeszła, i popraw ten krok.",
          ],
        },
        { p: "Te rady łatwiej stosować, gdy salon ma stałą rutynę. W VaraaAi [dodajesz usługę hybrydy](lesson:dich-vu) z czasem wystarczającym na staranne przygotowanie paznokci i zapisujesz w [profilu klientki](lesson:khach-hang), co warto zapamiętać o jej paznokciach, żeby następna wizyta nie zaczynała się od zera." },
      ],
    },
  ],
  faq: [
    {
      q: "Co to jest hybryda i czym różni się od zwykłego lakieru do paznokci?",
      a: "Hybryda to lakier zawierający fotoinicjator. Nie schnie na powietrzu; twardnieje dopiero po utwardzeniu pod lampą, którą podaje jej marka, przez pełny czas. Przywiera do powierzchni płytki zamiast w nią wnikać i wykonana prawidłowo wygląda dobrze przez dwa do trzech tygodni.",
    },
    {
      q: "Ile tygodni trzyma hybryda?",
      a: "Nałożona prawidłowo, hybryda wygląda dobrze przez 2–3 tygodnie. Potem paznokieć odrasta i punkt naprężenia się przesuwa, więc hybryda łatwiej się łamie i odchodzi, i czas ją zdjąć i zrobić od nowa. Jeśli hybryda odchodzi już po kilku dniach, przyczyna zwykle leży w przygotowaniu paznokcia albo w niedoutwardzonym żelu.",
    },
    {
      q: "Dlaczego hybryda odchodzi przy skórkach, na końcówce albo całymi płatami?",
      a: "Odchodzenie przy skórkach zwykle oznacza, że na płytce została cienka błonka naskórka. Odchodzenie na końcówce zwykle oznacza, że wolny brzeg nie został zabezpieczony albo że paznokcie służyły do podważania i otwierania rzeczy. Odchodzenie całymi płatami zwykle bierze się z tłuszczu lub wilgoci na paznokciu albo z niedoutwardzonego żelu.",
    },
    {
      q: "Czy hybryda szkodzi paznokciom?",
      a: "Ryzyko wynika głównie ze sposobu nakładania i zdejmowania. Mocne szlifowanie przerzedza paznokieć, odrywanie hybrydy zabiera ze sobą warstwy naturalnego paznokcia, a powtarzający się kontakt nieutwardzonego żelu ze skórą może prowadzić do alergii. Jeśli pojawi się swędzenie, zaczerwienienie lub pęcherzyki wokół paznokci, przerwij kontakt z żelem i zgłoś się do dermatologa.",
    },
    {
      q: "Dlaczego hybryda pali w lampie?",
      a: "Żel wydziela ciepło podczas utwardzania. Im grubsza warstwa, tym większe ciepło, a paznokieć przerzedzony szlifowaniem czuje je mocniej. Gdy pali, wyjmij dłoń na kilka sekund, włóż z powrotem i następnym razem maluj cieńsze warstwy.",
    },
    {
      q: "Czy lepka warstwa po utwardzeniu hybrydy to nieutwardzony żel?",
      a: "To nie jest wada żelu. Lepka warstwa to bardzo cienka błonka żelu, która nie może się utwardzić, bo styka się z powietrzem. To nadal nieutwardzony żel, więc zdejmuje się ją cleanerem i nie powinna dotykać skóry.",
    },
  ],
  related: ["son-gel", "thao-gel-hieu-dung", "thao-gel", "builder-gel-hieu-dung"],
};

export default article;
