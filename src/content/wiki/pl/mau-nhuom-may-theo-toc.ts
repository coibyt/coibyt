import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-nhuom-may-theo-toc/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "henna-do-brwi-jaki-kolor-wybrac",
  lesson: "mau-nhuom-may-theo-toc",
  category: "tips",
  title: "Henna i farbka do brwi: jaki kolor wybrać do czarnych, brązowych i rozjaśnianych włosów",
  metaTitle: "Henna do brwi: jaki kolor wybrać do koloru włosów",
  metaDescription:
    "Jaka farbka do brwi pasuje do włosów: ciemny brąz do czarnych, neutralny lub popielaty brąz do brązowych, taupe do rozjaśnianych, czego unikać.",
  keyword: "henna do brwi jaki kolor wybrać",
  keywords: ["henna do brwi kolory", "kolor farbki do brwi", "farbka do brwi do czarnych włosów", "farbka do brwi do brązowych włosów", "farbka do brwi do blond włosów", "popielaty brąz na brwi"],
  excerpt: "Źle dobrana farbka do brwi sprawia, że twarz wygląda ostro albo blado. Oto odcień, który pasuje do czarnych, brązowych i rozjaśnianych włosów, czego unikać i jedna prosta zasada do zapamiętania.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("ba-co-gai-toc-den-nau-tay-sang-voi-may-hop-mau"),
    alt: "Trzy kobiety obok siebie na szarym tle, z czarnymi, kasztanowobrązowymi i platynowoblond włosami, każda z uformowanymi brwiami zafarbowanymi w odcień pasujący do jej włosów",
  },
  takeaways: [
    "**Czarne włosy:** ciemny brąz lub ciemny popielaty brąz na brwiach, odrobinę jaśniejszy niż włosy. Intensywna czerń często wygląda ostro.",
    "**Brązowe włosy:** neutralny brąz lub popielaty brąz, zbliżony do koloru włosów. Pomiń rudawy brąz, chyba że włosy mają rude tony.",
    "**Rozjaśniane włosy:** taupe lub jasny popiel, o jeden lub dwa odcienie ciemniejszy niż włosy. Unikaj wszystkiego zbyt ciemnego lub zbyt ciepłego.",
    "Prosta zasada: ciemne włosy, brwi trochę jaśniejsze; jasne włosy, brwi trochę ciemniejsze.",
    "Farbka to chemia stosowana tuż przy oczach, więc przed pierwszym farbowaniem zrób próbę uczuleniową zgodnie z instrukcją producenta.",
  ],
  intro: [
    "Henna do brwi, jaki kolor wybrać? Dobry kolor henny lub farbki to taki, którego nikt nie zauważa. Ludzie widzą tylko, że twarz wygląda harmonijnie i wyraziście. Gdy się pomylisz, dzieje się odwrotnie: zbyt ciemne brwi wyglądają surowo, a zbyt jasne sprawiają, że cała twarz blednie. Najłatwiej wybierać, wychodząc od koloru włosów.",
    "Ten artykuł powstał na podstawie lekcji „Kolor farbki do brwi według koloru włosów: czarne, brązowe, rozjaśniane” z kursu VaraaAi Academy „Moja Beauty: wybór stylu, bezpieczeństwo i pielęgnacja dłoni i stóp”, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Po lekturze będziesz wiedzieć, o jaki odcień prosić, którego unikać i dlaczego.",
  ],
  sections: [
    {
      id: "dlaczego-kolor-brwi-powinien-isc-za-kolorem-wlosow",
      title: "Dlaczego kolor brwi powinien iść za kolorem włosów",
      blocks: [
        { p: "Brwi okalają oczy i należą do pierwszych rzeczy, które ludzie zauważają na twarzy. Gdy kolor brwi i włosów bardzo się różni, wzrok od razu przyciągają brwi, a twarz wygląda albo ostro, albo na zmęczoną." },
        { p: "Farbowanie brwi barwi włoski, które już masz, więc efekt zależy też od tego, jak gęste i jak jasne są twoje naturalne brwi. Dlatego stylistka brwi patrzy na twoje brwi, włosy i skórę, a nie po prostu wybiera z palety kolorów." },
        { note: "Tuż po farbowaniu kolor często wygląda trochę mocniej, bo część farbki zostaje na skórze wokół brwi. To znika w ciągu kilku dni, a kolor na włoskach utrzymuje się dłużej. Poczekaj dzień lub dwa, zanim ocenisz odcień.", kind: "info", title: "Ciemniej pierwszego dnia" },
      ],
    },
    {
      id: "kolor-farbki-do-brwi-dla-kazdego-koloru-wlosow",
      title: "Kolor farbki do brwi dla każdego koloru włosów",
      blocks: [
        {
          table: {
            head: ["Kolor włosów", "Odcień brwi", "Unikaj"],
            rows: [
              ["Czarne", "Ciemny brąz lub ciemny popiel, odrobinę jaśniejszy niż włosy", "Intensywnej czerni, która wygląda ostro"],
              ["Brązowe", "Neutralny brąz lub popielaty brąz, zbliżony do włosów", "Rudawego brązu, chyba że włosy mają rude tony"],
              ["Rozjaśniane", "Taupe lub jasny popiel, o 1–2 odcienie ciemniejszy niż włosy", "Zbyt ciemnego lub zbyt ciepłego, przez co brwi odstają"],
            ],
          },
        },
        { h3: "Czarne włosy: ciemny brąz, nie intensywna czerń" },
        { p: "Do czarnych włosów pasują brwi w ciemnym brązie, nieco jaśniejsze niż włosy. Brzmi to na odwrót, bo większość osób zakłada, że czarne włosy oznaczają czarne brwi. Ale brwi w czerni jak smoła to ciężki blok koloru tuż nad oczami i łatwo sprawiają, że twarz wygląda surowo. Ciemny brąz albo ciemny popiel nadal dają wyrazistość, tylko łagodniejszą." },
        { img: { src: img("toc-den-may-nhuom-nau-dam"), alt: "Kobieta po trzydziestce z prostymi czarnymi włosami i jasną cerą, brwi zafarbowane na ciemny brąz i nieco łagodniejsze od włosów, na szarym tle", caption: "Czarne włosy, brwi w ciemnym brązie: wyraziste, ale nie ostre." } },
        { h3: "Brązowe włosy: neutralny brąz lub popielaty brąz" },
        { p: "Przy brązowych włosach najlepiej wygląda kolor brwi zbliżony do włosów: neutralny brąz albo popielaty brąz. Lekcja przestrzega przed rudawym brązem, jeśli włosy nie mają rudych tonów. Rudy odcień w brwiach, którego nie ma we włosach, wygląda nie na miejscu, zwłaszcza w świetle dziennym." },
        { img: { src: img("toc-nau-may-nau-trung-tinh"), alt: "Młoda kobieta z falowanymi kasztanowobrązowymi włosami, brwi zafarbowane na neutralny brąz zbliżony do koloru włosów, na szarym tle", caption: "Brązowe włosy, brwi w neutralnym brązie zbliżonym do koloru włosów." } },
        { h3: "Rozjaśniane włosy: taupe lub jasny popiel" },
        { p: "Do rozjaśnianych lub platynowoblond włosów pasuje taupe albo jasny popiel, o jeden lub dwa odcienie ciemniejszy niż włosy. Brwi tak jasne jak włosy prawie znikają z twarzy. Brwi zbyt ciemne lub zbyt ciepłe z kolei odstają od twarzy i wyglądają na narysowane." },
        { img: { src: img("toc-tay-sang-may-nau-taupe"), alt: "Młoda kobieta z platynowoblond włosami i bardzo jasną cerą, brwi zafarbowane na miękkie taupe, nieco ciemniejsze niż włosy, na szarym tle", caption: "Rozjaśniane włosy, brwi w miękkim taupe o jeden lub dwa odcienie ciemniejsze." } },
      ],
    },
    {
      id: "prosta-zasada-i-kilka-szczegolnych-przypadkow",
      title: "Prosta zasada i kilka szczególnych przypadków",
      blocks: [
        { p: "Zasadę z lekcji łatwo zapamiętać: **ciemne włosy, brwi trochę jaśniejsze; jasne włosy, brwi trochę ciemniejsze.** Jeśli nie mieścisz się w tych trzech grupach, warto powiedzieć stylistce brwi o kilku sprawach:" },
        {
          ul: [
            "**Farbowane włosy z widocznymi odrostami:** powiedz, czy planujesz zachować obecny kolor, czy go zapuszczać, bo brwi powinny pasować do włosów, które będziesz mieć w najbliższych tygodniach.",
            "**Siwe włoski w brwiach:** farbka pomaga im się wtopić, a nieco jaśniejszy odcień zwykle daje łagodniejszy efekt.",
            "**Naturalnie rude lub kasztanowe włosy:** tu może się sprawdzić ciepły lub lekko rudawy brąz, bo podchwytuje rudy ton włosów.",
            "**Śmielej lub bardziej naturalnie:** stylistka brwi może pójść pół odcienia w górę lub w dół w obrębie tej samej rodziny kolorów.",
          ],
        },
        { p: "Farbowaniu zwykle towarzyszy kształtowanie, a wiele osób łączy je z laminacją brwi. [Laminacja brwi, farbowanie czy makijaż permanentny](lesson:brow-lami-tint-phun) porównuje te trzy zabiegi, a [jak utrzymać laminację brwi w dobrej formie](lesson:giu-nep-brow-lamination) opisuje pielęgnację po zabiegu." },
      ],
    },
    {
      id: "bezpieczne-farbowanie-brwi",
      title: "Bezpieczne farbowanie brwi",
      blocks: [
        { p: "Farbka do brwi to chemia stosowana bardzo blisko oczu, więc zawsze obowiązuje kilka zasad:" },
        {
          ol: [
            "Zrób próbę uczuleniową przed pierwszym farbowaniem albo gdy zmienia się produkt, zgodnie z instrukcją producenta. Jeśli miejsce próby zaczerwieni się, zaswędzi, spuchnie lub zacznie boleć, nie farbuj.",
            "Przy oczach używa się tylko produktów przeznaczonych do rzęs i brwi. Farby do włosów nie stosuje się w okolicy oczu.",
            "Powiedz stylistce brwi, jeśli skóra wokół brwi jest podrażniona lub uszkodzona albo jeśli wcześniej wystąpiła reakcja na farbkę.",
          ],
        },
        { note: "Jeśli skóra wokół brwi lub oczu po farbowaniu zrobi się czerwona, opuchnięta, bardzo swędząca lub bolesna, przepłucz ją wodą i idź do lekarza. Więcej o objawach reakcji w artykule [alergie na hybrydę, klej do rzęs i farbkę](lesson:di-ung-hoa-chat).", kind: "warn", title: "Jeśli wystąpi reakcja" },
        { p: "Nie wiesz, jaki odcień do ciebie pasuje? W Moja Beauty stylistka brwi patrzy na twoje włosy, brwi i skórę i proponuje kolor farbki wraz z kształtowaniem. W VaraaAi możesz [zarezerwować wizytę w Moja Beauty](/b/moja-beauty): wybierasz usługę, wybierasz godzinę i gotowe." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaki kolor farbki do brwi pasuje do czarnych włosów?",
      a: "Ciemny brąz lub ciemny popielaty brąz, odrobinę jaśniejszy niż włosy. Brwi w intensywnej czerni łatwo sprawiają, że twarz wygląda ostro i surowo.",
    },
    {
      q: "Jaką farbkę do brwi wybrać przy brązowych włosach?",
      a: "Neutralny brąz lub popielaty brąz, zbliżony do koloru włosów. Unikaj rudawego brązu, jeśli włosy nie mają rudych tonów, bo brwi będą wyglądać nie w tonie.",
    },
    {
      q: "Jaki kolor farbki do brwi pasuje do rozjaśnianych lub platynowoblond włosów?",
      a: "Taupe lub jasny popiel, o jeden lub dwa odcienie ciemniejszy niż włosy. Odcień zbyt ciemny lub zbyt ciepły sprawia, że brwi odstają od twarzy.",
    },
    {
      q: "Czy jest prosta zasada wyboru koloru brwi?",
      a: "Tak: ciemne włosy, brwi trochę jaśniejsze niż włosy; jasne włosy, brwi trochę ciemniejsze.",
    },
    {
      q: "Czy przed farbowaniem brwi potrzebna jest próba uczuleniowa?",
      a: "Tak, przed pierwszym farbowaniem albo gdy zmienia się produkt, zgodnie z instrukcją producenta farbki. Jeśli miejsce próby zaczerwieni się, zaswędzi, spuchnie lub zacznie boleć, zrezygnuj z farbowania, a jeśli się martwisz, porozmawiaj z lekarzem.",
    },
  ],
  related: ["brow-lami-tint-phun", "giu-nep-brow-lamination", "di-ung-hoa-chat", "combo-4-dip"],
};

export default article;
