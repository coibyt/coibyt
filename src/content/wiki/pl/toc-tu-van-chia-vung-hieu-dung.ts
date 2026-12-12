import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/toc-tu-van-chia-vung-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "konsultacja-fryzjerska-przed-strzyzeniem",
  lesson: "toc-tu-van-chia-vung-hieu-dung",
  category: "hair",
  title: "Konsultacja fryzjerska przed strzyżeniem: punkty orientacyjne, ocena włosów i 5 pojęć z cięcia",
  metaTitle: "Konsultacja fryzjerska przed strzyżeniem: co sprawdzić",
  metaDescription:
    "Konsultacja fryzjerska dla fryzjerów: ustal długość punktami orientacyjnymi, oceń kształt twarzy, gęstość, strukturę i wiry, mokre i suche włosy oraz kąty cięcia.",
  keyword: "konsultacja fryzjerska",
  keywords: [
    "pytania na konsultacji fryzjerskiej",
    "czy kręcone włosy ciąć na mokro czy na sucho",
    "jak ściąć włosy z wirem",
    "co to jest linia prowadząca przy strzyżeniu",
    "co to jest kąt podniesienia przy strzyżeniu",
    "dlaczego dzieli się włosy na sekcje przed cięciem",
    "kontrola krzyżowa fryzury",
  ],
  excerpt: "Wiele fryzur psuje się w pierwszych pięciu minutach, zanim sięgniesz po nożyczki. Jak ustalić długość, ocenić suche włosy i poznać słowa, które wracają w każdym cięciu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-tu-van-cho-khach-truoc-guong-salon"),
    alt: "Fryzjerka z brązowym bobem stoi za klientką z długimi blond włosami przy owalnym lustrze w złotej ramie w salonie w paryskim stylu, obie się uśmiechają",
  },
  takeaways: [
    "Nie ustalaj długości słowami typu trochę, dużo, krótko czy długo. Użyj liczby albo **punktu orientacyjnego** na ciele klienta: broda, ramię, obojczyk.",
    "Oceń włosy **na sucho**: kształt twarzy, kształt głowy, gęstość, strukturę, skręt i kierunek wzrostu.",
    "Włosy falowane i kręcone **podkurczają się po wyschnięciu**. Tnij dłużej, niż planujesz, albo na sucho techniką, do której fryzjer został przeszkolony.",
    "Tam, gdzie jest wir, zostaw włosy odrobinę dłuższe albo tnij zgodnie z kierunkiem wzrostu.",
    "Pięć słów, których używa każde cięcie: **linia prowadząca, kąt podniesienia, przeciąganie, naciąg, kontrola krzyżowa**.",
  ],
  intro: [
    "Konsultacja fryzjerska to ta część wizyty, która odbywa się, zanim fryzjer sięgnie po nożyczki, i właśnie tu psuje się bardzo wiele fryzur. Nie ma w tym winy nożyczek. Cięcie nie wychodzi w pierwszych pięciu minutach, gdy fryzjer i klient używają tego samego słowa, a wyobrażają sobie dwie różne długości.",
    "Artykuł opisuje lekcję „Konsultacja i podział na sekcje: zrozum, jak ciąć precyzyjnie” z kursu fryzjerskiego (Hair) w VaraaAi Academy. Po lekturze będziesz wiedzieć, o co pytać, jak ustalić długość, której nie da się zrozumieć na dwa sposoby, jak ocenić włosy, zanim zmokną, i co znaczy pięć pojęć, które wracają w każdej kolejnej lekcji o cięciu.",
  ],
  sections: [
    {
      id: "dlaczego-tyle-fryzur-psuje-sie-na-konsultacji",
      title: "Dlaczego tyle fryzur psuje się na konsultacji",
      blocks: [
        { p: "Zdarza się to bez przerwy. Klient mówi: „proszę tylko trochę skrócić”. Dla klienta trochę to jeden centymetr. Dla fryzjera trochę może oznaczać pięć. Po cięciu klient jest niezadowolony, a fryzjer nie wie, co poszło nie tak." },
        { p: "Lekcja wyciąga z tego jedną prostą zasadę: nie mów słowami typu trochę, dużo, krótko czy długo. Każdy słyszy je inaczej. Liczba albo konkretny punkt na ciele klienta znaczy dla was obojga to samo." },
      ],
    },
    {
      id: "pytania-na-konsultacji-fryzjerskiej-i-jak-ustalic-dlugosc",
      title: "Pytania na konsultacji fryzjerskiej i jak ustalić długość",
      blocks: [
        { p: "Pełna konsultacja obejmuje trzy rzeczy." },
        {
          ol: [
            "Zapytaj, co klient lubi, a czego nie lubi w swoich obecnych włosach, i poproś o zdjęcie inspiracji.",
            "Ustal długość liczbą albo **punktem orientacyjnym** na ciele klienta: do brody, dotykające ramion, na wysokości obojczyka.",
            "Unieś pasmo włosów, przytrzymaj je dokładnie w tym punkcie i zapytaj jeszcze raz.",
          ],
        },
        { img: { src: img("thong-nhat-do-dai-toc-bang-diem-cham-ngang-vai"), alt: "Fryzjerka trzyma pasmo długich blond włosów klientki między dwoma palcami na wysokości ramienia, a klientka patrzy w owalne lustro w złotej ramie", caption: "Przytrzymaj pasmo w punkcie orientacyjnym i zapytaj jeszcze raz: nowa długość kończy się tutaj." } },
        { note: "Zawsze powtórz własnymi słowami to, co ustaliliście: „Czyli ścinamy do ramienia, zgadza się?”. Jedno pytanie oszczędza całą nieudaną wizytę.", kind: "tip", title: "Jedno pytanie zwrotne" },
        { h3: "Zapytaj o codzienne życie klienta" },
        { p: "Czy suszy włosy w domu, ile czasu poświęca na nie każdego ranka, czy często je wiąże, czy uprawia sport? Fryzura, która świetnie wygląda w salonie, ale której klient nie odtworzy w domu, to fryzura, której po kilku dniach przestanie lubić." },
      ],
    },
    {
      id: "ocena-suchych-wlosow-ksztalt-twarzy-gestosc-struktura-i-wiry",
      title: "Ocena suchych włosów: kształt twarzy, gęstość, struktura i wiry",
      blocks: [
        { p: "Odciągnij wszystkie włosy do tyłu i spójrz na twarz: okrągła, długa, kwadratowa czy owalna. Linia cięcia, objętość i miejsce, w którym kończą się włosy, mogą sprawić, że twarz wygląda na dłuższą albo bardziej okrągłą. Tak samo oceń kształt głowy. Niektórzy mają dość płaski tył głowy; zostaw tam więcej ciężaru, a głowa wyda się bardziej okrągła i atrakcyjniejsza." },
        {
          table: {
            head: ["Co ocenić", "Jak sprawdzić", "Co to znaczy dla cięcia"],
            rows: [
              ["Gęstość", "Zrób przedziałek i zobacz, ile skóry głowy widać", "Pokazuje, czy włosy są gęste, czy rzadkie"],
              ["Delikatna struktura", "Obejrzyj i dotknij pasmo", "Pokazuje każdą linię nożyczek; mały błąd widać od razu"],
              ["Gruba struktura", "Obejrzyj i dotknij pasmo", "Sztywne i łatwo sterczy"],
              ["Skręt włosów", "Proste, falowane czy kręcone", "Każdy rodzaj wymaga innego sposobu cięcia"],
            ],
          },
        },
        { img: { src: img("re-ngoi-xem-mat-do-toc-va-da-dau"), alt: "Fryzjerka obiema rękami robi prosty przedziałek na czubku głowy blond klientki, pokazując czystą linię skóry głowy i grubość włosów po obu stronach", caption: "Przedziałek pokazuje gęstość włosów i stan skóry głowy." } },
        { h3: "Wiry i kierunek wzrostu" },
        { p: "Początkujący fryzjerzy często pomijają kierunek, w którym rosną włosy. Prawie każdy ma wir na czubku głowy. Wiele osób ma też wir na karku albo odstający włos przy linii czoła. W tych miejscach włosy nie położą się tak, jak chcesz, a jeśli zetniesz je zbyt krótko, sterczą prosto w górę." },
        { img: { src: img("xoay-toc-o-dinh-dau-khach-nam"), alt: "Widok z góry na czubek głowy mężczyzny o ciemnobrązowych włosach, włosy rozchodzą się spiralą z jednego punktu", caption: "Wir na czubku głowy: włosy rozchodzą się z jednego punktu i nie układają się tak, jak chce fryzjer." } },
        { p: "Przed cięciem rozczesz włosy w kilku kierunkach i obserwuj, jak opadają naturalnie. Nad wirem zwykle zostawia się włosy odrobinę dłuższe albo tnie zgodnie z kierunkiem wzrostu." },
      ],
    },
    {
      id: "mokre-czy-suche-wlosy-jak-ciac-krecone-wlosy",
      title: "Mokre czy suche włosy: jak ciąć kręcone włosy",
      blocks: [
        { p: "Mokre włosy są ciężkie, rozciągają się na prosto i wyglądają na dłuższe. Włosy falowane i kręcone podkurczają się po wyschnięciu, czasem bardzo. Lok wyciągnięty prosto poniżej ramion po wyschnięciu może sięgać brody." },
        { img: { src: img("toc-xoan-khi-uot-keo-thang-dai-qua-vai"), alt: "Kobieta z kasztanowymi kręconymi włosami tuż po myciu, mokre włosy są ciemne, a fryzjerka ciągnie jedno mokre pasmo prosto w dół poniżej ramienia", caption: "Kręcone włosy na mokro: wyciągnięte prosto sięgają poniżej ramienia." } },
        { img: { src: img("toc-xoan-khi-kho-co-len-ngang-cam"), alt: "Te same kasztanowe kręcone włosy po wyschnięciu, loki podskakują między brodą a ramieniem, a fryzjerka podtrzymuje jeden lok na czubkach palców", caption: "Te same włosy na sucho: loki podskakują i są znacznie krótsze." } },
        { p: "Przy kręconych włosach masz więc dwie możliwości: ciąć dłużej, niż planujesz, albo ciąć na sucho techniką, do której fryzjer został przeszkolony. Zawsze możesz zetnąć więcej, ale ściętych włosów nie da się przykleić z powrotem." },
      ],
    },
    {
      id: "sprawdz-skore-glowy-przed-myciem-i-myj-delikatnie",
      title: "Sprawdź skórę głowy przed myciem i myj delikatnie",
      blocks: [
        { p: "Przed myciem obejrzyj skórę głowy. Otwarta rana, stan zapalny, zaczerwieniona i opuchnięta skóra, ropa albo wszy oznaczają brak usługi. Porozmawiaj z klientem cicho i na osobności i zaproponuj wizytę u lekarza; nie pozwól, żeby czuł zakłopotanie przy innych. To, jak odmówić, opisuje lekcja [Kiedy nie wykonywać usługi](lesson:khi-nao-khong-lam)." },
        { p: "Dla klienta mycie głowy to najbardziej relaksujący moment wizyty. Dla fryzjera to moment, w którym klient decyduje, czy jesteś ostrożny. Kilka rzeczy, które klient zauważa od razu:" },
        {
          ul: [
            "Sprawdzasz wodę na własnym nadgarstku, zanim dotknie klienta, i pytasz, czy temperatura jest dobra. Temperatura wody z kranu może się nagle zmienić, a każdy inaczej odczuwa ciepło.",
            "Ręcznik chroni kołnierz przed zamoczeniem, a szyja wygodnie spoczywa w umywalce i nic jej nie uciska.",
            "Skórę głowy masuje się opuszkami palców, nigdy paznokciami.",
            "Przy spłukiwaniu jedna ręka osłania linię włosów, żeby woda nie spływała na twarz i do uszu.",
            "Włosy odsącza się ręcznikiem, delikatnie przyciskając, nigdy nie pocierając. Pocieranie plącze włosy i szorstkuje łuskę każdego włosa.",
          ],
        },
        { p: "Kolejność każdego ruchu przy umywalce, sposób rozczesywania i prowadzenia każdego przedziałka opisuje artykuł praktyczny [jak podzielić włosy do strzyżenia](lesson:toc-tu-van-chia-vung)." },
      ],
    },
    {
      id: "dlaczego-dzieli-sie-wlosy-na-sekcje-przed-cieciem",
      title: "Dlaczego dzieli się włosy na sekcje przed cięciem",
      blocks: [
        { p: "Precyzyjnie można ciąć tylko włosy, które widzisz i które kontrolujesz. Dzięki prostym przedziałkom i niezbyt dużym sekcjom zawsze znajdziesz poprzednią linię cięcia." },
        { p: "Najczęstsza metoda to **siedem sekcji**: góra, dwie sekcje boczne nad uszami, dwie górne sekcje tyłu na czubku głowy i dwie sekcje na karku. Każdą sekcję starannie się skręca, przypina płasko do głowy i utrzymuje równomiernie wilgotną spryskiwaczem." },
      ],
    },
    {
      id: "linia-prowadzaca-kat-podniesienia-i-trzy-inne-pojecia-z-ciec",
      title: "Linia prowadząca, kąt podniesienia i trzy inne pojęcia z cięcia",
      blocks: [
        { h3: "Linia prowadząca" },
        { p: "Linia prowadząca to pierwsze cięcie. Każde następne cięcie idzie za nią, więc jeśli linia prowadząca jest nie taka, cała fryzura jest nie taka." },
        { img: { src: img("duong-chuan-dau-tien-o-gay-khi-cat-toc"), alt: "Zbliżenie na kark klientki: górne sekcje są odpięte, a fryzjerka trzyma cienką warstwę włosów między dwoma palcami i tnie prosto w poprzek", caption: "Pierwsze cięcie na karku staje się linią prowadzącą dla każdej warstwy spuszczonej po nim." } },
        { h3: "Kąt podniesienia" },
        { p: "Kąt podniesienia to kąt, pod jakim odciągasz włosy od głowy." },
        {
          table: {
            head: ["Kąt", "Jak trzyma się włosy", "Efekt"],
            rows: [
              ["0°", "Opadają prosto w dół", "Linia na jedną długość, ciężar na dole"],
              ["45°", "Uniesione do połowy kąta prostego", "Niskie warstwy, które zachowują ciężar"],
              ["90°", "Pod kątem prostym do skóry głowy", "Równe warstwy podążające za kształtem głowy"],
              ["180°", "Uniesione prosto w górę", "Włosy poniżej są dłuższe: długie warstwy"],
            ],
          },
        },
        { img: { src: img("goc-nang-90-do-toc-vuong-goc-voi-da-dau"), alt: "Widok z boku: fryzjerka odciąga wilgotną sekcję zza czubka głowy klientki prosto na zewnątrz, między dwoma palcami, pod kątem prostym do głowy", caption: "Kąt 90°: sekcja trzymana pod kątem prostym do skóry głowy." } },
        { p: "Kąt podniesienia najbardziej liczy się w cięciach warstwowych; zobacz [co to jest cieniowanie włosów](lesson:cat-nu-tang-hieu-dung)." },
        { h3: "Przeciąganie, naciąg i kontrola krzyżowa" },
        {
          ul: [
            "**Przeciąganie** oznacza odciąganie włosów od miejsca, w którym naturalnie opadają, w stronę linii prowadzącej. W którąkolwiek stronę przeciągasz, włosy stopniowo robią się dłuższe w stronę przeciwną.",
            "**Naciąg** to siła, z jaką ciągniesz sekcję: równa i umiarkowana. Jeśli ciągniesz zbyt mocno, zwłaszcza mokre włosy, kręcone włosy albo okolice uszu, po wyschnięciu włosy podskakują krótsze, niż planowano.",
            "**Kontrola krzyżowa** oznacza, że po cięciu w jednym kierunku dzielisz włosy w kierunku przeciwnym, żeby to sprawdzić, a potem porównujesz lewą i prawą stronę.",
          ],
        },
        { img: { src: img("so-hai-ben-toc-de-kiem-tra-sau-khi-cat"), alt: "Fryzjerka stoi za klientką i trzyma dwa pasma z obu stron jej twarzy na tej samej wysokości przed jej klatką piersiową, porównując długość w lustrze", caption: "Porównanie lewej i prawej strony w lustrze to ostatnia część kontroli krzyżowej." } },
        { note: "W VaraaAi zapisz ustaloną długość, ewentualne wiry i rodzaj włosów w notatkach na [karcie klienta](lesson:khach-hang), żeby osoba, która będzie pracować z klientem następnym razem, to wiedziała. Gdy dodajesz strzyżenie jako [usługę](lesson:dich-vu), uwzględnij w czasie trwania mycie i podział na sekcje.", kind: "tip", title: "Zapisz na następny raz" },
        { note: "Odżywkę zostaw na czas podany w instrukcji produktu. Zasady higieny różnią się w zależności od kraju. Artykuł jest pomocą szkoleniową, a nie uprawnieniem do wykonywania zawodu.", kind: "info", title: "Warto pamiętać" },
      ],
    },
  ],
  faq: [
    {
      q: "O co pytać na konsultacji fryzjerskiej?",
      a: "Zapytaj, co klient lubi, a czego nie lubi w obecnych włosach, poproś o zdjęcie inspiracji, potem zapytaj o rutynę w domu: czy suszy włosy, ile czasu poświęca na nie każdego ranka, czy je wiąże, czy uprawia sport. Następnie ustal długość liczbą albo punktem orientacyjnym na ciele klienta i powtórz ją klientowi.",
    },
    {
      q: "Klient mówi: „tylko trochę skrócić”. Ile ściąć?",
      a: "Nie zgaduj. Trochę dla klienta może znaczyć jeden centymetr, a dla fryzjera pięć. Przytrzymaj pasmo w konkretnym punkcie, na przykład dotykającym ramienia albo na wysokości obojczyka, i zapytaj klienta jeszcze raz, zanim zetniesz.",
    },
    {
      q: "Kręcone włosy ciąć na mokro czy na sucho?",
      a: "Kręcone i falowane włosy podkurczają się po wyschnięciu, czasem znacznie krótsze, niż wyglądały na mokro. Jeśli tniesz na mokro, zostaw je dłuższe, niż planujesz, i nie naciągaj mocno. Druga możliwość to cięcie na sucho techniką, do której fryzjer się przeszkolił.",
    },
    {
      q: "Jak ściąć włosy z wirem albo odstającym włosem?",
      a: "Przed cięciem rozczesz włosy w kilku kierunkach i zobacz, jak opadają naturalnie. Nad wirem zwykle zostawia się włosy odrobinę dłuższe albo tnie zgodnie z kierunkiem wzrostu, bo zbyt krótko ścięte sterczą prosto w górę.",
    },
    {
      q: "Co to jest linia prowadząca przy strzyżeniu?",
      a: "Linia prowadząca to pierwsze cięcie fryzury. Każde następne cięcie jest do niej mierzone i idzie za nią, więc linia prowadząca musi leżeć dokładnie na długości ustalonej z klientem.",
    },
    {
      q: "Czym różni się kąt podniesienia 0°, 45°, 90° i 180°?",
      a: "Pod kątem 0° włosy opadają prosto w dół i dają linię na jedną długość z ciężarem na dole. Kąt 45° daje niskie warstwy, które zachowują ciężar. Pod kątem 90° włosy trzyma się pod kątem prostym do skóry głowy, co daje równe warstwy podążające za kształtem głowy. Pod kątem 180° włosy unosi się prosto w górę, a włosy poniżej stopniowo robią się dłuższe, co daje długie warstwy.",
    },
  ],
  related: ["toc-tu-van-chia-vung", "cat-nu-bang-hieu-dung", "cat-nu-tang-hieu-dung", "cat-nam-co-ban-hieu-dung"],
};

export default article;
