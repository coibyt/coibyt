import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tu-cay-son-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "zrywanie-hybrydy-co-robic-z-paznokciami",
  lesson: "tu-cay-son-gel",
  category: "tips",
  title: "Zrywanie hybrydy: co robi z naturalną płytką i jak pomóc paznokciom się zregenerować",
  metaTitle: "Zrywanie hybrydy: co dzieje się z paznokciem i co robić",
  metaDescription:
    "Zrywanie hybrydy zdziera warstwy płytki: paznokieć jest szorstki, biały i łamliwy. Jak salon zdejmuje hybrydę i jak dbać o paznokcie po zerwaniu hybrydy.",
  keyword: "zrywanie hybrydy",
  keywords: [
    "co robić po zerwaniu hybrydy",
    "dlaczego nie wolno zrywać hybrydy",
    "słabe paznokcie po zerwaniu hybrydy",
    "jak odbudować paznokcie po zerwaniu hybrydy",
    "jak w salonie zdejmuje się hybrydę",
    "białe plamki na paznokciach po hybrydzie",
  ],
  excerpt: "Hybryda trochę odchodzi, więc ją zrywasz: te kilka sekund zabiera warstwę twojej naturalnej płytki. Co przechodzi paznokieć, jak salon zdejmuje hybrydę i jak o niego dbać po wszystkim.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tu-cay-son-gel-do-bang-mong-tay"),
    alt: "Zbliżenie na dłonie kobiety: kciuk jednej ręki zdziera płat czerwonej hybrydy z paznokcia drugiej ręki",
  },
  takeaways: [
    "Hybryda bardzo mocno łączy się z **wierzchnią warstwą** naturalnej płytki. Zerwanie hybrydy zabiera tę warstwę razem z nią.",
    "Po zerwaniu paznokieć jest **szorstki, w białe plamy, cienki i miękki**: łatwo się łamie i rozdwaja, a nawet może być wrażliwy na dotyk.",
    "Właściwy sposób to **zdjęcie w salonie**: stylistka spiłowuje kolor, zmiękcza hybrydę removerem, a następnie delikatnie zsuwa to, co zmiękło.",
    "Już zerwane? **Skróć paznokcie** i **codziennie stosuj oliwkę do skórek**.",
    "Cienki paznokieć sam nie robi się grubszy; wzmacnia się stopniowo, gdy **odrasta nowy paznokieć**.",
  ],
  intro: [
    "Zrywanie hybrydy zna prawie każdy, kto nosi ją od dawna: brzeg się unosi, ręce nie mają nic do roboty i w kilka sekund cały płat lakieru jest oderwany. Ta przyjemna chwila ma swoją cenę. Hybryda nie schodzi sama: zabiera ze sobą część twojego naturalnego paznokcia, a paznokieć potrzebuje miesięcy, żeby odrosnąć to, co stracił.",
    "Ten artykuł powstał na podstawie lekcji „Co robi z paznokciami zrywanie hybrydy” z kursu Moja Beauty w VaraaAi Academy, czyli krótkich filmów dla klientów salonu Moja Beauty w Helsinkach. Zrozumiesz, dlaczego zrywanie osłabia paznokieć, jak salon prawidłowo zdejmuje hybrydę i jak dbać o paznokcie, jeśli hybryda została już zerwana.",
  ],
  sections: [
    {
      id: "dlaczego-zrywanie-hybrydy-przerzedza-paznokcie",
      title: "Dlaczego zrywanie hybrydy przerzedza paznokcie",
      blocks: [
        { p: "Twój paznokieć nie jest jedną litą, twardą płytką. Składa się z wielu bardzo cienkich warstw keratyny ułożonych jedna na drugiej. Utwardzona w lampie hybryda bardzo mocno łączy się z wierzchnią z nich." },
        { p: "Gdy zrywasz, pociągnięcie nie oddziela hybrydy od paznokcia czysto. Rozrywa w słabszym miejscu, a to słabsze miejsce zwykle leży między warstwami paznokcia. Efekt: na spodzie kawałka hybrydy, który trzymasz w dłoni, przylega cienka warstwa paznokcia." },
        { note: "Większość uszkodzeń paznokci powstaje przy zdejmowaniu hybrydy, a nie przy jej nakładaniu. Winne jest zrywanie i zdrapywanie, a nie sam lakier.", kind: "info", title: "To, czego wiele osób nie wie" },
      ],
    },
    {
      id: "jak-wygladaja-paznokcie-po-zerwaniu-hybrydy",
      title: "Jak wyglądają paznokcie po zerwaniu hybrydy",
      blocks: [
        { p: "Te objawy zauważysz zaraz po zerwaniu:" },
        {
          ul: [
            "Powierzchnia paznokcia jest **szorstka**, a nie gładka.",
            "Pojawiają się **białe plamy** w miejscach, z których zeszły warstwy paznokcia.",
            "Paznokieć jest **cieńszy i bardziej miękki** i wygina się pod lekkim naciskiem.",
            "Łatwo się **łamie i rozdwaja** na końcówce.",
            "Może być **wrażliwy** przy dotyku.",
          ],
        },
        { img: { src: img("mong-san-trang-mong-di-sau-khi-cay-gel"), alt: "Zbliżenie na naturalny paznokieć po zerwaniu hybrydy: szorstka powierzchnia z białymi plamami i kilkoma okruchami czerwonej hybrydy", caption: "Przykład, jak nie robić: szorstka, biała, przerzedzona powierzchnia paznokcia po zerwaniu hybrydy." } },
        { p: "Warto odróżnić jedno: paznokieć, który zaraz po prawidłowym zdjęciu hybrydy w salonie wygląda na lekko białawy i suchy, jest zwykle tylko przejściowo odwodniony i pomaga oliwka. Szorstkie białe plamy po zerwaniu to warstwy paznokcia, których naprawdę już nie ma." },
        { p: "Przerzedzony paznokieć nie zgrubieje sam. Trzeba poczekać, aż odrośnie nowy. Według artykułu [czy zdejmowanie hybrydy niszczy paznokcie](lesson:thao-gel-hieu-dung) z kursu dla stylistek paznokci paznokcie dłoni rosną około 3 mm miesięcznie, a całkowicie nowy paznokieć odrasta około 4–6 miesięcy." },
      ],
    },
    {
      id: "jak-salony-zdejmuja-hybryde",
      title: "Jak salony zdejmują hybrydę",
      blocks: [
        { p: "Właściwy sposób to pozwolić stylistce ją zdjąć. Prawidłowe zdejmowanie hybrydy nie odbywa się w pośpiechu i żaden etap nie wymaga mocnego zdrapywania." },
        { img: { src: img("tho-dua-bot-lop-mau-gel-truoc-khi-u"), alt: "Stylistka paznokci w czarnych rękawiczkach lekko matowi pilnikiem prostym powierzchnię czerwonej hybrydy na paznokciu klientki, pozostałe paznokcie wciąż błyszczą", caption: "Pierwszy krok: spiłowanie połysku i części koloru, żeby remover mógł wniknąć w hybrydę." } },
        {
          ol: [
            "**Spiłowanie górnej warstwy.** Błyszczący top działa jak płaszcz przeciwdeszczowy i remover nie może przez niego przeniknąć. Stylistka piłuje, aż zniknie połysk, i przestaje przed dotarciem do naturalnej płytki.",
            "**Owinięcie z removerem.** Kawałek waty wielkości paznokcia nasącza się removerem, kładzie na paznokciu i owija folią lub przytrzymuje klipsem. Czas moczenia zależy od instrukcji produktu.",
            "**Czekanie, aż hybryda zmięknie.** Przy odpowiednio długim czasie hybryda się wybrzusza, pęka i sama odchodzi od paznokcia. Tam, gdzie jeszcze się trzyma, dostaje więcej moczenia, a nie zdrapywania.",
            "**Delikatne zsunięcie.** Stylistka drewnianym patyczkiem delikatnie zsuwa zmiękczoną hybrydę ku końcówce. Powierzchnia naturalnego paznokcia pozostaje nienaruszona.",
          ],
        },
        { img: { src: img("dat-bong-tham-dung-dich-thao-gel-len-mong"), alt: "Stylistka paznokci w czarnych rękawiczkach kładzie wacik nasączony removerem na czerwoną hybrydę na paznokciu klientki, obok leży arkusz folii i butelka removera" } },
        { img: { src: img("quan-giay-bac-u-mem-son-gel"), alt: "Stylistka paznokci w czarnych rękawiczkach ciasno owija folią opuszkę palca klientki, aby zmiękczyć hybrydę, dwa palce są już owinięte" } },
        { img: { src: img("gel-phong-len-tu-tach-khoi-mong"), alt: "Zbliżenie na paznokieć po moczeniu: czerwona hybryda wybrzuszona, popękana na płatki i sama odchodząca od naturalnej płytki", caption: "Po wystarczająco długim moczeniu hybryda sama się wybrzusza i pęka. Wtedy ją zsuwamy, nie wcześniej." } },
        { img: { src: img("day-nhe-gel-da-mem-bang-que-go"), alt: "Stylistka paznokci w czarnych rękawiczkach pomarańczowym drewnianym patyczkiem delikatnie zsuwa zmiękczoną czerwoną hybrydę ku końcówce paznokcia klientki" } },
        { p: "Wszystkie kroki ze strony stylistki znajdziesz w artykule [jak prawidłowo zdjąć hybrydę](lesson:thao-gel)." },
      ],
    },
    {
      id: "hybryda-juz-zerwana-co-teraz-robic",
      title: "Hybryda już zerwana? Co teraz robić",
      blocks: [
        { p: "Nie martw się za bardzo; paznokieć się zregeneruje. Twoje zadanie to chronić słabą część, dopóki nie odrośnie." },
        {
          table: {
            head: ["Co zrobić", "Dlaczego"],
            rows: [
              ["Skróć paznokcie", "Cienkie, długie paznokcie łatwo się łamią i rozdwajają"],
              ["Codziennie stosuj oliwkę do skórek", "Paznokieć i skóra pozostają elastyczne, mniej suche i łamliwe"],
              ["Nie dłub w resztkach hybrydy", "Każde zerwanie zdziera kolejną warstwę"],
              ["Umów się do salonu, żeby zdjąć resztę", "Namoczona i zsunięta, bez dalszej utraty paznokcia"],
            ],
          },
        },
        { img: { src: img("nho-dau-duong-len-mong-sau-khi-thao"), alt: "Stylistka paznokci w czarnych rękawiczkach zakraplaczem nakłada kroplę złocistej oliwki do skórek na naturalny paznokieć klientki tuż po zdjęciu hybrydy", caption: "Kropla oliwki codziennie, wmasowana w paznokieć i skórę wokół niego." } },
        { p: "Jeśli paznokieć bardzo boli, jest nietypowo przebarwiony, odchodzi od łożyska albo skóra wokół jest czerwona i spuchnięta, zapytaj lekarza lub farmaceutę, zanim znów zrobisz hybrydę. Kiedy przerwa ma sens, wyjaśnia artykuł [czy paznokcie muszą odpoczywać od hybrydy](lesson:mong-co-can-tho)." },
        { note: "Większość zrywania zaczyna się od lekko odstającego brzegu. Unikaj nawyków, przez które hybryda odchodzi za wcześnie, a unikniesz pokusy zrywania. Zobacz [5 nawyków, przez które hybryda odchodzi](lesson:5-thoi-quen-gel-bong).", kind: "tip", title: "Zatrzymaj to u źródła" },
      ],
    },
    {
      id: "hybryda-odchodzi-umow-zdjecie-lub-uzupelnianie",
      title: "Hybryda odchodzi? Umów zdjęcie lub uzupełnianie",
      blocks: [
        { p: "Gdy zauważysz, że hybryda odchodzi, najszybciej umówić się od razu, zanim zacznie przeszkadzać tak bardzo, że ją zerwiesz. W VaraaAi [rezerwujesz online](lesson:dat-lich-online) w kilku krokach: wybierz zdjęcie hybrydy lub uzupełnianie, wybierz termin i gotowe. Ta lekcja pochodzi z Moja Beauty w Helsinkach, gdzie uzupełnianie albo zdjęcie hybrydy możesz zarezerwować na [stronie rezerwacji Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy zrywanie hybrydy szkodzi?",
      a: "Tak, szkodzi paznokciowi. Hybryda bardzo mocno łączy się z wierzchnią warstwą naturalnej płytki, więc przy zrywaniu zabiera tę cienką warstwę ze sobą. Potem paznokieć jest zwykle szorstki, w białe plamy, cienki, miękki i łatwo się łamie.",
    },
    {
      q: "Co zrobić po zerwaniu hybrydy?",
      a: "Skróć paznokcie, żeby cienki paznokieć łamał się mniej, i codziennie stosuj oliwkę na paznokieć i skórę wokół niego. Nie dłub w resztkach hybrydy; umów się do salonu, żeby je zdjąć. Paznokieć wzmacnia się stopniowo, gdy odrasta nowy.",
    },
    {
      q: "Ile czasu paznokcie regenerują się po zerwaniu hybrydy?",
      a: "Przerzedzony paznokieć sam nie zgrubieje; trzeba poczekać, aż odrośnie nowy i go zastąpi. Paznokcie dłoni rosną około 3 mm miesięcznie, a całkowicie nowy paznokieć odrasta około 4–6 miesięcy.",
    },
    {
      q: "Jak salony zdejmują hybrydę?",
      a: "Stylistka spiłowuje połysk i część koloru, kładzie na paznokciu watę nasączoną removerem, owija ją folią lub przytrzymuje klipsem i moczy zgodnie z instrukcją produktu. Gdy hybryda zmięknie, wybrzuszy się i popęka, delikatnie zsuwa ją drewnianym patyczkiem, a naturalny paznokieć pozostaje nienaruszony.",
    },
    {
      q: "Dlaczego paznokcie są białe po hybrydzie?",
      a: "Po prawidłowym zdjęciu lekko białe i suche paznokcie są zwykle tylko przejściowo odwodnione i pomaga oliwka do skórek. Szorstkie białe plamy po zerwaniu hybrydy świadczą o tym, że zeszły warstwy paznokcia, i trzeba poczekać, aż odrośnie nowy.",
    },
  ],
  related: ["5-thoi-quen-gel-bong", "mong-co-can-tho", "gel-biab-bot-gelx", "thao-gel-hieu-dung"],
};

export default article;
