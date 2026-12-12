import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-tao-kieu/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "french-crop-a-pansky-strih-na-stranu",
  lesson: "cat-nam-tao-kieu",
  category: "hair",
  title: "French crop a pánský střih na stranu: 12 kroků od přirozené pěšinky po matnou pastu",
  metaTitle: "French crop a pánský střih na stranu: 12 kroků",
  metaDescription:
    "French crop a střih na stranu krok za krokem: přirozená pěšinka, delší vršek vpředu, point cutting, vyholená pěšinka, foukání, ofina u cropu a styling.",
  keyword: "french crop",
  keywords: [
    "jak ostříhat french crop",
    "pánský střih na stranu krok za krokem",
    "jak ostříhat pánský střih s pěšinkou",
    "jak stylovat vlasy matnou pastou",
    "jak vyfoukat pánské vlasy",
    "jak najít přirozenou pěšinku",
    "jak oholit pěšinku",
  ],
  excerpt: "Dva oblíbené pánské účesy krok za krokem: střih na stranu s přirozenou pěšinkou a delší přední částí a French crop s krátkým strukturovaným vrškem a ofinou.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-chai-kieu-toc-side-part-cho-khach-nam"),
    alt: "Barber ve fialové vestě černým hřebenem česá pěšinku usmívajícímu se mužskému klientovi v kožené židli v barbershopu",
  },
  takeaways: [
    "Pěšinku umístěte do **přirozené pěšinky**: navlhčete vlasy, sčešte je dozadu, vršek zatlačte dopředu a pěšinku veďte tam, kde se vlasy samy rozdělí.",
    "Aby vlasy směrem dopředu rostly delší, každý pramen před stříháním **vytáhněte dozadu** k vodicímu pramenu na temeni.",
    "Přední část nechte o něco delší, než jste plánovali, a dostřihněte ji po vyfoukání.",
    "Vyholená pěšinka jen tehdy, když ji klient chce a ví, že se nedá přesunout. Do břitvy vždy nová jednorázová žiletka.",
    "Při stříhání ofiny u cropu klient zavře oči a čepel zůstává pod vašimi prsty, nikdy se nedotýká kůže.",
  ],
  intro: [
    "French crop a pánský střih na stranu mají mnoho společných technik, ale každý se dokončuje jinak. Střih na stranu se od běžného krátkého střihu liší dvěma věcmi: pěšinka musí ležet přesně tam, kde se vlasy samy dělí, a vršek musí být směrem dopředu delší, aby hezky padal přes pěšinku. French crop je opak: krátký vršek zatlačený dopředu, zakončený linií ofiny na čele. Obě techniky mají hodně společného, proto dává smysl učit se je spolu.",
    "Článek vychází z postupu lekce VaraaAi Academy „Pánské účesy: praktický postup krok za krokem“ z kurzu Kadeřnictví. Prvních osm kroků ostříhá střih na stranu, poslední čtyři crop na jiném klientovi. Když je dodržíte, oba účesy ostříháte a nastylujete a klientovi poradíte, jak je upravit doma. Který účes sluší jakému obličeji a vlasům, najdete v článku [pánský střih podle tvaru obličeje](lesson:cat-nam-tao-kieu-hieu-dung).",
  ],
  sections: [
    {
      id: "priprava-a-domluva-ucesu-pred-strihem",
      title: "Příprava a domluva účesu před střihem",
      blocks: [
        { p: "Příprava je stejná jako u každého pánského střihu: umyjte si ruce, použijte vydezinfikované nástroje a před zapnutím pláštěnky omotejte jednorázový krční pásek, jak je to v článku [jak ostříhat muže](lesson:cat-nam-co-ban). Co je na těchto dvou účesech zvláštní, se děje při konzultaci." },
        {
          ul: [
            "Konzultujte v suchých vlasech a požádejte o referenční fotku.",
            "Prohlédněte obličej, hustotu vpředu a hledejte vír na linii čela.",
            "Zeptejte se, kolik minut má klient každé ráno na vlasy a jestli je fénuje.",
            "Domluvte obě části najednou: boky, taper nebo fade a v jaké výšce; vršek, kolik zůstane a jak dlouhý bude vpředu.",
          ],
        },
      ],
    },
    {
      id: "proc-vytahovani-pramenu-dozadu-prodluzuje-predni-cast",
      title: "Proč vytahování pramenů dozadu prodlužuje přední část",
      blocks: [
        { p: "Ve střihu na stranu je vodicí pramen na temeni, ne na čele. Když postupujete k čelu, nestříháte každý pramen tam, kam padá. Vytáhnete ho dozadu k vodicímu pramenu a pak ostříháte. Čím dál je pramen od vodicího, tím dál se musí vytáhnout, aby ho dosáhl, a tím je po uvolnění delší. Výsledkem jsou vlasy, které směrem dopředu postupně rostou delší, přičemž přední část je nejdelší." },
        { p: "Přední část potřebuje tu délku, aby při sčesání na stranu hezky padala přes pěšinku. Po ostříhání vlasy sčešte přes pěšinku, abyste to vyzkoušeli, podívejte se, jestli dobře padají, a v zrcadle zkontrolujte, že obě strany čela vypadají vyváženě." },
        { note: "Dlouhé se dá vždycky ostříhat kratší; když je krátké, vrátit se to nedá. Přední část nechte o něco delší, než jste plánovali, a dostřihněte ji po vyfoukání.", kind: "tip", title: "Z praxe" },
      ],
    },
    {
      id: "jak-stylovat-panske-vlasy-po-strihu-strih-na-stranu-nebo-cro",
      title: "Jak stylovat pánské vlasy po střihu: střih na stranu, nebo crop",
      blocks: [
        { p: "Oba účesy se dokončují téměř opačně. Tabulka níže je zároveň to, co byste měli klientovi říct, než vstane z křesla." },
        {
          table: {
            head: ["Úkol", "Střih na stranu", "Crop"],
            rows: [
              ["Foukání", "Nejdřív kořínky, od pěšinky na druhou stranu, prsty zvedejte přední kořínky", "Prsty zatlačte vlasy dopředu"],
              ["Přípravek", "Pomáda pro lesklý, upravený vzhled; matná pasta pro přirozenější dokončení", "Matná pasta. Jemné vlasy: trochu spreje s mořskou solí před sušením"],
              ["Dokončení", "Zapracujte zezadu dopředu, pak sčešte podél pěšinky", "Prameny zmačkejte a lehce zkroutte, zatlačte dopředu. Bez hřebenu"],
            ],
          },
        },
        { p: "U obou účesů vezměte jen trochu přípravku a před nanesením ho rovnoměrně roztřete mezi dlaněmi. U střihu na stranu musí být kořínky suché, aby tvar držel, a závěrečný proud studeného vzduchu pomáhá ho zpevnit. Crop vypadá nejlíp, když vypadá trochu přirozeně, s oddělenými prameny." },
      ],
    },
    {
      id: "caste-chyby-pri-strihani-strihu-na-stranu-a-french-cropu",
      title: "Časté chyby při stříhání střihu na stranu a French cropu",
      blocks: [
        {
          table: {
            head: ["Co vidíte", "Příčina", "Jak se jí vyhnout"],
            rows: [
              ["Vlasy nechtějí ležet podél pěšinky", "Pěšinka byla umístěna proti přirozené", "Nejdřív najděte přirozenou pěšinku; pokud klient chce druhou stranu, upozorněte ho, že bude potřeba každé ráno víc fénovat"],
              ["Pěšinka nemá kde sedět", "Boky na straně pěšinky byly ostříhané příliš vysoko", "Na straně pěšinky držte boky níž"],
              ["Přední část je příliš krátká, aby padala přes pěšinku", "Hned stříháno na plánovanou délku", "Nechte ji o něco delší a dostřihněte po vyfoukání"],
              ["Krátké vlasy stojí podél pěšinky", "Prořezáno těsně u kořínků na pěšince", "Point cutting jen na konečcích"],
              ["Ofina u cropu nechce ležet", "Silný vír vpředu a příliš krátce ostříhaná ofina", "Ofinu nechte o něco delší, aby byla dost těžká"],
              ["Vidět hranu tam, kde fade u cropu přechází do vršku", "U cropu nepadají dlouhé vlasy, které by ji schovaly", "Fade do vršku propojte opravdu hladce"],
            ],
          },
        },
      ],
    },
    {
      id: "bezpecnost-vyholena-pesinka-strihani-ofiny-a-fen",
      title: "Bezpečnost: vyholená pěšinka, stříhání ofiny a fén",
      blocks: [
        {
          ul: [
            "**Vyholená pěšinka.** Jen když ji klient chce a chápe, že se nedá přesunout na druhou stranu a že při dorůstání bude chvíli vypadat chlupatě. Do břitvy patří jen jednorázové žiletky, pro každého klienta nová; použité žiletky patří do kontejneru na ostré předměty.",
            "**Stříhání ofiny.** Požádejte klienta, aby zavřel oči, aby mu ostříhané vlasy nepadaly do očí. Čepel zůstává vždy pod vašimi prsty: prsty jsou mezi čepelí a kůží čela.",
            "**Fén.** Fén držte v určité vzdálenosti od hlavy a nenechte horký vzduch dlouho foukat na jedno místo.",
          ],
        },
        { note: "Nástroje se po každém klientovi čistí a dezinfikují podle návodu přípravku, jak je to v lekci [nástroje po každém zákazníkovi](lesson:ve-sinh-dung-cu). Pravidla pro břitvy a hygienu v salonech se v jednotlivých zemích liší, zjistěte si pravidla země, kde pracujete.", kind: "warn", title: "Pravidla se liší místo od místa" },
      ],
    },
    {
      id: "zapis-dalsi-objednani-a-doporuceni-pripravku",
      title: "Zápis, další objednání a doporučení přípravků",
      blocks: [
        { p: "Než klient odejde, zapište pět věcí: který účes, na které straně je pěšinka, jak byly ostříhané boky, jak dlouhý je vršek a jaký přípravek. Další návštěva je obvykle asi za 3–5 týdnů." },
        { p: "Ve VaraaAi jsou tyto poznámky v sekci [zákazníci](lesson:khach-hang). Až se klient vrátí, doporučte mu stejný přípravek, jaký používal naposledy; pokud salon prodává pastu nebo pomádu, spravujete je v sekci [produkty a objednávky](lesson:san-pham-don-hang). Pokud salon nabízí střih se stylingem jako samostatnou službu, dejte jí v [nabídce služeb](lesson:dich-vu) vlastní délku, dost dlouhou na foukání a na ukázání klientovi, co má dělat." },
      ],
    },
  ],
  howTo: {
    title: "Jak ostříhat French crop a pánský střih na stranu: kroky",
    id: "jak-ostrihat-french-crop-a-pansky-strih-na-stranu-kroky",
    after: "priprava-a-domluva-ucesu-pred-strihem",
    lead: "Krok 1 platí pro oba účesy. Kroky 2 až 8 ostříhají střih na stranu, kroky 9 až 12 crop.",
    supplies: [
      "Strojek, nástavce a zastřihovač, očištěné a vydezinfikované",
      "Nůžky a hřeben s ocasem na pěšinku",
      "Rozprašovač s jemnou mlhou",
      "Fén",
      "Pomáda, matná pasta, sprej s mořskou solí",
      "Břitva s novou jednorázovou žiletkou a kontejner na ostré předměty, pokud klient chce vyholenou pěšinku",
      "Jednorázový krční pásek, pláštěnka, ruční zrcadlo",
    ],
    steps: [
      {
        name: "Konzultace v suchých vlasech a volba účesu",
        text: "Prohlédněte referenční fotku klienta, jeho obličej, hustotu vpředu a případný vír na linii čela. Zeptejte se na jeho rána, abyste zjistili, jestli vlasy fénuje. Boky i vršek domluvte dřív, než vlasy navlhčíte.",
      },
      {
        name: "Najděte přirozenou pěšinku",
        text: "Vlasy rovnoměrně navlhčete a všechny sčešte dozadu. Dlaní jemně zatlačte vršek dopředu: kde se vlasy oddělí, tam je přirozená pěšinka. Čistě ji znovu narýsujte ocasem hřebenu. Pokud klient chce pěšinku na druhé straně, řekněte mu předem, že vlasy nemusí ležet naplocho a každé ráno budou potřebovat pečlivější foukání.",
        image: { src: img("tim-duong-ngoi-tu-nhien-bang-long-ban-tay"), alt: "Barber pokládá dlaň na mokré, dozadu sčesané vlasy mužského klienta a jemně zatlačuje vršek dopředu", caption: "Mokré vlasy, sčesané dozadu, pak jemně zatlačené dopředu, aby se samy rozdělily." },
      },
      {
        name: "Ostříhejte boky: taper, nebo fade",
        text: "Boky udělejte podle domluvy, jak je to v lekcích základů pánského stříhání a fade. Taper je nenápadný a hodí se do kanceláře; fade vypadá mlaději a ostřeji. Na straně pěšinky boky nebrzte příliš vysoko, aby měla pěšinka ještě kde sedět.",
      },
      {
        name: "Ostříhejte vršek směrem dopředu delší",
        text: "Vezměte první pramen na temeni, zvedněte ho a ostříhejte na domluvenou délku: to je vodicí pramen. Postupujte pomalu k čelu a každý pramen před stříháním vytáhněte dozadu k vodicímu pramenu. Vlasy rostou směrem dopředu delší, přední část je nejdelší. Sčešte je přes pěšinku, abyste to vyzkoušeli, a zkontrolujte, že obě strany čela vypadají vyváženě.",
        image: { src: img("cat-duong-chuan-phan-dinh-kieu-re-ngoi"), alt: "Barber zvedá pramen vlasů z vršku hlavy mužského klienta, drží ho mezi ukazovákem a prostředníkem a nůžkami stříhá nad prsty", caption: "Každý pramen se zvedne, podrží se mezi dvěma prsty a ostříhá nad nimi." },
      },
      {
        name: "Point cutting a zapracování vršku do boků",
        text: "Vezměte každý pramen, namiřte špičky nůžek rovně do konečků a dělejte malé zářezy, aby konečky změkly bez tvrdé linie. U jemných vlasů postupujte lehce; husté vlasy snesou hlubší point cutting. Neprořezávejte těsně u kořínků podél pěšinky, protože krátké vlásky by stály. Potom zkontrolujte křížem a vršek do boků zapracujte nůžkami přes hřeben.",
      },
      {
        name: "Vyholte pěšinku, jen na přání",
        text: "Klientovi předem řekněte, že vyholená pěšinka se nedá přesunout na druhou stranu a při dorůstání chvíli vypadá chlupatě. Nasaďte novou jednorázovou žiletku. Napněte kůži, držte čepel téměř naplocho na ní a oholte jednu tenkou, pomalou linii podél pěšinky. Nechoďte příliš daleko do vršku.",
        image: { src: img("cao-duong-ngoi-cung-bang-dao-cao"), alt: "Barber dvěma prsty napíná kůži na spánku mužského klienta a druhou rukou přikládá břitvu na pěšinku jeho střihu na stranu", caption: "Jedna ruka napíná kůži, druhá vede tenkou linii podél pěšinky." },
      },
      {
        name: "Vyfoukejte ve směru pěšinky",
        text: "Nejdřív usušte kořínky ve směru účesu: od pěšinky na druhou stranu. Prsty jemně zvedejte přední kořínky pro objem. Jakmile jsou kořínky suché, tvar drží a závěrečný proud studeného vzduchu ho zpevní. Fén držte v určité vzdálenosti od hlavy a nikdy dlouho na jednom místě.",
        image: { src: img("say-toc-nam-theo-huong-duong-ngoi"), alt: "Barber drží černý fén nad vrškem vlasů mužského klienta a druhou rukou zvedá přední kořínky", caption: "Ruka zvedá kořínky a proud vzduchu sleduje směr, kterým budou vlasy ležet." },
      },
      {
        name: "Naneste přípravek a sčešte podél pěšinky",
        text: "Zvolte pomádu pro lesklý, upravený vzhled, nebo matnou pastu pro přirozenější. Vezměte trochu, rovnoměrně ji roztřete mezi dlaněmi, zapracujte ji zezadu dopředu a sčešte podél pěšinky. Ukažte klientovi, jak to udělat doma, a podržte mu ruční zrcadlo.",
      },
      {
        name: "Crop: boky do fade",
        text: "Boky cropu bývají low nebo mid fade, dělané jako v lekci fade. Fade do vršku propojte opravdu hladce, protože u cropu nepadají dlouhé vlasy, které by spoj schovaly.",
      },
      {
        name: "Crop: ostříhejte krátký strukturovaný vršek",
        text: "Každý pramen zvedněte a ostříhejte na domluvenou délku, rovnoměrně od temene k čelu. Potom zastřihávejte špičkami nůžek víc a hlouběji než u střihu na stranu, aby měl vršek strukturu s oddělenými prameny.",
      },
      {
        name: "Crop: ostříhejte linii ofiny",
        text: "Ofinu sčešte rovně dopředu a požádejte klienta, aby zavřel oči. Podržte ji mezi dvěma prsty a ostříhejte krátkou linii v domluvené výšce, obvykle kolem poloviny čela; čepel zůstává pod vašimi prsty a nikdy se nedotýká kůže. Podívejte se přímo do zrcadla, jestli je linie zleva doprava rovná, pak ji lehce zastřihněte špičkami, aby změkla, pokud klient nechce opravdu rovnou linii. U silného víru vpředu nechte ofinu o něco delší.",
        image: { src: img("cat-duong-mai-french-crop-khach-nham-mat"), alt: "Blonďatý mužský klient sedí se zavřenýma očima, barber za ním drží ofinu mezi prsty a stříhá pod nimi napříč", caption: "Oči zavřené a čepel zůstává pod prsty." },
      },
      {
        name: "Crop: nastylujte matnou pastou",
        text: "Nejdřív můžete vlasy vyfoukat a prsty je zatlačovat dopředu; u jemných vlasů trocha spreje s mořskou solí před sušením způsobí, že vypadají hustší. Až jsou vlasy suché, vezměte trochu matné pasty, rovnoměrně ji roztřete mezi dlaněmi, vršek zmačkejte, každý pramen lehce zkroutte a zatlačte dopředu. Nečešte. Nechte klienta pastu jednou vyzkoušet a potom podržte ruční zrcadlo.",
        image: { src: img("vo-sap-li-len-toc-french-crop"), alt: "Barber stojí za blonďatým mužským klientem a konečky prstů obou rukou mačká a kroutí krátké prameny nahoře", caption: "Matná pasta se zapracovává konečky prstů, každý pramen se zatlačí dopředu." },
      },
    ],
  },
  faq: [
    {
      q: "Na kterou stranu patří pěšinka?",
      a: "Na přirozenou pěšinku každého člověka. Navlhčete vlasy, sčešte je všechny dozadu a dlaní jemně zatlačte vršek dopředu: kde se vlasy samy rozdělí, tam pěšinka patří. Druhá strana je možná, ale vlasy nemusí ležet naplocho a každé ráno budou potřebovat pečlivější foukání.",
    },
    {
      q: "Jak ostříhat střih na stranu, aby byla přední část delší než zadní?",
      a: "Vodicí pramen určete na temeni a při postupu k čelu každý pramen před stříháním vytáhněte dozadu k vodicímu pramenu. Takové vytahování způsobí, že vlasy směrem dopředu postupně rostou delší. Přední část nechte o něco delší, než jste plánovali, a dostřihněte ji po vyfoukání.",
    },
    {
      q: "Jak stylovat střih na stranu doma?",
      a: "Nejdřív usušte kořínky, od pěšinky na druhou stranu, prsty jemně zvedejte přední kořínky a pak tvar zpevněte trochou studeného vzduchu. Rozetřete trochu pomády nebo matné pasty rovnoměrně mezi dlaněmi, zapracujte ji zezadu dopředu a sčešte podél pěšinky. Když vlasy necháte uschnout samy, přední část obvykle splaskne.",
    },
    {
      q: "Má smysl nechat si udělat vyholenou pěšinku?",
      a: "Jen pokud ji opravdu chcete. Vyholená pěšinka vypadá ostře, ale nedá se přesunout na druhou stranu a při dorůstání chvíli vypadá chlupatě. Barber ji holí břitvou s novou jednorázovou žiletkou, v jedné tenké linii podél pěšinky.",
    },
    {
      q: "Jak vysoko se stříhá ofina u French cropu?",
      a: "Výška ofiny se domlouvá s klientem, obvykle kolem poloviny čela. Kdo má silný vír na linii čela, měl by si ofinu nechat o něco delší, aby byla dost těžká a ležela. Při stříhání má klient zavřené oči a čepel zůstává pod prsty barbera.",
    },
    {
      q: "Jaký přípravek použít na French crop?",
      a: "Na crop se hodí matná pasta: vezměte trochu, rovnoměrně ji roztřete mezi dlaněmi, vršek zmačkejte, každý pramen lehce zkroutte a zatlačte dopředu, bez hřebenu. Jemné vlasy mohou před foukáním dostat trochu spreje s mořskou solí, aby vypadaly hustší.",
    },
  ],
  related: ["cat-nam-tao-kieu-hieu-dung", "cat-nam-fade", "cat-nam-co-ban", "say-tao-kieu"],
};

export default article;
