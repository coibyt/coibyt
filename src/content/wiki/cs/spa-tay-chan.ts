import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-tay-chan/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "spa-pedikura-postup",
  lesson: "spa-tay-chan",
  category: "spa",
  title: "Spa pedikúra: postup ve 14 krocích s koupelí, peelingem, masáží a parafínem na ruce",
  metaTitle: "Spa pedikúra: postup ve 14 krocích s parafínem na ruce",
  metaDescription:
    "Spa pedikúra a manikúra krok za krokem: vanička s fólií, koupel, peeling, nehtová kůžička, paty, masáž nohou, maska, masáž rukou, parafín a úklid vaničky.",
  keyword: "spa pedikúra postup",
  keywords: [
    "spa pedikúra",
    "parafínový zábal rukou",
    "jak masírovat nohy",
    "masáž rukou postup",
    "jak zbrousit zrohovatělé paty",
    "jak dlouho namáčet nohy",
  ],
  excerpt: "Spa ošetření nohou a navazující ošetření rukou s parafínem, krok za krokem a bez laku. S čísly, která si zapamatovat, a šesti častými chybami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-cham-soc-tay-cho-khach-ben-cua-so"),
    alt: "Terapeutka sedí u malého stolku u obloukového okna a drží za ruku klientku v bílém županu, která sedí v křesle, bosé nohy na kamenné podlaze",
  },
  takeaways: [
    "Celé ošetření obvykle trvá **45 minut až hodinu**, podle ošetření v salonu, a bez laku.",
    "Nová vložka ve vaničce na nohy; kovové pedikúrní nástroje stále zavřené ve sterilizačním sáčku, otevřené před klientkou; nový jednorázový pilník a leštička pro každou klientku.",
    "Nohy namáčejte asi pět až deset minut v teplé vodě, kterou jste vyzkoušeli na vlastním zápěstí. Dobře je osušte, i mezi prsty.",
    "Paty: **brousit málo, často kontrolovat**. Stačí hladké, žádné čepelky, a pokud klientka cítí štípání, zašli jste moc daleko.",
    "Parafín patří do samostatné nádoby, nanáší se štětcem a nechá se asi deset minut působit podle výrobce. Pokud je klientce příliš horký, přestaňte a ihned ho sundejte.",
  ],
  intro: [
    "Spa pedikúra, jejíž postup se tu učíte, má dvě poloviny: ošetření nohou a pak ošetření rukou s parafínem. Žádná část nezahrnuje lak. Celé ošetření obvykle trvá asi čtyřicet pět minut až hodinu, podle ošetření ve vašem salonu, a obě poloviny se překrývají: zatímco nohy klientky odpočívají pod maskou, přejdete na její ruce.",
    "Tento článek vychází z lekce VaraaAi Academy „Spa ošetření rukou a nohou krok za krokem“ v kurzu Spa a péče o pleť. Na konci zvládnete provést celé ošetření ve čtrnácti krocích, od nasazení vložky do vaničky až po vydrhnutí vaničky po odchodu klientky. Časování a přípravky se řídí ošetřením ve vašem salonu a pokyny výrobce.",
  ],
  sections: [
    {
      id: "nez-klientka-vlozi-nohy-do-vanicky",
      title: "Než klientka vloží nohy do vaničky",
      blocks: [
        { p: "Než napustíte vodu, udělají se tři věci: ve vaničce je nová vložka, nástroje jsou připravené a zeptali jste se klientky na zdraví. Otázka na cukrovku a krevní oběh určuje celé ošetření, protože u těchto klientek musí být voda jen vlažná, koupel kratší a žádný horký parafín." },
        { p: "Dvě malé otázky navíc dělají ošetření příjemnější: jakou vůni má ráda a zda si chce povídat, nebo odpočívat." },
        { note: "Kovové pedikúrní nástroje otevřete ze sterilizačního sáčku přímo před klientkou. Když to vidí, uklidní ji to a nemusíte nic vysvětlovat.", kind: "tip", title: "Z praxe" },
        { p: "Proč se i vanička s vložkou musí vydrhnout, jaké příznaky na nohou znamenají žádné ošetření a jak pečovat o klientky s cukrovkou, vysvětluje článek [Co je spa pedikúra](lesson:spa-tay-chan-hieu-dung)." },
      ],
    },
    {
      id: "cisla-k-zapamatovani-jak-dlouho-namacet-a-jak-dlouho-nechat",
      title: "Čísla k zapamatování: jak dlouho namáčet a jak dlouho nechat parafín",
      blocks: [
        {
          table: {
            head: ["Krok", "Čas", "Poznámka"],
            rows: [
              ["Celé ošetření", "Asi 45 minut až hodina", "Podle ošetření v salonu"],
              ["Koupel nohou", "Asi 5–10 minut", "Podle ošetření; teplá, ne horká voda"],
              ["Maska na nohy", "Asi 10 minut", "Podle výrobce"],
              ["Namáčení konečků prstů", "Několik minut", "Miska s teplou vodou"],
              ["Parafín na rukou", "Asi 10 minut", "Podle výrobce; pokud je horký, ihned přestat"],
            ],
          },
        },
        { p: "Toto jsou obvyklé hodnoty z lekce. Správné hodnoty pro váš salon jsou v ošetření vašeho salonu a na etiketách přípravků." },
      ],
    },
    {
      id: "sest-castych-chyb-pri-spa-pedikure-a-manikure",
      title: "Šest častých chyb při spa pedikúře a manikúře",
      blocks: [
        {
          table: {
            head: ["Chyba", "Co dělat místo toho"],
            rows: [
              ["Příliš horká voda na namáčení", "Teplá voda, nejdřív vyzkoušená na vlastním zápěstí"],
              ["Příliš dlouhé namáčení", "Asi pět až deset minut, podle ošetření"],
              ["Broušení pat, dokud klientka nepocítí štípání", "Pár lehkých tahů, zkontrolovat, přestat, když je hladko"],
              ["Řezání do živé kůže kolem nehtu", "Po změkčovači jen jemně odsunout"],
              ["Použití pilníku po předchozí klientce", "Pilníky a leštičky jsou na jedno použití: nová sada pro každou klientku"],
              ["Zapomenutí osušit mezi prsty", "Osušit mezi každým prstem, protože vlhká kůže tam je přesně to, co mají plísně rády"],
            ],
          },
        },
        { p: "Vyhněte se těmto šesti chybám a klientka bude mít pocit, že je ošetření čisté a bezpečné." },
      ],
    },
    {
      id: "cisteni-vanicky-a-nastroju-po-kazde-klientce-a-na-konci-dne",
      title: "Čištění vaničky a nástrojů po každé klientce a na konci dne",
      blocks: [
        { p: "Pořadí u vaničky se nemění: sundat vložku, vyčistit mýdlem a kartáčem, opláchnout, pak dezinfikovat po celou dobu expozice uvedenou na etiketě. Kovové nástroje se vyčistí a pak sterilizují podle postupu z lekce [Nástroje po každé klientce](lesson:ve-sinh-dung-cu). Na konci dne čistěte důkladněji, zvlášť vířivou vaničku, podle pokynů výrobce." },
        { note: "Hygienická pravidla zde vycházejí jako příklad z [pokynů města Helsinky](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf), podle kterých se pedikúrní nástroje vždy sterilizují a ukládají odděleně. Pravidla se v jednotlivých zemích liší. Žádné čepelky, pokud nemáte školení a nesmíte je používat. Tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Pravidla se podle místa liší" },
      ],
    },
    {
      id: "rady-pro-klientku-a-poznamky-pro-priste",
      title: "Rady pro klientku a poznámky pro příště",
      blocks: [
        {
          ul: [
            "Ruce a nohy každý den hydratujte.",
            "Hluboké nebo bolestivé praskliny na patách nebo zarostlý nehet: navštívit podologa.",
          ],
        },
        { p: "Ve VaraaAi si do interních poznámek u klientky v [seznamu klientů](lesson:khach-hang) zapíšete, jak pleť vypadala, jaký tlak má ráda a které přípravky jste použili. Když [přidáte službu](lesson:dich-vu) na rezervační stránku, nastavte délku tak, aby zbyl čas na vydrhnutí vaničky po odchodu klientky." },
      ],
    },
  ],
  howTo: {
    title: "Spa pedikúra a manikúra: kroky popořadě",
    id: "spa-pedikura-a-manikura-kroky-poporade",
    after: "nez-klientka-vlozi-nohy-do-vanicky",
    lead: "Čtrnáct kroků odpovídá pořadí videa v lekci: nejdřív nohy, ruce, zatímco nohy odpočívají pod maskou, a pak se dokončí obojí.",
    supplies: [
      "Vanička na nohy a jednorázové vložky; malá miska na namáčení konečků prstů",
      "Kovové pedikúrní nástroje, sterilizované a stále v zalepeném sáčku",
      "Jednorázové pilníky a leštičky a struhadlo na paty",
      "Jemný peeling, změkčovač nehtové kůžičky, masážní krém, hydratační krém",
      "Maska na nohy, tenká fólie a teplé ručníky, pokud je ošetření zahrnuje",
      "Parafín, samostatná nádoba, štětec, tenké plastové sáčky a froté rukavice",
      "Rukavice, čisté ručníky, polštářek",
    ],
    steps: [
      {
        name: "Připravte křeslo, vaničku a nástroje",
        text: "Vydezinfikujte křeslo, stolek a polštářek a pak do vaničky na nohy založte novou vložku. Kovové pedikúrní nástroje musí být už sterilizované, stále v zalepeném sáčku, a otevírají se před klientkou. Pilníky a leštičky jsou na jedno použití: nová sada pro každou klientku.",
      },
      {
        name: "Zeptejte se klientky a napusťte vodu",
        text: "Zeptejte se, zda nemá cukrovku, špatný krevní oběh, alergie nebo nějaké rány; zeptejte se také, jakou vůni má ráda a zda si chce povídat, nebo odpočívat. Do vaničky s vložkou napusťte teplou vodu a vyzkoušejte ji na vlastním zápěstí: teplá, příjemná, ne horká. U klientky s cukrovkou postupujte ještě opatrněji.",
      },
      {
        name: "Prohlédněte nohy, pak je namočte",
        text: "Umyjte si ruce a nasaďte rukavice. Pozorně si prohlédněte nohy, chodidla a prostory mezi prsty. Olupující se nebo popraskaná kůže mezi prsty, silné zbarvené nehty nebo rána znamenají, že tu oblast necháte být a doporučíte lékaře. Pokud je všechno v pořádku, pozvěte klientku, aby vložila nohy do vaničky a namáčela je asi pět až deset minut, podle ošetření.",
        image: { src: img("ngam-chan-trong-bon-lot-tui-nuoc-am"), alt: "Dvě nohy klientky se namáčejí v bílé porcelánové vaničce s průhlednou vložkou, v teplé vodě plave pár bílých plátků, vanička stojí na bílém ručníku", caption: "Vanička s vložkou, teplá voda, asi pět až deset minut." },
      },
      {
        name: "Udělejte peeling nohou",
        text: "Zvedněte jednu nohu na ručník. Jemnými kruhy vmasírujte peeling od prstů přes nárt ke kotníku, s větší pozorností na patu. Používejte jen jemný peeling, například cukrový nebo z jemné soli, protože velká ostrá zrnka kůži snadno poškrábou; vyhněte se porušené kůži. Opláchněte ve vaničce, osušte a pak udělejte druhou nohu.",
        image: { src: img("tay-da-chet-ban-chan-xoa-vong-nhe"), alt: "Terapeutka v černých rukavicích podpírá klientce nohu na bílém ručníku a vmasírovává peeling do nártu, vedle ní kelímek s přípravkem" },
      },
      {
        name: "Pečujte o nehtovou kůžičku na nohou",
        text: "Nohy osušte, i mezi prsty. Naneste změkčovač nehtové kůžičky, počkejte podle výrobce a pak jemně odsuňte sterilizovaným zatlačovačem. Nikdy neřežte živou kůži. Pokud jsou nehty dlouhé, zastřihněte je rovně a rohy lehce zjemněte pilníkem, jak je popsáno v článku [Jak provést manikúru a pedikúru](lesson:cham-soc-mong-co-ban).",
      },
      {
        name: "Vyhlaďte paty",
        text: "Struhadlo na paty používejte lehce a rovnoměrně, podle pokynů výrobce. Udělejte pár tahů, zkontrolujte kůži a pokračujte jen v případě potřeby: brousit málo, často kontrolovat. Stačí hladké; není třeba odstranit všechnu mozolnatou kůži a žádné čepelky. Pokud klientka cítí štípání, zašli jste moc daleko.",
        image: { src: img("cha-got-chan-bang-ban-cha-nhe-tay"), alt: "Ruka v černé rukavici přidržuje struhadlo na patě klientky, zatímco druhá ruka podpírá nohu na krémovém ručníku", caption: "Brousit lehce a rovnoměrně, po několika tazích zastavit a zkontrolovat." },
      },
      {
        name: "Namasírujte nohy",
        text: "Naneste masážní krém. Dlouhými tahy hlaďte od prstů ke kotníku a lýtku, směrem k srdci. Palci dělejte malé kruhy po chodidle a pak jemně pohlaďte každý prst. Zeptejte se, zda je tlak správný, a nikdy netlačte na křečové žíly. Každou nohu zakončete několika dlouhými tahy se zpomalováním a zabalte ji do teplého ručníku, aby klientce nebyla zima.",
        image: { src: img("massage-ban-chan-vuot-ve-phia-tim"), alt: "Dvě ruce v černých rukavicích přidržují nohu klientky položenou na krémovém ručníku, jedna na nártu a druhá pod patou, uprostřed tahu" },
      },
      {
        name: "Naneste masku na nohy, pokud ji ošetření zahrnuje",
        text: "Naneste vrstvu masky, nohy obalte tenkou fólií a pak je zabalte do teplých ručníků, asi na deset minut podle výrobce. Zatímco si klientka odpočívá, přejděte na její ruce.",
        image: { src: img("u-mat-na-chan-boc-mang-va-khan-am"), alt: "Obě nohy klientky jsou obalené tenkou průhlednou fólií a terapeutka obtáčí každou nohu opřenou na polštářku teplým bílým ručníkem", caption: "Tenká fólie a teplé ručníky; nohy odpočívají, zatímco pracujete na rukou." },
      },
      {
        name: "Namočte a ošetřete peelingem ruce",
        text: "Namočte konečky prstů na několik minut do misky s teplou vodou a pak je osušte. Peeling dělejte jemněji než na nohou, protože kůže rukou je tenčí. Pak jemně odsuňte nehtovou kůžičku, jako u nohou.",
        image: { src: img("ngam-dau-ngon-tay-trong-bat-nuoc-am"), alt: "Konečky prstů klientky se namáčejí v malé bílé porcelánové misce s teplou vodou na kamenném stolku, druhou ruku má na krémovém ručníku, terapeutka sedí naproti" },
      },
      {
        name: "Namasírujte ruce",
        text: "Sundejte si rukavice a umyjte si ruce. Hřbet ruky hlaďte oběma palci od kloubů směrem k zápěstí. Jemně krouživě masírujte dlaň a pak hlaďte po každém prstu od kořene ke špičce. Středně silný tlak, pomalu a rovnoměrně. Zakončete několika dlouhými tahy od hřbetu ruky přes předloktí a zpomalujte.",
        image: { src: img("massage-mu-ban-tay-bang-hai-ngon-cai"), alt: "Terapeutka drží klientce ruku na krémovém ručníku oběma rukama, oba palce hladí hřbet ruky, klientka za ní odpočívá" },
      },
      {
        name: "Naneste parafín štětcem a nechte ruce odpočívat",
        text: "Teplotu zkontrolujte podle výrobce a pak ji vyzkoušejte na vlastním zápěstí; používejte jen na neporušenou kůži. Parafín odeberte do samostatné nádoby a ruku klientky nikdy nenamáčejte do společného ohřívače. Naneste štětcem několik vrstev na hřbet a dlaň ruky, přikryjte tenkým sáčkem, nasaďte froté rukavici a nechte asi deset minut, podle výrobce. Pokud je klientce příliš horký, přestaňte a ihned ho sundejte.",
        image: { src: img("u-paraffin-tay-boc-tui-va-bao-tay-bong"), alt: "Obě ruce klientky leží na krémovém ručníku, jedna v tenkém průhledném sáčku a druhá už v krémové froté rukavici, kterou terapeutka upravuje", caption: "Po parafínu přijde tenký sáček a pak froté rukavice, aby se udrželo teplo." },
      },
      {
        name: "Sundejte parafín a naneste hydratační krém",
        text: "Sundejte rukavici a parafín stáhněte vcelku. Použitý parafín se vyhazuje. Jemnými tahy naneste krém na ruce. Pak rozbalte nohy, otřete masku a naneste krém na nohy. Naposledy se podívejte na kůži rukou a nohou, zda není zarudlá nebo bolavá.",
        image: { src: img("boc-lop-paraffin-khoi-ban-tay"), alt: "Terapeutka stahuje vcelku mléčně bílou vrstvu parafínu z hřbetu ruky klientky, ruka spočívá na kamenném stolku" },
      },
      {
        name: "Poraďte a zapište poznámky",
        text: "Doporučte klientce, aby si ruce a nohy každý den hydratovala. Hluboké nebo bolestivé praskliny na patách nebo zarostlý nehet by měl vidět podolog. Do poznámek u klientky zapište, jak kůže vypadala, jaký tlak má ráda a které přípravky jste použili.",
      },
      {
        name: "Uklidťte",
        text: "Sundejte vložku, vaničku vyčistěte mýdlem a kartáčem, opláchněte a pak dezinfikujte po celou dobu expozice uvedenou na etiketě. Kovové nástroje se vyčistí a pak sterilizují. Ručníky patří do prádelního koše s víkem. Otřete křeslo a [umyjte si ruce](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Jaké jsou kroky spa pedikúry a manikúry?",
      a: "Nohy: připravit vaničku s vložkou, zeptat se klientky na zdraví, prohlédnout nohy, namočit, udělat peeling, ošetřit nehtovou kůžičku, vyhladit paty, namasírovat a podle ošetření nanést masku na nohy. Ruce: namočit konečky prstů, lehce udělat peeling, namasírovat a nanést parafín. Ošetření končí krémem, radami a úklidem a bez laku.",
    },
    {
      q: "Jak dlouho trvá spa pedikúra a manikúra?",
      a: "Obvykle asi čtyřicet pět minut až hodinu, podle ošetření v salonu. Nohy se v tom namáčejí asi pět až deset minut a maska na nohy i parafín na rukou trvají každý asi deset minut podle výrobce.",
    },
    {
      q: "Jak se dělá parafínový zábal rukou v salonu?",
      a: "Zkontrolujte teplotu podle výrobce a vyzkoušejte ji na vlastním zápěstí, jen na neporušenou kůži. Parafín odeberte do samostatné nádoby, naneste několik vrstev štětcem na hřbet a dlaň ruky, přikryjte tenkým sáčkem a froté rukavicí a nechte asi deset minut. Pak ho stáhněte vcelku, použitý parafín vyhoďte a naneste hydratační krém.",
    },
    {
      q: "Jak brousit paty, aby nebolely?",
      a: "Struhadlo na paty používejte lehce a rovnoměrně, po několika tazích, pak zastavte a zkontrolujte kůži. Stačí hladké paty; není třeba odstranit všechnu mozolnatou kůži a čepelky se nepoužívají. Pokud klientka cítí štípání, bylo broušení příliš silné.",
    },
    {
      q: "Jakým směrem se při masáži nohou hladí?",
      a: "Dlouhé tahy vedou od prstů ke kotníku a lýtku, směrem k srdci. Palci se dělají malé kruhy po chodidle a pak se jemně pohladí každý prst. Nikdy netlačte na křečové žíly a ptejte se klientky, zda je tlak správný.",
    },
    {
      q: "Proč se po koupeli musí osušit mezi prsty?",
      a: "Vlhká kůže mezi prsty je přesně to, co mají plísně rády. Po koupeli a po opláchnutí peelingu je třeba nohy důkladně osušit, mezi každým prstem, než přejdete k dalším krokům.",
    },
  ],
  related: ["spa-tay-chan-hieu-dung", "cham-soc-mong-co-ban", "spa-massage-body", "ve-sinh-dung-cu"],
};

export default article;
