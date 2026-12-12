import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/website-salon/${name}.webp`;
const shot = (name: string) => `/wiki/website-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-zalozyc-strone-internetowa-za-darmo-dla-salonu",
  lesson: "website-salon",
  category: "marketing",
  title: "Jak założyć stronę internetową za darmo dla salonu: 8 kroków do własnej strony z cennikiem, opiniami i przyciskiem rezerwacji",
  metaTitle: "Jak założyć stronę internetową za darmo dla salonu: 8 kroków",
  metaDescription:
    "Jak właściciele salonów budują własną stronę w VaraaAi: kolory, sekcja główna, sekcje strony, podgląd i publikacja. Za darmo, z przyciskiem rezerwacji.",
  keyword: "jak założyć stronę internetową za darmo",
  keywords: [
    "strona internetowa dla salonu fryzjerskiego",
    "strona internetowa salonu beauty",
    "darmowa strona internetowa",
    "strona internetowa dla fryzjera",
    "strona internetowa salonu paznokci z rezerwacją online",
    "jak opublikować stronę salonu",
    "co napisać na stronie głównej salonu",
  ],
  excerpt: "Wybierz zestaw kolorów, napisz kilka linijek w sekcji głównej, włącz wybrane sekcje i włącz „Publish”. Usługi, zespół i opinie pochodzą z danych, które już masz.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-tao-kieu-cho-khach-trong-salon-co-dien"),
    alt: "Fryzjerka w białej bluzie układa włosy blondynki siedzącej przy wysokim oknie w salonie ze złoconymi lustrami i żyrandolem",
  },
  takeaways: [
    "Strona internetowa twojego salonu znajduje się w zakładce **„Strona docelowa”** w panelu. Możesz zbudować ją samodzielnie, bez zatrudniania grafika.",
    "Wybierz styl w **„Website colours”**, a cała strona zmieni kolor naraz.",
    "Sekcje oznaczone **„Automatic”** (usługi, zespół, opinie) korzystają z danych, które salon już ma, więc niczego nie wpisujesz dwa razy.",
    "Dopóki strona jest **wersją roboczą**, klienci jej nie widzą. Dopiero po włączeniu **„Publish”** każdy może ją otworzyć.",
    "Naciśnij „Copy link”, żeby wysłać klientom adres strony albo dodać go na Facebooku, Instagramie i w Mapach Google.",
  ],
  intro: [
    "Jak założyć stronę internetową za darmo? Wielu właścicieli salonów o tym myśli, ale zatrzymuje się na pierwszym pytaniu: kto ją zbuduje i kto będzie ją poprawiać przy każdej zmianie cen. Dla salonu, który jest już w VaraaAi, odpowiedź jest w panelu. Usługi, personel i opinie, które już masz, składają się w stronę internetową z przyciskiem rezerwacji, a tobie zostaje wybrać kolory i napisać krótkie wprowadzenie.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Your salon's own website”. Wybierzesz zestaw kolorów, napiszesz sekcję główną, zdecydujesz, które sekcje pojawią się na stronie głównej, a potem opublikujesz stronę i wyślesz link klientom.",
  ],
  sections: [
    {
      id: "dlaczego-salon-paznokci-fryzjerski-lub-kosmetyczny-potrzebuj",
      title: "Dlaczego salon paznokci, fryzjerski lub kosmetyczny potrzebuje własnej strony internetowej",
      blocks: [
        { p: "Nowi klienci zwykle sprawdzają salon w internecie, zanim przyjdą. Chcą wiedzieć, jak wygląda, co oferuje, ile to kosztuje i co mówią inni. Strona w mediach społecznościowych odpowiada na część tych pytań, ale informacje są rozproszone po starych postach. Strona internetowa zbiera je wszystkie pod jednym adresem." },
        { p: "Strona z tej lekcji pokazuje nazwę salonu, wprowadzenie, menu z cenami, zespół, opinie i przycisk „Zarezerwuj teraz”, który cały czas jest na widoku. Klienci mogą ją przeczytać i zarezerwować wizytę na miejscu, bez przechodzenia do telefonu czy wiadomości." },
        { img: { src: shot("salon-website-on-a-phone"), alt: "Strona internetowa salonu Lumi Beauty Paris na telefonie z dużym nagłówkiem Refined beauty in the heart of Paris obwiedzionym złotą ramką nad krótkim wprowadzeniem", caption: "Strona, którą widzą klienci: nazwa salonu na górze, nagłówek, wprowadzenie i przycisk rezerwacji." } },
        { p: "Nie musisz nikogo zatrudniać. Wszystko dzieje się na jednej stronie panelu, a VaraaAi jest darmowe dla właścicieli salonów." },
      ],
    },
    {
      id: "co-przygotowac-zanim-zbudujesz-strone-internetowa-salonu",
      title: "Co przygotować, zanim zbudujesz stronę internetową salonu",
      blocks: [
        { p: "Większość treści strony pochodzi z tego, co salon już ma. Zanim otworzysz „Strona docelowa”, sprawdź trzy rzeczy, które już istnieją, i przygotuj trzy rzeczy, które napiszesz:" },
        {
          table: {
            head: ["Czego potrzebujesz", "Skąd to pochodzi"],
            rows: [
              ["Usługi z cenami", "Wpisane w „Usługi”. Strona je pobiera"],
              ["Zespół: zdjęcie, imię i stanowisko", "Z listy personelu salonu"],
              ["Opinie klientów", "Zatwierdzone opinie ze średnią oceną"],
              ["Tytuł i kilka linijek wprowadzenia", "Piszesz je w sekcji głównej"],
              ["Zdjęcia w slajderze, do 5", "Zdjęcia salonu lub twoich najlepszych prac, wgrywane przez ciebie"],
              ["Tekst na przycisku", "Ustawiasz go w „Button label”, na przykład Book now"],
            ],
          },
        },
        { p: "Jeśli menu usług jest jeszcze puste albo personel nie ma zdjęć, zrób to najpierw. Zajrzyj do poradników o [menu usług salonu](lesson:dich-vu) i [zarządzaniu personelem salonu](lesson:nhan-vien). Znaczenie ma też kolejność usług, bo „Signature services” pokazuje twoje pierwsze 6 usług w kolejności, w jakiej je ułożono przeciąganiem." },
      ],
    },
    {
      id: "wybierz-kolory-strony-ktore-pasuja-do-salonu",
      title: "Wybierz kolory strony, które pasują do salonu",
      blocks: [
        { p: "„Website colours” ma pięć stylów. Dotknij jednego, a cała strona zmieni kolor naraz, więc wypróbuj każdy i zobacz, który najbardziej przypomina twój salon. Każdy zestaw kolorów ma na ekranie krótki opis:" },
        {
          table: {
            head: ["Zestaw kolorów", "Opis na ekranie"],
            rows: [
              ["Rose", "„Soft and feminine” (delikatny i kobiecy)"],
              ["Champagne", "„Elegant and warm” (elegancki i ciepły)"],
              ["Black & Gold", "„Luxurious and bold” (luksusowy i śmiały)"],
              ["Emerald", "„Natural and refined” (naturalny i wyrafinowany)"],
              ["Lavender", "„Modern and subtle” (nowoczesny i subtelny)"],
            ],
          },
        },
        { img: { src: shot("five-website-colour-sets"), alt: "Zestawy kolorów strony z Rose i Champagne u góry oraz Black and Gold, Emerald i Lavender obwiedzionymi złotą ramką poniżej" } },
        { note: "Wybierz zestaw kolorów najbliższy prawdziwym kolorom salonu: ścianom, fotelom, logo. Klient, który obejrzy stronę, a potem wejdzie do salonu, rozpozna miejsce, które przed chwilą widział w telefonie.", kind: "tip", title: "Wybieraj dla salonu, nie według własnego gustu" },
      ],
    },
    {
      id: "co-napisac-w-sekcji-glownej-strony-glownej-salonu",
      title: "Co napisać w sekcji głównej strony głównej salonu",
      blocks: [
        { p: "Sekcja główna (Hero) to pierwsze wrażenie klienta. Ma układ, trzy pola tekstowe, zdjęcia w slajderze i przycisk. Trzy pola tekstowe pełnią trzy różne role:" },
        {
          table: {
            head: ["Pole", "Co napisać", "Przykład z filmu z lekcji"],
            rows: [
              ["„Small line above the title”", "Rodzaj salonu i miejsce, w którym jest", "Nail & Lash Studio · Paris"],
              ["„Title”", "Krótka linijka o tym, co oferuje salon", "Refined beauty in the heart of Paris"],
              ["„Text”", "Dwa zdania: czym się zajmujesz, jak wygląda lokal, jak zarezerwować", "Nails, lashes and skincare in a calm, luxurious setting. Book online in under a minute."],
            ],
          },
        },
        { p: "„Layout” ma cztery opcje: „Full-screen photo”, „Image on the right”, „Image on the left” i „Text only”. Jeśli masz dobre zdjęcia salonu, pozwól, żeby zdjęcie zajęło miejsce. Jeśli nie masz jeszcze zdjęcia, które ci się podoba, zacznij od „Text only” i zmień później." },
        { p: "„Slider images (up to 5)” przyjmuje do pięciu zdjęć, które obracają się automatycznie na stronie głównej. Według podpowiedzi na ekranie, jeśli nie wgrasz żadnego, pokazywany jest domyślny slajd. Prawdziwe zdjęcia twojego salonu przekonują bardziej, więc zastąp go, gdy tylko możesz." },
        { p: "Na końcu sekcji są „Button label”, czyli tekst na przycisku, i „Button links to”, czyli dokąd prowadzi. W filmie przycisk ma napis „Book now” i prowadzi na stronę rezerwacji. Pamiętaj, żeby nacisnąć „Save”, zanim przewiniesz do pozostałych sekcji." },
      ],
    },
    {
      id: "sekcje-strony-glownej-ktore-wypelniaja-sie-same-a-ktore-pisz",
      title: "Sekcje strony głównej: które wypełniają się same, a które piszesz",
      blocks: [
        { p: "Pod sekcją główną jest lista pozostałych sekcji strony głównej. Każda ma po prawej przełącznik, żeby ją pokazać lub ukryć. Sekcje oznaczone „Automatic” korzystają z istniejących danych twojego salonu." },
        {
          table: {
            head: ["Sekcja", "Co pokazuje", "Dane"],
            rows: [
              ["About", "Twoją historię i to, co wyróżnia salon", "Piszesz ją"],
              ["Signature services", "Twoje pierwsze 6 usług, w kolejności, w jakiej je ułożono przeciąganiem", "Automatic"],
              ["Highlights", "Oferty, pakiety albo powody, żeby wybrać twój salon", "Piszesz je"],
              ["Gallery", "Do 8 zdjęć twojego lokalu i najlepszych prac", "Wgrywasz zdjęcia"],
              ["Team", "Zdjęcie, imię i stanowisko z listy personelu", "Automatic"],
              ["Customer reviews", "Zatwierdzone opinie ze średnią oceną", "Automatic"],
            ],
          },
        },
        { img: { src: shot("team-and-reviews-marked-automatic"), alt: "Sekcje Highlights, Gallery, Team i Customer reviews, każda z przełącznikiem po prawej, a Team i Customer reviews z etykietą Automatic", caption: "„Team” i „Customer reviews” są oznaczone „Automatic” i pokazują, ile mają pozycji." } },
        { p: "Przełączniki pomagają uniknąć częstego błędu na domowych stronach: pustych sekcji. Nowy salon bez opinii może wyłączyć „Customer reviews” i włączyć je ponownie, gdy opinie się pojawią. Jeśli pracujesz w salonie jednoosobowo, możesz wyłączyć „Team”, jeśli uważasz, że nie jest potrzebny." },
        { img: { src: shot("customer-reviews-on-salon-website"), alt: "Sekcja z opiniami na stronie salonu ze średnią 5,0 gwiazdki z 2 opinii i komentarzem klientki chwalącym staranną pracę i miły personel" } },
      ],
    },
    {
      id: "wersja-robocza-publikacja-i-wyslanie-klientom-linku-do-stron",
      title: "Wersja robocza, publikacja i wysłanie klientom linku do strony",
      blocks: [
        { p: "Nowa strona zaczyna jako wersja robocza. Status mówi, że klienci jeszcze jej nie widzą, a tylko ty możesz ją obejrzeć przyciskiem „Preview”. Dzięki temu możesz edytować, jak długo chcesz, i nikt nie zobaczy na wpół gotowej strony." },
        { p: "Gdy ci się podoba, włącz „Publish”. Status zmienia się na „Live”, a przycisk podglądu staje się „View website”. Od tej chwili każdy, kto ma link, może otworzyć stronę." },
        { img: { src: shot("publish-switch-website-live"), alt: "Karta Salon website ze statusem Live, przyciskiem View website i przełącznikiem Publish włączonym i obwiedzionym złotą ramką" } },
        { p: "Naciśnij „Copy link”, żeby dostać adres strony. Wyślij go klientom albo dodaj na Facebooku, Instagramie i w Mapach Google salonu, żeby wszędzie, gdzie ludzie cię znajdą, trafiali na tę samą stronę. Inne sposoby, żeby pokazać klientom link, opisują poradniki o [linku do rezerwacji salonu](lesson:chia-se-link) i [plakacie z kodem QR do rezerwacji](lesson:poster-qr)." },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Wysłano link, ale klient nie może go otworzyć", "Sprawdź, czy „Publish” jest włączone. Dopóki strona jest wersją roboczą, klienci jej nie widzą"],
              ["Usługi na stronie pojawiają się w złej kolejności", "Przeciągnij je w nową kolejność w „Usługi”. Strona pokazuje pierwsze 6"],
              ["Sekcja na stronie głównej jest pusta", "Wyłącz tę sekcję i włącz ją ponownie, gdy będziesz mieć treść"],
              ["Chcesz zmienić kolor całej strony", "Wybierz inny zestaw w „Website colours”"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Jak założyć stronę internetową za darmo w VaraaAi: 8 kroków",
    id: "jak-zalozyc-strone-internetowa-za-darmo-w-varaaai-8-krokow",
    after: "co-przygotowac-zanim-zbudujesz-strone-internetowa-salonu",
    lead: "Te osiem kroków idzie od góry „Strona docelowa” do dołu, w kolejności filmu z lekcji.",
    steps: [
      {
        name: "Otwórz „Strona docelowa”",
        text: "W panelu dotknij „Strona docelowa”. Karta na górze to „Salon website”, a dopóki nie opublikujesz, jej status mówi, że klienci jeszcze jej nie widzą. Każda zmiana do czasu publikacji jest widoczna tylko dla ciebie.",
      },
      {
        name: "Wybierz „Website colours”",
        text: "W „Website colours” dotknij stylu: Rose, Champagne, Black & Gold, Emerald lub Lavender. Cała strona zmienia kolor naraz. W filmie z lekcji wybrany jest „Champagne”.",
        image: { src: shot("choose-website-colours-champagne"), alt: "Sekcja Website colours z zestawami kolorów Rose, Champagne zaznaczonym haczykiem, Black and Gold i Emerald" },
      },
      {
        name: "Wybierz układ sekcji głównej",
        text: "Przewiń w dół do sekcji głównej i wybierz układ: zdjęcie na cały ekran, zdjęcie po prawej, zdjęcie po lewej albo sam tekst. To pierwsze, co klienci widzą po otwarciu twojej strony, więc wybierz układ pasujący do zdjęć, które masz.",
        image: { src: shot("hero-layout-and-title-for-salon-website"), alt: "Cztery opcje układu Full-screen photo, Image on the right, Image on the left i Text only obwiedzione złotą ramką, a poniżej pola małej linijki i tytułu" },
      },
      {
        name: "Wypełnij małą linijkę, „Title” i „Text”",
        text: "Wpisz małą linijkę nad tytułem, potem „Title” i wprowadzenie w „Text”. Pisz krótko i jasno mów, czym zajmuje się salon i gdzie jest. Klienci czytają to w kilka sekund i decydują, czy przewijać dalej.",
      },
      {
        name: "Dodaj zdjęcia w slajderze, ustaw „Button label” i naciśnij „Save”",
        text: "Wgraj do pięciu zdjęć w slajderze. Ustaw tekst na przycisku w „Button label”, na przykład Book now, a potem naciśnij „Save”, żeby zachować sekcję główną, zanim przewiniesz dalej.",
        image: { src: shot("slider-images-and-button-label"), alt: "Pola wgrywania Slider images (up to 5) obwiedzione złotą ramką z jednym dodanym zdjęciem salonu i polem Button label z tekstem Book now poniżej" },
      },
      {
        name: "Włącz lub wyłącz sekcje strony głównej",
        text: "Pod sekcjami strony głównej użyj przełącznika po prawej każdej z nich: About, Signature services, Highlights, Gallery, Team, Customer reviews. Sekcje oznaczone „Automatic” korzystają z danych twojego salonu, więc niczego nie wpisujesz ponownie.",
        image: { src: shot("switch-home-page-sections-on-or-off"), alt: "Lista sekcji strony głównej z Signature services oznaczonym Automatic i obwiedzionym złotą ramką, każda sekcja z przełącznikiem po prawej" },
      },
      {
        name: "Sprawdź stronę przyciskiem „Preview”",
        text: "Wróć na górę do karty „Salon website” i otwórz stronę przyciskiem „Preview” albo „View website”, gdy jest już opublikowana. Przeczytaj jeszcze raz tytuł, obejrzyj zdjęcia i przewiń do końca, żeby upewnić się, że żadna sekcja nie jest pusta.",
        image: { src: shot("view-website-button-and-publish-switch"), alt: "Karta Salon website z przyciskiem View website obwiedzionym złotą ramką obok przełącznika Publish" },
      },
      {
        name: "Włącz „Publish” i naciśnij „Copy link”",
        text: "Gdy ci się podoba, włącz „Publish”. Strona salonu jest opublikowana i każdy może ją otworzyć. Naciśnij „Copy link”, żeby wysłać adres klientom albo dodać go na Facebooku, Instagramie i w Mapach Google.",
        image: { src: shot("copy-link-salon-website-address"), alt: "Karta Salon website ze statusem Live i przyciskiem Copy link obok adresu strony obwiedzionym złotą ramką" },
      },
    ],
  },
  faq: [
    {
      q: "Czy muszę zatrudniać grafika, żeby założyć stronę internetową za darmo w VaraaAi?",
      a: "Nie. Budujesz ją samodzielnie w „Strona docelowa” w panelu: wybierasz kolory, piszesz sekcję główną, włączasz wybrane sekcje i publikujesz. Usługi, zespół i opinie pochodzą z istniejących danych twojego salonu.",
    },
    {
      q: "Kiedy klienci mogą zobaczyć stronę mojego salonu?",
      a: "Dopiero po włączeniu „Publish”. Wcześniej strona jest wersją roboczą, której klienci nie widzą, a tylko ty możesz ją obejrzeć przyciskiem „Preview”.",
    },
    {
      q: "Co oznacza etykieta „Automatic” przy sekcji strony głównej?",
      a: "Sekcja oznaczona „Automatic” korzysta z danych, które salon już ma. Usługi, zespół i opinie pochodzą z panelu, więc nie wpisujesz ich ponownie.",
    },
    {
      q: "Gdzie zmienić kolory całej strony salonu?",
      a: "W „Website colours” w „Strona docelowa”. Dotknij stylu, na przykład „Champagne”, a cała strona zmieni kolor naraz.",
    },
    {
      q: "Ile zdjęć w slajderze może mieć strona salonu?",
      a: "Sekcja główna przyjmuje do 5 zdjęć w slajderze, które obracają się automatycznie na stronie głównej. Jeśli nie wgrasz żadnego, pokazywany jest domyślny slajd.",
    },
    {
      q: "Jak wysłać klientom adres strony mojego salonu?",
      a: "Po publikacji naciśnij „Copy link” na karcie „Salon website”. Wyślij ten link klientom albo dodaj go na Facebooku, Instagramie i w Mapach Google salonu.",
    },
  ],
  related: ["chia-se-link", "fanpage", "bang-gia", "ho-so-salon"],
};

export default article;
