import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/kiem-tra-salon/${name}.webp`;
const shot = (name: string) => `/wiki/kiem-tra-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "audyt-strony-internetowej-salonu",
  lesson: "kiem-tra-salon",
  category: "marketing",
  title: "Audyt strony internetowej salonu: darmowa ocena twojej strony, Google, Facebooka i Instagramu",
  metaTitle: "Audyt strony internetowej salonu: darmowa ocena 4 kanałów",
  metaDescription:
    "Jak skorzystać z darmowego sprawdzenia salonu w VaraaAi: wynik widoczności strony, Google, Facebooka i Instagramu oraz lista rzeczy do poprawy na start.",
  keyword: "audyt strony internetowej darmowy",
  keywords: [
    "marketing salonu kosmetycznego",
    "wizytówka google moja firma",
    "wizytówka google jak założyć",
    "audyt strony internetowej online",
    "jak klienci znajdują salon paznokci w Google",
    "słowa kluczowe dla salonu fryzjerskiego i kosmetycznego",
    "jak mój salon wygląda w internecie",
  ],
  excerpt: "Wpisz nazwę i adres salonu, a dostaniesz wynik w skali do 100 dla swojej strony, Google, Facebooka i Instagramu oraz wskazówki, co poprawić najpierw. Bez e-maila i rejestracji.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-tim-salon-tren-dien-thoai-truoc-khi-den"),
    alt: "Młoda kobieta z długimi brązowymi włosami siedzi na kanapie przy oknie z roślinami doniczkowymi i uśmiecha się do telefonu w dłoniach",
  },
  takeaways: [
    "Sprawdzenie salonu w VaraaAi jest **darmowe, bez e-maila i bez rejestracji**. Wynik pojawia się od razu na stronie.",
    "Raport podaje **wynik widoczności w internecie** w skali do 100 oraz osobne wyniki dla czterech kanałów: strony internetowej, wizytówki Google, Facebooka i Instagramu.",
    "Każdy kanał dostaje ocenę, na przykład **„Strong”** albo **„Weak”**. Naciśnij „View details”, żeby zobaczyć dlaczego.",
    "**„Your biggest opportunities”** mówi, co zrobić najpierw, a każdy punkt ma pole „What to do”.",
    "Przechodź przez wskazówki po kolei, a potem uruchom sprawdzenie ponownie i zobacz, jak rośnie wynik.",
  ],
  intro: [
    "Audyt strony internetowej salonu, razem z Google, Facebookiem i Instagramem, to lepszy pierwszy krok w marketingu niż reklamy albo codzienne posty: patrzysz na swój salon tak, jak widzi go obca osoba, która znalazła go w internecie. Nowi klienci zwykle sprawdzają salon, zanim przyjdą, i widzą tylko to, co jest w sieci. W VaraaAi możesz zrobić to za darmo.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Check how your salon looks online”. Skorzystasz z darmowego sprawdzenia, zrozumiesz raport i dowiesz się, od którego zadania zacząć, żeby zdobyć więcej klientów.",
  ],
  sections: [
    {
      id: "dlaczego-sprawdzic-jak-salon-wyglada-w-internecie-zanim-zacz",
      title: "Dlaczego sprawdzić, jak salon wygląda w internecie, zanim zaczniesz marketing",
      blocks: [
        { p: "Widzisz swój salon od środka: znasz godziny otwarcia, ceny i dojazd. Nowy klient widzi go z zewnątrz, na ekranie telefonu. Jeśli na stronie nie ma godzin otwarcia ani cen, nie zadzwoni z pytaniem. Przejdzie do następnego salonu w wynikach wyszukiwania." },
        { p: "Zanim więc włożysz wysiłek w jakikolwiek kanał, dowiedz się, które kanały są słabe i w czym. Narzędzie z tej lekcji ocenia stronę internetową twojego salonu, Google, Facebooka i Instagram, a potem pokazuje dokładnie, co zrobić, żeby zdobyć więcej klientów. Całość trwa mniej więcej minutę." },
        { p: "Narzędzie jest otwarte dla każdego. Sprawdzenie może zrobić salon, który nie korzysta z VaraaAi, a także salon bez strony internetowej." },
      ],
    },
    {
      id: "co-sprawdzamy-na-twojej-stronie-w-google-na-facebooku-i-na-i",
      title: "Co sprawdzamy na twojej stronie, w Google, na Facebooku i na Instagramie",
      blocks: [
        { p: "Tuż pod przyciskiem sprawdzania jest krótka lista „What we check”. Przeczytaj ją, a będziesz mieć też listę tego, czego salon potrzebuje w internecie:" },
        {
          table: {
            head: ["Kanał", "Co jest sprawdzane"],
            rows: [
              ["Strona internetowa", "Wersja na telefon, przycisk rezerwacji, ceny, godziny otwarcia"],
              ["Profil firmy w Google (wizytówka Google)", "Profil i opinie"],
              ["Facebook i Instagram", "Znajdowane na stronie internetowej salonu"],
              ["Słowa kluczowe", "Słowa kluczowe do wykorzystania i pomysły na marketing"],
            ],
          },
        },
        { img: { src: shot("check-for-free-now-button"), alt: "Pomarańczowy przycisk Check for free now z napisem No email, no sign-up pod nim i początkiem listy What we check", caption: "Lista „What we check” znajduje się tuż pod przyciskiem „Check for free now”." } },
        { p: "Pozycje dotyczące strony odpowiadają temu, co chce wiedzieć nowy klient: czy strona działa na telefonie, gdzie zarezerwować, ile to kosztuje i kiedy jesteście otwarci." },
      ],
    },
    {
      id: "co-przygotowac-do-darmowego-sprawdzenia-salonu",
      title: "Co przygotować do darmowego sprawdzenia salonu",
      blocks: [
        {
          ul: [
            "**Nazwa salonu**, dokładnie taka jak na szyldzie i w internecie.",
            "**Adres salonu.** W filmie z lekcji narzędzie podpowiada pełny adres w trakcie pisania, więc możesz go wybrać.",
            "**Rodzaj salonu**, na przykład salon paznokci, fryzjerski, spa lub pracownia rzęs. Według podpowiedzi na ekranie służy to do słów kluczowych i pomysłów na marketing.",
            "**Adres strony internetowej**, jeśli ją masz. Pole jest opcjonalne i można je zostawić puste. Jeśli je wypełnisz, narzędzie samo znajdzie na niej twój Facebook i Instagram.",
            "**Odpowiedź na jedno pytanie:** czy salon ma profil firmy w Google? Jeśli nie pamiętasz, wybierz „Not sure”.",
          ],
        },
        { note: "Nie potrzebujesz konta i nie zostawiasz adresu e-mail. Napis pod przyciskiem sprawdzania mówi to wprost: bez e-maila, bez rejestracji, a wyniki pojawiają się od razu na miejscu.", kind: "info", title: "Bez rejestracji" },
      ],
    },
    {
      id: "jak-czytac-wynik-widocznosci-salonu-w-internecie",
      title: "Jak czytać wynik widoczności salonu w internecie",
      blocks: [
        { p: "Raport idzie od ogólnego obrazu do szczegółów. Na górze jest wynik widoczności w internecie w skali do 100, z krótkim werdyktem. Niżej są wyniki dla każdego kanału, także do 100, z oceną, na przykład „Strong” albo „Weak”." },
        { img: { src: shot("online-presence-score-out-of-100"), alt: "Góra raportu o widoczności w internecie z pierścieniem wyniku 45 na 100 obwiedzionym złotą ramką i werdyktem Needs attention now pod nazwą salonu" } },
        { p: "Przykładowy salon z filmu pomoże ci to sobie wyobrazić. Poniższe liczby dotyczą wyłącznie tego przykładowego salonu, a nie żadnego wzorca:" },
        {
          table: {
            head: ["Kanał", "Wynik przykładowego salonu", "Ocena"],
            rows: [
              ["Ogółem", "45/100", "Needs attention now"],
              ["Strona internetowa", "0/100", "Weak"],
              ["Profil Google", "90/100", "Strong"],
              ["Facebook", "Brak wyniku", "Not checked"],
              ["Instagram", "Brak wyniku", "Not checked"],
            ],
          },
        },
        { img: { src: shot("website-and-google-profile-scores"), alt: "Dwie karty wyników w raporcie: Website 0 na 100 z oceną Weak, obwiedziona złotą ramką, a pod nią Google profile 90 na 100 z oceną Strong" } },
        { p: "Przykładowy salon nie ma strony internetowej, więc narzędzie nie miało gdzie znaleźć Facebooka i Instagramu, a oba kanały pokazują „Not checked”. To dobre przypomnienie, że kanały zależą od siebie nawzajem." },
        { img: { src: shot("facebook-instagram-not-checked"), alt: "Karty Facebooka i Instagramu w raporcie, obie z oznaczeniem Not checked, bez wyniku, z linkiem View details" } },
        { p: "Nie poprzestawaj na liczbach. Każda karta ma link „View details”, który wyjaśnia, dlaczego kanał dostał taki wynik. Najniższy wynik nie zawsze oznacza pierwsze zadanie, a odpowiada na to następna część raportu." },
      ],
    },
    {
      id: "your-biggest-opportunities-co-zrobic-najpierw",
      title: "„Your biggest opportunities”: co zrobić najpierw",
      blocks: [
        { p: "To najważniejsza część raportu. Wymienia rzeczy, które najbardziej wpływają na to, czy klient wybierze twój salon. Każdy punkt jest ponumerowany, ma etykietę wpływu i pole „What to do”." },
        { img: { src: shot("biggest-opportunity-what-to-do"), alt: "Punkt 1 z Your biggest opportunities z etykietą High impact, napisem Your salon doesn't have a website i polem What to do, obwiedziony złotą ramką", caption: "Każdy punkt ma etykietę wpływu i pole „What to do”." } },
        { p: "W przykładowym salonie z filmu pierwszy punkt to brak strony internetowej. Rada brzmi: załóż darmowy profil i stronę rezerwacji w VaraaAi, bez programowania. Dla salonów w VaraaAi zadania, które sprawdzenie często wskazuje, mają własne poradniki:" },
        {
          table: {
            head: ["Zadanie", "Poradnik"],
            rows: [
              ["Pokaż godziny otwarcia na każdy dzień", "[Ustawianie godzin otwarcia salonu](lesson:gio-mo-cua)"],
              ["Pokaż usługi z cenami", "[Menu usług salonu](lesson:dich-vu) i [wzór cennika salonu](lesson:bang-gia)"],
              ["Miej stronę internetową z przyciskiem rezerwacji", "[Darmowa strona internetowa salonu](lesson:website-salon)"],
              ["Zbieraj więcej opinii w Google", "[Opinie i Google](lesson:danh-gia-google)"],
            ],
          },
        },
        { note: "Wybierz jedno zadanie, dokończ je, a potem uruchom sprawdzenie ponownie. Praca nad nimi po kolei pokazuje, jak po każdym wzrasta wynik, i podpowiada, które zadania naprawdę coś zmieniają.", kind: "tip", title: "Jedno zadanie na raz" },
      ],
    },
    {
      id: "slowa-kluczowe-dla-salonu-paznokci-fryzjerskiego-i-kosmetycz",
      title: "Słowa kluczowe dla salonu paznokci, fryzjerskiego i kosmetycznego: co podpowiada raport",
      blocks: [
        { p: "Pod koniec raportu jest „Keywords to target”. To frazy, które klient może wpisać, szukając salonu takiego jak twój. Pomysły opierają się na rodzaju salonu i okolicy i dotyczą strony, Google, Facebooka i YouTube." },
        { p: "W przykładowym salonie paznokci z filmu podpowiedzi łączą rodzaj salonu z adresem ulicy oraz ze słowami oznaczającymi okolicę, zaufanie, przystępną cenę, rezerwację i opinie." },
        { p: "Najpraktyczniej jest umieścić te frazy tam, gdzie klienci czytają: we wstępie na stronie, w opisie profilu, w podpisach pod postami. Wpisuj je w naturalne zdania, zamiast wklejać całą listę w jednym miejscu." },
      ],
    },
    {
      id: "zapisz-raport-i-sprawdz-ponownie-po-zmianach",
      title: "Zapisz raport i sprawdź ponownie po zmianach",
      blocks: [
        { p: "Naciśnij „Print / Save PDF”, żeby zachować raport. Zapisana kopia to punkt odniesienia: za kilka tygodni, gdy wykonasz podpowiedziane zadania, uruchom sprawdzenie ponownie i porównaj oba wyniki." },
        { img: { src: shot("print-save-pdf-report"), alt: "Podsumowanie na górze raportu z przyciskiem Print / Save PDF obwiedzionym złotą ramką i przyciskiem Check another salon pod nim" } },
        { p: "„Check another salon” wraca do formularza, żeby sprawdzić kolejny salon. Właściciele kilku lokalizacji powinni sprawdzić każdy adres, bo każdy oddział ma w internecie własny profil i adres. Prowadzenie kilku lokalizacji w VaraaAi opisuje lekcja o [oddziałach](lesson:chi-nhanh)." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić darmowy audyt strony internetowej salonu w VaraaAi",
    id: "jak-zrobic-darmowy-audyt-strony-internetowej-salonu-w-varaaa",
    after: "co-przygotowac-do-darmowego-sprawdzenia-salonu",
    lead: "Te sześć kroków idzie w kolejności filmu z lekcji. Od otwarcia narzędzia do przeczytania raportu mija około minuty.",
    steps: [
      {
        name: "Otwórz sprawdzenie salonu",
        text: "Wejdź na varaaai.com, przewiń na sam dół i dotknij „Bezpłatne sprawdzenie salonu” w grupie „Firmy”, albo przejdź od razu do [sprawdzenia salonu](/salon-check). Nie musisz się logować.",
        image: { src: shot("free-salon-check-link-in-footer"), alt: "Dół strony głównej VaraaAi na telefonie, z linkiem Bezpłatne sprawdzenie salonu obwiedzionym złotą ramką w grupie Firmy" },
      },
      {
        name: "Wpisz „Salon name” i „Salon address”",
        text: "W polu „Check your salon” wpisz „Salon name”, a potem „Salon address”. Napisz nazwę tak, jak klienci widzą ją na szyldzie i w internecie, żeby narzędzie znalazło właściwy salon.",
        image: { src: shot("salon-name-and-address-to-check"), alt: "Pole Check your salon z wypełnioną nazwą salonu i polem Salon address obwiedzionym złotą ramką nad podpowiedzianym pełnym adresem" },
      },
      {
        name: "Wybierz „Salon type” i dodaj „Website”, jeśli masz stronę",
        text: "Wybierz „Salon type”, na przykład salon paznokci, fryzjerski, spa lub pracownia rzęs. Jeśli masz stronę internetową, dodaj ją w polu „Website”. Jest opcjonalne, ale ze stroną raport jest pełniejszy, bo narzędzie znajduje na niej twój Facebook i Instagram.",
        image: { src: shot("salon-type-nail-salon"), alt: "Pole rodzaju salonu z wybranym Nail salon obwiedzionym złotą ramką, z opcjonalnym polem Website i pytaniem o Google Business Profile pod nim" },
      },
      {
        name: "Odpowiedz na pytanie o Google i naciśnij „Check for free now”",
        text: "Pod „Does your salon have a Google Business Profile?” wybierz „Yes”, „Not sure” albo „No”. Potem naciśnij „Check for free now”. Nie trzeba podawać e-maila ani się rejestrować, a raport pojawi się po kilku sekundach.",
        image: { src: shot("google-business-profile-question"), alt: "Pytanie Does your salon have a Google Business Profile z opcjami Yes, Not sure i No obwiedzionymi złotą ramką nad pomarańczowym przyciskiem Check for free now" },
      },
      {
        name: "Przeczytaj wynik widoczności w internecie i wyniki kanałów",
        text: "Spójrz na wynik ogólny w skali do 100 na górze raportu, a potem przewiń w dół do wyników dla strony, profilu Google, Facebooka i Instagramu. Naciśnij „View details” pod każdym kanałem, żeby zobaczyć, skąd wzięła się jego ocena.",
      },
      {
        name: "Przeczytaj „Your biggest opportunities”, a potem naciśnij „Print / Save PDF”",
        text: "Przewiń do „Your biggest opportunities” i przeczytaj pole „What to do” przy każdym punkcie. Naciśnij „Print / Save PDF”, żeby zachować raport, albo „Check another salon”, jeśli masz więcej niż jedną lokalizację. Po każdym zadaniu wróć i uruchom sprawdzenie ponownie.",
      },
    ],
  },
  faq: [
    {
      q: "Czy darmowy audyt strony internetowej salonu w VaraaAi wymaga rejestracji albo podania e-maila?",
      a: "Nie. Narzędzie jest darmowe i otwarte dla każdego, bez e-maila i bez rejestracji. Wpisujesz dane salonu, naciskasz „Check for free now”, a wyniki pojawiają się od razu na stronie.",
    },
    {
      q: "Które kanały ocenia sprawdzenie salonu?",
      a: "Cztery kanały: stronę internetową, profil Google, Facebooka i Instagram. Każdy dostaje wynik w skali do 100 i ocenę, na przykład „Strong” albo „Weak”, a do tego jest ogólny wynik widoczności w internecie.",
    },
    {
      q: "Czy mogę sprawdzić salon, który nie ma strony internetowej?",
      a: "Tak. Pole „Website” jest opcjonalne, więc możesz je zostawić puste i zrobić sprawdzenie jak zwykle. Jeśli dodasz stronę, narzędzie użyje jej do znalezienia Facebooka i Instagramu salonu.",
    },
    {
      q: "Która część raportu mówi, co zrobić najpierw?",
      a: "„Your biggest opportunities”. Wymienia rzeczy, które najbardziej wpływają na to, czy klient wybierze twój salon, a każdy punkt ma pole „What to do”, na przykład założenie strony internetowej ze stroną rezerwacji.",
    },
    {
      q: "Jak zapisać raport ze sprawdzenia salonu?",
      a: "Naciśnij „Print / Save PDF” w górnej części raportu, żeby go wydrukować albo zapisać jako PDF. Zapisana kopia pozwala porównać wynik z następnym sprawdzeniem, gdy wykonasz podpowiedziane zadania.",
    },
    {
      q: "Jak sprawdzić salon z kilkoma lokalizacjami?",
      a: "Po przeczytaniu raportu dla jednego salonu naciśnij „Check another salon” i wpisz nazwę oraz adres kolejnej lokalizacji. Każda lokalizacja dostaje własny raport.",
    },
  ],
  related: ["website-salon", "bang-gia", "chia-se-link", "danh-gia-google"],
};

export default article;
