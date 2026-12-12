import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/truoc-khi-noi-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "czego-nie-robic-przed-przedluzaniem-rzes",
  lesson: "truoc-khi-noi-mi",
  category: "tips",
  title: "Czego nie robić przed przedłużaniem rzęs: 3 rzeczy, których unikać, i jak przygotować się do wizyty",
  metaTitle: "Czego nie robić przed przedłużaniem rzęs: 3 rzeczy",
  metaDescription:
    "Przed przedłużaniem rzęs odpuść tusz, dużo kawy i tłusty krem pod oczy. Do tego co zrobić, by leżeć spokojnie i wygodnie, a rzęsy trzymały się dłużej.",
  keyword: "czego nie robić przed przedłużaniem rzęs",
  keywords: ["tusz do rzęs przed przedłużaniem", "kawa przed przedłużaniem rzęs", "soczewki kontaktowe a przedłużanie rzęs", "ile trwa przedłużanie rzęs", "przedłużanie rzęs pierwszy raz porady", "krem pod oczy przed przedłużaniem rzęs"],
  excerpt: "Bez tuszu, bez dużej ilości kawy, bez tłustego kremu pod oczy: trzy drobiazgi przed wizytą decydują o tym, jak długo trzymają się rzęsy i jak wygodna jest wizyta.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-nam-thu-gian-tren-giuong-truoc-khi-noi-mi"),
    alt: "Klientka leży zrelaksowana na kremowej kozetce pod lekkim kocem, z płatkami pod oczami, a stylistka w czarnych rękawiczkach poprawia jej koc w studiu",
  },
  takeaways: [
    "**Odpuść tusz i eyeliner** przed wizytą: makijaż na rzęsach przeszkadza klejowi w związaniu.",
    "**Nie pij dużo kawy** tuż przed wizytą: będziesz leżeć nieruchomo około 90 minut, a gdy trudno ci usiedzieć spokojnie, oczy drgają.",
    "**Nie używaj tłustego kremu pod oczy ani olejków** wokół oczu: olej na rzęsach osłabia połączenie i rzęsy wypadają za wcześnie.",
    "Wyjmij soczewki kontaktowe, wcześniej skorzystaj z toalety i zabierz słuchawki.",
    "Jeśli masz czerwone, swędzące lub łzawiące oczy, powiedz o tym w salonie i przełóż wizytę.",
  ],
  intro: [
    "Czego nie robić przed przedłużaniem rzęs? Odpowiedź to trzy drobiazgi: bez tuszu, bez dużej ilości kawy i bez tłustego kremu pod oczy. Brzmi prosto, ale właśnie te trzy rzeczy decydują o tym, jak dobrze zwiąże się klej, jak długo utrzymają się rzęsy i czy przez całą wizytę da się leżeć spokojnie i wygodnie.",
    "Ten artykuł powstał na podstawie lekcji „3 rzeczy, których nie robić przed wizytą na rzęsy” z kursu Moja Beauty w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Dowiesz się, jak przygotować się w domu, co zabrać ze sobą i co powiedzieć stylistce, zanim się położysz.",
  ],
  sections: [
    {
      id: "trzy-rzeczy-ktorych-nie-robic-przed-przedluzaniem-rzes",
      title: "Trzy rzeczy, których nie robić przed przedłużaniem rzęs",
      blocks: [
        {
          table: {
            head: ["Unikaj", "Dlaczego"],
            rows: [
              ["Tusz, eyeliner", "Klej słabo się wiąże; czyszczenie zabiera czas"],
              ["Dużo kawy tuż przed wizytą", "Trudno leżeć nieruchomo przez około 90 minut, oczy drgają"],
              ["Krem pod oczy, pielęgnacja na bazie olejów", "Słabe połączenie, rzęsy wypadają za wcześnie"],
            ],
          },
        },
        { h3: "1. Bez tuszu i eyelinera" },
        { p: "Tusz pokrywa każdą rzęsę. Klej do rzęs potrzebuje czystej rzęsy, do której się zwiąże, więc każda pozostałość tuszu przeszkadza mu się trzymać. Stylistka musi go zdjąć i dokładniej oczyścić rzęsy, a ten czas ubywa z twojej wizyty. Jeśli przychodzisz prosto z pracy, najpierw zmyj makijaż oczu środkiem bez oleju." },
        { img: { src: img("khach-tay-trang-mat-truoc-buoi-noi-mi"), alt: "Klientka w kremowym swetrze siedzi na krześle w studiu z jednym zamkniętym okiem i przeciera je płatkiem kosmetycznym do demakijażu", caption: "Przyjdź z czystymi oczami, bez tuszu i eyelinera." } },
        { h3: "2. Nie pij dużo kawy tuż przed wizytą" },
        { p: "Zestaw klasyczny w Moja Beauty trwa około 90 minut, a przez cały ten czas leżysz nieruchomo z zamkniętymi oczami. Gdy po zbyt dużej ilości kawy trudno się uspokoić, leżenie nieruchomo jest trudniejsze, a oczy drgają. Stylistka musi robić przerwy i czekać, przez co wizyta się wydłuża. Twoja zwykła filiżanka nie przeszkadza; unikaj picia dużej ilości tuż przed przyjściem." },
        { h3: "3. Bez kremu pod oczy i pielęgnacji na bazie olejów" },
        { p: "Klej do rzęs i olej się nie lubią. Cienka warstwa oleju przy nasadzie rzęs osłabia połączenie i rzęsy wypadają znacznie szybciej niż zwykle. Rano w dniu wizyty odpuść krem pod oczy, oleje do twarzy i płyny do demakijażu na bazie oleju w okolicy oczu." },
        { img: { src: img("dau-tay-trang-va-bong-tham-dau-tren-ke-phong-tam"), alt: "Dłoń naciska pompkę brązowej szklanej butelki z olejkiem do demakijażu, na marmurowej półce w łazience leży nasiąknięty olejkiem wacik", caption: "Płyny do demakijażu i pielęgnacja na bazie oleju: przed przedłużaniem trzymaj je z dala od oczu." } },
      ],
    },
    {
      id: "co-zrobic-zeby-wizyta-byla-wygodna",
      title: "Co zrobić, żeby wizyta była wygodna",
      blocks: [
        { p: "Reszta przygotowań jest prosta i sprowadza się głównie do tego, żeby leżało ci się wygodnie:" },
        {
          ul: [
            "**Wyjmij soczewki kontaktowe** przed położeniem się. Zabierz pojemnik i włóż je z powrotem po wizycie.",
            "**Najpierw skorzystaj z toalety**, żeby nie musieć wstawać w połowie wizyty z zamkniętymi oczami i płatkami pod nimi.",
            "**Zabierz słuchawki**, żeby słuchać muzyki lub podcastu podczas leżenia.",
          ],
        },
        { img: { src: img("thao-kinh-ap-trong-cat-vao-hop-truoc-khi-noi-mi"), alt: "Dłoń wkłada soczewkę kontaktową do pojemnika na małym marmurowym stoliku obok butelki z płynem, w studiu z fioletowymi zasłonami", caption: "Wyjmij soczewki kontaktowe, zanim się położysz." } },
        { p: "Potem po prostu połóż się i odpocznij. Wiele osób zasypia, gdy stylistka pracuje. Jeśli w którymś momencie oczy pieką, drapią lub jest ci niewygodnie, powiedz od razu; stylistka przerwie i sprawdzi." },
      ],
    },
    {
      id: "przedluzanie-rzes-po-raz-pierwszy-o-co-zapyta-stylistka",
      title: "Przedłużanie rzęs po raz pierwszy: o co zapyta stylistka",
      blocks: [
        { p: "Przed rozpoczęciem stylistka przeprowadza z tobą rozmowę, gdy jeszcze siedzisz z otwartymi oczami. Pytania służą twojemu bezpieczeństwu, więc odpowiadaj szczerze:" },
        {
          ul: [
            "Czy masz jakieś alergie albo czy kiedykolwiek wystąpiła reakcja na klej do rzęs albo na farbowanie rzęs lub brwi.",
            "Czy często masz suche oczy, zapalenie brzegów powiek albo czy niedawno miała miejsce operacja oczu.",
            "Czy nosisz soczewki kontaktowe i czy przyjmujesz jakieś leki, bo niektóre mogą wysuszać oczy.",
            "Czy wolisz efekt naturalny, czy mocny, a także jaką pracę wykonujesz i jakie masz nawyki, na przykład pływanie, sauna albo spanie na brzuchu.",
          ],
        },
        { img: { src: img("tu-van-tren-may-tinh-bang-truoc-lan-noi-mi-dau"), alt: "Stylistka rzęs z włosami w koku siedzi obok blondwłosej klientki w kremowym fotelu, obie patrzą na formularz konsultacyjny na tablecie" } },
        { p: "Przed pierwszym zestawem wielu producentów kleju i wiele salonów zaleca próbę uczuleniową, zwykle 24 do 48 godzin wcześniej, wykonaną tak, jak opisuje producent: kilka rzęs w zewnętrznym kąciku albo odrobina kleju przy linii rzęs. Jeśli potem zauważysz zaczerwienienie, swędzenie lub obrzęk, powiedz o tym w salonie i zapytaj lekarza; przedłużanie nie zostanie wykonane. Próba uczuleniowa też nie daje absolutnej gwarancji, dlatego stylistka pyta o to za każdym razem." },
        { img: { src: img("thu-keo-vai-soi-mi-o-duoi-mat-truoc-lan-dau"), alt: "Zbliżenie na zamknięte oko klientki na białym płatku, z kilkoma rzęsami doklejonymi tylko w zewnętrznym kąciku jako próba uczuleniowa na klej", caption: "Próba uczuleniowa: kilka rzęs w zewnętrznym kąciku przed pierwszym zestawem." } },
        { p: "Jeśli jesteś w ciąży, powiedz o tym stylistce i najpierw zapytaj lekarza; salon stosuje się do instrukcji producenta kleju i nie udziela porad medycznych." },
      ],
    },
    {
      id: "kiedy-przelozyc-wizyte",
      title: "Kiedy przełożyć wizytę",
      blocks: [
        { p: "Czerwone lub łzawiące oczy, jęczmień, spuchnięte lub zaskorupiałe brzegi powiek albo niedawna operacja oczu: dzisiaj nie jest dobry dzień. Klej i jego opary tuż przy zapalnym oku tylko pogarszają sprawę. Powiedz o tym w salonie i przełóż wizytę zamiast przychodzić mimo to; jeśli salon korzysta z VaraaAi, możesz [odwołać lub sprawdzić rezerwację](lesson:lich-hen-cua-toi) w telefonie." },
        { note: "Stylistka rzęs nie jest lekarzem. Utrzymujące się zaczerwienienie, ból lub nieostre widzenie to powód, by iść do lekarza, a nie na zabieg upiększający.", kind: "warn", title: "Zdrowie oczu jest najważniejsze" },
        { p: "Żeby zobaczyć, kiedy stylistka decyduje, że nie wykona zabiegu, przeczytaj [próba uczuleniowa i konsultacja przed przedłużaniem rzęs](lesson:mi-chuan-bi-hieu-dung), tekst napisany dla profesjonalistów." },
      ],
    },
    {
      id: "w-salonie-stylistka-i-tak-oczyszcza-rzesy",
      title: "W salonie stylistka i tak oczyszcza rzęsy",
      blocks: [
        { p: "Nawet jeśli przyjdziesz z czystymi oczami, stylistka przed rozpoczęciem i tak myje rzęsy środkiem do mycia rzęs i miękką szczoteczką, a potem dokładnie je osusza. Usuwa to naturalny tłuszcz skóry i kurz z rzęs. Gdy dobrze przygotujesz się w domu, ten etap jest szybki i więcej czasu zostaje na przedłużanie." },
        { img: { src: img("tho-lam-sach-mi-that-bang-bot-truoc-khi-noi"), alt: "Dłoń stylistki w czarnej rękawiczce miękką szczoteczką delikatnie rozprowadza białą pianę po rzęsach zamkniętego oka klientki przed przedłużaniem" } },
        { p: "Po wizycie przez pierwsze 24 godziny utrzymuj rzęsy w suchości i nie pocieraj oczu; wszystkie punkty omawia artykuł [pielęgnacja rzęs po przedłużaniu lub liftingu](lesson:cham-soc-sau-lam-mi). Jeśli wciąż wybierasz styl, [rodzaje przedłużania rzęs](lesson:4-kieu-noi-mi) pomogą ci zdecydować przed wizytą." },
        { p: "Moja Beauty ma trzy lokalizacje w Helsinkach: Kamppi, Hakaniemi i Sörnäinen. W VaraaAi możesz [zarezerwować wizytę w Moja Beauty](/b/moja-beauty): wybierz usługę, wybierz termin i gotowe." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy przed przedłużaniem rzęs można się malować?",
      a: "Makijaż twarzy nie przeszkadza, ale odpuść tusz i eyeliner. Makijaż na rzęsach przeszkadza klejowi w związaniu, a stylistka musi poświęcić czas na jego zmycie.",
    },
    {
      q: "Czy można pić kawę przed przedłużaniem rzęs?",
      a: "Rada z lekcji brzmi: nie pij jej dużo tuż przed wizytą. Musisz leżeć nieruchomo około 90 minut, a gdy trudno ci usiedzieć spokojnie, oczy drgają.",
    },
    {
      q: "Czy można mieć soczewki kontaktowe podczas przedłużania rzęs?",
      a: "Wyjmij soczewki kontaktowe przed położeniem się i zabierz pojemnik. Po wizycie możesz je włożyć z powrotem.",
    },
    {
      q: "Ile trwa przedłużanie rzęs?",
      a: "Zestaw klasyczny w Moja Beauty trwa około 90 minut. Przez cały ten czas leżysz nieruchomo z zamkniętymi oczami, więc najpierw skorzystaj z toalety i zabierz słuchawki.",
    },
    {
      q: "Dlaczego nie używać kremu pod oczy przed przedłużaniem rzęs?",
      a: "Krem pod oczy i pielęgnacja na bazie olejów zostawiają na rzęsach film tłuszczu. Olej osłabia połączenie kleju, więc rzęsy wypadają za wcześnie.",
    },
    {
      q: "Czy przed pierwszym przedłużaniem rzęs potrzebna jest próba uczuleniowa?",
      a: "Wielu producentów kleju i wiele salonów zaleca próbę uczuleniową przed pierwszym zestawem, zwykle 24–48 godzin wcześniej. Jeśli po próbie wystąpi zaczerwienienie, swędzenie lub obrzęk, przedłużanie nie zostanie wykonane i warto zapytać lekarza.",
    },
  ],
  related: ["cham-soc-sau-lam-mi", "4-kieu-noi-mi", "noi-mi-co-hai-mi-that", "mi-chuan-bi-hieu-dung"],
};

export default article;
