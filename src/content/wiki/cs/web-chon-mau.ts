import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-chon-mau/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "sablony-webovych-stranek-zdarma",
  lesson: "web-chon-mau",
  category: "website",
  title: "Šablony webových stránek zdarma: vlastní web za 5 minut, návod krok za krokem v mobilu",
  metaTitle: "Šablony webových stránek zdarma: vlastní web za 5 minut",
  metaDescription:
    "Jak vybrat šablonu webových stránek zdarma od VaraaAi: filtr podle oboru, živá ukázka, „Use this template“, jméno a e-mail. Web běží hned, bez kódování.",
  keyword: "šablony webových stránek zdarma",
  keywords: [
    "šablona webu pro nehtové studio",
    "šablona webu pro spa s rezervací",
    "web zdarma v mobilu",
    "šablona webu pro malý obchod",
    "web bez programování",
    "jak vybrat design webu pro malou firmu",
  ],
  excerpt: "Otevřete knihovnu šablon, vyberte obor, vyzkoušejte živou ukázku, klepněte na „Use this template“ a zadejte název firmy a e-mail. Web se spustí hned a získáte 30 dní zkušební verze Pro.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-mau-lam-dep-aurelia-tren-may-tinh", 1200, 675),
    alt: "Úvodní stránka šablony webu Aurelia Beauty na notebooku s elegantní fotkou salonu, názvem salonu a tlačítkem pro rezervaci",
  },
  takeaways: [
    "Knihovna na stránce [Website](/website) obsahuje asi 50 šablon, seřazených podle oboru a podle trhu: **Vietnam** nebo **Europe**.",
    "Každá šablona je funkční web: klepněte na **„View website“** a vyzkoušejte si rezervaci, služby, obchod i nabídky stejně jako skutečný zákazník.",
    "Klepněte na **„Use this template“**, zadejte název salonu, e-mail a heslo. Web vznikne okamžitě a místo názvu šablony na něm bude váš.",
    "Web je **navždy zdarma**. Nové weby dostanou 30 dní zkušební verze Pro, bez platební karty.",
    "Potom měníte texty, fotky, služby a ceny přímo v mobilu, bez kódu.",
  ],
  intro: [
    "Šablony webových stránek zdarma řeší problém, který má spousta majitelů malých firem: potřebují web, kde zákazníci uvidí služby a mohou si rezervovat termín, ale odkládají ho, protože webdesignér stojí peníze a každá změna ceny znamená někoho prosit o pomoc. U VaraaAi vyberete šablonu, která už má vyplněné texty, fotky, služby i produkty, a změníte jen to, co patří vaší firmě.",
    "Tento návod prochází každý krok od otevření knihovny šablon až po chvíli, kdy je web v provozu, se snímky obrazovky z mobilu. Celý postup zabere asi 5 minut.",
  ],
  sections: [
    {
      id: "co-je-sablona-webu-a-cim-se-lisi-od-tvorby-od-nuly",
      title: "Co je šablona webu a čím se liší od tvorby od nuly",
      blocks: [
        { p: "Šablona webu u VaraaAi je kompletní ukázková firma: úvodní stránka, seznam služeb s cenami a délkou, fotky prostoru, tým, recenze, obchod s produkty, stránka s nabídkami a tlačítko rezervace. Když šablonu použijete, všechno se zkopíruje do vašeho účtu a název šablony se změní na název firmy, který zadáte." },
        { p: "Při tvorbě od nuly musíte naplánovat rozvržení, sehnat fotky, napsat každý řádek úvodu a zadat služby jednu po druhé. Se šablonou začnete u webu, který už dobře vypadá a funguje, a upravujete ho postupně. Většině majitelů stačí změnit název, pár fotek, ceny služeb a telefonní číslo a odkaz už mohou poslat zákazníkům." },
        {
          table: {
            head: ["", "Tvorba od nuly", "Použití šablony webu"],
            rows: [
              ["Doba do spuštění webu", "Několik dní až několik týdnů", "Asi 5 minut"],
              ["Fotky a texty", "Hledáte a píšete je sami", "Už tam jsou, postupně je nahradíte vlastními"],
              ["Online rezervace", "Musíte přidat další nástroj", "Součást šablony"],
              ["Obchod, nabídky, recenze", "Často za příplatek", "Součást, zdarma"],
              ["Pozdější změny", "Žádáte webdesignéra", "Upravíte si je sami v mobilu"],
            ],
          },
        },
        { note: "Šablona webu není náčrt k prohlížení. Každá šablona je funkční web, takže to, co vidíte po klepnutí na „View website“, uvidí přesně takto i vaši zákazníci.", kind: "info", title: "Vyzkoušet znamená použít" },
      ],
    },
    {
      id: "otevrete-knihovnu-sablon-webu-a-vyberte-trh",
      title: "Otevřete knihovnu šablon webu a vyberte trh",
      blocks: [
        { p: "Otevřete na varaaai.com stránku [Website](/website) a sjeďte dolů k části **„Website templates“**. Nahoře jsou dvě tlačítka: **„Vietnam“** a **„Europe“**. Šablony pro Vietnam mají ceny ve vietnamských dongech a text ve vietnamštině. Šablony pro Evropu mají ceny v eurech a text v angličtině nebo finštině." },
        { img: { ...img("thu-vien-mau-website"), alt: "Knihovna šablon webu v mobilu se dvěma tlačítky trhu, tlačítkem All a třemi skupinami oborů (vietnamská verze)", caption: "Knihovna šablon: nahoře vyberete trh, pak filtrujete podle skupiny oborů." } },
        { p: "Stránka vybere trh podle vaší polohy, ale můžete ho kdykoli přepnout. Pokud podnikáte v Evropě, zvolte evropské šablony, aby ceny a text seděly hned od začátku a museli jste upravovat méně." },
      ],
    },
    {
      id: "filtrujte-sablony-podle-oboru-krasa-gastro-sluzby-reality",
      title: "Filtrujte šablony podle oboru: krása, gastro, služby, reality",
      blocks: [
        { p: "Pod dvěma tlačítky trhu jsou filtry. **„All“** ukáže všechny šablony seskupené podle oboru. Zbylá tři tlačítka otevřou podrobný seznam oborů:" },
        {
          ul: [
            "**Beauty & Health**: nehty, vlasy, řasy, spa, estetické kliniky, zdravotní péče, posilovny, péče o zvířata.",
            "**Food & Leisure**: restaurace, kavárny, karaoke, sportovní hřiště, workshopy, fotografování, móda a svatební oblečení.",
            "**Services & Education**: studium v zahraničí a poradenství, jazykové školy, opravy aut a telefonů, služby pro domácnost, realitní a bytové kanceláře.",
          ],
        },
        { img: { ...img("loc-mau-theo-nganh"), alt: "Otevřená nabídka Services and Education se seznamem oborů, například poradenství, vzdělávání, auto, služby pro domácnost a realitní kanceláře, s počtem šablon", caption: "U každého oboru je vpravo počet šablon. Obory bez šablony mají nápis „Coming soon“." } },
        { p: "Obor, který zatím nemá vlastní šablonu, je označen **„Coming soon“**. Než se objeví, vyberte podobnou šablonu a upravte texty, fotky a služby. Například head spa může použít šablonu spa a opravna klimatizací šablonu služeb pro domácnost." },
      ],
    },
    {
      id: "pred-vyberem-si-vyzkousejte-zivou-ukazku",
      title: "Před výběrem si vyzkoušejte živou ukázku",
      blocks: [
        { p: "Každá karta šablony má obrázek úvodní stránky v rámečku prohlížeče a tři tlačítka. **„View website“** otevře ukázkový web v nové záložce. Vše si můžete vyzkoušet jako skutečný zákazník: prohlédnout služby, vybrat čas rezervace, přidat produkt do košíku, otevřít stránku s nabídkami. Objednávky a rezervace v šabloně jsou zkušební data, takže nikoho nerušíte." },
        { p: "**„See details“** otevře stránku s popisem šablony: snímky stránek, pro jaké firmy se šablona hodí, jaké stránky obsahuje a recenze od lidí, kteří si ji prohlédli. Na této stránce je také velké tlačítko **„View live demo“** a tlačítko **„Use this template“**." },
        { img: { ...img("trang-mo-ta-mau-website"), alt: "Stránka s popisem šablony Flutter Lash Studio s webem zobrazeným na telefonu a notebooku, pruhem ukázkových snímků a tlačítkem živé ukázky", caption: "Detail šablony: snímky stránek, tlačítko pro živou ukázku a tlačítko pro použití šablony." } },
        { note: "Otevřete si šablonu ve vlastním telefonu. Většina zákazníků si weby prohlíží a rezervuje v mobilu, takže vám sedí šablona, která v telefonu dobře vypadá a snadno se na ní klepe.", kind: "tip", title: "Podívejte se na ni v telefonu" },
      ],
    },
    {
      id: "klepnete-na-use-this-template-a-vytvorte-si-web",
      title: "Klepněte na „Use this template“ a vytvořte si web",
      blocks: [
        { p: "Když najdete šablonu, která se vám líbí, klepněte na **„Use this template“**. Ze spodní části obrazovky vyjede malý panel s těmito poli:" },
        {
          ul: [
            "**Salon name** (Název salonu): název, který nahradí název šablony všude na webu, například Lily Nail & Spa.",
            "**Email** (E-mail) a **Password (at least 8 characters)** (Heslo, nejméně 8 znaků): tím vytvoříte účet pro správu webu. Pokud už máte firmu u VaraaAi a jste přihlášeni, panel se na jméno, e-mail ani heslo neptá: šablona se použije na firmu, kterou už máte.",
            "**Gift code (if you have one)**: kód z reklamy VaraaAi, který vám dá plán Pro zdarma na delší dobu. Pokud kód nemáte, nechte pole prázdné.",
          ],
        },
        { img: { ...img("bang-dung-mau-website"), alt: "Panel pro použití šablony Aurelia Beauty Lounge s poli pro název salonu, e-mail, heslo, dárkový kód a tlačítkem pro vytvoření", caption: "Jen čtyři pole. Dárkový kód nechte prázdný, pokud ho nemáte." } },
        { p: "Klepněte na **„Create my website“**. Za pár sekund se ocitnete přímo na novém webu. Všechny služby, fotky, produkty a nabídky ze šablony jsou zkopírované a mají název vaší firmy. Nahoře je lišta pro majitele s tlačítkem **„Edit website“**, kterou vidíte jen vy." },
      ],
    },
    {
      id: "jak-moc-jsou-sablony-webovych-stranek-zdarma-a-co-pridava-pr",
      title: "Jak moc jsou šablony webových stránek zdarma a co přidává Pro",
      blocks: [
        { p: "Web je zdarma navždy, bez časového omezení a bez platební karty. Plán Free už obsahuje všechno, co firma potřebuje k přijímání zákazníků:" },
        {
          table: {
            head: ["Plán Free", "Pro přidává"],
            rows: [
              ["Web o 7 stránkách, neomezené online rezervace", "AI chat, který odpovídá zákazníkům 24 hodin denně"],
              ["Obchod s produkty a dárkové poukazy", "E-mailový marketing pro vybrané skupiny zákazníků"],
              ["Služby, fotky, nabídky, recenze, fanouškovská stránka", "Affiliate odkazy s provizí"],
              ["Rezervace, zákazníci, personál a příjmy", "Vlastní doménu, například vasesalon.cz"],
              ["Řádek „Free website by VaraaAi“ dole na stránce", "Bez řádku VaraaAi"],
            ],
          },
        },
        { p: "Nové weby dostanou 30 dní zkušební verze Pro. Po 30 dnech web dál běží na plánu Free a vaše rezervace i všechny úpravy zůstanou beze změny. Měsíční a roční ceny Pro najdete v části **„Pricing“** na stránce [Website](/website)." },
      ],
    },
    {
      id: "co-udelat-hned-po-spusteni-webu",
      title: "Co udělat hned po spuštění webu",
      blocks: [
        { p: "Web běží, ale pořád má fotky a ceny ze šablony. Udělejte těchto pět věcí postupně. Každá zabere pár minut:" },
        {
          ol: [
            "Změňte **logo, telefonní číslo, adresu a otevírací dobu**, aby vám zákazníci mohli zavolat a našli správné místo.",
            "Změňte **cenu a délku každé služby** a smažte služby, které nenabízíte.",
            "Nahraďte **úvodní fotku** skutečnou fotkou své firmy. Nejlépe vypadají světlé, ostré fotky na šířku.",
            "Přepište **nadpis a úvod** na úvodní stránce vlastními slovy.",
            "**Udělejte zkušební rezervaci** z jiného telefonu, abyste měli jistotu, že všechno funguje, a pak pošlete odkaz zákazníkům.",
          ],
        },
        { p: "Klepněte na **„Edit website“** v liště majitele a každý text a fotka, které můžete změnit, dostanou zlaté orámování. Klepnutím na ně je upravíte. Změna rozvržení, barevné sady a částí úvodní stránky je podrobně popsána v návodu na [tvorbu webu salonu](lesson:website-salon). Funkce, které mají všechny šablony, najdete v návodu na [funkce šablony webu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Postup vytvoření webu z hotové šablony",
    lead: "Zvládnete to v telefonu i v počítači. Zabere to asi 5 minut.",
    supplies: ["Název vaší firmy", "E-mailová adresa, kterou často kontrolujete", "Dárkový kód, pokud ho máte"],
    steps: [
      { name: "Otevřete knihovnu šablon", text: "Otevřete varaaai.com/website a sjeďte dolů k části „Website templates“." },
      { name: "Vyberte trh", text: "Klepněte na „Vietnam“, pokud podnikáte ve Vietnamu, nebo na „Europe“, pokud v Evropě." },
      { name: "Filtrujte podle oboru", text: "Otevřete skupinu oborů a vyberte ten svůj, nebo nechte „All“ a prohlédněte si všechno." },
      { name: "Vyzkoušejte živou ukázku", text: "Klepnutím na „View website“ si šablonu vyzkoušíte jako skutečný zákazník, klepnutím na „See details“ si prohlédnete snímky stránek." },
      { name: "Klepněte na „Use this template“", text: "Zadejte název salonu, e-mail, heslo a případně dárkový kód." },
      { name: "Klepněte na „Create my website“", text: "Web se otevře hned. Klepnutím na „Edit website“ změníte texty, fotky a ceny." },
    ],
  },
  faq: [
    { q: "Jsou šablony webových stránek opravdu zdarma?", a: "Ano. Web, online rezervace, obchod, dárkové poukazy i vedení firmy jsou zdarma bez časového omezení. Placený plán Pro jen přidává AI chat, e-mailový marketing, affiliate odkazy, vlastní doménu a odstraňuje řádek VaraaAi." },
    { q: "S počítači si moc nerozumím. Zvládnu to bez cizí pomoci?", a: "Ano. Šablona už má texty, fotky a služby. Stačí klepnout na cokoli se zlatým orámováním a změnit to přímo v telefonu. Pokud budete potřebovat pomoc, napište VaraaAi." },
    { q: "Mohu po vytvoření webu přejít na jinou šablonu?", a: "Fotky, texty, barevnou sadu i rozvržení úvodní stránky můžete změnit kdykoli. Pokud chcete začít znovu s úplně jinou šablonou, napište VaraaAi a ukážeme vám, jak na to, aniž byste přišli o rezervace a zákazníky." },
    { q: "Jakou adresu bude web mít?", a: "V plánu Free běží na adrese varaaai.com/site/vas-salon. V plánu Pro můžete použít vlastní doménu, například vasesalon.cz." },
    { q: "Co když můj obor zatím šablonu nemá?", a: "Vyberte nejbližší šablonu a upravte texty, fotky a služby. Obor označený „Coming soon“ je takový, pro který VaraaAi vlastní šablonu připravuje." },
    { q: "Může firma ve Vietnamu použít evropskou šablonu?", a: "Ano, ale ceny v šabloně jsou v eurech a text je v angličtině nebo finštině, takže budete mít víc k úpravě. S vietnamskou šablonou to půjde rychleji." },
  ],
  related: ["web-tinh-nang", "website-salon", "web-moi-gioi"],
};

export default article;
