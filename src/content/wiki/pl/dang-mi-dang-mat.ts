import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-mi-dang-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-dobrac-rzesy-do-ksztaltu-oka",
  lesson: "dang-mi-dang-mat",
  category: "tips",
  title: "Jak dobrać rzęsy do kształtu oka: Doll Eye, Squirrel, Cat Eye czy Wispy",
  metaTitle: "Jak dobrać rzęsy do kształtu oka? Od Doll Eye do Wispy",
  metaDescription:
    "Jaki styl rzęs do kształtu oka: Doll Eye na oczy z uniesionymi kącikami, Squirrel na opadające, Cat Eye na blisko osadzone, Wispy na szeroko rozstawione.",
  keyword: "jak dobrać rzęsy do kształtu oka",
  keywords: ["jakie rzęsy na opadającą powiekę", "jakie rzęsy wybrać do przedłużania", "przedłużanie rzęs na opadające oczy", "przedłużanie rzęs na oczy z uniesionymi kącikami", "rzęsy doll eye", "rzęsy squirrel"],
  excerpt: "Uniesione, opadające, blisko osadzone czy szeroko rozstawione: każdy kształt oka ma styl rzęs, który mu pochlebia. Naucz się rozpoznać swój kształt i zrozum, dlaczego każdy styl działa.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bon-dang-mat-xech-cup-gan-xa"),
    alt: "Cztery Europejki patrzące prosto przed siebie na jasnoliliowo-szarym tle: oczy z uniesionymi kącikami, opadającymi kącikami, blisko osadzone i szeroko rozstawione, każda z innym stylem przedłużonych rzęs",
  },
  takeaways: [
    "**Oczy z uniesionymi kącikami** pasują do **Doll Eye**: najdłuższe rzęsy są pośrodku, więc oczy wyglądają na okrąglejsze i bardziej otwarte, a zewnętrzny kącik łagodniej.",
    "**Oczy z opadającymi kącikami** pasują do **Squirrel**: najdłuższy punkt jest mniej więcej w dwóch trzecich drogi na zewnątrz, więc zewnętrzna część unosi się i nie jest ściągana w dół.",
    "**Oczy blisko osadzone** pasują do **Cat Eye**: rzęsy wydłużają się ku zewnętrznemu kącikowi, więc oczy wydają się bardziej oddalone od siebie.",
    "**Oczy szeroko rozstawione** pasują do **Wispy** z akcentem pośrodku i przy wewnętrznym kąciku, więc oczy wydają się bliżej siebie.",
    "O wyglądzie oczu decyduje, gdzie jest najdłuższa rzęsa. Stylistka i tak ogląda twoje naturalne rzęsy, zanim wybierze styl.",
  ],
  intro: [
    "Jak dobrać rzęsy do kształtu oka? To przede wszystkim kwestia tego, gdzie trafiają najdłuższe rzęsy. Przy tej samej gęstości i skręcie najdłuższy punkt pośrodku, w dwóch trzecich drogi na zewnątrz albo w zewnętrznym kąciku daje trzy zupełnie różne spojrzenia. Oczy z uniesionymi kącikami, opadającymi kącikami, blisko osadzone i szeroko rozstawione mają każde styl, który je równoważy.",
    "Ten artykuł powstał na podstawie lekcji „Jaki styl rzęs pasuje do kształtu oka: Doll Eye, Squirrel, Cat Eye, Wispy” z kursu „Moja Beauty: wybór stylu, bezpieczeństwo oraz pielęgnacja dłoni i stóp” w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Dowiesz się, jak rozpoznać swój kształt oka i dlaczego stylistka proponuje jeden styl zamiast innego.",
  ],
  sections: [
    {
      id: "jak-rozpoznac-ksztalt-oka",
      title: "Jak rozpoznać kształt oka",
      blocks: [
        { p: "Lekcja omawia dwie pary kształtów oka. Pierwsza dotyczy kąta zewnętrznego kącika, druga odległości między oczami. Możesz należeć do jednej grupy z każdej pary, na przykład mieć oczy z uniesionymi kącikami i szeroko rozstawione." },
        {
          ul: [
            "**Oczy z uniesionymi kącikami:** zewnętrzny kącik leży wyżej niż wewnętrzny, co daje lekko kocie spojrzenie.",
            "**Oczy z opadającymi kącikami:** zewnętrzny kącik leży niżej niż wewnętrzny, co daje łagodne, czasem senne spojrzenie.",
            "**Oczy blisko osadzone:** odstęp między oczami jest mniejszy niż szerokość jednego oka.",
            "**Oczy szeroko rozstawione:** odstęp między oczami jest większy niż szerokość jednego oka.",
          ],
        },
        { p: "Jeśli twoje wewnętrzne i zewnętrzne kąciki leżą mniej więcej na jednej linii, a odstęp między oczami to mniej więcej szerokość jednego oka, oczy są dość zrównoważone i pasuje do nich wiele stylów. Wtedy wybór sprowadza się do gustu: naturalnie czy mocniej." },
      ],
    },
    {
      id: "mapa-rzes-najdluzszy-punkt-zmienia-wszystko",
      title: "Mapa rzęs: najdłuższy punkt zmienia wszystko",
      blocks: [
        { p: "Stylistka rzęs dzieli linię rzęs na strefy od wewnętrznego do zewnętrznego kącika i dobiera długość dla każdej z nich. Taki plan nazywa się mapowaniem rzęs. Wzrok przyciąga miejsce z najdłuższymi rzęsami: najdłuższe pośrodku sprawiają, że oko wygląda na okrągłe, a najdłuższe na końcu, że wydłużone." },
        {
          table: {
            head: ["Styl", "Przykładowe długości od wewnętrznego do zewnętrznego kącika (mm)", "Najdłuższy punkt"],
            rows: [
              ["Doll Eye", "8 · 9 · 11 · 12 · 11 · 9 · 8", "Środek, tuż nad tęczówką"],
              ["Squirrel", "7 · 8 · 9 · 10 · 12 · 11 · 9", "Mniej więcej w dwóch trzecich drogi na zewnątrz"],
              ["Cat Eye", "7 · 8 · 9 · 10 · 11 · 12 · 13", "Zewnętrzny kącik"],
              ["Wispy", "9 · 12 · 10 · 12 · 9 · 10 · 8", "Dłuższe kępki w wewnętrznej połowie i pośrodku"],
            ],
          },
        },
        { note: "Te liczby to przykładowe mapy z filmu. Prawdziwe długości na twoich oczach zależą od tego, jak długie i mocne są twoje naturalne rzęsy, więc stylistka może wybrać krótsze. Stronę techniczną omawia artykuł [czym jest mapowanie rzęs](lesson:mi-mapping-hieu-dung).", kind: "info", title: "Tylko przykłady" },
      ],
    },
    {
      id: "cztery-ksztalty-oka-cztery-style-rzes",
      title: "Cztery kształty oka, cztery style rzęs",
      blocks: [
        { h3: "Oczy z uniesionymi kącikami: Doll Eye" },
        { p: "Doll Eye umieszcza najdłuższe rzęsy pośrodku i skraca je ku obu kącikom. Na oczach z uniesionymi kącikami przyciąga to uwagę do środka, więc oczy wyglądają na okrąglejsze i bardziej otwarte. Zewnętrzny kącik jest już uniesiony, więc nie potrzebuje dodatkowej długości, a całość wygląda łagodniej." },
        { img: { src: img("mat-xech-noi-mi-doll-eye"), alt: "Zbliżenie na szaroniebieskie oczy z lekko uniesionymi zewnętrznymi kącikami i rzęsami Doll Eye: najdłuższe pośrodku, krótsze przy obu kącikach", caption: "Doll Eye: najdłuższe pośrodku, dla okrąglejszych, bardziej otwartych oczu." } },
        { h3: "Oczy z opadającymi kącikami: Squirrel" },
        { p: "Squirrel umieszcza najdłuższy punkt mniej więcej w dwóch trzecich drogi od wewnętrznego kącika, a na samym końcu rzęsy są odrobinę krótsze. Dłuższe rzęsy unoszą zewnętrzną część oka. Ponieważ sam koniec jest krótszy, nic nie obciąża kącika, więc opadające oczy zostają uniesione, a nie ściągnięte jeszcze niżej." },
        { img: { src: img("mat-cup-noi-mi-squirrel"), alt: "Zbliżenie na brązowe oczy z lekko opadającymi zewnętrznymi kącikami i rzęsami Squirrel: najdłuższe w zewnętrznej części, krótsze na samym końcu", caption: "Squirrel: unosi zewnętrzną część oka i nie obciąża kącika." } },
        { note: "Do oczu z opadającymi kącikami zwykle nie pasuje Cat Eye. Najdłuższe, najcięższe rzęsy w zewnętrznym kąciku mogą go jeszcze bardziej ściągać w dół i sprawiać, że oczy wyglądają na zmęczone.", kind: "warn" },
        { h3: "Oczy blisko osadzone: Cat Eye" },
        { p: "Cat Eye zaczyna się krótko przy wewnętrznym kąciku i stopniowo się wydłuża, a najdłuższe rzęsy są w zewnętrznym kąciku. Akcent przesuwa się ku bokom twarzy, więc oczy wyglądają na bardziej oddalone od siebie i lepiej zrównoważone. Krótki wewnętrzny kącik dodatkowo otwiera przestrzeń między oczami." },
        { img: { src: img("mat-gan-nhau-noi-mi-cat-eye"), alt: "Zbliżenie na szaro-zielone, dość blisko osadzone oczy z rzęsami Cat Eye: krótkimi przy wewnętrznych kącikach i najdłuższymi przy zewnętrznych", caption: "Cat Eye: dłuższe ku zewnętrznemu kącikowi, poszerza spojrzenie." } },
        { h3: "Oczy szeroko rozstawione: Wispy z akcentem we wnętrzu oka" },
        { p: "Wispy łączy dłuższe, spiczaste rzęsy z krótszymi, dając fakturę i lekko piórkową linię. Przy oczach szeroko rozstawionych dłuższe kępki idą na środek i ku wewnętrznemu kącikowi, a zewnętrzny koniec zostaje krótki. Akcent przesuwa się do środka, więc oczy wydają się bliżej siebie, a twarz bardziej zrównoważona." },
        { img: { src: img("mat-xa-nhau-noi-mi-wispy"), alt: "Zbliżenie na zielone oczy piegowatej kobiety o szeroko rozstawionych oczach, z rzęsami Wispy: dłuższe kępki pośrodku i ku wewnętrznym kącikom", caption: "Wispy: dłuższe kępki pośrodku i przy wewnętrznym kąciku, krótkie na końcu." } },
      ],
    },
    {
      id: "gdy-stylistka-wybiera-inaczej",
      title: "Gdy stylistka wybiera inaczej",
      blocks: [
        { p: "Powyższe połączenia to ogólna tendencja wynikająca z doświadczenia w zawodzie. Stylistka może zmienić styl albo połączyć dwa, gdy:" },
        {
          ul: [
            "Twoje naturalne rzęsy są krótkie lub cienkie. Przedłużona rzęsa nie może być dużo dłuższa od rzęsy, na której siedzi, więc twoja mapa będzie krótsza niż w przykładach. Dlaczego tak jest, wyjaśnia artykuł [czy przedłużanie rzęs niszczy naturalne rzęsy](lesson:noi-mi-co-hai-mi-that).",
            "Masz powieki opadające lub jednopowiekowe oczy (monolid). Skręt liczy się tak samo jak długość; zobacz [skręt rzęs a kształt oka](lesson:do-cong-theo-mat).",
            "Nosisz okulary. Najdłuższe rzęsy muszą pozostać na tyle krótkie, żeby nie dotykały szkieł, jak w artykule [przedłużanie rzęs a okulary](lesson:mi-cho-nguoi-deo-kinh).",
            "Masz dwie cechy naraz, na przykład oczy z opadającymi kącikami i blisko osadzone. Stylistka decyduje wtedy, co jest ważniejsze: uniesienie kącika czy poszerzenie oczu.",
          ],
        },
        { p: "Twoje oczy rzadko też są identyczne, dlatego mapy dla lewego i prawego oka czasem się nieco różnią, żeby efekt wyglądał równo." },
      ],
    },
    {
      id: "nie-wiesz-jaki-masz-ksztalt-oka",
      title: "Nie wiesz, jaki masz kształt oka?",
      blocks: [
        { p: "Nie musisz decydować wcześniej. W Moja Beauty stylistka patrzy na twoje oczy, gdy siedzisz prosto i patrzysz przed siebie, pyta, czy wolisz naturalnie, czy mocno, a potem proponuje styl. Jeśli jeszcze wybierasz między rzęsami klasycznymi, hybrydowymi i objętościowymi, przeczytaj najpierw [rodzaje przedłużania rzęs](lesson:4-kieu-noi-mi)." },
        { p: "Gdy już wiesz, czego chcesz, [zarezerwuj wizytę w Moja Beauty](/b/moja-beauty) w VaraaAi: wybierz usługę, wybierz termin i gotowe." },
      ],
    },
  ],
  howTo: {
    title: "Sprawdź swój kształt oka w lustrze",
    id: "sprawdz-swoj-ksztalt-oka-w-lustrze",
    after: "jak-rozpoznac-ksztalt-oka",
    lead: "Cztery szybkie kroki, do których potrzebujesz tylko lustra i długopisu.",
    supplies: ["Lustro na wysokości oczu", "Światło dzienne", "Długopis lub prosta linijka"],
    steps: [
      { name: "Spójrz prosto w lustro", text: "Stań lub usiądź prosto z rozluźnionymi, otwartymi oczami i bez mocnego makijażu oczu, żeby widzieć ich kontur." },
      { name: "Porównaj kąciki wewnętrzne i zewnętrzne", text: "Przyłóż długopis poziomo tak, żeby dotykał obu wewnętrznych kącików. Jeśli zewnętrzne kąciki leżą nad długopisem, oczy mają kąciki uniesione; jeśli pod nim, opadające." },
      { name: "Porównaj odstęp między oczami", text: "Oszacuj odległość między wewnętrznymi kącikami. Mniejsza niż jedno oko oznacza oczy blisko osadzone, większa szeroko rozstawione." },
      { name: "Zrób zdjęcie", text: "Zrób zdjęcie na wprost, patrząc w obiektyw, i przynieś je na konsultację. Stylistka potwierdzi to na miejscu." },
    ],
  },
  faq: [
    {
      q: "Jakie rzęsy pasują do oczu z opadającymi kącikami?",
      a: "Do oczu z opadającymi kącikami zwykle pasuje styl Squirrel: najdłuższe rzęsy są mniej więcej w dwóch trzecich drogi na zewnątrz, a na samym końcu odrobinę krótsze. Zewnętrzna część oka unosi się i kącik nie jest ściągany w dół.",
    },
    {
      q: "Jaki styl rzęs pasuje do oczu z uniesionymi kącikami?",
      a: "Do oczu z uniesionymi kącikami pasuje Doll Eye z najdłuższymi rzęsami pośrodku. Oczy wyglądają na okrąglejsze i bardziej otwarte, a zewnętrzny kącik łagodniej.",
    },
    {
      q: "Czym różnią się rzęsy Doll Eye i Cat Eye?",
      a: "Doll Eye jest najdłuższy pośrodku, więc oczy wyglądają na okrągłe i duże. Cat Eye jest krótki przy wewnętrznym kąciku i najdłuższy przy zewnętrznym, więc oczy wyglądają na dłuższe i bardziej oddalone od siebie.",
    },
    {
      q: "Czym są rzęsy wispy?",
      a: "W stylu wispy dłuższe kępki są wmieszane między krótsze rzęsy, co daje fakturę. Przy oczach szeroko rozstawionych kępki idą na środek i ku wewnętrznemu kącikowi, przez co oczy wydają się bliżej siebie.",
    },
    {
      q: "Jaki styl rzęs jest najlepszy do oczu blisko osadzonych?",
      a: "Zwykle najlepiej sprawdza się Cat Eye: krótki przy wewnętrznym kąciku i stopniowo dłuższy ku zewnętrznemu, co przesuwa akcent na zewnątrz, więc oczy wydają się bardziej oddalone od siebie.",
    },
    {
      q: "Co zrobić, jeśli nie wiem, jaki mam kształt oka?",
      a: "Sprawdź go w lustrze z długopisem albo pozwól stylistce spojrzeć na twoje oczy po przyjściu. W Moja Beauty stylistka przed rozpoczęciem omawia z tobą kształt oka i styl rzęs.",
    },
  ],
  related: ["do-cong-theo-mat", "4-kieu-noi-mi", "mi-mapping-hieu-dung", "mi-cho-nguoi-deo-kinh"],
};

export default article;
