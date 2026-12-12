import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-son-theo-tong-da/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "barva-laku-na-nehty-podle-odstinu-pleti",
  lesson: "mau-son-theo-tong-da",
  category: "tips",
  title: "Barva laku na nehty podle odstínu pleti: nejhezčí odstíny pro světlou, střední a tmavou pleť",
  metaTitle: "Barva laku na nehty podle odstínu pleti: světlá, střední",
  metaDescription:
    "Barva laku na nehty podle pleti: růžová nude a třešňová červená pro světlou, karamel a cihlová pro střední, mocca a vínová pro tmavou, plus test žil na zápěstí.",
  keyword: "barva laku na nehty podle odstínu pleti",
  keywords: ["barvy laku na nehty pro tmavou pleť", "nejlepší barva laku pro světlou pleť", "barvy laku na nehty pro střední pleť", "studený nebo teplý podtón pleti", "nude lak na nehty podle pleti", "barvy laku, ze kterých ruce vypadají štíhlejší"],
  excerpt: "Stejná lahvička může jedny ruce rozzářit a jiným ubrat. Tady jsou tři odstíny k vyzkoušení pro každý odstín pleti, čemu se vyhnout a jak zjistit svůj podtón.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("ba-ban-tay-ba-tong-da-son-mau-hop"),
    alt: "Tři ruce se světlou, střední a tmavou pletí na krémovém papíru, nehty nalakované v růžové nude, zemité červené a vínové, kolem lahvičky laků a vzorníky barev",
  },
  takeaways: [
    "**Světlé pleti** sluší růžová nude, třešňová červená a námořnická modrá. Velmi žlutá nude může ruce zesvětlit až do mdlé podoby.",
    "**Střední pleti** sluší karamelová nude, cihlová červená a olivově zelená. Teplé tóny dělají ruce svěží a zářivé.",
    "**Tmavé pleti** sluší mocca nude, vínová červená a zlatá. Sytě lesklé odstíny dělají ruce štíhlejší.",
    "Nevíte, jaký máte podtón? Podívejte se na žíly na zápěstí: namodralé značí studený, nazelenalé teplý.",
    "Berte to jako výchozí bod. Než se rozhodnete, přiložte vzorek k nehtu za denního světla.",
  ],
  intro: [
    "Barva laku na nehty podle odstínu pleti je nejrychlejší způsob, jak ruce zjasnit a zeštíhlit, aniž byste na manikúře cokoli jiného měnili. Stejná nude může na jednom člověku působit upraveně a druhému prsty zešednout. Rozdíl nevytváří lahvička, ale hloubka a podtón pleti.",
    "Tento článek vychází z lekce „Barva laku podle odstínu pleti: světlá, střední, tmavá“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete vědět, do které skupiny patříte, které tři odstíny vyzkoušet nejdřív a které si dvakrát rozmyslet.",
  ],
  sections: [
    {
      id: "odstin-pleti-a-podton-jsou-dve-ruzne-veci",
      title: "Odstín pleti a podtón jsou dvě různé věci",
      blocks: [
        { p: "Když se mluví o odstínu pleti, často se pletou dvě věci. Jednou je hloubka: světlá, střední nebo tmavá. Druhou je podtón, barva, která je pod ní: růžový nebo namodralý (studený), případně žlutý a broskvový (teplý). Spousta lidí je někde mezi, tomu se říká neutrální." },
        { p: "Lekce třídí odstíny podle hloubky, protože ji v zrcadle uvidí každý. Podtón je jemné doladění. Dva lidé se světlou pletí mohou potřebovat různé nude: studený typ obvykle vypadá lépe v růžové nude, teplý může slušet béžová nude." },
        { note: "Lak na nehtu málokdy vypadá stejně jako v lahvičce a osvětlení v salonu není denní světlo. Abyste viděli, jak barva na vás opravdu vypadá, přiložte vzorek k nehtu u okna.", kind: "info", title: "Barva v lahvičce a barva na nehtu" },
      ],
    },
    {
      id: "test-zil-na-zapesti-pro-zjisteni-podtonu",
      title: "Test žil na zápěstí pro zjištění podtónu",
      blocks: [
        { p: "Tip z lekce je jednoduchý: otočte zápěstí a podívejte se za denního světla na žíly." },
        {
          ul: [
            "**Namodralé nebo fialové žíly:** pravděpodobně máte studený podtón.",
            "**Nazelenalé žíly:** pravděpodobně máte teplý podtón.",
            "**Těžko říct, nebo trochu od obojího:** můžete být neutrální a bude vám slušet většina odstínů.",
          ],
        },
        { p: "Je to hrubé vodítko, ne přesná věda. Další vodítko jsou šperky: pokud vám k pleti lépe sluší stříbro, patrně se kloníte ke studenému podtónu, pokud zlato, patrně k teplému. Pokud si stále nejste jisti, může vám nehtová designérka přiložit k ruce několik vzorků, abyste je mohli porovnat vedle sebe." },
      ],
    },
    {
      id: "nejhezci-barvy-laku-pro-kazdy-odstin-pleti",
      title: "Nejhezčí barvy laku pro každý odstín pleti",
      blocks: [
        {
          table: {
            head: ["Odstín pleti", "Tři odstíny k vyzkoušení", "Dvakrát si rozmyslet"],
            rows: [
              ["Světlá", "Růžová nude, třešňová červená, námořnická modrá", "Velmi žluté nude, které ruce zesvětlí do mdla"],
              ["Střední", "Karamelová nude, cihlová červená, olivově zelená", "Velmi studené, bledé odstíny, které mohou působit našedle"],
              ["Tmavá", "Mocca nude, vínová červená, zlatá", "Velmi světlé nude, které na nehtu působí křídově"],
            ],
          },
        },
        { h3: "Světlá pleť: růžová nude, třešňová červená, námořnická modrá" },
        { p: "Světlá pleť, zvlášť s růžovým podtónem, sluší barvám s nádechem růžové nebo modré. Růžová nude působí čistě a nenáročně na každý den. Třešňová červená je klasická červená: jasná a zářivá, aniž by byla ostrá. Námořnická modrá funguje jako tmavý odstín místo černé a na světlé pleti vypadá měkčeji." },
        { p: "Lekce doporučuje vyhnout se velmi žlutým nude. Na světlé pleti žlutavá béžová splývá špatným způsobem a prsty pak mohou působit bledě a unaveně." },
        { img: { src: img("da-sang-son-nude-hong"), alt: "Ruka se světlou pletí drží krémový keramický hrnek, mandlové nehty v lesklé růžové nude gel laku, rukáv ze slonovinově pleteniny", caption: "Růžová nude na světlé pleti: svěží a lehká, nikdy mdlá." } },
        { h3: "Střední pleť: karamelová nude, cihlová červená, olivově zelená" },
        { p: "Střední a olivová pleť má často teplý podtón. Teplé odstíny jako karamelová nude, cihlová červená a olivově zelená tuto teplotu podchycují, takže ruce působí zářivěji a zdravěji. Cihlová červená se kloní k zemité oranžové, je proto jemnější než jasná červená a dobrá volba na podzim a zimu." },
        { img: { src: img("da-trung-binh-son-do-gach"), alt: "Ruka se střední pletí a teplým podtónem leží na bílém ložním prádle, mandlové nehty v lesklé cihlově červené gel laku, rukáv z velbloudí pleteniny", caption: "Cihlová červená je teplá červená, která střední pleť rozzáří." } },
        { h3: "Tmavá pleť: mocca nude, vínová červená, zlatá" },
        { p: "Tmavá pleť vypadá úchvatně v sytých, lesklých barvách. Mocca nude je pravá nude pro tmavou pleť, blízká barvě pleti, ne o několik odstínů světlejší. Vínová červená vypadá elegantně a zlatá se na tmavé pleti krásně vyjímá, zvlášť o svátcích." },
        { p: "Podle lekce dělají tmavé a lesklé odstíny ruce štíhlejší. Tmavá barva jasně vykreslí tvar nehtu a lesk zachytává světlo, takže prsty působí upraveněji." },
        { img: { src: img("da-ngam-son-do-ruou-vang"), alt: "Ruka s tmavou pletí a tenkým zlatým prstenem zvednutá proti světlému závěsu, nehty ve vysoce lesklé vínově červené gel laku", caption: "Lesklá vínová červená na tmavé pleti." } },
      ],
    },
    {
      id: "jak-barvu-vyzkouset-nez-se-zavazete",
      title: "Jak barvu vyzkoušet, než se zavážete",
      blocks: [
        { p: "Tabulka je výchozí bod. Barva, kterou milujete, a oblečení, které nosíte, jsou stejně důležité. Pár způsobů, jak vybírat s větší jistotou:" },
        {
          ol: [
            "Přiložte vzorek přímo na nehet, místo abyste se dívali na tabulku barev. Odstín vedle vaší pleti je ten, který budete vidět každý den.",
            "Pokud můžete, zkontrolujte ho za denního světla. Studené bílé i teplé žluté vnitřní osvětlení barvy posouvají.",
            "Pomyslete na příležitost a na to, jak dlouho lak ponesete: tmavé lesklé odstíny jsou skvělé na večírek, zatímco nude se hodí do kanceláře a s dorůstáním nehtů vypadají upraveněji.",
            "Zvažte tvar nehtu: tmavé barvy na delších, štíhlejších nehtech dělají ruce ještě štíhlejší a na velmi krátkých nehtech vypadají upraveně a moderně.",
          ],
        },
        { note: "Nude a světlé odstíny dorostlou část u nehtové kůžičky skryjí mnohem lépe než tmavé barvy. Pokud chcete, aby manikúra vypadala upraveně až do další návštěvy, stojí za to to mít na paměti.", kind: "tip", title: "Dorůstající nehet" },
        { p: "Barva je jen polovina obrazu. Tvar nehtu také mění, jak ruce vypadají; viz [5 oblíbených tvarů nehtů](lesson:5-dang-mong). Pokud se chystáte na konkrétní příležitost, [kombinace řas a nehtů pro 4 příležitosti](lesson:combo-4-dip) páruje barvy nehtů se styly řas." },
      ],
    },
    {
      id: "jak-udrzet-barvu-hezkou",
      title: "Jak udržet barvu hezkou",
      blocks: [
        { p: "I nejhezčí odstín vypadá méně upraveně vedle suché, rozedrané nehtové kůžičky. Kapka oleje každý večer ji udrží měkkou a manikúra vypadá déle svěže; více v lekci [olejíček na nehtovou kůžičku](lesson:dau-duong-vien-mong). Aby se gel lak předčasně neodlepoval, viz [5 návyků, kvůli kterým se gel lak odlepuje](lesson:5-thoi-quen-gel-bong)." },
        { p: "Nevíte, jaká barva vám sluší? V Moja Beauty vám stylistka přiloží vzorky k ruce a pomůže vám vybrat. V Moja Beauty se můžete [objednat](/b/moja-beauty) na VaraaAi: vyberte službu, vyberte čas a hotovo." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaké barvy laku na nehty sluší tmavé pleti?",
      a: "Tmavé pleti sluší mocca nude, vínová červená a zlatá. Sytě lesklé odstíny dělají ruce štíhlejší, zatímco velmi světlé nude mohou na nehtu působit křídově.",
    },
    {
      q: "Jaký nude lak sluší světlé pleti?",
      a: "Světlé pleti obvykle sluší růžová nude lépe než béžová. Žlutavé nude mohou ruce zesvětlit do mdla, zatímco špetka růžové udrží prsty svěží.",
    },
    {
      q: "Jak poznám, jestli mám studený, nebo teplý podtón?",
      a: "Podívejte se za denního světla na žíly na zápěstí: namodralé značí studený, nazelenalé teplý, a pokud to nepoznáte, můžete být neutrální. Je to jen hrubé vodítko, lépe poradí nehtová designérka, která vám vzorky přiloží k ruce.",
    },
    {
      q: "Které barvy laku dělají ruce štíhlejší?",
      a: "Lekce ukazuje na sytě lesklé odstíny, zvlášť na tmavé pleti. Štíhlý tvar nehtu střední délky také prodlužuje prsty.",
    },
    {
      q: "Můžu nosit barvu, která pro můj odstín pleti není na seznamu?",
      a: "Samozřejmě. Průvodce odstínem pleti vám jen pomáhá vybírat rychleji. Pokud vám učarovala barva mimo něj, stylistka může najít o trochu teplejší nebo studenější verzi, která k vaší pleti sedí lépe.",
    },
  ],
  related: ["5-dang-mong", "combo-4-dip", "dau-duong-vien-mong", "5-thoi-quen-gel-bong"],
};

export default article;
