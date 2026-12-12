import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/russian-vs-classic/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "ruska-nebo-klasicka-manikura",
  lesson: "russian-vs-classic",
  category: "tips",
  title: "Ruská, nebo klasická manikúra: v čem je rozdíl a která se hodí pro vás",
  metaTitle: "Ruská, nebo klasická manikúra: v čem je rozdíl?",
  metaDescription:
    "Ruská, nebo klasická manikúra: jak se liší práce s nehtovou kůžičkou, jaká vznikne linie u kůžičky, jak dlouho trvá, proč jsou obě hygienické a co se hodí.",
  keyword: "ruská nebo klasická manikúra",
  keywords: ["co je ruská manikúra", "suchá manikúra", "manikúra frézkou", "klasická manikúra s namáčením", "bolí ruská manikúra", "kleštičky nebo frézka na kůžičku"],
  excerpt: "Klasická manikúra ruce namáčí a kůžičku zastřihuje kleštičkami, ruská se dělá nasucho frézkou a malým nástavcem. Postup, linie u kůžičky, čas a hygiena v porovnání.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("lam-da-kieu-russian-bang-may-mai-dau-nho"),
    alt: "Nehtová designérka v černých rukavicích drží bílou rukojeť frézky s malým plaménkovým nástavcem a pracuje na okolí kůžičky suchého, holého nehtu klientky",
  },
  takeaways: [
    "**Klasická** manikúra ruce namočí, aby kůže změkla, pak kůžičku odsune a přebytek zastřihne kleštičkami. Výsledkem je úhledná, přirozená linie a je rychlejší.",
    "**Ruská** manikúra se dělá nasucho, frézkou a malým nástavcem, který odstraňuje odumřelou kůži přímo u okraje nehtu. Je to detailní práce, takže trvá déle.",
    "U ruské manikúry může lak sahat **až ke kůžičce**, takže nový růst vypadá upraveně déle.",
    "Z hlediska hygieny jsou **obě čisté**, pokud se nástroje po každé klientce řádně sterilizují.",
    "První manikúra, nebo máte rádi jemnou péči? Zvolte klasickou. Nosíte pravidelně gel a chcete opravdu čistou linii u kůžičky? Zvolte ruskou.",
  ],
  intro: [
    "Ruská, nebo klasická manikúra: rozdíl je v tom, jak se kůže kolem nehtů upraví, než přijde lak. Obě skončí úhlednými nehty, ale cesta je jiná: jedna používá teplou vodu a kleštičky, druhá pracuje nasucho frézkou. Ten rozdíl je vidět na linii u kůžičky, na tom, jak dlouho v salonu strávíte, i na tom, jak nehty vypadají o pár týdnů později.",
    "Tento článek vychází z lekce „Ruská, nebo klasická manikúra: v čem je rozdíl?“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Žádná metoda není vhodná pro každého; na konci budete vědět, která se hodí k vašim nehtům a vaší rutině.",
  ],
  sections: [
    {
      id: "ruska-a-klasicka-manikura-na-prvni-pohled",
      title: "Ruská a klasická manikúra na první pohled",
      blocks: [
        {
          table: {
            head: ["", "Klasická", "Ruská"],
            rows: [
              ["Metoda", "Namočení, odsunutí, zastřižení kleštičkami", "Bez namáčení, frézka s malým nástavcem"],
              ["Linie u kůžičky", "Úhledná, přirozená", "Velmi blízko, velmi čistá"],
              ["Čas", "Rychlejší", "Delší, detailnější"],
              ["Hygiena", "Čistá se sterilizovanými nástroji", "Čistá se sterilizovanými nástroji"],
              ["Nejvhodnější pro", "První návštěva, jemná péče", "Pravidelný gel, opravdu čistou linii"],
            ],
          },
        },
        { p: "Práce s nehtovou kůžičkou je jen jeden krok návštěvy. Po něm může u obou metod následovat tvarování, běžný lak nebo gel." },
      ],
    },
    {
      id: "klasicka-manikura-namaceni-a-klesticky",
      title: "Klasická manikúra: namáčení a kleštičky",
      blocks: [
        { p: "Klasická manikúra je ta, kterou zná většina lidí. Špičky prstů se na pár minut namočí do teplé vody, aby kůže změkla. Nehtová designérka pak nehtovou kůžičku odsune dřevěnou tyčinkou nebo odsunovačem a odumřelou kůži a záděry odstřihne kleštičkami." },
        { img: { src: img("lam-da-kieu-classic-ngam-nuoc-va-kim-cat-da"), alt: "Špičky prstů klientky nad miskou teplé vody s okvětními lístky růží, zatímco nehtová designérka v černých rukavicích drží dřevěnou tyčinku a kleštičky na kůžičku u nehtu", caption: "Klasická: namočit, aby změkla, odsunout a pak zastřihnout přebytek." } },
        { p: "Výsledkem je úhledná, přirozená linie u kůžičky. Protože se kolem každého nehtu nepracuje podrobně frézkou, je klasická manikúra obvykle rychlejší. Mnoho lidí prostě oceňuje i teplou koupel." },
        { note: "Nehty nasají vodu a lehce nabobtnají. Pokud se po namáčení nanáší gel, designérka nechá nehty úplně uschnout, aby gel dobře přilnul. Proč, vysvětluje článek [jak nanášet gel lak](lesson:son-gel).", kind: "info", title: "Namáčení a gel" },
      ],
    },
    {
      id: "ruska-manikura-nasucho-frezkou",
      title: "Ruská manikúra: nasucho, frézkou",
      blocks: [
        { p: "Ruská manikúra se dělá úplně nasucho, bez namáčení. Designérka používá frézku, elektrickou rukojeť s velmi malými nástavci, často tvaru plamene nebo kuličky, kterými nadzvedne a odstraní odumřelou kůži přímo u okraje nehtu. Mnoho designérek pak malými kleštičkami odstraní nadzvednutou kůži." },
        { p: "Protože se kůže čistí až k okraji nehtu, lze lak nanést velmi blízko ke kůžičce. Vyžaduje to dovednost a trpělivost, takže ruská manikúra obvykle trvá déle než klasická." },
        { note: "Zatímco frézka běží, můžete cítit lehké vibrace nebo trochu tepla na špičce prstu. Pokud něco štípe nebo je nepříjemné, řekněte to hned, aby designérka mohla upravit otáčky nebo tlak.", kind: "tip", title: "Jaké to je" },
      ],
    },
    {
      id: "linie-u-kuzicky-v-den-navstevy-a-o-par-tydnu-pozdeji",
      title: "Linie u kůžičky v den návštěvy a o pár týdnů později",
      blocks: [
        { p: "Klasická manikúra zanechá úhlednou, přirozenou linii u kůžičky. Barva končí těsně u kůže, což vypadá měkce a hodí se ke krátkým nehtům, světlým odstínům a průsvitnému laku." },
        { img: { src: img("mong-tu-nhien-vien-da-gon-sau-manicure-classic"), alt: "Ruka na bílém ručníku s krátkými kulatými nehty v průsvitné mléčně růžové a s úhlednými, přirozenými kůžičkami", caption: "Klasická: úhledná, přirozená linie u kůžičky." } },
        { p: "U ruské manikúry jde barva až ke kůžičce. Jak nehet roste, mezera u kořene se ukazuje pomaleji, takže sada vypadá upraveně déle. Proto ji mnoho lidí, kteří nosí pravidelně gel, zejména v tmavých barvách, preferuje." },
        { img: { src: img("mong-gel-do-son-sat-vien-da-sau-russian-manicure"), alt: "Detail lesklých třešňově červených gelových nehtů s barvou nanesenou až k čisté linii u kůžičky, ruka leží na bílém ručníku", caption: "Ruská: barva až ke kůžičce, takže nový růst zůstává upravený." } },
      ],
    },
    {
      id: "ktera-je-cistsi",
      title: "Která je čistší?",
      blocks: [
        { p: "Krátká odpověď: obě jsou, pokud se nástroje po každé klientce řádně sterilizují. Ať už se používají kleštičky, nebo frézka, rozhoduje, jak salon zachází s nástroji mezi klientkami." },
        {
          ul: [
            "Kleštičky, odsunovače a kovové nástavce se po každé klientce čistí, dezinfikují a sterilizují.",
            "Papírové pilníky, leštící bloky a jednorázové nástavce nebo brusné čepičky jsou pro každou klientku nové.",
            "Můžete se salonu klidně zeptat, jak nástroje čistí; salon, který to dělá správně, to rád vysvětlí.",
          ],
        },
        { p: "Celý postup je popsán v článku [jak dezinfikovat a sterilizovat nehtové nástroje](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "ktera-se-hodi-pro-vas",
      title: "Která se hodí pro vás",
      blocks: [
        {
          ul: [
            "**Zvolte klasickou,** pokud je to vaše první manikúra, máte rádi jemné ošetření nebo chcete kratší návštěvu.",
            "**Zvolte ruskou,** pokud nosíte pravidelně gel, máte rádi tmavé barvy a chcete opravdu čistou linii u kůžičky, která zůstane upravená mezi návštěvami.",
          ],
        },
        { p: "Ať zvolíte cokoli, řekněte to designérce hned, pokud je kůže kolem nehtů porušená, oteklá nebo bolestivá. Co se děje po úpravě kůžičky, ukazuje článek [vrstvy gelové manikúry](lesson:giai-phau-mong-gel), který prochází všechny vrstvy." },
        { p: "Nevíte, kterou zvolit? Moja Beauty vám v salonu poradí, až se podívá na vaše nehty a kůži. Na VaraaAi se můžete [objednat do salonu Moja Beauty](/b/moja-beauty): vyberete službu, vyberete čas a máte hotovo." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je ruská manikúra?",
      a: "Ruská manikúra je suchá manikúra bez namáčení. Designérka používá frézku s malým nástavcem, který odstraňuje odumřelou kůži přímo u okraje nehtu, takže lak může jít velmi blízko ke kůžičce.",
    },
    {
      q: "Jaký je rozdíl mezi ruskou a klasickou manikúrou?",
      a: "Klasická manikúra ruce namočí a přebytečnou kůžičku zastřihne kleštičkami, vznikne úhledná, přirozená linie a je rychlejší. Ruská manikúra se dělá nasucho frézkou, dá velmi blízkou, čistou linii a trvá déle.",
    },
    {
      q: "Co je hygieničtější, kleštičky, nebo frézka?",
      a: "Obě jsou čisté, pokud se nástroje po každé klientce řádně sterilizují. Rozhoduje, jak salon zachází s nástroji mezi klientkami.",
    },
    {
      q: "Bolí ruská manikúra?",
      a: "Při běhu frézky můžete cítit lehké vibrace nebo trochu tepla na špičce prstu. Pokud něco štípe nebo je nepříjemné, řekněte to designérce hned, aby mohla upravit postup.",
    },
    {
      q: "Kterou manikúru zvolit poprvé?",
      a: "Pro první manikúru nebo když máte rádi jemnou péči je pohodlnou volbou klasická manikúra. Až budete nosit pravidelně gel a budete chtít opravdu čistou linii u kůžičky, můžete vyzkoušet ruskou.",
    },
    {
      q: "Proč ruská manikúra vypadá déle upraveně?",
      a: "Protože barva jde až ke kůžičce. Jak nehet roste, mezera u kořene se ukazuje pomaleji, takže sada vypadá mezi návštěvami déle úhledně.",
    },
  ],
  related: ["giai-phau-mong-gel", "cham-soc-mong-co-ban", "son-gel", "ve-sinh-dung-cu", "den-uv-da-tay"],
};

export default article;
