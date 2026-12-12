import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/combo-4-dip/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "rzesy-i-paznokcie-zestawy-na-okazje",
  lesson: "combo-4-dip",
  category: "tips",
  title: "Zestawy rzęs i paznokci na 4 okazje: do biura, na imprezę, dla panny młodej i na plażę",
  metaTitle: "Rzęsy i paznokcie: zestawy do pracy, na imprezę, ślub",
  metaDescription:
    "Zestawy rzęs i paznokci, które do siebie pasują: klasyczne i nude do pracy, volume i wino na imprezę, hybrydowe i French na ślub, lifting rzęs na plażę.",
  keyword: "rzęsy i paznokcie zestawy",
  keywords: ["rzęsy i paznokcie na ślub", "paznokcie do biura", "paznokcie na imprezę firmową", "przedłużanie rzęs dla panny młodej", "mleczny french manicure", "lifting rzęs na wakacje"],
  excerpt: "Na każdą okazję jeden styl rzęs i jeden wygląd paznokci, które do siebie pasują. Oto cztery zestawy z filmu, dlaczego działają i z jakim wyprzedzeniem się umawiać.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bon-combo-mi-mong-van-phong-tiec-co-dau-di-bien"),
    alt: "Cztery kobiety obok siebie: kobieta z ciemnym bobem w marynarce przy laptopie, ruda w zielonym aksamicie na świątecznej imprezie, platynowa blondynka panna młoda z białymi różami i roześmiana kobieta w słomkowym kapeluszu na plaży",
  },
  takeaways: [
    "**Biuro:** naturalne rzęsy klasyczne i krótkie, błyszczące paznokcie w odcieniu nude. Schludnie przez cały dzień, a pisanie na klawiaturze pozostaje wygodne.",
    "**Impreza:** gęste rzęsy objętościowe i paznokcie w kolorze czerwonego wina ze złotym brokatem, stworzone do zdjęć.",
    "**Panna młoda:** miękkie rzęsy hybrydowe i mleczny biały French, elegancko od ceremonii po podróż poślubną.",
    "**Plaża:** lifting rzęs zamiast przedłużania i jaskrawe koralowe paznokcie, żeby pływać bez tuszu.",
    "Przed ważnym dniem umów rzęsy i paznokcie z kilkudniowym wyprzedzeniem, a nie w ostatniej chwili.",
  ],
  intro: [
    "Zestawy rzęs i paznokci oszczędzają ci osobnego decydowania o wszystkim. Gdy rzęsy i paznokcie mają wspólny styl, cały look wygląda na dopracowany, a do tego pasuje do tego, co faktycznie będziesz robić w tym tygodniu: pisać przy biurku, pozować w świetle imprezowych lamp, iść do ołtarza albo wchodzić do morza i z niego wychodzić.",
    "Ten artykuł powstał na podstawie lekcji „Zestawy rzęsy + paznokcie na 4 okazje: biuro, impreza, panna młoda, plaża” z kursu „Moja Beauty: wybór stylu, bezpieczeństwo i pielęgnacja dłoni i stóp” w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Po lekturze będziesz wiedzieć, który zestaw pasuje do twoich planów i kiedy go zarezerwować.",
  ],
  sections: [
    {
      id: "cztery-zestawy-rzes-i-paznokci-w-skrocie",
      title: "Cztery zestawy rzęs i paznokci w skrócie",
      blocks: [
        { p: "Film wybiera cztery znane okazje i do każdej dobiera jeden styl rzęs i jeden wygląd paznokci. Potraktuj je jako punkt wyjścia. Możesz zmienić kolor lakieru albo zrobić lżejsze rzęsy, żeby pasowały do twojego gustu." },
        {
          table: {
            head: ["Okazja", "Rzęsy", "Paznokcie", "Dlaczego to działa"],
            rows: [
              ["Biuro", "Naturalne klasyczne", "Krótkie, błyszczące nude", "Schludnie, wygodnie do pisania"],
              ["Impreza", "Gęste volume", "Czerwone wino ze złotym brokatem", "Wyróżnia się w świetle lamp i na zdjęciach"],
              ["Panna młoda", "Miękkie hybrydowe", "Mleczny biały French", "Elegancko do sukni i na zbliżeniach"],
              ["Plaża", "Lifting rzęs", "Krótkie, jaskrawy koral", "Swobodne pływanie, bez tuszu"],
            ],
          },
        },
        { note: "Nie wiesz, czym różnią się rzęsy klasyczne, hybrydowe i objętościowe? [Rodzaje przedłużania rzęs](lesson:4-kieu-noi-mi) opisują każdy styl ze zdjęciami.", kind: "info" },
      ],
    },
    {
      id: "numer-1-biuro-rzesy-klasyczne-i-krotkie-paznokcie-nude",
      title: "Numer 1, biuro: rzęsy klasyczne i krótkie paznokcie nude",
      blocks: [
        { p: "Przy rzęsach klasycznych na każdej naturalnej rzęsie siedzi jedna sztuczna, więc efekt wygląda jak twoje własne rzęsy, tylko dłuższe i ciemniejsze. Rano możesz pominąć tusz i do popołudnia nic się nie rozmaże." },
        { p: "Krótkie, miękko kwadratowe paznokcie w błyszczącym żelu nude pasują do każdego stroju do pracy. Krótkie paznokcie nie przeszkadzają przy klawiaturze, telefonie ani stosie papierów, a ponieważ kolor jest bliski odcieniowi skóry, odrost przy nasadzie jest mniej widoczny niż przy ciemnym kolorze." },
        { img: { src: img("mong-ngan-nude-bong-ben-ban-phim"), alt: "Dłoń oparta obok klawiatury laptopa, krótkie, miękko kwadratowe paznokcie w błyszczącej hybrydzie w odcieniu nude-beż", caption: "Krótkie paznokcie nude: wygodne przez cały dzień pisania." } },
        { note: "Żeby znaleźć kształt paznokci, który jest najmocniejszy i pasuje do twoich dłoni, zobacz [5 kształtów paznokci](lesson:5-dang-mong).", kind: "tip" },
      ],
    },
    {
      id: "numer-2-impreza-rzesy-objetosciowe-i-paznokcie-w-kolorze-win",
      title: "Numer 2, impreza: rzęsy objętościowe i paznokcie w kolorze wina",
      blocks: [
        { p: "Rzęsy objętościowe to bardzo cienkie rzęsy rozłożone w małe bukieciki, po jednej kępce na każdą naturalną rzęsę. Linia rzęs wygląda na gęstszą i ciemniejszą, prawie jak kreska eyelinerem, a właśnie tego chcesz w świetle imprezowych lamp i fleszu aparatu." },
        { img: { src: img("mi-volume-day-cho-tiec-cuoi-nam"), alt: "Zbliżenie na brązowe oczy w oprawie gęstych, ciemnych, puszystych rzęs objętościowych w ciepłym świetle imprezy", caption: "Rzęsy objętościowe: gęste i ciemne, widać je na zdjęciach." } },
        { p: "Paznokcie mają kształt średniego migdała w głębokim kolorze czerwonego wina z odrobiną złotego brokatu. Ciemna czerwień pasuje na święta i imprezy firmowe, a brokat łapie światło, gdy unosisz kieliszek albo pozujesz do zdjęcia." },
        { note: "Jak gęsty może być twój zestaw volume, zależy od twoich naturalnych rzęs. Stylistka dobiera wagę, którą rzęsy udźwigną; [czy przedłużanie rzęs niszczy naturalne rzęsy](lesson:noi-mi-co-hai-mi-that) wyjaśnia, dlaczego to ważne.", kind: "info" },
      ],
    },
    {
      id: "numer-3-panna-mloda-rzesy-hybrydowe-i-mleczny-bialy-french",
      title: "Numer 3, panna młoda: rzęsy hybrydowe i mleczny biały French",
      blocks: [
        { p: "Rzęsy hybrydowe łączą klasyczne pojedyncze rzęsy z lekkimi kępkami objętościowymi. Zestaw jest miękki i trochę puszysty, ale nadal naturalny, co dobrze działa z makijażem ślubnym i wygląda ładnie na zbliżeniach." },
        { p: "Mleczny biały French manicure z cienkimi białymi końcówkami nigdy nie gryzie się z suknią ani kwiatami. Średnie migdały sprawiają, że palce wyglądają smukło, a obrączka wyróżnia się na jasnym tle." },
        { img: { src: img("mong-french-trang-sua-co-dau"), alt: "Dłoń z cienką złotą obrączką spoczywa na białym atłasie z płatkami róż, średnie migdałowe paznokcie w mlecznym białym French manicure", caption: "Mleczny biały French: elegancko od ślubu po podróż poślubną." } },
        { note: "Jeśli przedłużone rzęsy to dla ciebie nowość, zarezerwuj próbny zestaw na kilka tygodni przed ślubem. Przekonasz się, jaką gęstość lubisz i jak reagują twoje oczy; [pieczenie od oparów kleju czy alergia na klej do rzęs](lesson:cay-mat-hay-di-ung) wyjaśnia, jak je odróżnić.", kind: "tip", title: "Najpierw zrób próbę" },
      ],
    },
    {
      id: "numer-4-plaza-lifting-rzes-i-koralowe-paznokcie",
      title: "Numer 4, plaża: lifting rzęs i koralowe paznokcie",
      blocks: [
        { p: "Na plażę film zamienia przedłużanie na lifting rzęs. Lifting podkręca twoje własne rzęsy od nasady i często łączy się go z farbowaniem dla głębszego koloru. Nie ma sztucznych rzęs ani kleju, więc pływanie, nurkowanie z rurką, wycieranie twarzy ręcznikiem i smarowanie się kremem z filtrem nie stanowią problemu." },
        { img: { src: img("mi-uon-lash-lift-di-bien"), alt: "Zbliżenie na piwne oczy piegowatej kobiety w jaskrawym letnim słońcu, własne rzęsy podkręcone i przyciemnione, bez przedłużania", caption: "Lifting rzęs: twoje własne rzęsy, podkręcone i ciemniejsze, bez tuszu." } },
        { p: "Krótkie, okrągłe paznokcie w jaskrawym koralu pasują do opalenizny i letnich ubrań. Krótki, okrągły kształt rzadziej się też łamie, gdy dźwigasz torby, trzymasz deskę SUP albo grzebiesz w piasku." },
        { note: "Przez pierwsze 24 godziny po liftingu rzęsy mają być suche. Umów go na kilka dni przed wyjazdem, a nie dzień przed lotem. Więcej w artykule [pielęgnacja rzęs po zabiegu](lesson:cham-soc-sau-lam-mi).", kind: "warn", title: "Nie zostawiaj liftingu na ostatnią chwilę" },
        { p: "Zastanawiasz się, co pasuje do ciebie także na resztę roku? [Przedłużanie rzęs czy lifting rzęs](lesson:noi-mi-vs-uon-mi) porównuje, jak długo trzyma każdy z nich i jak się nosi." },
      ],
    },
    {
      id: "jak-zaplanowac-czas-na-zestaw",
      title: "Jak zaplanować czas na zestaw",
      blocks: [
        { p: "Rzęsy i paznokcie potrzebują trochę czasu, żeby się „ułożyć”. Jeśli umówisz się zbyt blisko dnia, nie ma miejsca na poprawki, gdy coś ci nie odpowiada; jeśli zbyt wcześnie, rzęsy zdążą się przerzedzić, a paznokcie odrosnąć, zanim nadejdzie ten dzień. Rzęsy zaczynają się przerzedzać po 2–3 tygodniach, a paznokcie odrastają po 3–4, jak wyjaśnia artykuł [dlaczego uzupełniać rzęsy i paznokcie na czas](lesson:dam-mi-mong-dung-hen)." },
        { p: "Moja Beauty ma trzy salony: w Kamppi, Hakaniemi i Sörnäinen. W VaraaAi możesz [zarezerwować wizytę w Moja Beauty](/b/moja-beauty): wybierasz usługę na rzęsy, usługę na paznokcie i godzinę. Jeśli chcesz mieć oba zabiegi podczas jednej wizyty, najpierw napisz do salonu, żeby mógł to zaplanować." },
      ],
    },
  ],
  howTo: {
    title: "Planowanie rzęs i paznokci przed ważnym dniem",
    id: "planowanie-rzes-i-paznokci-przed-waznym-dniem",
    after: "jak-zaplanowac-czas-na-zestaw",
    lead: "Pięć kroków, dzięki którym twój zestaw będzie wyglądał najlepiej w dniu wydarzenia, bez pośpiechu w ostatniej chwili.",
    steps: [
      { name: "Wybierz zestaw i zapisz kilka zdjęć", text: "Wybierz jeden z czterech zestawów albo zmieszaj własny i zapisz kilka zdjęć, żeby pokazać je na konsultacji." },
      { name: "Wypróbuj wcześniej, jeśli to nowość", text: "Jeśli przedłużone rzęsy to dla ciebie nowość, umów próbę na kilka tygodni wcześniej, zwłaszcza przed ślubem albo długą podróżą." },
      { name: "Rzęsy umów na kilka dni przed", text: "Przedłużanie lub lifting rzęs zrób na kilka dni przed wydarzeniem, żeby rzęsy się ułożyły i został czas na poprawkę, jeśli będzie potrzebna." },
      { name: "Paznokcie umów bliżej terminu", text: "Zrób paznokcie na jeden lub dwa dni przed, żeby kolor był świeży i błyszczący, a odrostu nie było widać." },
      { name: "Zaplanuj uzupełnianie", text: "Po wydarzeniu zarezerwuj uzupełnianie rzęs za około 2–3 tygodnie, a nowe paznokcie za 3–4 tygodnie, jeśli chcesz utrzymać ten wygląd." },
    ],
  },
  faq: [
    {
      q: "Jakie rzęsy i paznokcie sprawdzą się najlepiej w biurze?",
      a: "Najprostszy zestaw to naturalne rzęsy klasyczne z krótkimi, błyszczącymi paznokciami nude. Rzęsy wyglądają jak twoje własne i nie wymagają tuszu, a krótkie paznokcie sprawiają, że pisanie przez cały dzień jest wygodne.",
    },
    {
      q: "Jakie rzęsy i paznokcie pasują na imprezę świąteczną?",
      a: "Film proponuje gęste rzęsy objętościowe i paznokcie w kolorze czerwonego wina ze złotym brokatem. Ciemne, gęste rzęsy wyróżniają się w świetle lamp, a głęboka czerwień z brokatem pasuje do pory roku i świetnie wygląda na zdjęciach.",
    },
    {
      q: "Jakie przedłużanie rzęs jest najlepsze dla panny młodej?",
      a: "Film wybiera miękkie rzęsy hybrydowe: odrobina gęstości, a na zbliżeniach nadal naturalnie. Jeśli to twój pierwszy zestaw, zarezerwuj próbę na kilka tygodni przed ślubem.",
    },
    {
      q: "Czy na wakacje nad morzem robić przedłużanie rzęs?",
      a: "Film wybiera zamiast tego lifting rzęs, bo przy pływaniu nie trzeba się martwić o klej ani sztuczne rzęsy. Po liftingu rzęsy mają być suche przez 24 godziny, więc umów go na kilka dni przed wyjazdem.",
    },
    {
      q: "Z jakim wyprzedzeniem umawiać rzęsy i paznokcie przed wydarzeniem?",
      a: "Zwykle rzęsy na kilka dni przed, a paznokcie na jeden lub dwa dni przed. Rzęsy zdążą się ułożyć, paznokcie są świeże, a nadal jest czas na poprawki.",
    },
  ],
  related: ["4-kieu-noi-mi", "noi-mi-vs-uon-mi", "5-dang-mong", "mau-son-theo-tong-da"],
};

export default article;
