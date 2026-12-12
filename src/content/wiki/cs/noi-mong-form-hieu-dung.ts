import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mong-form-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "sablony-na-prodluzovani-nehtu",
  lesson: "noi-mong-form-hieu-dung",
  category: "nail",
  title: "Šablony na prodlužování nehtů: papírové, nebo kovové, jak mají sedět a proč se prodloužení lámou nebo zahýbají",
  metaTitle: "Šablony na prodlužování nehtů: papírové a kovové, chyby",
  metaDescription:
    "Šablony na prodlužování nehtů vysvětleny: papírové a kovové, proč musí šablona sedět těsně a rovně, volba délky, konstrukce, lámání a doplnění.",
  keyword: "šablony na prodlužování nehtů",
  keywords: ["papírové nebo kovové šablony na nehty", "proč se mi lámou prodloužené nehty", "nehty zahnuté nahoru", "nehty zahnuté dolů jako dráp", "jak dlouhé mají být prodloužené nehty", "jak často doplňovat gelové nehty", "jsou gelové nehty pevné"],
  excerpt: "Gelové nehty na šablonách vytvářejí dlouhou část nehtu ze stavebního gelu na dočasné formě. Jak šablona určuje tvar nehtu a které chyby způsobují lámání prodloužení.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bo-mong-noi-form-dang-hanh-nhan-hoan-thien"),
    alt: "Ruce klientky položené jedna přes druhou na polštářku, deset prodloužených nehtů tvaru mandle v lesklé mléčně růžové",
  },
  takeaways: [
    "Šablona je jen **dočasná forma** pod volným okrajem. Gel sleduje šablonu, takže nehet dopadne tak, jak šablona sedí.",
    "Šablona musí **těsně sedět pod volným okrajem** a pokračovat v linii přirozeného nehtu. Mezera nechá gel zatéct pod ni a prodloužení je pak slabé a odchlipuje se.",
    "Šablona nakloněná dolů, nahoru nebo otočená na stranu vnese chybu do celé konstrukce. Pozdější pilování ji stěží spraví.",
    "Čím delší prodloužení, tím větší síla působí na stresovou zónu. U první sady zvolte **střední délku**.",
    "Prodloužení, která se po několika dnech zlomí napříč, většinou **nemají apex**. Doplnění bývá obvykle každé 3–4 týdny.",
  ],
  intro: [
    "Jak vyberete a nasadíte šablony na prodlužování nehtů, rozhoduje o tom, zda sada z jednoho kelímku gelu vydrží do doplnění, nebo se za pár dní zlomí. Prodloužení na šabloně využívá stavební gel k tomu, aby byl nehet delší než přirozený; staví se na šabloně nasazené pod volný okraj. Dobrá sada vypadá elegantně. Špatná se láme, odchlipuje, nebo se zahne nahoru jako skokanský můstek a mnohé z těchto chyb začínají u samotné šablony.",
    "Tento článek vychází z lekce „Prodloužení na šablonách: porozumět mu, aby se dlouhé nehty nelámaly“ z kurzu Nehty ve VaraaAi Academy. Na konci budete vědět, jak šablonu vybrat, jak ji zkontrolovat, než přijde gel, jak poradit klientce s délkou a jak se podívat na prodloužení a poznat, proč se zlomilo.",
  ],
  sections: [
    {
      id: "co-jsou-sablony-na-nehty-papirove-a-kovove",
      title: "Co jsou šablony na nehty: papírové a kovové",
      blocks: [
        { p: "Šablona je dočasná forma. Manikérka na ni nastaví gel, vytvrdí ho, pak šablonu sundá a dlouhý nehet stojí sám. Dva běžné druhy jsou papírové a kovové šablony." },
        { img: { src: img("form-giay-va-form-kim-loai-noi-mong"), alt: "Pomůcky na prodlužování rozložené na krémovém ručníku: hromádka žlutých papírových šablon, tři kovové šablony, nůžky, pilník, štětec, kelímek růžového gelu a lampa", caption: "Žluté papírové a kovové šablony vedle sebe s vybavením potřebným na návštěvu kvůli prodloužení." } },
        {
          table: {
            head: ["Srovnání", "Papírové šablony", "Kovové šablony"],
            rows: [
              ["Jak se používají", "Samolepicí, jednorázové, po použití se vyhodí", "Používají se opakovaně po vyčištění a dezinfekci jako každý jiný nástroj"],
              ["Pevnost", "Měkké, snadno se přiřezávají na každý nehet, pro každou klientku vždy nové", "Tuhé, velmi dobře drží rovnou linii"],
              ["Na co dát pozor", "Oblouk znovu přiřízněte, pokud nesedí na volný okraj", "Zvolte správnou velikost a po každé klientce je ošetřete"],
            ],
          },
        },
        { p: "Ani jedno není jednoznačně lepší. Záleží na tom, aby šablona těsně seděla pod volným okrajem klientky, kterou máte před sebou. Gel stavěný na šabloně je stavební gel, takže pokud ho neznáte, přečtěte si nejdřív [co je stavební gel](lesson:builder-gel-hieu-dung)." },
      ],
    },
    {
      id: "proc-musi-sablona-sedet-tesne-a-rovne",
      title: "Proč musí šablona sedět těsně a rovně",
      blocks: [
        { p: "Úkolem šablony je pokračovat v linii přirozeného nehtu. Z boku vede rovně z volného okraje, jako by přirozený nehet prostě povyrostl. Shora a zepředu je v linii prstu a nenaklání se doleva ani doprava. Gel jen sleduje šablonu." },
        { img: { src: img("form-noi-mong-khit-duoi-dau-mong"), alt: "Prst z boku, tenká kovová šablona zasunutá těsně pod volný okraj a vedoucí rovně dopředu", caption: "Správně nasazená šablona: těsně pod volným okrajem, pokračuje v linii přirozeného nehtu." } },
        { h3: "Mezera mezi volným okrajem a šablonou" },
        { p: "U nových manikérek se to stává často: šablona se nasadí ve spěchu a mezi volným okrajem a šablonou zůstane malá mezera. Gel do ní zateče a nahromadí se pod volným okrajem. Když se šablona sundá, pod nehtem zůstane hrbolek gelu, který klientka cítí a který zachytává nečistoty. Prodloužení není spojené s přirozeným nehtem, takže je slabé a snadno se odchlipuje. Šablonu zatlačte, až sedí těsně, a podle potřeby přiřízněte její oblouk podle nehtu každé klientky." },
        { h3: "Nakloněná nebo křivá šablona" },
        {
          table: {
            head: ["Šablona nasazená", "Jak vypadá prodloužení"],
            rows: [
              ["Nakloněná dolů", "Nehet se zahýbá dolů jako dráp"],
              ["Nakloněná nahoru", "Nehet se zvedá nahoru jako skokanský můstek"],
              ["Otočená na jednu stranu", "Nehet je křivý, boční stěny nejsou rovnoběžné"],
            ],
          },
        },
        { img: { src: img("loi-form-chuc-xuong-ho-duoi-dau-mong"), alt: "Prst z boku, kovová šablona skloněná dolů z linie nehtu s mezerou pod volným okrajem", caption: "Tento obrázek ukazuje chybu: šablona nakloněná dolů a netěsná. Gel nastavěný na ní se zahne dolů." } },
        { img: { src: img("loi-mong-noi-cup-xuong-nhu-cai-moc"), alt: "Mléčně růžové prodloužení z boku, špička se ostře zakřivuje dolů jako hák", caption: "Tento obrázek ukazuje chybu: zahnutý nehet, protože šablona byla při stavbě gelu nakloněná dolů." } },
        { img: { src: img("loi-mong-noi-bi-xien-lech-mot-ben"), alt: "Ruka klientky s jedním mléčně růžovým prodloužením, které se stáčí na stranu mimo linii prstu", caption: "Tento obrázek ukazuje chybu: křivý nehet, protože šablona byla otočená na jednu stranu." } },
        { note: "Pozdější pilování tyto chyby stěží zachrání, protože chyba je zabudovaná do celé konstrukce nehtu. Než přijde gel, podívejte se na prst ze tří stran: z boku, shora a zepředu. Zabere to pár vteřin.", kind: "tip", title: "Zkontrolujte šablonu ze tří stran" },
      ],
    },
    {
      id: "jak-dlouhe-maji-byt-prodlouzene-nehty-a-ktere-nehty-se-nepro",
      title: "Jak dlouhé mají být prodloužené nehty a které nehty se neprodlužují",
      blocks: [
        { p: "Představte si prodloužení jako páku. Čím je delší, tím větší síla jde na stresovou zónu pokaždé, když špička o něco narazí. Stresová zóna je místo, kde přirozený nehet opouští nehtové lůžko." },
        {
          ul: [
            "Délka musí odpovídat přirozenému nehtu. Pokud je přirozený nehet krátký a tenký, nedělejte prodloužení příliš dlouhé.",
            "Zeptejte se klientky, co dělá v práci a v běžném životě. U někoho, kdo celý den píše na klávesnici nebo pracuje rukama, vydrží střední délka mnohem déle.",
            "U první sady zvolte střední délku.",
          ],
        },
        { p: "K délce buďte ke klientce upřímní a bude vám více důvěřovat." },
        { p: "Ne každý nehet se prodlužuje. Nehet ohlodaný až na kůži, téměř bez volného okraje, dává šabloně málo opory a prodloužení musí unést téměř všechno. Nehet s problémy, jako je odlučování od lůžka, změna barvy nebo zarudlá a oteklá kůže kolem, se neošetřuje a klientce doporučíte lékaře. Tyto příznaky popisuje lekce [Kdy neošetřovat](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "konstrukce-pevneho-geloveho-prodlouzeni",
      title: "Konstrukce pevného gelového prodloužení",
      blocks: [
        { p: "Konstrukce je stejná jako u modeláže stavebním gelem na přirozeném nehtu: tenká u nehtové kůžičky, tenká na špičce, nejsilnější v apexu nad stresovou zónou. Při pohledu zepředu je C-křivka na obou stranách stejná. Shora jsou boční stěny rovné a rovnoběžné. U prodloužení je apex ještě důležitější, protože musí unést celou dlouhou část před sebou." },
        { img: { src: img("cau-truc-mong-noi-co-diem-apex"), alt: "Mléčně růžové prodloužení z boku, jeho povrch se měkce zakřivuje s nejvyšším bodem kolem středu a jemnou špičkou", caption: "Z boku: nejvyšší bod leží nad stresovou zónou a špička se zužuje do tence." } },
        {
          ul: [
            "**Špička** má být tenká a jemná, ale ne papírově tenká. V oboru se často přirovnává k tloušťce bankovní karty. Příliš silná a nehet vypadá neohrabaně a těžce; příliš tenká a špička se snadno odlamuje.",
            "**Místo, kde prodloužení navazuje na přirozený nehet,** musí být spoj bez schodu, který by se dal nahmatat.",
          ],
        },
        { h3: "Prodloužení, která se po několika dnech zlomí napříč" },
        { p: "Nejčastější zlom vede přímo napříč stresovou zónou. Z boku je nehet plochý a stejnoměrně tenký jako skleněná tabulka, bez apexu. Gelu bylo dost, ale ne na správném místě: byl tenký přesně tam, kde měl být nejsilnější. Řešením není stavět celý nehet silný, ale dát gel tam, kam patří." },
        { img: { src: img("loi-mong-noi-phang-gay-o-vung-chiu-luc"), alt: "Dlouhé, ploché, stejnoměrně tenké prodloužení z boku, praskliny vedoucí napříč v místě, kde nehet opouští konečky prstu", caption: "Tento obrázek ukazuje chybu: plochý nehet bez apexu, prasklý napříč stresovou zónou." } },
      ],
    },
    {
      id: "gel-na-kuzi-a-dalsi-body-bezpecnosti",
      title: "Gel na kůži a další body bezpečnosti",
      blocks: [
        { p: "U prodloužení má gel jednu cestu na kůži navíc: kromě nehtové kůžičky a bočních koutků může přetéct přes okraj šablony na konečky prstu. Nevytvrzený gel na kůži je cesta k alergii a všude, kde se gel dotkne kůže, se velmi rychle odchlípne." },
        { img: { src: img("loi-gel-tran-len-da-quanh-mong"), alt: "Detail nehtu pokrytého čirým růžovým gelem, který přetekl na kůži u nehtové kůžičky a stéká po boku prstu", caption: "Tento obrázek ukazuje chybu: gel zatekl na kůži kolem nehtu. Před vytvrzením je třeba ho setřít." } },
        {
          ul: [
            "Mezi gelem a kůží vždy nechte mezeru tenkou jako vlásek. Pokud se gel dostane na kůži, před vytvrzením ho setřete.",
            "Při pilování zapněte odsávání prachu.",
            "Vytvrzujte po celou dobu, kterou uvádí výrobce. Nedovytvrzený gel je slabý a spíše způsobí alergii.",
          ],
        },
        { note: "Nevytvrzený gel se nikdy nesmí dotknout kůže, ani klientky, ani vaší. Doba vytvrzování a použití přípravků se vždy řídí pokyny výrobce. Pravidla pro nehtovou kosmetiku se v jednotlivých zemích liší.", kind: "warn", title: "Bezpečnostní pravidla" },
        { p: "Příznaky alergie a jak jí předcházet najdete v lekci [Alergie a chemické látky](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "jak-casto-potrebuji-gelove-nehty-doplneni",
      title: "Jak často potřebují gelové nehty doplnění",
      blocks: [
        { p: "S dorůstáním nehtu se apex pomalu posouvá ke špičce, nehet se stává přetíženým směrem dopředu a snadno se láme. Klientka by se obvykle měla vracet na doplnění každé 3–4 týdny. S doplněním včas prodloužení vydrží dlouho a zůstanou bezpečná. Když to necháte příliš dlouho, nehet se snadno zlomí a někdy s sebou strhne část přirozeného nehtu pod ním." },
        { p: "Tím teorie končí. Jak se šablona přiřezává, nasazuje a prodloužení vytváří rukama, najdete v praktickém článku [postup se šablonami na nehty](lesson:noi-mong-form)." },
      ],
    },
    {
      id: "nove-sady-prodlouzeni-a-doplneni-vedete-jako-samostatne-sluz",
      title: "Nové sady prodloužení a doplnění vedete jako samostatné služby",
      blocks: [
        { p: "Nová sada a doplnění trvají různě dlouho. Ve VaraaAi [nastavíte dvě služby](lesson:dich-vu), novou sadu prodloužení a doplnění prodloužení, každou s vlastní délkou trvání, aby kalendář nebyl příliš nabitý. Obě ceny patří do [ceníku](lesson:bang-gia) vašeho salonu a klientky, které se pravidelně vracejí na doplnění, se přirozeně hodí pro [věrnostní kartu](lesson:the-khach-quen)." },
      ],
    },
  ],
  faq: [
    {
      q: "K čemu slouží šablony na nehty?",
      a: "Šablony na nehty jsou dočasné formy nasazené pod volný okraj, aby nehet byl delší než přirozený. Na šabloně se nastaví stavební gel a vytvrdí se, pak se šablona sundá a dlouhý nehet stojí sám.",
    },
    {
      q: "Jsou lepší papírové, nebo kovové šablony na nehty?",
      a: "Ani jedno není jednoznačně lepší. Papírové šablony jsou měkké, snadno se přiřezávají na každý nehet a po jednom použití se vyhodí. Kovové šablony jsou tuhé, dobře drží rovnou linii a po vyčištění a dezinfekci se používají znovu. Záleží na tom, aby šablona těsně seděla pod volným okrajem klientky.",
    },
    {
      q: "Proč se mi prodloužené nehty zahýbají nahoru nebo dolů?",
      a: "Protože byla šablona při stavbě gelu nakloněná. Šablona nakloněná nahoru dá nehet jako skokanský můstek, šablona nakloněná dolů nehet zahnutý jako hák. Gel sleduje šablonu, takže chyba je v celé konstrukci a pozdější pilování ji stěží spraví.",
    },
    {
      q: "Proč se mi gelové nehty stále lámou uprostřed?",
      a: "Většinou proto, že nehet nemá apex: gel je plochý a stejnoměrně tenký, takže je tenký právě ve stresové zóně, kde má být nejsilnější. Zátěž této oblasti zvyšuje i délka, která je pro přirozený nehet příliš velká. Řešením je gel správně umístit, ne udělat celý nehet silný.",
    },
    {
      q: "Dají se prodloužit ohlodané nehty?",
      a: "Je to obtížné. Když přirozený nehet nemá téměř žádný volný okraj, šablona se má o co opřít jen málo a prodloužení musí unést téměř všechno. Pokud se nehet odlučuje od lůžka, mění barvu nebo je kůže kolem zarudlá a oteklá, neošetřuje se a klientka má navštívit lékaře.",
    },
    {
      q: "Jak často je třeba doplňovat gelové nehty?",
      a: "Obvykle každé 3–4 týdny. S dorůstáním nehtu se apex posouvá ke špičce, nehet se stává přetíženým směrem dopředu a snadno se láme. Při příliš dlouhém odkladu může zlomené prodloužení strhnout se sebou i část přirozeného nehtu pod ním.",
    },
  ],
  related: ["noi-mong-form", "builder-gel-hieu-dung", "dap-bot-hieu-dung", "fill-mong-hieu-dung"],
};

export default article;
