import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/say-tao-kieu/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-suszyc-wlosy-okragla-szczotka",
  lesson: "say-tao-kieu",
  category: "hair",
  title: "Jak suszyć włosy okrągłą szczotką: 10 kroków do gładkiej stylizacji z objętością dla długich włosów",
  metaTitle: "Jak suszyć włosy okrągłą szczotką: 10 kroków z objętością",
  metaDescription:
    "Jak suszyć długie włosy okrągłą szczotką, by miały objętość u nasady, blask i miękkie końce: termoochrona, wstępne suszenie, sekcje od karku, zimny nawiew.",
  keyword: "jak suszyć włosy okrągłą szczotką",
  keywords: [
    "jak suszyć włosy, żeby miały objętość",
    "brushing w salonie krok po kroku",
    "objętość u nasady suszarką",
    "jak podwinąć końcówki suszarką",
    "jak suszyć długie włosy w domu",
    "włosy zaplątane w okrągłej szczotce",
    "dlaczego brushing szybko opada",
  ],
  excerpt: "Dziesięć kroków, jak wysuszyć długie włosy w warstwach na gładko i z blaskiem, z lekkim uniesieniem u nasady i delikatnie podwiniętymi końcówkami, oraz błędy, przez które stylizacja opada po godzinie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-say-tao-kieu-ghe-khach-vua-tam"),
    alt: "Fryzjerka stoi z prostymi plecami i suszy długie blond włosy klientki okrągłą szczotką i suszarką, klientka siedzi w fioletowym aksamitnym fotelu w salonie w paryskim stylu",
  },
  takeaways: [
    "Przed sięgnięciem po okrągłą szczotkę wysusz włosy ręką do mniej więcej **siedemdziesięciu, osiemdziesięciu procent**.",
    "Podziel włosy na sekcje i zacznij od warstwy na **karku**, każda sekcja nie szersza niż szczotka.",
    "Koncentrator ustaw równolegle do szczotki, **skierowany w dół**, kilka centymetrów od niej, i prowadź go za szczotką od nasady do końców.",
    "Gotową sekcję zostaw nawiniętą na szczotce i przytrzymaj **zimny nawiew** przez kilka sekund, zanim ją zwolnisz.",
    "Żeby uzyskać objętość na górze, unieś sekcję wysoko i najpierw wysusz nasady. Nasady i kark muszą być całkiem suche, żeby stylizacja się utrzymała.",
  ],
  intro: [
    "Wiedza, jak suszyć włosy okrągłą szczotką, żeby miały objętość i były przy tym gładkie, nie sprowadza się do drogiej szczotki ani mocnej suszarki. Chodzi o kolejność: najpierw usuń większość wody ręką, podziel włosy na cienkie warstwy, prowadź strumień powietrza w dół łodygi włosa i pozwól każdej sekcji ostygnąć na szczotce, zanim ją zwolnisz. Pominiesz jedną z tych czterech rzeczy, a włosy albo się puszą, albo stylizacja opada po godzinie.",
    "Artykuł opisuje lekcję „Suszenie i stylizacja: praktyka krok po kroku” z kursu fryzjerskiego (Hair) w VaraaAi Academy. Suszenie dotyczy tu długich włosów w warstwach: gładkich i lśniących, z lekkim uniesieniem u nasady i delikatnie podwiniętymi końcówkami. Gdy wykonasz dziesięć kroków, wysuszysz całą głowę i pokażesz klientowi, jak zrobić to samo w domu. Powód każdego ruchu wyjaśnia artykuł teoretyczny [czy suszarka niszczy włosy](lesson:say-tao-kieu-hieu-dung).",
  ],
  sections: [
    {
      id: "cztery-zasady-na-caly-czas-suszenia",
      title: "Cztery zasady na cały czas suszenia",
      blocks: [
        { p: "Dziesięć kroków poniżej zmienia się z jednej części głowy na drugą, ale te cztery rzeczy pozostają takie same od włączenia suszarki do jej wyłączenia." },
        {
          table: {
            head: ["Zasada", "Dlaczego"],
            rows: [
              ["Dysza skierowana w dół łodygi włosa", "Powietrze płynące w dół nadaje włosom blask; powietrze od końców ku górze natychmiast je puszy"],
              ["Suszarka jest cały czas w ruchu", "Zatrzymana zbyt długo w jednym miejscu przypala włosy i parzy skórę głowy"],
              ["Cienkie sekcje, nie szersze niż szczotka", "Zbyt grube: zewnętrzna część wysycha, a środek zostaje wilgotny"],
              ["Całkiem suche, potem schłodzone", "Włosy zwolnione, gdy są jeszcze wilgotne albo gorące, opadają"],
            ],
          },
        },
        { note: "Stosuj produkty termoochronne i serum zgodnie z instrukcją produktu, a suszarkę zgodnie z instrukcją producenta. Lekcja jest pomocą szkoleniową, a nie uprawnieniem do wykonywania zawodu.", kind: "info", title: "Zanim zaczniesz" },
      ],
    },
    {
      id: "puszenie-opadajacy-brushing-wlosy-zaplatane-w-szczotce-bledy",
      title: "Puszenie, opadający brushing, włosy zaplątane w szczotce: błędy i poprawki",
      blocks: [
        {
          table: {
            head: ["Co się dzieje", "Przyczyna", "Poprawka"],
            rows: [
              ["Włosy puszą się podczas suszenia", "Dysza skierowana w górę, od końców ku nasadom", "Obróć suszarkę tak, żeby powietrze płynęło od nasady do końców"],
              ["Przypalone włosy, klient mówi, że parzy go skóra głowy", "Suszarka trzymana zbyt długo w jednym miejscu", "Cały czas ją przesuwaj; przy uszach i na karku trzymaj ją dalej od skóry"],
              ["Stylizacja opada po godzinie", "Zbyt grube sekcje, w środku nadal wilgotne", "Bierz cieńsze sekcje; dłonią sprawdzaj nasady i kark"],
              ["Sekcja rozluźnia się, gdy tylko wyjmiesz szczotkę", "Szczotkę zwolniono, gdy włosy były jeszcze gorące", "Zimny nawiew przez kilka sekund, zwolnij, gdy włosy ostygną"],
            ],
          },
        },
        { note: "Jeśli włosy zaplączą się w okrągłej szczotce, nie szarp: szarpanie łamie włosy i boli klienta. Wyłącz suszarkę, powoli obróć szczotkę w przeciwną stronę i rozplątuj po kawałku. Dodawanie ciepła do włosów, które są już napięte, tylko zwiększa szkody.", kind: "warn", title: "Gdy włosy zaplączą się w okrągłej szczotce" },
      ],
    },
    {
      id: "dopasowanie-do-klienta-idealnie-proste-wlosy-wiecej-objetosc",
      title: "Dopasowanie do klienta: idealnie proste włosy, więcej objętości, grzywka",
      blocks: [
        {
          ul: [
            "**Klient chce idealnie prostych włosów, z małą objętością.** Zamień okrągłą szczotkę na szczotkę paddle. Szczotkuj od nasady do końców, suszarka podąża nad szczotką, dysza nadal skierowana w dół.",
            "**Klient chce więcej objętości na górze.** Po zimnym nawiewie zwiń sekcję, lekko przypnij ją klamrą do głowy, poczekaj, aż będzie całkiem zimna, potem zdejmij klamrę i delikatnie wygładź ręką.",
            "**Grube włosy.** Bierz sekcje cieńsze niż szerokość szczotki, żeby powietrze dotarło do wszystkich włosów.",
            "**Włosy farbowane, rozjaśniane lub cienkie.** Potrzebują jeszcze lepszej ochrony przed ciepłem i jeszcze niższej temperatury suszarki.",
          ],
        },
        { h3: "Grzywkę suszy się najpierw" },
        { p: "Grzywka schnie bardzo szybko, więc jeśli klient ją ma, wysusz ją jako pierwszą, zaraz po osuszeniu ręcznikiem. Dysza skierowana w dół, przeczesz ją w lewo, potem w prawo, jak w artykule [jak obciąć grzywkę curtain bangs](lesson:cat-mai)." },
        { img: { src: img("say-toc-mai-truoc-tien"), alt: "Fryzjerka suszy małą okrągłą szczotką grzywkę blond klientki, czarna suszarka skierowana z góry w dół, klientka ma zamknięte oczy", caption: "Grzywkę suszy się, zanim zdąży wyschnąć sama w kierunku, którego nie chcesz." } },
      ],
    },
    {
      id: "jak-suszyc-dlugie-wlosy-w-domu-co-pokazac-klientowi",
      title: "Jak suszyć długie włosy w domu: co pokazać klientowi",
      blocks: [
        { p: "W domu klient nie ma pełnego salonowego zestawu, więc pokaż, jak suszyć włosy suszarką i szczotką, które naprawdę ma. Te zasady działają z każdą suszarką:" },
        {
          ol: [
            "Osuszaj ręcznikiem, przyciskając, a nie pocierając.",
            "Najpierw susz ręką, aż włosy będą tylko lekko wilgotne, i dopiero potem użyj szczotki.",
            "Trzymaj dyszę skierowaną w dół i cały czas ruszaj suszarką.",
            "Najpierw susz nasady, bo schną najdłużej.",
            "Wysusz całkowicie. Jeśli nasady albo kark są choć trochę wilgotne, stylizacja opadnie.",
          ],
        },
        { img: { src: img("toc-dai-co-tang-sau-khi-say-tao-kieu"), alt: "Kobieta z długimi miodowo-blond włosami w warstwach po suszeniu, włosy gładkie i lśniące, z lekkim uniesieniem u nasady, a pasma wokół twarzy odwinięte na zewnątrz", caption: "Cel: gładko, z blaskiem, z lekkim uniesieniem u nasady, a włosy przy twarzy ją otwierają." } },
        { p: "Włosy w tej lekcji są długie i cieniowane, a warstwy sprawiają, że długie włosy są lżejsze i łatwiej je układać suszarką. Jeśli klient skarży się, że jego długie włosy zawsze leżą płasko przy głowie, zobacz [co to jest cieniowanie włosów](lesson:cat-nu-tang-hieu-dung)." },
      ],
    },
    {
      id: "bezpieczenstwo-przy-suszarce-i-higiena-szczotek",
      title: "Bezpieczeństwo przy suszarce i higiena szczotek",
      blocks: [
        {
          ul: [
            "Przed użyciem sprawdź suszarkę: dysza mocno osadzona, filtr czysty, kabel nieprzegięty i niepęknięty.",
            "Nigdy nie przyciskaj dyszy do skóry głowy. Przy uszach i na karku bądź delikatny i trzymaj suszarkę nieco dalej od skóry.",
            "Osłaniaj ucho klienta dłonią, gdy suszysz tuż obok, i pytaj, czy nie jest za gorąco.",
            "Spryskuj produkt termoochronny w kierunku od twarzy klienta.",
            "Gdy klient wyjdzie, zdejmij włosy ze szczotek, umyj je i zdezynfekuj zgodnie z instrukcją produktu, jak w artykule [jak dezynfekować narzędzia](lesson:ve-sinh-dung-cu). Odłącz suszarkę i poczekaj, aż ostygnie, zanim ją odłożysz.",
          ],
        },
        { note: "Zasady higieny i przepisy dotyczące wykonywania zawodu różnią się w zależności od kraju. Sprawdź przepisy w miejscu, w którym pracujesz.", kind: "warn", title: "Przepisy bywają różne" },
      ],
    },
    {
      id: "zapisz-to-zeby-kazdy-wysuszyl-wlosy-tak-jak-lubi-klient",
      title: "Zapisz to, żeby każdy wysuszył włosy tak, jak lubi klient",
      blocks: [
        { p: "Stali klienci zwykle chcą takiego samego suszenia jak ostatnio, nawet gdy ich zwykłej fryzjerki nie ma. W VaraaAi zapisz w notatkach klienta w zakładce [Klienci](lesson:khach-hang) trzy rzeczy: jaka szczotka, jakie produkty i czy klient lubi objętość, czy gładkie włosy. Jeśli salon przyjmuje też klientów, którzy przychodzą tylko na suszenie, [utwórz usługę](lesson:dich-vu) „Tylko suszenie” z własnym czasem trwania obok usługi „Strzyżenie + suszenie”, żeby [kalendarz wizyt](lesson:lich-hen) odzwierciedlał rzeczywisty czas potrzebny każdemu klientowi." },
      ],
    },
  ],
  howTo: {
    title: "Jak suszyć włosy okrągłą szczotką z objętością: kroki",
    id: "jak-suszyc-wlosy-okragla-szczotka-z-objetoscia-kroki",
    after: "cztery-zasady-na-caly-czas-suszenia",
    lead: "Dziesięć kroków w kolejności z filmu lekcji, na świeżo umytych długich włosach w warstwach.",
    supplies: [
      "Okrągła szczotka, szczotka paddle i klamry, wyczyszczone po poprzednim kliencie",
      "Grzebień o szerokich zębach do rozczesywania",
      "Suszarka z koncentratorem i przyciskiem zimnego nawiewu",
      "Czysty ręcznik",
      "Produkt termoochronny oraz odrobina olejku lub serum na końcówki",
    ],
    steps: [
      {
        name: "Przygotuj szczotki, suszarkę i fotel",
        text: "Okrągła szczotka, szczotka paddle i klamry zostały wyczyszczone po poprzednim kliencie. Sprawdź suszarkę: dysza mocno osadzona, filtr czysty, kabel nieprzegięty i niepęknięty. Podnieś fotel klienta tak, żeby łokcie były poniżej ramion, bo w tej pozycji spędzisz całe suszenie.",
      },
      {
        name: "Osusz ręcznikiem i rozczesz",
        text: "Owiń włosy ręcznikiem i delikatnie przyciskaj od nasady ku końcom, bez pocierania. Rozczesz grzebieniem o szerokich zębach od końców, a drugą ręką trzymaj włosy wyżej, żeby nie ciągnąć skóry głowy klienta.",
        image: { src: img("go-roi-toc-uot-tu-ngon-len"), alt: "Fryzjerka jedną ręką trzyma środek długich mokrych włosów klientki, a drugą rozczesuje końce poniżej", caption: "Górna ręka trzyma włosy, grzebień pracuje tylko na końcach poniżej." },
      },
      {
        name: "Nałóż ochronę termiczną",
        text: "Rozpyl równomiernie na długości i końcówkach z niewielkiej odległości, w ilości podanej w instrukcji produktu. Końce są najsłabszą częścią, więc ich nie pomiń. Spryskuj w kierunku od twarzy klienta, potem jeszcze raz przeczesz, żeby produkt rozprowadził się równo.",
        image: { src: img("xit-bao-ve-nhiet-len-than-va-ngon-toc"), alt: "Fryzjerka rozpyla produkt na długość i końcówki długich wilgotnych włosów klientki, druga ręka trzyma grzebień pod sekcją" },
      },
      {
        name: "Wstępnie wysusz ręką",
        text: "Jeszcze bez szczotki. Trzymaj suszarkę w jednej ręce, dysza skierowana w dół, w odległości mniej więcej szerokości dłoni od włosów. Drugą ręką wsuń palce w nasady, unosząc i luźno przeczesując włosy. Najpierw susz nasady i cały czas ruszaj suszarką, aż włosy będą suche w mniej więcej siedemdziesięciu, osiemdziesięciu procentach. Żeby sprawdzić, wsuń dłoń w nasady na karku i za uszami: jeśli nadal są zimne i mokre, susz dalej; lekko wilgotne, z włosami lekkimi i luźnymi, wystarczy.",
        image: { src: img("say-so-toc-bang-tay-dau-may-chia-xuong"), alt: "Fryzjerka wstępnie suszy długie wilgotne włosy klientki bez szczotki, jedna ręka w nasadach na czubku głowy, a druga trzyma suszarkę skierowaną w dół", caption: "Wstępne suszenie: tylko ręka i suszarka, jeszcze bez szczotki." },
      },
      {
        name: "Podziel na sekcje, zostawiając warstwę na karku",
        text: "Wszystkie górne włosy upnij klamrami na czubku głowy, zostawiając tylko cienką warstwę na karku mniej więcej tak szeroką jak szczotka. Uporządkowane sekcje schną szybciej i żadna nie zostanie pominięta.",
        image: { src: img("chia-vung-de-lai-lop-toc-o-gay"), alt: "Długie blond włosy klientki widziane z tyłu, górne włosy starannie upięte na czubku głowy, a fryzjerka trzyma szczotkę przy cienkiej warstwie zostawionej na karku" },
      },
      {
        name: "Wysusz dolną warstwę okrągłą szczotką",
        text: "Umieść okrągłą szczotkę pod sekcją, blisko nasady. Koncentrator ustaw równolegle do szczotki, skierowany w dół, kilka centymetrów od niej. Powoli przeciągaj szczotkę ku końcom z równym naciągiem, a suszarka podąża za nią. Powtórz kilka razy, aż sekcja będzie całkiem sucha i lśniąca. Na końcach lekko podkręć szczotkę do środka, żeby końcówki miękko się podwinęły.",
        image: { src: img("luoc-tron-sat-chan-toc-dau-thu-gio-chia-xuong"), alt: "Widok z tyłu: fryzjerka umieszcza okrągłą szczotkę pod warstwą włosów na karku klientki, a czarna suszarka z koncentratorem jest skierowana w dół tuż nad szczotką", caption: "Szczotka blisko nasady, koncentrator równolegle do niej i skierowany w dół." },
      },
      {
        name: "Użyj zimnego nawiewu, zanim zwolnisz szczotkę",
        text: "Gotową sekcję, nadal nawiniętą na szczotce, przytrzymaj nieruchomo. Przytrzymaj zimny nawiew przez kilka sekund i dopiero gdy włosy ostygną, delikatnie wysuń szczotkę. Spuść następną warstwę i zrób to samo, pracując ku czubkowi głowy.",
      },
      {
        name: "Wysusz boki i pasma wokół twarzy",
        text: "Susz sekcja po sekcji, kierując włosy do tyłu i od twarzy, końcówki odginane na zewnątrz. Przy pasmach okalających twarz umieść okrągłą szczotkę po wewnętrznej stronie sekcji, blisko twarzy, ale nie dotykając skóry, i obracaj szczotkę na zewnątrz i do tyłu podczas suszenia. Przy uchu bądź delikatny i osłaniaj ucho klienta dłonią. Gdy obie strony są gotowe, porównaj je w lustrze: objętość i wygięcie końców muszą się zgadzać.",
      },
      {
        name: "Zbuduj objętość na czubku głowy",
        text: "Weź sekcję na górze i unieś ją wysoko, prawie prosto w górę, okrągła szczotka blisko nasady. Najpierw wysusz nasady, dysza nadal skierowana w dół włosa, potem przeciągnij szczotkę ku końcom. Przed zwolnieniem użyj zimnego nawiewu. Przy przedziałku susz go kilka razy w lewo i w prawo, żeby nasady nie leżały płasko.",
      },
      {
        name: "Wykończ",
        text: "Dłonią sprawdź, czy włosy są całkiem suche, także przy nasadach i na karku. Nałóż bardzo małą ilość olejku lub serum na końcówki, zgodnie z instrukcją produktu. Pokaż klientowi efekt z przodu i z obu stron, zapytaj, czy coś zmienić, a potem pokaż, jak wysuszyć włosy samodzielnie w domu. Zapisz w karcie klienta szczotkę, produkty i wygląd, który lubi.",
      },
    ],
  },
  faq: [
    {
      q: "Jak wysuszyć włosy, żeby objętość u nasady się utrzymała?",
      a: "Unieś sekcję na górze wysoko, umieść okrągłą szczotkę blisko nasady i najpierw wysusz nasady, dysza cały czas skierowana w dół. Potem użyj zimnego nawiewu, żeby włosy ostygły na szczotce, zanim je zwolnisz. Dla większej objętości zwiń sekcję, lekko przypnij klamrą do głowy i zdejmij ją dopiero, gdy włosy będą całkiem zimne.",
    },
    {
      q: "Jak suche powinny być włosy przed użyciem okrągłej szczotki?",
      a: "Mniej więcej w siedemdziesięciu, osiemdziesięciu procentach. Wstępne suszenie ręką jest szybsze, a włosy dostają mniej ciepła, podczas gdy włosy jeszcze lekko wilgotne szczotka nadal może ukształtować. Żeby sprawdzić, wsuń dłoń w nasady na karku i za uszami: lekko wilgotne, z włosami lekkimi i luźnymi, jest w sam raz.",
    },
    {
      q: "Dlaczego mój brushing tak szybko opada?",
      a: "Zwykle dlatego, że włosy nie były całkiem suche w środku, bo sekcje były zbyt grube, albo dlatego, że szczotkę zwolniono, gdy włosy były jeszcze gorące. Bierz cieńsze sekcje, sprawdzaj nasady i kark pod kątem wilgoci i daj każdej sekcji kilka sekund zimnego nawiewu na szczotce.",
    },
    {
      q: "Jak podwinąć końcówki okrągłą szczotką?",
      a: "Przeciągaj okrągłą szczotkę od nasad do końców, a suszarka podąża nad nią z koncentratorem skierowanym w dół. Na końcach lekko podkręć szczotkę do środka, żeby końcówki miękko się podwinęły, przytrzymaj ją nieruchomo i użyj zimnego nawiewu, zanim wysuniesz szczotkę.",
    },
    {
      q: "Jak wyjąć włosy z zaplątanej okrągłej szczotki?",
      a: "Wyłącz suszarkę, powoli obróć szczotkę w przeciwną stronę i rozplątuj po kawałku. Nie szarp, bo to łamie włosy i boli. Nie dodawaj też ciepła, bo ciepło na włosach, które są napięte, tylko bardziej im szkodzi.",
    },
    {
      q: "O czym pamiętać, gdy suszę własne włosy w domu?",
      a: "Osuszaj ręcznikiem, przyciskając, susz ręką, aż włosy będą tylko lekko wilgotne, zanim użyjesz szczotki, i trzymaj dyszę skierowaną w dół włosa. Nie trzymaj suszarki w jednym miejscu zbyt długo i nie przyciskaj jej do skóry głowy, a nasady wysusz całkowicie, żeby stylizacja się utrzymała.",
    },
  ],
  related: ["say-tao-kieu-hieu-dung", "cat-nu-tang", "cat-mai", "cat-nu-bang"],
};

export default article;
