import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/danh-gia-google/${name}.webp`;
const shot = (name: string) => `/wiki/danh-gia-google/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-zdobyc-opinie-google-dla-salonu",
  lesson: "danh-gia-google",
  category: "marketing",
  title: "Jak zdobyć opinie Google dla salonu: zatwierdzaj opinie, odpowiadaj klientom i zapraszaj zadowolonych do Google",
  metaTitle: "Jak zdobyć opinie Google dla salonu, paznokci i spa",
  metaDescription:
    "Jak w VaraaAi zatwierdzać opinie przed publikacją, odpowiadać z gotowych szablonów i dodać link do Map Google, żeby zdobyć więcej opinii o salonie.",
  keyword: "jak zdobyć opinie google",
  keywords: [
    "jak odpowiedzieć na negatywną opinię w google",
    "jak odpowiedzieć na negatywną opinię",
    "opinie google salon fryzjerski",
    "jak odpowiedzieć na opinię klienta z 5 gwiazdkami",
    "więcej opinii w Mapach Google dla salonu spa",
    "automatyczna prośba o opinię po wizycie",
    "zatwierdzanie opinii przed publikacją na stronie salonu",
  ],
  excerpt: "Klienci dostają e-mail z prośbą o opinię po każdej zakończonej wizycie. Ty zatwierdzasz, publikujesz i odpowiadasz z szablonów, a link do Map Google zaprasza zadowolonych klientów także do Google.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-nu-cuoi-nhin-dien-thoai-trong-salon"),
    alt: "Młoda kobieta z blond bobem w kremowym swetrze uśmiecha się do telefonu w salonie, nad ekranem świeci ikona pudełka z prezentem",
  },
  takeaways: [
    "Klienci **dostają automatycznie e-mail z prośbą o opinię** po każdej zakończonej wizycie. Nie musisz niczego wysyłać.",
    "Nowa opinia pojawia się na stronie salonu **dopiero po naciśnięciu „Publish”**.",
    "Złoty przycisk nad listą publikuje jednym kliknięciem wszystkie oczekujące opinie na 4–5 gwiazdek.",
    "Odpowiedz jednym z trzech szablonów: „Thank you”, „Appreciate it” albo „Apology”, dopasuj tekst i naciśnij „Post reply”.",
    "Dodaj **link do Map Google w „Ustawieniach”**, żeby zadowoleni klienci byli zapraszani także do wystawienia opinii w Google.",
  ],
  intro: [
    "Najmniej męcząca odpowiedź na pytanie, jak zdobyć opinie Google dla salonu, to sprawić, żeby prośba o opinię wysyłała się po każdej wizycie, zamiast pamiętać co jakiś czas, żeby poprosić klienta osobiście. Nowi klienci często czytają opinie, zanim wybiorą salon, więc kilka szczerych zdań od osób, które już u ciebie były, waży więcej niż wszystko, co napiszesz o sobie.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Reviews and Google”. Nauczysz się zatwierdzać każdą opinię, zanim pokaże się na stronie salonu, odpowiadać klientom z gotowych szablonów i włączać zaproszenie, które prosi zadowolonych klientów o opinię także w Google.",
  ],
  sections: [
    {
      id: "skad-sie-biora-opinie-automatyczny-e-mail-z-prosba-o-opinie",
      title: "Skąd się biorą opinie: automatyczny e-mail z prośbą o opinię",
      blocks: [
        { p: "Najtrudniejsze w proszeniu o opinie jest to, żeby w ogóle o tym pamiętać. Stylistka jest już zajęta kolejną klientką, a osoba, która właśnie zapłaciła, spieszy się do wyjścia. W VaraaAi nikt nie musi pamiętać: klienci dostają automatycznie e-mail z prośbą o opinię po każdej zakończonej wizycie." },
        { img: { src: shot("automatic-review-requests"), alt: "Strona Reviews na tablecie z polem Automatic review requests obwiedzionym złotą ramką, pod panelem Get more Google reviews z przyciskiem Open Settings", caption: "Pole „Automatic review requests”: klienci dostają e-mail po każdej zakończonej rezerwacji, a ty nie musisz nic robić." } },
        { p: "W tym zdaniu kryją się dwa warunki. Wizyta musi być w systemie i musi być oznaczona jako zakończona. Salon, który dba o porządek w kalendarzu, jak pokazuje poradnik o [zarządzaniu wizytami](lesson:lich-hen), wysyła prośbę dokładnie do tych osób, które rzeczywiście przyszły." },
        { p: "Żeby zobaczyć, co widzi klient, gdy wybiera gwiazdki i pisze komentarz, przeczytaj poradnik o tym, [jak napisać opinię o salonie](lesson:viet-danh-gia)." },
      ],
    },
    {
      id: "strona-opinie-srednia-ocena-opinie-oczekujace-na-zatwierdzen",
      title: "Strona „Opinie”: średnia ocena, opinie oczekujące na zatwierdzenie i wskaźnik odpowiedzi",
      blocks: [
        { p: "Otwórz „Opinie”, a na górze strony zobaczysz trzy liczby. Tuż pod nimi jest twoja średnia ocena i liczba opinii na każdym poziomie gwiazdek." },
        {
          table: {
            head: ["Liczba", "Co oznacza", "Co robisz"],
            rows: [
              ["Średnia ocena („Average rating”)", "Średnia liczba gwiazdek na 5 ze wszystkich opinii", "Obserwuj trend, zamiast martwić się pojedynczą opinią"],
              ["„Awaiting approval”", "Opinie, które klienci wysłali, a które nie zostały jeszcze przez ciebie opublikowane ani ukryte", "Zaglądaj regularnie, żeby nowe opinie szybko trafiały na stronę"],
              ["„Response rate”", "Odsetek opinii, na które salon odpowiedział", "Im więcej odpowiadasz, tym wyższy jest ten wskaźnik"],
            ],
          },
        },
        { p: "Niżej są filtry „All”, „Awaiting”, „Unanswered”, „Published” i „Hidden”. „Awaiting” i „Unanswered” to twoja lista rzeczy do zrobienia. Jest też pole wyszukiwania po imieniu klienta lub słowach z opinii, a na dole strony sekcja „Ratings by staff”." },
        { img: { src: shot("review-filters-all-awaiting-unanswered"), alt: "Rząd filtrów All, Awaiting i Unanswered obwiedziony złotą ramką, pod nim pole wyszukiwania, menu oceny i sortowania oraz złoty przycisk publikowania", caption: "Jasnozłote pole przypomina, że nowe opinie pojawiają się na stronie salonu dopiero po ich opublikowaniu." } },
      ],
    },
    {
      id: "zatwierdzaj-opinie-zanim-pojawia-sie-na-stronie-salonu",
      title: "Zatwierdzaj opinie, zanim pojawią się na stronie salonu",
      blocks: [
        { p: "Nowa opinia nie trafia do publicznej wiadomości sama. Czeka ze statusem „Awaiting”, dopóki nie zdecydujesz. Przy każdej opinii masz dwie możliwości: „Publish”, żeby ją upublicznić, albo „Hide”, jeśli treść jest nieodpowiednia." },
        { p: "Kiedy czeka kilka dobrych opinii, nie musisz publikować ich pojedynczo. Złoty przycisk nad listą publikuje od razu wszystkie oczekujące opinie na 4–5 gwiazdek i pokazuje, ile ich jest." },
        { img: { src: shot("publish-pending-4-5-star-reviews-gold-button"), alt: "Złoty przycisk Publish 1 pending 4–5 star reviews obwiedziony złotą ramką, nad pięciogwiazdkową opinią od Nam, która nadal czeka na zatwierdzenie" } },
        { note: "„Hide” służy do treści, które są nieodpowiednie. Krytyczna opinia z prawdziwym powodem to coś innego: opublikowana ze spokojną, uprzejmą odpowiedzią pokazuje nowym klientom, jak salon radzi sobie z problemem. Ludzie czytają odpowiedź salonu tak samo jak gwiazdki.", kind: "tip", title: "Nie ukrywaj każdej skargi" },
      ],
    },
    {
      id: "jak-odpowiedziec-na-opinie-klienta-trzy-gotowe-szablony",
      title: "Jak odpowiedzieć na opinię klienta: trzy gotowe szablony",
      blocks: [
        { p: "Naciśnij „Reply” pod opinią, a otworzą się „Reply templates” z trzema opcjami. Na ekranie każdy szablon pokazuje ocenę w gwiazdkach, do której pasuje:" },
        {
          table: {
            head: ["Szablon", "Pasuje do", "Co dodać"],
            rows: [
              ["„Thank you (5★)”", "Opinii na 5 gwiazdek", "Wspomnij zabieg albo imię stylistki"],
              ["„Appreciate it (4★)”", "Opinii na 4 gwiazdki", "Napisz, którą uwagę z opinii bierzesz pod uwagę"],
              ["„Apology (≤3★)”", "Opinii na 3 gwiazdki lub mniej", "Napisz, co salon zrobi inaczej, i zaproś klienta do kontaktu"],
            ],
          },
        },
        { p: "Szablon to tylko punkt wyjścia. Lekcja radzi wybrać jeden i dopasować go, bo to samo zdanie pod każdą opinią mówi czytelnikom, że nikt ich naprawdę nie czytał. Wystarczy jeden szczegół z tej konkretnej wizyty, żeby odpowiedź była osobista." },
        { img: { src: shot("salons-reply-under-customer-review"), alt: "Opublikowana pięciogwiazdkowa opinia od Nam z odpowiedzią salonu z podziękowaniem obwiedzioną złotą ramką tuż pod nią i przyciskiem Edit reply poniżej", caption: "Odpowiedź salonu pojawia się tuż pod opinią klienta. „Edit reply” znajduje się pod nią." } },
        { p: "Odpowiadaj na dobre opinie tak samo jak na krytyczne. Klient, który poświęcił czas na napisanie kilku miłych zdań, czuje się doceniony, gdy salon odpowiada. Kiedy klient się skarży, zapisz też, co poszło nie tak, w wewnętrznych notatkach w [kartotece klientów](lesson:khach-hang), żeby cały zespół wiedział o tym następnym razem." },
      ],
    },
    {
      id: "wiecej-opinii-w-mapach-google-dodaj-link-w-ustawieniach",
      title: "Więcej opinii w Mapach Google: dodaj link w Ustawieniach",
      blocks: [
        { p: "Opinie na stronie twojego salonu w VaraaAi pomagają osobom, które już cię znalazły w VaraaAi. Opinie w Google pomagają osobom, które szukają salonu w Google i Mapach Google. Jedne i drugie działają razem, a lekcja pokazuje, jak je połączyć." },
        { p: "Strona „Opinie” ma panel „Get more Google reviews”. Radzi on dodać link do Map Google w Ustawieniach, żeby zaprosić klientów do wystawienia opinii w Google, i ma przycisk „Open Settings”. Link do Map Google to adres internetowy miejsca twojego salonu w Mapach Google. Po jego dodaniu zadowoleni klienci są zapraszani do wystawienia opinii także w Google." },
        { img: { src: shot("get-more-google-reviews-open-settings"), alt: "Ciemny panel Get more Google reviews obwiedziony złotą ramką z przyciskiem Open Settings, a pod nim pole Automatic review requests", caption: "Naciśnij „Open Settings”, żeby przejść do miejsca, w którym dodajesz link do Map Google swojego salonu." } },
        { p: "Google nic za to nie pobiera. Potrzebujesz tylko salonu, który już jest w Mapach Google. Jeśli nie masz pewności, jak twój salon wygląda teraz w Google, pomoże ci [darmowe sprawdzenie salonu: strony, Google i Facebooka](lesson:kiem-tra-salon)." },
        { note: "Regularną robotę wykonuje e-mail. Słowo przy ladzie, gdy klient właśnie skończył i jest zadowolony z efektu, nadal ma swoją siłę, na przykład: „Jeśli efekt się podoba, za chwilę przyjdzie e-mail. Kilka zdań bardzo by nam pomogło.”", kind: "tip", title: "Wspomnij o tym też osobiście" },
      ],
    },
    {
      id: "typowe-sytuacje-przy-zarzadzaniu-opiniami",
      title: "Typowe sytuacje przy zarządzaniu opiniami",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Klient mówi, że zostawił opinię, ale twoja strona jej nie pokazuje", "Otwórz filtr „Awaiting” i naciśnij „Publish”. Opinia pokazuje się dopiero po opublikowaniu"],
              ["Czeka kilka dobrych opinii", "Naciśnij złoty przycisk, żeby opublikować od razu wszystkie oczekujące opinie na 4–5 gwiazdek"],
              ["Dostajesz niską ocenę", "Przeczytaj ją uważnie, naciśnij „Reply”, wybierz szablon „Apology” i dopasuj go do tego, co się stało"],
              ["Odpowiedź została opublikowana, ale chcesz ją napisać na nowo", "Naciśnij „Edit reply” pod odpowiedzią salonu"],
              ["Chcesz więcej opinii w Google", "Naciśnij „Open Settings” w panelu „Get more Google reviews” i dodaj link do Map Google"],
            ],
          },
        },
        { p: "Wiadomość bez odpowiedzi łatwo zamienia się w niską ocenę. Poradnik o [wiadomościach i asystencie AI](lesson:tin-nhan-ai) pokazuje, jak sprawić, żeby klienci zawsze dostawali odpowiedź, nawet gdy masz zajęte ręce." },
      ],
    },
  ],
  howTo: {
    title: "Jak zatwierdzać opinie, odpowiadać na nie i zdobywać opinie Google dla salonu krok po kroku",
    id: "jak-zatwierdzac-opinie-odpowiadac-na-nie-i-zdobywac-opinie-g",
    after: "strona-opinie-srednia-ocena-opinie-oczekujace-na-zatwierdzen",
    lead: "Sześć kroków idzie po kolei za filmem z lekcji, od otwarcia strony „Opinie” do połączenia jej z Google.",
    steps: [
      {
        name: "Otwórz „Opinie”",
        text: "W panelu salonu naciśnij „Opinie”. Na górze zobaczysz „Response rate”, liczbę „Awaiting approval” oraz opinie z ostatnich 30 dni, a pod nimi swoją średnią ocenę. Liczba „Awaiting approval” mówi, ile opinii czeka na ciebie.",
        image: { src: shot("reviews-overview-response-rate-awaiting-approval"), alt: "Trzy pola Response rate, Awaiting approval i Last 30 days obwiedzione złotą ramką, nad średnią oceną 5,0 na 5 z podziałem na gwiazdki" },
      },
      {
        name: "Przefiltruj oczekujące opinie",
        text: "Naciśnij filtr „Awaiting”, żeby zobaczyć tylko opinie, które nie zostały jeszcze opublikowane. Pozostałe filtry to „Unanswered”, „Published” i „Hidden”. Przeczytaj każdą opinię, zanim zdecydujesz, co z nią zrobić.",
      },
      {
        name: "Naciśnij „Publish” albo „Hide”",
        text: "Przy każdej opinii naciśnij „Publish”, żeby upublicznić ją na stronie salonu, albo „Hide”, jeśli treść jest nieodpowiednia. Nowa opinia pojawia się na stronie salonu dopiero po opublikowaniu.",
        image: { src: shot("publish-button-awaiting-review"), alt: "Pięciogwiazdkowa opinia od Nam ze statusem Awaiting, obwiedziona złotą ramką, z przyciskami Reply, Publish i Hide wzdłuż dolnej krawędzi" },
      },
      {
        name: "Opublikuj wszystkie oczekujące opinie na 4–5 gwiazdek jednocześnie",
        text: "Kiedy czeka kilka dobrych opinii, naciśnij złoty przycisk nad listą. Publikuje on od razu wszystkie oczekujące opinie na 4 i 5 gwiazdek, więc osobno musisz przejrzeć tylko niższe oceny.",
      },
      {
        name: "Naciśnij „Reply”, wybierz szablon i naciśnij „Post reply”",
        text: "Naciśnij „Reply” pod opinią. Wybierz szablon: „Thank you”, „Appreciate it” albo „Apology”, i dopasuj go do danego klienta. Potem naciśnij „Post reply”. Twoja odpowiedź pojawi się tuż pod opinią klienta.",
        image: { src: shot("reply-templates-thank-you-appreciate-apology"), alt: "Szablony Reply templates Thank you (5★), Appreciate it (4★) i Apology (≤3★), wiadomość z podziękowaniem w polu tekstowym i złoty przycisk Post reply" },
      },
      {
        name: "Dodaj link do Map Google w „Ustawieniach”",
        text: "W panelu „Get more Google reviews” naciśnij „Open Settings” i dodaj link do Map Google swojego salonu. Od tej chwili zadowoleni klienci są zapraszani także do wystawienia opinii w Google, obok automatycznego e-maila z prośbą o opinię po każdej zakończonej wizycie.",
      },
    ],
  },
  faq: [
    {
      q: "Jak zdobyć opinie Google dla mojego salonu?",
      a: "Dodaj link do Map Google swojego salonu w „Ustawieniach”. Na stronie „Opinie” panel „Get more Google reviews” ma przycisk „Open Settings”, który tam prowadzi. Po dodaniu linku zadowoleni klienci są zapraszani do wystawienia opinii także w Google.",
    },
    {
      q: "Czy muszę ręcznie wysyłać każdemu klientowi prośbę o opinię?",
      a: "Nie. Klienci dostają automatycznie e-mail z prośbą o opinię po każdej zakończonej wizycie. Nie musisz nic robić.",
    },
    {
      q: "Czy opinie klientów pojawiają się na stronie mojego salonu automatycznie?",
      a: "Nie. Nowa opinia pojawia się na stronie salonu dopiero po naciśnięciu „Publish”. Zatwierdzasz każdą opinię, zanim zostanie upubliczniona, a jeśli treść jest nieodpowiednia, możesz nacisnąć „Hide”.",
    },
    {
      q: "Czy salon powinien odpowiadać na opinie na 5 gwiazdek?",
      a: "Tak. Odpowiadanie także na dobre opinie sprawia, że klienci czują się docenieni. Naciśnij „Reply”, wybierz szablon „Thank you”, dopasuj go i naciśnij „Post reply”.",
    },
    {
      q: "Jak salon powinien odpowiedzieć na negatywną opinię?",
      a: "Naciśnij „Reply” i wybierz szablon „Apology”, który jest przeznaczony dla opinii na 3 gwiazdki lub mniej. Dopasuj go do tego, co naprawdę zdarzyło się danemu klientowi, i naciśnij „Post reply”. Twoja odpowiedź pojawi się tuż pod opinią.",
    },
    {
      q: "Jak opublikować kilka dobrych opinii jednocześnie?",
      a: "Naciśnij złoty przycisk nad listą opinii. Publikuje on od razu wszystkie opinie na 4–5 gwiazdek, które czekają na zatwierdzenie.",
    },
  ],
  related: ["tin-nhan-ai", "khach-hang", "viet-danh-gia", "kiem-tra-salon"],
};

export default article;
