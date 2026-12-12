import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/toc-tu-van-chia-vung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-podzielic-wlosy-do-strzyzenia",
  lesson: "toc-tu-van-chia-vung",
  category: "hair",
  title: "Jak podzielić włosy do strzyżenia: 12 kroków od konsultacji i mycia do siedmiu czystych sekcji",
  metaTitle: "Jak podzielić włosy do strzyżenia: 12 kroków, 7 sekcji",
  metaDescription:
    "Krok po kroku przed cięciem: pasek na szyję, konsultacja z punktami orientacyjnymi, kontrola skóry, mycie, rozczesywanie od końców, przedziałki i 7 sekcji.",
  keyword: "jak podzielić włosy do strzyżenia",
  keywords: [
    "podział włosów na sekcje",
    "siedem sekcji przy strzyżeniu",
    "jak umyć głowę klientowi w salonie",
    "jak zrobić równy przedziałek",
    "jak rozczesać mokre włosy",
    "papierowy pasek na szyję przy strzyżeniu",
    "jak przygotować włosy do strzyżenia",
  ],
  excerpt: "Od chwili, gdy klient siada na fotelu, do momentu, gdy włosy są umyte i podzielone na siedem sekcji, gotowe do cięcia. Dwanaście kroków, z tym, jak poprowadzić każdy przedziałek.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-keo-toc-ra-sau-xem-dang-mat-khach"),
    alt: "Fryzjerka z brązowym bobem stoi za klientką i obiema rękami zbiera jej długie blond włosy do tyłu, żeby w lustrze zobaczyć kształt twarzy i linię włosów",
  },
  takeaways: [
    "Owiń szyję **jednorazowym papierowym paskiem**, zanim zapniesz pelerynę, żeby peleryna nie dotykała skóry klienta.",
    "Konsultację i ocenę włosów oraz skóry głowy zrób **na suchych włosach**; długość ustal punktem orientacyjnym i powtórz ją klientowi.",
    "Najpierw sprawdź wodę na własnym nadgarstku, masuj opuszkami palców, a przy spłukiwaniu osłaniaj linię włosów jedną ręką.",
    "Mokre włosy rozczesuj **od końców ku górze**, drugą ręką trzymając włosy wyżej, żeby nie ciągnąć skóry głowy.",
    "Siedem sekcji: **jedna góra, dwa boki, dwie na czubku, dwie na karku**. Krzywy przedziałek oznacza krzywe cięcie.",
  ],
  intro: [
    "Jak podzielić włosy do strzyżenia? Zwykle na siedem sekcji: jedną górną, dwie boczne, dwie na czubku głowy i dwie na karku. Ich wykonanie nie jest trudne, ale proste i czyste przedziałki zależą od wszystkiego, co dzieje się wcześniej: od konsultacji, dokładnego mycia, odpowiedniego osuszenia ręcznikiem i rozczesania włosów na gładko.",
    "Artykuł opisuje lekcję „Konsultacja, mycie i podział na sekcje: praktyka krok po kroku” z kursu fryzjerskiego (Hair) w VaraaAi Academy. Towarzyszysz fryzjerowi od chwili, gdy klient siada na fotelu, do momentu, gdy włosy są podzielone na siedem starannych sekcji, gotowe do cięcia. Obejrzyj poniższy film, żeby zobaczyć, jak trzyma się grzebień, a potem przeczytaj kroki jeszcze raz.",
  ],
  sections: [
    {
      id: "po-co-dzieli-sie-wlosy-na-sekcje",
      title: "Po co dzieli się włosy na sekcje",
      blocks: [
        { p: "Precyzyjnie można ciąć tylko włosy, które widzisz i które kontrolujesz. Gdy włosy są podzielone na sekcje z wyraźnymi punktami orientacyjnymi na głowie, zawsze znajdziesz poprzednią linię cięcia, a włosy z sekcji, której jeszcze nie ścięto, nie wpadają do tej, nad którą pracujesz." },
        { p: "Powody każdego kroku, od pytań na konsultacji po to, dlaczego kręcone włosy się podkurczają po wyschnięciu, opisuje artykuł o [konsultacji fryzjerskiej](lesson:toc-tu-van-chia-vung-hieu-dung). Ten artykuł dotyczy wykonania." },
        { note: "Rana, stan zapalny albo wszy na skórze głowy oznaczają brak usługi. Czas działania odżywki określa instrukcja produktu. Zasady higieny różnią się w zależności od kraju, a ten artykuł jest pomocą szkoleniową, a nie uprawnieniem do wykonywania zawodu.", kind: "info", title: "Warto pamiętać" },
      ],
    },
    {
      id: "siedem-sekcji-przy-strzyzeniu",
      title: "Siedem sekcji przy strzyżeniu",
      blocks: [
        {
          table: {
            head: ["Sekcja", "Ile", "Którędy biegnie linia"],
            rows: [
              ["Góra", "1", "Dwie proste linie od skroni do czubka głowy"],
              ["Bok", "2", "Linia od górnej krawędzi ucha do sekcji górnej; włosy przed nią to bok"],
              ["Czubek głowy (górna część tyłu)", "2", "Tył podzielony przedziałkiem pośrodku; część nad linią na kości potylicznej"],
              ["Kark", "2", "Część pod linią na kości potylicznej"],
            ],
          },
        },
        { p: "Kość potyliczna to ta część z tyłu głowy, która lekko wystaje. Pozioma linia biegnie przez nią, od miejsca za jednym uchem do miejsca za drugim. Dzielenie włosów wzdłuż kształtu głowy daje każdej sekcji wyraźne punkty orientacyjne." },
        { img: { src: img("chia-bay-vung-toc-nhin-tu-phia-sau"), alt: "Widok z tyłu na siedzącą klientkę: wilgotne blond włosy podzielone prostymi przedziałkami, każda sekcja przytrzymana srebrną klamrą, a fryzjerka stoi obok z grzebieniem", caption: "Tył głowy po podziale: przedziałek pośrodku biegnie w dół, a linia na kości potylicznej oddziela sekcje na czubku od sekcji na karku." } },
        { note: "Każdy przedziałek prowadź jednym ciągłym ruchem końcówki grzebienia z ogonkiem, zamiast drapać w tę i z powrotem. Czysty przedziałek od razu pokazuje, że coś jest nie tak.", kind: "tip", title: "Jeden ruch" },
      ],
    },
    {
      id: "jak-umyc-glowe-klientowi-w-salonie-gdzie-latwo-o-niedbalosc",
      title: "Jak umyć głowę klientowi w salonie: gdzie łatwo o niedbałość",
      blocks: [
        {
          table: {
            head: ["Czynność", "Jak zrobić dobrze", "Dlaczego"],
            rows: [
              ["Ułożenie szyi", "Ręcznik wokół ramion, szyja wygodnie oparta w umywalce, zapytaj, czy nic nie uciska", "Klient z problemami z szyją lub plecami wymaga najpierw dostosowania fotela"],
              ["Sprawdzenie wody", "Najpierw na własnym nadgarstku, potem zapytaj ponownie, gdy woda dotknie włosów", "Temperatura wody z kranu może się nagle zmienić, a każdy inaczej odczuwa ciepło"],
              ["Masaż", "Opuszkami palców, małymi kółkami", "Paznokcie bolą i drapią skórę głowy"],
              ["Spłukiwanie", "Jedna ręka na słuchawce prysznica, druga osłania linię włosów", "Woda nie spływa na twarz ani do uszu"],
              ["Odżywka", "Na średnią długość i końcówki, trzymana tak długo, jak podaje produkt", "Każdy produkt ma własny czas"],
            ],
          },
        },
      ],
    },
    {
      id: "typowe-bledy-przy-rozczesywaniu-i-dzieleniu-wlosow",
      title: "Typowe błędy przy rozczesywaniu i dzieleniu włosów",
      blocks: [
        {
          table: {
            head: ["Błąd", "Co się dzieje", "Poprawka"],
            rows: [
              ["Pocieranie i miętoszenie ręcznikiem", "Więcej splątań", "Owiń włosy ręcznikiem i delikatnie przyciskaj od nasady do końców"],
              ["Czesanie mokrych włosów od nasady w dół", "Węzły zostają wpychane w dół, włosy się łamią, skóra głowy jest ciągnięta", "Zacznij od końców i idź ku górze, trzymając włosy wyżej"],
              ["Drapanie grzebieniem w tę i z powrotem przy robieniu przedziałka", "Poszarpany przedziałek, trudno zobaczyć, co jest nie tak", "Poprowadź jedną ciągłą linię"],
              ["Klamry odstają, nie przylegają płasko do głowy", "Włosy ciągną skórę głowy i leżą na obszarze, który ma być cięty", "Skręć z umiarkowanym naciągiem i przypnij płasko do głowy"],
              ["Kilka włosów wpada do sąsiedniej sekcji", "Są wciągane w cięcie innej sekcji", "Wyciągnij je z powrotem ogonkiem grzebienia"],
              ["Włosy częściowo suche, częściowo mokre", "Pasma rozciągają się i kurczą różnie, linia wychodzi nierówna", "Zrosz równomiernie obszar, który zaraz będziesz ciąć"],
            ],
          },
        },
      ],
    },
    {
      id: "higiena-i-kiedy-przerwac",
      title: "Higiena i kiedy przerwać",
      blocks: [
        { p: "Peleryna służy wielu klientom, więc nigdy nie może bezpośrednio dotykać skóry szyi. Jednorazowy papierowy pasek na szyję to bariera higieniczna między klientami i zatrzymuje też ścięte włosy przed wpadaniem za kołnierz. Grzebienie, nożyczki i klamry muszą być wyczyszczone i zdezynfekowane po poprzednim kliencie, jak w lekcji [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu). Umyj ręce, zanim dotkniesz klienta, według lekcji o [myciu rąk i rękawiczkach](lesson:rua-tay-gang-tay)." },
        { p: "Jeśli podczas kontroli zobaczysz na skórze głowy ranę, stan zapalny albo wszy, przerwij i porozmawiaj z klientem na osobności. Co powiedzieć i jak odmówić, opisuje lekcja [Kiedy nie wykonywać usługi](lesson:khi-nao-khong-lam)." },
        { p: "Gdy klient wyjdzie, zużyte ręczniki wrzuć do kosza na pranie, papierowy pasek do kosza na śmieci, a grzebienie, nożyczki i klamry wyczyść i zdezynfekuj." },
      ],
    },
    {
      id: "po-podziale-tnij-i-zapisz-na-nastepny-raz",
      title: "Po podziale: tnij i zapisz na następny raz",
      blocks: [
        { p: "Włosy są gotowe. Stąd spuszczasz kolejne sekcje w kolejności, jakiej wymaga cięcie, jak w artykule o [strzyżeniu warstwowym](lesson:cat-nu-tang)." },
        { p: "W VaraaAi zapisz ustalenia z klientem w notatkach na [karcie klienta](lesson:khach-hang), żeby osoba, która będzie pracować następnym razem, wiedziała, co klient lubi. Gdy dodajesz strzyżenie jako [usługę](lesson:dich-vu), ustaw czas trwania uwzględniający mycie i podział na sekcje, żeby [wizyty](lesson:lich-hen) danego dnia nie były ściśnięte." },
      ],
    },
  ],
  howTo: {
    title: "Jak podzielić włosy do strzyżenia: konsultacja, mycie i siedem sekcji",
    id: "jak-podzielic-wlosy-do-strzyzenia-konsultacja-mycie-i-siedem",
    after: "po-co-dzieli-sie-wlosy-na-sekcje",
    lead: "Dwanaście kroków w kolejności z filmu lekcji. Pierwsze trzy robi się, gdy włosy są jeszcze suche.",
    supplies: [
      "Jednorazowy papierowy pasek na szyję i peleryna fryzjerska",
      "Czyste ręczniki",
      "Szampon i odżywka",
      "Grzebień o szerokich zębach do rozczesywania",
      "Grzebień z ogonkiem do przedziałków",
      "Klamry do podziału na sekcje",
      "Spryskiwacz z drobną mgiełką",
    ],
    steps: [
      {
        name: "Umyj ręce, owiń pasek na szyi, zapnij pelerynę",
        text: "Umyj ręce, zanim dotkniesz klienta, i używaj wyłącznie grzebieni, nożyczek i klamer wyczyszczonych i zdezynfekowanych. Najpierw owiń szyję klienta jednorazowym papierowym paskiem i zapnij na nim pelerynę, żeby peleryna nigdy nie dotykała skóry szyi.",
        image: { src: img("quan-giay-co-dung-mot-lan-truoc-khi-cai-ao-choang"), alt: "Fryzjerka owija szyję klientki białym papierowym paskiem i zapina na nim czarną pelerynę, włosy klientki starannie przerzucone na jedną stronę" },
      },
      {
        name: "Przeprowadź konsultację na suchych włosach",
        text: "Zapytaj, co klient lubi, a czego nie lubi w swoich włosach, poproś o zdjęcie inspiracji i zapytaj, czy suszy włosy suszarką, czy zostawia do wyschnięcia, i czy często je wiąże. Przytrzymaj pasmo w punkcie orientacyjnym i powtórz: tniemy do wysokości ramion, zgadza się? Przy włosach kręconych lub falowanych uprzedź wcześniej, że po wyschnięciu się podkurczą, więc zostawisz je odrobinę dłuższe. Zapisz ustalenia w karcie klienta.",
        image: { src: img("tu-van-kieu-toc-voi-anh-mau-tren-may-tinh-bang"), alt: "Fryzjerka siedzi obok klientki z tabletem, na którym widać zdjęcie długiej fryzury, klientka wskazuje obraz, obie się uśmiechają" },
      },
      {
        name: "Sprawdź włosy i skórę głowy",
        text: "Odciągnij włosy do tyłu i obejrzyj kształt twarzy oraz linię włosów. Zrób kilka przedziałków, żeby ocenić gęstość, strukturę i skórę głowy. Rozczesz włosy w kilku kierunkach, żeby znaleźć wiry na czubku głowy i na karku. Rana, stan zapalny albo wszy na skórze głowy oznaczają, że przerywasz i rozmawiasz z klientem na osobności.",
      },
      {
        name: "Zaprowadź klienta do umywalki i sprawdź wodę",
        text: "Połóż ręcznik na ramionach, podtrzymaj szyję, gdy układa się w umywalce, i zapytaj, czy nic nie uciska. Odkręć wodę i sprawdź ją na własnym nadgarstku. Potem pozwól jej dotknąć włosów klienta i zapytaj ponownie, czy temperatura jest dobra.",
        image: { src: img("thu-nhiet-do-nuoc-tren-co-tay-truoc-khi-goi"), alt: "Fryzjerka przy czarnej ceramicznej umywalce pozwala wodzie z kranu spływać po własnym nadgarstku, a klientka odchyla się do tyłu z ręcznikiem na szyi" },
      },
      {
        name: "Umyj szamponem, spłucz i nałóż odżywkę",
        text: "Zwilż włosy równomiernie od nasady do końców i użyj tylko tyle szamponu, ile trzeba. Masuj skórę głowy opuszkami palców małymi kółkami, od linii czoła ku karkowi, nigdy paznokciami. Dokładnie spłucz, jedną ręką osłaniając linię włosów. Nałóż odżywkę na średnią długość i końcówki, zostaw ją na czas podany w instrukcji produktu i znów dokładnie spłucz.",
        image: { src: img("xa-toc-mot-tay-che-chan-toc-cho-khach"), alt: "Fryzjerka spłukuje włosy klientki przy umywalce słuchawką prysznica, drugą ręką osłaniając linię włosów, żeby woda nie dotarła do twarzy i uszu" },
      },
      {
        name: "Osusz ręcznikiem, przyciskając",
        text: "Wróć z klientem na fotel. Owiń włosy ręcznikiem i delikatnie przyciskaj od nasady ku końcom, bez pocierania i miętoszenia. Włosy mają być wilgotne, a nie kapiące.",
      },
      {
        name: "Rozczesz od końców",
        text: "Użyj grzebienia o szerokich zębach. Jedna ręka trzyma włosy wyżej, a grzebień zaczyna od końców. Dopiero gdy końce są rozplątane, stopniowo idziesz wyżej, aż do nasady. Ręka trzymająca włosy sprawia, że klient nie czuje ciągnięcia skóry głowy.",
        image: { src: img("go-roi-toc-uot-tu-ngon-bang-luoc-rang-thua"), alt: "Widok z tyłu: jedna ręka fryzjerki mocno trzyma wilgotne blond włosy klientki w połowie długości, a druga rozczesuje końce grzebieniem o szerokich zębach" },
      },
      {
        name: "Zrób przedziałek",
        text: "Znajdź naturalny przedziałek klienta albo zrób przedziałek pośrodku, zależnie od cięcia. Przyłóż końcówkę grzebienia z ogonkiem do linii czoła i poprowadź ją prosto do tyłu, do czubka głowy, jedną ciągłą linią. Dobry przedziałek jest prosty i czysty, z wyraźną linią skóry głowy.",
        image: { src: img("re-ngoi-thang-bang-luoc-duoi-chuot"), alt: "Widok z góry: fryzjerka rysuje prosty przedziałek pośrodku wilgotnych blond włosów klientki szpiczastą końcówką grzebienia z ogonkiem" },
      },
      {
        name: "Wydziel górę i dwa boki",
        text: "Od każdej skroni poprowadź prostą linię do tyłu, do czubka głowy; skręć te włosy w górę i przypnij płasko, a masz sekcję górną. Potem poprowadź linię od górnej krawędzi ucha do sekcji górnej: włosy przed nią to sekcja boczna. Skręć, przypnij i zrób dokładnie to samo po drugiej stronie.",
        image: { src: img("xoan-va-kep-vung-dinh-khi-chia-vung-toc"), alt: "Fryzjerka skręca górną sekcję włosów klientki w mały kok i przytrzymuje srebrną klamrą, reszta włosów opada gładko" },
      },
      {
        name: "Podziel tył na sekcje na czubku głowy i na karku",
        text: "Poprowadź prosty przedziałek pośrodku od czubka głowy w dół do karku, dzieląc tył na lewą i prawą stronę. Potem poprowadź poziomą linię od miejsca za jednym uchem do miejsca za drugim, przez kość potyliczną. Nad linią są dwie sekcje na czubku, pod nią dwie sekcje na karku. Każdą skręć i przypnij.",
      },
      {
        name: "Sprawdź przedziałki",
        text: "Przejrzyj wszystko jeszcze raz, w lustrze i od tyłu: czy przedziałki są proste, czy obie strony są zbalansowane, czy jakieś włosy nie wpadły do złej sekcji? Wszystko, co jest nie tak, przeczesz i wyznacz od nowa. Krzywy przedziałek oznacza krzywe cięcie.",
      },
      {
        name: "Utrzymuj włosy równomiernie wilgotne",
        text: "Włosy schną w trakcie pracy. Zraszaj lekko i równomiernie obszar, który zaraz będziesz ciąć. Wilgotne wystarczy; nigdy nie dopuść, żeby kapały.",
        image: { src: img("xit-suong-giu-toc-am-deu-truoc-khi-cat"), alt: "Widok z tyłu: fryzjerka z spryskiwaczem zrasza drobną mgiełką podzielone na sekcje i spięte blond włosy klientki" },
      },
    ],
  },
  faq: [
    {
      q: "Jakie to siedem sekcji przy strzyżeniu?",
      a: "Jedna sekcja górna, dwie boczne nad uszami, dwie na czubku głowy i dwie na karku. Tył głowy dzieli przedziałek pośrodku, a pozioma linia na kości potylicznej oddziela dwie sekcje na czubku powyżej od dwóch sekcji na karku poniżej.",
    },
    {
      q: "Włosy dzieli się na mokro czy na sucho?",
      a: "W lekcji włosy są umyte, osuszone ręcznikiem do wilgotnych, ale niekapiących, rozczesane, a dopiero potem dzieli się je przedziałkami na sekcje. W trakcie pracy utrzymuje się je równomiernie wilgotne drobnym spryskiwaczem, bo nierówna wilgotność daje nierówną linię cięcia.",
    },
    {
      q: "Od czego zacząć rozczesywanie mokrych włosów?",
      a: "Od końców, stopniowo ku nasadom, grzebieniem o szerokich zębach, podczas gdy jedna ręka trzyma włosy wyżej. Zaczynanie od końców zapobiega wpychaniu węzłów w dół, łamie mniej włosów i nie ciągnie skóry głowy klienta.",
    },
    {
      q: "Jak zrobić równy przedziałek?",
      a: "Użyj szpiczastej końcówki grzebienia z ogonkiem: przyłóż ją do linii czoła i poprowadź jedną ciągłą linię do czubka głowy, bez drapania w tę i z powrotem. Prawidłowy przedziałek jest prosty i czysty, z wyraźną linią skóry głowy.",
    },
    {
      q: "Po co papierowy pasek na szyję przed peleryną fryzjerską?",
      a: "Peleryna służy wielu klientom. Jednorazowy papierowy pasek zapobiega bezpośredniemu dotykaniu skóry szyi przez pelerynę, działa jak bariera higieniczna między klientami i zatrzymuje ścięte włosy przed wpadaniem za kołnierz.",
    },
    {
      q: "Jak sprawdzić temperaturę wody przy myciu głowy klientowi?",
      a: "Najpierw na własnym nadgarstku, potem pozwól wodzie dotknąć włosów klienta i zapytaj, czy temperatura jest dobra. Temperatura wody z kranu może się nagle zmienić, a każdy inaczej odczuwa ciepło i zimno.",
    },
  ],
  related: ["toc-tu-van-chia-vung-hieu-dung", "cat-nu-bang", "cat-nu-tang", "cat-nam-co-ban"],
};

export default article;
