import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dich-vu/${name}.webp`;
const shot = (name: string) => `/wiki/dich-vu/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "lista-uslug-w-salonie-kosmetycznym",
  lesson: "dich-vu",
  category: "salon",
  title: "Lista usług w salonie kosmetycznym: jak dodać usługi, czas trwania i ceny na stronie rezerwacji online",
  metaTitle: "Lista usług w salonie: czas, cena, zadatek i personel",
  metaDescription:
    "Jak ułożyć listę usług salonu w VaraaAi: nazwa, czas trwania, czas sprzątania, cena, zadatek i osoby, które usługę wykonują. Dla paznokci, włosów, rzęs i spa.",
  keyword: "lista usług w salonie kosmetycznym",
  keywords: [
    "cennik usług kosmetycznych",
    "jak dodać usługi i ceny w salonie",
    "jak nazwać usługi w salonie paznokci",
    "czas trwania usługi w salonie",
    "zadatek za rezerwację w salonie",
    "kolejność usług na stronie rezerwacji",
    "zduplikować usługę w VaraaAi",
  ],
  excerpt: "Każda usługa potrzebuje czytelnej nazwy, realnego czasu trwania, ceny i osób, które ją wykonują. Klienci widzą dokładnie to, co wpiszesz, więc ustaw to starannie raz.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-lam-mong-cho-khach-tai-ban"),
    alt: "Blond stylistka paznokci maluje paznokcie klientce o kasztanowych włosach przy drewnianym stole obok dużego okna salonu",
  },
  takeaways: [
    "Usługi i ceny to pierwsze, na co klienci patrzą przy rezerwacji, i widzą **dokładnie to, co wpiszesz**.",
    "**Czas trwania** powinien być realnym czasem pracy. **Czas sprzątania po** to przerwa, którą kalendarz zostawia wolną między dwoma klientami.",
    "Złota linia **„Customers see: …”** pokazuje podgląd czasu trwania i ceny, zanim zapiszesz.",
    "Klienci mogą rezerwować tylko te osoby, które zaznaczysz przy danej usłudze w „Who performs it”.",
    "Użyj „Duplicate”, żeby szybko stworzyć podobną usługę, i przeciągnij uchwyt ⋮⋮, żeby ustawić kolejność widoczną dla klientów.",
  ],
  intro: [
    "Lista usług w salonie kosmetycznym na stronie rezerwacji różni się od cennika wiszącego na ścianie jednym: każda jej linijka steruje też twoim kalendarzem. Nazwa usługi mówi klientowi, co rezerwuje, czas trwania mówi kalendarzowi, ile minut zablokować, a sekcja z personelem decyduje, kogo klient może wybrać.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Add services and prices”. Samodzielnie dodasz kompletną usługę, zrozumiesz każde pole w części „Time & price” i ułożysz całą ofertę tak, żeby klienci szybko znajdowali to, czego szukają.",
  ],
  sections: [
    {
      id: "dlaczego-czytelna-lista-uslug-przynosi-salonowi-wiecej-rezer",
      title: "Dlaczego czytelna lista usług przynosi salonowi więcej rezerwacji",
      blocks: [
        { p: "Kiedy klienci otwierają stronę salonu, przed wszystkim innym patrzą na listę usług. Chcą trzech odpowiedzi: czy salon robi to, czego potrzebuję, ile to trwa i ile kosztuje. Linijka usługi z nazwą, czasem trwania i ceną odpowiada na wszystkie trzy, bez pisania do kogokolwiek." },
        { p: "W VaraaAi „Usługi” w panelu to cała oferta salonu z cenami i czasami trwania. Karta u góry mówi to wprost: klienci widzą dokładnie to, gdy rezerwują online. Jak to wygląda od strony klienta, zobaczysz w poradniku o [rezerwacji wizyty w salonie online](lesson:dat-lich-online)." },
        { p: "Błędny czas trwania sprawia więcej kłopotów niż błędna cena. Wpisz mniej, niż zajmuje praca, a następny klient przyjdzie punktualnie, gdy stylistka jeszcze pracuje. Wpisz więcej, a dzień zapełni się lukami, których nikt nie może zarezerwować." },
      ],
    },
    {
      id: "co-przygotowac-przed-dodaniem-uslug-i-cen",
      title: "Co przygotować przed dodaniem usług i cen",
      blocks: [
        { p: "Zanim otworzysz panel, spisz usługi na kartce. Dla każdej usługi musisz znać pięć rzeczy:" },
        {
          ul: [
            "**Nazwę**, której używają klienci, a nie wewnętrzny skrót salonu.",
            "**Realny czas pracy**, od chwili, gdy klient siada, do końca pracy.",
            "**Czas na uprzątnięcie stanowiska i zmianę narzędzi** przed następnym klientem.",
            "**Cenę** i walutę, w której salon rozlicza.",
            "**Kto w salonie może wykonać** usługę.",
          ],
        },
        { note: "„Who performs it” pozwala wybrać spośród osób już wpisanych w personelu. Możesz też połączyć je w drugą stronę: gdy [dodajesz pracownika](lesson:nhan-vien), wybierasz usługi, które ta osoba wykonuje. Działa każdy kierunek.", kind: "info", title: "Najpierw usługi czy najpierw personel" },
      ],
    },
    {
      id: "jak-nazywac-uslugi-i-pisac-opisy-zrozumiale-dla-klientow",
      title: "Jak nazywać usługi i pisać opisy zrozumiałe dla klientów",
      blocks: [
        { p: "Nazwa usługi powinna być frazą, którą klient powiedziałby przez telefon: manicure hybrydowy, strzyżenie męskie, klasyczne przedłużanie rzęs. Unikaj kodów i nazw pakietów, które rozumie tylko twój zespół, i pisz nazwy w języku, w którym czytają klienci." },
        { p: "„Opis” to tekst „wyświetlany pod nazwą usługi, gdy klient ją wybierze”. Wystarczy jedna linijka, byle mówiła, co usługa obejmuje. W filmie lekcji przykładowa usługa „French manicure” ma opis „Classic French tips with a glossy gel finish.”" },
        { p: "„Grupa usług” jest opcjonalna i służy do porządkowania oferty w grupy. Salon, który robi dłonie, stopy i rzęsy, powinien używać grup, żeby klienci nie musieli czytać jednej długiej, pomieszanej listy." },
        { note: "Gdy usługa występuje w dwóch wersjach, na przykład dłonie i stopy, zrób dwie osobne usługi z własnym czasem trwania i ceną. Naciśnij „Duplicate” przy pierwszej i zmień tylko nazwę i cenę.", kind: "tip", title: "Mała podpowiedź" },
      ],
    },
    {
      id: "czas-trwania-uslugi-czas-sprzatania-i-zadatek",
      title: "Czas trwania usługi, czas sprzątania i zadatek",
      blocks: [
        { p: "Część „Time & price” ma pięć pól. Każde po swojemu wpływa na kalendarz albo na to, co widzą klienci:" },
        {
          table: {
            head: ["Pole", "Do czego służy", "Co wpisać"],
            rows: [
              ["„Czas trwania (minuty)”", "Ile trwa usługa. Stuknij gotową wartość albo wpisz dowolną liczbę minut", "Czas zwykłej wizyty, a nie twojej najszybszej"],
              ["„Czas sprzątania po (minuty)”", "Przerwa między dwoma klientami. Kalendarz zostawia ją wolną po każdej wizycie", "Tyle, żeby przetrzeć stanowisko, rozłożyć czyste narzędzia i umyć ręce"],
              ["„Waluta”", "Waluta pokazywana przy cenie", "Waluta, w której salon rozlicza"],
              ["Cena", "Kwota, którą klienci widzą przy rezerwacji", "Cena, którą naprawdę pobierasz"],
              ["Zadatek", "Wpłata z góry, oznaczona jako opcjonalna", "Wypełnij tylko wtedy, gdy chcesz, żeby klienci wpłacali zadatek"],
            ],
          },
        },
        { img: { src: shot("cleanup-time-after-each-client"), alt: "Część Time & price z polem Cleanup time after (minutes) obwiedzionym złotą ramką, pod gotowymi wartościami czasu trwania (widok angielski)", caption: "„Czas sprzątania po (minuty)” jest tuż pod czasem trwania. Zostaw 0, a dwie wizyty mogą następować jedna po drugiej bez przerwy." } },
        { p: "Czas sprzątania to pole, które wielu właścicieli pomija, a potem cały dzień biega z zegarkiem. Między dwoma klientami trzeba przetrzeć stanowisko i wymienić narzędzia, jak opisuje poradnik o [czyszczeniu i dezynfekcji narzędzi](lesson:ve-sinh-dung-cu). Gdy wpiszesz tę przerwę, kalendarz zablokuje ten czas za ciebie." },
      ],
    },
    {
      id: "edycja-duplikowanie-ukrywanie-i-zmiana-kolejnosci-uslug",
      title: "Edycja, duplikowanie, ukrywanie i zmiana kolejności usług",
      blocks: [
        { p: "Po zapisaniu nowa usługa od razu pojawia się na liście. Każda usługa ma cztery przyciski i uchwyt:" },
        {
          table: {
            head: ["Przycisk", "Kiedy go użyć"],
            rows: [
              ["„Edytuj”", "Zmień nazwę, czas trwania, cenę lub osoby, które ją wykonują"],
              ["„Duplicate”", "Szybko zrób podobną usługę i zmień tylko nazwę i cenę"],
              ["„Dodatki”", "Dołącz do tej usługi dodatki"],
              ["„Hide”", "Na jakiś czas wstrzymaj usługę"],
              ["Uchwyt ⋮⋮ po lewej", "Przeciągnij w górę lub w dół, żeby zmienić kolejność. Klienci widzą usługi w tej kolejności przy rezerwacji"],
            ],
          },
        },
        { img: { src: shot("edit-duplicate-add-ons-hide-buttons"), alt: "Lista usług salonu z manicure żelowym i pedicure żelowym, każda z czasem trwania, ceną i przyciskami Edit, Duplicate, Add-ons i Hide (widok angielski)", caption: "Przycisk „Duplicate” jest obwiedziony złotą ramką. Linia u góry przypomina, że klienci widzą ustawioną przez ciebie kolejność." } },
        { p: "Kolejność zasługuje na chwilę namysłu. Postaw najczęściej rezerwowane usługi na początku, bo na telefonie klienci widzą tylko kilka pierwszych linijek, zanim zaczną przewijać." },
        { img: { src: shot("drag-handle-reorder-services"), alt: "Sześciopunktowy uchwyt po lewej stronie usługi Gel manicure obwiedziony złotą ramką, służący do przeciągania usług w kolejności (widok angielski)" } },
      ],
    },
    {
      id: "gdy-lista-uslug-jest-gotowa",
      title: "Gdy lista usług jest gotowa",
      blocks: [
        { p: "Gdy oferta jest gotowa, strona rezerwacji ma już co zaproponować klientom. Zanim będą mogli wybrać termin, zostają dwie rzeczy: [dodać personel i ustawić jego dostęp](lesson:nhan-vien) oraz [ustawić godziny otwarcia](lesson:gio-mo-cua), bo klienci mogą rezerwować tylko wtedy, gdy salon jest otwarty." },
        { p: "Jeśli przy którejś usłudze ustawisz zadatek, napisz czytelną politykę anulowania, żeby klienci znali zasady z góry. Opisuje to poradnik o [polityce anulowania i płatnościach](lesson:thanh-toan-chinh-sach). Jeśli potrzebujesz cennika do wydruku lub na media społecznościowe, zajrzyj do lekcji o [cenniku](lesson:bang-gia)." },
      ],
    },
  ],
  howTo: {
    title: "Jak dodać usługę do listy usług salonu w VaraaAi krok po kroku",
    id: "jak-dodac-usluge-do-listy-uslug-salonu-w-varaaai-krok-po-kro",
    after: "co-przygotowac-przed-dodaniem-uslug-i-cen",
    lead: "Osiem kroków prowadzi od góry do dołu formularza „Nowa usługa”, w tej samej kolejności co w filmie lekcji.",
    steps: [
      {
        name: "Otwórz „Usługi” i naciśnij „Dodaj usługę”",
        text: "W panelu stuknij „Usługi” w menu. Ta strona zawiera całą ofertę salonu. Naciśnij złoty przycisk „Dodaj usługę”, żeby otworzyć formularz nowej usługi.",
        image: { src: shot("services-menu-add-service-button"), alt: "Panel firmy z zakładką Services obwiedzioną złotą ramką i kartą Your salon's service menu z przyciskiem Add service (widok angielski)" },
      },
      {
        name: "Wpisz „Nazwa usługi” i wybierz „Grupa usług”",
        text: "W części „Basics” wpisz „Nazwa usługi”, na przykład French manicure. Wybierz „Grupa usług”, jeśli porządkujesz ofertę w grupy, albo zostaw „Bez grupy”. Nazwij usługę tak, jak mówią klienci, żeby od razu ją rozpoznali.",
        image: { src: shot("service-name-under-basics"), alt: "Formularz New service z częścią Basics i polem Service name z wpisem French manicure obwiedzonym złotą ramką (widok angielski)" },
      },
      {
        name: "Napisz jednolinijkowy „Opis”",
        text: "Powiedz krótko, co obejmuje usługa. Ta linijka pojawia się tuż pod nazwą usługi, gdy klient ją wybiera, więc pisz ją dla kogoś, kto nigdy nie był w twoim salonie.",
        image: { src: shot("short-service-description"), alt: "Pole Description z tekstem Classic French tips with a glossy gel finish obwiedzione złotą ramką, a poniżej część Time & price (widok angielski)" },
      },
      {
        name: "Wybierz czas trwania",
        text: "Przejdź do „Time & price”. Stuknij jedną z gotowych wartości, na przykład 45 minut, albo wpisz dowolną liczbę minut w polu poniżej. Wpisz czas, który praca naprawdę zajmuje w twoim salonie.",
        image: { src: shot("choose-service-duration-minutes"), alt: "Gotowe wartości Duration (minutes): 15, 30, 45, 60, 90 i 120 obwiedzione złotą ramką, z zaznaczoną wartością 45 (widok angielski)" },
      },
      {
        name: "Wypełnij „Czas sprzątania po”",
        text: "Wpisz minuty potrzebne między dwoma klientami. Kalendarz zostawi tę przerwę wolną po każdej wizycie, więc następny klient nie zostanie zarezerwowany wprost na końcówkę poprzedniego.",
      },
      {
        name: "Wybierz walutę, a potem wpisz cenę i zadatek",
        text: "Wybierz „Waluta” i wpisz cenę. Jeśli chcesz, żeby klienci płacili z góry, uzupełnij też zadatek; jest oznaczony jako opcjonalny. Sprawdź złotą linię „Customers see: …” poniżej, żeby potwierdzić czas trwania i cenę dokładnie tak, jak zobaczą je klienci.",
        image: { src: shot("customers-see-duration-and-price"), alt: "Pola Price i opcjonalne Deposit ze złotą linią Customers see: 45 min · 50,00 € obwiedzioną poniżej (widok angielski)" },
      },
      {
        name: "Wybierz, kto ją wykonuje",
        text: "W części „Who performs it” stuknij osoby, które mogą wykonać tę usługę, albo naciśnij „Select all”. Klienci mogą rezerwować tylko osoby wybrane do usługi, więc nie zaznaczaj nikogo, kto jej jeszcze nie potrafi.",
        image: { src: shot("who-performs-it-staff"), alt: "Część Who performs it z trzema osobami z personelu, Emmą, Sofią i Léą, obwiedzionymi złotą ramką oraz przyciskiem Select all po prawej (widok angielski)" },
      },
      {
        name: "Naciśnij „Zapisz”",
        text: "Przewiń na dół i naciśnij „Zapisz”. Nowa usługa od razu pojawia się na liście z czasem trwania i ceną. Powtórz dla pozostałych usług albo użyj „Duplicate” przy tych, które są prawie takie same.",
      },
    ],
  },
  faq: [
    {
      q: "Czym jest „Czas sprzątania po” przy usłudze?",
      a: "To przerwa między dwoma klientami. Po każdej wizycie na tę usługę kalendarz zostawia wolną liczbę minut, którą wpiszesz, żeby był czas uprzątnąć stanowisko i przygotować się na następnego klienta.",
    },
    {
      q: "Ile minut powinna trwać usługa w systemie rezerwacji?",
      a: "Wpisz czas, który praca naprawdę zajmuje w twoim salonie. Możesz stuknąć gotową wartość, na przykład 45 minut, albo wpisać dowolną liczbę minut. Użyj czasu zwykłej wizyty, żeby dzień nie wydłużał się ponad plan.",
    },
    {
      q: "Czy muszę pobierać zadatek przy rezerwacji?",
      a: "Nie. Pole zadatku jest opcjonalne. Wypełnij je tylko wtedy, gdy chcesz, żeby klienci wpłacali coś z góry za tę usługę, a w przeciwnym razie zostaw puste.",
    },
    {
      q: "Jak szybko utworzyć kilka podobnych usług?",
      a: "Naciśnij „Duplicate” przy usłudze, którą już masz. Usługa zostanie skopiowana, a ty zmienisz tylko nazwę i cenę, zamiast wpisywać wszystko od nowa.",
    },
    {
      q: "Dlaczego klienci nie mogą wybrać konkretnej osoby do usługi?",
      a: "Bo ta osoba nie jest zaznaczona przy usłudze w „Who performs it”. Klienci mogą rezerwować tylko osoby przypisane do usługi. Naciśnij „Edytuj” przy usłudze i zaznacz tę osobę.",
    },
    {
      q: "Jak zmienić kolejność usług na stronie rezerwacji?",
      a: "W „Usługi” przeciągnij uchwyt ⋮⋮ po lewej stronie każdej usługi w górę lub w dół. Klienci widzą usługi dokładnie w tej kolejności, gdy rezerwują.",
    },
  ],
  related: ["nhan-vien", "gio-mo-cua", "thanh-toan-chinh-sach", "bang-gia"],
};

export default article;
