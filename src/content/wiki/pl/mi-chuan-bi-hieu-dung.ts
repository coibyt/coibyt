import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-chuan-bi-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "przeciwwskazania-do-przedluzania-rzes",
  lesson: "mi-chuan-bi-hieu-dung",
  category: "lash",
  title: "Przeciwwskazania do przedłużania rzęs i próba uczuleniowa: o co pytać, kiedy odmówić i czego test nie gwarantuje",
  metaTitle: "Przeciwwskazania do przedłużania rzęs i próba uczuleniowa",
  metaDescription:
    "Przeciwwskazania do przedłużania rzęs, wywiad i próba uczuleniowa: pytania o alergie i oczy, opary kleju, test 24–48 godzin wcześniej i jego granice.",
  keyword: "przeciwwskazania do przedłużania rzęs",
  keywords: ["pytania w wywiadzie przed przedłużaniem rzęs", "ile przed przedłużaniem rzęs zrobić próbę uczuleniową", "próba uczuleniowa przed przedłużaniem rzęs", "reakcja alergiczna na klej do rzęs", "przedłużanie rzęs w ciąży", "opary kleju do rzęs", "przedłużanie rzęs a soczewki kontaktowe"],
  excerpt: "Pierwsze dziesięć minut wizyty decyduje o tym, jak długo utrzyma się zestaw i jak jest bezpieczny: o co pytać, kiedy przełożyć wizytę i co naprawdę mówi próba uczuleniowa.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-chuan-bi-khay-dung-cu-truoc-buoi-lam"),
    alt: "Stylistka rzęs z ciemnymi włosami spiętymi w wysoki koczek, w kremowej bluzce, układa paletki z rzęsami, kamień nefrytowy i pęsety na marmurowym stole przed wizytą",
  },
  takeaways: [
    "Każda wizyta na rzęsy zaczyna się od **wywiadu**, także u stałych klientek. Najpierw pytania o bezpieczeństwo, potem o wygląd.",
    "Czerwone lub łzawiące oczy, jęczmień, obrzęknięte lub zaskorupiałe brzegi powiek albo niedawna operacja oczu: nie dziś.",
    "Klej do rzęs jest cyjanoakrylowy i podczas wiązania wydziela opary, więc oczy klientki przez cały czas pozostają zamknięte. Alergia na klej może **narastać z czasem**, po wielu zabiegach bez problemu.",
    "Próba uczuleniowa przed pierwszym zabiegiem, zwykle 24 do 48 godzin wcześniej, dokładnie według opisu producenta kleju. **Próba uczuleniowa niczego nie gwarantuje.**",
    "Zaczerwienienie, swędzenie lub obrzęk po próbie oznaczają brak zabiegu, brak zmiany kleju na inny i poradę, żeby zgłosić się do lekarza.",
  ],
  intro: [
    "Przeciwwskazania do przedłużania rzęs sprawdza się, zanim klientka się położy. Większość klientek słyszała o próbie uczuleniowej, ale sama próba jest tylko jednym z elementów pierwszych dziesięciu minut wizyty: zapytać, obejrzeć, przetestować, oczyścić i zapisać. Nikt nie robi zdjęć z tych dziesięciu minut i nikt ich nie chwali, a mimo to decydują one o tym, czy zestaw się utrzyma i, co ważniejsze, czy klientka jest bezpieczna.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Przygotowanie rzęs: zrozum, by być bezpiecznym od pierwszej minuty” z kursu o rzęsach. Po jego przeczytaniu będziesz wiedzieć, o co pytać na wywiadzie, rozpoznasz dni, w których wizytę należy przełożyć, zrozumiesz, dlaczego klej do rzęs wymaga tyle uwagi, i wyjaśnisz klientce, co próba uczuleniowa może, a czego nie może jej powiedzieć.",
  ],
  sections: [
    {
      id: "dlaczego-kazda-wizyta-na-rzesy-zaczyna-sie-od-wywiadu",
      title: "Dlaczego każda wizyta na rzęsy zaczyna się od wywiadu",
      blocks: [
        { p: "Oto sytuacja, która zdarza się często. W salonie ruch, stylistka się spóźnia, wita się i od razu kładzie klientkę. Żadnych pytań, żadnego spojrzenia na oczy. Po kilku dniach klientka pisze, że ma obrzęknięte, swędzące i czerwone powieki. Dopiero po pytaniu wychodzi na jaw, że kiedyś w innym salonie zareagowała na klej do rzęs." },
        { p: "Jedno pytanie na początku by temu zapobiegło. Dlatego wywiad nie dotyczy tylko nowych klientek. Stałe klientki pytasz ponownie, bo zdrowie, leki, a nawet reakcja na klej mogą się zmienić między dwiema wizytami." },
        { img: { src: img("tu-van-khach-truoc-khi-noi-mi-bang-may-tinh-bang"), alt: "Stylistka rzęs w kremowej bluzce siedzi obok klientki na sofie, obie patrzą na kartę wywiadu na tablecie w eleganckim studiu rzęs", caption: "Wywiad odbywa się, gdy klientka jeszcze siedzi z otwartymi oczami, zanim się położy." } },
      ],
    },
    {
      id: "pytania-w-wywiadzie-przed-przedluzaniem-rzes",
      title: "Pytania w wywiadzie przed przedłużaniem rzęs",
      blocks: [
        { p: "Kolejność ma znaczenie: najpierw bezpieczeństwo, potem wygląd. Jeśli odpowiedzi dotyczące bezpieczeństwa już pokazują, że dziś nie jest dzień na zabieg, nie ma sensu rozmawiać o stylu." },
        {
          table: {
            head: ["Zapytaj o", "Pytanie", "Dlaczego musisz to wiedzieć"],
            rows: [
              ["Alergie", "Czy wcześniej wystąpiła reakcja na klej do rzęs, farbę do rzęs lub brwi albo kosmetyki wokół oczu", "Klientka, która już reagowała: przerwij i nie wykonuj zabiegu, dopóki sprawa nie będzie wyjaśniona"],
              ["Choroby oczu", "Suche oczy, czerwone oczy, zapalenie brzegu powiek; niedawna operacja lub leczenie oczu", "Oczy z dzisiejszym problemem: nie dziś"],
              ["Soczewki kontaktowe", "Czy je nosi", "Soczewki wyjmuje się przed wizytą"],
              ["Leki", "Czy coś przyjmuje", "Niektóre leki, na przykład na alergię lub trądzik, mogą wysuszać oczy"],
              ["Ciąża", "Czy jest w ciąży", "Powód, żeby pytać dokładniej i trzymać się instrukcji producenta kleju"],
            ],
          },
        },
        { note: "U klientki w ciąży pytaj dokładniej i stosuj się do instrukcji producenta kleju oraz zaleceń obowiązujących tam, gdzie pracujesz. Stylistki rzęs nie są lekarzami: nigdy nie udzielaj porad medycznych. Jeśli klientka ma pytanie zdrowotne, poradź jej, żeby zapytała lekarza.", kind: "warn", title: "Nie jesteś lekarzem" },
        { p: "Dopiero potem pora na wygląd. Czy klientka chce naturalnych rzęs, czy czegoś pełniejszego? Czym zajmuje się zawodowo? Czy często pływa lub chodzi do sauny, czy pociera oczy, czy śpi z twarzą w poduszce? Potem powiedz jej szczerze, ile mogą unieść jej naturalne rzęsy. Dobór stylu do kształtu oka opisuje artykuł [mapa rzęs](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "przeciwwskazania-do-przedluzania-rzes-kiedy-nie-wykonywac-za",
      title: "Przeciwwskazania do przedłużania rzęs: kiedy nie wykonywać zabiegu dziś",
      blocks: [
        { p: "Po pytaniach przyjrzyj się oczom. Obejrzyj oczy klientki w dobrym świetle, gdy jeszcze siedzi z otwartymi oczami." },
        { img: { src: img("kiem-tra-mat-khach-duoi-anh-sang-tot"), alt: "Stylistka rzęs w czarnych rękawiczkach przykłada lupę, żeby obejrzeć oczy siedzącej klientki, równomiernie oświetlone lampą pierścieniową", caption: "Obejrzyj oczy w dobrym świetle, zanim klientka się położy." } },
        { p: "Każda z tych rzeczy oznacza, że dziś nie przedłużamy rzęs:" },
        {
          ul: [
            "Czerwone lub łzawiące oczy.",
            "Jęczmień.",
            "Obrzęknięte lub zaskorupiałe brzegi powiek.",
            "Niedawna operacja oczu.",
          ],
        },
        { img: { src: img("mat-do-chay-nuoc-chua-nen-noi-mi"), alt: "Zbliżenie kobiety leżącej na kremowej leżance, jedno oko ma zaczerwienioną powiekę i lekko łzawi", caption: "Ilustracja: czerwone, łzawiące oko. W takim przypadku umów klientkę na inny dzień." } },
        { p: "Pełniejszą listę i sposób delikatnej odmowy znajdziesz w lekcji [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "klej-cyjanoakrylowy-do-rzes-i-alergia-na-klej-do-rzes",
      title: "Klej cyjanoakrylowy do rzęs i alergia na klej do rzęs",
      blocks: [
        { p: "Klej to główny powód całej tej ostrożności. Klej do rzęs jest cyjanoakrylowy i wiąże się dzięki wilgoci z powietrza. Podczas wiązania wydziela opary. Opary szczypią i podrażniają oczy, dlatego oczy klientki przez całą wizytę pozostają szczelnie zamknięte." },
        { img: { src: img("giot-keo-noi-mi-cyanoacrylate-tren-da-ngoc"), alt: "Dłoń w czarnej rękawiczce trzyma zakrzywioną pęsetę z jedną rzęsą nad małą kroplą czarnego kleju na kamieniu nefrytowym", caption: "Mała kropla kleju na kamieniu nefrytowym. Klej wydziela opary podczas wiązania, więc kropla nigdy nie leży tuż pod nosem klientki." } },
        { p: "Najważniejsze do zrozumienia: alergia na klej może narastać stopniowo. Niektóre klientki mają dziesięć zabiegów bez problemu, a przy jedenastym zareagują. To samo dotyczy stylistek, które wdychają opary każdego dnia pracy. Szczegółowo omawia to lekcja [Alergie i substancje chemiczne](lesson:di-ung-hoa-chat)." },
        { img: { src: img("mi-mat-do-sung-do-di-ung-keo-noi-mi"), alt: "Zbliżenie kobiety bez makijażu z lekko obrzękniętymi i zaczerwienionymi powiekami górnymi, co jest oznaką reakcji w okolicy oczu", caption: "Ilustracja reakcji w okolicy oczu: obrzęknięte, czerwone powieki. Klientka z takimi objawami powinna iść do lekarza." } },
      ],
    },
    {
      id: "proba-uczuleniowa-przed-przedluzaniem-rzes-ile-godzin-wczesn",
      title: "Próba uczuleniowa przed przedłużaniem rzęs: ile godzin wcześniej i dlaczego nie jest gwarancją",
      blocks: [
        { p: "Ponieważ alergia może rozwijać się w ten sposób, wielu producentów kleju i salonów zaleca próbę uczuleniową przed pierwszym zabiegiem, zwykle 24 do 48 godzin przed wizytą. Stosuj metodę opisaną przez producenta kleju. Zwykle przykleja się kilka rzęs w zewnętrznym kąciku albo nakłada malutką kropkę kleju przy linii rzęs i odsyła klientkę do domu. Klientka obserwuje, czy nie ma zaczerwienienia, swędzenia lub obrzęku, i daje znać salonowi." },
        { img: { src: img("thu-keo-noi-mi-vai-soi-o-duoi-mat"), alt: "Zbliżenie zamkniętego oka klientki z białym płatkiem pod spodem i kilkoma dłuższymi rzęsami przyklejonymi w zewnętrznym kąciku jako próba uczuleniowa", caption: "Częsty sposób wykonania próby: kilka rzęs w zewnętrznym kąciku." } },
        { h3: "Jak poprawnie odczytać wynik" },
        { p: "Brak reakcji na próbę nie oznacza, że reakcja nie pojawi się później. Próba pomaga tylko wyłapać klientki, które są już wrażliwe. Dlatego za każdym razem, gdy klientka wraca, zadaj jedno pytanie: „Czy po ostatniej wizycie oczy były w porządku?”. Jeśli odpowie, że nie, przerwij i nie wykonuj zabiegu, dopóki sprawa nie będzie wyjaśniona." },
        { h3: "Gdy klientka zgłasza reakcję" },
        {
          ol: [
            "Tego dnia bez rzęs. Powiedz jej to delikatnie.",
            "Poradź, żeby zapytała lekarza.",
            "Zapisz wynik, żeby nikt w salonie nie wykonał zabiegu przez pomyłkę.",
          ],
        },
        { note: "Nie zmieniaj kleju na inny, żeby mimo wszystko kontynuować tylko dlatego, że żal ci stracić klientkę. Nie wiesz, na który składnik reaguje, a kolejna reakcja może być silniejsza.", kind: "warn", title: "Bez zmiany kleju, żeby wykonać zabieg" },
        { note: "Sposób i termin próby zawsze wynikają z opisu producenta kleju. Przepisy dotyczące usług i produktów kosmetycznych różnią się w zależności od kraju, więc sprawdź te, które obowiązują tam, gdzie pracujesz. Ten artykuł jest pomocą szkoleniową, nie uprawnieniem.", kind: "info", title: "Instrukcja producenta kleju i lokalne przepisy" },
      ],
    },
    {
      id: "pomieszczenie-wilgotnosc-temperatura-i-higiena",
      title: "Pomieszczenie: wilgotność, temperatura i higiena",
      blocks: [
        { p: "Pomieszczenie także jest częścią przygotowania. Każdy producent kleju podaje zakres wilgotności i temperatury, a ty utrzymujesz pomieszczenie w tym zakresie. Pomieszczenie jest dobrze wietrzone, a butelkę kleju zakręcasz od razu po odlaniu kropli." },
        { img: { src: img("phong-noi-mi-giu-do-am-va-nhiet-do"), alt: "Pusty kącik studia rzęs, w którym mały nawilżacz wypuszcza mgiełkę na kamiennym parapecie przy oknie obok wazonu z białymi kwiatami" } },
        {
          table: {
            head: ["Element", "Jak się z nim postępuje"],
            rows: [
              ["Leżanka", "Wycierana po każdej klientce"],
              ["Prześcieradło i wkładka pod głowę", "Wymieniane dla każdej klientki"],
              ["Szczoteczki do rzęs, mikroszczoteczki, płatki pod oczy", "Jednorazowe"],
              ["Pęsety", "Czyszczone i dezynfekowane po każdej klientce"],
            ],
          },
        },
        { img: { src: img("khu-khuan-nhip-va-bo-do-dung-mot-lan"), alt: "Dłoń w czarnej rękawiczce wrzuca dwie pary pęset do pojemnika z środkiem dezynfekującym, obok stoi kosz z pokrywą z zużytymi szczoteczkami do rzęs", caption: "Po każdej klientce: rzeczy jednorazowe wyrzucasz, pęsety czyścisz i dezynfekujesz." } },
        { p: "Klientka leży blisko twojej twarzy przez dwie godziny. Czyste stanowisko pracy widać od pierwszego spojrzenia i uspokaja. Jak postępować z pęsetami, opisuje lekcja [Narzędzia po każdej klientce](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "dokumentacja-klientki-tylko-za-zgoda-i-poufnie",
      title: "Dokumentacja klientki: tylko za zgodą i poufnie",
      blocks: [
        { p: "Ostatnie zadanie pierwszych dziesięciu minut to zapisanie wszystkiego: odpowiedzi klientki, daty i wyniku próby, użytego kleju, długości i skrętów. Wiele salonów prosi też klientkę o przeczytanie i pisemne potwierdzenie przed pierwszym zabiegiem." },
        { img: { src: img("ghi-ho-so-khach-va-ngay-thu-keo"), alt: "Stylistka rzęs w kremowej bluzce siedzi przy kamiennym stole przy oknie i wpisuje notatki o klientce do tabletu, obok stoi filiżanka herbaty" } },
        { p: "W VaraaAi zapisujesz to w notatkach wewnętrznych w [profilu klientki](lesson:khach-hang), które widzi tylko salon. Następnym razem osoba robiąca rzęsy otwiera profil i od razu wie. To dane o zdrowiu i sprawa prywatna, więc zapisuj je tylko za zgodą klientki i zachowaj całkowitą poufność." },
        { p: "U nowej klientki możesz wpisać w [kalendarzu](lesson:lich-hen) dwie wizyty: próbę uczuleniową i zabieg, w odstępie zalecanym przez producenta kleju. Praktyczną część przy leżance, od oczyszczania rzęs po zakładanie płatków, opisuje artykuł [jak przygotować rzęsy do przedłużania](lesson:mi-chuan-bi)." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy przed przedłużaniem rzęs trzeba zrobić próbę uczuleniową?",
      a: "Wielu producentów kleju i salonów zaleca próbę uczuleniową przed pierwszym zabiegiem, zwykle 24 do 48 godzin przed wizytą, wykonaną dokładnie według opisu producenta kleju. Klientka obserwuje, czy nie pojawi się zaczerwienienie, swędzenie lub obrzęk, i informuje salon.",
    },
    {
      q: "Czy mogę mieć alergię na klej do rzęs, jeśli próba wyszła dobrze?",
      a: "Tak. Próba niczego nie gwarantuje, bo alergia na klej może narastać po wielokrotnym kontakcie. Test pomaga tylko wyłapać osoby, które są już wrażliwe, dlatego stylistka przy każdej wizycie pyta, czy po ostatniej oczy były w porządku.",
    },
    {
      q: "Kiedy nie robić przedłużania rzęs?",
      a: "Nie w dniu, gdy oczy są czerwone lub łzawią, jest jęczmień, brzegi powiek są obrzęknięte lub zaskorupiałe, ani po niedawnej operacji oczu. Zabiegu nie powinna mieć też klientka, która zareagowała na próbę uczuleniową, i powinna zapytać lekarza.",
    },
    {
      q: "Czy w ciąży można zrobić przedłużanie rzęs?",
      a: "Stylistka rzęs nie udziela w tej sprawie porad medycznych. U klientki w ciąży pyta dokładniej i stosuje się do instrukcji producenta kleju oraz zaleceń obowiązujących tam, gdzie pracuje. Klientka, która ma wątpliwości zdrowotne, powinna najpierw zapytać lekarza.",
    },
    {
      q: "Dlaczego podczas przedłużania rzęs trzeba mieć zamknięte oczy?",
      a: "Klej do rzęs jest cyjanoakrylowy, wiąże się dzięki wilgoci i podczas wiązania wydziela opary. Opary szczypią i podrażniają oczy, więc przez całą wizytę oczy pozostają zamknięte. Otwarte oko od razu wdychałoby opary.",
    },
    {
      q: "Czy po reakcji na próbę uczuleniową stylistka może użyć innego kleju?",
      a: "Nie. Stylistka nie wie, który składnik wywołał reakcję, a następna może być silniejsza. Tego dnia nie przedłuża się rzęs, klientce radzi się wizytę u lekarza, a wynik zapisuje się, żeby cały salon o nim wiedział.",
    },
  ],
  related: ["mi-chuan-bi", "mi-classic-hieu-dung", "di-ung-hoa-chat", "khi-nao-khong-lam"],
};

export default article;
