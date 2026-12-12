import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-gym-yoga/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-silowni",
  lesson: "web-gym-yoga",
  category: "website",
  title: "Strona internetowa siłowni, studia jogi, klubu bokserskiego, szkoły tańca lub pływania: rezerwacja zajęć, zajęcia grupowe z limitem miejsc i karnety",
  metaTitle: "Strona internetowa siłowni z rezerwacją zajęć online",
  metaDescription:
    "Jak zrobić stronę siłowni, studia jogi, klubu bokserskiego, szkoły tańca lub pływania z szablonu: rezerwacje, limit miejsc, lista oczekujących i karnety.",
  keyword: "strona internetowa siłowni",
  keywords: [
    "strona internetowa dla trenera personalnego",
    "strona trenera personalnego",
    "grafik zajęć fitness",
    "system rezerwacji zajęć fitness",
    "strona internetowa studia jogi",
    "rezerwacja zajęć fitness online",
  ],
  excerpt: "Pięć szablonów dla sportu i fitnessu: Still Flow Yoga, Iron Fist Boxing, Pulse Dance Studio, Blue Lane Swim School i Forge Personal Training. Jak oddzielić zajęcia grupowe od sesji indywidualnych, włączyć „Group classes”, żeby ograniczyć liczbę miejsc, i sprzedawać karnet na 10 wejść.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-yoga-still-flow", 1200, 675),
    alt: "Strona główna Still Flow Yoga na laptopie z dużym tekstem, zdjęciem osób ćwiczących jogę i przyciskiem rezerwacji zajęć",
  },
  takeaways: [
    "Są szablony dla **jogi i pilatesu**, **boksu**, **zajęć tanecznych**, **szkół pływania** i **trenerów personalnych**. Każdy ma kolory i klimat swojego sportu.",
    "Podziel usługi na **zajęcia grupowe** i **sesje indywidualne**, z jasną ceną i czasem trwania każdej sesji.",
    "Domyślnie klienci **wybierają trenera, a potem godzinę**, tak samo jak przy rezerwacji w salonie.",
    "Dla zajęć według stałego grafiku włącz **„Group classes”**: każde zajęcia mają **liczbę miejsc**, klienci widzą, **ile miejsc zostało**, i zapisują się na **listę oczekujących**, gdy zajęcia są pełne.",
    "Karnet na 10 wejść sprzedawaj jako **kartę podarunkową o wielu użyciach**, z kodem QR, który skanujesz za każdym razem, gdy klient przychodzi na trening.",
  ],
  intro: [
    "Nowi klienci często oglądają stronę internetową siłowni albo studia jogi wieczorem, gdy decydują, czy jutro pójść na trening. Jeśli od razu zobaczą grafik zajęć, cenę jednego wejścia i przycisk rezerwacji, rezerwują. Jeśli muszą napisać wiadomość i czekać na odpowiedź, wielu z nich rezygnuje.",
    "W tym poradniku korzystamy z szablonów z biblioteki [szablonów stron](/website) VaraaAi: Still Flow Yoga w Hanoi, Iron Fist Boxing, Pulse Dance Studio i Forge Personal Training w Ho Chi Minh oraz Blue Lane Swim School w Da Nang. Ceny w szablonach to przykłady demo w VND, więc wpisz własne. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-na-strone-internetowa-silowni-lub-klubu",
      title: "Wybierz szablon na stronę internetową siłowni lub klubu",
      blocks: [
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Styl strony głównej"],
            rows: [
              ["Still Flow Yoga", "Joga, pilates, medytacja", "Spokojny, duża czcionka, zieleń mchu"],
              ["Iron Fist Boxing", "Boks, kickboxing, sztuki walki", "Mocny, żółto-czarny, pogrubiona czcionka"],
              ["Pulse Dance Studio", "Zajęcia taneczne, zumba, aerobik", "Ciemne tło, neonowy róż"],
              ["Blue Lane Swim School", "Nauka pływania, aqua fitness", "Wodny błękit, jasny"],
              ["Forge Personal Training", "Trening personalny 1:1, małe siłownie", "Ciemny, limonkowa zieleń, zdjęcia z treningów"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-yoga"), alt: "Strona główna Still Flow Yoga na telefonie z dużą nazwą Still Flow Yoga, hasłem o zwolnieniu tempa, oddechu i ruchu oraz przyciskiem rezerwacji zajęć", caption: "Szablon Still Flow Yoga." } },
        { img: { ...img("trang-chu-website-phong-boxing"), alt: "Strona główna Iron Fist Boxing w żółci i czerni z nagłówkiem o mocniejszym uderzaniu i pewniejszej postawie oraz przyciskiem rezerwacji zajęć", caption: "Szablon Iron Fist Boxing." } },
        { p: "Zmień nagłówek na stronie głównej w zaproszenie skierowane do twoich klientów, na przykład „Poranna joga dla osób pracujących w biurze” albo „Naucz się pływać w 10 lekcji, dla dorosłych”. Główny przycisk powinien mówić coś w rodzaju „Zapisz się na zajęcia” lub „Zarezerwuj sesję”." },
      ],
    },
    {
      id: "twoj-cennik-zajecia-grupowe-i-sesje-indywidualne",
      title: "Twój cennik: zajęcia grupowe i sesje indywidualne",
      blocks: [
        { p: "Każdy szablon dzieli usługi na dwie grupy. Zajęcia grupowe kosztują mniej, sesje indywidualne więcej. Oto szablon jogi jako przykład:" },
        {
          table: {
            head: ["Usługa", "Cena", "Czas trwania"],
            rows: [
              ["Vinyasa flow", "200 000 VND", "60 min"],
              ["Yin & sound bath", "250 000 VND", "75 min"],
              ["Joga dla początkujących", "180 000 VND", "60 min"],
              ["Medytacja z przewodnikiem", "100 000 VND", "30 min"],
              ["Reformer pilates", "350 000 VND", "50 min"],
              ["Sesja indywidualna", "700 000 VND", "60 min"],
            ],
          },
        },
        { img: { ...img("lich-lop-yoga-pilates"), alt: "Cennik jogi na telefonie z Vinyasa flow za 200 000 VND, Yin i sound bath za 250 000 VND oraz jogą dla początkujących za 180 000 VND", caption: "Dwie grupy: Joga i medytacja oraz Pilates." } },
        { p: "Szablon bokserski ma grupę zajęć grupowych (boks dla początkujących, kickboxing, kondycja bokserska i sparing) oraz grupę treningów indywidualnych (praca na łapach 1:1 i ocena przed walką)." },
        { img: { ...img("lop-nhom-va-huan-luyen-rieng"), alt: "Strona usług Iron Fist Boxing z zajęciami grupowymi: boks dla początkujących za 150 000 VND, kickboxing, kondycja bokserska i sparing", caption: "Zajęcia grupowe i treningi indywidualne." } },
        {
          ul: [
            "W opisie każdych zajęć napisz **poziom** (początkujący, wszystkie poziomy, z doświadczeniem) i **co zabrać** (matę, rękawice, strój kąpielowy).",
            "Przy zajęciach dla dzieci podaj **przedział wiekowy**, na przykład „Pływanie dla dzieci (5–8 lat)”.",
            "Tania **sesja oceniająca** to dobry sposób, żeby nowe osoby zaczęły. Szablon Forge ma ocenę sprawności za 150 000 VND.",
          ],
        },
      ],
    },
    {
      id: "klienci-rezerwuja-sesje-z-trenerem",
      title: "Klienci rezerwują sesję z trenerem",
      blocks: [
        { p: "Domyślnie każda usługa jest rezerwowana tak jak wizyta w salonie. Klient wybiera usługę, klika **„Continue”**, wybiera trenera albo **„Dowolny dostępny pracownik”**, a potem dzień i godzinę. To dobrze sprawdza się przy sesjach indywidualnych i treningu personalnym 1:1." },
        { img: { ...img("chon-huan-luyen-vien-dat-buoi-tap"), alt: "Krok rezerwacji zajęć Vinyasa flow z wyborem osoby: dowolny dostępny pracownik albo trener Phuong Linh, nad kalendarzem grudnia", caption: "Wybierz trenera, potem dzień." } },
        { p: "Trenerów dodajesz w sekcji **„Personel”**, ze zdjęciem, imieniem i nazwiskiem, prowadzonymi zajęciami i zmianami. Klienci często zostają wierni jednemu trenerowi, więc dobre zdjęcie i krótkie przedstawienie pomagają im wybrać." },
      ],
    },
    {
      id: "zajecia-wedlug-stalego-grafiku-wlacz-group-classes-zeby-ogra",
      title: "Zajęcia według stałego grafiku: włącz „Group classes”, żeby ograniczyć liczbę miejsc",
      blocks: [
        { p: "Zajęcia jogi o 7 rano w poniedziałki, środy i piątki dla 12 osób nie powinny być rezerwowane jak wizyta. Zamiast tego włącz **„Group classes”**:" },
        {
          ol: [
            "Wejdź w **„Ustawienia”**, otwórz **„Booking & policies”**, znajdź **„Extra features”** i włącz **„Group classes”**.",
            "Otwórz **„Group classes”** w menu administratora. Zaznacz **„Group class”** przy każdej usłudze, którą prowadzisz jako zajęcia, na przykład Vinyasa flow.",
            "Wpisz **„Places per session”**, na przykład 12.",
            "W sekcji **„Weekly schedule”** kliknij **„Add a class time”** dla każdych zajęć: dzień, godzinę i prowadzącego. Potem kliknij **„Save”**.",
          ],
        },
        { p: "Gdy klient otwiera zajęcia, widzi **„Choose a session”** z terminami z najbliższych dwóch tygodni, a przy każdym liczbę wolnych miejsc, na przykład **„5 places left”**. Wybiera liczbę miejsc (**„Places”**): jedno albo więcej, jeśli przychodzi ze znajomym. Potem wpisuje swoje dane i klika **„Book my place”**. Zajęcia mogą też mieć opcję **„Pay at the class”**." },
        { p: "Pełne zajęcia pokazują **„Full · Waitlist”**, a klient klika **„Join the waitlist”**. Gdy ktoś zrezygnuje, wszyscy oczekujący od razu dostają e-mail, a miejsce zajmuje ten, kto zarezerwuje pierwszy." },
        { img: { ...img("trang-chu-website-lop-nhay"), alt: "Strona główna Pulse Dance Studio z ciemnym tłem, neonowo różowym nagłówkiem o zgaszeniu świateł i tańcu oraz przyciskiem rezerwacji zajęć", caption: "Zajęcia taneczne pasują do „Group classes” ze stałym grafikiem." } },
        { p: "W **„Group classes”** lista **„Next 7 days”** pokazuje, ile osób zarezerwowało każde zajęcia i kto jest na liście **„Waitlist”**. Usługi, przy których „Group classes” nie jest zaznaczone, nadal rezerwuje się z trenerem, jak zwykle." },
        { note: "Nie potrzebujesz „Group classes” do wszystkiego. To rozwiązanie do zajęć o stałej godzinie i z wieloma osobami. Sesje indywidualne, trening personalny 1:1 i prywatne lekcje pływania nadal rezerwuje się z trenerem.", kind: "tip", title: "Kiedy włączyć „Group classes”" },
      ],
    },
    {
      id: "karnety-na-10-wejsc-sesje-probne-i-powroty-klientow",
      title: "Karnety na 10 wejść, sesje próbne i powroty klientów",
      blocks: [
        { p: "Szablon Forge ma **karnet na 10 sesji treningu personalnego** za 4 500 000 VND, czyli o 500 000 VND taniej niż dziesięć pojedynczych sesji. Żeby sprzedawać karnet na stronie, utwórz **kartę podarunkową o wielu użyciach**: powiąż ją z usługą, ustaw rabat procentowy, liczbę użyć 10 i ważność 90 dni. Klient kupuje ją online i dostaje kartę z kodem QR, a ty skanujesz go raz przy każdym wejściu." },
        { img: { ...img("trang-chu-website-personal-trainer"), alt: "Strona główna Forge Personal Training z ciemnym tłem, zdjęciem z treningu, nagłówkiem o prawdziwym treningu i prawdziwych wynikach oraz przyciskiem rezerwacji sesji", caption: "Szablon Forge Personal Training." } },
        {
          ul: [
            "**Karta lojalnościowa**: po określonej liczbie wizyt klient dostaje darmową sesję.",
            "**Oferta** dla nowych osób, na przykład 50% zniżki na pierwszą sesję w tym miesiącu, z odliczaniem czasu.",
            "**Kod rabatowy** dla grup znajomych, którzy zapisują się razem.",
          ],
        },
        { img: { ...img("trang-chu-website-hoc-boi"), alt: "Strona główna Blue Lane Swim School w wodnym błękicie z nagłówkiem, że każdy może nauczyć się pływać, i przyciskiem rezerwacji lekcji", caption: "Szablon Blue Lane Swim School." } },
        { p: "Jak ustawić karty podarunkowe, karty lojalnościowe i oferty, opisuje poradnik o [funkcjach szablonu strony](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom rezerwację zajęć online w swoim studiu",
    lead: "Zajmuje około 30 minut.",
    supplies: ["Lista zajęć i cena każdej sesji", "Twój tygodniowy grafik zajęć", "Imiona i nazwiska oraz zdjęcia trenerów"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz szablon pasujący do twojego sportu: joga, boks, taniec, pływanie lub trening personalny, potem kliknij „Use this template”." },
      { name: "Edytuj cennik", text: "Zmień nazwy zajęć, ceny i czas trwania oraz napisz poziom i co zabrać." },
      { name: "Dodaj trenerów", text: "Wejdź w „Personel” i dodaj zdjęcie, imię i nazwisko, prowadzone zajęcia i zmiany." },
      { name: "Włącz „Group classes”", text: "Wejdź w „Ustawienia”, „Booking & policies”, „Extra features” i włącz „Group classes”. Wpisz liczbę miejsc na zajęciach i tygodniowy grafik." },
      { name: "Utwórz karnet", text: "Utwórz dla tej usługi kartę podarunkową na 10 użyć, z datą ważności." },
      { name: "Zrób testową rezerwację", text: "Zarezerwuj miejsce z innego telefonu, a potem sprawdź je w „Group classes”." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa siłowni jest darmowa?", a: "Tak. Strona, rezerwacja sesji i zajęcia grupowe są darmowe. Nowe strony dostają 30-dniowy okres próbny Pro." },
    { q: "Co się dzieje, gdy zajęcia są pełne?", a: "Zajęcia pokazują się jako pełne, a klienci mogą zapisać się na listę oczekujących. Gdy ktoś zrezygnuje, osoby z listy od razu dostają e-mail." },
    { q: "Czy jedna osoba może zarezerwować miejsce także dla znajomego?", a: "Tak. Przy rezerwacji klient wybiera liczbę miejsc, o ile na zajęciach zostało ich wystarczająco dużo." },
    { q: "Jak sprzedawać karnet na 10 wejść?", a: "Utwórz kartę podarunkową na 10 użyć dla tej usługi, z rabatem i datą ważności. Przy każdym wejściu klienta skanujesz kod QR z karty." },
    { q: "Czy do sesji indywidualnych potrzebuję „Group classes”?", a: "Nie. Sesje indywidualne rezerwuje się z trenerem jak zwykle. „Group classes” służą do zajęć o stałej godzinie z wieloma osobami." },
    { q: "Czy klienci mogą anulować swoje miejsce?", a: "Tak. Konto VaraaAi powstaje przy rezerwacji, więc mogą się zalogować, zobaczyć rezerwację i ją anulować." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-spa"],
};

export default article;
