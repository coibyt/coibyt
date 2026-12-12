import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-nhuom-may-theo-toc/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "barva-na-oboci-podle-barvy-vlasu",
  lesson: "mau-nhuom-may-theo-toc",
  category: "tips",
  title: "Barva na obočí podle barvy vlasů: černé, hnědé a odbarvené vlasy",
  metaTitle: "Barva na obočí podle vlasů: černé, hnědé, blond",
  metaDescription:
    "Jaká barva na obočí se hodí k vlasům: tmavě hnědá na černé, neutrální či popelavě hnědá na hnědé, taupe na odbarvené, čemu se vyhnout a rychlé pravidlo.",
  keyword: "barva na obočí",
  keywords: ["barva na obočí k černým vlasům", "barva na obočí k hnědým vlasům", "barva na obočí k blond vlasům", "popelavě hnědá barva na obočí", "mám si obočí obarvit na černo", "barva na obočí taupe"],
  excerpt: "Špatná barva na obočí způsobí, že obličej vypadá příkře nebo vybledle. Tady je odstín, který se hodí k černým, hnědým a odbarveným vlasům, čemu se vyhnout a jedno rychlé pravidlo.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("ba-co-gai-toc-den-nau-tay-sang-voi-may-hop-mau"),
    alt: "Tři ženy vedle sebe na šedém pozadí s černými, kaštanově hnědými a platinově blond vlasy, každá s vytvarovaným obočím obarveným v odstínu, který ladí s jejími vlasy",
  },
  takeaways: [
    "**Černé vlasy:** tmavě hnědé nebo tmavě popelavé obočí, o odstín světlejší než vlasy. Černočerná často působí příkře.",
    "**Hnědé vlasy:** neutrální nebo popelavě hnědá, blízká barvě vlasů. Červenohnědé se vyhněte, pokud vlasy nemají červené tóny.",
    "**Odbarvené vlasy:** taupe nebo světle popelavá, o jeden až dva odstíny tmavší než vlasy. Vyhněte se příliš tmavé nebo příliš teplé.",
    "Rychlé pravidlo: tmavé vlasy, obočí o trochu světlejší; světlé vlasy, obočí o trochu tmavší.",
    "Barva je chemický přípravek používaný blízko očí, proto před prvním barvením udělejte test snášenlivosti podle pokynů výrobce.",
  ],
  intro: [
    "Správná barva na obočí je ta, které si nikdo nevšimne. Lidé jen vidí, že obličej působí vyváženě a výrazně. Když se trefíte špatně, nastane opak: příliš tmavé obočí působí přísně, příliš světlé nechá celý obličej vyblednout. Nejsnáze vybíráte, když vyjdete z barvy vlasů.",
    "Tento článek vychází z lekce „Barva na obočí podle barvy vlasů: černé, hnědé, odbarvené“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete vědět, o jaký odstín říct, kterému se vyhnout a proč.",
  ],
  sections: [
    {
      id: "proc-ma-barva-oboci-sledovat-barvu-vlasu",
      title: "Proč má barva obočí sledovat barvu vlasů",
      blocks: [
        { p: "Obočí rámuje oči a patří k prvním věcem, kterých si lidé na obličeji všimnou. Když je barva obočí a vlasů daleko od sebe, pohled se hned upře na obočí a obličej působí buď příkře, nebo unaveně." },
        { p: "Barva na obočí obarvuje chloupky, které už máte, takže výsledek závisí i na tom, jak husté a jak světlé je vaše přírodní obočí. Proto se stylistka obočí dívá na vaše obočí, vlasy i pleť, místo aby jen vybírala ze vzorníku." },
        { note: "Hned po barvení vypadá barva často trochu sytěji, protože část barvy zůstane na kůži kolem obočí. To během několika dní zmizí, zatímco barva na chloupcích vydrží déle. Na odstín se dívejte až za den nebo dva.", kind: "info", title: "První den tmavší" },
      ],
    },
    {
      id: "barva-na-oboci-pro-kazdou-barvu-vlasu",
      title: "Barva na obočí pro každou barvu vlasů",
      blocks: [
        {
          table: {
            head: ["Barva vlasů", "Odstín obočí", "Vyhnout se"],
            rows: [
              ["Černé", "Tmavě hnědá nebo tmavě popelavá, o trochu světlejší než vlasy", "Černočerné, které působí příkře"],
              ["Hnědé", "Neutrální hnědá nebo popelavě hnědá, blízká vlasům", "Červenohnědé, pokud vlasy nemají červené tóny"],
              ["Odbarvené", "Taupe nebo světle popelavá, o 1–2 odstíny tmavší než vlasy", "Příliš tmavé nebo příliš teplé, aby obočí nevyčnívalo"],
            ],
          },
        },
        { h3: "Černé vlasy: tmavě hnědá, ne černočerná" },
        { p: "Černým vlasům sluší tmavě hnědé obočí, o trochu světlejší než vlasy. Zní to naopak, protože většina lidí předpokládá, že černé vlasy znamenají černé obočí. Ale černočerné obočí je těžký barevný blok těsně nad očima a obličej snadno působí přísně. Tmavě hnědá nebo tmavě popelavá pořád dá výraz, jen měkčeji." },
        { img: { src: img("toc-den-may-nhuom-nau-dam"), alt: "Žena kolem třiceti s rovnými černými vlasy a světlou pletí, obočí obarvené tmavě hnědou, o něco měkčí než vlasy, na šedém pozadí", caption: "Černé vlasy, tmavě hnědé obočí: výrazné, ale ne příkré." } },
        { h3: "Hnědé vlasy: neutrální nebo popelavě hnědá" },
        { p: "U hnědých vlasů vypadá nejlépe barva obočí blízká vlasům: neutrální nebo popelavě hnědá. Lekce varuje před červenohnědou, pokud vaše vlasy nemají červené tóny. Červený nádech v obočí, který ve vlasech chybí, působí nepatřičně, zejména za denního světla." },
        { img: { src: img("toc-nau-may-nau-trung-tinh"), alt: "Mladá žena s vlnitými kaštanově hnědými vlasy, obočí obarvené neutrální hnědou blízkou barvě vlasů, na šedém pozadí", caption: "Hnědé vlasy, neutrálně hnědé obočí blízké barvě vlasů." } },
        { h3: "Odbarvené vlasy: taupe nebo světle popelavá" },
        { p: "Odbarvené nebo platinově blond vlasy ladí s taupe nebo světle popelavou, o jeden až dva odstíny tmavší než vlasy. Obočí stejně světlé jako vlasy z obličeje skoro zmizí. Příliš tmavé nebo příliš teplé obočí naopak od obličeje vyčnívá a vypadá nakreslené." },
        { img: { src: img("toc-tay-sang-may-nau-taupe"), alt: "Mladá žena s platinově blond vlasy a velmi světlou pletí, obočí obarvené jemnou taupe o něco tmavší než vlasy, na šedém pozadí", caption: "Odbarvené vlasy, jemně taupe obočí o jeden až dva odstíny tmavší." } },
      ],
    },
    {
      id: "rychle-pravidlo-a-par-zvlastnich-pripadu",
      title: "Rychlé pravidlo a pár zvláštních případů",
      blocks: [
        { p: "Pravidlo z lekce se snadno pamatuje: **tmavé vlasy, obočí o trochu světlejší; světlé vlasy, obočí o trochu tmavší.** Pokud se do tří skupin přesně nevejdete, stojí za to stylistce obočí říct pár věcí:" },
        {
          ul: [
            "**Barvené vlasy s viditelnými odrosty:** řekněte, zda chcete současnou barvu zachovat, nebo nechat odrůst, protože obočí má ladit s vlasy, které budete mít během příštích týdnů.",
            "**Šedivé chloupky v obočí:** barva pomůže, aby splynuly, a o trochu světlejší odstín obvykle dá měkčí výsledek.",
            "**Přirozeně zrzavé nebo ryšavé vlasy:** tady může fungovat teplá nebo lehce červenohnědá, protože zachytí červeň ve vlasech.",
            "**Výraznější, nebo přirozenější:** stylistka obočí může jít o půl odstínu nahoru nebo dolů ve stejné barevné rodině.",
          ],
        },
        { p: "Barvení obvykle doprovází tvarování a mnoho lidí ho kombinuje s laminací obočí. Článek [laminace obočí, barvení, nebo permanentní make-up](lesson:brow-lami-tint-phun) všechny tři porovnává a [jak udržet laminaci obočí v kondici](lesson:giu-nep-brow-lamination) pokrývá péči po zákroku." },
      ],
    },
    {
      id: "bezpecne-barveni-oboci",
      title: "Bezpečné barvení obočí",
      blocks: [
        { p: "Barva na obočí je chemický přípravek používaný velmi blízko očí, proto platí vždy několik pravidel:" },
        {
          ol: [
            "Před prvním barvením, nebo když se změní přípravek, udělejte test snášenlivosti podle pokynů výrobce. Pokud testovaná oblast zčervená, svědí, otéká nebo bolí, nebarvěte.",
            "K očím patří jen přípravky určené pro řasy a obočí. Barva na vlasy se kolem očí nepoužívá.",
            "Řekněte stylistce obočí, pokud je kůže kolem obočí podrážděná nebo porušená, nebo pokud jste už dříve na barvu zareagovali.",
          ],
        },
        { note: "Pokud kůže kolem obočí nebo očí po barvení zčervená, oteče, velmi svědí nebo bolí, opláchněte ji vodou a navštivte lékaře. Víc o příznacích reakce najdete v článku [alergie na gel lak, lepidlo na řasy a barvu](lesson:di-ung-hoa-chat).", kind: "warn", title: "Když zareagujete" },
        { p: "Nevíte, jaký odstín se hodí? V salonu Moja Beauty se stylistka obočí podívá na vaše vlasy, obočí a pleť a spolu s tvarováním navrhne barvu. Ve VaraaAi se můžete [rezervovat v salonu Moja Beauty](/b/moja-beauty): vyberete službu, vyberete čas a máte hotovo." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaká barva na obočí se hodí k černým vlasům?",
      a: "Tmavě hnědá nebo tmavě popelavě hnědá, o trochu světlejší než vlasy. Černočerné obočí může snadno způsobit, že obličej působí příkře a přísně.",
    },
    {
      q: "Jakou barvu na obočí zvolit k hnědým vlasům?",
      a: "Neutrální hnědou nebo popelavě hnědou, blízkou barvě vlasů. Červenohnědé se vyhněte, pokud vlasy nemají červené tóny, protože obočí bude nesouladné.",
    },
    {
      q: "Jaká barva na obočí se hodí k odbarveným nebo platinově blond vlasům?",
      a: "Taupe nebo světle popelavá, o jeden až dva odstíny tmavší než vlasy. Příliš tmavý nebo příliš teplý odstín způsobí, že obočí od obličeje vyčnívá.",
    },
    {
      q: "Existuje jednoduché pravidlo pro výběr barvy obočí?",
      a: "Ano: tmavé vlasy, obočí o trochu světlejší než vlasy; světlé vlasy, obočí o trochu tmavší.",
    },
    {
      q: "Potřebuji před barvením obočí test snášenlivosti?",
      a: "Ano, před prvním barvením nebo když se změní přípravek, jak určuje výrobce barvy. Pokud testovaná oblast zčervená, svědí, otéká nebo bolí, barvení vynechejte a pokud máte obavy, promluvte si s lékařem.",
    },
  ],
  related: ["brow-lami-tint-phun", "giu-nep-brow-lamination", "di-ung-hoa-chat", "combo-4-dip"],
};

export default article;
