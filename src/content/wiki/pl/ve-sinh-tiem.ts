import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ve-sinh-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "sprzatanie-salonu-kosmetycznego-harmonogram",
  lesson: "ve-sinh-tiem",
  category: "safety",
  title: "Sprzątanie salonu kosmetycznego: codzienny harmonogram, listy otwarcia i zamknięcia oraz plan samokontroli",
  metaTitle: "Sprzątanie salonu kosmetycznego: harmonogram i plan",
  metaDescription:
    "Sprzątanie salonu kosmetycznego według wytycznych z Helsinek: plan samokontroli, najpierw czyszczenie, potem dezynfekcja, ręczniki, wentylacja, odpady, listy.",
  keyword: "sprzątanie salonu kosmetycznego",
  keywords: [
    "harmonogram sprzątania salonu paznokci",
    "wymagania sanitarne salon kosmetyczny",
    "plan samokontroli salonu",
    "w jakiej temperaturze prać ręczniki w salonie",
    "jaka wentylacja w salonie kosmetycznym",
    "otwarcie salonu kosmetycznego w Finlandii",
    "higiena w salonie kosmetycznym",
  ],
  excerpt: "Czysty salon to efekt drobnych zadań wykonywanych codziennie i spisanych w planie: co się sprząta, kiedy, czym i kto. Przykłady z wytycznych z Helsinek.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-tiem-lam-dep-trong-salon-sach-buoi-sang"),
    alt: "Blond właścicielka salonu w kremowej bluzce trzyma segregator i stoi w jasnym salonie z rzędem białych kamiennych stołów do manicure",
  },
  takeaways: [
    "Spisz **plan sprzątania**: co się sprząta, jak często, jakim sprzętem i środkami oraz kto to robi.",
    "**Najpierw czyść, potem dezynfekuj**, bo brud sprawia, że środek dezynfekujący nie działa. To, na czym jest krew, dezynfekuje się zawsze.",
    "Ściereczki do sprzątania pierze się po każdym użyciu w temperaturze co najmniej 60 °C, najlepiej 90 °C. Czyste i brudne ręczniki przechowuje się osobno.",
    "W Helsinkach większość lokali kosmetycznych musi zgłosić się do miasta co najmniej 30 dni przed otwarciem i mieć plan samokontroli.",
    "Zamień plan na dwie krótkie listy, jedną na otwarcie, drugą na zamknięcie; kto wykonuje pracę, zaznacza i podpisuje, a właściciel co tydzień je przegląda.",
  ],
  intro: [
    "Sprzątanie salonu kosmetycznego to ta część higieny, którą klienci wyczuwają, zanim jeszcze usiądą. Prawdziwa czystość to jednak nie miły zapach ani korzystne oświetlenie. Tkwi w drobnych zadaniach wykonywanych regularnie każdego dnia i spisanych w plan, żeby każda osoba w salonie znała swoją rolę.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Codzienne sprzątanie salonu i plan samokontroli” z kursu „Higiena i bezpieczeństwo”. Jako przykład wykorzystuje wytyczne miasta Helsinki (Finlandia, wersja 5/2025), podane jako źródło na końcu. Inne kraje i miasta mają inne przepisy, ale sposób myślenia jest podobny. Na końcu będziesz umieć przygotować dla własnego salonu harmonogram sprzątania i dwie listy kontrolne.",
  ],
  sections: [
    {
      id: "otwarcie-salonu-w-helsinkach-zgloszenie-30-dni-wczesniej-i-p",
      title: "Otwarcie salonu w Helsinkach: zgłoszenie 30 dni wcześniej i plan samokontroli",
      blocks: [
        { p: "W Helsinkach większość lokali kosmetycznych musi zgłosić się do miasta co najmniej 30 dni przed rozpoczęciem działalności. Zakłady fryzjerskie i barberskie muszą się zgłosić tylko wtedy, gdy oferują też zabiegi na skórze. Zasada dotyczy także pracy w domu i na własny rachunek. Istotne zmiany, zmiana podmiotu prowadzącego lub zakończenie działalności również trzeba zgłosić. Potem miasto regularnie kontroluje lokal i pobiera opłatę." },
        { p: "Ważniejsze od samego zgłoszenia jest **plan samokontroli** (po fińsku omavalvontasuunnitelma). Samokontrola oznacza, że prowadzący salon sam rozpoznaje zagrożenia dla zdrowia w swoim lokalu i potrafi wykazać, co zrobiono, żeby im zapobiec. Lokal musi mieć ten plan i się go trzymać; miasto zaleca jego spisanie. Salony fryzjerskie muszą prowadzić samokontrolę, nawet jeśli nie muszą się zgłaszać." },
        { img: { src: img("viet-ke-hoach-tu-kiem-soat-cua-tiem"), alt: "Właścicielka salonu w kremowym żakiecie siedzi przy biurku i pisze w otwartym segregatorze, obok stoi laptop" } },
        { h3: "Co zawiera plan samokontroli" },
        {
          table: {
            head: ["Część", "Treść"],
            rows: [
              ["Opis lokalu", "Usługi, godziny otwarcia, liczba osób, punkty poboru wody, toalety, wyposażenie"],
              ["Narzędzia", "Jak narzędzia są czyszczone, dezynfekowane i sterylizowane"],
              ["Zagrożenia", "Wrażliwi klienci, owady i gryzonie, potrzebne naprawy, epidemie"],
              ["Zapobieganie", "Wdrożenie pracowników, plan sprzątania, konserwacja wentylacji, wskaźniki sterylizacji"],
            ],
          },
        },
        { p: "Plan aktualizuje się, gdy salon się zmienia. Narzędzi, rąk i incydentów nie trzeba opisywać szczegółowo: wystarczy napisać, jaką procedurę salon stosuje i kto za nią odpowiada. Te trzy procedury mają własne lekcje: [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu), [Higiena rąk, rękawiczki i odzież ochronna](lesson:rua-tay-gang-tay) oraz [Incydenty: krwawienie, reakcje alergiczne, oparzenia](lesson:xu-ly-su-co). Ten artykuł dotyczy samego pomieszczenia: powierzchni, podłóg, ręczników, wody, powietrza i odpadów." },
      ],
    },
    {
      id: "najpierw-czysc-potem-dezynfekuj-harmonogram-sprzatania-salon",
      title: "Najpierw czyść, potem dezynfekuj: harmonogram sprzątania salonu paznokci",
      blocks: [
        { p: "Pierwsza zasada sprzątania to kolejność. Najpierw czyść, potem dezynfekuj, bo brud sprawia, że środek dezynfekujący nie działa. Spryskiwanie środkiem dezynfekującym od razu stołu, na którym wciąż leży pył z paznokci i smugi kremu, tylko marnuje produkt." },
        {
          table: {
            head: ["Powierzchnia", "Czego wymaga"],
            rows: [
              ["Nie dotyka skóry poddawanej zabiegowi", "Wystarczy czyszczenie"],
              ["Dotyka skóry klienta", "Czyszczenie, potem dezynfekcja"],
              ["Jest na niej krew, niezależnie od tego, czy dotykała klienta", "Zawsze dezynfekowana"],
            ],
          },
        },
        { img: { src: img("lau-sach-mat-ban-lam-mong-bang-khan-am"), alt: "Kosmetyczka w kremowej bluzce i czarnych rękawiczkach przeciera biały kamienny stół złożoną wilgotną ściereczką, a drugą dłonią wrzuca ściereczkę do stalowego wiadra", caption: "Krok pierwszy: usuń widoczny brud." } },
        { img: { src: img("khu-khuan-goi-ke-tay-sau-khi-lau-sach"), alt: "Dłoń w rękawiczce spryskuje środkiem dezynfekującym z białego rozpylacza świeżo przetarty kremowy skórzany podłokietnik", caption: "Krok drugi: zdezynfekuj powierzchnie, które dotykają skóry klienta, takie jak podłokietnik." } },
        { h3: "Harmonogram często spotykany w dobrze prowadzonych salonach" },
        {
          table: {
            head: ["Kiedy", "Co się sprząta"],
            rows: [
              ["Po każdym kliencie", "Stół, podłokietnik, fotel, lampa i wszystko, czego dotykały twoje dłonie"],
              ["Na koniec każdego dnia", "Umyć podłogę, opróżnić kosze, przetrzeć klamki, krany i recepcję, umyć zlew na narzędzia"],
              ["Co tydzień", "Szafki, półki, nogi stołów, szuflady, szklane drzwi"],
            ],
          },
        },
        { note: "Ten harmonogram to powszechna dobra praktyka, nie przepis. To, jak często sprzątasz, jest twoją decyzją; zapisz to w planie sprzątania razem ze sprzętem, środkami i nazwiskiem osoby, która to robi. Plan sprzątania wchodzi w skład planu samokontroli.", kind: "info", title: "Częstotliwość ustalasz ty" },
        { h3: "Sprzęt do sprzątania też musi być czysty" },
        {
          ul: [
            "Ściereczki do sprzątania pierze się po każdym użyciu w temperaturze co najmniej 60 °C, najlepiej 90 °C. Albo używa się ściereczek jednorazowych.",
            "Mopów i szczotek nie zostawia się na podłodze ani nie przechowuje w toalecie. Daj im osobną szafkę z drzwiami.",
            "Toaleta ma własny sprzęt do sprzątania, łatwy do odróżnienia, na przykład kolorem.",
          ],
        },
        { img: { src: img("tu-rieng-cat-dung-cu-lau-don-khan-theo-mau"), alt: "Kremowa szafka z otwartymi oboma drzwiami, w środku na hakach wiszą mop i szczotka, a na półce obok sprayów leżą ściereczki w kilku kolorach" } },
      ],
    },
    {
      id: "reczniki-i-tekstylia-czyste-i-brudne-nigdy-obok-siebie",
      title: "Ręczniki i tekstylia: czyste i brudne nigdy obok siebie",
      blocks: [
        { p: "Ręczniki i tekstylia używane w pracy pierze się i suszy w pralce i suszarce. Pralka nie może stać w toalecie. Czyste i brudne rzeczy przechowuje się osobno: czyste ręczniki w zamkniętej szafce, zużyte w pojemniku z pokrywą." },
        { img: { src: img("khan-sach-trong-tu-khan-ban-trong-thung-co-nap"), alt: "Kremowa szafka z jednymi otwartymi drzwiami, w której leżą równe stosy białych ręczników, i pojemnik z pokrywą na zużyte ręczniki stojący w pewnej odległości" } },
        { note: "Stos czystych ręczników na otwartej półce tuż obok kosza z brudnymi. Tak zostawione na wierzchu czyste ręczniki nie mogą już być uznawane za czyste, zanim trafią do klienta.", kind: "warn", title: "Częsty błąd" },
      ],
    },
    {
      id: "punkty-poboru-wody-wentylacja-rosliny-i-odpady",
      title: "Punkty poboru wody, wentylacja, rośliny i odpady",
      blocks: [
        { h3: "Punkt poboru wody przy stanowisku" },
        { p: "Każde stanowisko pracy potrzebuje własnego punktu poboru wody tuż obok lub bardzo blisko, do mycia rąk i narzędzi, łatwo dostępnego bez przechodzenia przez zamknięte drzwi. Jeśli salon ma tylko jeden, powinien mieć dwie umywalki. Po myciu narzędzi umyj i zdezynfekuj umywalkę, zanim znów użyjesz jej dla klientów. Toaleta ma własną umywalkę z mydłem w płynie i ręcznikami papierowymi." },
        { img: { src: img("bon-rua-tay-ngay-canh-ban-lam-mong"), alt: "Biały kamienny stół do manicure z podłokietnikiem, a tuż obok umywalka z mosiężnym kranem, mydłem i ręcznikami papierowymi" } },
        { h3: "Wentylacja w salonie paznokci" },
        { p: "Według wytycznych z Helsinek wentylacja musi zapewniać co najmniej 6 litrów powietrza na sekundę na osobę. Salon, w którym jednocześnie przebywa więcej niż dwóch klientów albo w którym używa się chemikaliów o intensywnym zapachu, powinien mieć mechaniczną wentylację nawiewno-wywiewną. Stanowisko do paznokci akrylowych wymaga odciągu miejscowego. W planie zapisz harmonogram wymiany filtrów, czyszczenia kratek wentylacyjnych i numer telefonu administratora budynku. Dlaczego czyste powietrze jest tak ważne dla osób tam pracujących, wyjaśnia lekcja [Alergie i chemikalia](lesson:di-ung-hoa-chat)." },
        { img: { src: img("mieng-gio-thong-gio-tren-tran-tiem-nail"), alt: "Kremowy sufit salonu z okrągłą białą kratką wentylacyjną, poniżej rząd kamiennych stołów do manicure, a w głębi sali żyrandol" } },
        { h3: "Rośliny doniczkowe" },
        { p: "To zaskakuje wielu właścicieli salonów: wytyczne odradzają trzymanie roślin doniczkowych w salonie. Ziemia zawiera wiele drobnoustrojów, a przepływ powietrza może je roznosić po pomieszczeniu." },
        { img: { src: img("chau-cay-trong-tiem-lam-dep-khong-nen-de"), alt: "Duża roślina w doniczce tuż obok fotela do manicure, suche liście i ziemia rozsypane na kamiennej podłodze, a stylistka pracuje nad paznokciami klientki", caption: "Przykład tego, czego nie robić: roślina w ziemi tuż obok miejsca, w którym obsługuje się klientów." } },
        { h3: "Odpady i ostre przedmioty" },
        {
          ul: [
            "Kosze są nieuszkodzone, mają pokrywy i są opróżniane na tyle często, żeby pokrywa zawsze się zamykała. Dzięki temu nie ma zapachu i nie przyciąga się owadów ani gryzoni.",
            "Igły, ostrza i inne ostre przedmioty trafiają do fabrycznego pojemnika na ostre odpady, a potem do zatwierdzonego punktu odbioru. W Helsinkach są to punkty Sortti.",
            "Jeśli zauważysz ślady owadów lub gryzoni, zajmij się tym od razu; nie czekaj.",
          ],
        },
      ],
    },
    {
      id: "lista-kontrolna-sprzatania-salonu-na-otwarcie-i-zamkniecie",
      title: "Lista kontrolna sprzątania salonu na otwarcie i zamknięcie",
      blocks: [
        { p: "Plan leżący w szufladzie nikomu nie pomaga. Najłatwiej utrzymać go przy życiu, zamieniając go w dwie bardzo krótkie listy. Dwie poniższe to powszechna dobra praktyka; dostosuj je do własnego salonu." },
        {
          table: {
            head: ["Poranne otwarcie", "Wieczorne zamknięcie"],
            rows: [
              ["Włączyć wentylację", "Przetrzeć stoły"],
              ["Sprawdzić gorącą i zimną wodę", "Umyć podłogę"],
              ["Sprawdzić zapas mydła i ręczników papierowych", "Wyprać ręczniki"],
              ["Torebki sterylizacyjne w terminie", "Opróżnić kosze"],
              ["Kosze opróżnione", "Umyć zlew na narzędzia"],
              ["", "Zanotować wszystko, co niezwykłe"],
            ],
          },
        },
        { img: { src: img("danh-sach-kiem-tra-ve-sinh-luc-mo-cua"), alt: "Kosmetyczka w kremowej bluzce stoi przy recepcji z podkładką z klipsem i długopisem odhacza pozycje na liście kontrolnej" } },
        { p: "Kto wykonuje zadanie, zaznacza je i podpisuje. Pod koniec tygodnia właściciel przegląda listy, żeby zobaczyć, które zadania najczęściej się pomija." },
        { note: "W VaraaAi użyj ogłoszeń w [centrum zespołu](lesson:tien-ich-nhom), żeby przypominać całemu zespołowi o listach otwarcia i zamknięcia, a jego sekcji szkoleń, żeby nowi pracownicy przeczytali plan samokontroli już pierwszego dnia.", kind: "tip", title: "Przypominaj zespołowi w VaraaAi" },
      ],
    },
    {
      id: "gdy-przychodzi-inspektor-i-jak-jest-tam-gdzie-pracujesz",
      title: "Gdy przychodzi inspektor i jak jest tam, gdzie pracujesz",
      blocks: [
        { p: "Inspektor patrzy na więcej niż tylko na czysty stół. Może zapytać, jakie zagrożenia salon rozpoznał i co z nimi zrobił. Najlepszą odpowiedzią jest wyraźnie spisany plan i salon, który pracuje dokładnie tak, jak w nim napisano." },
        { p: "Higiena salonu to więc nie jedno wielkie wiosenne sprzątanie. To drobne zadania każdego dnia, przy których każdy zna swoją rolę." },
        { note: "Przepisy różnią się w zależności od kraju i miasta. Wymagania opisane w tym artykule to przykłady z wytycznych miasta Helsinki. Zapytaj organ ochrony zdrowia tam, gdzie pracujesz, o dokładne wymagania dla twojego salonu.", kind: "warn", title: "Zapytaj lokalny organ ochrony zdrowia" },
      ],
    },
  ],
  faq: [
    {
      q: "Czy stół do manicure trzeba zdezynfekować po wyczyszczeniu?",
      a: "To zależy od powierzchni. Powierzchnia, która nie dotyka skóry poddawanej zabiegowi, wymaga tylko czyszczenia. Powierzchnie dotykające skóry klienta, takie jak blat stołu i podłokietnik, czyści się, a potem dezynfekuje. To, na czym jest krew, dezynfekuje się zawsze. Czyszczenie zawsze jest pierwsze, bo brud sprawia, że środek dezynfekujący nie działa.",
    },
    {
      q: "W jakiej temperaturze prać ręczniki i ściereczki w salonie?",
      a: "Według wytycznych miasta Helsinki ściereczki do sprzątania pierze się po każdym użyciu w temperaturze co najmniej 60 °C, najlepiej 90 °C, albo używa się ściereczek jednorazowych. Ręczniki i tekstylia robocze pierze się i suszy w pralce i suszarce, czyste przechowuje się w zamkniętej szafce, a zużyte w pojemniku z pokrywą.",
    },
    {
      q: "Czym jest plan samokontroli salonu?",
      a: "To plan, w którym prowadzący salon spisuje zagrożenia dla zdrowia w swoim lokalu i sposoby zapobiegania im, a potem codziennie się go trzyma. W Helsinkach lokale kosmetyczne muszą go mieć, a miasto zaleca jego spisanie. Obejmuje opis lokalu, sposób przygotowywania narzędzi, zagrożenia i zapobieganie im.",
    },
    {
      q: "Czy trzeba zgłosić się do miasta przed otwarciem salonu paznokci w Finlandii?",
      a: "Według wytycznych z Helsinek większość lokali kosmetycznych musi zgłosić się do miasta co najmniej 30 dni przed rozpoczęciem, także przy pracy w domu i na własny rachunek. Salony fryzjerskie muszą się zgłosić tylko wtedy, gdy oferują zabiegi na skórze. Inne gminy mogą mieć inne wymagania, więc zapytaj organ ochrony zdrowia w miejscu, w którym otwierasz salon.",
    },
    {
      q: "Czy w salonie paznokci lub spa można trzymać rośliny?",
      a: "Wytyczne miasta Helsinki odradzają trzymanie roślin doniczkowych w salonie, ponieważ ziemia zawiera wiele drobnoustrojów, a przepływ powietrza może je roznosić po pomieszczeniu.",
    },
    {
      q: "Co powinno być na codziennej liście kontrolnej sprzątania salonu?",
      a: "Przy otwarciu: włączyć wentylację, sprawdzić gorącą i zimną wodę, mydło i ręczniki papierowe, upewnić się, że torebki sterylizacyjne są w terminie i że kosze zostały opróżnione. Przy zamknięciu: przetrzeć stoły, umyć podłogę, wyprać ręczniki, opróżnić kosze, umyć zlew na narzędzia i zanotować wszystko, co niezwykłe. Kto to wykonuje, zaznacza i podpisuje, a właściciel co tydzień przegląda listę.",
    },
  ],
  related: ["ve-sinh-dung-cu", "rua-tay-gang-tay", "xu-ly-su-co", "di-ung-hoa-chat"],
};

export default article;
