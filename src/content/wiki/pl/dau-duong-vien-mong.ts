import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dau-duong-vien-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "oliwka-do-skorek",
  lesson: "dau-duong-vien-mong",
  category: "tips",
  title: "Oliwka do skórek: 4 twierdzenia prawda czy fałsz i jak jej używać codziennie",
  metaTitle: "Oliwka do skórek: prawda czy fałsz i jak jej używać",
  metaDescription:
    "Czy hybryda potrzebuje oliwki do skórek, jak często jej używać, skąd zadziory na suchych skórkach i jak nakładać ją co wieczór, by manicure wyglądał świeżo.",
  keyword: "oliwka do skórek",
  keywords: ["jak używać oliwki do skórek", "oliwka do skórek przy hybrydzie", "jak często stosować oliwkę do skórek", "zadziory przy paznokciach", "suche skórki zimą", "jak działa oliwka do skórek"],
  excerpt: "Mała buteleczka, którą większość osób pomija. Cztery twierdzenia o oliwce do skórek w formie prawda czy fałsz, jak ją nakładać co wieczór i dlaczego miękkie skórki sprawiają, że manicure dłużej wygląda świeżo.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("giot-dau-duong-nho-len-vien-mong"),
    alt: "Złota kropla oliwki do skórek spada ze szklanej pipetki na skórkę paznokcia pokrytego liliowym lakierem hybrydowym, na tle miękkiej lawendowej tkaniny",
  },
  takeaways: [
    "Oliwka do skórek pielęgnuje **skórę wokół paznokcia**, więc potrzebujesz jej niezależnie od tego, czy nosisz hybrydę, zwykły lakier, czy masz paznokcie bez koloru.",
    "Używaj jej **codziennie**, żeby zobaczyć różnicę. Raz w tygodniu to za mało. Najłatwiej wyrobić nawyk tuż przed snem.",
    "Suche skórki pękają i się łuszczą, tworząc **zadziory**, zwłaszcza zimą.",
    "Miękkie, zadbane skórki sprawiają, że manicure wygląda schludnie, gdy paznokcie odrastają.",
  ],
  intro: [
    "Oliwka do skórek to najmniejsza buteleczka na stoliku do paznokci i ta, o której najczęściej się zapomina. Wiele osób zakłada, że hybryda jej nie potrzebuje albo że wystarczy czasem kropla. Tymczasem to skóra wokół paznokcia decyduje o tym, czy manicure po kilku tygodniach nadal wygląda schludnie, czy zaczyna wyglądać na zaniedbany.",
    "Ten artykuł powstał na podstawie lekcji „Oliwka do skórek: mała buteleczka, którą większość osób pomija” z kursu „Moja Beauty: wybór stylów, bezpieczeństwo oraz pielęgnacja dłoni i stóp” w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Lekcja to szybki quiz prawda czy fałsz. Tutaj każde twierdzenie jest wyjaśnione dokładniej, razem z tym, jak prawidłowo nakładać oliwkę.",
  ],
  sections: [
    {
      id: "czym-jest-oliwka-do-skorek",
      title: "Czym jest oliwka do skórek",
      blocks: [
        { p: "Oliwka do skórek to lekki olejek, zwykle sprzedawany w małej buteleczce z pipetką lub pędzelkiem albo w pisaku. Nakłada się ją na skórę u nasady paznokcia i wzdłuż jego boków, gdzie skóra jest najcieńsza i wysycha najszybciej." },
        { p: "Ta skóra codziennie ma do czynienia z wodą, mydłem, płynem do dezynfekcji rąk, zimnym wiatrem i suchym powietrzem w pomieszczeniach. Olejek utrzymuje ją miękką i mniej suchą, więc nie pęka i nie łuszczy się w małe naderwania." },
        { img: { src: img("nho-dau-duong-len-mong-gel"), alt: "Dłoń z liliowymi paznokciami hybrydowymi spoczywająca na lawendowym ręczniku, a druga dłoń nakłada pipetką oliwkę do skórek u nasady paznokcia", caption: "Jedna kropla na paznokieć, dokładnie na linii skórek." } },
        { note: "Oliwki do skórek mają różne składy, czasem zawierają oleje z orzechów. Jeśli jesteś uczulony(-a) na jakiekolwiek orzechy, przeczytaj skład przed zakupem.", kind: "info", title: "Sprawdź skład" },
      ],
    },
    {
      id: "4-twierdzenia-o-oliwce-do-skorek-prawda-czy-falsz",
      title: "4 twierdzenia o oliwce do skórek: prawda czy fałsz",
      blocks: [
        { h3: "1. „Hybryda nie potrzebuje oliwki do skórek.” Fałsz" },
        { p: "Olejek pielęgnuje skórę wokół paznokci, a nie hybrydę. Niezależnie od tego, czy nosisz hybrydę, zwykły lakier, przedłużone paznokcie, czy nic, ta skóra wysycha tak samo. Przy hybrydzie sucha skóra odchodząca tuż przy krawędzi żelu jest bardzo widoczna i kusi, żeby ją odrywać lub obgryzać. Dlaczego to zły pomysł, wyjaśnia artykuł [co się dzieje, gdy zrywasz hybrydę](lesson:tu-cay-son-gel)." },
        { h3: "2. „Oliwka raz w tygodniu wystarcza.” Fałsz" },
        { p: "Skóra wokół paznokci traci wilgoć codziennie, za każdym razem, gdy myjesz ręce. Raz w tygodniu ledwo to nadrabia. Różnicę widać przy codziennym stosowaniu, a najłatwiej robić to tuż przed snem, gdy ręce przez wiele godzin nie mają kontaktu z wodą." },
        { img: { src: img("thoa-dau-duong-truoc-khi-ngu"), alt: "Kobieta siedząca wieczorem w łóżku wmasowuje oliwkę do skórek w opuszki palców, na szafce nocnej mała brązowa buteleczka olejku, książka i lampka", caption: "Trzymaj buteleczkę przy łóżku: widząc ją co wieczór, łatwiej o niej pamiętać." } },
        { h3: "3. „Suche skórki łatwo dają zadziory.” Prawda" },
        { p: "Sucha skóra traci elastyczność, więc pęka i łuszczy się w małe paski przy krawędzi paznokcia: to zadziory. Najczęściej zdarza się to zimą, gdy na zewnątrz jest zimne powietrze, a w pomieszczeniach suche, ogrzewane. Kilka dodatkowych zimowych nawyków znajdziesz w artykule [jak zimą chronić rzęsy i paznokcie przed wysychaniem](lesson:mi-mong-mua-dong)." },
        { img: { src: img("da-vien-mong-kho-co-xuoc-mang-ro"), alt: "Zbliżenie opuszka palca z paznokciem bez koloru, suchą, lekko łuszczącą się skórą wokół i małym zadziorem z boku", caption: "Sucha, łuszcząca się skóra wokół paznokcia i zadzior z boku." } },
        { h3: "4. „Miękkie skórki sprawiają, że manicure dłużej wygląda świeżo.” Prawda" },
        { p: "Po kilku tygodniach paznokieć odrasta i przy nasadzie zostaje mała przerwa. Jeśli skóra wokół jest miękka i zadbana, manicure nadal wygląda schludnie. Jeśli jest sucha, łuszcząca się i naderwana, ten sam manicure wygląda na dużo starszy, choć sama hybryda jest w porządku." },
        { img: { src: img("vien-da-mem-gon-khi-mong-gel-moc-ra"), alt: "Dłoń z nude manicure hybrydowym sprzed kilku tygodni, z niewielkim odrostem przy nasadzie, ale z miękkimi, gładkimi i zadbanymi skórkami", caption: "Trochę odrostu, ale miękkie skórki sprawiają, że całość wygląda schludnie." } },
      ],
    },
    {
      id: "zadziory-co-robic-a-czego-nie",
      title: "Zadziory: co robić, a czego nie",
      blocks: [
        { p: "Gdy zadzior już się pojawi, to, jak się z nim obejdziesz, decyduje o tym, czy ładnie się zagoi, czy zamieni w rozdarcie:" },
        {
          ul: [
            "**Nie odrywaj go i nie obgryzaj.** Odrywanie zwykle rozrywa głębiej, w zdrową skórę.",
            "**Odetnij go tuż przy nasadzie** czystymi cążkami do skórek, a potem nałóż olejek lub krem do rąk.",
            "**Stosuj olejek co wieczór**, żeby nowe miejsca nie wyschły i się nie łuszczyły.",
            "**Zakładaj rękawiczki** do zmywania, sprzątania i wychodzenia na mróz.",
          ],
        },
        { note: "Jeśli skóra wokół paznokcia jest zaczerwieniona, opuchnięta, ciepła lub bolesna, pojawia się ropa albo nie poprawia się w ciągu kilku dni, to nie jest już zwykłe przesuszenie. Zgłoś się do lekarza i przełóż wizytę na paznokcie, aż skóra się zagoi.", kind: "warn", title: "Kiedy iść do lekarza" },
        { p: "W salonie skórki są porządkowane przy każdym manicure, a metoda różni się w zależności od techniki, co opisuje artykuł [manicure rosyjski czy klasyczny](lesson:russian-vs-classic). Oliwka w domu sprawia, że ten efekt dobrze wygląda aż do następnej wizyty." },
      ],
    },
    {
      id: "jak-utrzymac-ladne-paznokcie-do-nastepnego-uzupelnienia",
      title: "Jak utrzymać ładne paznokcie do następnego uzupełnienia",
      blocks: [
        { p: "Oliwka do skórek to jeden z kilku drobnych nawyków, które pomagają hybrydzie dłużej się trzymać. Nawyki, które działają odwrotnie, opisuje artykuł [5 nawyków, przez które hybryda odchodzi](lesson:5-thoi-quen-gel-bong). Jeśli zastanawiasz się, czy paznokcie potrzebują przerwy między manicure hybrydowymi, przeczytaj [czy paznokcie muszą oddychać](lesson:mong-co-can-tho)." },
        { p: "Możesz zapytać stylistki w Moja Beauty, jaki olejek pasuje do twojej skóry. [Zarezerwuj wizytę w Moja Beauty](/b/moja-beauty) przez VaraaAi: wybierasz usługę, wybierasz termin i gotowe." },
      ],
    },
  ],
  howTo: {
    title: "Jak codziennie używać oliwki do skórek",
    id: "jak-codziennie-uzywac-oliwki-do-skorek",
    lead: "To zajmuje mniej niż minutę i najlepiej działa jako regularny wieczorny nawyk.",
    supplies: ["Oliwka do skórek (z pipetką, pędzelkiem lub w pisaku)", "Krem do rąk (opcjonalnie)"],
    steps: [
      { name: "Zacznij od czystych, suchych rąk", text: "Umyj ręce i dobrze je osusz. Olejek rozprowadza się równiej na suchej skórze." },
      { name: "Jedna kropla na paznokieć", text: "Nałóż małą kroplę na skórkę przy nasadzie każdego paznokcia. Nie potrzeba dużo, nadmiar olejku tylko sprawia, że ręce stają się śliskie." },
      { name: "Wmasuj", text: "Delikatnie masuj kciukiem małymi kółkami wokół nasady i wzdłuż obu boków paznokcia, aż większość olejku się wchłonie." },
      { name: "Zabezpiecz kremem, jeśli chcesz", text: "Gdy olejek się wchłonie, nałóż cienką warstwę kremu do rąk, zwłaszcza zimą." },
      { name: "Powtarzaj co wieczór", text: "Trzymaj buteleczkę przy łóżku, żeby o niej pamiętać. W ciągu dnia dodaj kroplę po umyciu rąk, jeśli skóra jest sucha." },
    ],
    after: "4-twierdzenia-o-oliwce-do-skorek-prawda-czy-falsz",
  },
  faq: [
    {
      q: "Czy hybryda potrzebuje oliwki do skórek?",
      a: "Tak. Oliwka do skórek pielęgnuje skórę wokół paznokcia, a nie hybrydę, więc ta skóra jej potrzebuje niezależnie od tego, czy nosisz hybrydę.",
    },
    {
      q: "Jak często stosować oliwkę do skórek?",
      a: "Najlepiej codziennie. Raz w tygodniu daje niewielką różnicę. Najłatwiej wyrobić nawyk nakładania jej tuż przed snem.",
    },
    {
      q: "Dlaczego zimą mam więcej zadziorów?",
      a: "Zimne powietrze na zewnątrz i suche powietrze w pomieszczeniach odbierają wilgoć skórze wokół paznokci. Sucha skóra pęka i się łuszczy na brzegach, co powoduje zadziory. Olejek co wieczór i rękawiczki pomagają to opanować.",
    },
    {
      q: "Czy oliwka do skórek sprawia, że hybryda odchodzi?",
      a: "Olejek nakładany codziennie na skórę wokół paznokci nie jest przyczyną odchodzenia gotowej hybrydy. W dniu wizyty jednak pomiń olejek przed przyjściem, bo stylistka potrzebuje paznokcia bez tłuszczu, żeby nowy żel dobrze się związał.",
    },
    {
      q: "Czy zadzior trzeba odciąć, czy oderwać?",
      a: "Nigdy nie odrywaj ani nie obgryzaj, bo można rozerwać zdrową skórę. Odetnij go tuż przy nasadzie czystymi cążkami i nałóż olejek. Jeśli miejsce jest zaczerwienione, opuchnięte, bolesne albo pojawia się ropa, zgłoś się do lekarza.",
    },
  ],
  related: ["mi-mong-mua-dong", "5-thoi-quen-gel-bong", "mong-co-can-tho", "russian-vs-classic"],
};

export default article;
