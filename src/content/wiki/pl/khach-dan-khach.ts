import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dan-khach/${name}.webp`;
const shot = (name: string) => `/wiki/khach-dan-khach/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "program-polecen-w-salonie",
  lesson: "khach-dan-khach",
  category: "marketing",
  title: "Program poleceń w salonie: stali klienci udostępniają link zaproszeniowy, znajomy przychodzi, a polecający dostaje 2 punkty",
  metaTitle: "Program poleceń w salonie: link zaproszeniowy i 2 punkty",
  metaDescription:
    "Jak działa program poleceń w salonie w VaraaAi: link zaproszeniowy na karcie lojalnościowej, 60 dni na rezerwację i 2 punkty, gdy znajomy przyjdzie.",
  keyword: "program poleceń",
  keywords: [
    "marketing szeptany",
    "marketing szeptany przykłady",
    "jak zdobyć klientów do salonu fryzjerskiego",
    "polecenie znajomego w salonie nagroda dla klienta",
    "link zaproszeniowy do rezerwacji dla znajomych",
    "jak zdobyć nowych klientów do salonu paznokci",
    "polecaj znajomym i zdobywaj nagrody",
  ],
  excerpt: "Każda karta lojalnościowa ma już własny link zaproszeniowy. Kiedy znajomy zarezerwuje przez niego wizytę i przyjdzie pierwszy raz, polecający dostaje 2 punkty automatycznie, bez żadnej dodatkowej konfiguracji.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("hai-nguoi-ban-om-chao-nhau-trong-salon"),
    alt: "Dwie kobiety serdecznie się przytulają w jasnym salonie, a za nimi dwie inne klientki siedzą na fioletowych krzesłach z filiżankami kawy",
  },
  takeaways: [
    "Karta lojalnościowa każdego klienta **ma już własny link zaproszeniowy**. Nie trzeba niczego dodatkowo ustawiać.",
    "Klient otwiera kartę, przewija do „Invite a friend” i naciska „Copy my invite link” albo przycisk „Share”.",
    "Link jest **pamiętany przez 60 dni**, więc znajomy, który zarezerwuje wizytę trochę później, też się liczy.",
    "Polecający dostaje **2 punkty**, gdy znajomy rzeczywiście przyjdzie po raz pierwszy, a nie w chwili wysłania linku.",
    "Liczą się tylko nowi klienci podczas pierwszej wizyty, a nikt nie może zaprosić samego siebie.",
  ],
  intro: [
    "Program poleceń w salonie odpowiada na pytanie, które zadał sobie każdy właściciel: jaka reklama jest najskuteczniejsza i kosztuje prawie nic? Odpowiedź to stali klienci polecający cię znajomym. Zwykle brakuje tylko łatwego sposobu, żeby mogli to zrobić, i podziękowania, gdy to zrobią.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Referrals: regulars bring new customers”. Zobaczysz, gdzie jest link zaproszeniowy, co widzi znajomy po jego otwarciu, kiedy dodawane są punkty bonusowe i jak powiedzieć o tym klientom, żeby program naprawdę działał.",
  ],
  sections: [
    {
      id: "dlaczego-polecenia-od-stalych-klientow-to-kanal-w-ktory-wart",
      title: "Dlaczego polecenia od stałych klientów to kanał, w który warto włożyć najwięcej wysiłku",
      blocks: [
        { p: "Paznokcie, włosy i rzęsy robi się na własnym ciele, więc słowo znajomej waży więcej niż jakakolwiek reklama. Znajoma, która mówi „tam naprawdę się starają”, odpowiedziała już na największą obawę nowego klienta." },
        { p: "Program poleceń VaraaAi pasuje do małego salonu pod dwoma względami:" },
        {
          ul: [
            "**Nagradzasz tylko prawdziwych klientów.** Punkty bonusowe są dodawane dopiero wtedy, gdy znajomy przyjdzie. Nie ma nowego klienta, nie ma kosztu dla salonu.",
            "**Nikt nie musi niczego zapisywać ręcznie.** System wie dzięki linkowi, kto kogo zaprosił, sam dodaje punkty i sam wysyła polecającemu e-mail.",
          ],
        },
        { p: "Nagrodą są punkty na tej samej karcie lojalnościowej, więc polecenia są odgałęzieniem programu lojalnościowego, który już prowadzisz, a nie osobnym systemem do obsługi. Na ekranie punkty nazywają się „tickets”." },
      ],
    },
    {
      id: "czego-potrzebujesz-na-start-wlaczonych-i-aktywowanych-kart-l",
      title: "Czego potrzebujesz na start: włączonych i aktywowanych kart lojalnościowych",
      blocks: [
        { p: "Same polecenia nie wymagają żadnej konfiguracji. Potrzebujesz dwóch rzeczy, które możesz już mieć:" },
        {
          ol: [
            "Włączonego w panelu salonu programu kart lojalnościowych.",
            "Aktywowanej karty dla klienta.",
          ],
        },
        { p: "Gdy oba warunki są spełnione, link zaproszeniowy jest już wbudowany w kartę każdego klienta. Konfigurację programu i aktywowanie kart opisuje krok po kroku poradnik o [programie lojalnościowym salonu](lesson:the-tich-diem)." },
        { note: "Im więcej klientów ma kartę, tym więcej osób nosi przy sobie link zaproszeniowy. Dlatego pierwsze zadanie to aktywować karty najwierniejszym stałym klientom, którzy chętnie dobrze o tobie mówią.", kind: "tip", title: "Zacznij od najlepszych stałych klientów" },
      ],
    },
    {
      id: "nagroda-za-polecenie-2-punkty-60-dni-i-kto-sie-liczy",
      title: "Nagroda za polecenie: 2 punkty, 60 dni i kto się liczy",
      blocks: [
        { p: "Klienci będą pytać o zasady, więc cały zespół powinien odpowiadać tak samo. Wszystko mieści się w tej tabeli:" },
        {
          table: {
            head: ["Pytanie", "Zasada"],
            rows: [
              ["Co dostaje polecający?", "2 punkty, dodane automatycznie do jego karty lojalnościowej"],
              ["Kiedy punkty są dodawane?", "Gdy znajomy rzeczywiście przyjdzie do salonu po raz pierwszy. Nie w chwili wysłania linku i nie wtedy, gdy znajomy go otworzy"],
              ["Ile czasu ma znajomy na rezerwację?", "Link jest pamiętany przez 60 dni, więc rezerwacja trochę później też się liczy"],
              ["Kto jest liczony jako polecony klient?", "Tylko nowi klienci podczas pierwszej wizyty"],
              ["Czy klienci mogą zaprosić samych siebie?", "Nie"],
              ["Skąd polecający się dowiaduje?", "System wysyła mu e-mail z dobrą wiadomością, gdy punkty zostaną dodane"],
            ],
          },
        },
        { p: "To, czy dwa punkty to dużo, zależy od twojego programu. Jeśli na przykład rabat przysługuje po 5 wizytach, jedno udane polecenie przybliża klienta niemal do połowy drogi. To podziękowanie na tyle duże, że opłaca się udostępnić link." },
      ],
    },
    {
      id: "link-zaproszeniowy-co-widzi-znajomy-po-jego-otwarciu",
      title: "Link zaproszeniowy: co widzi znajomy po jego otwarciu",
      blocks: [
        { p: "Znajomy nie trafia na zimną stronę rejestracji. Link otwiera zaproszenie z imieniem twojego stałego klienta, nazwą i adresem salonu oraz zdaniem wyjaśniającym, że rezerwacja przez ten link pozwala salonowi wiedzieć, kto go przysłał." },
        { img: { src: shot("invitation-page-with-referrer-name"), alt: "Strona zaproszenia z napisem Nam invites you to Lumi Beauty Paris, adresem i wiadomością od Nam obwiedzionymi złotą ramką nad złotym przyciskiem Book now", caption: "Zaproszenie zawiera imię polecającego, więc znajomy od razu wie, kto je przysłał i gdzie jest salon." } },
        { p: "Tuż pod przyciskiem „Book now” są popularne usługi salonu, każda z czasem trwania i ceną. Znajomy widzi, czym salon się zajmuje i ile to kosztuje, zanim się zdecyduje." },
        { img: { src: shot("popular-services-on-invitation-page"), alt: "Lista Popular services na stronie zaproszenia z manicure hybrydowym, pedicure hybrydowym, rzęsami klasycznymi oraz liftingiem i farbowaniem rzęs, każda z minutami i ceną w euro", caption: "Popularne usługi są pobierane z menu usług salonu." } },
        { p: "Zaproszenie korzysta z nazwy, adresu i usług wpisanych dla twojego salonu. Przejrzyste menu z poprawnymi cenami, jak w poradniku o [menu usług salonu](lesson:dich-vu), i [profil salonu](lesson:ho-so-salon) z dobrymi zdjęciami sprawiają, że zaproszenie od twojego stałego klienta jest dużo bardziej przekonujące." },
      ],
    },
    {
      id: "marketing-szeptany-w-salonie-paznokci-lub-spa-kiedy-o-nim-ws",
      title: "Marketing szeptany w salonie paznokci lub spa: kiedy o nim wspomnieć i co powiedzieć",
      blocks: [
        { p: "To, że link zaproszeniowy istnieje, nie znaczy, że klienci o nim wiedzą. Większość otwiera kartę tylko po to, żeby pokazać kod QR do zeskanowania, i nigdy nie przewinęła niżej. Zadaniem salonu jest pokazać im to raz." },
        { p: "Rada z lekcji: wspomnij o tym przy ladzie, tuż po zabiegu, gdy klient jest najbardziej zadowolony. Właśnie wtedy podziwia w lustrze nowe paznokcie albo fryzurę i właśnie wtedy najłatwiej przychodzi mu na myśl znajomy, który powinien wypróbować salon." },
        {
          ul: [
            "**Pokaż to osobiście.** Gdy skanujesz kartę, żeby dodać punkt, poproś klienta, żeby przewinął do „Invite a friend” i spróbował „Copy my invite link”.",
            "**Powiedz, jaka jest nagroda.** Wystarczy jedno krótkie zdanie, na przykład: „Wyślij ten link znajomej, a gdy przyjdzie po raz pierwszy, twoja karta dostanie dwa dodatkowe punkty.”",
            "**Postaw przy recepcji małą tabliczkę** z napisem „Poleć znajomą, dostaniesz 2 punkty”, żeby klienci mogli ją przeczytać, nawet gdy obsługa jest zajęta.",
          ],
        },
        { p: "Możesz też wysłać klientom poradnik o [karcie lojalnościowej salonu](lesson:the-thanh-vien), napisany z ich perspektywy, w którym jest część o zapraszaniu znajomych." },
      ],
    },
    {
      id: "typowe-sytuacje-w-programie-polecen-salonu",
      title: "Typowe sytuacje w programie poleceń salonu",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Wyjaśnienie"],
            rows: [
              ["Klient wysłał link, ale nie ma nowych punktów", "Punkty są dodawane dopiero wtedy, gdy znajomy rzeczywiście przyjdzie po raz pierwszy, a nie w chwili wysłania linku"],
              ["Znajomy otworzył link w zeszłym miesiącu, a rezerwuje dopiero teraz", "Link jest pamiętany przez 60 dni. Rezerwacja w tym czasie nadal się liczy"],
              ["Klient polecił osobę, która już była klientem", "To się nie liczy. Liczą się tylko nowi klienci podczas pierwszej wizyty"],
              ["Klient nie może znaleźć swojego linku zaproszeniowego", "Otwiera kartę lojalnościową i przewija w dół do „Invite a friend”"],
              ["Klient nie ma jeszcze karty", "Najpierw aktywuj dla niego kartę. Link zaproszeniowy jest wbudowany w kartę"],
            ],
          },
        },
        { p: "Aktywuj kartę także poleconemu klientowi już podczas jego pierwszej wizyty. Przed chwilą widział, jak znajomy dostaje nagrodę, więc rozumie program szybciej niż ktokolwiek i może zostać twoim kolejnym polecającym. Inny sposób na dotarcie do nowych klientów przez ich znajomych opisuje poradnik o [sprzedaży kart podarunkowych salonu](lesson:the-qua-tang-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Jak prowadzić program poleceń w salonie krok po kroku",
    id: "jak-prowadzic-program-polecen-w-salonie-krok-po-kroku",
    after: "czego-potrzebujesz-na-start-wlaczonych-i-aktywowanych-kart-l",
    lead: "Pięć kroków idzie za jednym zaproszeniem, od karty twojego stałego klienta do chwili dodania punktów bonusowych.",
    steps: [
      {
        name: "Włącz karty lojalnościowe i aktywuj kartę dla klienta",
        text: "Skonfiguruj program kart lojalnościowych w panelu salonu i aktywuj kartę dla klienta. Nie ma żadnej dodatkowej funkcji do włączenia: link zaproszeniowy jest już na karcie każdego klienta.",
        image: { src: shot("customer-card-in-cardholders-list"), alt: "Lista Cardholders w panelu z kartą Nam pokazującą 2 z 5 punktów, 2 skany i 0 nagród, a niżej sekcja Activate a card for a customer" },
      },
      {
        name: "Pokaż klientowi sekcję „Invite a friend”",
        text: "Poproś klienta, żeby otworzył kartę i przewinął w dół do „Invite a friend”. Sekcja mówi to wprost: gdy znajomy zarezerwuje przez link wizytę i przyjdzie po raz pierwszy, klient dostaje 2 punkty automatycznie.",
        image: { src: shot("invite-a-friend-section-on-card"), alt: "Sekcja Invite a friend na karcie klienta obwiedziona złotą ramką, z plakietką +2 punkty, złotym przyciskiem Copy my invite link i okrągłym przyciskiem udostępniania" },
      },
      {
        name: "Klient naciska „Copy my invite link” albo „Share”",
        text: "Klient naciska „Copy my invite link”, żeby wkleić link, gdzie chce, albo przycisk „Share”, żeby wysłać go w wiadomości lub w mediach społecznościowych. Każdy klient ma własny link, więc system wie, kto jest polecającym.",
        image: { src: shot("share-button-invite-link"), alt: "Okrągły przycisk udostępniania obok Copy my invite link obwiedziony złotą ramką w sekcji Invite a friend na karcie" },
      },
      {
        name: "Znajomy otwiera link i naciska „Book now”",
        text: "Znajomy otwiera link i widzi zaproszenie z imieniem twojego stałego klienta i popularnymi usługami salonu. Naciska „Book now” i wybiera usługę oraz termin. Link jest pamiętany przez 60 dni, więc rezerwacja trochę później też się liczy.",
        image: { src: shot("friend-presses-book-now"), alt: "Zaproszenie do Lumi Beauty Paris ze złotym przyciskiem Book now obwiedzionym złotą ramką, pod wiadomością od Nam do znajomego" },
      },
      {
        name: "Znajomy przychodzi, a polecający dostaje 2 punkty",
        text: "Gdy znajomy przyjdzie do salonu po raz pierwszy, system dodaje polecającemu 2 punkty i wysyła mu e-mail z tą wiadomością. Nie musisz niczego naciskać. Gdy następnym razem zobaczysz swojego stałego klienta, osobiste podziękowanie zachęci go do kolejnych poleceń.",
      },
    ],
  },
  faq: [
    {
      q: "Czy program poleceń w salonie w VaraaAi wymaga osobnej konfiguracji?",
      a: "Nie. Potrzebujesz tylko włączonego programu kart lojalnościowych i aktywowanej karty dla klienta. Link zaproszeniowy jest już wbudowany w kartę każdego klienta.",
    },
    {
      q: "Co dostaje polecający, gdy znajomy przyjdzie do salonu?",
      a: "Polecający dostaje 2 punkty na swoją kartę lojalnościową. System dodaje je automatycznie i wysyła polecającemu e-mail.",
    },
    {
      q: "Kiedy dodawane są punkty bonusowe?",
      a: "Gdy znajomy rzeczywiście przyjdzie do salonu po raz pierwszy. Nie są dodawane w chwili wysłania linku ani gdy znajomy go otworzy, więc salon nic nie płaci, dopóki nie przyjdzie nowy klient.",
    },
    {
      q: "Jak długo ważny jest link zaproszeniowy?",
      a: "Link jest pamiętany przez 60 dni. Znajomy, który zarezerwuje wizytę później, ale w ciągu tych 60 dni, nadal liczy się polecającemu.",
    },
    {
      q: "Czy klient może zaprosić samego siebie, żeby zdobyć punkty?",
      a: "Nie. Liczą się tylko nowi klienci podczas pierwszej wizyty, a nikt nie może zaprosić samego siebie.",
    },
    {
      q: "Gdzie klient znajdzie swój link zaproszeniowy?",
      a: "Otwiera swoją kartę lojalnościową, przewija w dół do „Invite a friend” i naciska „Copy my invite link” albo przycisk „Share”, żeby wysłać go znajomym.",
    },
  ],
  related: ["the-tich-diem", "the-khach-quen", "the-qua-tang-salon", "the-thanh-vien"],
};

export default article;
