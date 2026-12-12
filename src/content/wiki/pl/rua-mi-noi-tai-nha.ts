import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/rua-mi-noi-tai-nha/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "jak-myc-przedluzane-rzesy",
  lesson: "rua-mi-noi-tai-nha",
  category: "tips",
  title: "Jak myć przedłużane rzęsy w domu: 3 kroki do czystych rzęs bez ich utraty",
  metaTitle: "Jak myć przedłużane rzęsy w domu: 3 delikatne kroki",
  metaDescription:
    "Jak myć przedłużane rzęsy: unikaj olejów, spień szampon do rzęs bez oleju, szczotkuj ok. 15 sekund na oko, spłucz chłodną wodą i wysusz chłodnym nawiewem.",
  keyword: "jak myć przedłużane rzęsy",
  keywords: ["jak czyścić przedłużane rzęsy w domu", "czy trzeba myć przedłużane rzęsy", "szampon do przedłużanych rzęs", "olejowy płyn do demakijażu a przedłużane rzęsy", "jak suszyć przedłużane rzęsy", "jak często myć przedłużane rzęsy"],
  excerpt: "Przedłużane rzęsy trzeba myć codziennie, ale mycie w zły sposób sprawia, że szybko wypadają. Trzy kroki mycia w domu i powód, dla którego warto unikać tłustych produktów do demakijażu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chai-lai-mi-noi-sau-khi-rua-trong-phong-tam"),
    alt: "Blondynka w kremowym jedwabnym szlafroku stoi w marmurowej łazience i szczotkuje przedłużane rzęsy małą szczoteczką przed lustrem",
  },
  takeaways: [
    "Przedłużane rzęsy trzeba **myć codziennie**: kurz, sebum i makijaż gromadzą się przy nasadzie, brudzą rzęsy i powoli osłabiają klej.",
    "**Unikaj olejowych płynów do demakijażu i kremów** wokół oczu: olej zmiękcza klej, a rzęsy odpadają dużo wcześniej.",
    "Używaj **szamponu do rzęs bez oleju** i miękkiej szczoteczki, szczotkując zgodnie z kierunkiem wzrostu rzęs, przez około **15 sekund na oko**.",
    "Bez szorowania i ciągnięcia. Spłucz chłodną wodą, osusz chusteczką i użyj suszarki na chłodnym nawiewie, trzymanej daleko od twarzy.",
    "Gdy rzęsy wyschną, wyszczotkuj je z powrotem na miejsce.",
  ],
  intro: [
    "Jak myć przedłużane rzęsy, to nie jest trudne, ale bardzo różni się od mycia twarzy. Przedłużane rzęsy trzeba myć codziennie, żeby nasada pozostawała czysta. Jeśli umyjesz je źle, mocno poszorujesz albo użyjesz tłustego płynu do demakijażu, szybko wypadną. Cała rutyna to trzy kroki i zajmuje zaledwie kilka minut.",
    "Ten artykuł powstał na podstawie lekcji „Jak myć przedłużane rzęsy w domu” z kursu Moja Beauty w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Po lekturze będziesz umieć myć przedłużane rzęsy w domu bez ich utraty i wiedzieć, dlaczego produkty olejowe trzeba odstawić.",
  ],
  sections: [
    {
      id: "czy-trzeba-myc-przedluzane-rzesy",
      title: "Czy trzeba myć przedłużane rzęsy?",
      blocks: [
        { p: "Tak, i to codziennie. U nasady rzęs zbiera się kurz, sebum i makijaż, dokładnie tam, gdzie jest połączenie z klejem. Pozostawione tam zanieczyszczenia sprawiają, że linia rzęs jest nieprzyjemna, i powoli osłabiają klej. Czyste rzęsy stoją też puszyste i równe, a brudne się sklejają." },
        { p: "Wiele osób obawia się, że woda sprawi, że rzęsy odpadną, więc ich nie myją. Tymczasem czysta woda nie jest problemem, poza pierwszymi 24 godzinami po wizycie, gdy klej jeszcze się ustala. Rzęsy wypadają z powodu oleju i pocierania." },
      ],
    },
    {
      id: "dlaczego-przy-przedluzanych-rzesach-unikac-olejowych-produkt",
      title: "Dlaczego przy przedłużanych rzęsach unikać olejowych produktów do demakijażu",
      blocks: [
        { p: "Olej zmiękcza klej do rzęs. Gdy używasz oleju do demakijażu, olejowego mleczka albo bogatego kremu pod oczy, klej u nasady rzęs słabnie za każdym razem trochę bardziej, a rzęsy odpadają dużo szybciej, niż powinny. Dlatego też w salonie stylistka zdejmuje przedłużane rzęsy profesjonalnym preparatem, a nie olejem w pobliżu oczu." },
        {
          table: {
            head: ["Produkt w okolicy oczu", "Gdy nosisz przedłużane rzęsy"],
            rows: [
              ["Olej do demakijażu, balsam oczyszczający", "Unikaj"],
              ["Krem pod oczy, pielęgnacja na bazie olejów", "Unikaj"],
              ["Szampon do rzęs bez oleju", "Używaj codziennie"],
              ["Czysta, chłodna woda", "Używaj do spłukiwania"],
            ],
          },
        },
        { note: "Przeczytaj etykietę, zanim użyjesz produktu w okolicy oczu. Jeśli nie masz pewności, czy coś zawiera olej, zabierz to na następne uzupełnianie rzęs i zapytaj stylistkę.", kind: "tip", title: "W razie wątpliwości" },
      ],
    },
    {
      id: "po-myciu-suszenie-i-szczotkowanie",
      title: "Po myciu: suszenie i szczotkowanie",
      blocks: [
        { p: "Suszenie to krok, który ludzie najczęściej robią w pośpiechu. Nie trzyj oczu ręcznikiem: pocieranie skręca rzęsy i je wyciąga. Wystarczy osuszyć okolice oczu chusteczką, delikatnie dociskając, a resztę zrobi strumień chłodnego powietrza." },
        { img: { src: img("lam-kho-mi-bang-luong-gio-mat-de-xa-mat"), alt: "Dłoń w czarnej rękawiczce trzyma mały kremowy wentylatorek, który delikatnie owiewa powietrzem rzęsy klientki leżącej z zamkniętymi oczami, trzymany daleko od jej twarzy", caption: "W salonie stylistka suszy rzęsy małym wentylatorkiem. W domu to samo zrobi suszarka na chłodnym nawiewie, trzymana z dala od twarzy." } },
        { p: "Gdy rzęsy wyschną, wyszczotkuj je czystą szczoteczką od nasady do końcówek. Rzęsy się rozdzielą, ułożą we właściwą stronę, a linia rzęs będzie wyglądać, jakbyś dopiero wyszła(-ył) z salonu." },
        { img: { src: img("hang-mi-noi-sach-va-deu-sau-khi-chai"), alt: "Zbliżenie zamkniętego oka klientki z czystą, puszystą i równą linią czarnych przedłużanych rzęs na białym płatku", caption: "Czyste, suche i dobrze wyszczotkowane rzęsy pozostają puszyste, a nie sklejone." } },
      ],
    },
    {
      id: "najczestsze-bledy-przy-myciu-przedluzanych-rzes",
      title: "Najczęstsze błędy przy myciu przedłużanych rzęs",
      blocks: [
        {
          table: {
            head: ["Błąd", "Co się dzieje", "Zrób zamiast tego"],
            rows: [
              ["Używanie oleju do demakijażu", "Klej mięknie, rzęsy wypadają wcześniej", "Szampon do rzęs bez oleju"],
              ["Szorowanie palcami", "Rzęsy się skręcają i wypadają", "Miękka szczoteczka, zgodnie z kierunkiem wzrostu"],
              ["Pocieranie ręcznikiem", "Rzęsy się skręcają i są wyciągane", "Delikatne osuszanie chusteczką"],
              ["Gorące powietrze, suszarka blisko twarzy", "Ciepło tuż przy oczach", "Chłodny nawiew, suszarka daleko od twarzy"],
              ["Brak szczotkowania po myciu", "Rzęsy schną sklejone i krzywe", "Szczotkowanie od nasady do końcówek"],
              ["Niemycie rzęs ze strachu przed ich utratą", "Brudna linia rzęs, słabszy klej", "Delikatne mycie codziennie"],
            ],
          },
        },
        { p: "Prawidłowe mycie nie zatrzyma całkowicie wypadania rzęs: naturalne rzęsy nadal wypadają po kilka dziennie w ramach swojego cyklu, a razem z nimi odpadają przedłużone. Dlaczego tak jest, wyjaśnia lekcja [dlaczego wypadanie 2–5 rzęs dziennie jest normalne](lesson:chu-ky-rung-mi)." },
      ],
    },
    {
      id: "czego-potrzebujesz-i-kiedy-uzupelnic-rzesy",
      title: "Czego potrzebujesz i kiedy uzupełnić rzęsy",
      blocks: [
        { p: "Potrzebujesz tylko trzech rzeczy: butelki szamponu do rzęs bez oleju, miękkiej szczoteczki do mycia rzęs i czystej szczoteczki do rzęs." },
        { img: { src: img("chai-mi-bang-choi-sach-tu-chan-ra-ngon"), alt: "Dłoń w czarnej rękawiczce szczotkuje czarną szczoteczką rzęsy klientki leżącej z zamkniętymi oczami, pod okiem biały płatek" } },
        { p: "Prawidłowe mycie rzęs sprawia, że zestaw dobrze wygląda aż do uzupełnienia, zwykle po dwóch–trzech tygodniach. O tym, co pamiętać pierwszego dnia, przeczytasz w artykule [pielęgnacja rzęs po przedłużaniu lub liftingu](lesson:cham-soc-sau-lam-mi). Żeby zrozumieć, dlaczego olej i ciągnięcie szkodzą twoim naturalnym rzęsom, przeczytaj [czy przedłużanie rzęs niszczy naturalne rzęsy](lesson:noi-mi-co-hai-mi-that)." },
        { p: "Potrzebujesz szamponu do rzęs albo szczoteczki do mycia? Zapytaj w Moja Beauty przy następnej wizycie. Uzupełnienia rezerwuje się w VaraaAi na [stronie Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  howTo: {
    title: "Jak myć przedłużane rzęsy w domu: 3 kroki",
    id: "jak-myc-przedluzane-rzesy-w-domu-3-kroki",
    after: "dlaczego-przy-przedluzanych-rzesach-unikac-olejowych-produkt",
    lead: "Myj rzęsy codziennie, od drugiego dnia po wizycie. Szczotkowanie zajmuje tylko około piętnastu sekund na oko.",
    supplies: [
      "Szampon do rzęs bez oleju",
      "Miękka szczoteczka do mycia rzęs",
      "Chłodna woda",
      "Chusteczki",
      "Suszarka z funkcją chłodnego nawiewu",
      "Czysta szczoteczka do rzęs",
    ],
    steps: [
      {
        name: "Zwilż rzęsy i nałóż pianę",
        text: "Lekko zwilż rzęsy wodą, a potem weź odrobinę szamponu do rzęs bez oleju. Delikatna piana dociera do nasady rzęs i zbiera kurz, sebum i makijaż bez żadnego szorowania.",
        image: { src: img("co-mem-phu-bot-rua-mi-chai-nhe-chan-mi"), alt: "Miękka szczoteczka pokryta białą pianą delikatnie przesuwana wzdłuż linii rzęs zamkniętego oka klientki, trzymana dłonią w czarnej rękawiczce" },
      },
      {
        name: "Delikatnie szczotkuj miękką szczoteczką",
        text: "Delikatnie szczotkuj miękką szczoteczką zgodnie z kierunkiem wzrostu rzęs, od nasady do końcówek. Bez szorowania i ciągnięcia, wystarczy około piętnastu sekund na oko. Przez cały czas trzymaj oczy zamknięte, żeby piana nie dostała się do środka.",
      },
      {
        name: "Spłucz, osusz chusteczką, wysusz chłodnym nawiewem",
        text: "Spłucz pianę chłodną wodą, a potem osusz okolice oczu chusteczką, bez pocierania. Susz suszarką na chłodnym nawiewie, trzymaną daleko od twarzy, aż rzęsy będą zupełnie suche. Potem wyszczotkuj je z powrotem na miejsce.",
        image: { src: img("xa-mi-bang-nuoc-sach-va-tham-bang-khan-giay"), alt: "Mała biała butelka z wyciskaną wodą spłukuje cienkim strumieniem rzęsy klientki z zamkniętymi oczami, a druga dłoń trzyma chusteczkę pod okiem" },
      },
    ],
  },
  faq: [
    {
      q: "Czy przedłużane rzęsy trzeba myć codziennie?",
      a: "Tak. Kurz, sebum i makijaż zbierają się u nasady rzęs codziennie, dokładnie tam, gdzie jest połączenie z klejem. Delikatne mycie pianką bez oleju utrzymuje linię rzęs w czystości i pomaga przedłużonym rzęsom dłużej się trzymać.",
    },
    {
      q: "Czy można używać oleju do demakijażu przy przedłużanych rzęsach?",
      a: "Lepiej nie. Olej zmiękcza klej do rzęs, więc rzęsy odpadają dużo szybciej. W okolicy oczu używaj produktów bez oleju.",
    },
    {
      q: "Ile trwa mycie przedłużanych rzęs?",
      a: "Samo szczotkowanie zajmuje tylko około piętnastu sekund na oko. Razem ze zwilżaniem, spłukiwaniem i suszeniem chłodnym nawiewem cała rutyna zajmuje zaledwie kilka minut.",
    },
    {
      q: "Kiedy po wizycie można myć przedłużane rzęsy?",
      a: "Przez pierwsze 24 godziny trzymaj rzęsy suche, żeby klej mógł się ustalić. Od następnego dnia myj je codziennie w trzech krokach.",
    },
    {
      q: "Czy do suszenia przedłużanych rzęs można użyć suszarki?",
      a: "Tak, na chłodnym nawiewie i trzymanej daleko od twarzy. Wcześniej osusz okolice oczu chusteczką, zamiast pocierać je ręcznikiem.",
    },
    {
      q: "Gdzie kupić szampon do rzęs?",
      a: "Najprościej zapytać w salonie, w którym wykonano przedłużanie. W Moja Beauty możesz zapytać o szampon do rzęs i szczoteczkę do mycia podczas wizyty.",
    },
  ],
  related: ["cham-soc-sau-lam-mi", "noi-mi-co-hai-mi-that", "chu-ky-rung-mi", "mi-classic"],
};

export default article;
