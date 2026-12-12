import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-phong-kham/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-dla-przychodni-z-rezerwacja-online",
  lesson: "web-phong-kham",
  category: "website",
  title: "Strona internetowa dla przychodni, gabinetu stomatologicznego, dermatologa i fizjoterapeuty: jasny cennik, wybór lekarza i rezerwacja wizyt online",
  metaTitle: "Strona internetowa dla przychodni z rezerwacją online",
  metaDescription:
    "Jak zbudować stronę przychodni, gabinetu stomatologicznego lub fizjoterapeuty z szablonu: cennik według specjalności, profile lekarzy i rezerwacja online.",
  keyword: "strona internetowa dla przychodni",
  keywords: [
    "strona internetowa gabinetu stomatologicznego",
    "strona internetowa dla fizjoterapeuty",
    "rezerwacja wizyt online",
    "szablon strony internetowej przychodni",
    "strona internetowa gabinetu dermatologicznego",
    "rezerwacja wizyty u lekarza online",
  ],
  excerpt: "Cztery szablony dla ochrony zdrowia: Bright Smile Dental (dentysta), Nordlys Clinic (lekarz rodzinny), Clarity Skin Clinic (dermatologia) i Motion Physio (fizjoterapia). Jak uporządkować specjalności, pokazać ceny wizyt, przedstawić lekarzy i przyjmować rezerwacje online.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-nha-khoa-bright-smile-dental", 1200, 675),
    alt: "Strona główna witryny Bright Smile Dental na laptopie, w kolorze turkusowym, ze zdjęciem przychodni i przyciskiem rezerwacji wizyty (widok angielski)",
  },
  takeaways: [
    "Do wyboru są cztery szablony: **Bright Smile Dental** (dentysta), **Nordlys Clinic** (lekarz rodzinny), **Clarity Skin Clinic** (dermatologia) i **Motion Physio** (fizjoterapia).",
    "Pogrupuj usługi według **specjalności** lub **rodzaju zabiegu** i podaj dla każdej wizyty cenę oraz czas trwania, żeby wizyty na siebie nie nachodziły.",
    "Pacjenci **wybierają lekarza** albo opcję „Dowolny dostępny pracownik”, a potem dzień i godzinę. Przy każdym lekarzu widać tylko jego wolne terminy.",
    "Przy długich zabiegach, takich jak implanty czy licówki, zacznij od **taniej konsultacji**, a sam zabieg zarezerwuj później.",
    "Strona przedstawia przychodnię i przyjmuje rezerwacje. **Nie** prowadzi dokumentacji pacjentów, więc nie pytaj w uwagach do rezerwacji o objawy ani o historię choroby.",
  ],
  intro: [
    "Pacjenci zwykle znajdują przychodnię w Google i od razu chcą wiedzieć trzy rzeczy: gdzie ona jest, ile kosztuje wizyta i czy jest dziś wolny termin. Strona internetowa dla przychodni z jasnym cennikiem i rezerwacją online odpowiada na wszystkie trzy pytania i oszczędza recepcji telefonów, w których ktoś pyta tylko o wolne terminy.",
    "W tym poradniku korzystamy z szablonów dla ochrony zdrowia z biblioteki [szablonów stron](/website) VaraaAi: Bright Smile Dental w Hanoi, Nordlys Clinic w Da Nang oraz Clarity Skin Clinic i Motion Physio w Ho Chi Minh. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-strony-internetowej-dla-swojej-przychodni",
      title: "Wybierz szablon strony internetowej dla swojej przychodni",
      blocks: [
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Grupy usług"],
            rows: [
              ["Bright Smile Dental", "Dentystów i ortodontów", "Check-ups & Cleaning; Cosmetic Dentistry; Treatment & Implants"],
              ["Nordlys Clinic", "Lekarzy rodzinnych i przychodni rodzinnych", "General Check-ups; Specialists"],
              ["Clarity Skin Clinic", "Dermatologii i medycyny estetycznej", "Consultations; Laser & Rejuvenation; Medical Skincare"],
              ["Motion Physio", "Fizjoterapii i rehabilitacji", "Physiotherapy; Rehabilitation"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-nha-khoa"), alt: "Strona główna Bright Smile Dental na telefonie z nagłówkiem o zdrowych zębach i pewnym uśmiechu oraz przyciskiem „Book an appointment” (widok angielski)", caption: "Szablon Bright Smile Dental dla dentystów." } },
        { p: "Wszystkie cztery szablony mają jasne kolory i uporządkowany układ, dzięki czemu przychodnia od pierwszego ekranu sprawia wrażenie czystej i godnej zaufania. Główny przycisk ma napis **„Book an appointment”** albo **„Book a session”**, a nie ogólne „Book”, więc pacjent dokładnie wie, co się stanie po jego dotknięciu." },
        { img: { ...img("trang-chu-website-phong-kham"), alt: "Strona główna Nordlys Clinic z napisami General Practice i Specialists, nagłówkiem o lekarzu na każdą potrzebę i przyciskiem rezerwacji (widok angielski)", caption: "Szablon Nordlys Clinic dla lekarzy rodzinnych." } },
      ],
    },
    {
      id: "cennik-pogrupuj-uslugi-wedlug-specjalnosci-i-podaj-cene-oraz",
      title: "Cennik: pogrupuj usługi według specjalności i podaj cenę oraz czas",
      blocks: [
        { p: "Wielu pacjentom niezręcznie jest zapytać, ile kosztuje wizyta. Gdy cena jest od razu na stronie, rezerwują pewniej. Szablon dla dentysty zawiera przykładowe ceny, które zmieniasz na własne:" },
        {
          table: {
            head: ["Usługa", "Cena", "Czas"],
            rows: [
              ["General dental check-up", "200 000 VND", "30 min"],
              ["Scale and polish", "350 000 VND", "45 min"],
              ["Children's dental check-up", "150 000 VND", "30 min"],
              ["In-clinic teeth whitening", "2 500 000 VND", "75 min"],
              ["Implant consultation", "100 000 VND", "45 min"],
              ["Braces follow-up", "300 000 VND", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nha-khoa"), alt: "Cennik stomatologiczny na telefonie: przegląd ogólny za 200 000 VND, scaling i polerowanie za 350 000 VND oraz przegląd dziecka za 150 000 VND (widok angielski)", caption: "Każda usługa ma zdjęcie, opis, cenę i czas trwania." } },
        {
          ul: [
            "**Czas trwania** to czas, przez który zajęty jest fotel stomatologiczny lub gabinet zabiegowy. Ustaw go trafnie, a wizyty nie będą na siebie nachodzić.",
            "Gdy cena zależy od pacjenta (implanty, aparat ortodontyczny, licówki), zaproponuj tanią **konsultację**. Szczegółową wycenę lekarz poda po badaniu.",
            "W opisie napisz, co obejmuje cena, na przykład „zdjęcie RTG w cenie” albo „leki nie wchodzą w cenę”.",
          ],
        },
        { p: "Przychodnia ogólna grupuje usługi według **specjalności**: laryngologia, zdrowie kobiet, zdrowie dzieci, badania wzroku. Każda specjalność to jedna usługa, powiązana z lekarzami, którzy ją naprawdę wykonują." },
        { img: { ...img("chuyen-khoa-phong-kham-tren-website"), alt: "Strona usług Nordlys Clinic z ogólnym badaniem lekarskim za 200 000 VND, pakietem badań kontrolnych za 1 200 000 VND i grupą Specialists (widok angielski)", caption: "Badania ogólne i wizyty u specjalistów." } },
      ],
    },
    {
      id: "przedstaw-lekarzy-i-pozwol-pacjentom-wybrac-jednego-z-nich",
      title: "Przedstaw lekarzy i pozwól pacjentom wybrać jednego z nich",
      blocks: [
        { p: "Pacjenci chętnie wracają do lekarza, który przyjmował ich poprzednio. W panelu administracyjnym, w zakładce **Personel**, dodaj każdego lekarza ze zdjęciem, tytułem (na przykład „Dr Tran Mai”), usługami, które wykonuje, i godzinami pracy. Krótka informacja o doświadczeniu lekarza pomaga też nowym pacjentom w decyzji." },
        { img: { ...img("chon-bac-si-dat-lich-kham"), alt: "Rezerwacja ogólnego przeglądu stomatologicznego: krok wyboru pracownika z opcjami Any available staff, Dr Tran Mai i Dr Minh Khoi oraz kalendarz na grudzień (widok angielski)", caption: "Pacjent wybiera lekarza, potem dzień." } },
        {
          ol: [
            "Pacjent wybiera usługę i dotyka **„Dalej”**.",
            "W kroku **„Wybierz pracownika”** wskazuje lekarza albo **„Dowolny dostępny pracownik”**.",
            "Wybiera dzień w kalendarzu. Widzi tylko godziny, w których ten lekarz jest wolny.",
            "Wpisuje imię i nazwisko, numer telefonu oraz e-mail, a potem dotyka **„Potwierdź rezerwację”**. Pacjent dostaje e-mail z potwierdzeniem i przypomnienie przed wizytą.",
          ],
        },
        { note: "Uwagi do rezerwacji zostaw na sprawy praktyczne, na przykład „potrzebny dojazd dla wózka” albo „przyjdę z małym dzieckiem”. Nie proś pacjentów, żeby opisywali na stronie objawy lub historię choroby. Zapytaj o to osobiście podczas wizyty.", kind: "warn", title: "Nie pytaj na stronie o informacje medyczne" },
      ],
    },
    {
      id: "dermatologia-i-fizjoterapia-kuracje-z-kilku-wizyt",
      title: "Dermatologia i fizjoterapia: kuracje z kilku wizyt",
      blocks: [
        { p: "Szablon **Clarity Skin Clinic** ma trzy grupy: **Consultations** (konsultacja dermatologiczna u lekarza za 300 000 VND, leczenie trądziku, leczenie przebarwień), **Laser & Rejuvenation** (laserowe tonowanie skóry, mikronakłuwanie) i **Medical Skincare** (zabiegi nawilżające, pielęgnacja po zabiegach). **Konsultację dermatologiczną u lekarza** umieść na początku, żeby nowi pacjenci wiedzieli, od czego zacząć." },
        { p: "Szablon **Motion Physio** oddziela **pierwszą wizytę** (60 minut, 500 000 VND) od **wizyt kontrolnych** (45 minut, 400 000 VND). Pierwsza wizyta jest dłuższa, bo obejmuje ocenę stanu pacjenta. Dodaj takie usługi, jak urazy sportowe, rehabilitacja po operacjach i trening równowagi dla seniorów." },
        { img: { ...img("trang-chu-website-vat-ly-tri-lieu"), alt: "Strona główna Motion Physio na ciemnoniebieskim tle z nagłówkiem o powrocie do tego, co kochasz, i przyciskiem „Book a session” (widok angielski)", caption: "Szablon Motion Physio dla fizjoterapii." } },
        { p: "Kurację z kilku wizyt możesz sprzedawać jako **kartę podarunkową** wielokrotnego użytku, na przykład pakiet 5 wizyt fizjoterapeutycznych z rabatem 10%. Pacjent kupuje ją na stronie i dostaje kartę z kodem QR, który przychodnia skanuje przy każdej wizycie. Jak to ustawić, opisuje poradnik o [funkcjach szablonu strony](lesson:web-tinh-nang)." },
        { p: "Włącz **listę oczekujących**, żeby po odwołaniu wizyty pacjenci, którzy czekają, od razu dostali informację o wolnym terminie. W ruchliwej przychodni to pozwala zapełnić wiele okienek, które inaczej by się zmarnowały." },
      ],
    },
  ],
  howTo: {
    title: "Zacznij przyjmować rezerwacje do przychodni online",
    lead: "Zajmie to około 30 minut.",
    supplies: ["Lista usług i cen wizyt", "Imiona i nazwiska, zdjęcia i godziny pracy lekarzy", "Twoje godziny otwarcia"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz szablon odpowiadający twojej dziedzinie: dentysta, lekarz rodzinny, dermatologia lub fizjoterapia, a potem dotknij „Use this template”." },
      { name: "Zmień ceny", text: "Zmień nazwę, cenę i czas trwania każdej usługi. Przy zabiegach ze zmienną ceną zaproponuj konsultację." },
      { name: "Dodaj lekarzy", text: "Przejdź do zakładki Personel i dodaj każdego lekarza ze zdjęciem, tytułem, usługami, które wykonuje, i zmianami." },
      { name: "Wpisz godziny otwarcia", text: "Rezerwacje online pojawiają się tylko w godzinach otwarcia i w godzinach pracy każdego lekarza." },
      { name: "Zmień zdjęcia i teksty", text: "Użyj zdjęć własnej przychodni i zespołu oraz napisz wstęp, w którym pojawia się twoje miasto." },
      { name: "Zrób próbną rezerwację", text: "Zarezerwuj wizytę z innego telefonu i sprawdź, czy widać ją w panelu administracyjnym i czy przychodzi e-mail z potwierdzeniem." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa dla przychodni jest darmowa?", a: "Tak. Strona i rezerwacja wizyt online są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Czy mogę prowadzić na stronie dokumentację pacjentów?", a: "Nie. Strona służy do przedstawienia przychodni i przyjmowania rezerwacji. Dokumentacja pacjentów należy do własnego systemu dokumentacji twojej przychodni." },
    { q: "Czy pacjenci mogą wybrać lekarza?", a: "Tak. Pacjenci wybierają lekarza albo „Dowolny dostępny pracownik” i widzą tylko wolne terminy tego lekarza." },
    { q: "Jak podać ceny implantów lub aparatu ortodontycznego, skoro każdy przypadek jest inny?", a: "Dodaj tanią konsultację. Szczegółową wycenę lekarz poda po badaniu." },
    { q: "Co się dzieje, gdy pacjent odwoła wizytę?", a: "Pacjenci mogą odwołać wizytę z e-maila z potwierdzeniem. Jeśli lista oczekujących jest włączona, osoby, które czekają, dostają informację, że zwolnił się termin." },
    { q: "Czy pacjenci dostają przypomnienie przed wizytą?", a: "Tak. Po rezerwacji pacjent dostaje e-mail z potwierdzeniem, a przed wizytą e-mail z przypomnieniem." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nha-hang"],
};

export default article;
