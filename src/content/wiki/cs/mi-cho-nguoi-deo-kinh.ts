import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-cho-nguoi-deo-kinh/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "prodlouzeni-ras-s-brylemi",
  lesson: "mi-cho-nguoi-deo-kinh",
  category: "tips",
  title: "Prodloužení řas s brýlemi: délka a zakřivení, které se nebudou dotýkat skel",
  metaTitle: "Prodloužení řas s brýlemi: vhodná délka a zakřivení",
  metaDescription:
    "S brýlemi lze nosit prodloužené řasy, když sedí délka a zakřivení. Čtyři zkoušky od 13 mm se zakřivením C po 9 mm se zakřivením L a proč přinést své brýle.",
  keyword: "prodloužení řas s brýlemi",
  keywords: ["prodloužení řas když nosím brýle", "prodloužené řasy se dotýkají brýlí", "nejlepší zakřivení řas pro brýle", "řasy zakřivení L", "prodloužení řas a kontaktní čočky", "jaká délka řas k brýlím"],
  excerpt: "Brýle a prodloužené řasy se skvěle snesou, když délka a zakřivení odpovídají vzdálenosti mezi očima a skly. Tady jsou čtyři zkoušky z videa a jedna jednoduchá rada.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("co-gai-deo-kinh-can-voi-mi-noi"),
    alt: "Usměvavá žena s hnědými vlasy ve volném drdolu a kulatými brýlemi s želvovinovou obrubou v kavárně, za skly jsou dobře vidět její zakřivené prodloužené řasy",
  },
  takeaways: [
    "S brýlemi můžete mít prodloužené řasy; jen musí sedět délka a zakřivení.",
    "Dlouhé řasy s jemným zakřivením (například 13 mm, zakřivení C) se obvykle při každém mrknutí dotknou skla.",
    "Silnější zakřivení, například D nebo L, namíří špičky nahoru a od skla; L zvedá řasy téměř svisle, což se hodí k brýlím, které sedí blízko očí.",
    "Přineste brýle, které nosíte každý den, aby stylistka mohla změřit skutečnou vzdálenost na vaší tváři.",
    "Pokud nosíte kontaktní čočky, před návštěvou je vyndejte a přineste si pouzdro.",
  ],
  intro: [
    "Prodloužení řas s brýlemi funguje dobře, když respektujete jedno malé číslo: vzdálenost mezi očima a skly, obvykle jen o trochu víc než centimetr. Pokud je prodloužení dlouhé a jen jemně zakřivené, jeho špička míří přímo dopředu a při každém mrknutí se otře o sklo. Když zvolíte o něco kratší a víc zakřivené, řasy míří nahoru a skla se nedotýkají.",
    "Tento článek vychází z lekce „Brýle a prodloužené řasy: délka a zakřivení, které se nebudou dotýkat skel“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, krátkých videí pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete vědět, na co se zeptat stylistky a co přinést s sebou.",
  ],
  sections: [
    {
      id: "proc-se-prodlouzene-rasy-dotykaji-bryli",
      title: "Proč se prodloužené řasy dotýkají brýlí",
      blocks: [
        { p: "Jak daleko řasa dosáhne dopředu, závisí na dvou věcech: jak je dlouhá a jak je zakřivená. Dlouhé, jemně zakřivené prodloužení míří téměř přímo ke sklu. Kratší nebo víc zakřivené otočí špičku nahoru, takže před očima přečnívá méně." },
        { p: "Když se řasy dotýkají brýlí, cítíte to při každém mrknutí, skla se špiní a musíte je pořád čistit a prodloužení se mnohokrát denně třou, což je může vychýlit z linie. Nikdo nechce nové řasy, kvůli kterým musí nosit brýle napůl na špičce nosu." },
      ],
    },
    {
      id: "ctyri-zkousky-od-13-mm-se-zakrivenim-c-po-9-mm-se-zakrivenim",
      title: "Čtyři zkoušky: od 13 mm se zakřivením C po 9 mm se zakřivením L",
      blocks: [
        { p: "Ve videu se zkouší čtyři kombinace délky a zakřivení se stejnými brýlemi. Výsledky ukazují, že zakřivení je stejně důležité jako délka:" },
        {
          table: {
            head: ["Zkouška", "Délka", "Zakřivení", "Výsledek"],
            rows: [
              ["1", "13 mm", "C", "Dotýká se skla při každém mrknutí"],
              ["2", "11 mm", "C", "Lepší, ale stále blízko a mohou zůstat šmouhy"],
              ["3", "10 mm", "D", "Zakřivuje se nahoru, daleko od skla"],
              ["4", "9 mm", "L", "Zvedá se téměř svisle, skvělé pro brýle, které sedí blízko"],
            ],
          },
        },
        { img: { src: img("mi-noi-cong-khong-cham-trong-kinh"), alt: "Detail hnědých očí za kulatými brýlemi s želvovinovou obrubou, zakřivená prodloužení míří nahoru a nedotýkají se skel", caption: "Zakřivené řasy míří nahoru a mezi špičkami a sklem zůstává mezera." } },
        { note: "Čísla ve videu jsou příklad pro jedny brýle a jedny oči. Správná délka pro vás závisí na vašich obroučkách, na tom, jak je nosíte, a na vašich přírodních řasách.", kind: "info", title: "Neexistuje jedno číslo pro všechny" },
      ],
    },
    {
      id: "zakriveni-d-nebo-l-pro-nositele-bryli",
      title: "Zakřivení D nebo L pro nositele brýlí",
      blocks: [
        { p: "D je silné zakřivení, které špičky výrazně zvedá. U většiny dioptrických brýlí stačí zakřivení D se střední délkou, aby se řasy nedotýkaly skel a přitom vypadaly dlouhé a otevřené." },
        { p: "L má rovnou bázi a téměř svisle se ohýbá nahoru blízko špičky. Hodí se k brýlím, které sedí velmi blízko očí, a také k přírodním řasám, které rostou rovně nebo mírně míří dolů." },
        { p: "Stylistka se dívá nejen na vaše brýle, ale i na vaše přírodní řasy. Báze každého prodloužení musí ležet podél vaší vlastní řasy, aby dobře držela, takže může zvolit trochu jiné zakřivení, než uvádí tabulka. [Zakřivení prodloužených řas podle tvaru oka](lesson:do-cong-theo-mat) podrobně vysvětluje C, CC, D a L." },
        { note: "Chcete vybrat i styl podle tvaru oka, například Doll Eye, Squirrel, Cat Eye nebo Wispy? Viz [nejlepší styl řas pro váš tvar oka](lesson:dang-mi-dang-mat). S brýlemi musí nejdelší řasy v daném stylu stále zůstat mimo skla.", kind: "tip" },
      ],
    },
    {
      id: "jednoducha-rada-prineste-bryle-na-navstevu",
      title: "Jednoduchá rada: přineste brýle na návštěvu",
      blocks: [
        { p: "Vzdálenost mezi očima a skly se mění podle obrouček, kořene nosu, nánosníků a toho, jak brýle nosíte. O tom, zda se řasy dotýkají, nebo ne, rozhoduje pár milimetrů. Proto video radí přinést brýle, které nosíte každý den, aby stylistka mohla změřit skutečnou vzdálenost a zvolit vaši délku." },
        { img: { src: img("khach-dua-kinh-cho-tho-mi-do-khoang-cach"), alt: "Usměvavá klientka sedící na lehátku pro řasy podává řasové stylistce v černých rukavicích brýle s želvovinovou obrubou, na stole je tabulka stylů řas", caption: "Přineste brýle, aby stylistka mohla zkontrolovat skutečnou vzdálenost." } },
        {
          ul: [
            "Pokud máte víc brýlí, přineste ty, které nosíte nejčastěji, nebo ty, jejichž skla sedí nejblíž k očím.",
            "Velké sluneční a sportovní brýle často přiléhají k obličeji blíž; pokud je nosíte často, zmiňte je.",
            "Po dokončení sady si nasaďte brýle a před odchodem několikrát mrkněte. Pokud se nějaká řasa dotýká, je to nejlepší chvíle na úpravu.",
          ],
        },
      ],
    },
    {
      id: "a-co-kontaktni-cocky",
      title: "A co kontaktní čočky?",
      blocks: [
        { p: "Prodloužení můžete mít i s kontaktními čočkami. Stylistka vás obvykle požádá, abyste je před začátkem vyndali, protože oči zůstávají zavřené poměrně dlouho, zejména při první sadě. Přineste si pouzdro a roztok, nebo brýle na cestu domů." },
        { note: "Pokud vám oči po návštěvě zůstanou červené, pálí nebo svědí, nečekejte, až to přejde: kontaktujte salon a navštivte lékaře. Rozlišit je pomůže [štípání očí od výparů lepidla nebo alergie na lepidlo na řasy](lesson:cay-mat-hay-di-ung).", kind: "warn" },
        { p: "Pokud chcete jen víc zakřivení a ne víc délky, je k brýlím vhodný také lash lifting, protože vaše přírodní řasy zůstanou stejně dlouhé. [Prodloužení řas nebo lash lifting](lesson:noi-mi-vs-uon-mi) obě možnosti porovnává." },
        { p: "Při rezervaci můžete připsat poznámku, že nosíte brýle, aby to stylistka věděla předem. [Rezervujte se v salonu Moja Beauty](/b/moja-beauty) na VaraaAi: vyberte službu, vyberte čas, hotovo." },
      ],
    },
  ],
  howTo: {
    title: "Příprava na prodloužení řas, když nosíte brýle",
    id: "priprava-na-prodlouzeni-ras-kdyz-nosite-bryle",
    after: "jednoducha-rada-prineste-bryle-na-navstevu",
    lead: "Čtyři drobnosti, které pomáhají, aby nové řasy od první sady sedly k vašim brýlím.",
    supplies: ["Brýle, které nosíte každý den", "Pouzdro na kontaktní čočky, pokud je používáte"],
    steps: [
      { name: "Přineste brýle", text: "Ukažte stylistce ty, které nosíte nejčastěji, aby mohla změřit vzdálenost od očí ke sklům." },
      { name: "Popište své zvyky", text: "Řekněte jí, kolik hodin denně brýle nosíte a zda používáte také sluneční brýle, sportovní brýle nebo kontaktní čočky." },
      { name: "Vyndejte kontaktní čočky", text: "Pokud nosíte čočky, před začátkem je vyndejte a uložte do pouzdra." },
      { name: "Vyzkoušejte před odchodem", text: "Po dokončení sady si nasaďte brýle a několikrát mrkněte. Pokud se nějaká řasa dotýká skla, řekněte to hned, aby se mohla zkontrolovat." },
    ],
  },
  faq: [
    {
      q: "Můžu mít prodloužené řasy, když nosím brýle?",
      a: "Ano. Délka a zakřivení musí jen zajistit, aby se špičky při mrknutí nedotýkaly skel. Přineste na návštěvu brýle, aby stylistka mohla změřit skutečnou vzdálenost.",
    },
    {
      q: "Jakou délku prodloužení řas zvolit, když nosím brýle?",
      a: "Jediné číslo neexistuje. Ve videu se 13 mm se zakřivením C dotýkalo skla, zatímco 10 mm D a 9 mm L ne. Správná délka závisí na vašich obroučkách, na tom, jak je nosíte, a na vašich přírodních řasách.",
    },
    {
      q: "Které zakřivení řas je nejlepší k brýlím?",
      a: "Silné zakřivení, například D nebo L, obvykle funguje lépe než C, protože špičky míří nahoru, ne ke sklu. L zvedá řasy téměř svisle a hodí se k brýlím, které sedí blízko očí.",
    },
    {
      q: "Je problém, když se prodloužené řasy dotýkají brýlí?",
      a: "Je to otravné při každém mrknutí, špiní to skla a prodloužení se mnohokrát denně třou. Pokud se to děje, požádejte stylistku, aby se na délku a zakřivení podívala při dalším doplnění.",
    },
    {
      q: "Musím kvůli prodloužení řas vyndat kontaktní čočky?",
      a: "Obvykle ano. Oči zůstávají během návštěvy dlouho zavřené, proto vás stylistka požádá, abyste je předem vyndali. Přineste si pouzdro nebo brýle na cestu domů.",
    },
  ],
  related: ["do-cong-theo-mat", "dang-mi-dang-mat", "noi-mi-vs-uon-mi", "cham-soc-sau-lam-mi"],
};

export default article;
