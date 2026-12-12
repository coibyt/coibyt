import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-sau-lam-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "pielegnacja-po-przedluzaniu-rzes",
  lesson: "cham-soc-sau-lam-mi",
  category: "tips",
  title: "Pielęgnacja po przedłużaniu rzęs i po liftingu rzęs: 3 zasady na pierwsze dni, żeby rzęsy wyglądały pięknie",
  metaTitle: "Pielęgnacja po przedłużaniu rzęs: 3 zasady na pierwsze dni",
  metaDescription:
    "Pielęgnacja po przedłużaniu i liftingu rzęs: bez pocierania, sucho i bez sauny przez 24 godziny, uzupełnianie po 2–3 tygodniach, nowy lifting po 6–8, plus nawyki.",
  keyword: "pielęgnacja po przedłużaniu rzęs",
  keywords: ["pielęgnacja po liftingu rzęs", "jak długo nie moczyć rzęs po przedłużaniu", "czy po przedłużaniu rzęs można iść do sauny", "pocieranie oczu przy przedłużonych rzęsach", "jak spać z przedłużonymi rzęsami", "czego nie robić po przedłużaniu rzęs"],
  excerpt: "Bez pocierania, bez wody przez pierwsze 24 godziny i powrót na czas: trzy zasady, dzięki którym przedłużone rzęsy i lifting wyglądają dobrze, plus codzienne nawyki, które warto zachować.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-soi-guong-ngam-mi-moi-lam-xong"),
    alt: "Blondwłosa klientka w kremowym fotelu uśmiecha się, przeglądając swoje rzęsy w lusterku ze złotą oprawą, za nią uśmiechnięta stylistka rzęs",
  },
  takeaways: [
    "**Nie pocieraj oczu, nie ciągnij ani nie dłub w rzęsach**: pocieranie skręca rzęsy i je luzuje, a razem z nimi wyrywa naturalne rzęsy.",
    "**Utrzymuj rzęsy w suchości przez pierwsze 24 godziny**, bez pary i bez sauny: klej do rzęs i preparat do liftingu potrzebują czasu, żeby się utrwalić.",
    "Przedłużone rzęsy wymagają **uzupełnienia po 2–3 tygodniach**; lifting rzęs powtarza się po **6–8 tygodniach**, gdy odrosną nowe rzęsy.",
    "Codziennie unikaj tłustych produktów wokół oczu oraz delikatnie myj i szczotkuj rzęsy.",
    "Śpij na plecach lub lekko na boku, nie twarzą w poduszce.",
  ],
  intro: [
    "Pielęgnacja po przedłużaniu rzęs, a także po liftingu rzęs, jest najważniejsza przez pierwsze kilka dni. Klej i preparat do liftingu wciąż się wtedy utrwalają, a jedno potarcie oka albo sauna za wcześnie mogą zniweczyć całą wizytę, podczas której przez długi czas leżało się nieruchomo. Lekcja streszcza to w trzech zasadach: nie pocieraj oczu, utrzymuj je w suchości przez 24 godziny i wracaj na czas.",
    "Ten artykuł powstał na podstawie lekcji „Pielęgnacja rzęs po przedłużaniu lub liftingu” z kursu Moja Beauty w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Dowiesz się, czego unikać pierwszego dnia, jakie codzienne nawyki sprawiają, że rzęsy dobrze wyglądają, i kiedy wrócić do salonu.",
  ],
  sections: [
    {
      id: "zasada-1-nie-pocieraj-oczu-nie-ciagnij-ani-nie-dlub-w-rzesac",
      title: "Zasada 1: nie pocieraj oczu, nie ciągnij ani nie dłub w rzęsach",
      blocks: [
        { p: "Pocieranie oczu to nawyk, z którym najtrudniej zerwać, i ten, który najbardziej szkodzi rzęsom. Przy pocieraniu przedłużone rzęsy przesuwają się, skręcają i odpadają. Ponieważ każda doklejona rzęsa jest przymocowana do naturalnej, ta, która odpadnie, zwykle zabiera ze sobą naturalną rzęsę spod spodu." },
        { img: { src: img("thoi-quen-sai-keo-bung-mi-noi-truoc-guong"), alt: "Przykład złego nawyku: blondynka marszczy brwi przed lustrem i palcami ciągnie przedłużone rzęsy w zewnętrznym kąciku oka", caption: "Zły nawyk: ciągnięcie rzęs, gdy przeszkadzają." } },
        { p: "Ciągnięcie i dłubanie jest jeszcze gorsze. Gdy rzęsa sterczy albo się o coś zahacza, nie zdejmuj jej na własną rękę. Pociągnięcie za przedłużoną rzęsę wyciąga z mieszka także naturalną, a jeśli robisz to wielokrotnie, rzęsy odrastają rzadsze i słabsze. Zostaw ją do uzupełniania albo wybierz się do salonu wcześniej, jeśli bardzo przeszkadza." },
        { note: "Nie używaj zalotki do rzęs na przedłużonych rzęsach i unikaj wodoodpornego tuszu. Jedno i drugie wygina rzęsy albo je szarpie przy zmywaniu tuszu.", kind: "tip", title: "Dwie drobnostki, o których się zapomina" },
      ],
    },
    {
      id: "zasada-2-utrzymuj-rzesy-w-suchosci-przez-24-godziny-bez-pary",
      title: "Zasada 2: utrzymuj rzęsy w suchości przez 24 godziny, bez pary i sauny",
      blocks: [
        { p: "Klej do rzęs i preparat do liftingu potrzebują czasu, żeby się utrwalić. W pierwszych 24 godzinach woda, ciepło i para przerywają ten proces, więc efekt nie jest trwały: przedłużone rzęsy wypadają za wcześnie, a lifting traci skręt. Pierwszy dzień to dzień suchych rzęs." },
        {
          table: {
            head: ["W pierwszych 24 godzinach", "Co robić zamiast tego"],
            rows: [
              ["Mycie twarzy", "Myj delikatnie, trzymaj wodę z dala od okolicy oczu"],
              ["Łaźnia parowa, sauna", "Zostaw do następnego dnia"],
              ["Pływanie", "Zostaw do następnego dnia"],
              ["Tusz do rzęs", "Bez tuszu pierwszego dnia"],
            ],
          },
        },
        { p: "Dokładny czas może się trochę różnić w zależności od kleju i preparatów do liftingu, których używa salon. Jeśli stylistka powie ci coś innego, postępuj według jej zaleceń, bo wie, jaki produkt trafił na twoje rzęsy." },
        { img: { src: img("go-mieng-lot-nhe-nhang-khi-mat-van-nham"), alt: "Palec w czarnej rękawiczce delikatnie unosi biały płatek spod zamkniętego oka klientki, odsłaniając świeżo wykonany, gęsty, czarny zestaw przedłużonych rzęs" } },
      ],
    },
    {
      id: "zasada-3-wracaj-na-czas",
      title: "Zasada 3: wracaj na czas",
      blocks: [
        { p: "Naturalne rzęsy wypadają codziennie w ramach naturalnego cyklu i przedłużone rzęsy odchodzą razem z nimi. Po dwóch, trzech tygodniach zestaw zaczyna wyglądać na rzadki i nierówny, a pozostałe przedłużone rzęsy odrosły wraz z naturalnymi. To czas na uzupełnianie." },
        { img: { src: img("bo-mi-noi-sau-ba-tuan-mi-thua-va-moc-dai"), alt: "Zbliżenie na zamknięte oko klientki z zestawem przedłużonych rzęs sprzed około trzech tygodni: kilka rzęs odrosło, a linia rzęs zaczyna wyglądać na rzadką", caption: "Zestaw po około trzech tygodniach: przerzedzony, z kilkoma odrośniętymi rzęsami." } },
        { p: "Lifting rzęs działa inaczej. Skręt utrzymuje się około sześciu do ośmiu tygodni, a nowy lifting robisz, gdy odrosną nowe, proste rzęsy. Nie rób go wcześniej: zbyt częste stosowanie preparatu do liftingu może sprawić, że rzęsy będą suche i łamliwe." },
        {
          table: {
            head: ["Zabieg", "Powtórka po"],
            rows: [
              ["Przedłużanie rzęs", "Uzupełnianie po 2–3 tygodniach"],
              ["Lifting rzęs", "Nowy lifting po 6–8 tygodniach"],
            ],
          },
        },
        { p: "Najłatwiej umówić kolejną wizytę, zanim wyjdziesz z salonu. Dlaczego uzupełnianie na czas to mniej pracy niż zaczynanie od nowa, wyjaśnia artykuł [dlaczego uzupełniać rzęsy i paznokcie na czas](lesson:dam-mi-mong-dung-hen)." },
      ],
    },
    {
      id: "codzienne-nawyki-dzieki-ktorym-przedluzone-rzesy-dobrze-wygl",
      title: "Codzienne nawyki, dzięki którym przedłużone rzęsy dobrze wyglądają",
      blocks: [
        { p: "Po pierwszych 24 godzinach przedłużone rzęsy trzeba utrzymywać w czystości, a nie trzymać z dala od wody. Nawyki, które warto zachować:" },
        {
          ul: [
            "Delikatnie myj rzęsy pianką do rzęs bez oleju, a potem rozczesz je z powrotem na miejsce. Kroki opisuje artykuł [jak myć przedłużone rzęsy w domu](lesson:rua-mi-noi-tai-nha).",
            "Unikaj płynów do demakijażu na bazie oleju, kremów i olejków wokół oczu, bo olej zmiękcza klej.",
            "Codziennie czesz rzęsy czystą szczoteczką, od nasady ku końcówkom.",
            "Śpij na plecach lub lekko na boku. Przy spaniu twarzą w poduszce rzęsy są przyciskane, wyginane i bardziej wypadają po jednej stronie.",
          ],
        },
        { img: { src: img("ngu-nam-ngua-tren-goi-lua-giu-mi-noi"), alt: "Blondynka śpi na plecach na jedwabnej poduszce w kolorze szampana, z rękami na piersi, jej przedłużone rzęsy leżą swobodnie, bez ucisku", caption: "Spanie na plecach chroni przedłużone rzęsy przed wyginaniem." } },
        { p: "Po liftingu rzęs pielęgnacja jest jeszcze prostsza: gdy minie pierwszy dzień, żyj jak zwykle i tylko pamiętaj, żeby nie pocierać oczu i nie ciągnąć rzęs." },
        { img: { src: img("tho-chai-mi-sau-khi-uon-mi-xong"), alt: "Stylistka w czarnych rękawiczkach delikatnie szczotkuje świeżo podniesione naturalne rzęsy klientki leżącej z zamkniętymi oczami" } },
      ],
    },
    {
      id: "kiedy-wrocic-do-salonu-wczesniej",
      title: "Kiedy wrócić do salonu wcześniej",
      blocks: [
        { p: "Czasem nie trzeba czekać do uzupełniania:" },
        {
          ul: [
            "Kilka przedłużonych rzęs sterczy, jest skręconych albo drapie.",
            "Tracisz niezwykle dużo rzęs w jednym miejscu.",
            "Chcesz zdjąć przedłużone rzęsy: pozwól stylistce usunąć je profesjonalnym removerem i nie zrywaj ich na własną rękę.",
          ],
        },
        { note: "Czerwone, swędzące, opuchnięte lub łzawiące oczy po zabiegu na rzęsy mogą być oznaką podrażnienia lub reakcji alergicznej. Powiedz o tym w salonie i zgłoś się do lekarza.", kind: "warn", title: "Objawy, przy których warto iść do lekarza" },
        { img: { src: img("tho-mi-hoi-tham-khach-quay-lai-tiem"), alt: "Stylistka rzęs z włosami w koku pochyla się, żeby sprawdzić oczy uśmiechniętej blondwłosej klientki siedzącej w kremowym fotelu w studiu" } },
        { p: "Więcej o tym, dlaczego prawidłowo wykonane przedłużanie nie szkodzi naturalnym rzęsom, przeczytasz w artykule [czy przedłużanie rzęs niszczy naturalne rzęsy](lesson:noi-mi-co-hai-mi-that). Jeśli masz pytania o pielęgnację rzęs, zapytaj Moja Beauty; uzupełnianie możesz zarezerwować w VaraaAi na [stronie Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Jak długo nie moczyć rzęs po przedłużaniu?",
      a: "Utrzymuj rzęsy w suchości przez pierwsze 24 godziny: myj twarz delikatnie i trzymaj wodę z dala od okolicy oczu. Potem możesz myć twarz jak zwykle i czyścić rzęsy pianką do rzęs bez oleju.",
    },
    {
      q: "Czy po przedłużaniu rzęs można iść do sauny?",
      a: "Nie w pierwszych 24 godzinach, bo ciepło i para przeszkadzają klejowi się utrwalić. Po pierwszym dniu możesz korzystać z sauny jak zwykle; tylko pamiętaj, żeby nie pocierać oczu.",
    },
    {
      q: "Czego unikać po liftingu rzęs?",
      a: "Przez pierwsze 24 godziny nie moczyć rzęs, unikać pary i sauny oraz nie pocierać oczu. Preparat do liftingu potrzebuje czasu, żeby się utrwalić; jeśli rzęsy zmokną za wcześnie, skręt szybciej opada.",
    },
    {
      q: "Co się stanie, jeśli będę pocierać oczy przy przedłużonych rzęsach?",
      a: "Pocieranie skręca przedłużone rzęsy, luzuje je i może wyrwać razem z nimi naturalne rzęsy. Jeśli zauważysz skręconą lub sterczącą rzęsę, nie ciągnij jej; delikatnie rozczesz ją na miejsce albo pozwól stylistce zająć się nią podczas uzupełniania.",
    },
    {
      q: "Jak często robić uzupełnianie rzęs lub nowy lifting?",
      a: "Przedłużone rzęsy wymagają uzupełnienia po dwóch, trzech tygodniach. Lifting rzęs powtarza się po sześciu do ośmiu tygodni, gdy odrosną nowe rzęsy.",
    },
    {
      q: "Jak spać z przedłużonymi rzęsami?",
      a: "Na plecach lub lekko na boku. Przy spaniu twarzą w poduszce przedłużone rzęsy są przyciskane i wyginane, więc zwykle więcej ich wypada po jednej stronie.",
    },
  ],
  related: ["rua-mi-noi-tai-nha", "dam-mi-mong-dung-hen", "noi-mi-vs-uon-mi", "mi-dam-thao-hieu-dung"],
};

export default article;
