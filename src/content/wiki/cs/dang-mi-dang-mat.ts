import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-mi-dang-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "prodlouzeni-ras-podle-tvaru-oci",
  lesson: "dang-mi-dang-mat",
  category: "tips",
  title: "Prodloužení řas podle tvaru očí: Doll Eye, Squirrel, Cat Eye nebo Wispy",
  metaTitle: "Prodloužení řas podle tvaru očí: od Doll Eye po Wispy",
  metaDescription:
    "Prodloužení řas podle tvaru očí: Doll Eye pro zvednuté oči, Squirrel pro svěšené, Cat Eye pro blízko posazené, Wispy pro daleko posazené. Poznejte svůj tvar.",
  keyword: "prodloužení řas podle tvaru očí",
  keywords: ["prodloužení řas pro svěšené oči", "prodloužení řas pro oči se zvednutými koutky", "doll eye řasy", "squirrel řasy", "cat eye řasy", "wispy řasy"],
  excerpt: "Zvednuté, svěšené, blízko nebo daleko od sebe posazené oči: každý tvar očí sluší jiný styl řas. Naučte se svůj tvar poznat a pochopit, proč který styl funguje.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bon-dang-mat-xech-cup-gan-xa"),
    alt: "Čtyři Evropanky hledící přímo před sebe na světle šedofialovém pozadí: zvednuté oči, svěšené oči, blízko posazené oči a daleko posazené oči, každá s jiným stylem prodloužených řas",
  },
  takeaways: [
    "**Oči se zvednutými vnějšími koutky** sluší **Doll Eye**: nejdelší řasy jsou uprostřed, oči působí kulatěji a otevřeněji a vnější koutek jemněji.",
    "**Svěšené oči** sluší **Squirrel**: nejdelší bod je asi ve dvou třetinách směrem ven, zvedá vnější koutek a netáhne ho dolů.",
    "**Blízko posazené oči** sluší **Cat Eye**: řasy jsou směrem k vnějšímu koutku delší, takže oči působí od sebe víc vzdálené.",
    "**Daleko posazené oči** sluší **Wispy** s důrazem uprostřed a u vnitřního koutku, takže oči působí blíž k sobě.",
    "O vzhledu očí rozhoduje, kde je nejdelší řasa; řasová stylistka si před volbou stylu stejně prohlédne vaše přírodní řasy.",
  ],
  intro: [
    "Prodloužení řas podle tvaru očí je hlavně otázka, kam se umístí nejdelší řasy. Při stejné hustotě a stejném zakřivení vzniknou tři dost odlišné pohledy podle toho, jestli je nejdelší bod uprostřed, ve dvou třetinách směrem ven, nebo ve vnějším koutku. Zvednuté, svěšené, blízko posazené i daleko posazené oči mají každé svůj styl, který je vyvažuje.",
    "Tento článek vychází z lekce „Jaký styl řas se hodí k tvaru očí: Doll Eye, Squirrel, Cat Eye, Wispy“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Na konci poznáte svůj tvar očí a pochopíte, proč vám stylistka navrhuje jeden styl místo jiného.",
  ],
  sections: [
    {
      id: "jak-poznat-svuj-tvar-oci",
      title: "Jak poznat svůj tvar očí",
      blocks: [
        { p: "Lekce rozlišuje dva páry tvarů očí. První pár se týká úhlu vnějšího koutku, druhý vzdálenosti mezi očima. Můžete patřit do obou, například mít oči zvednuté a zároveň daleko od sebe." },
        {
          ul: [
            "**Oči se zvednutými koutky:** vnější koutek je výš než vnitřní, což dává lehce kočičí vzhled.",
            "**Svěšené oči:** vnější koutek je níž než vnitřní, což dává jemný, někdy trochu ospalý vzhled.",
            "**Blízko posazené oči:** mezera mezi očima je užší než šířka jednoho oka.",
            "**Daleko posazené oči:** mezera mezi očima je širší než šířka jednoho oka.",
          ],
        },
        { p: "Pokud jsou vnitřní a vnější koutky zhruba ve stejné výšce a mezera mezi očima odpovídá šířce jednoho oka, jsou vaše oči dobře vyvážené a sluší vám řada stylů. Pak rozhoduje spíš chuť: přirozený, nebo výrazný vzhled." },
      ],
    },
    {
      id: "mapa-ras-nejdelsi-bod-meni-vsechno",
      title: "Mapa řas: nejdelší bod mění všechno",
      blocks: [
        { p: "Řasová stylistka rozdělí linii řas na zóny od vnitřního po vnější koutek a pro každou zónu zvolí délku. Tomuto plánu se říká lash mapping. Oko se upíná tam, kde jsou nejdelší řasy: nejdelší uprostřed a oko vypadá kulatě, nejdelší na konci a vypadá protáhle." },
        {
          table: {
            head: ["Styl", "Příklad délek od vnitřního po vnější koutek (mm)", "Nejdelší bod"],
            rows: [
              ["Doll Eye", "8 · 9 · 11 · 12 · 11 · 9 · 8", "Uprostřed, přímo nad duhovkou"],
              ["Squirrel", "7 · 8 · 9 · 10 · 12 · 11 · 9", "Zhruba ve dvou třetinách směrem ven"],
              ["Cat Eye", "7 · 8 · 9 · 10 · 11 · 12 · 13", "Vnější koutek"],
              ["Wispy", "9 · 12 · 10 · 12 · 9 · 10 · 8", "Delší špičky ve vnitřní polovině a uprostřed"],
            ],
          },
        },
        { note: "Tato čísla jsou ilustrativní mapy z videa. Skutečné délky na vašich očích závisí na tom, jak jsou vaše přírodní řasy dlouhé a silné, takže stylistka může zvolit kratší. Technickou stránku popisuje lekce [co je lash mapping](lesson:mi-mapping-hieu-dung).", kind: "info", title: "Pouze příklady" },
      ],
    },
    {
      id: "ctyri-tvary-oci-ctyri-styly-ras",
      title: "Čtyři tvary očí, čtyři styly řas",
      blocks: [
        { h3: "Oči se zvednutými koutky: Doll Eye" },
        { p: "Doll Eye dává nejdelší řasy doprostřed a směrem k oběma koutkům je zkracuje. U očí se zvednutými koutky to přitahuje pozornost ke středu, takže oči působí kulatěji a otevřeněji. Vnější koutek je už zvednutý a další délku nepotřebuje, vzhled je tak měkčí a jemnější." },
        { img: { src: img("mat-xech-noi-mi-doll-eye"), alt: "Detail šedomodrých očí s mírně zvednutými vnějšími koutky a prodlouženými řasami Doll Eye, které jsou uprostřed nejdelší a u obou koutků kratší", caption: "Doll Eye: nejdelší uprostřed pro kulatější, otevřenější oči." } },
        { h3: "Svěšené oči: Squirrel" },
        { p: "Squirrel umístí nejdelší bod zhruba ve dvou třetinách od vnitřního koutku a těsně na konci řasy mírně zkrátí. Delší řasy zvedají vnější část oka. Protože je úplný konec kratší, nic koutek netíží, takže se svěšené oči zvednou a netáhnou se ještě níž." },
        { img: { src: img("mat-cup-noi-mi-squirrel"), alt: "Detail hnědých očí s mírně svěšenými vnějšími koutky a prodlouženými řasami Squirrel, které jsou nejdelší směrem k vnější části a na samém konci kratší", caption: "Squirrel: zvedá vnější část a netíží koutek." } },
        { note: "Svěšeným očím obvykle Cat Eye nesluší. Nejdelší, nejtěžší řasy ve vnějším koutku ho mohou stáhnout ještě níž a oči pak vypadají unaveně.", kind: "warn" },
        { h3: "Blízko posazené oči: Cat Eye" },
        { p: "Cat Eye začíná krátce u vnitřního koutku a řasy postupně přibývají na délce, nejdelší jsou ve vnějším koutku. Důraz se přesune ke stranám obličeje, takže oči působí dál od sebe a vyváženěji. Krátký vnitřní koutek navíc opticky otevírá prostor mezi očima." },
        { img: { src: img("mat-gan-nhau-noi-mi-cat-eye"), alt: "Detail šedozelených očí posazených blízko sebe s prodlouženými řasami Cat Eye, které jsou u vnitřních koutků krátké a u vnějších nejdelší", caption: "Cat Eye: delší směrem k vnějšímu koutku, oči působí širší." } },
        { h3: "Daleko posazené oči: Wispy s důrazem uvnitř" },
        { p: "Wispy míchá delší, špičaté řasy mezi kratší a vytváří texturovanou, lehce pírkovitou linii. U daleko posazených očí jsou delší špičky uprostřed a směrem k vnitřnímu koutku, zatímco vnější konec zůstává krátký. Důraz se přesune dovnitř, takže oči působí blíž k sobě a obličej vyváženěji." },
        { img: { src: img("mat-xa-nhau-noi-mi-wispy"), alt: "Detail zelených očí pihaté ženy s daleko posazenýma očima a prodlouženými řasami Wispy s delšími špičkami uprostřed a směrem k vnitřním koutkům", caption: "Wispy: delší špičky uprostřed a u vnitřního koutku, na konci krátké." } },
      ],
    },
    {
      id: "kdyz-stylistka-zvoli-jinak",
      title: "Když stylistka zvolí jinak",
      blocks: [
        { p: "Uvedené dvojice jsou obecný trend z praxe. Stylistka může styl upravit nebo smíchat dva styly, když:" },
        {
          ul: [
            "Máte krátké nebo jemné přírodní řasy. Prodloužená řasa nemůže být o moc delší než ta, na které sedí, takže vaše mapa bude kratší než příklady. Proč tomu tak je, vysvětluje [škodí prodloužení řas přírodním řasám](lesson:noi-mi-co-hai-mi-that).",
            "Máte hluboko posazená víčka nebo víčka bez rýhy. Zakřivení je stejně důležité jako délka; viz [zakřivení prodloužených řas podle tvaru očí](lesson:do-cong-theo-mat).",
            "Nosíte brýle. Nejdelší řasy musí zůstat tak krátké, aby se nedotýkaly skel, jako v lekci [prodloužení řas při nošení brýlí](lesson:mi-cho-nguoi-deo-kinh).",
            "Máte dva rysy najednou, například svěšené a zároveň blízko posazené oči. Stylistka pak rozhodne, zda je důležitější zvednout koutek, nebo oči opticky rozšířit.",
          ],
        },
        { p: "Obě oči také málokdy bývají stejné, takže se mapa pro levé a pravé oko občas mírně liší, aby výsledek působil souměrně." },
      ],
    },
    {
      id: "nevite-si-rady-s-tvarem-oci",
      title: "Nevíte si rady s tvarem očí?",
      blocks: [
        { p: "Nemusíte se rozhodovat předem. V Moja Beauty se stylistka podívá na vaše oči, když sedíte zpříma a díváte se přímo před sebe, zeptá se, jestli chcete přirozený, nebo výrazný vzhled, a pak navrhne styl. Pokud ještě váháte mezi klasickými, hybridními a objemovými řasami, přečtěte si nejdřív [druhy prodloužení řas](lesson:4-kieu-noi-mi)." },
        { p: "Až se rozhodnete, [objednejte se v Moja Beauty](/b/moja-beauty) na VaraaAi: vyberte službu, vyberte čas a hotovo." },
      ],
    },
  ],
  howTo: {
    title: "Zkontrolujte si tvar očí v zrcadle",
    id: "zkontrolujte-si-tvar-oci-v-zrcadle",
    after: "jak-poznat-svuj-tvar-oci",
    lead: "Čtyři rychlé kroky, stačí zrcadlo a tužka.",
    supplies: ["Zrcadlo ve výšce očí", "Denní světlo", "Tužka nebo rovné pravítko"],
    steps: [
      { name: "Podívejte se přímo do zrcadla", text: "Postavte se nebo se posaďte zpříma, s uvolněnýma, otevřenýma očima a bez výrazného líčení očí, aby byl vidět obrys očí." },
      { name: "Porovnejte vnitřní a vnější koutky", text: "Držte tužku vodorovně tak, aby se dotýkala obou vnitřních koutků. Pokud jsou vnější koutky nad tužkou, máte oči zvednuté; pod ní svěšené." },
      { name: "Porovnejte mezeru mezi očima", text: "Odhadněte vzdálenost mezi vnitřními koutky. Užší než jedno oko znamená blízko posazené oči, širší daleko posazené." },
      { name: "Pořiďte fotku", text: "Vyfoťte se zpříma s pohledem do objektivu a přineste fotku na konzultaci. Stylistka vám tvar potvrdí osobně." },
    ],
  },
  faq: [
    {
      q: "Jaké prodloužení řas se hodí na svěšené oči?",
      a: "Svěšeným očím obvykle sluší styl Squirrel: nejdelší řasy jsou zhruba ve dvou třetinách směrem ven a na samém konci jsou o něco kratší. Vnější část oka se zvedne a koutek se netáhne dolů.",
    },
    {
      q: "Jaký styl řas se hodí na oči se zvednutými koutky?",
      a: "Očím se zvednutými koutky sluší Doll Eye s nejdelšími řasami uprostřed. Oči pak působí kulatěji a otevřeněji a vnější koutek jemněji.",
    },
    {
      q: "Jaký je rozdíl mezi řasami Doll Eye a Cat Eye?",
      a: "Doll Eye je nejdelší uprostřed, takže oči působí kulaté a velké. Cat Eye je krátký u vnitřního koutku a nejdelší ve vnějším koutku, takže oči působí delší a dál od sebe.",
    },
    {
      q: "Co jsou wispy řasy?",
      a: "Wispy řasy míchají delší špičky mezi kratší řasy pro texturovaný vzhled. U daleko posazených očí jsou špičky uprostřed a směrem k vnitřnímu koutku, takže oči působí blíž k sobě.",
    },
    {
      q: "Jaký styl řas je nejlepší pro blízko posazené oči?",
      a: "Obvykle nejlépe funguje Cat Eye: krátký u vnitřního koutku a postupně delší k vnějšímu, což přesouvá důraz ven, takže oči působí dál od sebe.",
    },
    {
      q: "Co když svůj tvar očí neznám?",
      a: "Zkontrolujte si ho zrcadlem a tužkou, nebo nechte stylistku, aby se podívala při příchodu. V Moja Beauty stylistka před začátkem projde tvar vašich očí i styl řas.",
    },
  ],
  related: ["do-cong-theo-mat", "4-kieu-noi-mi", "mi-mapping-hieu-dung", "mi-cho-nguoi-deo-kinh"],
};

export default article;
