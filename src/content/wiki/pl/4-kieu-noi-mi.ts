import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/4-kieu-noi-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "rodzaje-przedluzania-rzes",
  lesson: "4-kieu-noi-mi",
  category: "tips",
  title: "Rodzaje przedłużania rzęs: czym różnią się rzęsy klasyczne, hybrydowe, objętościowe i mega volume i które wybrać",
  metaTitle: "Rodzaje przedłużania rzęs: klasyczne, volume czy mega?",
  metaDescription:
    "Cztery rodzaje przedłużania rzęs na jednej twarzy: jak gęste są rzęsy klasyczne, hybrydowe, volume i mega, ile rzęs ma kępka, dla kogo który styl i dlaczego.",
  keyword: "rodzaje przedłużania rzęs",
  keywords: ["rzęsy klasyczne czy objętościowe", "jakie przedłużanie rzęs wybrać", "przedłużanie rzęs pierwszy raz", "najbardziej naturalne przedłużanie rzęs", "rzęsy hybrydowe dla kogo", "mega volume na wesele"],
  excerpt: "Rzęsy klasyczne, hybrydowe, objętościowe i mega volume: cztery rodzaje przedłużania rzęs obok siebie na tej samej twarzy, żebyś zobaczył(a), jak gęste są i który pasuje do ciebie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tu-van-chon-kieu-noi-mi-voi-anh-mau"),
    alt: "Uśmiechnięta blondynka w kremowym fotelu wskazuje zdjęcie oczu na tablecie, który trzyma stylistka rzęs podczas konsultacji",
  },
  takeaways: [
    "**Rzęsy klasyczne** to jedna sztuczna rzęsa na jedną naturalną: wyglądają naturalnie, jak tusz, i dobrze sprawdzają się na co dzień oraz przy pierwszym zabiegu.",
    "**Rzęsy hybrydowe** łączą pojedyncze rzęsy klasyczne z małymi kępkami volume: średnia gęstość z głębią, a żeby zauważyć przedłużanie, trzeba się dobrze przyjrzeć.",
    "**Volume** to kępka 3–6 ultracienkich rzęs na każdą naturalną rzęsę, a **mega volume** to kępki po 8–16 rzęs i głęboko czarna linia rzęs.",
    "Każdy styl wygląda dobrze i długo się trzyma tylko wtedy, gdy pasuje do twoich naturalnych rzęs. Przy cienkich lub rzadkich rzęsach lepiej zacząć od lżejszego efektu.",
    "Nie wiesz, co wybrać? Zanim zdecydujesz, daj stylistce obejrzeć swoje naturalne rzęsy, zamiast wybierać po zdjęciu z internetu.",
  ],
  intro: [
    "Rodzaje przedłużania rzęs, które znajdziesz w cenniku salonu, zwykle mają cztery nazwy: rzęsy klasyczne, hybrydowe, objętościowe (volume) i mega volume. Na tej samej twarzy dają cztery zupełnie różne efekty, od rzęs wyglądających jak po starannie nałożonym tuszu po gęstą czarną linię na imprezę. Główna różnica polega na tym, czy każda naturalna rzęsa dostaje jedną sztuczną rzęsę, czy kępkę kilku ultracienkich.",
    "Ten artykuł powstał na podstawie lekcji „4 style rzęs: klasyczne, hybrydowe, volume i mega na tej samej twarzy” z kursu Moja Beauty w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Po lekturze będziesz wiedzieć, jak gęsty jest każdy styl, na jaką okazję pasuje i jak powiedzieć stylistce, czego chcesz, zanim położysz się na leżance.",
  ],
  sections: [
    {
      id: "cztery-rodzaje-przedluzania-rzes-obok-siebie",
      title: "Cztery rodzaje przedłużania rzęs obok siebie",
      blocks: [
        { p: "Różnicę najłatwiej zobaczyć na jednej osobie w czterech zestawach. Twarz, światło i makijaż są te same, zmieniają się tylko rzęsy. W tabeli znajdziesz to, co warto zapamiętać." },
        {
          table: {
            head: ["Styl", "Każda naturalna rzęsa dostaje", "Efekt"],
            rows: [
              ["Rzęsy klasyczne", "Jedną sztuczną rzęsę", "Naturalny, każda rzęsa osobno"],
              ["Rzęsy hybrydowe", "Pojedynczą rzęsę lub małą kępkę, na zmianę", "Średnia gęstość z głębią"],
              ["Rzęsy objętościowe (volume)", "Kępkę 3–6 ultracienkich rzęs", "Gęsty, ciemny i miękki"],
              ["Mega volume", "Kępkę 8–16 ultracienkich rzęs", "Głęboka czerń, bardzo wyrazisty efekt"],
            ],
          },
        },
        { p: "Niezależnie od tego, ile rzęs ma kępka, jest ona przyklejona do **dokładnie jednej naturalnej rzęsy**. Żaden styl nie polega na tym, że jedna kępka obejmuje dwie czy trzy naturalne rzęsy naraz. Jeśli tak się dzieje, rzęsy są sklejone i ciągną się nawzajem podczas wzrostu." },
      ],
    },
    {
      id: "rzesy-klasyczne-naturalne-jak-po-tuszu",
      title: "Rzęsy klasyczne: naturalne, jak po tuszu",
      blocks: [
        { p: "Przy rzęsach klasycznych na jedną naturalną rzęsę przyklejana jest dokładnie jedna sztuczna. Twoje rzęsy stają się dłuższe i ciemniejsze, każda osobno, mniej więcej jak po starannie nałożonym tuszu. To styl na co dzień do pracy i bezpieczny wybór na pierwszy zabieg." },
        { img: { src: img("kieu-noi-mi-classic-tu-nhien-nhu-chuot-mascara"), alt: "Zbliżenie blondynki patrzącej lekko w dół, z delikatnym zestawem rzęs klasycznych, w którym rzęsy są rozdzielone i wyglądają jak świeżo pomalowane tuszem", caption: "Rzęsy klasyczne: jedna sztuczna rzęsa na jedną naturalną, jak tusz." } },
        { p: "Ponieważ każda naturalna rzęsa nosi tylko jedną sztuczną, gęstość rzęs klasycznych zależy od tego, ile masz naturalnych rzęs. Przy rzadkich naturalnych rzęsach efekt też jest rzadki i wtedy wiele osób przechodzi na rzęsy hybrydowe. O tym, jak wygląda ten styl od strony stylistki, przeczytasz w artykule [czym są rzęsy klasyczne 1:1](lesson:mi-classic-hieu-dung)." },
      ],
    },
    {
      id: "rzesy-hybrydowe-srednia-gestosc-po-ktorej-przedluzanie-widac",
      title: "Rzęsy hybrydowe: średnia gęstość, po której przedłużanie widać dopiero z bliska",
      blocks: [
        { p: "Rzęsy hybrydowe łączą pojedyncze rzęsy klasyczne z małymi kępkami volume ułożonymi pomiędzy nimi. Pojedyncze rzęsy dają wyrazistość, a małe kępki wypełniają luki, więc linia rzęs jest gęstsza niż przy klasyce, a jednocześnie miękka i głęboka. Osoba naprzeciwko musi dobrze się przyjrzeć, żeby zauważyć, że to przedłużanie." },
        { img: { src: img("kieu-noi-mi-hybrid-day-vua-co-chieu-sau"), alt: "Ta sama blondynka w perłowych kolczykach, lekko odwrócona bokiem, z średnio gęstymi, lekko teksturowanymi rzęsami hybrydowymi", caption: "Rzęsy hybrydowe: gęstsze niż klasyczne, a nadal naturalne." } },
        { p: "Ten styl często pasuje osobom, które mają rzadkie lub nierówno rosnące naturalne rzęsy, oraz tym, które przywykły do klasyki i chcą trochę więcej, ale bez przechodzenia na volume. Stylistka dobiera do każdej naturalnej rzęsy pojedynczą rzęsę albo małą kępkę w zależności od jej siły: mocne rzęsy dostają kępkę, cienkie pojedynczą rzęsę." },
        { img: { src: img("mi-hybrid-nhin-nghieng-soi-don-va-chum-nho"), alt: "Zamknięte oko klientki widziane z boku, linia rzęs hybrydowych z wyraźnymi pojedynczymi rzęsami pomiędzy drobnymi małymi kępkami", caption: "Z boku widać pojedyncze rzęsy i małe kępki ułożone na przemian." } },
      ],
    },
    {
      id: "volume-i-mega-volume-geste-ciemne-i-wyraziste",
      title: "Volume i mega volume: gęste, ciemne i wyraziste",
      blocks: [
        { h3: "Rzęsy objętościowe (volume)" },
        { p: "Przy volume każda naturalna rzęsa dostaje kępkę od trzech do sześciu ultracienkich rzęs. Efekt jest gęsty, ciemny i miękki, a oczy są tak wyraźnie podkreślone, że wiele osób przestaje robić kreskę eyelinerem. Rzęsy volume są dużo cieńsze od klasycznych, więc kępka z kilku rzęs może ważyć tyle co jedna gruba rzęsa klasyczna." },
        { img: { src: img("kieu-noi-mi-volume-day-mem"), alt: "Blondynka z gęstymi, ciemnymi i miękkimi rzęsami volume, z wzrokiem skierowanym lekko w dół, w studiu z fioletowymi zasłonami", caption: "Volume: gęsto i miękko, wyraziste oczy bez kreski." } },
        { img: { src: img("lop-mi-volume-day-deu-nhin-gan"), alt: "Zbliżenie zamkniętego oka klientki na białym płatku, linia rzęs volume równomiernie gęsta i ciemna od wewnętrznego do zewnętrznego kącika" } },
        { h3: "Mega volume" },
        { p: "Mega volume idzie o krok dalej: każda kępka ma od ośmiu do szesnastu ultracienkich rzęs. Linia rzęs jest głęboko czarna i bardzo wyrazista, dobra na imprezy i sesje zdjęciowe. Im więcej rzęs w kępce, tym muszą być cieńsze, a podstawa węższa, dlatego ten styl wymaga bardzo doświadczonej stylistki i mocnych naturalnych rzęs." },
        { img: { src: img("kieu-noi-mi-mega-volume-dam-noi-bat"), alt: "Blondynka patrząca prosto przed siebie, z głęboko czarnymi rzęsami mega volume, które dają bardzo wyrazistą linię rzęs", caption: "Mega volume: głęboko czarna linia na imprezę i do zdjęć." } },
        { img: { src: img("bo-mi-mega-volume-nhin-gan-tren-mat-nham"), alt: "Zbliżenie gęstej, czarnej linii rzęs mega volume na zamkniętym oku klientki, biały płatek zasłania dolne rzęsy" } },
      ],
    },
    {
      id: "jakie-przedluzanie-rzes-wybrac-dobierz-je-do-okazji-i-do-swo",
      title: "Jakie przedłużanie rzęs wybrać? Dobierz je do okazji i do swoich naturalnych rzęs",
      blocks: [
        { p: "Lekcja podsumowuje to jednym zdaniem: klasyka dla naturalnego efektu, hybryda dla lekkiej gęstości, volume dla dramatycznego wyglądu, a mega na imprezę. To wybór według okazji. Jest jeszcze drugi element, na który stylistka zawsze patrzy: ile udźwigną twoje naturalne rzęsy." },
        {
          table: {
            head: ["Chcesz", "Zwykle wybiera się"],
            rows: [
              ["Do pracy, jakby rzęsy były twoje", "Rzęsy klasyczne"],
              ["Pierwszy zestaw", "Rzęsy klasyczne, a przy rzadkich rzęsach hybrydowe"],
              ["Trochę gęściej, ale nadal miękko", "Rzęsy hybrydowe"],
              ["Wyraziste oczy bez eyelinera", "Rzęsy volume"],
              ["Impreza, wesele, sesja zdjęciowa", "Mega volume"],
            ],
          },
        },
        { p: "To, ile może unieść naturalna rzęsa, się nie zmienia. Długie, mocne rzęsy zniosą kępki z większą liczbą rzęs. Cienkie, krótkie lub rzadkie rzęsy, a także takie, wśród których jest dużo młodych, potrzebują kępek z mniejszą liczbą rzęs, cieńszych i krótszych. Zbyt ciężki zestaw obciąża naturalną rzęsę, korzeń jest przeciążony i rzęsa może wypaść przedwcześnie. Więcej o tym piszemy w artykule [czy przedłużanie rzęs niszczy naturalne rzęsy](lesson:noi-mi-co-hai-mi-that)." },
        { note: "Warto przynieść do salonu zdjęcie inspiracji, ale pozwól stylistce szczerze powiedzieć, czy pasuje do twoich oczu i naturalnych rzęs. Uważna stylistka zaproponuje na pierwszy raz coś lżejszego, jeśli twoje rzęsy są słabe, i będzie budować efekt podczas kolejnych wizyt, gdy rzęsy przywykną.", kind: "tip", title: "Gdy przynosisz zdjęcie inspiracji" },
        { p: "Styl to tylko połowa sprawy. Skręt (C, CC, D lub L) decyduje o tym, jak rzęsy układają się na kształcie twojego oka. Dalszy ciąg znajdziesz w lekcji [skręt rzęs dopasowany do kształtu oka](lesson:do-cong-theo-mat)." },
      ],
    },
    {
      id: "kazdy-styl-wymaga-takich-samych-uzupelnien-i-pielegnacji",
      title: "Każdy styl wymaga takich samych uzupełnień i pielęgnacji",
      blocks: [
        { p: "Przedłużone rzęsy trzymają się naturalnych, więc gdy naturalna rzęsa wypada pod koniec swojego cyklu, razem z nią odchodzi sztuczna. Przy wszystkich czterech stylach uzupełnianie rzęs jest zwykle potrzebne po dwóch–trzech tygodniach. Przy mega stylistki zwykle już na konsultacji uprzedzają, że zestaw wymaga regularnych uzupełnień: gdy naturalne rzęsy odrastają, ciężkie kępki łatwo się skręcają, a odrośnięte są usuwane podczas uzupełniania." },
        { p: "W domu pielęgnacja jest taka sama przy każdym stylu: nie trzyj oczu, nie wyrywaj rzęs, unikaj tłustych kosmetyków wokół oczu i codziennie delikatnie szczotkuj rzęsy. Szczegóły znajdziesz w artykule [pielęgnacja rzęs po przedłużaniu lub liftingu](lesson:cham-soc-sau-lam-mi)." },
        { p: "Jeśli jesteś w Helsinkach i chcesz, żeby ktoś obejrzał twoje rzęsy na żywo, zapytaj w Moja Beauty. Wizyty rezerwuje się w VaraaAi przez [stronę rezerwacji Moja Beauty](/b/moja-beauty). Wybierasz usługę, wybierasz termin i gotowe." },
      ],
    },
  ],
  faq: [
    {
      q: "Czym różnią się rzęsy klasyczne od objętościowych?",
      a: "Przy rzęsach klasycznych na jedną naturalną rzęsę przyklejana jest jedna sztuczna, co daje naturalny efekt jak po tuszu. Przy volume każda naturalna rzęsa dostaje kępkę od trzech do sześciu ultracienkich rzęs, więc efekt jest dużo gęstszy, ciemniejszy i miększy.",
    },
    {
      q: "Jakie przedłużanie rzęs wybrać na pierwszy raz?",
      a: "Rzęsy klasyczne to bezpieczny wybór na pierwszy zabieg, bo wyglądają naturalnie i są lekkie. Jeśli twoje naturalne rzęsy są rzadkie lub nierówne, stylistka może zaproponować rzęsy hybrydowe, żeby linia rzęs była gęstsza, a nadal miękka.",
    },
    {
      q: "Czym są rzęsy hybrydowe?",
      a: "Rzęsy hybrydowe to połączenie pojedynczych rzęs klasycznych z małymi kępkami volume na tym samym oku. Każda naturalna rzęsa nadal nosi tylko jedną rzecz, czyli pojedynczą sztuczną rzęsę albo jedną małą kępkę, a linia rzęs ma średnią gęstość z głębią.",
    },
    {
      q: "Czy rzęsy mega volume są ciężkie i niszczą rzęsy?",
      a: "Przy mega volume kępki mają od ośmiu do szesnastu bardzo cienkich rzęs, więc ten styl pasuje tylko do długich, mocnych naturalnych rzęs. Na cienkich lub rzadkich rzęsach zbyt ciężka kępka może ściągać naturalną rzęsę w dół i sprawić, że wypadnie przedwcześnie, dlatego stylistki często robią lżejszą wersję.",
    },
    {
      q: "Które przedłużanie rzęs wygląda najbardziej naturalnie?",
      a: "Najbardziej naturalnie wyglądają rzęsy klasyczne, bo każda naturalna rzęsa nosi tylko jedną sztuczną, a rzęsy pozostają rozdzielone. Zaraz po nich są rzęsy hybrydowe: trochę gęstsze, ale żeby zauważyć przedłużanie, trzeba się dobrze przyjrzeć.",
    },
    {
      q: "Co ile trzeba uzupełniać przedłużone rzęsy?",
      a: "Zwykle co dwa–trzy tygodnie, niezależnie od tego, który z czterech stylów nosisz. Do tego czasu część sztucznych rzęs wypada razem z naturalnymi i zaczynają pojawiać się luki.",
    },
  ],
  related: ["do-cong-theo-mat", "noi-mi-vs-uon-mi", "noi-mi-co-hai-mi-that", "mi-volume-hieu-dung"],
};

export default article;
