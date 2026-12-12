import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mega-wispy-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "mega-volume-rasy-wispy-a-wet-look",
  lesson: "mi-mega-wispy-hieu-dung",
  category: "lash",
  title: "Mega volume řasy, wispy a wet look: jak se liší a kdy poškozují přírodní řasy",
  metaTitle: "Mega volume řasy, wispy a wet look: co to je a jak se liší",
  metaDescription:
    "Mega volume, wispy a wet look řasy se liší vějířky, spiky a hustotou. Proč všechny tři snadno přetíží přírodní řasy, jak vypadá lehčí verze a kdy přestat.",
  keyword: "mega volume řasy",
  keywords: [
    "co jsou wispy řasy",
    "wet look prodloužení řas",
    "co jsou spiky u řas",
    "škodí mega volume řasy přírodním řasám",
    "jak dlouho vydrží wispy řasy",
    "mega volume na řídké řasy",
    "wispy nebo objemové řasy",
  ],
  excerpt: "Tři vzhledy řas, které jsou na fotografiích nádherné a nejsnáze přetíží přírodní řasy. Co který je, kolik vějířky a spiky skutečně váží a kdy přestat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-voi-bo-mi-noi-dam-hai-mat-mo"),
    alt: "Detailní portrét blond klientky, která se dívá přímo před sebe s otevřenýma očima, prodloužené řasy jsou husté a tmavé a směrem k vnějším koutkům delší",
  },
  takeaways: [
    "**Mega volume** je objem v nejhustší podobě: každý vějířek má víc řas než vějířek 6D, všechny ultra jemné, a vějířek stále patří na právě jednu přírodní řasu.",
    "**Wispy** je základ z krátkých měkkých vějířků s delšími spiky rovnoměrně rozmístěnými skrz něj. **Wet look** používá vějířky uzavřené do zřetelně oddělených špiček.",
    "To, co přírodní řasa unese, se nemění, takže plný vzhled je jen pro silné, dlouhé a tlusté řasy. Jemné, krátké nebo řídké řasy dostanou **lehčí verzi**.",
    "Mega potřebuje nejjemnější řasy, jaké výrobce nabízí, a velmi málo lepidla. Spiky patří na nejsilnější přírodní řasy a drží se blízko délky základu.",
    "Přírodní řasy, které se ohýbají dolů, kroutí nebo rostou špatným směrem, a mezery jsou **známky přetížení**: méně řas, kratší délky, méně spiků a o plnějším vzhledu uvažovat až později.",
  ],
  intro: [
    "Mega volume řasy, wispy a wet look jsou tři styly, ke kterým klientky nejčastěji přinášejí fotografie, protože na obrázcích vypadají úchvatně. Jsou to také tři styly, které nejpravděpodobněji poškodí přírodní řasy, když stylistka jen honí fotografii: vějířky s víc řasami, delší špičky, zatímco přírodní řasa pod nimi unese jen to, co vždycky unesla.",
    "Článek vychází z lekce VaraaAi Academy „Mega volume, wispy a wet look: pochopte je pro krásné řasy bez poškození“ z kurzu Řasy. Naučíte se tyto tři styly rozlišit, poznat, které přírodní řasy unesou plný vzhled a které potřebují lehčí verzi, mluvit s klientkou o doplnění a poznat, kdy je sada pro řasy, které ji nesou, příliš těžká.",
  ],
  sections: [
    {
      id: "co-jsou-mega-volume-wispy-a-wet-look-rasy",
      title: "Co jsou mega volume, wispy a wet look řasy",
      blocks: [
        { p: "Všechny tři vycházejí z techniky objemu, kdy stylistka lepí na jednu přírodní řasu vějířek z několika velmi jemných řas. Liší se tím, kolik řas vějířek obsahuje, zda je otevřený, nebo uzavřený, a jak vypadá okraj linie řas." },
        {
          table: {
            head: ["Styl", "Jak je postaven", "Jak vypadá"],
            rows: [
              ["Mega volume", "Vějířky s víc řasami než 6D, všechny ultra jemné", "Velmi plná, velmi tmavá linie řas jako měkká oční linka"],
              ["Wispy", "Základ z krátkých měkkých vějířků s rovnoměrně rozmístěnými delšími spiky", "Plastický a vzdušný, s nerovnoměrným okrajem, který má rytmus"],
              ["Wet look", "Vějířky uzavřené do špiček, umístěné těsně vedle sebe podél linie řas", "Lesklé řasy ve zřetelných, oddělených špičkách, jako by právě vyšly z vody"],
            ],
          },
        },
        { h3: "Mega volume: objem v nejplnější podobě" },
        { p: "U [objemových řas](lesson:mi-volume-hieu-dung) má vějířek dvě až šest řas. Mega volume jde dál: každý vějířek jich má ještě víc a každá je jemná jako hedvábí. Protože jsou řasy tak jemné, linie vypadá plná, ale konečky zůstávají měkké, ne tuhé jako pásek umělých řas." },
        { img: { src: img("bo-mi-mega-volume-day-va-den"), alt: "Detailní záběr zavřeného oka s hotovou sadou mega volume, linie řas je velmi hustá a tmavá s měkkými konečky, oko spočívá na bílé podložce pod okem", caption: "Mega volume: linie řas hustá a tmavá jako samet, s měkkými konečky." } },
        { h3: "Wispy: měkký základ a dlouhé špičky s rytmem" },
        { p: "Wispy má dvě vrstvy. Základ tvoří krátké měkké vějířky. Rovnoměrně skrz něj jsou rozmístěné spiky: řasy uzavřené do jedné špičky, nebo jedna řasa, delší než základ. Dlouhé špičky vystupují ze základu a vytvářejí měkký, nerovnoměrný okraj." },
        { img: { src: img("bo-mi-wispy-co-mui-dai-nhu-long-vu"), alt: "Detailní záběr horní poloviny obličeje klientky z profilu s otevřenýma očima a wispy sadou, z měkkého základu vystupují delší špičky v rovnoměrných rozestupech", caption: "Wispy: dlouhé špičky vystupují ze základu v rovnoměrném rytmu." } },
        { h3: "Wet look: vějířky uzavřené do špiček" },
        { p: "Wet look nepoužívá otevřené vějířky. Řasy v každém vějířku se stlačí do špičky a špičky se umístí těsně vedle sebe podél linie řas. Hodí se klientkám, které mají raději ostrý, zřetelný vzhled než načechraný. Každá špička stále sedí na jedné přírodní řase a špičky musí zůstat zřetelně oddělené." },
        { img: { src: img("bo-mi-wet-look-tung-mui-nhon-tach-ro"), alt: "Detailní záběr zavřeného oka se sadou wet look, řasy uzavřené do lesklých černých špiček, které stojí odděleně od sebe na bílé podložce", caption: "Wet look: každá špička stojí sama, žádná není slepená s další." } },
      ],
    },
    {
      id: "proc-tyto-tri-styly-snadno-pretizi-prirodni-rasy",
      title: "Proč tyto tři styly snadno přetíží přírodní řasy",
      blocks: [
        { p: "Když klientka chce drama, svádí to přidat víc řas a větší tloušťku. Když chce wispy sadu, která opravdu vyniká, svádí to udělat spiky opravdu dlouhé. Pravidlo o váze z klasiky a objemu platí dál: to, co přírodní řasa unese, se nemění. Tady je to ještě důležitější, protože každý vějířek obsahuje víc řas a každý spike je delší než základ." },
        { p: "Jedna věc se nemění, ať je styl jakkoli hustý: **jeden vějířek patří na právě jednu přírodní řasu**. Spodek vějířku, který obepíná dvě nebo tři řasy, je slepená řasa. Řasy rostou a vypadávají každá podle svého rozvrhu, takže se navzájem tahají, klientka to cítí a řasy předčasně vypadnou." },
        { img: { src: img("fan-xoe-fan-khep-va-spike-tren-vi-mi"), alt: "Tři vzorky řas vedle sebe na světle růžové paletce: široce otevřený vějířek, úzký uzavřený vějířek a špičatý spike", caption: "Zleva: otevřený vějířek, uzavřený vějířek a spike. Čím jsou úhlednější, tím snáz se zapomene, kolik řas je uvnitř." } },
        { h3: "Spike váží víc, než vypadá" },
        { p: "Spike je uzavřený vějířek: řasy leží těsně u sebe, takže vypadá štíhle. Jeho váha je ale součtem všech řas v něm. A protože je delší než základ, tlačí na kořínek jako dlouhá páka: čím je delší, tím víc kořínek pracuje. Proto spiky patří na nejsilnější přírodní řasy a nedělají se mnohem delší než základ." },
      ],
    },
    {
      id: "daji-se-mega-volume-nebo-wispy-udelat-na-ridkych-prirodnich",
      title: "Dají se mega volume nebo wispy udělat na řídkých přírodních řasách?",
      blocks: [
        { p: "Plný vzhled přesně jako na fotografii je jen pro silné, dlouhé a tlusté přírodní řasy. Jemné, krátké nebo řídké řasy ho mohou mít také, v lehčí verzi. Sada se pořád čte jako ten styl a přírodní řasy nenesou víc, než unesou. Při pozorném pohledu rozdíl většina klientek nepozná. Přírodní řasy ano." },
        {
          table: {
            head: ["Přírodní řasy klientky", "Co dělat"],
            rows: [
              ["Silné, dlouhé a tlusté", "Plný vzhled, stále podle tabulky výrobce řas"],
              ["Jemné, krátké nebo řídké", "Lehčí verze: méně řas ve vějířku, kratší spiky a méně jich"],
            ],
          },
        },
        { img: { src: img("mi-that-truoc-khi-noi-kieu-dam"), alt: "Detailní záběr zavřeného oka před jakýmkoli prodloužením, přírodní řasy jsou jemné a řídké nad bílou podložkou pod okem", caption: "Než se domluvíte na dramatickém stylu, pozorně si prohlédněte přírodní řasy." } },
        { note: "Klientka přinese velmi dramatickou mega fotografii, ale má jemné přírodní řasy: tentokrát udělejte lehčí verzi, vyfotografujte přírodní řasy před zákrokem a po něm a doplnění objednejte včas. Plnější vzhled teprve později, až budou přírodní řasy zdravé.", kind: "tip", title: "Když fotografie žádá víc, než řasy zvládnou" },
      ],
    },
    {
      id: "mega-volume-nejjemnejsi-rasy-a-velmi-malo-lepidla",
      title: "Mega volume: nejjemnější řasy a velmi málo lepidla",
      blocks: [
        { p: "Pro mega volume jsou nezbytné dvě věci." },
        {
          ul: [
            "**Nejjemnější řasy, které váš výrobce nabízí**, vybrané podle tabulky výrobce. Vějířek s mnoha řasami, které jsou navíc tlusté, je několikanásobně těžší.",
            "**Velmi málo lepidla.** Čím víc řas ve vějířku, tím menší a úhlednější musí být jeho spodek a dotýká se jen nepatrného množství lepidla.",
          ],
        },
        { p: "Široký spodek s hodně lepidla způsobí tři problémy najednou: těžší sadu, tuhý spodek a přebytečné lepidlo, které snadno přilepí vějířek k sousední řase." },
        { img: { src: img("fan-mega-volume-chan-nho-tren-nhip"), alt: "Ruka v černé rukavici drží zahnutou objemovou pinzetou mega vějířek z mnoha velmi jemných řas, které se rozbíhají z malého spodku", caption: "Mega vějířek: mnoho velmi jemných řas se rozbíhá z jednoho malého, úhledného spodku." } },
        { note: "Počty řas, tloušťky a délky zmíněné zde jsou obecné odborné rady, ne přesné údaje. Vždy zkontrolujte tabulku výrobce řas a pokyny výrobce lepidla a pracujte v mezích toho, co přírodní řasy unesou. Lepidlo se nikdy nesmí dotknout kůže.", kind: "warn", title: "Čísla jsou orientační" },
      ],
    },
    {
      id: "wispy-rasy-vypadaji-dobre-diky-rovnomernemu-rytmu",
      title: "Wispy řasy vypadají dobře díky rovnoměrnému rytmu",
      blocks: [
        { p: "Krásná wispy sada je celá o rytmu. Spiky jsou rovnoměrně rozmístěné, jejich délky odpovídají mapě řas a směrem k vnějšímu koutku obvykle rostou." },
        {
          table: {
            head: ["Jak jsou spiky rozmístěné", "Výsledek"],
            rows: [
              ["Příliš husté", "Textura se ztratí a vypadá to neučesaně"],
              ["Příliš řídké", "Vypadá to nedodělaně"],
              ["Rovnoměrně rozmístěné, délky podle mapy", "Vzdušný vzhled, který jste chtěli"],
            ],
          },
        },
        { p: "Wispy proto vždy potřebuje mapu s označenými místy pro spiky ještě před první řasou. Rozdělení zón a zapsání délek vysvětluje článek [Co je lash mapping](lesson:mi-mapping-hieu-dung). Praktická část, od základní vrstvy po lepení každého spiku, je v článku [jak udělat wispy řasy](lesson:mi-mega-wispy)." },
      ],
    },
    {
      id: "konzultace-a-doplneni-u-dramatickych-sad",
      title: "Konzultace a doplnění u dramatických sad",
      blocks: [
        { p: "Ukažte klientce ukázkové fotografie a zeptejte se, jak dramatický vzhled chce: střední, nebo opravdu výrazný. Až se domluvíte, vysvětlete jasně dvě věci." },
        {
          ul: [
            "Čím dramatičtější styl, tím snáz je vidět mezery, jak přírodní řasy přirozeně vypadávají. Potřebuje pravidelná doplnění, obvykle po **2–3 týdnech**.",
            "Jak dlouho řasy vydrží, závisí na zdravých přírodních řasách a na tom, jak se o ně doma stará, ne na počtu řas.",
          ],
        },
        { p: "Je tu ještě jeden důvod, proč chodit na domluvená doplnění. Jak přírodní řasa roste, odnáší vějířek od víčka. Čím je vějířek těžší, tím snáz se otáčí, kroutí a při dorůstání řasu tahá. Dorostlé řasy se při doplnění odstraňují." },
        { p: "Pokud váš salon používá VaraaAi, vytvořte samostatnou [službu](lesson:dich-vu) „Mega volume“ s delší dobou než běžný objem, aby kalendář nebyl stlačený. Styl, počet řas ve vějířku a délky zapište do [profilu klientky](lesson:khach-hang) a [termín](lesson:lich-hen) doplnění objednejte, než odejde." },
      ],
    },
    {
      id: "znamky-pretizenych-prirodnich-ras-a-jak-sadu-odlehcit",
      title: "Známky přetížených přírodních řas a jak sadu odlehčit",
      blocks: [
        { p: "To se stává často: klientka má poprvé mega volume a líbí se jí. Při druhém nebo třetím doplnění si stylistka všimne, že se přírodní řasy změnily." },
        {
          ul: [
            "Přírodní řasy se ohýbají dolů.",
            "Některé řasy jsou zkroucené nebo míří špatným směrem.",
            "Rozptýlené mezery tam, kde přírodní řasy předčasně vypadly.",
          ],
        },
        { img: { src: img("dau-hieu-mi-that-qua-tai-oan-xuong"), alt: "Detailní záběr zavřeného oka s příliš těžkou sadou řas, prodloužení visí na podložku, kříží se a nechávají mezery", caption: "Příklad přetížené sady: řasy visí, kříží se a už nechávají mezery. To je chvíle, kdy sadu odlehčit." } },
        { p: "To jsou známky přetížení. Doplňování řas na mezery nebo víc lepidla, aby to drželo, přidává jen váhu. Dobrá stylistka tady přestane místo toho, aby pokračovala podle fotografie, a sadu odlehčí: méně řas ve vějířku, kratší délky, méně spiků. Klientce vysvětlete proč. Po několika lehčích doplněních se přírodní řasy zotaví a teprve potom můžete uvažovat o plnějším vzhledu." },
        { p: "Klientka může být zpočátku zklamaná. O rok později má pořád řasy, se kterými se dá pracovat, a pořád je vaše klientka." },
        { note: "Lepidlo na řasy může způsobit alergii; příznaky a postup jsou v článku [Alergie a chemické látky](lesson:di-ung-hoa-chat). Zarudlé nebo zanícené oči: viz [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam). Pinzety se čistí a dezinfikují po každé klientce. Pravidla pro kosmetické služby a produkty se v jednotlivých zemích liší; tento článek je školicí pomůcka, ne povolení.", kind: "info", title: "Bezpečnost a pravidla" },
      ],
    },
  ],
  faq: [
    {
      q: "Škodí mega volume řasy přírodním řasám?",
      a: "Mega volume řasy poškozují, když je sada těžší, než přírodní řasa unese: příliš mnoho řas ve vějířku, tlusté řasy, široký spodek a příliš lepidla. Na silných přírodních řasách, s nejjemnějšími řasami výrobce, velmi malým množstvím lepidla a každým vějířkem na právě jedné přírodní řase řasy dál rostou a vypadávají v normálním cyklu. Jemné, krátké nebo řídké řasy by měly dostat lehčí verzi.",
    },
    {
      q: "Co jsou wispy řasy a čím se liší od běžného objemu?",
      a: "Wispy je základ z krátkých měkkých vějířků s delšími spiky rovnoměrně rozmístěnými skrz něj, takže okraj linie řas vypadá vzdušně a nerovnoměrně. Běžný objem má hladký, rovnoměrný okraj. V obou případech patří každý vějířek nebo spike na jedinou přírodní řasu.",
    },
    {
      q: "Co je wet look prodloužení řas?",
      a: "Wet look řasy vypadají, jako by právě byly ve vodě. Místo otevřených vějířků stylistka používá uzavřené vějířky: řasy jsou stlačené do špiček umístěných těsně vedle sebe podél linie řas. Každá špička sedí na jedné přírodní řase a špičky zůstávají zřetelně oddělené.",
    },
    {
      q: "Co je spike u prodloužení řas?",
      a: "Spike je skupina řas uzavřených do špičky, nebo jedna řasa, delší než základ, která vytváří dlouhé špičky wispy sady. Vypadá štíhle, ale váží tolik jako všechny řasy v něm, proto patří jen na nejsilnější přírodní řasy a nedělá se mnohem delší než základ.",
    },
    {
      q: "Dají se mega volume nebo wispy řasy udělat na tenkých, řídkých přírodních řasách?",
      a: "Ano, jako lehčí verze: méně řas ve vějířku, kratší spiky a méně jich. Styl je stále vidět a přírodní řasy nejsou přetížené. Stylistka by to měla vysvětlit při konzultaci.",
    },
    {
      q: "Jak často potřebují mega volume a wispy řasy doplnění?",
      a: "Obvykle po 2–3 týdnech. Čím dramatičtější styl, tím snáz jsou vidět mezery po přirozeném vypadávání, a těžké vějířky, které odrůstají od víčka, se snadno kroutí, proto se dorostlé řasy odstraňují při doplnění.",
    },
  ],
  related: ["mi-mega-wispy", "mi-volume-hieu-dung", "mi-mapping-hieu-dung", "mi-dam-thao-hieu-dung"],
};

export default article;
