import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fanpage/${name}.webp`;
const shot = (name: string) => `/wiki/fanpage/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "post-promocyjny-dla-salonu",
  lesson: "fanpage",
  category: "marketing",
  title: "Post promocyjny dla salonu: jak w Fanpage VaraaAi poinformować stałych klientów o ofertach i nowych stylizacjach",
  metaTitle: "Post promocyjny dla salonu: oferty na Fanpage VaraaAi",
  metaDescription:
    "Jak publikować na Fanpage VaraaAi: napisz tekst, wybierz etykietę, dodaj przycisk Book now, zdjęcia lub wideo, zaplanuj i przypnij post dla stałych klientów.",
  keyword: "post promocyjny",
  keywords: [
    "post promocyjny facebook",
    "fanpage salonu w VaraaAi",
    "jak napisać post z ofertą dla salonu paznokci",
    "jak poinformować stałych klientów o promocji w salonie",
    "zaplanować post dla salonu",
    "przypiąć post na górze strony",
    "co publikować w salonie paznokci, fryzjerskim i kosmetycznym",
  ],
  excerpt: "Napisz tekst, wybierz etykietę, dodaj przycisk „Book now” i zdjęcie, a potem opublikuj. Klienci, którzy obserwują salon, zobaczą post od razu w swoim kanale.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-quen-gap-nhau-tai-khu-cho-cua-salon"),
    alt: "Dwie kobiety śmieją się i witają uściskiem w słonecznej poczekalni salonu, a za nimi dwie inne klientki siedzą na fioletowych krzesłach z filiżankami kawy",
  },
  takeaways: [
    "Każdy salon w VaraaAi ma **własny Fanpage**. Klienci, którzy obserwują salon, widzą nowe posty od razu w swoim kanale.",
    "Fanpage jest publiczny: oprócz obserwujących posty na fanpage'u twojego salonu może przeczytać każdy.",
    "Dodaj przycisk **„Book now”** pod ofertą, żeby klienci jednym dotknięciem przechodzili wprost na twoją stronę rezerwacji.",
    "**„Schedule”** publikuje post w wybranym dniu i o wybranej porze. **„Pin to top”** służy do ważnych postów.",
    "Po opublikowaniu naciśnij „View fanpage”, żeby zobaczyć stronę tak, jak widzą ją klienci, albo „Copy link”, żeby ją udostępnić.",
  ],
  intro: [
    "Napisanie postu promocyjnego dla salonu wydaje się proste, ale prawdziwe pytanie brzmi, czy dotrze do właściwych osób. Masz nowe stylizacje albo weekendową ofertę, a najbardziej potrzebują o tym wiedzieć klienci, którzy już u ciebie byli. W VaraaAi każdy salon ma własny Fanpage właśnie do tego: publikujesz, a klienci obserwujący salon widzą post od razu w swoim kanale.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Fanpage: post for your followers”. Opublikujesz post z etykietą, zdjęciem i przyciskiem rezerwacji, dowiesz się, kiedy planować, a kiedy przypinać, i zobaczysz fanpage swojego salonu dokładnie tak, jak widzą go klienci.",
  ],
  sections: [
    {
      id: "czym-jest-fanpage-salonu-w-varaaai-i-kto-widzi-twoje-posty",
      title: "Czym jest Fanpage salonu w VaraaAi i kto widzi twoje posty",
      blocks: [
        { p: "Fanpage to kanał nowości twojego salonu w VaraaAi. Linijka na górze strony w panelu dobrze to podsumowuje: publikuj oferty, nowe prace i nowości. Twoje posty mogą czytać dwie grupy osób:" },
        {
          ul: [
            "**Klienci, którzy obserwują salon.** Nowe posty pojawiają się u nich od razu w kanale, bez szukania.",
            "**Każdy, kto otworzy fanpage twojego salonu.** Fanpage jest publiczny, więc posty mogą przeczytać także osoby, które cię nie obserwują.",
          ],
        },
        { p: "Wartość tkwi w pierwszej grupie. Większość obserwujących to klienci, którzy już u ciebie byli, czyli osoby, które najchętniej wrócą, gdy usłyszą o czymś nowym. To, jak klienci obserwują salon i czytają swój kanał, opisuje poradnik o [obserwowaniu salonu dla ofert](lesson:theo-doi-salon)." },
        { img: { src: shot("salon-fanpage-as-customers-see-it"), alt: "Fanpage Lumi Beauty Paris tak, jak widzą go klienci, ze zdjęciem w tle salonu, okrągłym logo, liczbą postów i obserwujących oraz przyciskami Following i Book obwiedzionymi złotą ramką", caption: "Fanpage widziany przez klientów: nazwa salonu, liczba postów i obserwujących oraz przycisk „Book” tuż pod nimi." } },
        { p: "Na górze strony „Fanpage” w panelu są cztery liczby: „Posts”, „Followers”, „Likes” i „Comments”. Mówią, ile osób dostanie twój następny post." },
      ],
    },
    {
      id: "o-czym-zdecydowac-zanim-opublikujesz-post-dla-salonu-paznokc",
      title: "O czym zdecydować, zanim opublikujesz post dla salonu paznokci, fryzjerskiego lub kosmetycznego",
      blocks: [
        { p: "Publikowanie jest szybkie, jeśli wcześniej przemyślisz te cztery sprawy:" },
        {
          ul: [
            "**O czym jest post.** Jeden post powinien nieść jedną nowinę: ofertę, nową stylizację albo komunikat.",
            "**Jakie zdjęcie lub wideo mu towarzyszy.** Jeden post może zawierać kilka zdjęć. Prawdziwe zdjęcia salonu i prawdziwych prac twojego zespołu przekonują bardziej niż obrazki z internetu.",
            "**Co klienci mają zrobić po przeczytaniu.** Zarezerwować wizytę, obejrzeć produkty albo zadzwonić. Od odpowiedzi zależy, jaki przycisk trafi pod post.",
            "**Publikować teraz czy później.** Jeśli post ma wyjść o innej porze, użyj „Schedule”.",
          ],
        },
        { note: "Przycisk „Book now” prowadzi klientów na stronę rezerwacji twojego salonu. Upewnij się, że usługa z posta jest w [menu usług salonu](lesson:dich-vu) z właściwą nazwą i ceną, żeby klienci znaleźli ją od razu po wejściu.", kind: "info", title: "Zanim dodasz przycisk rezerwacji" },
      ],
    },
    {
      id: "wybor-wlasciwej-etykiety-i-przycisku-do-postu",
      title: "Wybór właściwej etykiety i przycisku do postu",
      blocks: [
        { p: "„Label” mówi klientom, jaki to rodzaj postu, zanim przeczytają tekst. W opublikowanym poście etykieta pojawia się tuż nad tekstem. Są cztery etykiety i opcja „No label”:" },
        {
          table: {
            head: ["Etykieta", "Proponowane użycie"],
            rows: [
              ["„Offer”", "Oferty ograniczone czasowo, rabaty, prezent do zabiegu"],
              ["„New work”", "Zdjęcia paznokci, fryzur lub rzęs, które twój zespół właśnie wykonał"],
              ["„News”", "Zmienione godziny otwarcia, dni wolne, nowa usługa"],
              ["„Beauty tip”", "Wskazówki dotyczące pielęgnacji po zabiegu"],
            ],
          },
        },
        { img: { src: shot("choose-post-label-offer-new-work"), alt: "Opcje Label: No label, Offer, wybrane New work, News i Beauty tip obwiedzione złotą ramką, a pod nimi opcje Button" } },
        { p: "„Button” to to, co klient ma zrobić dalej. Są trzy przyciski i opcja „None”:" },
        {
          table: {
            head: ["Przycisk", "Najlepszy do"],
            rows: [
              ["„Book now”", "Ofert i nowych prac. Klienci dotykają go i trafiają wprost na twoją stronę rezerwacji"],
              ["„Shop products”", "Postów o produktach, które sprzedaje twój salon"],
              ["„Call now”", "Postów, przy których klienci muszą porozmawiać z salonem bezpośrednio"],
              ["„None”", "Komunikatów, przy których klienci nie muszą nic robić"],
            ],
          },
        },
        { img: { src: shot("button-under-post-book-now"), alt: "Opcje Button: None, wybrane Book now, Shop products i Call now obwiedzione złotą ramką, a pod nimi Photos, Video, Schedule, Pin to top i Post" } },
        { note: "Dodaj przycisk „Book now” pod ofertą, żeby klienci mogli zarezerwować wizytę jednym dotknięciem. Oferta bez przycisku zostawia klientom samodzielne szukanie twojej strony rezerwacji, a wielu odłoży to na później i zapomni.", kind: "tip", title: "Oferta zawsze potrzebuje przycisku" },
      ],
    },
    {
      id: "planowanie-postu-i-przypinanie-go-na-gorze-fanpage-a",
      title: "Planowanie postu i przypinanie go na górze fanpage'a",
      blocks: [
        { p: "Dwa małe przyciski obok „Photos” i „Video” rozwiązują dwa różne problemy." },
        { h3: "„Schedule”: pisz, gdy masz czas, publikuj, gdy to ważne" },
        { p: "Naciśnij „Schedule”, wybierz datę i godzinę, a post pojawi się w tym momencie. Właściciele salonów często mają wolne ręce dopiero pod koniec dnia, po zamknięciu. Możesz wtedy napisać post i zaplanować go na następny dzień, zamiast pamiętać o sięgnięciu po telefon w środku pracowitej zmiany." },
        { h3: "„Pin to top”: ważny post zawsze na początku" },
        { p: "Każdy nowy post spycha starsze w dół. Przy ważnym poście, na przykład ofercie trwającej cały miesiąc, naciśnij „Pin to top”, żeby osoby otwierające fanpage zobaczyły go jako pierwszy." },
        { img: { src: shot("schedule-and-pin-to-top"), alt: "Pole tworzenia posta z przyciskiem Schedule obwiedzionym złotą ramką, obok Photos 1/6, Video i Pin to top, a niżej przycisk Post", caption: "Rząd przycisków pod polem tworzenia posta: „Photos”, „Video”, „Schedule”, „Pin to top” i przycisk „Post”." } },
      ],
    },
    {
      id: "jak-napisac-oferte-salonu-paznokci-ktora-przynosi-rezerwacje",
      title: "Jak napisać ofertę salonu paznokci, która przynosi rezerwacje",
      blocks: [
        { p: "Przykładowy post w filmie z lekcji to zwarty wzór: grudniowa oferta z 15% zniżki na każdą usługę żelową przy rezerwacji online przed 20., zakończona słowami „Do zobaczenia w Lumi Beauty Paris”. Te 15% to tylko przykład z filmu, ale tę strukturę warto skopiować." },
        {
          table: {
            head: ["Post musi odpowiedzieć", "W przykładzie z filmu"],
            rows: [
              ["Jaka jest oferta", "Zniżka procentowa"],
              ["Której usługi dotyczy", "Każdej usługi żelowej"],
              ["Pod jakim warunkiem", "Rezerwacja online"],
              ["Do kiedy", "Przed 20."],
            ],
          },
        },
        { p: "Post, który zawiera te cztery informacje, oszczędza klientom pisania z pytaniem. Dodaj etykietę „Offer”, zdjęcie i przycisk „Book now”." },
        { img: { src: shot("december-offer-post-with-book-now"), alt: "Post Lumi Beauty Paris z tekstem grudniowej oferty, zdjęciem klientki relaksującej się w spa i przyciskiem Book now poniżej" } },
        { p: "Fanpage dociera do klientów, którzy już obserwują salon. Do pozostałych nadal potrzebujesz innych kanałów, na przykład [linku do rezerwacji salonu](lesson:chia-se-link) albo [email marketingu](lesson:email-marketing)." },
      ],
    },
    {
      id: "po-opublikowaniu-podglad-fanpage-a-udostepnienie-linku-i-typ",
      title: "Po opublikowaniu: podgląd fanpage'a, udostępnienie linku i typowe sytuacje",
      blocks: [
        { p: "Post pojawia się na Fanpage twojego salonu od razu, ze zdjęciem i wybranym przyciskiem. Klienci mogą go polubić, skomentować i udostępnić, a cztery liczby na górze „Fanpage” zmieniają się odpowiednio." },
        { img: { src: shot("like-comment-share-on-post"), alt: "Dół postu ze zdjęciem ze spa, przyciskiem Book now oraz przyciskami Like, Comment i Share obwiedzionymi złotą ramką" } },
        { p: "Naciśnij „View fanpage”, żeby zobaczyć stronę dokładnie tak, jak widzą ją klienci. Naciśnij „Copy link”, żeby dostać adres fanpage'a i wysłać go klientom w wiadomości albo dodać do mediów społecznościowych salonu. Każdy, kto otworzy link, może przeczytać posty, bo fanpage jest publiczny." },
        { img: { src: shot("view-fanpage-and-copy-link"), alt: "Góra Fanpage w panelu z przyciskami View fanpage i Copy link obwiedzionymi złotą ramką, nad licznikiem Posts pokazującym 1", caption: "Po pierwszym poście licznik „Posts” na górze „Fanpage” pokazuje 1." } },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Chcesz, żeby post wyszedł jutro", "Naciśnij „Schedule” i wybierz datę oraz godzinę"],
              ["Ofertę spychają w dół nowe posty", "Naciśnij „Pin to top” przy ofercie"],
              ["Klienci czytają post, ale nie rezerwują", "W „Button” wybierz „Book now”"],
              ["Chcesz wiedzieć, jak klienci widzą fanpage", "Naciśnij „View fanpage”"],
              ["Fanpage ma niewielu obserwujących", "Naciśnij „Copy link” i wyślij link do fanpage'a stałym klientom"],
            ],
          },
        },
        { p: "Jeśli chcesz mieć też pełną stronę wizytówkę z usługami, zespołem i opiniami, zajrzyj do poradnika o [darmowej stronie internetowej salonu](lesson:website-salon). „Strona docelowa” znajduje się w panelu tuż obok „Fanpage”." },
      ],
    },
  ],
  howTo: {
    title: "Jak opublikować post promocyjny salonu na Fanpage VaraaAi",
    id: "jak-opublikowac-post-promocyjny-salonu-na-fanpage-varaaai",
    after: "o-czym-zdecydowac-zanim-opublikujesz-post-dla-salonu-paznokc",
    lead: "Te siedem kroków idzie za filmem z lekcji, od pola tworzenia posta do sprawdzenia fanpage'a.",
    steps: [
      {
        name: "Otwórz „Fanpage”",
        text: "W panelu dotknij „Fanpage”. Na górze są twoje posty, obserwujący, polubienia i komentarze. Pole do pisania posta jest tuż pod nimi.",
        image: { src: shot("posts-followers-likes-comments"), alt: "Góra Fanpage z czterema licznikami Posts, Followers, Likes i Comments obwiedzionymi złotą ramką, a niżej pole tworzenia posta" },
      },
      {
        name: "Napisz tekst w polu posta",
        text: "Wpisz post w polu, które pyta, co nowego dzieje się dziś w salonie. Pisz krótko i główną nowinę umieść w pierwszym zdaniu: jaka jest oferta, na którą usługę i do kiedy. Klienci przewijający kanał czytają tylko pierwsze linijki.",
        image: { src: shot("write-salon-post-text"), alt: "Pole tworzenia posta obwiedzione złotą ramką z tekstem New this week: soft almond nails in our winter colours, a pod nim zdjęcie i opcje Label" },
      },
      {
        name: "Wybierz „Label”",
        text: "Dotknij jednej z czterech etykiet: „Offer”, „New work”, „News” albo „Beauty tip”. Etykieta pojawia się nad tekstem posta i pomaga klientom rozpoznać rodzaj nowiny, zanim ją przeczytają.",
      },
      {
        name: "Wybierz „Button”",
        text: "Wybierz przycisk, który klienci dotkną po przeczytaniu: „Book now”, „Shop products” albo „Call now”. Przy ofercie wybierz „Book now”, żeby klienci trafiali wprost na twoją stronę rezerwacji.",
      },
      {
        name: "Dotknij „Photos” albo „Video”, żeby dodać obrazy",
        text: "Dotknij „Photos” albo „Video” i wybierz plik. Jeden post może zawierać kilka zdjęć; w filmie z lekcji licznik obok „Photos” po pierwszym zdjęciu pokazuje 1/6. Dodane zdjęcia pojawiają się tuż pod tekstem, więc możesz je sprawdzić.",
        image: { src: shot("photo-added-to-salon-post"), alt: "Dopiero co dodane do posta zdjęcie ze spa obwiedzione złotą ramką pod tekstem, a niżej opcje Label i Button" },
      },
      {
        name: "W razie potrzeby dotknij „Schedule” albo „Pin to top”",
        text: "Żeby opublikować post o innej porze, dotknij „Schedule” i wybierz datę oraz godzinę. Przy ważnym poście dotknij „Pin to top”. Obie opcje są dodatkowe, a przy codziennych postach można pominąć ten krok.",
      },
      {
        name: "Dotknij „Post”, a potem „View fanpage”",
        text: "Dotknij „Post”. Post pojawi się od razu na Fanpage twojego salonu, ze zdjęciem i przyciskiem „Book now”. Potem dotknij „View fanpage”, żeby zobaczyć stronę tak, jak widzą ją klienci, albo „Copy link”, żeby im ją wysłać.",
        image: { src: shot("post-button-on-fanpage"), alt: "Czarny przycisk Post na dole pola tworzenia posta obwiedziony złotą ramką, a nad nim przyciski Photos, Video, Schedule i Pin to top" },
      },
    ],
  },
  faq: [
    {
      q: "Kto widzi posty na Fanpage salonu w VaraaAi?",
      a: "Klienci, którzy obserwują salon, widzą nowe posty od razu w swoim kanale. Fanpage jest też publicznym kanałem salonu, więc posty na nim może przeczytać każdy.",
    },
    {
      q: "Jak zaplanować post, żeby wyszedł jutro?",
      a: "W polu tworzenia posta dotknij „Schedule” i wybierz datę oraz godzinę. Post pojawi się w tym momencie, bez konieczności ponownego otwierania aplikacji.",
    },
    {
      q: "Jaki przycisk pod postem promocyjnym najszybciej prowadzi do rezerwacji?",
      a: "Przycisk „Book now”. Klienci dotykają go i trafiają wprost na stronę rezerwacji twojego salonu, więc powinien być pod każdą ofertą.",
    },
    {
      q: "Jakie etykiety może mieć post na Fanpage?",
      a: "Są cztery etykiety: „Offer”, „New work”, „News” i „Beauty tip”. Możesz też wybrać „No label”, jeśli post do żadnej nie pasuje.",
    },
    {
      q: "Kiedy użyć „Pin to top”?",
      a: "Przy ważnym poście, który klienci mają zobaczyć jako pierwszy, na przykład przy trwającej ofercie. Dotknij „Pin to top” w polu tworzenia posta przed publikacją.",
    },
    {
      q: "Jak wysłać klientom fanpage mojego salonu?",
      a: "W „Fanpage” w panelu dotknij „Copy link”, żeby dostać adres fanpage'a i wysłać go klientom. Przed udostępnieniem możesz też dotknąć „View fanpage”, żeby zobaczyć stronę tak, jak widzą ją klienci.",
    },
  ],
  related: ["website-salon", "chia-se-link", "email-marketing", "theo-doi-salon"],
};

export default article;
