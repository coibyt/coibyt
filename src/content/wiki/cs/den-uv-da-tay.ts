import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/den-uv-da-tay/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "vyzaruje-led-lampa-na-nehty-uv-zareni",
  lesson: "den-uv-da-tay",
  category: "tips",
  title: "Vyzařuje LED lampa na nehty UV záření? Lampy na gel a vaše ruce: čtyři tvrzení, pravda nebo lež",
  metaTitle: "Vyzařuje LED lampa na nehty UV záření? Lampy a ruce",
  metaDescription:
    "LED lampy na nehty vyzařují také UVA. Jak dlouho gel vytvrzovat, jak ruce zakrýt krémem se širokým spektrem nebo rukavicemi bez prstů a jak udržet pokožku měkkou.",
  keyword: "vyzařuje LED lampa na nehty UV záření",
  keywords: ["UV lampa na gel", "opalovací krém před gelovou manikúrou", "UV rukavice bez prstů na gelové nehty", "jak dlouho vytvrzovat gel lak", "vydrží gel déle, když se vytvrzuje déle", "suché ruce od gelové manikúry"],
  excerpt: "Čtyři tvrzení o lampách na gel a vašich rukou, pravda, nebo lež: mají LED lampy UV záření, je opalovací krém zbytečný, pomůže delší vytvrzování a záleží na hydrataci.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("hai-ban-tay-son-gel-do-trong-den-led"),
    alt: "Dvě ruce s narůžovělými gelovými nehty leží uvnitř rozsvícené bílé LED lampy na gel na stole pro manikúru",
  },
  takeaways: [
    "LED lampy na nehty **také vyzařují UVA**; jen vytvrzují rychleji než starší UV lampy.",
    "Pokud chcete ruce zakrýt, snadno to jde **opalovacím krémem se širokým spektrem** na hřbetech rukou nebo **rukavicemi bez prstů**.",
    "Stačí vytvrzovat **po dobu, kterou udává značka gelu**; delší čas nezpůsobí, že gel vydrží déle.",
    "Krém na ruce a olejíček na nehtovou kůžičku každý den udrží pokožku měkčí, když si nehty děláte často.",
    "Všimnete-li si na kůži neobvyklé skvrny, zeptejte se **dermatologa**. Nehtové designérky nemohou kůži diagnostikovat.",
  ],
  intro: [
    "Vyzařuje LED lampa na nehty UV záření? Je to jedna z nejčastějších otázek lidí, kteří si pravidelně dělají gelové nehty, a obvykle následuje několik dalších: vyplatí se opalovací krém a vydrží gel déle, když ho v lampě necháte o něco déle? Kolem toho kolují spousty polopravd, a proto tento článek bere tvrzení jedno po druhém, pravda, nebo lež.",
    "Tento článek vychází z lekce „Lampy na gel a vaše ruce: pravda, nebo lež?“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Nejde o lékařskou radu; s dotazy ohledně vlastní kůže se obraťte na dermatologa.",
  ],
  sections: [
    {
      id: "tvrzeni-1-led-lampy-na-gel-nemaji-uv-zareni-lez",
      title: "Tvrzení 1: „LED lampy na gel nemají UV záření“: Lež",
      blocks: [
        { p: "Mnoho lidí si myslí, že LED znamená žádné UV. LED popisuje jen zdroj světla. LED lampy na nehty stále vyzařují UVA, protože právě takové světlo gel k vytvrzení potřebuje. Rozdíl je v tom, že LED lampa soustředí světlo na vlnové délky, na které gel reaguje, takže každá vrstva vytvrzuje rychleji." },
        { img: { src: img("den-led-ho-gel-phat-anh-sang-tim-xanh"), alt: "Ruka s bledě růžovými gelovými nehty leží uvnitř bílé LED lampy, která září fialovomodře, na čistém stole pro manikúru", caption: "Světlo uvnitř LED lampy na nehty zahrnuje UVA." } },
        {
          table: {
            head: ["", "LED lampa", "Starší UV lampa"],
            rows: [
              ["Vyzařuje UVA", "Ano", "Ano"],
              ["Typická doba vytvrzování", "Asi 30–60 sekund na vrstvu", "Asi 2 minuty na vrstvu"],
              ["Funguje s", "Gely pro LED lampy", "Gely pro UV lampy"],
            ],
          },
        },
        { note: "Časy v tabulce jsou jen hrubým vodítkem. Správný čas je ten, který značka gelu udává pro svůj typ lampy.", kind: "info" },
      ],
    },
    {
      id: "tvrzeni-2-opalovaci-krem-na-ruce-pred-manikurou-je-zbytecny",
      title: "Tvrzení 2: „Opalovací krém na ruce před manikúrou je zbytečný“: Lež",
      blocks: [
        { p: "Pokud chcete kůži na rukou, když jsou v lampě, zakrýt, jsou dvě jednoduché možnosti. Funguje kterákoli." },
        { img: { src: img("thoa-kem-chong-nang-len-mu-ban-tay"), alt: "Jedna ruka rozetírá bílý opalovací krém po hřbetu druhé ruky, na stole leží bílá tuba s krémem", caption: "Opalovací krém se širokým spektrem na hřbety rukou a prsty." } },
        {
          ul: [
            "**Opalovací krém se širokým spektrem:** takový, který je označen jako chránící před UVA i UVB. Naneste ho na hřbety rukou a prsty před příchodem, aby měl čas se vstřebat.",
            "**Rukavice bez prstů:** rukavice blokující UV, které nechávají odkryté jen nehty. Pokud nějaké máte, přineste je; nehtová designérka pracuje jako obvykle.",
          ],
        },
        { note: "Krém na nehtové ploténce brání tomu, aby gel dobře držel. To není problém, protože designérka nehty při přípravě očistí, ale snažte se nenanášet silnou vrstvu přímo na nehty.", kind: "tip", title: "Krém držte dál od nehtů" },
      ],
    },
    {
      id: "tvrzeni-3-cim-dele-se-vytvrzuje-tim-dele-gel-vydrzi-lez",
      title: "Tvrzení 3: „Čím déle se vytvrzuje, tím déle gel vydrží“: Lež",
      blocks: [
        { p: "Gel ztvrdne, jakmile dostane dost světla po dobu, kterou značka otestovala. Vytvrzování po tuto dobu stačí. Když ruku necháte v lampě déle, gel se nespojí lépe ani nezůstane déle lesklý." },
        { img: { src: img("bam-nut-hen-gio-tren-den-ho-gel"), alt: "Prst mačká tlačítko časovače na bílé lampě na gel, zatímco vedle čeká druhá ruka s nude gelovými nehty", caption: "Doba vytvrzování se řídí pokyny značky gelu." } },
        { p: "Že gel vydrží, má jiné příčiny: pečlivá příprava, tenké vrstvy a zapečetěný volný okraj. [Vrstvy gelové manikúry](lesson:giai-phau-mong-gel) popisují každý krok." },
        { p: "Skutečný problém je nedostatečné vytvrzení: gel, který úplně neztvrdl, se snadno odlepuje a nevytvrzený gel na kůži může způsobit podráždění. Příznaky a prevenci popisuje [alergie na gel lak](lesson:di-ung-hoa-chat)." },
        { note: "Některé gely při tvrdnutí uvolňují teplo, takže můžete na pár vteřin cítit pálení. Řekněte to designérce: může vás nechat ruku nakrátko vyndat a pak vytvrzení dokončit, nebo použít režim postupného startu, pokud ho lampa má.", kind: "tip", title: "Teplo v lampě" },
      ],
    },
    {
      id: "tvrzeni-4-hydratace-rukou-a-nehtove-kuzicky-udrzuje-kuzi-men",
      title: "Tvrzení 4: „Hydratace rukou a nehtové kůžičky udržuje kůži méně suchou“: Pravda",
      blocks: [
        { p: "Pravidelná manikúra znamená hodně mytí rukou, alkoholových ubrousků a při každém sundávání gelu také acetonu. Kůže kolem nehtů vysychá a záděry vznikají snáz. Krém na ruce a olejíček na nehtovou kůžičku každý den udržují kůži měkčí." },
        { img: { src: img("xoa-dau-duong-vien-mong-va-kem-tay"), alt: "Dvě ruce s lesklými nude gelovými nehty vmasírovávají olej do prstů, vedle na lněné látce stojí hnědá skleněná lahvička s kapátkem", caption: "Olejíček na nehtovou kůžičku a krém na ruce každý den." } },
        {
          ul: [
            "Dejte kapku olejíčku na kůži kolem každého nehtu a vmasírujte ji, nejlépe večer.",
            "Po umytí rukou používejte krém na ruce, zvlášť v zimě, kdy je vzduch suchý.",
            "Na mytí nádobí a úklid noste rukavice.",
          ],
        },
        { p: "Finské zimy vysušují ruce rychleji. [Zimní péče o nehty a řasy](lesson:mi-mong-mua-dong) má pár dalších drobných návyků." },
      ],
    },
    {
      id: "kdy-se-zeptat-dermatologa",
      title: "Kdy se zeptat dermatologa",
      blocks: [
        { p: "Nehtová designérka vaše ruce vidí při každé návštěvě, ale není lékař a nemůže diagnostikovat kůži. Pokud si na rukou všimnete neobvyklé skvrny, místa, které mění barvu nebo tvar, nebo čehokoli, co vás znepokojuje, zeptejte se dermatologa." },
        { note: "Pokud je kůže na rukou poraněná, zanícená nebo se léčí, řekněte to designérce před návštěvou. Někdy je lepší počkat, až se kůže zahojí.", kind: "warn", title: "Kůže, která potřebuje pauzu" },
        { p: "Jinak může být gelová manikúra pohodová: vyberte si barvu a tvar a případně přineste opalovací krém nebo rukavice bez prstů. Můžete se [objednat v Moja Beauty](/b/moja-beauty) na VaraaAi a zeptat se designérky na dobu vytvrzování gelu, který salon používá." },
      ],
    },
  ],
  faq: [
    {
      q: "Vyzařují LED lampy na nehty UV záření?",
      a: "Ano. LED lampy na nehty stále vyzařují UVA, protože gel toto světlo potřebuje k vytvrzení. Prostě vytvrzují rychleji než starší UV lampy.",
    },
    {
      q: "Mám si před gelovou manikúrou dát opalovací krém?",
      a: "Pokud chcete ruce zakrýt, snadnou možností je opalovací krém se širokým spektrem na hřbety rukou a prsty. Na nehty ho nenanášejte v silné vrstvě; designérka je před nanesením gelu očistí.",
    },
    {
      q: "K čemu jsou rukavice bez prstů na gelové nehty?",
      a: "Jsou to rukavice blokující UV, které zakrývají hřbety rukou a prsty a nehty nechávají odkryté. Můžete si přinést vlastní do salonu a designérka nanese a vytvrdí gel jako obvykle.",
    },
    {
      q: "Jak dlouho se má gel lak vytvrzovat?",
      a: "Po dobu, kterou značka gelu udává pro svůj typ lampy, v LED lampě často asi 30–60 sekund na vrstvu. Delší čas nezpůsobí, že gel vydrží déle, zatímco nedostatečné vytvrzení způsobí jeho odlepování.",
    },
    {
      q: "Škodí lampy na gel pokožce?",
      a: "Lampy na gel, včetně LED, vyzařují UVA. Pokud chcete ruce zakrýt, jsou snadnou možností opalovací krém se širokým spektrem nebo rukavice bez prstů. S dotazy k vlastní kůži nebo když si všimnete neobvyklé skvrny, se zeptejte dermatologa.",
    },
    {
      q: "Z pravidelné gelové manikúry mám suché ruce. Co pomáhá?",
      a: "Používejte krém na ruce po umytí rukou a každý den olejíček na nehtovou kůžičku. Pomáhá také nosit rukavice při mytí nádobí a úklidu.",
    },
  ],
  related: ["giai-phau-mong-gel", "son-gel", "di-ung-hoa-chat", "mi-mong-mua-dong", "mong-co-can-tho"],
};

export default article;
