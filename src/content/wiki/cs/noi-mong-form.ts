import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mong-form/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "sablony-na-nehty-postup",
  lesson: "noi-mong-form",
  category: "nail",
  title: "Šablony na nehty: postup v 10 krocích od nasazení šablony po finální pilování",
  metaTitle: "Šablony na nehty: postup prodloužení gelem v 10 krocích",
  metaDescription:
    "Šablony na nehty postup krok za krokem: volba délky, přiříznutí a nasazení šablony, kontrola ze tří stran, apex ze stavebního gelu a sundání šablony.",
  keyword: "šablony na nehty postup",
  keywords: ["jak nasadit šablony na nehty", "prodlužování nehtů stavebním gelem krok za krokem", "papírové šablony na nehty", "jak sundat šablonu z nehtu", "jak pilovat prodloužené gelové nehty", "gelové nehty na šablony pro začátečníky", "jak udělat apex na prodlouženém nehtu"],
  excerpt: "Celý postup prodloužení nehtů stavebním gelem na šablonách: deset kroků v pořadí, kontrola šablony ze tří stran, sundání šablony a chyby, které se dají opravit u stolu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-noi-mong-bang-form-tai-salon"),
    alt: "Nehtová designérka s drdolem a v černých rukavicích dělá klientce prodloužení nehtů u bílého kamenného stolu v salonu s lustrem a pozlaceným zrcadlem",
  },
  takeaways: [
    "Po celou návštěvu platí tři věci: **šablona těsně a rovně**, žádný gel na kůži a apex na správném místě.",
    "Přirozený volný okraj zapilujte krátce, ale **trochu ho nechte**, aby se o něj šablona mohla opřít.",
    "Jakmile je šablona nasazená, zkontrolujte ji shora, zepředu a z boku, než přijde na řadu gel.",
    "Vrstva prodloužení na šabloně je jen **tenký základ**. Pevnost dává překrytí s apexem nad stresovou zónou.",
    "Šablonu sundávejte tak, že uvolníte její křidélka a **stáhnete ji dolů**, nikdy ji neohýbejte zpět nahoru.",
  ],
  intro: [
    "Šablony na nehty a jejich postup se skládají ze dvou prací po sobě: pod volný okraj nasadit přesnou formu a na ni nastavět stavební gel. Část s gelem vám bude povědomá z modeláže přírodních nehtů stavebním gelem. Novou částí, která rozhoduje o tvaru nehtu, je šablona.",
    "Tento článek vychází z lekce „Prodloužení na šablonách: praktický postup krok za krokem“ z kurzu Nehty ve VaraaAi Academy. Na konci zvládnete celý postup: vybrat s klientkou délku, přiříznout a nasadit šablonu, vytvořit prodloužení, vymodelovat apex, sundat šablonu, dokončit pilování a objednat doplnění.",
  ],
  sections: [
    {
      id: "tri-pravidla-pro-kazdou-sadu-prodlouzeni-na-sablonach",
      title: "Tři pravidla pro každou sadu prodloužení na šablonách",
      blocks: [
        {
          ol: [
            "**Šablona těsně a rovně.** Šablona sedí těsně pod volným okrajem, bez mezery, a pokračuje v linii přirozeného nehtu. Gel jen sleduje šablonu.",
            "**Žádný gel na kůži.** Ne u nehtové kůžičky, ne v bočních koutcích a ne na okraji šablony, kde může gel stéct na konečky prstu.",
            "**Apex na správném místě.** Nejvyšší bod gelu leží nad stresovou zónou, kde přirozený nehet opouští nehtové lůžko, aby unesl dlouhou část před ním.",
          ],
        },
        { p: "Proč lehce odchýlená šablona zkazí celou sadu a jak radit s délkou, vysvětluje teoretický článek [šablony na prodlužování nehtů](lesson:noi-mong-form-hieu-dung). Tenhle je o práci rukama." },
      ],
    },
    {
      id: "jak-zkontrolovat-sablonu-ze-tri-stran-pred-gelem",
      title: "Jak zkontrolovat šablonu ze tří stran před gelem",
      blocks: [
        { p: "Jsou to nejcennější vteřiny celé návštěvy. Šablona, která je otočená nebo nakloněná, vnese chybu do celé konstrukce nehtu a pozdější pilování ji stěží spraví. Kontrolujte, dokud na šabloně ještě není gel." },
        {
          table: {
            head: ["Pohled", "Jak vypadá správná šablona"],
            rows: [
              ["Shora", "V linii prstu, vycentrovaná na nehtu"],
              ["Zepředu", "Rovně, nenakloněná na žádnou stranu"],
              ["Z boku", "Pokračuje v linii nehtu, neklesá, nezvedá se"],
            ],
          },
        },
        { img: { src: img("kiem-tra-form-noi-mong-tu-dau-mong"), alt: "Konec prstu mířící přímo na kameru, kovová šablona sedí rovně a těsně pod volným okrajem, na obou stranách stejně", caption: "Zepředu: šablona sedí rovně, nenakloněná na žádnou stranu." } },
        { img: { src: img("kiem-tra-form-noi-mong-tu-canh-ben"), alt: "Prst z boku, tenká kovová šablona vede rovně z volného okraje, jako by nehet prostě povyrostl", caption: "Z boku: šablona pokračuje v linii nehtu, neklesá ani se nezvedá." } },
        { p: "Teprve když sedí všechny tři pohledy, stiskněte křidélka šablony pod prstem k sobě, aby držela na místě." },
      ],
    },
    {
      id: "prst-po-prstu-a-proc-zustava-vrstva-prodlouzeni-tenka",
      title: "Prst po prstu a proč zůstává vrstva prodloužení tenká",
      blocks: [
        { p: "Jedna šablona na jeden prst. Dokud se učíte, pracujte prst po prstu: nasaďte šablonu, vytvořte prodloužení, vytvrďte a teprve pak jděte dál. Až si ruce zvyknou, můžete šablony nasadit na více prstů najednou. Palec se obvykle dělá zvlášť, protože leží pod úhlem k ostatním prstům a nedá se dobře zasunout do lampy současně." },
        { p: "Začínající manikérky mívají tendenci nakupit na šablonu hodně gelu, protože se bojí, že bude prodloužení slabé. Tvar se pak špatně ovládá a gel snáz přeteče přes okraj šablony. Vrstva prodloužení má být jen tenká, jako základ. Pevnost dá následné překrytí s apexem přesně nad stresovou zónou." },
        { img: { src: img("up-tay-khach-cho-gel-don-ve-giua"), alt: "Nehtová designérka v černých rukavicích drží otočenou ruku klientky na polštářku, prodloužení jsou ještě na šablonách a míří dolů ke stolu", caption: "Po překrytí se ruka na pár vteřin otočí, aby se gel uprostřed usadil do měkkého oblouku." } },
        { note: "Pokud klientka v lampě cítí pálení, nechte ji ruku na pár vteřin vyndat, pak ji vložte zpět a dokončete vytvrzení. Doba vytvrzování, režim lampy a zacházení s bázovou vrstvou (vytvrzená, nebo ne) se vždy řídí pokyny výrobce.", kind: "warn", title: "V lampě" },
      ],
    },
    {
      id: "caste-chyby-pri-prodlouzeni-na-sablonach-a-jak-je-opravit",
      title: "Časté chyby při prodloužení na šablonách a jak je opravit",
      blocks: [
        {
          table: {
            head: ["Co vidíte", "Příčina", "Co dělat"],
            rows: [
              ["Hrbolek gelu pod prodloužením nebo gel na kůži pod volným okrajem", "Šablona neseděla těsně a gel zatekl do mezery", "Opatrně ho zapilujte do čista. Příště šablonu lépe přiřízněte a nasaďte těsněji"],
              ["Prodloužení praskne nebo se odchlípne při sundávání šablony", "Šablona se ohýbala zpět nahoru, nebo byla sundána dřív, než byl gel úplně vytvrzený", "Vytvrzujte po celou dobu, uvolněte křidélka a stáhněte šablonu dolů"],
              ["Nízký apex nebo jedna strana silnější než druhá", "Kapka gelu byla položena mimo střed nebo byl odpilován nejvyšší bod", "Opravte pilníkem, nebo přidejte tenkou vrstvu, vytvrďte a znovu opilujte"],
              ["Gel na kůži u nehtové kůžičky nebo na konečku prstu", "Gel vedený příliš blízko kůže, nebo přetekl přes okraj šablony", "Zastavte se vlásek od kůže; případný přetečený gel před vytvrzením setřete"],
              ["U nehtové kůžičky tenký gel, klientka při pilování cítí bolest", "Pilník zajel do přirozeného nehtu", "U nehtové kůžičky gel jen lehce ztenčete, aby splynul"],
            ],
          },
        },
      ],
    },
    {
      id: "co-klientce-rict-po-prodlouzeni-gelem",
      title: "Co klientce říct po prodloužení gelem",
      blocks: [
        { p: "Klientka má teď extra délku, na kterou nejsou její ruce zvyklé. Pár slov při vmasírování olejíčku pomůže sadě přežít prvních pár dní:" },
        {
          ul: [
            "Prvních pár dní si s novou délkou dávejte pozor při otevírání dveří od auta, psaní na klávesnici a zapínání knoflíků.",
            "Nehty neodlupujte a nepoužívejte je jako nástroje.",
            "Při mytí nádobí a úklidu noste rukavice.",
            "Když se něco odchlípne nebo praskne, přijďte do salonu. Neodlupujte to ani nelepte.",
            "Doplnění si objednejte asi za 3–4 týdny.",
          ],
        },
        { p: "Až klientka odejde, použité papírové šablony patří do koše s víkem. Kovové šablony se před dalším použitím vyčistí a vydezinfikují spolu s ostatními kovovými nástroji podle [nástrojů po každé klientce](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "objednejte-doplneni-a-ulozte-tvar-nehtu-klientky",
      title: "Objednejte doplnění a uložte tvar nehtů klientky",
      blocks: [
        { p: "Prodloužení vydrží jen tehdy, když klientka chodí na doplnění včas. Ve VaraaAi doplnění objednáte 3–4 týdny dopředu v [kalendáři rezervací](lesson:lich-hen), zatímco klientka platí. Délku a tvar, které si vybrala, zapište do její [karty klientky](lesson:khach-hang), aby je příště mohla přesně zopakovat kterákoli manikérka v salonu. Pokud prodloužení ještě nejsou na vaší rezervační stránce, [přidejte službu](lesson:dich-vu) s časem, který vám opravdu zabere." },
      ],
    },
  ],
  howTo: {
    title: "Šablony na nehty postup krok za krokem",
    id: "sablony-na-nehty-postup-krok-za-krokem",
    after: "tri-pravidla-pro-kazdou-sadu-prodlouzeni-na-sablonach",
    lead: "Deset kroků odpovídá pořadí videa lekce. Kroky 3 a 4 jsou to, čím se prodloužení liší, proto s nimi nespěchejte.",
    supplies: [
      "Papírové nebo kovové šablony, malé nůžky na přiřezávání papírových šablon",
      "Sterilizovaný zatlačovač, pilník 180, jemný buffer",
      "Bezprašné ubrousky a cleaner na nehty",
      "Stavební gel a gelový štětec",
      "Lampa takového typu, jaký výrobce gelu vyžaduje",
      "Odsávání prachu, rouška, štětec na prach",
      "Barevný gel, pokud ho klientka chce, top coat, olejíček na nehtovou kůžičku, rukavice",
    ],
    steps: [
      {
        name: "Konzultace, kontrola a volba délky",
        text: "Umyjte a vydezinfikujte ruce sobě i klientce a pozorně si prohlédněte nehty a kůži kolem nich. Nehet odlučující se od lůžka, změna barvy, oteklá zarudlá kůže, hnis nebo otevřená rána znamenají žádnou službu a doporučení navštívit lékaře. Zeptejte se, zda gel někdy způsobil svědění, zarudnutí nebo puchýře. Délku a tvar zvolte společně tak, aby odpovídaly přirozeným nehtům a každodenní práci; u první sady zůstaňte u střední délky. Hned na začátku zmiňte, že doplnění bude třeba asi za 3–4 týdny.",
      },
      {
        name: "Nehty nasucho připravte",
        text: "Pracujte jako u [gel laku](lesson:son-gel) a [modeláže stavebním gelem](lesson:builder-gel): odsuňte nehtovou kůžičku, lehce zmatněte lesk, smeťte prach, odmastěte cleanerem a od té chvíle se prsty nehtové plotýnky nedotýkejte. Přirozený volný okraj zapilujte krátce a úhledně, ale trochu ho nechte. Bez volného okraje se šablona nemá o co opřít.",
      },
      {
        name: "Vyzkoušejte šablonu a přiřízněte ji",
        text: "Sloupněte šablonu z podkladu a vyzkoušejte ji pod volným okrajem. Pokud její oblouk neodpovídá volnému okraji, přiřízněte ji tak, aby šablona obepínala spodní stranu nehtu bez mezery. Každý nehet má jiný oblouk, proto se nebojte přiřezávat u každého prstu.",
        image: { src: img("cat-form-giay-cho-khop-dau-mong"), alt: "Dvě ruce v černých rukavicích malými zlatými nůžkami přistřihují vyříznutý oblouk na žluté papírové šabloně na nehty", caption: "Oblouk papírové šablony přiřízněte podle volného okraje každého prstu." },
      },
      {
        name: "Nasaďte šablonu a zkontrolujte ji ze tří stran",
        text: "Zasuňte šablonu pod volný okraj a přitlačte ji těsně, bez mezery. Podívejte se shora, zepředu a z boku. Když sedí všechny tři pohledy, stiskněte křidélka šablony pod prstem k sobě, aby držela na místě.",
        image: { src: img("kiem-tra-form-noi-mong-tu-tren-xuong"), alt: "Prst shora s kovovou šablonou nasazenou pod volným okrajem, šablona je v linii prstu a vycentrovaná na nehtu", caption: "Shora: šablona je v linii prstu a vycentrovaná na nehtu." },
      },
      {
        name: "Naneste velmi tenkou bázovou vrstvu",
        text: "Naberte trochu gelu, jemně ho vtlačte a vetřete do nehtové plotýnky, odstraňte přebytek a nechte jemnou mezeru od kůže. Vytvrďte ho, nebo nechte mokrý, přesně podle pokynů výrobce gelu, který používáte.",
      },
      {
        name: "Vytvořte prodloužení na šabloně",
        text: "Položte gel těsně před okraj přirozeného nehtu a tence ho rozetřete po šabloně, aby vznikla dlouhá část spojená s přirozeným volným okrajem. Teď nastavte délku a tvar špičky, boční stěny rovné a navazující na boční stěny přirozeného nehtu. Gel nesmí přetéct přes okraj šablony. Tuto vrstvu držte tenkou a vytvrzujte po dobu, kterou uvádí výrobce.",
        image: { src: img("dung-phan-noi-bang-gel-tren-form"), alt: "Plochý štětec roztírá čirý růžový stavební gel od okraje přirozeného nehtu přes kovovou šablonu a tvaruje dlouhou část nehtu" },
      },
      {
        name: "Naneste překrytí a vymodelujte apex",
        text: "Položte kapku gelu nad stresovou zónu, kde přirozený nehet opouští nehtové lůžko. Jemně ji veďte směrem k nehtové kůžičce a zastavte se vlásek od kůže, potom k bočním stěnám a přes celé prodloužení, špičku zapečeťte. Otočte ruku klientky a na pár vteřin ji podržte v klidu, aby se gel uprostřed usadil. Otočte ji zpět, zkontrolujte z boku a zepředu a opravujte, dokud je gel mokrý. Vytvrzujte po celou dobu a pokud přípravek zanechává lepivou vrstvu, setřete ji.",
        image: { src: img("dat-hat-gel-o-vung-chiu-luc-tao-apex"), alt: "Špička štětce klade kapku stavebního gelu doprostřed nehtu, jehož prodloužení je už vystavěné na kovové šabloně, poblíž místa, kde končí přirozený nehet", caption: "Kapka překrytí patří nad stresovou zónu, ne těsně k nehtové kůžičce." },
      },
      {
        name: "Sundejte šablonu",
        text: "Křidélka šablony trochu uvolněte a potom šablonu stáhněte dolů, pryč od volného okraje. Neohýbejte ji zpět nahoru, mohlo by prodloužení prasknout nebo odchlípnout. Zkontrolujte spodní stranu: má být rovná, čistá a spojená s přirozeným nehtem. Pokud tam je hrbolek gelu, opatrně ho zapilujte do čista.",
        image: { src: img("go-form-noi-mong-keo-xuong-duoi"), alt: "Ruka v černé rukavici stahuje dolů kovovou šablonu pryč od vytvrzeného prodloužení tvaru mandle v mléčně růžové" },
      },
      {
        name: "Finální pilování",
        text: "Zapněte odsávání prachu, nasaďte si roušku a použijte pilník 180. Vytvarujte špičku a boční stěny opilujte rovně a rovnoběžně. Potom položte pilník naplocho na nehet a vyhlaďte povrch, přitom apex zachovejte. U nehtové kůžičky pilujte lehce, aby gel splynul s přirozeným nehtem, aniž byste pilovali do nehtu samotného. Prach odmeťte štětcem, nefoukejte ho, odmastěte a znovu zkontrolujte ze tří stran: stejná délka, stejný tvar a apex středně vysoký nad stresovou zónou.",
        image: { src: img("dua-dau-mong-noi-bang-dua-180"), alt: "Šedý pilník přiložený ke špičce prodloužení tvaru mandle, prst klientky drží ruka v černé rukavici" },
      },
      {
        name: "Barva, top coat a olejíček",
        text: "Pro přirozený vzhled stačí jeden lesklý top coat. Pro barvu natřete barevný gel velmi tence. Top coat zapečetí volný okraj a vytvrzuje se po celou dobu. Zakončete kapkou olejíčku na kůži kolem každého nehtu a jemnou masáží, řekněte klientce péči po ošetření a objednejte doplnění.",
      },
    ],
  },
  faq: [
    {
      q: "Co potřebuji na prodloužení nehtů gelem na šablonách?",
      a: "Papírové nebo kovové šablony, stavební gel a štětec, lampu požadovanou výrobcem, pilník 180, jemný buffer, bezprašné ubrousky s cleanerem na nehty, odsávání prachu, roušku a štětec na prach. Na dokončení potřebujete top coat, olejíček na nehtovou kůžičku a barevný gel, pokud ho klientka chce.",
    },
    {
      q: "Nechává se před nasazením šablony trochu přirozeného volného okraje?",
      a: "Ano. Přirozený volný okraj se zapiluje krátce a úhledně, ale trochu ho je třeba nechat, aby se šablona měla o co opřít. Šablona se zasune pod tento okraj a přitlačí těsně.",
    },
    {
      q: "Jak poznat, že je šablona na nehet nasazená správně?",
      a: "Zkontrolujte ji ze tří stran, než přijde gel. Shora je šablona v linii prstu a vycentrovaná na nehtu. Zepředu sedí rovně. Z boku pokračuje v linii nehtu, neklesá ani se nezvedá.",
    },
    {
      q: "Jak sundat šablonu, aby prodloužení nepraskalo?",
      a: "Teprve když je gel úplně vytvrzený. Křidélka šablony trochu uvolněte a potom ji stáhněte dolů, pryč od volného okraje. Nikdy šablonu neohýbejte zpět nahoru, protože by se mohlo prodloužení prasknout nebo odchlípnout.",
    },
    {
      q: "Čím vzniká hrbolek gelu pod prodloužením?",
      a: "Šablona neseděla těsně, takže gel zatekl do mezery pod volným okrajem. Hrbolek opatrně zapilujte do čista. Příště šablonu pečlivěji vyzkoušejte a přiřízněte její oblouk, aby obepínala spodní stranu nehtu.",
    },
    {
      q: "Mají začátečníci nasazovat šablony na celou ruku, nebo prst po prstu?",
      a: "Prst po prstu: nasadit šablonu, vytvořit prodloužení, vytvrdit a jít dál. Až si ruce zvyknou, můžete nasadit více šablon najednou. Palec se obvykle dělá zvlášť, protože leží pod úhlem k ostatním prstům a nedá se dobře zasunout do lampy současně.",
    },
  ],
  related: ["noi-mong-form-hieu-dung", "builder-gel", "dap-bot-acrylic", "fill-mong"],
};

export default article;
