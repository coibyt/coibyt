import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-tao-kieu-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "fryzura-meska-do-ksztaltu-twarzy",
  lesson: "cat-nam-tao-kieu-hieu-dung",
  category: "hair",
  title: "Fryzura męska do kształtu twarzy: przedziałek z boku czy french crop, pomada czy pasta matowa",
  metaTitle: "Fryzura męska do kształtu twarzy: przedziałek czy crop",
  metaDescription:
    "Fryzura męska do kształtu twarzy, gęstości, wirów i porannej rutyny: przedziałek z boku czy french crop, hard part, pomada, pasta matowa i spray z solą morską.",
  keyword: "fryzura męska do kształtu twarzy",
  keywords: [
    "fryzura męska do twarzy owalnej",
    "fryzura męska do okrągłej twarzy",
    "fryzura męska do długiej twarzy",
    "french crop zakola",
    "pomada do włosów męska matowa",
    "pomada do włosów męska wodna",
    "co to jest hard part",
  ],
  excerpt: "Fryzura, która świetnie wygląda na zdjęciu, nie zawsze będzie świetnie wyglądać na kliencie. Jak wybrać między fryzurą na bok a cropem według twarzy, włosów i stylu życia klienta.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("kieu-toc-nam-re-ngoi-lech-side-part"),
    alt: "Klient w skórzanym fotelu barberskim z fryzurą na bok: wyraźny przedziałek, góra zaczesana błyszcząco na jedną stronę i krótkie boki",
  },
  takeaways: [
    "**Fryzura na bok z przedziałkiem** wygląda elegancko, ale wymaga każdego ranka suszarki i odrobiny produktu. **Crop** jest bardzo łatwy w pielęgnacji: osusz ręcznikiem i wetrzyj odrobinę matowego produktu.",
    "Okrągła twarz zyskuje na odrobinie wysokości na górze; długiej twarzy nie należy podnosić zbyt wysoko. To wskazówka zawodowa, nie reguła.",
    "Włosy przerzedzające się z przodu zwykle lepiej pasują do cropa niż do przedziałka, bo włosy przepchnięte do przodu zakrywają przerzedzone miejsce.",
    "Przedziałek rób w **naturalnym przedziałku**: zwilż włosy, zaczesz do tyłu, przepchnij górę do przodu i zobacz, gdzie się rozdzielają.",
    "Pasta matowa albo glinka daje teksturę bez połysku; pomada daje połysk i schludne wykończenie; cienkie włosy wymagają lekkiego utrwalenia.",
  ],
  intro: [
    "Fryzura męska do kształtu twarzy to wybór, który barber robi, zanim sięgnie po nożyczki, i właśnie tu psuje się wiele cięć, nawet jeśli technika jest poprawna. To samo cięcie albo pasuje, albo nie, zależnie od dopasowania właściwego stylu do właściwej osoby. Fryzura, która świetnie wygląda na zdjęciu, nie musi świetnie wyglądać na kliencie siedzącym przed lustrem.",
    "Artykuł opiera się na lekcji VaraaAi Academy „Męskie fryzury: zrozum je, żeby pasowały do twarzy” z kursu Fryzjerstwo. Skupia się na dwóch stylach, o które klienci często proszą: klasycznej fryzurze na bok z przedziałkiem i cropie (french crop). Po jego przeczytaniu zaproponujesz styl pasujący do twarzy, włosów i stylu życia klienta, dobierzesz produkt do stylizacji i nauczysz klienta robić to w domu. Samo cięcie krok po kroku opisuje artykuł [fryzura męska na bok z przedziałkiem i french crop](lesson:cat-nam-tao-kieu).",
  ],
  sections: [
    {
      id: "co-to-jest-fryzura-na-bok-z-przedzialkiem-i-french-crop",
      title: "Co to jest fryzura na bok z przedziałkiem i french crop",
      blocks: [
        {
          table: {
            head: ["Styl", "Co to jest", "Każdego ranka"],
            rows: [
              ["Fryzura na bok z przedziałkiem", "Dłuższa góra, najdłuższa z przodu, zaczesana na bok z wyraźnym przedziałkiem. Krótkie boki, w tapera lub fade", "Wymaga suszarki i odrobiny produktu"],
              ["Crop (french crop)", "Krótka teksturowana góra przepchnięta do przodu, z krótką grzywką na czole. Boki zwykle w fade", "Po umyciu osusz ręcznikiem i wetrzyj odrobinę matowego produktu"],
            ],
          },
        },
        { p: "Fryzura na bok wygląda elegancko i pasuje do biura i uroczystości. Crop pasuje zapracowanym i osobom uprawiającym sport. Różnica w pielęgnacji jest tak samo ważna jak różnica w kształcie i trzeba o niej powiedzieć klientowi od początku." },
        { img: { src: img("kieu-toc-french-crop-mai-ngan-hai-ben-fade"), alt: "Młody mężczyzna z popielatoblond włosami w french crop: krótka góra przepchnięta do przodu, krótka grzywka na czole i fade na bokach", caption: "French crop: krótka teksturowana góra, krótka grzywka na czole i fade na bokach." } },
        { h3: "Soft part i hard part" },
        { p: "Przedziałek w fryzurze na bok bywa dwojaki. **Soft part** to po prostu miejsce, w którym włosy rozdzielają się naturalnie. **Hard part** to cienka linia wygolona wzdłuż przedziałka. Hard part wygląda ostro, ale odrasta szczeciniasto, a klient nie może już zmienić strony. Ponieważ goli się go brzytwą, do hard part zawsze używa się jednorazowego ostrza, tak jak w lekcji [Narzędzia po każdym kliencie](lesson:ve-sinh-dung-cu)." },
        { h3: "Góra i boki muszą być zrównoważone" },
        { p: "Fryzura na bok przy zbyt krótkich bokach sprawia, że długa góra wygląda jak kapelusz osadzony na głowie. Crop z gęstymi bokami sprawia, że głowa wygląda na okrągłą i ciężką. Dlatego na konsultacji zawsze rozmawiaj o obu częściach razem: co dzieje się na górze, a co na bokach." },
        { img: { src: img("hai-ben-taper-nhe-cho-kieu-toc-nam-cong-so"), alt: "Mężczyzna z krótką brodą i falowanymi brązowymi włosami z profilu: boki lekko skrócone wokół ucha, dłuższa góra zaczesana do tyłu", caption: "Boki lekko skrócone, ale nadal z włosami: dyskretny wybór do fryzury na bok. O taperze i fade przeczytasz w artykule [co to jest fade](lesson:cat-nam-fade-hieu-dung)." } },
      ],
    },
    {
      id: "fryzura-meska-do-ksztaltu-twarzy-okraglej-dlugiej-i-kwadrato",
      title: "Fryzura męska do kształtu twarzy: okrągłej, długiej i kwadratowej",
      blocks: [
        { p: "Twarz to pierwsze, na co patrzy barber. Ogólna zasada: włosami przywracasz równowagę proporcji, dodajesz wysokość tam, gdzie jej brakuje, i zabierasz tam, gdzie jest jej za dużo." },
        {
          table: {
            head: ["Kształt twarzy", "Propozycja"],
            rows: [
              ["Okrągła twarz", "Dodaj odrobinę wysokości na górze. Fryzura na bok z pewną objętością sprawia, że twarz wydaje się dłuższa"],
              ["Długa twarz", "Nie podnoś włosów zbyt wysoko. Krótka grzywka, jak w cropie, sprawia, że twarz wydaje się krótsza"],
              ["Twarz kwadratowa lub owalna", "Pasuje większość stylów"],
              ["Duże lub lekko odstające uszy", "Nie skracaj zbyt mocno boków"],
            ],
          },
        },
        { note: "Propozycje dotyczące kształtu twarzy to wspólne doświadczenie zawodowe, nie reguły. Ostatecznie liczy się to, co podoba się klientowi, a zadaniem barbera jest szczerze powiedzieć, co widzi.", kind: "info", title: "Wskazówki, nie reguły" },
      ],
    },
    {
      id: "wybor-wedlug-wlosow-przerzedzenie-wiry-geste-i-falowane-wlos",
      title: "Wybór według włosów: przerzedzenie, wiry, gęste i falowane włosy",
      blocks: [
        { p: "Po twarzy przychodzi czas na włosy. Warto spojrzeć na cztery rzeczy, a każda przechyla wybór ku jednemu z dwóch stylów." },
        {
          ul: [
            "**Przerzedzenie z przodu.** Przy fryzurze na bok wzdłuż przedziałka może czasem prześwitywać skóra głowy. Crop przepycha włosy do przodu i zakrywa przerzedzone miejsca.",
            "**Wir na linii czoła.** Włosy sterczą tam do góry. Grzywka ścięta za krótko się nie położy. Czasem łatwiej uczesać włosy w kierunku wiru.",
            "**Gęste, sztywne, proste włosy.** Bardzo dobrze trzymają crop.",
            "**Lekko falowane włosy.** Nadają fryzurze na bok piękny ruch.",
          ],
        },
        { p: "Jak odczytać gęstość, strukturę i kierunek wzrostu, opisuje szczegółowo artykuł o [konsultacji włosów](lesson:toc-tu-van-chia-vung-hieu-dung)." },
      ],
    },
    {
      id: "trzy-pytania-o-poranki-klienta",
      title: "Trzy pytania o poranki klienta",
      blocks: [
        { p: "Fryzura żyje bardziej w domu klienta niż w salonie. Zanim zdecydujesz o stylu, zapytaj: ile minut rano masz na włosy, czy używasz suszarki, czy nosisz kask albo czapkę sportową?" },
        { img: { src: img("tho-tu-van-chon-kieu-toc-nam-truoc-guong"), alt: "Barber stoi obok klienta przy lustrze w mosiężnej ramie i jedną ręką unosi włosy na górze głowy, a klient gestem opisuje, czego chce", caption: "Konsultuj na suchych włosach: obejrzyj prawdziwe włosy, potem zapytaj o poranną rutynę." } },
        { p: "Bardzo częsta sytuacja: klient wybiera fryzurę na bok, która świetnie wygląda na zdjęciu, ale w domu nigdy nie używa suszarki. Po tygodniu włosy są płaskie i leżą w nieładzie, a klient uważa, że cięcie było złe. Zaproponuj styl, który klient naprawdę potrafi zrobić sam." },
      ],
    },
    {
      id: "techniki-stojace-za-stylem-ciecie-punktowe-teksturyzowanie-i",
      title: "Techniki stojące za stylem: cięcie punktowe, teksturyzowanie i naturalny przedziałek",
      blocks: [
        { h3: "Cięcie punktowe" },
        { p: "Zamiast ciąć prosto w linii, barber kieruje końcówki nożyczek prosto w końcówki włosów i robi małe nacięcia. Końce wychodzą miększe, z ruchem i bez twardej linii cięcia. Tekstura cropa bierze się właśnie z tej techniki." },
        { img: { src: img("cat-tia-dau-keo-tao-ket-cau-cho-toc-nam"), alt: "Barber trzyma między dwoma palcami sekcję włosów z góry głowy blond klienta i pod kątem kieruje końcówki nożyczek w końcówki włosów, robiąc nacięcia", caption: "Cięcie punktowe: końcówki nożyczek wchodzą w końce włosów zamiast ciąć prosto w poprzek." } },
        { h3: "Teksturyzowanie" },
        { p: "Teksturyzowanie zabiera ciężar tam, gdzie włosy są gęste. Przy cienkich, rzadkich włosach działaj ostrożnie, bo przesada sprawia, że włosy są płaskie i prześwituje skóra głowy. Nie teksturyzuj blisko cebulek wzdłuż przedziałka ani przy wirze: te krótkie włoski będą sterczeć prosto." },
        { h3: "Szukanie naturalnego przedziałka" },
        { p: "Przy fryzurze na bok barber nie wybiera miejsca przedziałka na oko. Zwilż włosy, zaczesz je wszystkie do tyłu, a potem delikatnie przepchnij górę do przodu dłonią. Włosy rozdzielają się same w jednym miejscu i to jest naturalny przedziałek klienta. Rozdziel tam, a włosy dobrze się ułożą i klient łatwo powtórzy to w domu. Jeśli klient od lat nosi przedziałek po jednej stronie, zapytaj go i zobacz, jak jego włosy przywykły się układać." },
      ],
    },
    {
      id: "pomada-czy-pasta-matowa-i-kiedy-uzyc-sprayu-z-sola-morska",
      title: "Pomada czy pasta matowa i kiedy użyć sprayu z solą morską",
      blocks: [
        { p: "Na półce jest mnóstwo nazw produktów, ale ogólnie dzielą się wzdłuż dwóch pytań: błyszczący czy matowy, mocne czy lekkie utrwalenie." },
        {
          table: {
            head: ["Produkt", "Co daje", "Pasuje do"],
            rows: [
              ["Pasta matowa albo glinka", "Teksturę, bez połysku", "Crop"],
              ["Pomada", "Połysk i schludny, utrwalony kształt. Wodne pomady łatwiej się zmywają", "Klasyczna fryzura na bok"],
              ["Spray z solą morską", "Objętość i chwyt. Stosowany przed suszeniem", "Włosy, które potrzebują więcej objętości"],
              ["Produkt o lekkim utrwaleniu", "Utrwalenie bez obciążania włosów", "Cienkie włosy"],
            ],
          },
        },
        { img: { src: img("pomade-sap-li-xit-muoi-bien-tao-kieu-toc-nam"), alt: "Na marmurowym blacie: puszka błyszczącej bursztynowej pomady, słoik szarej pasty matowej, dwie butelki ze sprayem bez etykiet i czarny grzebień", caption: "Od lewej: błyszcząca pomada, pasta matowa, butelki ze sprayem. Każdy produkt daje włosom inne wykończenie." } },
        { p: "Ciężkie produkty sprawiają, że cienkie włosy są płaskie, więc do cienkich włosów wystarczy spray z solą morską przed suszeniem i produkt o lekkim utrwaleniu. Czegokolwiek użyjesz, używaj niewiele: weź odrobinę na opuszek palca i równomiernie rozetrzyj między dłońmi, zanim nałożysz na włosy." },
        { note: "Produkty do stylizacji stosuj zgodnie z instrukcją producenta. Przed nałożeniem zapytaj, czy klient ma wrażliwą skórę głowy albo jakieś alergie. Zasady dotyczące produktów i narzędzi w salonach różnią się w zależności od kraju.", kind: "warn", title: "Zapytaj, zanim nałożysz" },
      ],
    },
    {
      id: "jak-nauczyc-klienta-ukladac-wlosy-w-domu",
      title: "Jak nauczyć klienta układać włosy w domu",
      blocks: [
        { p: "Fryzura jest skończona dopiero wtedy, gdy klient potrafi odtworzyć ją następnego ranka. Podczas układania opowiadaj mu o tym: w którą stronę suszyć, ile produktu wziąć, jak go wmasować. Powiedz też, czego unikać. Za dużo pasty sprawia, że włosy są tłuste i ciężkie. Fryzura na bok pozostawiona do naturalnego wyschnięcia zwykle opada z przodu płasko." },
        { img: { src: img("tho-vuot-san-pham-tao-kieu-len-toc-nam"), alt: "Barber przeczesuje dłonią produkt do stylizacji przez górę włosów klienta, przesuwając go do tyłu i lekko na bok" } },
        { note: "Podaj klientowi suszarkę albo pastę i pozwól mu spróbować raz, od razu na fotelu. Jeśli potrafi to zrobić sam, będzie zadowolony z cięcia przez cały miesiąc, nie tylko przez jeden dzień.", kind: "tip", title: "Z praktyki zawodowej" },
        { p: "W VaraaAi zapisz styl, stronę przedziałka i produkt używany przez klienta w [kartotece klientów](lesson:khach-hang). Jeśli salon sprzedaje pastę lub pomadę, zarządzasz nimi w [produktach i zamówieniach](lesson:san-pham-don-hang). Strzyżenie ze stylizacją powinno mieć w [menu usług](lesson:dich-vu) wystarczająco dużo czasu, żeby zostało miejsce na te kilka minut nauki." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaka fryzura męska jest najlepsza do okrągłej twarzy?",
      a: "Wspólne doświadczenie zawodowe mówi, że okrągła twarz zyskuje na odrobinie wysokości na górze. Fryzura na bok z pewną objętością sprawia, że twarz wydaje się dłuższa. To wskazówka, nie reguła, a gęstość włosów i nawyki stylizacyjne klienta liczą się tak samo.",
    },
    {
      q: "Jaka fryzura męska pasuje do długiej twarzy?",
      a: "Przy długiej twarzy nie podnoś włosów zbyt wysoko na górze. Krótka grzywka na czole, jak w cropie, pomaga sprawić, że twarz wydaje się krótsza.",
    },
    {
      q: "Co to jest fryzura na bok z przedziałkiem i czy trudno ją pielęgnować?",
      a: "Fryzura na bok to klasyczny styl z dłuższą górą, najdłuższą z przodu, zaczesaną na bok z wyraźnym przedziałkiem i bokami w tapera albo fade. Wygląda elegancko i pasuje do biura, ale wymaga suszarki i odrobiny produktu każdego ranka. Pozostawiona do naturalnego wyschnięcia, zwykle opada z przodu płasko.",
    },
    {
      q: "Co to jest french crop i komu pasuje?",
      a: "French crop ma krótką, teksturowaną górę przepchniętą do przodu z krótką grzywką na czole, zwykle z fade na bokach. Jest bardzo łatwy w pielęgnacji, więc pasuje zapracowanym i osobom uprawiającym sport. Dobrze też zakrywa włosy przerzedzające się z przodu.",
    },
    {
      q: "Czym różni się pomada od pasty matowej?",
      a: "Pomada daje połysk i schludny, utrwalony kształt i pasuje do klasycznej fryzury na bok; wodne pomady łatwiej się zmywają. Pasta matowa albo glinka daje teksturę bez połysku i pasuje do cropa. Obu używaj oszczędnie i najpierw równomiernie rozetrzyj między dłońmi.",
    },
    {
      q: "Jaki produkt do stylizacji sprawi, że cienkie męskie włosy będą wyglądać na gęstsze?",
      a: "Cienkim włosom odpowiada spray z solą morską nałożony przed suszeniem, dla objętości, razem z produktem o lekkim utrwaleniu. Ciężkie pasty albo dużo błyszczącej pomady sprawiają, że cienkie włosy są płaskie.",
    },
  ],
  related: ["cat-nam-tao-kieu", "cat-nam-fade-hieu-dung", "cat-nam-co-ban-hieu-dung", "say-tao-kieu-hieu-dung"],
};

export default article;
