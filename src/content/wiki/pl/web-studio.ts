import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-studio/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-studia-fotograficznego-i-warsztatow",
  lesson: "web-studio",
  category: "website",
  title: "Strona internetowa studia fotograficznego, warsztatów ceramiki lub świec albo doradztwa edukacyjnego: pakiety sesji z zadatkiem, zajęcia z ograniczoną liczbą miejsc, pierwsza konsultacja",
  metaTitle: "Strona internetowa studia fotograficznego i warsztatów",
  metaDescription:
    "Zbuduj z szablonu stronę studia fotograficznego, warsztatów lub doradztwa: pakiety sesji z zadatkiem, zajęcia z limitem miejsc i pierwsza konsultacja.",
  keyword: "strona internetowa studia fotograficznego",
  keywords: [
    "strona internetowa warsztatów ceramicznych",
    "rezerwacja sesji zdjęciowej online",
    "strona internetowa doradcy edukacyjnego",
    "rezerwacja warsztatów robienia świec",
    "wynajem studia fotograficznego rezerwacja",
    "rezerwacja konsultacji online",
  ],
  excerpt: "Trzy szablony dla studiów, warsztatów rękodzielniczych i doradców: Lumen Photo Studio, Clay & Wick Workshop i Nordic Pathway Study & Visa. Jak ustawić pakiety sesji, pobierać zadatki, prowadzić warsztaty z ograniczoną liczbą miejsc i rezerwować pierwsze konsultacje.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-studio-anh-lumen", 1200, 675),
    alt: "Strona główna Lumen Photo Studio na komputerze, na ciemnym tle, z dużym nagłówkiem, fotografem przy pracy i przyciskiem rezerwacji sesji",
  },
  takeaways: [
    "Są szablony dla **studiów fotograficznych**, **warsztatów rękodzielniczych** (ceramika, świece, kwiaty, malarstwo, pieczenie) i **doradców** (nauka za granicą, wizy, pozwolenia na pobyt).",
    "Studio fotograficzne sprzedaje **pakiety sesji** z jasną ceną, czasem trwania i liczbą obrobionych zdjęć. Większe pakiety powinny mieć **„Zadatek”**.",
    "Warsztaty według stałego grafiku najlepiej działają z **„Group classes”**: każde spotkanie ma określoną liczbę miejsc i **listę oczekujących**, gdy jest komplet.",
    "Firma doradcza powinna oferować tanią lub bezpłatną **pierwszą konsultację**. To drzwi do drogich pakietów.",
    "Odbitki, albumy, świece, kubki i przewodniki trafiają do strony **Sklep**, która pojawia się dopiero po dodaniu produktów.",
  ],
  intro: [
    "Osoby, które oglądają stronę internetową studia fotograficznego, zajęć z ceramiki albo doradcy edukacyjnego, zwykle porównują kilka miejsc naraz. Szybko chcą poznać trzy odpowiedzi: ile to kosztuje, co jest w cenie i które dni są wolne. Klienta zdobywa strona, która odpowiada na wszystkie trzy i ma przycisk rezerwacji. Stronę z napisem „napisz do nas po ceny” zwykle się pomija.",
    "W tym poradniku korzystamy z trzech szablonów z [biblioteki szablonów](/website) VaraaAi: Lumen Photo Studio i Nordic Pathway Study & Visa w Hanoi oraz Clay & Wick Workshop w Hoi An. Ceny demonstracyjne są w wietnamskich dongach (VND), więc wpisz własne. Jeśli nie masz jeszcze strony, przeczytaj najpierw o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-ktory-pasuje-do-twojej-firmy",
      title: "Wybierz szablon, który pasuje do twojej firmy",
      blocks: [
        {
          table: {
            head: ["Szablon", "Dobry dla", "Wygląd"],
            rows: [
              ["Lumen Photo Studio", "Portretów, zdjęć rodzinnych, zdjęć do dokumentów, sesji produktowych", "Czarne tło, duża czcionka, złoto"],
              ["Clay & Wick Workshop", "Ceramiki, świec, kwiatów, malarstwa, pieczenia", "Kolory terakoty, dłonie przy kole garncarskim"],
              ["Nordic Pathway Study & Visa", "Nauki za granicą, wiz, pozwoleń, doradztwa biznesowego", "Granat, czysty i poważny styl"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-studio-anh"), alt: "Strona główna Lumen Photo Studio na telefonie z dużym nagłówkiem o zdjęciach, które warto oprawić, i przyciskiem rezerwacji sesji", caption: "Szablon Lumen Photo Studio." } },
        { img: { ...img("trang-chu-website-workshop-gom-nen"), alt: "Strona główna Clay & Wick Workshop na telefonie z dużym zdjęciem dwóch dłoni formujących glinę na kole garncarskim", caption: "Szablon Clay & Wick Workshop." } },
        { img: { ...img("trang-chu-website-tu-van-du-hoc"), alt: "Strona główna Nordic Pathway na telefonie z granatowym tłem, nagłówkiem o drodze na studia w Europie i przyciskiem konsultacji", caption: "Szablon Nordic Pathway Study & Visa." } },
        { p: "Przepisz nagłówek jako obietnicę dla swoich klientów, na przykład „Swobodne zdjęcia rodzinne, pliki w pięć dni” albo „Dwie godziny przy kole, dwa kubki do zabrania do domu”. Główny przycisk powinien mówić dokładnie, co będzie dalej, na przykład zarezerwuj sesję lub zarezerwuj konsultację." },
      ],
    },
    {
      id: "studio-fotograficzne-pakiety-zadatki-i-wynajem-sali",
      title: "Studio fotograficzne: pakiety, zadatki i wynajem sali",
      blocks: [
        { p: "Lumen dzieli usługi na Portraits, Business & ID photos i Products & studio rental. Każdy pakiet podaje cenę, czas trwania i to, co dostaje klient: godzinna sesja portretowa kosztuje 1 500 000 VND i obejmuje dwie stylizacje oraz 10 obrobionych zdjęć, sesja rodzinna kosztuje 2 500 000 VND dla maksymalnie sześciu osób, zdjęcia do dokumentów kosztują 100 000 VND, a półdniowa sesja firmowa 8 000 000 VND." },
        { img: { ...img("bang-gia-goi-chup-anh"), alt: "Cennik Lumen Photo Studio na telefonie z sesją portretową, sesją rodzinną i sesją dla par, każda z ceną i czasem trwania", caption: "Każdy pakiet podaje, ile obrobionych zdjęć jest w cenie." } },
        { p: "Klient wybiera pakiet, dotyka **„Dalej”**, wskazuje fotografa albo **„Dowolny dostępny pracownik”**, a potem dzień i godzinę. Ustaw czas pakietu tak, żeby obejmował przebieranie się i makijaż, wtedy rezerwacje nie będą na siebie nachodzić." },
        { h3: "Pobieraj zadatek przy większych sesjach" },
        { p: "Sesja rodzinna lub firmowa blokuje dużą część twojego dnia, a odwołanie w ostatniej chwili kosztuje cię cały termin. Gdy dodajesz lub edytujesz usługę, wpisz kwotę w polu **„Zadatek”**. Klienci, którzy płacą online, płacą najpierw zadatek, a resztę w studiu. Dane twojego konta bankowego są w zakładce **Ustawienia**, **„Payments & invoices”**. Przy tanich usługach, jak zdjęcia do dokumentów, zadatek pomiń." },
        { h3: "Wynajmuj sale studia na godziny" },
        { p: "Szablon rezerwuje „Studio rental, 1 hour” jak każdą inną usługę. Jeśli masz kilka sal i chcesz, żeby klienci wybierali wolną, przejdź do **Ustawień**, **„Booking & policies”**, **„Extra features”** i włącz **„Courts & rooms”**, a potem dodaj każdą salę. Każda sala przyjmuje jedną rezerwację naraz. Ustawienia są takie same jak przy kortach sportowych, zobacz [stronę z rezerwacją kortów](lesson:web-san-the-thao)." },
        { h3: "Sprzedawaj odbitki i albumy" },
        { p: "Gdy dodasz produkty, w menu pojawi się strona **Sklep**. Lumen sprzedaje oprawione odbitki, albumy w lnianej okładce, obrazy na płótnie, małe zestawy odbitek i drewnianą szkatułkę na pamiątki. Wyślij link do sklepu razem z gotowymi zdjęciami, bo wtedy klienci najchętniej zamawiają odbitki." },
        { img: { ...img("cua-hang-anh-in-album-studio"), alt: "Strona sklepu Lumen Photo Studio z wyszukiwarką, filtrem odbitek i albumów, oprawioną odbitką portretu i albumem w lnianej okładce", caption: "Odbitki i albumy w sklepie." } },
      ],
    },
    {
      id: "warsztaty-ceramiki-swiec-i-kwiatow-z-ograniczona-liczba-miej",
      title: "Warsztaty ceramiki, świec i kwiatów z ograniczoną liczbą miejsc",
      blocks: [
        { p: "Clay & Wick łączy na jednej stronie dwa sposoby rezerwacji. Zajęcia przy kole garncarskim (450 000 VND), randka w pracowni ceramiki dla par (800 000 VND) i dekorowanie tortów są rezerwowane według godziny z nauczycielem, bo przy jednym kole mieści się jedna osoba lub jedna para. Warsztaty robienia świec (400 000 VND) i akwarela dla początkujących (350 000 VND) to zajęcia grupowe z 8 miejscami na każde spotkanie." },
        { img: { ...img("bang-gia-workshop-lam-gom-nen"), alt: "Cennik Clay & Wick Workshop na telefonie z zajęciami przy kole garncarskim, randką w pracowni ceramiki dla par i malowaniem ceramiki, każde z ceną", caption: "Grupa ceramiki w szablonie Clay & Wick." } },
        {
          ol: [
            "Przejdź do **Ustawień**, otwórz **„Booking & policies”**, znajdź **„Extra features”** i włącz **„Group classes”**.",
            "Otwórz **„Group classes”** w menu panelu i zaznacz **„Group class”** przy warsztacie, na przykład robieniu świec.",
            "Wpisz **„Places per session”**. Policz stoły lub zestawy narzędzi, a nie wielkość sali.",
            "W polu **„Weekly schedule”** dotknij **„Add a class time”** dla każdego spotkania z dniem, godziną i nauczycielem, a potem dotknij **„Zapisz”**.",
          ],
        },
        { p: "Klienci widzą wtedy **„Choose a session”** z każdym najbliższym spotkaniem, jego nauczycielem i liczbą wolnych miejsc. Wybierają liczbę miejsc w polu **„Places”**, wpisują swoje dane i dotykają **„Book my place”**. Spotkanie, na którym jest komplet, ma napis **„Full · Waitlist”**, a **„Join the waitlist”** oznacza, że klient dostanie e-mail, gdy tylko ktoś zrezygnuje." },
        { img: { ...img("chon-buoi-workshop-lam-nen-con-cho"), alt: "Wybór spotkania na warsztatach robienia świec za 400 000 dongów, z sobotą o 14:00 i środą o 18:00, każde z 8 wolnymi miejscami", caption: "Klienci od razu widzą, na których spotkaniach są jeszcze miejsca." } },
        { note: "Prywatna impreza urodzinowa lub firmowa, na przykład przyjęcie grupowe za 3 500 000 VND dla maksymalnie 12 osób, powinna pozostać zwykłą rezerwacją według godziny. Grupa zajmuje całe spotkanie i nie dzieli go z obcymi osobami.", kind: "tip", title: "Prywatne imprezy grupowe" },
        { p: "W każdym opisie napisz, co uczestnicy zabierają do domu, kiedy mogą to odebrać (szkliwiona i wypalona ceramika zwykle zajmuje około tygodnia), czy potrzebne jest doświadczenie i czy wysyłasz zamówienia podróżnym." },
      ],
    },
    {
      id: "doradcy-ds-nauki-za-granica-wiz-i-biznesu",
      title: "Doradcy ds. nauki za granicą, wiz i biznesu",
      blocks: [
        { p: "Oferta Nordic Pathway sięga od pierwszej konsultacji za 300 000 VND do pakietu aplikacji na uniwersytet za 25 000 000 VND, a pomiędzy są dokumenty pozwolenia na pobyt, ćwiczenie rozmowy wizowej i pomoc po przyjeździe. Przy takim rozstępie cen kolejność listy ma znaczenie." },
        { img: { ...img("bang-gia-tu-van-du-hoc-visa"), alt: "Cennik Nordic Pathway na telefonie z pierwszą konsultacją, pakietem aplikacji na uniwersytet i coachingiem stypendialnym, każdy z ceną", caption: "Pierwsza konsultacja jest na samej górze." } },
        {
          ul: [
            "Umieść **pierwszą konsultację** na górze i zostaw ją tanią lub bezpłatną. Nikt nie rezerwuje dużego pakietu u nieznajomego.",
            "Przy dużych pakietach zarezerwowany czas to pierwsze spotkanie, a nie cała praca. Wypisz kroki w opisie.",
            "Dodaj każdego doradcę w zakładce **Personel** z jego specjalizacją, na przykład wizy studenckie lub wizyty rodzinne.",
            "Księgowi, prawnicy i doradcy biznesowi mogą użyć tego samego szablonu z grupami, takimi jak zakładanie firmy lub podatki.",
          ],
        },
        { note: "Strona nie tworzy linków do spotkań wideo. Jeśli spotykacie się przez Zoom lub Google Meet, napisz w opisie usługi „osobiście lub online” i wyślij link po rezerwacji klienta.", kind: "info", title: "Konsultacje online" },
      ],
    },
    {
      id: "karty-podarunkowe-oferty-i-przypomnienia",
      title: "Karty podarunkowe, oferty i przypomnienia",
      blocks: [
        {
          ul: [
            "**Karty podarunkowe** na sesję lub warsztat to popularne prezenty na urodziny i rocznice. Każda jest powiązana z usługą, ma datę ważności i kod QR, który skanujesz w dniu wizyty.",
            "**Oferty** z licznikiem czasu, na przykład zdjęcia rodzinne przed świętami albo sezonowe zajęcia robienia świec.",
            "**Kody rabatowe** dla szkół partnerskich, firm lub grup turystycznych.",
            "**E-maile z przypomnieniem** 24 godziny i 2 godziny przed rezerwacją zmniejszają liczbę nieobecności na długich sesjach.",
          ],
        },
        { p: "Jak włączyć każdą z tych funkcji, opisują [funkcje szablonu strony](lesson:web-tinh-nang). Jeśli prowadzisz kursy trwające kilka tygodni, zobacz [stronę akademii szkoleniowej](lesson:web-dao-tao)." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom rezerwację online dla studia, warsztatów lub firmy doradczej",
    lead: "Zajmie to około 30–45 minut.",
    supplies: ["Twoje pakiety, ceny i czas trwania", "Tygodniowy grafik warsztatów i liczba miejsc", "Imiona i nazwiska oraz zdjęcia personelu", "Twoje najlepsze zdjęcia"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz Lumen dla studia fotograficznego, Clay & Wick dla warsztatów albo Nordic Pathway dla doradztwa, a potem dotknij „Use this template”." },
      { name: "Zmień cennik", text: "Zmień nazwy pakietów, ceny i czas trwania oraz napisz, co dostaje klient." },
      { name: "Dodaj zadatki", text: "Wpisz „Zadatek” przy większych pakietach i sprawdź dane konta bankowego w „Payments & invoices”." },
      { name: "Włącz „Group classes”", text: "Przejdź do Ustawień, „Booking & policies”, „Extra features” i włącz „Group classes”. Wpisz liczbę miejsc i tygodniowy grafik." },
      { name: "Dodaj produkty", text: "Dodaj odbitki, świece, kubki lub książki, żeby pojawił się Sklep. Ukryj produkty z szablonu, których nie sprzedajesz." },
      { name: "Przetestuj rezerwację", text: "Zarezerwuj z innego telefonu i sprawdź e-mail z potwierdzeniem." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa studia fotograficznego jest darmowa?", a: "Tak. Strona, rezerwacja, zajęcia grupowe i sklep są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Jak działają zadatki?", a: "Wpisz kwotę w polu „Zadatek”, gdy dodajesz lub edytujesz usługę. Klienci, którzy płacą online, płacą najpierw zadatek, a resztę w dniu wizyty." },
    { q: "Co się dzieje, gdy na warsztatach jest komplet?", a: "Spotkanie jest oznaczone jako pełne, a klienci mogą zapisać się na listę oczekujących. Gdy ktoś zrezygnuje, wszyscy oczekujący dostają e-mail." },
    { q: "Czy pierwsza konsultacja może być bezpłatna?", a: "Tak. Ustaw cenę na 0 lub zostaw niską. Klienci nadal wybierają doradcę, dzień i godzinę." },
    { q: "Czy strona tworzy linki do Zooma lub Google Meet?", a: "Nie. Napisz o spotkaniach online w opisie i wyślij link po rezerwacji klienta." },
    { q: "Nie sprzedaję produktów. Czy Sklep nadal się pokaże?", a: "Nie. Strona Sklep pojawia się tylko wtedy, gdy masz produkty. Ukryj produkty z szablonu, a zniknie z menu." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-dao-tao", "web-thoi-trang"],
};

export default article;
