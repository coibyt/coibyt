import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mapping-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-je-lash-mapping",
  lesson: "mi-mapping-hieu-dung",
  category: "lash",
  title: "Co je lash mapping? Styly prodloužení řas pro každý tvar očí a zatočení J, B, C, CC, D, L",
  metaTitle: "Co je lash mapping? Styly řas podle tvaru očí a zatočení",
  metaDescription:
    "Lash mapping plánuje délku a zatočení každé zóny dřív než první řasu. Pět hlavních stylů, které sedí kulatým, svěšeným nebo převislým očím, a výběr zatočení.",
  keyword: "co je lash mapping",
  keywords: [
    "lash mapping styles",
    "styly prodloužení řas podle tvaru očí",
    "doll eye řasy",
    "fox eye řasy",
    "lash mapping pro převislá víčka",
    "zatočení řas J B C CC D L",
    "nejlepší styl řas pro svěšené oči",
  ],
  excerpt: "Mapa řas určuje délku a zatočení každé zóny linie řas. Pět hlavních stylů, který tvar očí se ke kterému obvykle hodí a jak vybrat zatočení.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-chon-do-dai-do-cong-tren-vi-mi-de-len-ban-do"),
    alt: "Stylistka řas s vlasy v drdolu sedí u okna studia, drží světle růžovou paletku s řasami a pinzetou ukazuje na jeden pásek",
  },
  takeaways: [
    "Lash mapping znamená **naplánovat délku a zatočení každé zóny** linie řas dřív, než se nalepí první řasa.",
    "Mapu určují tři věci: tvar očí, přírodní řasy a přání klientky. Tvar očí posuzujte, když klientka **sedí, má otevřené oči a dívá se přímo před sebe**.",
    "Pět hlavních stylů je natural, doll, cat eye, squirrel a fox. Odlišuje je to, kde leží **nejdelší bod**.",
    "Zatočení jde od téměř rovného (J, B) po silně zahnuté (CC, D); vybírejte podle **směru růstu přírodní řasy**, aby spodek prodloužení ležel podél ní.",
    "Spojení stylu a tvaru očí jsou běžné tendence, ne pravidla. Na každou klientku se musí člověk podívat osobně.",
  ],
  intro: [
    "Co je lash mapping? Je to nakreslení mapy linie řas: rozhodnutí, které prodloužení půjde kam, než cokoli nalepíte. Se stejnýma rukama a stejnou technikou může samotná změna délky a zatočení po zónách způsobit, že oči vypadají větší, delší nebo smutnější. Mapování je ta přemýšlivá část práce s řasami.",
    "Článek vychází z lekce VaraaAi Academy „Lash mapping: pochopte ho a vyberte styl, který oku sluší“ z kurzu Řasy. Naučíte se číst dvojici očí, rozlišit pět hlavních stylů, pochopit, proč cat eye může svěšeným očím dodat unavený výraz, a vybrat zatočení, které odpovídá tomu, jak přírodní řasy rostou.",
  ],
  sections: [
    {
      id: "co-je-lash-mapping-a-proc-sada-potrebuje-mapu",
      title: "Co je lash mapping a proč sada potřebuje mapu",
      blocks: [
        { p: "Mapování je plán, který uděláte před první řasou. Stylistka rozdělí linii řas na několik zón od vnitřního po vnější koutek a ke každé poznamená dvě věci: jak dlouhé budou řasy a jaké budou mít zatočení." },
        { p: "S mapou vyjdou obě oči stejně a výsledek je přesně to, na čem jste se s klientkou domluvili. Bez ní se pracuje od oka a velmi častým výsledkem je klientka, která se na konci posadí a jedno oko vypadá delší než druhé." },
        { p: "Tento článek je o tom, jak přemýšlet. Kreslení čar na podložku pod oko, zapisování čísel pro každou zónu a lepení kotevních řas jsou v praktickém článku [jak udělat lash mapping](lesson:mi-mapping)." },
      ],
    },
    {
      id: "prectete-oci-driv-nez-vyberete-styl-tvar-prirodni-rasy-prani",
      title: "Přečtěte oči dřív, než vyberete styl: tvar, přírodní řasy, přání klientky",
      blocks: [
        { h3: "Tvar očí" },
        {
          ul: [
            "**Mandlové:** mírně protáhlé a na obou koncích zúžené.",
            "**Kulaté:** široce otevřené, vidět je hodně duhovky.",
            "**Převislé víčko:** kožní záhyb od obočí visí přes oční víčko.",
            "**Jednoduché víčko (monolid):** hladké víčko bez záhybu.",
            "**Svěšené:** vnější koutek leží níž než vnitřní. **Vzhůru zvednuté:** vnější koutek leží výš.",
            "**Hluboko posazené:** oči sedí hluboko pod oboční kostí.",
            "**Rozestup:** blízko u sebe, nebo daleko od sebe.",
          ],
        },
        { img: { src: img("dang-mat-hanh-nhan-tron-sup-mi-mot-mi"), alt: "Mřížka čtyř detailních fotografií očí čtyř evropských žen, které se dívají přímo před sebe bez make-upu, každá má jiný tvar očí", caption: "Zleva doprava a shora dolů: mandlové, kulaté, převislé a jednoduché oči." } },
        { note: "Tvar očí posuzujte, když klientka sedí s otevřenýma očima a dívá se přímo před sebe. Když leží se zavřenýma očima, skoro všechny oči vypadají stejně.", kind: "tip", title: "Čtěte oči, než si klientka lehne" },
        { h3: "Přírodní řasy" },
        { p: "Dlouhé nebo krátké, silné nebo jemné, rostoucí dolů, rovné nebo už zahnuté, s řídkými místy nebo mezerami. Pravidlo z článku [klasické prodloužení řas](lesson:mi-classic-hieu-dung) stojí nad každou mapou: prodloužení není nikdy delší ani těžší, než přírodní řasa unese. Ať mapa vypadá jakkoli dobře, pokud ji přírodní řasy neunesou, nebude fungovat." },
        { h3: "Co si klientka přeje" },
        { p: "Přirozený, nebo výrazný vzhled, práce v kanceláři, nebo blížící se svatba. Zeptejte se také, zda nosí brýle, protože příliš dlouhé nebo příliš zahnuté řasy se budou dotýkat skel." },
      ],
    },
    {
      id: "hlavni-styly-prodlouzeni-ras-natural-doll-cat-eye-squirrel-a",
      title: "Hlavní styly prodloužení řas: natural, doll, cat eye, squirrel a fox",
      blocks: [
        { p: "Těchto pět stylů jsou obecné tendence. Salony i výrobci řas je pojmenovávají trochu jinak, ale místo, kde leží nejdelší bod, zůstává stejné." },
        {
          table: {
            head: ["Styl", "Jak je rozložena délka", "Jak oči vypadají"],
            rows: [
              ["Natural", "Sleduje přirozenou linii řas: krátké ve vnitřním koutku, směrem k vnějšímu o trochu delší, jen mírně delší než přírodní řasy", "Jako vlastní řasy klientky, jen plnější; hodí se téměř každé a je bezpečnou první sadou"],
              ["Doll (otevřené oko)", "Nejdelší uprostřed oka, přímo nad zornicí, směrem k oběma koncům kratší", "Větší, kulatější a jasnější"],
              ["Cat eye", "Krátké ve vnitřním koutku, stále delší, nejdelší ve vnějším koutku", "Protáhlé, s jemně zvednutým vnějším koutkem"],
              ["Squirrel", "Nejdelší přibližně na vnější třetině, těsně u vnějšího koutku trochu kratší", "Zvednuté, aniž by se vnější koutek stahoval dolů"],
              ["Fox eye", "Vnitřní část a střed poměrně krátké a přirozené; delší jen úplně vnější část, obvykle víc zahnutá, míří vzhůru ke špičce obočí", "Zvednutý vnější koutek, štíhlé a ostré oko"],
            ],
          },
        },
        { img: { src: img("kieu-noi-mi-tu-nhien"), alt: "Blond klientka se dívá přímo před sebe v sadě řas ve stylu natural, prodloužení jsou jen o málo delší než její vlastní řasy a směrem k vnějším koutkům jemně delší", caption: "Styl natural: sleduje vlastní linii řas klientky." } },
        { img: { src: img("kieu-noi-mi-bup-be-dai-nhat-o-giua-mat"), alt: "Blond klientka se dívá přímo před sebe v řasách ve stylu doll, nejdelší prodloužení jsou uprostřed každého oka, takže oči vypadají kulaté a široce otevřené", caption: "Styl doll: nejdelší bod je uprostřed oka, nad zornicí." } },
        { img: { src: img("kieu-noi-mi-mat-meo-dai-nhat-o-duoi-mat"), alt: "Blond klientka se dívá přímo před sebe v řasách cat eye, krátkých ve vnitřních koutcích a nejdelších ve vnějších, což oči prodlužuje", caption: "Cat eye: nejdelší bod je ve vnějším koutku." } },
        { img: { src: img("kieu-noi-mi-mat-cao-nang-duoi-mat"), alt: "Blond klientka se dívá přímo před sebe v řasách fox eye, vnější řasy jsou delší a směřují vzhůru ke špičce obočí", caption: "Fox eye: dlouhá je jen nejvnější část a míří vzhůru." } },
      ],
    },
    {
      id: "ktery-styl-ras-se-obvykle-hodi-ke-kteremu-tvaru-oci",
      title: "Který styl řas se obvykle hodí ke kterému tvaru očí",
      blocks: [
        { p: "Tabulka uvádí to, co se obvykle vidí. Je to výchozí bod pro konzultaci a nikdy nenahrazuje pohled na skutečné oči před vámi." },
        {
          table: {
            head: ["Tvar očí", "Obvykle se hodí", "Na co si dát pozor"],
            rows: [
              ["Mandlové, malé oči", "Doll", "Natural je stále bezpečná volba pro první sadu"],
              ["Kulaté", "Cat eye, protože oko prodlužuje", "Doll může už tak kulaté oko udělat příliš kulaté"],
              ["Blízko u sebe", "Cat eye, protože oči táhne směrem ven", "Nejdelší bod leží ve vnějším koutku"],
              ["Daleko od sebe", "Důraz na vnitřní koutek a střed", "Neprodlužujte vnější koutek"],
              ["Svěšené", "Doll, nebo nejdelší bod posunutý ke středu a víc zatočení na vnější části", "Nedávat nejdelší řasy do vnějšího koutku"],
              ["Převislé víčko, monolid", "Víc zatočení, aby řasy stoupaly nad kožní záhyb a byly vidět", "Kožní záhyb snadno řasy schová"],
              ["Hluboko posazené", "Střední délka a zatočení", "Příliš dlouhé nebo zahnuté řasy se při otevření očí mohou dotýkat horního víčka nebo obočí"],
            ],
          },
        },
        { h3: "Svěšené oči a cat eye: situace, která se často vyskytuje" },
        { p: "Klientka se svěšenýma očima uvidí na internetu fotografii cat eye a chce přesně to. Když to uděláte, nejdelší a nejtěžší řasy se soustředí ve vnějším koutku a táhnou ho ještě níž. Oči vypadají unaveněji a smutněji. U svěšených očí posuňte nejdelší bod blíž ke středu a na vnější části použijte víc zatočení, aby se oko zvedlo." },
        { img: { src: img("loi-kieu-mat-meo-tren-mat-cup"), alt: "Detailní záběr ženy se svěšenýma očima s velmi dlouhými hustými prodlouženími ve vnějších koutcích, která za koutek visí a dělají oči těžké", caption: "Příklad chyby ve stylingu: dlouhé těžké řasy soustředěné ve vnějším koutku táhnou svěšené oči ještě níž." } },
        { img: { src: img("mat-sup-mi-voi-soi-mi-noi-cong-nhieu"), alt: "Detailní záběr ženy s převislými víčky, která se dívá přímo před sebe, její prodloužení se zahýbají nad kožní záhyb přes víčko, takže zůstávají dobře vidět", caption: "Převislá víčka: silnější zatočení nechá řasy vynikat nad kožním záhybem." } },
      ],
    },
    {
      id: "zatoceni-prodlouzeni-ras-j-b-c-cc-d-l-a-smer-rustu-prirodni",
      title: "Zatočení prodloužení řas J, B, C, CC, D, L a směr růstu přírodní řasy",
      blocks: [
        { p: "Prodloužení se označují písmeny a myšlenka je jednoduchá: jdou od téměř rovných po silně zahnutá." },
        {
          table: {
            head: ["Zatočení", "Tvar", "Efekt"],
            rows: [
              ["J, B", "Téměř rovné", "Přirozený vzhled"],
              ["C", "Víc zahnuté než J a B", "Nejběžnější zatočení"],
              ["CC, D", "Víc zahnuté než C", "Výraznější řasy, víc otevřené oči"],
              ["L", "Rovný spodek, který se pak ohýbá nahoru", "Někteří stylisté ho volí pro přírodní řasy, které míří dolů, aby spodek přiléhal k řase"],
            ],
          },
        },
        { img: { src: img("cac-do-cong-mi-noi-tu-gan-thang-den-cong-nhieu"), alt: "Šest černých prodloužení stejné délky seřazených v šesti řadách a viděných z boku, zatočení na špičce roste od horní řady k dolní", caption: "Zatočení roste shora dolů; spodní řasa má rovný spodek, než se ohne nahoru jako L." } },
        { p: "Kromě těchto šesti existuje několik dalších typů. Každá značka zahýbá trochu jinak, takže stejné písmeno od dvou značek nemusí vypadat úplně stejně." },
        { h3: "Proč o zatočení rozhoduje přírodní řasa" },
        { p: "Spodek prodloužení musí ležet rovně podél přírodní řasy. Pokud přírodní řasa roste rovně nebo dolů a nalepíte příliš zahnuté prodloužení, dotkne se jen malý bod: špatně drží, brzy vypadne a vypadá ohnutě. U řas rostoucích dolů někteří stylisté volí typ s rovným spodkem, například L, aby spodek přiléhal k řase a pak se zahnul nahoru. Opačně to také dopadne špatně: na řase, která už je zahnutá, bude příliš rovné prodloužení trčet." },
      ],
    },
    {
      id: "vyrovnani-obou-oci-a-uprimna-konzultace",
      title: "Vyrovnání obou očí a upřímná konzultace",
      blocks: [
        { p: "Dvě oči jsou málokdy stejné. Přírodní řasy na jedné straně mohou být delší nebo řidší než na druhé. Proto se mapa neopisuje přesně z jednoho oka na druhé: cílem je vyrovnaně vypadající výsledek, což někdy znamená trochu upravit délky na jedné straně." },
        { p: "Než začnete, ukažte klientce ukázkové fotografie a buďte upřímní, který styl těmto očím sedí a kolik její přírodní řasy unesou. Nekopírujte jen obrázek, který si přinese. Řekněte jí, zda jí sluší a proč. Začněte teprve ve chvíli, kdy se obě shodnete." },
        { note: "Zapište styl a délku i zatočení každé zóny do interních poznámek v [profilu klientky](lesson:khach-hang) ve VaraaAi. Při dalším [doplnění](lesson:mi-dam-thao-hieu-dung) může kterákoli stylistka v salonu zopakovat stejnou mapu a [termín doplnění](lesson:lich-hen) můžete objednat, ještě než klientka odejde.", kind: "tip", title: "Uchovejte mapu" },
        { note: "Styly a doporučení podle tvaru očí jsou obecné odborné tendence, ne pevná pravidla; názvy a zatočení se mezi značkami trochu liší. Vždy vybírejte podle očí každé klientky a síly jejích přírodních řas a řiďte se pokyny výrobců řas a lepidla. Pravidla pro kosmetické služby a produkty se v jednotlivých zemích liší. Tento článek je školicí pomůcka, ne povolení.", kind: "info", title: "Poznámka" },
      ],
    },
  ],
  faq: [
    {
      q: "Co je lash mapping?",
      a: "Lash mapping je plán vytvořený před sadou řas: linie řas se rozdělí na několik zón od vnitřního po vnější koutek a každá zóna dostane délku a zatočení. S mapou se obě oči shodují a výsledek je to, na čem jste se s klientkou domluvili.",
    },
    {
      q: "Jaký styl řas je nejlepší pro svěšené oči?",
      a: "U svěšených očí je obvykle nejlepší nedávat nejdelší řasy do vnějšího koutku, protože tam dlouhé těžké řasy oko táhnou ještě níž. Zvednout oko pomůže styl doll, nebo nejdelší bod posunutý ke středu a víc zatočení na vnější části. Je to běžná tendence a stylistka se stejně musí podívat na skutečné oči.",
    },
    {
      q: "Hodí se kulatým očím spíš cat eye, nebo doll?",
      a: "Kulatým očím obvykle sluší cat eye, protože je prodlužuje. Doll dává nejdelší řasy doprostřed oka, takže na už tak kulatých očích je může udělat příliš kulaté.",
    },
    {
      q: "Jaké zatočení je nejlepší pro převislá víčka nebo monolid?",
      a: "U převislých víček a monolidu kožní záhyb snadno řasy schová, takže obvykle potřebují víc zatočení, aby stoupaly nad záhyb a byly vidět. Přesné zatočení ale stále závisí na směru, kterým přírodní řasy rostou, protože spodek prodloužení musí ležet podél přírodní řasy.",
    },
    {
      q: "Jaký je rozdíl mezi zatočením J, B, C, CC, D a L?",
      a: "Písmena jdou od téměř rovných po silně zahnutá: J a B jsou téměř rovné pro přirozený vzhled, C je nejběžnější zatočení a CC a D jsou víc zahnuté a oči vypadají otevřeněji. L má rovný spodek a potom se ohýbá nahoru. Značky řasy zahýbají trochu jinak, takže stejné písmeno nemusí vypadat úplně stejně.",
    },
    {
      q: "Můžu mít dlouhé zahnuté prodloužení řas, když nosím brýle?",
      a: "Příliš dlouhé nebo příliš zahnuté řasy se budou dotýkat skel. Řekněte to své stylistce řas při konzultaci, aby délku a zatočení vybrala podle vašich brýlí.",
    },
  ],
  related: ["mi-mapping", "mi-classic-hieu-dung", "mi-hybrid-hieu-dung", "mi-mega-wispy-hieu-dung"],
};

export default article;
