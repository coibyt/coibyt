import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-mai-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "rodzaje-grzywki",
  lesson: "cat-mai-hieu-dung",
  category: "hair",
  title: "Rodzaje grzywki: prosta, cienka i curtain bangs oraz jak wybrać, żeby nie ściąć za krótko",
  metaTitle: "Rodzaje grzywki: prosta, cienka i curtain bangs",
  metaDescription:
    "Rodzaje grzywki i jak wybrać: komu pasuje grzywka prosta, cienka i curtain bangs, co robi wir na linii czoła i dlaczego grzywki wychodzą za krótkie.",
  keyword: "rodzaje grzywki",
  keywords: [
    "rodzaje grzywki do kształtu twarzy",
    "grzywka curtain bangs dla kogo",
    "różne rodzaje grzywki",
    "rodzaje cięć grzywki",
    "grzywka z wirem",
    "jak często podcinać grzywkę",
    "jak suszyć grzywkę",
  ],
  excerpt: "Trzy częste grzywki, pytania przed cięciem, wir na linii czoła i powód, dla którego mokrą grzywkę zawsze tnie się dłuższą, niż ustalono.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("toc-mai-bay-re-giua-om-go-ma"),
    alt: "Kobieta z długimi miodowoblond włosami i grzywką curtain bangs z przedziałkiem na środku, najkrótszą na środku czoła i dłuższą przy kościach policzkowych, siedzi w salonie w paryskim stylu",
  },
  takeaways: [
    "Trzy częste grzywki: **grzywka prosta** jest gęsta i wyrazista, **grzywka cienka** jest lekka i przez nią prześwituje czoło, a **grzywka curtain bangs** ma przedziałek na środku, jest dłuższa ku kościom policzkowym i najłatwiej ją zapuścić.",
    "Przed cięciem unieś włosy i sprawdź, czy nie ma **wiru na linii czoła**. Przy silnym wirze zostaw grzywkę dłuższą i cięższą, wybierz curtain bangs albo odradź grzywkę.",
    "Długość ustal na suchych włosach, od razu na twarzy klientki. Pierwsze cięcie sięga tylko do czubka nosa albo do ust, a dopiero potem skracasz po trochu.",
    "Grzywkę tnij **prawie bez naprężenia**: mokre i naciągnięte włosy robią się dłuższe, a po wyschnięciu i puszczeniu się kurczą.",
    "Podczas cięcia oczy są zamknięte, palce zostają między ostrzem a skórą, a końcówki nożyczek nigdy nie celują w oczy.",
  ],
  intro: [
    "Rodzaje grzywki różnią się ilością włosów, linią cięcia i tym, ile układania wymagają każdego ranka, ale łączy je jedno: grzywka to najmniejsza część fryzury i zarazem najbardziej widoczna. Leży tuż nad oczami. Kilka milimetrów krzywo albo za krótko i klientka widzi to w lustrze od razu. Włosy rosną około centymetra na miesiąc, więc za krótką grzywką będzie musiała chodzić długo.",
    "Artykuł opiera się na lekcji VaraaAi Academy „Grzywki i pasma przy twarzy: zrozum je, żeby nigdy nie ściąć za krótko” z kursu Fryzjerstwo. Po jego przeczytaniu nazwiesz trzy rodzaje grzywek, będziesz wiedzieć, o co pytać, żeby pomóc klientce wybrać, i zrozumiesz, dlaczego grzywki tak często wychodzą krótsze, niż miały być. Samo cięcie opisuje artykuł praktyczny [jak obciąć grzywkę curtain bangs](lesson:cat-mai).",
  ],
  sections: [
    {
      id: "rodzaje-grzywki-prosta-cienka-i-curtain-bangs",
      title: "Rodzaje grzywki: prosta, cienka i curtain bangs",
      blocks: [
        { p: "Każde miejsce i każda szkoła nazywa grzywki trochę inaczej. Ważne, żebyś ty i klientka wyobrażały sobie ten sam kształt, więc użyj zdjęcia referencyjnego i opisz go wyraźnie słowami." },
        {
          table: {
            head: ["Grzywka", "Kształt", "Dla kogo, czego wymaga"],
            rows: [
              ["Grzywka prosta (blunt)", "Gęsta, do brwi, cięta w jednej prostej, wyraźnej linii", "Wymaga dość gęstych włosów i dość częstego podcinania"],
              ["Grzywka cienka (wispy)", "Niewiele włosów, miękkie końce, przez grzywkę prześwituje czoło", "Delikatna, pasuje komuś, kto pierwszy raz próbuje grzywki"],
              ["Grzywka curtain bangs", "Przedziałek na środku, najkrótsza na środku, dłuższa ku bokom, okala kości policzkowe", "Najłatwiej ją zapuścić, pasuje klientkom, które nie chcą często wracać do salonu"],
            ],
          },
        },
        { img: { src: img("toc-mai-bang-day-ngang-long-may"), alt: "Portret kobiety z ciemnobrązowym bobem i gęstą prostą grzywką, której końce tworzą jedną równą linię nad brwiami", caption: "Grzywka prosta: jedna gęsta, prosta linia. Ponieważ linia jest tak wyraźna, widać każdy błąd." } },
        { p: "Grzywkę curtain bangs łatwo zapuścić, bo im jest dłuższa, tym bardziej wtapia się we włosy wokół twarzy. Grzywka prosta jest jej przeciwieństwem: prosta linia na brwiach trzyma kształt tylko przy regularnym podcinaniu." },
      ],
    },
    {
      id: "czy-zrobic-grzywke-o-co-zapytac-najpierw",
      title: "Czy zrobić grzywkę? O co zapytać najpierw",
      blocks: [
        { p: "Konsultacja przed grzywką musi być dokładniejsza niż przed zwykłym strzyżeniem. Zacznij od zaczesania wszystkich włosów do tyłu, żeby obejrzeć twarz i czoło: czy czoło jest wysokie czy niskie, szerokie czy wąskie, a twarz okrągła czy podłużna?" },
        { img: { src: img("keo-toc-ra-sau-xem-khuon-mat-va-vang-tran"), alt: "Fryzjerka stojąca za klientką zbiera jej włosy do tyłu obiema rękami, odsłaniając wyraźnie czoło, linię włosów i twarz" } },
        { p: "Potem zapytaj o codzienne życie, bo grzywka, która dobrze wygląda w salonie, nie musi dobrze wyglądać w domu:" },
        {
          ul: [
            "**Czy ma czas suszyć włosy każdego ranka?** Grzywkę trzeba suszyć codziennie, choćby przez kilka minut.",
            "**Czy nosi okulary?** Oprawki i końce grzywki spotykają się w tym samym miejscu na twarzy.",
            "**Czy uprawia sport albo bardzo się poci?**",
            "**Czy często upina włosy?**",
          ],
        },
        { p: "I powiedz jedno, czego wiele klientek się nie spodziewa: grzywkę trzeba podciąć po kilku tygodniach. Dla klientki, która nie chce często wracać, długa grzywka curtain bangs jest łatwiejsza w życiu niż prosta." },
      ],
    },
    {
      id: "grzywka-z-wirem-przed-cieciem-obejrzyj-linie-czola",
      title: "Grzywka z wirem: przed cięciem obejrzyj linię czoła",
      blocks: [
        { p: "Nowi fryzjerzy najczęściej zapominają o kierunku wzrostu włosów na linii czoła. Unieś włosy i przyjrzyj się naprawdę dokładnie. Wiele osób ma tam wir, a gdzie jest wir, tam włosy się nie położą." },
        { img: { src: img("tim-xoay-o-chan-toc-tran"), alt: "Zbliżenie: fryzjerka opuszkami palców unosi suche włosy z przodu głowy klientki, żeby zobaczyć linię włosów wzdłuż czoła", caption: "Unieś włosy i sprawdź, w którą stronę rosną na linii czoła." } },
        { p: "Obetnij krótką grzywkę nad wirem, a stanie dęba albo rozdzieli się na dwie części, i klientka będzie z nią walczyć każdego ranka. Przy silnym wirze masz trzy możliwości:" },
        {
          ol: [
            "Zostaw grzywkę dłuższą i cięższą, żeby ciężar ściągał ją w dół.",
            "Wybierz grzywkę curtain bangs z przedziałkiem w stronę, w którą rosną włosy.",
            "Odradź klientce grzywkę. Czasem to najlepsza rada.",
          ],
        },
        { note: "Bardzo krótkie cięcie nie ukryje wiru: krótkie włosy w tym miejscu stają dęba albo się rozchodzą. Mocne naciąganie podczas cięcia też ich nie położy, bo po puszczeniu grzywka podskoczy jeszcze wyżej.", kind: "warn", title: "Dwa błędne sposoby" },
      ],
    },
    {
      id: "dlaczego-grzywka-wychodzi-za-krotka-mokre-wlosy-i-naprezenie",
      title: "Dlaczego grzywka wychodzi za krótka: mokre włosy i naprężenie",
      blocks: [
        { p: "Mokre włosy się rozciągają, są dłuższe i cięższe. Po wyschnięciu kurczą się z powrotem, a nad wirem dodatkowo podskakują. Naciągnięte włosy też robią się dłuższe w ten sam sposób. Jeśli mocno ściągniesz mokrą grzywkę w dół i obetniesz dokładnie na brwiach, po puszczeniu i wyschnięciu podskoczy wyżej, niż można by się spodziewać, czasem nawet o centymetr." },
        { p: "Z tego wynikają trzy zasady dotyczące długości:" },
        {
          ul: [
            "**Ustal długość na suchych włosach, od razu na twarzy klientki.** Połóż włosy palcem na czole i wskaż dokładnie, gdzie skończy się grzywka: przy brwiach, pod brwiami albo przy kościach policzkowych.",
            "**Najpierw tnij dłużej.** Pierwsze cięcie sięga tylko do czubka nosa albo do ust, a dopiero potem skracasz po trochu.",
            "**Tnij prawie bez naprężenia.** Zczesz włosy w dół, pozwól im swobodnie spocząć na czole i tylko lekko podtrzymuj je palcami.",
          ],
        },
        { p: "Wielu fryzjerów tnie grzywki na sucho albo przynajmniej suszy je przed ostatnim cięciem, żeby zobaczyć dokładnie, gdzie grzywka się ułoży." },
        { note: "Zawsze można ściąć więcej, ale za krótko obciętych włosów nie da się przywrócić. Nigdy nie tnij mokrych włosów na dokładną długość ustaloną z klientką.", kind: "tip", title: "Jedna zasada dla grzywek" },
      ],
    },
    {
      id: "podzial-na-trojkat-ciecie-punktowe-i-skos-grzywki-curtain-ba",
      title: "Podział na trójkąt, cięcie punktowe i skos grzywki curtain bangs",
      blocks: [
        { h3: "Ile włosów idzie na grzywkę" },
        { p: "Sekcja grzywki jest zwykle trójkątem. Jego wierzchołek leży na czubku głowy, tam, gdzie głowa zaczyna się zaokrąglać w dół. Dwa dolne rogi leżą na rogach czoła, tuż nad zewnętrznymi końcami brwi. Głębszy trójkąt, sięgający dalej do tyłu, daje gęstą grzywkę, a płytki daje cienką. Resztę włosów zczesz do tyłu i starannie spnij, żeby nie mieszała się podczas cięcia." },
        { img: { src: img("chia-vung-tam-giac-de-cat-mai"), alt: "Mokre włosy z sekcji trójkąta z przodu zaczesane prosto w dół na twarz klientki, a fryzjerka trzyma grzebień, reszta włosów po bokach jest spięta", caption: "Trójkąt zaczesany w dół na twarz, reszta włosów spięta do tyłu." } },
        { p: "Nie bierz sekcji zbyt szeroko ku skroniom. Grzywka zakryje całą twarz i będzie wyglądać bardzo ciężko." },
        { h3: "Cięcie punktowe dla miękkich końców" },
        { p: "Żeby końce były miękkie, nie tniesz prosto w poprzek, tylko kierujesz końcówki nożyczek w górę i robisz bardzo drobne nacięcia w końcówki włosów. Grzywka prosta dostaje tylko odrobinę cięcia punktowego, żeby zachować linię. Grzywki cienkie i curtain bangs dostają go więcej, dzięki czemu końce są lekkie i opadają naturalnie. Przy zbyt głębokim cięciu punktowym grzywka wygląda na poszarpaną i robi się znacznie cieńsza." },
        { img: { src: img("tia-dau-mai-bang-mui-keo-khi-toc-kho"), alt: "Zbliżenie: klientka z zamkniętymi oczami, a fryzjerka opuszkami palców unosi suchy kosmyk grzywki i kieruje końcówki nożyczek w górę, w końcówki włosów", caption: "Cięcie punktowe na suchych włosach, końcówki nożyczek w górę w końcówki włosów, oczy klientki zamknięte." } },
        { h3: "Grzywka curtain bangs i pasma przy twarzy jako jedna linia" },
        { p: "W grzywce curtain bangs po ustaleniu długości na środku grzywkę rozdziela się na dwie części. Każdą tnie się po skosie, od środka czoła, coraz dłuższą ku kości policzkowej. Pasma przy twarzy przedłużają ten skos aż do brody lub obojczyków. Cięcie prowadzisz na zewnątrz, z dala od twarzy, więc włosy opadają na boki i otwierają twarz. Między grzywką a pasmami przy twarzy nie może być przerwy. Jak działają warstwy okalające twarz w fryzurze warstwowej, wyjaśnia artykuł [co to jest fryzura w warstwach](lesson:cat-nu-tang-hieu-dung)." },
      ],
    },
    {
      id: "sprawdzanie-rownowagi-i-bezpieczenstwo-przy-oczach",
      title: "Sprawdzanie równowagi i bezpieczeństwo przy oczach",
      blocks: [
        { p: "Równowagę sprawdzaj tylko przy prostej głowie klientki i wzroku skierowanym przed siebie. Jeśli lekko przechyli głowę albo spojrzy w dół na telefon, grzywka od razu wygląda nierówno, a jeśli dopasujesz do tego cięcie, linia naprawdę będzie nierówna, gdy klientka usiądzie prosto. Chwyć obie strony grzywki jednocześnie i porównaj je przy tym samym punkcie odniesienia, na przykład przy kościach policzkowych. Potem cofnij się i spójrz na całą twarz, nie tylko na grzywkę." },
        {
          note: "Przy grzywce tniesz najbliżej oczu. Poproś klientkę, żeby podczas cięcia zamknęła oczy. Twoje palce zawsze zostają między ostrzem a jej twarzą. Końcówki nożyczek nigdy nie celują w oczy: przy cięciu punktowym kierują się w górę w końcówki włosów albo na zewnątrz. Jeśli klientka zaraz kichnie albo chce coś powiedzieć, przerwij i odsuń nożyczki. Gdy skończysz, bardzo delikatnie zmieć ścinki z jej twarzy, zanim otworzy oczy.",
          kind: "warn",
          title: "Bezpieczeństwo przy oczach",
        },
        { p: "Grzebienie, nożyczki i klipsy czyści się i dezynfekuje po każdej klientce, tak jak w artykule [jak dezynfekować narzędzia](lesson:ve-sinh-dung-cu). To, co opisuje ten artykuł, to powszechne doświadczenie zawodowe z praktyki. Każdy kraj i każda szkoła ma swój sposób pracy, a lekcja jest pomocą szkoleniową, nie uprawnieniem." },
      ],
    },
    {
      id: "jak-suszyc-grzywke-w-domu-i-jak-czesto-ja-podcinac",
      title: "Jak suszyć grzywkę w domu i jak często ją podcinać",
      blocks: [
        { p: "Dobrze obcięta grzywka może nadal frustrować klientkę, jeśli nie wie, jak ją suszyć. Zanim wyjdzie, pokaż jej trzy rzeczy:" },
        {
          ol: [
            "Susz grzywkę jako pierwszą, gdy jest jeszcze mokra, bo grzywka schnie bardzo szybko.",
            "Skieruj dyszę suszarki w dół.",
            "Przeczesz grzywkę w lewo, potem w prawo i dopiero wtedy pozwól jej się ułożyć.",
          ],
        },
        { p: "Technikę suszenia całej głowy opisuje artykuł [układanie włosów suszarką](lesson:say-tao-kieu-hieu-dung)." },
        { p: "Umów klientkę na podcięcie grzywki po kilku tygodniach. Wiele salonów oferuje szybkie podcięcie grzywki między strzyżeniami i warto je dodać na stronie rezerwacji: w VaraaAi [utwórz krótką usługę](lesson:dich-vu) o nazwie „Podcięcie grzywki”, żeby klientki mogły same ją rezerwować, a długość grzywki i stronę wiru zapisz w notatkach klientki w [kartotece klientów](lesson:khach-hang). Gdy usiądzie na fotelu następnym razem, nie musisz wszystkiego ustalać od początku." },
      ],
    },
  ],
  faq: [
    {
      q: "Jakie są rodzaje grzywki?",
      a: "Trzy częste to grzywka prosta, cienka i curtain bangs. Grzywka prosta jest gęsta i cięta w prostej linii na brwiach. Grzywka cienka ma mało włosów, miękkie końce i przepuszcza czoło. Grzywka curtain bangs ma przedziałek na środku, jest najkrótsza na środku i dłuższa ku kościom policzkowym. Nazwy mogą się różnić w zależności od miejsca.",
    },
    {
      q: "Co to jest grzywka curtain bangs i dlaczego łatwo ją zapuścić?",
      a: "Grzywka curtain bangs ma przedziałek na środku, jest najkrótsza na środku czoła i coraz dłuższa ku bokom, okalając kości policzkowe. Im dłużej rośnie, tym bardziej wtapia się we włosy wokół twarzy, więc klientka może ją po prostu zapuszczać. Dlatego to dobry wybór dla kogoś, kto nie chce często wracać do salonu.",
    },
    {
      q: "Jaka grzywka pasuje do włosów z wirem?",
      a: "Nad wirem krótkie włosy stają dęba albo się rozdzielają. Zostaw grzywkę dłuższą i cięższą, żeby ciężar ściągał ją w dół, albo wybierz grzywkę curtain bangs z przedziałkiem w stronę wzrostu włosów. Przy silnym wirze czasem najlepszą radą jest zrezygnowanie z grzywki.",
    },
    {
      q: "Dlaczego grzywka wychodzi krótsza, niż miała być?",
      a: "Bo mokre i naciągnięte włosy robią się dłuższe. Po wyschnięciu i puszczeniu grzywka się kurczy, czasem o cały centymetr, zwłaszcza nad wirem. Żeby tego uniknąć, ustal długość na suchych włosach, zrób pierwsze cięcie dłuższe, tnij prawie bez naprężenia i końcową korektę zrób po wysuszeniu włosów.",
    },
    {
      q: "Jak często trzeba podcinać grzywkę?",
      a: "Grzywkę trzeba podciąć po kilku tygodniach, a grzywkę prostą dość często, żeby zachowała linię. Wiele salonów oferuje szybkie podcięcie grzywki między strzyżeniami. Powiedz o tym klientce przed cięciem, żeby mogła wybrać grzywkę pasującą do jej nawyków.",
    },
    {
      q: "Jak suszyć grzywkę, żeby dobrze się układała?",
      a: "Susz grzywkę jako pierwszą, gdy włosy są jeszcze mokre, bo grzywka schnie bardzo szybko. Skieruj dyszę suszarki w dół, kilka razy przeczesz grzywkę w lewo, potem w prawo i dopiero wtedy pozwól jej się ułożyć.",
    },
  ],
  related: ["cat-mai", "cat-nu-tang-hieu-dung", "toc-tu-van-chia-vung-hieu-dung", "say-tao-kieu-hieu-dung"],
};

export default article;
