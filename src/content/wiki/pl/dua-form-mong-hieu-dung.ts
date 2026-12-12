import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dua-form-mong-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "ksztalty-paznokci-nazwy-i-wybor",
  lesson: "dua-form-mong-hieu-dung",
  category: "nail",
  title: "Kształty paznokci: 7 najczęstszych, które są najtrwalsze i jak dobrać kształt do dłoni klientki",
  metaTitle: "Kształty paznokci: 7 najczęstszych i jak wybrać dobry",
  metaDescription:
    "Kształty paznokci: kwadrat, miękki kwadrat, okrągły, owal, migdał, balerina i szpic. Które są mocne, które łatwo się łamią i jak dobrać kształt do każdej dłoni.",
  keyword: "kształty paznokci",
  keywords: ["kształty paznokci nazwy", "kształty paznokci naturalnych", "kształty paznokci krótkich", "kształty paznokci migdał", "kształty paznokci ballerina", "najmocniejszy kształt paznokci", "co to jest miękki kwadrat"],
  excerpt: "Siedem najczęstszych kształtów paznokci, które wytrzymują na naturalnej płytce, które należą do przedłużeń i cztery rzeczy, na które patrzysz, zanim wybierzesz kształt dla klientki.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bay-dang-mong-tay-pho-bien"),
    alt: "Siedem próbnych tipsów w beżowym różu ułożonych w rzędzie na białym marmurze, od kwadratu, okrągłego i owalu po kształty zakończone szpicem",
  },
  takeaways: [
    "Najczęstszych kształtów jest siedem: kwadrat, miękki kwadrat, okrągły, owal, migdał, balerina (trumna) i szpic.",
    "Codzienne uderzenia trafiają w koniec paznokcia. **Okrągły, owal i miękki kwadrat** to najpraktyczniejsze i najmocniejsze kształty na naturalnej płytce.",
    "Kształty zwężające się do czubka, jak długi migdał czy szpic, zwykle pasują do mocnych naturalnych paznokci albo **przedłużeń**; balerina wymaga długości, więc też zwykle jest robiona na przedłużeniach.",
    "Wybieraj według czterech rzeczy: dłoni, krzywizny u nasady paznokcia, pracy klientki i tego, jak mocna jest jej naturalna płytka.",
    "Nigdy nie piłuj głęboko wałów bocznych naturalnego paznokcia: osłabia to paznokieć, a brzeg może wrosnąć w skórę.",
  ],
  intro: [
    "Kształty paznokci w mediach społecznościowych wydają się niekończące się, ale przy stanowisku stylistka wciąż spotyka te same siedem: kwadrat, miękki kwadrat, okrągły, owal, migdał, balerinę i szpic. Pilnik potrafi trzymać każdy. Sztuka polega na tym, żeby wiedzieć, który kształt pasuje do której dłoni, który przetrwa codzienne życie klientki i który należy robić dopiero po przedłużeniu paznokcia.",
    "Ten artykuł opiera się na lekcji Akademii VaraaAi „Kształty paznokci: zrozum je, żeby dobrać właściwy kształt każdej klientce” z kursu Paznokcie. Na końcu będziesz umieć poprawnie nazwać każdy kształt, wyjaśnić, dlaczego jedne kształty są trwałe, a inne się łamią, i doradzić klientce, która przynosi zdjęcie nieodpowiednie do jej naturalnych paznokci.",
  ],
  sections: [
    {
      id: "siedem-najczestszych-ksztaltow-paznokci-i-jak-je-rozpoznac",
      title: "Siedem najczęstszych kształtów paznokci i jak je rozpoznać",
      blocks: [
        { p: "Każdy kształt określają dwie rzeczy: czy boki biegną prosto, czy zwężają się do środka, oraz czy koniec kończy się prostą linią, łukiem czy czubkiem. Patrz na paznokieć z tymi dwoma pytaniami, a nie pomylisz jednego kształtu z drugim." },
        {
          table: {
            head: ["Kształt", "Jak wygląda", "Zwykle pasuje do"],
            rows: [
              ["Kwadrat", "Koniec spiłowany prosto, boki proste, dwa ostre rogi", "Krótkie i średnie paznokcie; szeroki, mocny koniec, ale rogi zahaczają i się wyszczerbiają"],
              ["Miękki kwadrat", "Prosty w poprzek jak kwadrat, oba rogi delikatnie zaokrąglone", "Naturalne paznokcie; jeden z najpraktyczniejszych i najmocniejszych kształtów"],
              ["Okrągły", "Krótki paznokieć, którego koniec podąża za krzywizną opuszka", "Krótkie naturalne paznokcie, osoby dużo pracujące rękami"],
              ["Owal", "Trochę dłuższy, obie strony zakrzywiają się równo w zaokrąglony, jajowaty koniec", "Naturalne paznokcie; sprawia, że palce wyglądają na dłuższe i smuklejsze"],
              ["Migdał", "Obie strony zwężają się ku środkowi w miękki, zaokrąglony czubek", "Mocne naturalne paznokcie albo przedłużenia z żelu i akrylu"],
              ["Balerina (trumna)", "Zwężone boki jak w migdale, koniec spiłowany prosto jak czubek baletki", "Wymaga długości, więc zwykle robi się ją na przedłużeniach"],
              ["Szpic", "Obie strony zwężają się stromo do ostrego czubka dokładnie pośrodku", "Przedłużenia albo bardzo mocne naturalne paznokcie"],
            ],
          },
        },
        { img: { src: img("dang-mong-vuong-bo-goc-squoval"), alt: "Dwie dłonie na kremowej poduszce, dziesięć mlecznoróżowych paznokci spiłowanych do tego samego kształtu miękkiego kwadratu i tej samej długości", caption: "Miękki kwadrat: prosty koniec z delikatnie zaokrąglonymi rogami, kształt, który bardzo wiele klientek wybiera na naturalne paznokcie." } },
        { p: "Miękki kwadrat to po prostu fachowa nazwa kwadratu ze złagodzonymi rogami, a balerina i trumna to dwie nazwy tego samego kształtu. Gdy klientka używa nazwy, której nie rozpoznajesz, najszybciej pokazać jej zdjęcia kształtów i pozwolić jej wskazać." },
      ],
    },
    {
      id: "ktory-ksztalt-paznokci-jest-najmocniejszy-a-ktory-latwo-sie",
      title: "Który kształt paznokci jest najmocniejszy, a który łatwo się łamie",
      blocks: [
        { p: "Pomyśl, dokąd idzie siła. Pisanie na klawiaturze, otwieranie drzwi samochodu, szukanie czegoś w torebce: każde uderzenie w ciągu dnia trafia w koniec paznokcia. Im więcej materiału na końcu, tym lepiej znosi on siłę." },
        { p: "Kształty zwężające się do czubka, migdał i szpic, zostawiają na końcu bardzo mało materiału. Dlatego zwykle pasują do mocnych naturalnych paznokci albo do paznokci z żelem lub akrylem. Kwadrat jest odwrotnością: jego koniec jest szeroki i mocny. Słabym punktem są dwa ostre rogi, które zahaczają o swetry i włosy, a potem się wyszczerbiają. Klientka, która kocha swoje kwadratowe paznokcie i po kilku dniach wraca z brakującym rogiem, to coś, co widziała każda stylistka." },
        { img: { src: img("mong-vuong-bi-me-goc"), alt: "Zbliżenie na kwadratowy naturalny paznokieć na palcu klientki, jeden róg końca odłamany w małe wyszczerbienie", caption: "Słaby punkt kwadratu: ostry róg o coś zahacza i odpryskuje kawałek." } },
        { p: "Okrągły, owal i miękki kwadrat nie mają ostrych rogów, które mogłyby zahaczać, i nie zwężają się tak bardzo, żeby koniec tracił materiał. Dlatego te trzy uchodzą za najpraktyczniejsze i najmocniejsze kształty na naturalnej płytce. Balerina potrzebuje długości, żeby dobrze wyglądać, więc zwykle robi się ją na przedłużeniach." },
        { img: { src: img("dang-mong-nhon-stiletto-tren-mong-dap"), alt: "Dwie dłonie o długich palcach spoczywają na białym ręczniku, dziesięć długich mlecznoróżowych paznokci w kształcie szpica, wszystkie tej samej długości", caption: "Szpic stromo zwęża się do czubka. Na końcu zostaje mało materiału, więc należy do przedłużeń albo bardzo mocnych naturalnych paznokci." } },
        { note: "To, jak mocny jest dany kształt, opisuje ogólną tendencję. Paznokcie każdej klientki są inne, grube lub cienkie, twarde lub miękkie. Przyjrzyj się dokładnie paznokciom, które masz przed sobą, zanim zdecydujesz, jaki kształt wytrzymają.", kind: "info", title: "Tendencja, nie reguła" },
      ],
    },
    {
      id: "jak-dobrac-ksztalt-paznokci-do-dloni-i-zycia-klientki",
      title: "Jak dobrać kształt paznokci do dłoni i życia klientki",
      blocks: [
        { p: "Zanim weźmie pilnik, dobra stylistka patrzy i pyta o cztery rzeczy. Każda wyklucza kilka kształtów, a to, co zostaje, zwykle jest właściwym wyborem." },
        { h3: "1. Dłoń" },
        { p: "Długie, smukłe palce dobrze wyglądają prawie z każdym kształtem, nawet z kwadratem. Krótkie palce z szerokimi paznokciami zwykle wyglądają na dłuższe i smuklejsze z owalem lub migdałem. Kwadrat na szerokich paznokciach zwykle sprawia, że palce wyglądają na krótsze." },
        { img: { src: img("ban-tay-ngon-ngan-mong-rong"), alt: "Dwie kobiece dłonie z krótkimi palcami i szerokimi dłońmi leżą płasko na kremowym ręczniku, naturalne paznokcie krótkie i szerokie", caption: "Krótkie palce, szerokie paznokcie: owal lub migdał zwykle sprawia, że dłoń wygląda smuklej niż kwadrat." } },
        { h3: "2. Krzywizna u nasady paznokcia" },
        { p: "Wiele stylistek stosuje prostą sztuczkę: koniec wygląda najharmonijniej, gdy powtarza krzywiznę u nasady paznokcia. Okrągła nasada pasuje do okrągłego lub owalnego kształtu. Bardziej kwadratowa nasada dobrze pasuje do miękkiego kwadratu. Traktuj to jako dobry punkt wyjścia do propozycji, nie jako prawo." },
        { h3: "3. Praca i codzienne życie" },
        { p: "Osoby, które dużo piszą na klawiaturze, pracują rękami, gotują albo opiekują się małymi dziećmi, zwykle najwygodniej czują się z krótkimi paznokciami w kształcie okrągłym lub miękkiego kwadratu. Wiele miejsc pracy, w tym szpitale i kuchnie, ma też własne zasady dotyczące paznokci. Gdy klientka wspomni o swojej pracy, zadaj jeszcze jedno pytanie, zanim zaproponujesz długość." },
        { img: { src: img("mong-ngan-vuong-bo-goc-khi-go-phim"), alt: "Dłoń kobiety pisze na klawiaturze laptopa na kamiennym biurku, jej krótkie paznokcie spiłowane w miękki kwadrat i pomalowane na mlecznoróżowo" } },
        { h3: "4. Jak mocna jest naturalna płytka" },
        { p: "Jeśli paznokcie są cienkie, miękkie albo rozwarstwiają się na końcu, nie piłuj ich na czubek i nie zostawiaj długich. Okrągły kształt albo krótki owal wytrzyma dłużej. Jeśli klientka nadal chce długich migdałów albo szpiców, zrób je na przedłużeniach, jak w lekcji o [przedłużaniu żelem na formach](lesson:noi-mong-form)." },
        { img: { src: img("mong-that-mong-tach-lop-o-dau"), alt: "Zbliżenie na cienki naturalny paznokieć na palcu klientki, koniec rozwarstwiony na kilka cienkich warstw i lekko wyszczerbiony", caption: "Cienki paznokieć rozdwajający się na końcu: trzymaj go krótko i spiłuj w okrągły lub owalny kształt." } },
      ],
    },
    {
      id: "dziesiec-pasujacych-paznokci-i-proste-waly-boczne-tu-widac-u",
      title: "Dziesięć pasujących paznokci i proste wały boczne: tu widać umiejętność",
      blocks: [
        { p: "Wybór właściwego kształtu to połowa pracy. Druga połowa to sprawienie, żeby wszystkie dziesięć paznokci miało tę samą długość i ten sam kształt. Klientka patrzy na swoje dłonie cały dzień, więc jeden paznokieć, który odstaje, od razu rzuca się w oczy." },
        {
          ul: [
            "**Z góry:** koniec leży dokładnie pośrodku, a obie strony są symetryczne.",
            "**Obróć palec i spójrz od strony końca:** oba wały boczne są wyważone, a łuk jest równy.",
          ],
        },
        { p: "Po każdej stronie paznokcia jest punkt, w którym paznokieć zaczyna wychodzić z łożyska. W zawodzie nazywa się go **punktem stresu**. Stamtąd wały boczne muszą biec prosto do przodu, zanim ukształtujesz koniec. Innymi słowy, kształt powstaje tylko na końcu, nigdy przez wcinanie się w boki." },
        { img: { src: img("loi-dua-sau-vao-khoe-mong"), alt: "Zbliżenie na naturalny paznokieć spiłowany głęboko po obu bokach w wąski czubek, skóra w bocznych kącikach lekko zaczerwieniona", caption: "Przykład błędu: głębokie piłowanie wałów bocznych naturalnego paznokcia. Wygląda smuklej, ale stracił boczne podparcie." } },
        { note: "Nigdy nie piłuj głęboko w boczne kąciki naturalnego paznokcia. Paznokieć traci podparcie po obu stronach, więc jest słaby i łatwo się łamie. Gdy rośnie, jego brzeg może też wbić się w skórę w kąciku i spowodować bolesny obrzęk.", kind: "warn", title: "Bardzo częsty błąd" },
      ],
    },
    {
      id: "wybor-pilnika-do-paznokci-im-wyzsza-gradacja-tym-drobniejszy",
      title: "Wybór pilnika do paznokci: im wyższa gradacja, tym drobniejszy pilnik",
      blocks: [
        { p: "Liczba wydrukowana na pilniku to jego gradacja. Im wyższa liczba, tym drobniejszy pilnik." },
        {
          table: {
            head: ["Paznokieć", "Jakiego pilnika użyć", "Jak piłować"],
            rows: [
              ["Naturalny paznokieć", "Drobny pilnik, zwykle 180 lub wyższy", "W jednym kierunku, lekką ręką"],
              ["Żel twardy lub akryl", "Grubszy pilnik, zależnie od zadania", "Delikatnie przy naturalnej płytce"],
            ],
          },
        },
        { img: { src: img("cac-loai-dua-mong-theo-do-min"), alt: "Cztery pilniki do paznokci od drobnego kremowego do grubego czarnego, ułożone obok białej polerki i pędzelka do pyłu na ręczniku", caption: "Drobne pilniki są do naturalnych paznokci, grubsze do przedłużeń." } },
        { p: "Na naturalnym paznokciu piłowanie tam i z powrotem nagrzewa płytkę i sprawia, że koniec rozwarstwia się. Piłowanie w jednym kierunku to też pierwszy nawyk rutyny [hybrydy](lesson:son-gel). Drogę pilnika dla każdego kształtu, od kwadratu po szpic, opisuje artykuł praktyczny [jak piłować paznokcie](lesson:dua-form-mong)." },
      ],
    },
    {
      id: "gdy-ksztalt-ktorego-chce-klientka-nie-pasuje-do-jej-paznokci",
      title: "Gdy kształt, którego chce klientka, nie pasuje do jej paznokci",
      blocks: [
        { p: "Znana sytuacja: klientka przynosi zdjęcie bardzo długich, spiczastych paznokci, ale jej naturalne paznokcie są cienkie. Łatwo przytakiwać, ale po kilku dniach wraca ze złamanym paznokciem i ufa ci trochę mniej." },
        { img: { src: img("tho-nail-tu-van-dang-mong-cho-khach"), alt: "Stylistka paznokci w kremowej bluzce i czarnych rękawiczkach trzyma dłoń klientki i z przyjaznym wyrazem twarzy coś tłumaczy przy marmurowym stole w eleganckim salonie" } },
        { p: "Wyjaśnij łagodnie, że na jej naturalnych paznokciach ten kształt będzie się bardzo łatwo łamał, a potem zaproponuj wybór:" },
        {
          ol: [
            "Krótszy migdał na naturalnych paznokciach.",
            "Przedłużenie, żeby mogła mieć spiczasty kształt, który lubi.",
          ],
        },
        { p: "Klientka, która rozumie powód, sama wybiera i zwykle potem ufa ci bardziej. Niezależnie od kształtu najpierw obejrzyj paznokcie i skórę wokół nich: paznokcie z objawami choroby albo z czerwoną, opuchniętą skórą oznaczają brak zabiegu, jak wyjaśnia lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam). Przepisy dotyczące pracy przy paznokciach też różnią się w zależności od kraju, więc sprawdź te, które obowiązują tam, gdzie pracujesz." },
      ],
    },
    {
      id: "zapisz-ksztalt-i-dlugosc-wybrane-przez-klientke",
      title: "Zapisz kształt i długość wybrane przez klientkę",
      blocks: [
        { p: "Stała klientka chce za każdym razem własnego zestawu paznokci, nawet gdy robi je inna stylistka. W VaraaAi wpisujesz kształt i długość w [notatkach o kliencie](lesson:khach-hang), żeby osoba, która obsłuży następną wizytę, zrobiła to tak samo. Jeśli twój salon oferuje kształtowanie jako osobną usługę albo jako część manicure, [dodaj usługę](lesson:dich-vu) z jej prawdziwym czasem trwania, żeby klientki mogły same ją rezerwować. Program jest bezpłatny dla właścicieli salonów: [zobacz VaraaAi dla salonów](/business)." },
      ],
    },
  ],
  faq: [
    {
      q: "Jakie są najczęstsze kształty paznokci?",
      a: "Siedem, które widuje się najczęściej, to kwadrat, miękki kwadrat, okrągły, owal, migdał, balerina (zwana też trumną) i szpic. Różnią się tym, czy boki biegną prosto, czy zwężają się do środka, oraz tym, czy koniec jest prosty, zaokrąglony czy spiczasty.",
    },
    {
      q: "Jaki kształt paznokci jest najmocniejszy na naturalnej płytce?",
      a: "Okrągły, owal i miękki kwadrat to najpraktyczniejsze i najmocniejsze kształty na naturalnej płytce, bo koniec zachowuje dużo materiału i nie ma ostrych rogów, które mogłyby zahaczać. To ogólna tendencja i zawsze zależy od paznokci konkretnej klientki.",
    },
    {
      q: "Jaki kształt paznokci pasuje do krótkich palców?",
      a: "Owal lub migdał zwykle sprawia, że krótkie palce z szerokimi paznokciami wyglądają na dłuższe i smuklejsze. Kwadrat na szerokich paznokciach zwykle sprawia, że palce wyglądają na krótsze.",
    },
    {
      q: "Czy paznokcie balerina i trumna to to samo?",
      a: "Tak, to dwie nazwy tego samego kształtu. Boki zwężają się jak w migdale, a potem koniec jest spiłowany prosto jak czubek baletki. Kształt wymaga długości, więc zwykle robi się go na przedłużeniach.",
    },
    {
      q: "Czy cienkie, słabe paznokcie można spiłować w szpic?",
      a: "Nie jest to dobry pomysł. Spiczaste i długie kształty skupiają siłę na końcu, więc słabe paznokcie bardzo łatwo się łamią. Cienkie, miękkie lub rozwarstwiające się paznokcie wytrzymują dłużej krótkie i okrągłe lub owalne. Na długie migdały albo szpice użyj przedłużenia.",
    },
    {
      q: "Dlaczego nie wolno piłować boków paznokcia?",
      a: "Wały boczne podpierają paznokieć. Głębokie piłowanie kącików osłabia paznokieć, więc łatwo się łamie, a gdy rośnie, jego brzeg może wbić się w skórę i spowodować bolesny obrzęk. Boki mają biec prosto od punktów stresu, a kształt powstaje tylko na końcu.",
    },
  ],
  related: ["dua-form-mong", "noi-mong-form-hieu-dung", "cham-soc-mong-co-ban-hieu-dung", "gel-hieu-dung"],
};

export default article;
