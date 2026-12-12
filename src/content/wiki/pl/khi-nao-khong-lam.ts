import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khi-nao-khong-lam/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "przeciwwskazania-do-zabiegow-kosmetycznych",
  lesson: "khi-nao-khong-lam",
  category: "safety",
  title: "Przeciwwskazania do zabiegów kosmetycznych: kiedy nie robić paznokci, rzęs, włosów ani depilacji i jak odmówić",
  metaTitle: "Przeciwwskazania do zabiegów kosmetycznych: kiedy odmówić",
  metaDescription:
    "Przeciwwskazania do zabiegów kosmetycznych: objawy na paznokciach, oczach, skórze głowy i skórze oznaczające stop, o co pytać przed zabiegiem, jak odmówić.",
  keyword: "przeciwwskazania do zabiegów kosmetycznych",
  keywords: [
    "czy można zrobić hybrydę przy grzybicy paznokci",
    "przedłużanie rzęs przy zapaleniu spojówek",
    "depilacja woskiem a izotretynoina",
    "pedicure przy cukrzycy",
    "jak grzecznie odmówić klientowi",
    "przeciwwskazania do przedłużania rzęs",
    "przeciwwskazania do depilacji woskiem",
  ],
  excerpt: "Wiedza o tym, kiedy nie pracować, to część fachu. Objawy na paznokciach, oczach, skórze głowy i skórze, przy których pierwsza jest wizyta u lekarza, i jak życzliwie odmówić.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-xem-tay-khach-truoc-khi-lam"),
    alt: "Kosmetyczka w kremowej bluzce siedzi przy stoliku konsultacyjnym i unosi obie dłonie klientki, żeby je dokładnie obejrzeć przed rozpoczęciem zabiegu",
  },
  takeaways: [
    "Przed każdym zabiegiem zrób dwie rzeczy: **obejrzyj** skórę i paznokcie przy dobrym świetle, gdy są czyste, i **zapytaj** o kilka krótkich rzeczy: alergie, leki, cukrzycę, niedawną operację lub infekcję.",
    "**Osoby wykonujące zabiegi kosmetyczne nie stawiają diagnoz.** Opisz to, co widzisz, zaproponuj wizytę u lekarza lub w aptece i na tym poprzestań.",
    "Przebarwione, zgrubiałe, kruszące się lub odstające paznokcie; opuchnięta, zaczerwieniona skóra lub ropa; czerwone, lepiące się oczy; rany na skórze głowy lub wszy; poparzona słońcem lub uszkodzona skóra: nie pracuj w tym miejscu.",
    "Klientowi przyjmującemu izotretynoinę lub takiemu, który przestał ją brać w ciągu ostatnich około sześciu miesięcy, nie robimy depilacji woskiem.",
    "Gdy masz wątpliwości, czy kontynuować zabieg, odpowiedź brzmi: **nie**.",
  ],
  intro: [
    "Przeciwwskazania do zabiegów kosmetycznych rzadko są omawiane dogłębnie, bo to sprzeczne z instynktem każdej osoby pracującej w usługach. Klient przyszedł z daleka, salon potrzebuje rezerwacji, a zdanie „Przykro mi, dziś tego nie zrobię” trudno wypowiedzieć. Ale ciemny lakier na zazielenionym paznokciu niczego nie leczy. Tylko ukrywa problem, aż się nasili, a wtedy klient wraca i obwinia salon.",
    "Ten artykuł powstał na podstawie lekcji VaraaAi Academy „Kiedy nie wykonywać zabiegu” z kursu „Higiena i bezpieczeństwo”. Dowiesz się, na co patrzeć i o co pytać przed każdym zabiegiem, które objawy na paznokciach, oczach, skórze głowy i skórze oznaczają, że trzeba przerwać, jak odmówić z poszanowaniem godności klienta i kiedy to sama osoba wykonująca zabieg nie powinna pracować. Nie zastępuje porady lekarskiej.",
  ],
  sections: [
    {
      id: "na-co-patrzec-i-o-co-pytac-przed-kazdym-zabiegiem",
      title: "Na co patrzeć i o co pytać przed każdym zabiegiem",
      blocks: [
        { p: "Kontrola odbywa się, zanim sięgniesz po narzędzie. Patrz przy dobrym świetle, gdy skóra i paznokcie są jeszcze czyste, bez lakieru i bez niczego nałożonego. Stary lakier lub warstwa podkładu zasłaniają dokładnie to, co trzeba zobaczyć." },
        { p: "Potem zadaj kilka krótkich pytań i zapisz odpowiedzi na karcie konsultacyjnej:" },
        {
          ul: [
            "Czy masz jakieś alergie?",
            "Czy bierzesz jakieś leki albo czy jesteś w trakcie leczenia skóry lub oczu?",
            "Czy chorujesz na cukrzycę?",
            "Czy niedawno była u ciebie operacja lub jakaś infekcja?",
          ],
        },
        { img: { src: img("hoi-khach-va-ghi-phieu-tu-van"), alt: "Kosmetyczka pisze na małej karcie na kamiennym stoliku i rozmawia z siedzącą naprzeciwko blondynką", caption: "Kilka krótkich pytań przed zabiegiem, zapisanych na karcie konsultacyjnej." } },
        { note: "Pytaj ponownie także stałych klientów. Zdrowie się zmienia: ktoś, kto rok temu nie brał żadnych leków, może w tym roku być w trakcie leczenia.", kind: "tip", title: "Nie pomijaj stałych klientów" },
      ],
    },
    {
      id: "osoby-wykonujace-zabiegi-kosmetyczne-nie-stawiaja-diagnoz-op",
      title: "Osoby wykonujące zabiegi kosmetyczne nie stawiają diagnoz: opisz, co widzisz",
      blocks: [
        { p: "Osoba pracująca w kosmetyce nie jest lekarzem i nie nazywa chorób. Nigdy nie mów „masz grzybicę”. Powiedz, co widzisz: „Widzę, że ten paznokieć zmienił kolor i zgrubiał. Myślę, że najpierw powinien obejrzeć go lekarz albo farmaceuta.”" },
        { p: "Powód jest praktyczny: nikt nie może mieć pewności na oko. Gruby, żółtawy paznokieć może być grzybicą, może być łuszczycą, a może wynikać po prostu z lat noszenia ciasnych butów. Część z tych zmian jest zakaźna, a część nie. Odróżnianie ich to zadanie pracownika ochrony zdrowia. Naszym zadaniem jest zauważyć, że coś jest nie tak, i zatrzymać się w odpowiednim momencie." },
        { p: "Nazwanie niewłaściwej choroby może też niepotrzebnie zranić lub przestraszyć klienta. Opis tego, co widzisz, jest zawsze zgodny z prawdą i o wiele trudniej się o niego obrazić." },
      ],
    },
    {
      id: "przeciwwskazania-na-paznokciach-kiedy-nie-nakladac-zelu-ani",
      title: "Przeciwwskazania na paznokciach: kiedy nie nakładać żelu ani nie robić manicure",
      blocks: [
        { p: "Jeśli widzisz któryś z tych objawów, nie pracuj na tym paznokciu ani w tym miejscu skóry:" },
        {
          ul: [
            "Zielone, żółte lub brązowe przebarwienie.",
            "Zgrubiały, łamliwy, kruszący się paznokieć.",
            "Płytka paznokcia odstająca od łożyska.",
            "Opuchnięta, zaczerwieniona, bolesna skóra wokół paznokcia lub ropa.",
            "Brodawki.",
            "Otwarte rany.",
          ],
        },
        { img: { src: img("mong-tay-nga-xanh-khong-nen-son-gel"), alt: "Zbliżenie na opuszek palca podtrzymywany dłonią w czarnej rękawiczce; naturalny paznokieć ma zielonkawożółty przebarwiony fragment", caption: "Takiego przebarwionego paznokcia nie zakrywa się lakierem; zaproponuj klientowi, żeby pokazał go lekarzowi lub farmaceucie." } },
        { img: { src: img("da-quanh-mong-sung-do"), alt: "Zbliżenie na opuszek palca leżący na kremowym ręczniku; skóra z boku i przy nasadzie paznokcia jest lekko opuchnięta, różowoczerwona i bardziej błyszcząca niż na sąsiednim palcu" } },
        { p: "Pozostałe paznokcie, jeśli są zdrowe, można nadal wykonać. Narzędzia użyte tego dnia trzeba bardzo starannie przygotować do ponownego użycia, bo inaczej przeniosą zarazki na następną osobę. Procedurę opisuje lekcja [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu)." },
        { h3: "Stopy klienta z cukrzycą" },
        { p: "To przypadek wymagający szczególnej ostrożności. Stopy osoby z cukrzycą mogą mieć osłabione czucie, więc klient może nie zauważyć zbyt gorącej wody lub drobnego skaleczenia, a rany goją się bardzo wolno." },
        {
          ul: [
            "Tylko letnia woda, bez długiego moczenia.",
            "Bez ostrzy i bez cięcia skóry.",
            "Jeśli stopa ma owrzodzenie lub ranę, nie wykonuj zabiegu. Zaproponuj wizytę u lekarza lub podologa.",
          ],
        },
        { img: { src: img("kiem-tra-ban-chan-truoc-khi-lam-mong-chan"), alt: "Pedikiurzystka w czarnych rękawiczkach siedzi na niskim taborecie i unosi bosą stopę klientki, żeby obejrzeć podeszwę przed rozpoczęciem zabiegu", caption: "Obejrzyj podeszwę i przestrzenie między palcami, zanim stopa trafi do kąpieli." } },
      ],
    },
    {
      id: "oczy-skora-glowy-i-skora-kiedy-przerwac-prace-przy-rzesach-w",
      title: "Oczy, skóra głowy i skóra: kiedy przerwać pracę przy rzęsach, włosach lub depilacji",
      blocks: [
        { h3: "Rzęsy i brwi" },
        {
          ul: [
            "Oczy czerwone, swędzące, łzawiące lub lepiące się.",
            "Jęczmień albo brzegi powiek opuchnięte, czerwone lub pokryte strupkami.",
            "Drobne punkciki przyklejone do nasady rzęs i silne swędzenie rzęs.",
            "Po operacji oka lub infekcji oka: poczekaj na zgodę lekarza.",
            "Klient, który zareagował na klej do rzęs lub farbę: ten produkt już nigdy.",
          ],
        },
        { img: { src: img("mat-do-co-leo-khong-noi-mi"), alt: "Zbliżenie na twarz kobiety: jedno oko jest czerwone i lekko łzawi, górna powieka opuchnięta i różowa, a przy linii rzęs widać małą krostkę" } },
        { p: "Reakcje na klej i farbę szczegółowo wyjaśnia lekcja [Alergie i chemikalia](lesson:di-ung-hoa-chat)." },
        { h3: "Włosy i skóra głowy" },
        {
          ul: [
            "Wszy i gnidy przyklejone do włosów.",
            "Rany lub otwarte skaleczenia na skórze głowy.",
            "Okrągłe, czerwone, łuszczące się plamy.",
            "Silne lub plamiste wypadanie włosów bez wyraźnej przyczyny.",
          ],
        },
        { p: "Jeśli znajdziesz wszy, nie panikuj i nie mów tego głośno. Przerwij, powiedz klientowi na osobności i zaproponuj wizytę w aptece. Potem upierz ręczniki i dokładnie przygotuj do ponownego użycia grzebienie, nożyczki i pelerynę." },
        { img: { src: img("kiem-tra-da-dau-truoc-khi-lam-toc"), alt: "Fryzjerka w czarnym fartuchu i rękawiczkach rozdziela włosy siedzącej tyłem klientki ogonkiem grzebienia, żeby obejrzeć skórę głowy", caption: "Rozdziel włosy i obejrzyj skórę głowy, gdy włosy są jeszcze suche, przed myciem i mieszaniem koloru." } },
        { h3: "Skóra, spa i depilacja woskiem" },
        {
          ul: [
            "Skóra poparzona słońcem.",
            "Skóra uszkodzona lub z infekcją.",
            "Opryszczka na ustach.",
            "Wysypki, które mogą być zakaźne.",
          ],
        },
        { p: "Przed depilacją woskiem zawsze zadajesz jedno pytanie: czy klient stosuje jakiś lek na trądzik lub krem z retinoidem? Tabletki na trądzik z izotretynoiną sprawiają, że skóra staje się cienka i krucha, a wosk może zerwać warstwę naskórka. Jeśli klient je przyjmuje lub przestał w ciągu ostatnich około sześciu miesięcy, nie rób depilacji woskiem; jeśli to odpowiada, możesz zaproponować łagodniejszą metodę, na przykład pęsetę. W przypadku kremów stosuj się do instrukcji producenta wosku i zaleceń lekarza, który je przepisał." },
        { img: { src: img("hoi-ve-kem-retinoid-truoc-khi-wax"), alt: "Klientka w kremowym szlafroku siedzi na brzegu łóżka kosmetycznego i podaje terapeutce białą tubkę kremu, żeby ta obejrzała ją przed depilacją woskiem" } },
      ],
    },
    {
      id: "jak-grzecznie-odmowic-klientowi-i-zachowac-jego-godnosc",
      title: "Jak grzecznie odmówić klientowi i zachować jego godność",
      blocks: [
        { p: "Słowa to najtrudniejsza część tej lekcji. Klient długo zapamięta twoje podejście w tej półminucie." },
        {
          table: {
            head: ["Rób", "Unikaj"],
            rows: [
              ["Mów cicho i na osobności, poza zasięgiem słuchu innych klientów", "Tłumaczenia na całe gardło, żeby słyszał cały salon"],
              ["Mów o bezpieczeństwie klienta", "Mówienia o własnym strachu"],
              ["Zaproponuj inne rozwiązanie: pozostałe paznokcie, inną usługę lub nowy termin, gdy lekarz uzna, że wszystko w porządku", "Odmowy i odesłania klienta z niczym"],
              ["Zachowaj normalny wyraz twarzy i odległość", "Min wyrażających obrzydzenie, cofania się, zakładania dodatkowych rękawiczek"],
            ],
          },
        },
        { img: { src: img("tu-choi-khach-noi-rieng-noi-nho"), alt: "Kosmetyczka siedzi blisko klientki w cichym kącie salonu, pochyla się i mówi cicho, jedną dłoń lekko opierając na ramieniu klientki", caption: "Cichy kącik, spokojny głos i propozycja nowego terminu." } },
        { note: "Jedno zdanie, które działa za każdym razem: „Zależy mi, żeby efekt był dobry i żeby nic ci się nie stało, dlatego tej części wolę dziś nie robić.”", kind: "tip", title: "Zdanie, którego warto użyć" },
        { p: "Niektórzy klienci będą nalegać: „Nic się nie stanie, proszę to zrobić, biorę to na siebie.” Mimo to nie robisz. Taka obietnica nie sprawi, że czerwone oko się wyleczy ani że rana się zagoi. Powiedz jeszcze raz, łagodnie: „Odmawiam, bo mi na tobie zależy.”" },
        { p: "Odmowa w odpowiednim momencie nie odstraszy klientów. Osoby, którym powiedziano prawdę i pozwolono zachować godność, zwykle wracają i ufają ci bardziej niż wcześniej. Lepiej stracić dziś jedną wizytę, niż reputację całego salonu." },
      ],
    },
    {
      id: "zapisz-to-i-umow-klienta-na-nowy-termin",
      title: "Zapisz to i umów klienta na nowy termin",
      blocks: [
        { p: "Po odmowie zapisz w karcie klienta trzy rzeczy: datę, to, co zauważono, i to, co zalecono. Zapisuj tylko to, co było widać, nigdy nazwy choroby. To informacja o zdrowiu, więc zapisuj ją wyłącznie za zgodą klienta i zachowaj ją w ścisłej tajemnicy." },
        { p: "W VaraaAi służą do tego notatki wewnętrzne w profilu klienta, które widzi tylko salon; zobacz lekcję o [książce klientów](lesson:khach-hang). Od razu umów też klienta na nowy termin w [kalendarzu](lesson:lich-hen), żeby widział, że nie został odrzucony na zawsze, tylko przesunięty na bezpieczniejszy dzień." },
      ],
    },
    {
      id: "kiedy-to-osoba-wykonujaca-zabieg-nie-powinna-pracowac",
      title: "Kiedy to osoba wykonująca zabieg nie powinna pracować",
      blocks: [
        { p: "Zasada zatrzymania działa w obie strony. Źródłem infekcji może być także osoba wykonująca zabieg." },
        {
          table: {
            head: ["Twój stan", "Co zrobić"],
            rows: [
              ["Małe, czyste skaleczenie dłoni", "Wodoodporny plaster, potem rękawiczki"],
              ["Rana dłoni, która jest opuchnięta, zaczerwieniona lub ropieje", "Nie dotykaj klientów i idź do lekarza"],
              ["Gorączka, biegunka, wymioty, zapalenie spojówek lub inna choroba zakaźna", "Zostań w domu"],
            ],
          },
        },
        { img: { src: img("tho-dan-bang-kin-nuoc-len-vet-xuoc-o-tay"), alt: "Kosmetyczka w kremowej bluzce nakleja sobie plaster na opuszek palca, obok niej stoi pudełko czarnych rękawiczek nitrylowych" } },
        { p: "Właściciele salonów powinni powiedzieć pracownikom wprost, że zwolnienie chorobowe to nie wina. Jedna osoba, która pracuje chora, może w ciągu jednego dnia zarazić wielu klientów. Jak prawidłowo zakładać i zmieniać rękawiczki, opisuje lekcja [Higiena rąk, rękawiczki i odzież ochronna](lesson:rua-tay-gang-tay)." },
        { note: "Przepisy dotyczące tego, kiedy trzeba odmówić usługi, różnią się w zależności od kraju. Ten artykuł nie zastępuje porady lekarza.", kind: "warn", title: "Uwaga" },
      ],
    },
  ],
  faq: [
    {
      q: "Czy można zrobić hybrydę, jeśli ma się grzybicę paznokci?",
      a: "Stylistka paznokci nie może stwierdzić, czy paznokieć jest zaatakowany przez grzyba, bo nikt nie ma pewności na oko. Ale na paznokciu zielonym, żółtym lub brązowym, zgrubiałym, kruszącym się albo odstającym od łożyska nie należy nakładać żelu. Lakier niczego nie leczy i tylko ukrywa problem, aż się nasili. Niech najpierw obejrzy go lekarz lub farmaceuta.",
    },
    {
      q: "Czy można przedłużać rzęsy przy zapaleniu spojówek lub jęczmieniu?",
      a: "Nie. Oczy czerwone, swędzące, łzawiące lub lepiące się, jęczmień albo opuchnięte, czerwone, pokryte strupkami brzegi powiek to objawy, przy których trzeba przerwać. Po infekcji oka lub operacji oka poczekaj z przedłużaniem rzęs na zgodę lekarza.",
    },
    {
      q: "Czy można robić depilację woskiem podczas przyjmowania izotretynoiny?",
      a: "Nie. Izotretynoina sprawia, że skóra staje się cienka i krucha, a wosk może zerwać warstwę naskórka. Żadnej depilacji woskiem w trakcie leczenia ani przez około sześć miesięcy po jego zakończeniu. W przypadku kremów z retinoidami stosuj się do instrukcji producenta wosku i zaleceń lekarza, który je przepisał.",
    },
    {
      q: "Czy osoba z cukrzycą może zrobić pedicure w salonie?",
      a: "Tak, jeśli na stopie nie ma owrzodzenia ani rany, ale wymaga to szczególnej ostrożności: tylko letnia woda, bez długiego moczenia, bez ostrzy i bez cięcia skóry. Stopy dotknięte cukrzycą mogą mieć osłabione czucie, a drobne skaleczenia goją się wolno. Przy owrzodzeniu lub ranie nie wykonuj zabiegu; klient powinien iść do lekarza lub podologa.",
    },
    {
      q: "Co powinien zrobić fryzjer, gdy znajdzie wszy?",
      a: "Przerwać, bez paniki i bez mówienia tego głośno. Powiedzieć klientowi na osobności i zaproponować wizytę w aptece. Potem wyprać ręczniki i dokładnie przygotować do ponownego użycia grzebienie, nożyczki i pelerynę, zanim zostaną użyte u kogokolwiek innego.",
    },
    {
      q: "Czy kontynuować, jeśli klient mówi „proszę to zrobić, biorę to na siebie”?",
      a: "Nie. Taka obietnica nie sprawi, że czerwone oko się wyleczy ani że rana się zagoi. Powtórz łagodnie, że odmawiasz dla bezpieczeństwa klienta, i zaproponuj inne rozwiązanie: pracę na zdrowych miejscach, zmianę usługi lub nowy termin.",
    },
  ],
  related: ["di-ung-hoa-chat", "xu-ly-su-co", "ve-sinh-dung-cu", "rua-tay-gang-tay"],
};

export default article;
