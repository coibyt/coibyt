import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/french-ombre/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "ombre-nehty-postup",
  lesson: "french-ombre",
  category: "nail",
  title: "Ombré nehty a french manikúra: postup ve 12 krocích k rovné smile line",
  metaTitle: "Ombré nehty: postup a french manikúra ve 12 krocích",
  metaDescription:
    "Ombré nehty postup a french s tenkým štětcem krok za krokem: růžová báze, smile line, malování od rohu ke středu, čištění linie a prostínování.",
  keyword: "ombré nehty postup",
  keywords: ["baby boomer nehty návod", "ombre gelové nehty postup", "ombré nehty houbičkou", "french nehty postup", "jak namalovat smile line u french manikúry", "french manikúra tenkým štětcem", "gelový french krok za krokem"],
  excerpt: "Klasický french tenkým štětcem a potom ombré baby boomer krok za krokem: volba smile line, dvě shodné poloviny, vyčištění linie před vytvrzením a prostínování bez pruhu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-ve-mong-french-cho-khach-tai-salon"),
    alt: "Nehtová designérka se zrzavými vlasy v krémovém topu a černých rukavicích natírá nehty blond klientce u mramorového stolu v salonu v pařížském stylu",
  },
  takeaways: [
    "Nehty zformujte ještě před malováním, protože smile line musí odpovídat tvaru.",
    "Před volbou smile line se podívejte na všech deset nehtů a představte si **tři body**: dva rohy ve stejné hloubce a nejmělčí bod uprostřed.",
    "Bílou natřete od jednoho rohu ke středu a potom od druhého rohu ke středu ve stejné hloubce. Bílá zůstává vždy tenká.",
    "**Smile line vyčistěte před vytvrzením** malým plochým štětcem, který je jen lehce navlhčený cleanerem. Nerovný nehet opravte také před vytvrzením.",
    "Ombré: bílá jen asi na přední třetině nehtu, prostínujte nehet po nehtu a hned vytvrzujte, obvykle ve dvou až třech tenkých vrstvách.",
  ],
  intro: [
    "Postup na ombré nehty i na french manikúru tenkým štětcem nevyžaduje ruku umělce, ale pevné pořadí práce: nejdřív zvolit smile line pro celou sadu, pak natřít každou polovinu od rohu ke středu a linii zaostřit, dokud je gel ještě měkký. U ombré je to naopak: žádná linie se nemaluje, jen se po troškách přechází tenkou vrstvou bílé směrem nahoru.",
    "Tento článek vychází z lekce „French a ombré krok za krokem“ z kurzu Nehty ve VaraaAi Academy. Prvních osm kroků je klasický french, poslední čtyři ombré baby boomer. Podívejte se na video k lekci, jak se štětec drží, a potom se ke každému kroku vracejte, zatímco trénujete na cvičných nehtech.",
  ],
  sections: [
    {
      id: "pred-malovanim-priprava-je-stejna-jako-u-gel-laku",
      title: "Před malováním: příprava je stejná jako u gel laku",
      blocks: [
        { p: "French a ombré jsou gel lak s další fází designu. Příprava nehtů, báze a vytvrzování jsou přesně jako v článku [jak nanést gel lak](lesson:son-gel), proto je tady jen stručně připomínáme a věnujeme se hlavně smile line a prostínování." },
        { p: "V pořadí práce je jeden rozdíl: tvar nehtu musí být před malováním úplně hotový. Smile line je na čtvercovém nehtu plošší, na nehtu tvaru mandle zakřivená hlouběji. Když nehet po malování znovu opilujete, smile line už nebude odpovídat špičce." },
        { note: "Než se štětec dotkne nehtu, představte si tři body: jeden v každém rohu špičky ve stejné hloubce a jeden uprostřed, kde je smile line nejmělčí. Když tři body sedí, smile line se téměř sama srovná.", kind: "tip", title: "Trik se třemi body" },
        { p: "Teorii dobré smile line, hloubku bílé podle délky nehtů a druhy french manikúry najdete v článku [co je french manikúra](lesson:french-ombre-hieu-dung)." },
      ],
    },
    {
      id: "prostinovani-ombre-nehtu-stetcem-nebo-houbickou",
      title: "Prostínování ombré nehtů: štětcem, nebo houbičkou",
      blocks: [
        { p: "Obě metody dávají krásný výsledek. Zvolte tu, na kterou je vaše ruka zvyklejší." },
        {
          table: {
            head: ["Metoda", "Jak na to", "Poznámka"],
            rows: [
              ["Čistý plochý štětec, skoro suchý", "Přiložte ho tam, kde se bílá setkává s růžovou, a velmi krátkými, velmi lehkými tahy táhněte směrem k nehtové kůžičce", "Štětec často otírejte"],
              ["Malá houbička", "Lehce a mnohokrát poklepávejte přes přechod barev, aby bílá plynule mizela směrem nahoru", "Jedna houbička na klientku, po použití se vyhodí"],
            ],
          },
        },
        { img: { src: img("tan-mau-ombre-bang-mieng-mut"), alt: "Nehtová designérka lehce poklepává malou bílou houbičkou na střed nehtu klientky, kde se bílý gel setkává s růžovou bází", caption: "Prostínování houbičkou: lehké poklepy, mnohokrát, přes přechod barev." } },
        { p: "U bílé řada manikérek volí mírně průsvitnou mléčnou bílou místo krycí, protože je jemnější a lépe se prostínovává. Růžová nebo nude báze je barva u nehtové kůžičky na hotovém ombré, proto zvolte odstín, který klientce sluší k pleti." },
        { img: { src: img("bo-mong-ombre-baby-boomer-hoan-thien"), alt: "Dvě ruce klientky položené jedna přes druhou na krémovém polštářku, deset lesklých ombré nehtů plynule přecházejících z růžové do mléčně bílé", caption: "Hotová sada ombré: přechod barev vypadá na všech deseti nehtech stejně." } },
      ],
    },
    {
      id: "chyby-u-french-manikury-a-ombre-a-jak-je-opravit",
      title: "Chyby u french manikúry a ombré a jak je opravit",
      blocks: [
        { p: "Téměř každou chybu u frenchu lze opravit za pár vteřin, pokud gel ještě nebyl v lampě. Po vytvrzení se stejná chyba musí odbrousit, což zabere čas a ztenčí bázi." },
        {
          table: {
            head: ["Co vidíte", "Obvyklá příčina", "Oprava"],
            rows: [
              ["Nesouměrná smile line", "Oba rohy nebyly založeny ve stejné hloubce", "Před vytvrzením setřete bílou z tohoto nehtu cleanerem na štětci a namalujte ji znovu"],
              ["Rozmazaná hrana", "Linie nebyla vyčištěna, nebo byl štětec tak mokrý, že bílá vytekla", "Štětec osušte na ručníku skoro do sucha a pak veďte po vnitřní hraně"],
              ["Gel zatuhl dřív, než jste ho stihli vyčistit", "Ruka klientky byla při malování blízko lampy a rozptýlené světlo gel začalo vytvrzovat", "Držte ruku daleko od lampy, natřete pár nehtů a pak vytvrďte"],
              ["Bílá není dost bílá", "První vrstva je tenká, přesně jak má být", "Přidejte další tenkou vrstvu podél stejné linie, vyčistěte a vytvrďte"],
              ["Pruh nebo šmouhy v ombré", "Bílá příliš silná, nebo nedostatečně prostínovaná", "Tenké vrstvy, lehké prostínování ve více kolech, každý nehet vytvrďte po prostínování"],
              ["Bílá u ombré příliš blízko nehtové kůžičky", "Bílá byla položena příliš vysoko a při prostínování se posunula ještě výš", "Bílou položte jen asi na přední třetinu nehtu"],
            ],
          },
        },
        { img: { src: img("loi-ombre-bi-vach-trang-ngang-mong"), alt: "Detail chybného ombré nehtu, bílá končí zubatým pruhem uprostřed nehtu místo plynulého přechodu", caption: "Příklad chyby: silná, narychlo prostínovaná bílá nechá na nehtu pruh." } },
      ],
    },
    {
      id: "bezpecna-prace-s-gelem-a-uklid-stolu-po-klientce",
      title: "Bezpečná práce s gelem a úklid stolu po klientce",
      blocks: [
        {
          ul: [
            "Nevytvrzený gel se nikdy nesmí dotknout kůže. Pokud se jí dotkne, otřete ho dřív, než ruka půjde do lampy.",
            "Doba vytvrzování a použití přípravků se vždy řídí pokyny výrobce.",
            "Použité houbičky, vatu a pilníky dejte do koše s víkem.",
            "Kovové nástroje se odesílají k čištění a sterilizaci podle článku [Nástroje po každé klientce](lesson:ve-sinh-dung-cu).",
            "Štětce otřete a lahvičky s gelem pevně zavřete.",
          ],
        },
        { note: "Pravidla pro nehtovou kosmetiku se v jednotlivých zemích liší, proto si zjistěte ta, která platí tam, kde pracujete. Tento článek je pomůcka pro výuku, ne oprávnění k provozování služby.", kind: "warn", title: "Pravidla se liší podle místa" },
      ],
    },
    {
      id: "zapiste-french-klientky-abyste-ho-priste-zopakovali-presne",
      title: "Zapište french klientky, abyste ho příště zopakovali přesně",
      blocks: [
        { p: "Klientky, které nosí french, se obvykle vracejí s jedním přáním: stejné jako minule. Ve VaraaAi zapište styl frenchu, hloubku a odstín báze do [karty klientky](lesson:khach-hang), abyste příště nemuseli hádat. Pokud váš salon ještě nemá french a ombré jako samostatné služby, [přidejte je](lesson:dich-vu) s vlastní délkou trvání, aby kalendář nechal dost času na pořádnou práci, a ceny uveďte v [ceníku](lesson:bang-gia)." },
      ],
    },
  ],
  howTo: {
    title: "Ombré nehty a french manikúra krok za krokem",
    id: "ombre-nehty-a-french-manikura-krok-za-krokem",
    after: "pred-malovanim-priprava-je-stejna-jako-u-gel-laku",
    lead: "Kroky 1 až 8 dávají klasický french tenkým štětcem. Kroky 9 až 12 jsou ombré, které po stejné přípravě a bázi začíná znovu od báze.",
    supplies: [
      "Zatlačovač, pilník, jemný buffer, bezprašné ubrousky a cleaner na nehty",
      "Báze gel, top gel a lampa takového typu, jaký výrobce gelu vyžaduje",
      "Průsvitný nebo lehce krycí růžový či nude báze gel",
      "Bílý gel na špičky, mléčně bílý na ombré",
      "Dlouhý tenký štětec a malý čistý plochý štětec",
      "Malá houbička, jedna na klientku",
      "Olejíček na nehtovou kůžičku",
    ],
    steps: [
      {
        name: "Nehty nasucho připravte a nejdřív je zformujte",
        text: "Umyjte a vydezinfikujte si ruce a pozorně si prohlédněte nehty a kůži klientky. Pracujte nasucho, bez odmáčení: odsuňte nehtovou kůžičku, odstraňte tenkou blanku kůže z nehtové plotýnky, lehce zmatněte lesk a setřete mastnotu. Tvar nehtu dokončete už teď, protože smile line ho bude sledovat.",
      },
      {
        name: "Naneste bázi a tenkou růžovou podkladovou vrstvu",
        text: "Tenká báze se zapečetěným volným okrajem, vytvrzená po dobu, kterou uvádí výrobce. Potom jedna nebo dvě tenké vrstvy průsvitné růžové, každá vytvrzená zvlášť. Pokud má klientka přirozený volný okraj nerovný, zvolte trochu krycí bázi, která ho zakryje.",
      },
      {
        name: "Zvolte smile line pro celou sadu",
        text: "Než začnete malovat, podívejte se na všech deset nehtů. Hloubku nastavte podle nejkratšího nehtu nebo podle toho s nejkřivějším přirozeným volným okrajem, aby celá sada ladila. Na každém nehtu si představte tři body: dva rohy ve stejné hloubce a nejmělčí bod uprostřed.",
        image: { src: img("nhin-ca-ban-tay-truoc-khi-chon-duong-cuoi"), alt: "Ruka klientky položená naplocho na krémovém polštářku, french nehty shora s bílými špičkami stejné hloubky", caption: "Nechte klientku položit ruku naplocho a podívejte se shora: hloubka musí na všech nehtech sedět." },
      },
      {
        name: "Natřete první polovinu od jednoho rohu ke středu",
        text: "Naberte na tenký štětec trochu bílého gelu, jen tolik, kolik je třeba. Přiložte štětec do jednoho rohu špičky, přesně na zvolený bod, a táhněte ho po oblouku ke středu nehtu. Ruku držte pevně a prst klientky při tahu jemně natáčejte, místo abyste otáčeli vlastním zápěstím.",
        image: { src: img("ve-mong-french-tu-mot-goc-vao-giua"), alt: "Tenký štětec v ruce v černé rukavici spočívá v jednom rohu špičky nehtu, první polovina bílé smile line je čerstvě namalovaná" },
      },
      {
        name: "Zrcadlově ji zopakujte z druhého rohu a vyplňte",
        text: "Přiložte štětec do protějšího rohu, přesně tak hluboko jako u prvního, a táhněte ho ke středu, aby se poloviny spojily v jediný plynulý oblouk. Bílou vyplňte až k hraně a lehce přejeďte přes volný okraj. Bílou držte tenkou; pokud není dost bílá, nechte to na další vrstvu. Na malíčku se bílá s nehtem zmenšuje, ale okem musí hloubka odpovídat ostatním nehtům.",
        image: { src: img("ve-nua-con-lai-cua-duong-cuoi-french"), alt: "Tenký štětec dokončuje druhou polovinu bílé špičky, obě poloviny se uprostřed setkávají ve vyvážené smile line nad růžovou bází", caption: "Dvě poloviny namalované ze dvou rohů se uprostřed setkávají jako zrcadlové obrazy." },
      },
      {
        name: "Smile line vyčistěte před vytvrzením",
        text: "Namočte malý plochý štětec do cleaneru a osušte ho na ručníku skoro do sucha, jen lehce vlhký. Veďte ho po vnitřní hraně bílé, aby se smile line oříznula ostře a rovně, a štětec po každém tahu otřete. Pokud je štětec příliš mokrý, cleaner nechá bílou vytéct.",
        image: { src: img("lam-sach-duong-cuoi-bang-co-det"), alt: "Malý šikmý plochý štětec klouže po vnitřní hraně bílé špičky na french nehtu a zaostřuje smile line" },
      },
      {
        name: "Opravte případný nerovný nehet a vytvrďte",
        text: "Pokud nehet vyšel nesouměrně, opravte ho hned: setřete z něj bílou cleanerem na štětci a namalujte ji znovu. Nikdy nevytvrzujte křivý nehet s úmyslem opravit ho později. Natřete několik nehtů a vytvrďte je, ne celou ruku najednou, a během malování držte ruku klientky daleko od lampy. Vytvrzujte po celou dobu; pokud má být bílá bělejší, přidejte jednu další tenkou vrstvu podél stejné linie, vyčistěte a vytvrďte znovu.",
      },
      {
        name: "Naneste top coat a zkontrolujte všech deset nehtů",
        text: "Překryjte celý nehet top coatem, přejeďte přes volný okraj a vytvrzujte po celou dobu. Pokud top coat zanechává lepivou vrstvu, setřete ji. Potom požádejte klientku, aby položila ruce naplocho, a podívejte se shora: je hloubka stejná, jsou oba rohy vyvážené? Nehet, který se liší, opravte, než klientka odejde.",
      },
      {
        name: "Ombré: naneste bázi a položte bílou na špičku",
        text: "Příprava a báze přesně jako u frenchu. Naneste velmi tenkou vrstvu růžové nebo nude a vytvrďte ji. Bílou položte jen asi na přední třetinu nehtu v tenké vrstvě; zatím nemusí vypadat hezky. Bílou nepřibližujte k nehtové kůžičce, protože ji prostínování posune ještě výš.",
        image: { src: img("dat-gel-trang-o-dau-mong-lam-ombre"), alt: "Detail nehtu s růžovou bází, na přední třetině je čerstvě položený pruh bílého gelu, jeho vnitřní hrana je zatím rovná a neprostínovaná", caption: "Před prostínováním leží bílá jen asi na přední třetině nehtu." },
      },
      {
        name: "Prostínujte nehet po nehtu",
        text: "Čistým, skoro suchým plochým štětcem začněte tam, kde se bílá setkává s růžovou, a velmi krátkými, velmi lehkými tahy táhněte směrem k nehtové kůžičce. Nebo malou houbičkou mnohokrát lehce poklepávejte přes přechod barev. Tak či tak pracujte nehet po nehtu a vytvrďte ho, hned jak je prostínovaný, aby se barva nestihla vrátit do pruhu.",
        image: { src: img("tan-mau-ombre-bang-co-det"), alt: "Malý plochý štětec v ruce v černé rukavici táhne krátké tahy od bílé špičky směrem k nehtové kůžičce přes růžovou bázi" },
      },
      {
        name: "Vytvrďte, zkontrolujte a v případě potřeby přidejte tenkou vrstvu",
        text: "Po vytvrzení zkontrolujte, zda je přechod barev jemný a špička dost bílá. Pokud ne, přidejte další tenkou vrstvu, bílou položte o něco níž než minule, prostínujte a vytvrďte. Dvě až tři tenké vrstvy obvykle vypadají krásně. Pruh nebo šmouhy znamenají, že vrstva byla příliš silná nebo nedostatečně prostínovaná.",
      },
      {
        name: "Top coat, olejíček na nehtovou kůžičku a úklid",
        text: "Naneste top coat, vytvrzujte po celou dobu a dokončete olejíčkem kolem nehtů. Znovu zkontrolujte všech deset nehtů: přechod barev musí na každém vypadat stejně. Až klientka odejde, použité houbičky, vatu a pilníky vložte do koše s víkem, kovové nástroje pošlete k čištění a sterilizaci, štětce otřete a lahvičky s gelem pevně zavřete.",
      },
    ],
  },
  faq: [
    {
      q: "Kde začít malovat špičky french manikúry?",
      a: "Začněte v jednom rohu špičky a veďte štětec po oblouku ke středu. Potom přiložte štětec do protějšího rohu ve stejné hloubce a táhněte ho ke středu, aby se poloviny setkaly. Díky práci z obou rohů ke středu jsou obě poloviny smile line navzájem zrcadlové.",
    },
    {
      q: "Jak dosáhnout ostré smile line u french manikúry?",
      a: "Smile line vyčistěte před vytvrzením, dokud je gel ještě měkký. Namočte malý plochý štětec do cleaneru, osušte ho na ručníku skoro do sucha, veďte ho po vnitřní hraně bílé a po každém tahu ho otřete. Příliš mokrý štětec nechá bílou vytéct.",
    },
    {
      q: "Jak opravit křivou špičku french manikúry?",
      a: "Opravte ji před vytvrzením: setřete z nehtu bílou cleanerem na štětci a namalujte ji znovu. Vytvrzený gel se musí odbrousit, což zabere čas a ztenčí bázi, proto nikdy nevytvrzujte křivý nehet s úmyslem opravit ho později.",
    },
    {
      q: "Kolik vrstev bílé potřebuje ombré?",
      a: "Obvykle dvě až tři tenké vrstvy. Pokaždé položte bílou na špičku, prostínujte ji směrem nahoru a vytvrďte; každá další vrstva leží o něco níž než předchozí. Doba vytvrzování se řídí pokyny výrobce gelu.",
    },
    {
      q: "Proč mám na ombré nehtech bílý pruh?",
      a: "Bílá je příliš silná nebo nebyla prostínovaná dostatečně postupně. Dobré ombré vzniká z tenké bílé a z několika lehkých kol prostínování. Pracujte nehet po nehtu a vytvrzujte hned po prostínování, aby se barva nestihla vrátit do pruhu.",
    },
    {
      q: "Je lepší prostínovat ombré nehty štětcem, nebo houbičkou?",
      a: "Obojí funguje. Čistý, skoro suchý plochý štětec táhne krátké, lehké tahy směrem k nehtové kůžičce a je třeba ho často otírat. Houbička se lehce a mnohokrát přikládá přes přechod barev a každá klientka dostane novou, která se potom vyhodí.",
    },
  ],
  related: ["french-ombre-hieu-dung", "son-gel", "dua-form-mong", "builder-gel"],
};

export default article;
