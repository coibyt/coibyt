import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tu-cay-son-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-delat-po-strhnuti-gel-laku",
  lesson: "tu-cay-son-gel",
  category: "tips",
  title: "Co dělat po strhnutí gel laku? Co to dělá s přírodním nehtem a jak mu pomoct se zotavit",
  metaTitle: "Co dělat po strhnutí gel laku? Co se s nehtem stane",
  metaDescription:
    "Strhnutý gel lak stáhne vrstvy přírodního nehtu: je pak drsný, bílý, tenký a lámavý. Jak gel řádně odstraní salon a jak pečovat o nehty po strhnutí.",
  keyword: "co dělat po strhnutí gel laku",
  keywords: [
    "strhnutý gel lak z nehtů",
    "proč neodlupovat gel lak",
    "slabé nehty po strhnutí gelu",
    "jak obnovit nehty po strhnutí gelu",
    "jak salon odstraňuje gel lak",
    "bílé skvrny na nehtech po gelu",
  ],
  excerpt: "Gel se trochu zvedne, tak ho strhnete: těch pár vteřin vás stojí vrstvu přírodního nehtu. Čím nehet prochází, jak gel odstraňuje salon a jak o nehet potom pečovat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tu-cay-son-gel-do-bang-mong-tay"),
    alt: "Detail rukou ženy, palec jedné ruky odlupuje kus červeného gel laku z nehtu na druhé ruce",
  },
  takeaways: [
    "Gel se velmi pevně spojí se **svrchní vrstvou** přírodního nehtu. Při strhnutí gelu se tato vrstva strhne s ním.",
    "Po strhnutí je nehet **drsný, místy bílý, tenký a měkký**: snadno se láme a třepí a při dotyku může být i citlivý.",
    "Správný postup je **odstranění v salonu**: stylistka zapiluje barvu, změkčí gel odlakovačem a pak opatrně sejme to, co změklo.",
    "Už jste gel strhli? **Zkraťte nehty** a **každý den používejte olejíček na nehtovou kůžičku**.",
    "Ztenčený nehet sám od sebe nezesílí; postupně sílí, jak **dorůstá nový nehet**.",
  ],
  intro: [
    "Co dělat po strhnutí gel laku? Strhnout gel udělal skoro každý, kdo ho dlouhodobě nosí: okraj se zvedne, ruce jsou bez práce a během pár vteřin se odtrhne celý kus. Ten příjemný okamžik má svou cenu. Gel nejde dolů sám, strhne s sebou část přírodního nehtu a nehet pak potřebuje měsíce, aby vyrostlo to, co se ztratilo.",
    "Tento článek vychází z lekce „Co dělá strhávání gel laku s nehty“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Pochopíte, proč strhávání gelu nehet oslabuje, jak salon gel správně odstraňuje a jak o nehty pečovat, když už jste gel strhli.",
  ],
  sections: [
    {
      id: "proc-strhavani-gelu-nehet-ztencuje",
      title: "Proč strhávání gelu nehet ztenčuje",
      blocks: [
        { p: "Nehet není jedna pevná tvrdá destička. Je složen z mnoha velmi tenkých vrstev keratinu naskládaných na sobě. Po vytvrzení v lampě se gel velmi pevně spojí s tou svrchní." },
        { p: "Když gel strháváte, tah ho od nehtu čistě neoddělí. Roztrhne se v nejslabším místě, a to bývá mezi vrstvami nehtu. Výsledek: na spodní straně kousku gelu, který držíte v ruce, ulpívá tenká vrstva nehtu." },
        { note: "Většina poškození nehtů vzniká při odstraňování gelu, ne při jeho nanášení. Viníkem je strhávání a seškrabování, ne gel samotný.", kind: "info", title: "Co mnoho lidí neví" },
      ],
    },
    {
      id: "jak-nehty-vypadaji-po-strhnuti-gelu",
      title: "Jak nehty vypadají po strhnutí gelu",
      blocks: [
        { p: "Tyto příznaky zpozorujete hned po strhnutí:" },
        {
          ul: [
            "Povrch nehtu je **drsný** místo hladkého.",
            "Objevují se **bílé skvrny** tam, kde se odtrhly vrstvy nehtu.",
            "Nehet je **tenčí a měkčí** a pod lehkým tlakem se ohýbá.",
            "Na špičce se snadno **láme a třepí**.",
            "Při dotyku může být **citlivý**.",
          ],
        },
        { img: { src: img("mong-san-trang-mong-di-sau-khi-cay-gel"), alt: "Detail přírodního nehtu po strhnutí gelu, povrch je drsný s bílými skvrnami a zbyly na něm drobné zbytky červeného gelu", caption: "Příklad toho, jak se to nemá dělat: drsný, bílý, ztenčený povrch nehtu po strhnutí gelu." } },
        { p: "Jeden rozdíl je třeba rozlišit: nehet, který hned po řádném odstranění gelu v salonu vypadá trochu bíle a suše, je obvykle jen dočasně dehydratovaný a pomůže olejíček. Drsné bílé skvrny po strhnutí jsou vrstvy nehtu, které opravdu zmizely." },
        { p: "Ztenčený nehet sám od sebe nezesílí. Musíte počkat, až vyroste nový. Podle článku [poškozuje odstranění gelu nehty](lesson:thao-gel-hieu-dung) v kurzu pro nehtové designérky rostou nehty na rukou asi 3 mm za měsíc a zcela nový nehet vyroste za asi 4–6 měsíců." },
      ],
    },
    {
      id: "jak-salon-odstranuje-gel-lak",
      title: "Jak salon odstraňuje gel lak",
      blocks: [
        { p: "Správný způsob je svěřit odstranění manikérce. Řádné odstranění gelu se nedělá ve spěchu a žádný krok nezahrnuje tvrdé seškrabávání." },
        { img: { src: img("tho-dua-bot-lop-mau-gel-truoc-khi-u"), alt: "Nehtová designérka v černých rukavicích jemně zapiluje povrch červeného gelového nehtu klientky rovným pilníkem, ostatní nehty jsou stále lesklé", caption: "První krok: sepilovat lesk a část barvy, aby se odlakovač dostal do gelu." } },
        {
          ol: [
            "**Zapilování svrchní vrstvy.** Lesklý vrchní lak funguje jako pláštěnka a odlakovač jím neprojde. Stylistka pilníkem sebere lesk a zastaví se dřív, než se dostane k přírodnímu nehtu.",
            "**Obalení odlakovačem.** Kousek vaty velikosti nehtu se nasákne odlakovačem, přiloží na nehet a zabalí do alobalu nebo se přidrží klipsem. Doba namáčení se řídí návodem k přípravku.",
            "**Počkání, až gel změkne.** Pokud je dost času, gel se nafoukne, popraská a sám se od nehtu zvedne. Kde ještě drží, dostane další namáčení, ne škrábání.",
            "**Jemné sejmutí.** Stylistka změklý gel opatrně posouvá dřevěnou tyčinkou směrem ke špičce. Povrch přírodního nehtu zůstane neporušený.",
          ],
        },
        { img: { src: img("dat-bong-tham-dung-dich-thao-gel-len-mong"), alt: "Nehtová designérka v černých rukavicích pokládá na červený gelový nehet klientky vatu nasáklou odlakovačem, vedle ní leží list alobalu a lahvička s odlakovačem" } },
        { img: { src: img("quan-giay-bac-u-mem-son-gel"), alt: "Nehtová designérka v černých rukavicích pevně obaluje alobalem špičku prstu klientky, aby gel změkl, dva prsty už jsou zabalené" } },
        { img: { src: img("gel-phong-len-tu-tach-khoi-mong"), alt: "Detail nehtu po namočení, červený gel je nafouknutý, popraskaný na šupinky a sám se zvedá od přírodního nehtu", caption: "Po dostatečném namáčení se gel nafoukne a sám popraská. Tehdy je čas ho sundat, ne dřív." } },
        { img: { src: img("day-nhe-gel-da-mem-bang-que-go"), alt: "Nehtová designérka v černých rukavicích jemně posouvá oranžovou dřevěnou tyčinkou změklý červený gel směrem ke špičce nehtu klientky" } },
        { p: "Všechny kroky z pohledu stylistky najdete v lekci [jak správně odstranit gel lak](lesson:thao-gel)." },
      ],
    },
    {
      id: "uz-jste-gel-strhli-co-delat-ted",
      title: "Už jste gel strhli? Co dělat teď",
      blocks: [
        { p: "Nepropadejte panice, nehet se zotaví. Vaším úkolem je chránit slabou část, dokud nevyroste." },
        {
          table: {
            head: ["Co dělat", "Proč"],
            rows: [
              ["Zkrátit nehty", "Tenké, dlouhé nehty se snadno lámou a třepí"],
              ["Každý den používat olejíček na nehtovou kůžičku", "Udržuje nehet i kůži pružné, méně suché a lámavé"],
              ["Neodlupovat zbylý gel", "Každé strhnutí strhne další vrstvu"],
              ["Objednat se do salonu na odstranění zbytku", "Namočí se a sejme, už se neztratí žádný nehet"],
            ],
          },
        },
        { img: { src: img("nho-dau-duong-len-mong-sau-khi-thao"), alt: "Nehtová designérka v černých rukavicích kapátkem kape kapku zlatého olejíčku na přírodní nehet klientky těsně po odstranění gelu", caption: "Každý den kapka oleje, vmasírovaná do nehtu a kůže kolem něj." } },
        { p: "Pokud je nehet velmi bolestivý, neobvykle zbarvený, odděluje se od lůžka nebo je kůže kolem něj zarudlá a oteklá, zeptejte se před dalším gelem lékaře nebo lékárníka. Kdy má pauza smysl, vysvětluje článek [potřebují nehty mezi gel laky odpočinek](lesson:mong-co-can-tho)." },
        { note: "Většina strhávání začíná okrajem, který se mírně zvedl. Vyhněte se návykům, kvůli kterým se gel odlepuje brzy, a vyhnete se pokušení ho strhnout. Viz [5 návyků, kvůli kterým se gel lak odlepuje](lesson:5-thoi-quen-gel-bong).", kind: "tip", title: "Zastavte to u zdroje" },
      ],
    },
    {
      id: "gel-se-odlepuje-objednejte-se-na-odstraneni-nebo-doplneni",
      title: "Gel se odlepuje? Objednejte se na odstranění nebo doplnění",
      blocks: [
        { p: "Když vidíte, že se gel odlepuje, nejrychlejší řešení je objednat se hned, než vás to bude rušit tak, že ho strhnete. Na VaraaAi se [objednáte online](lesson:dat-lich-online) v několika krocích: vyberete odstranění gelu nebo doplnění, vyberete čas a hotovo. Tato lekce pochází ze salonu Moja Beauty v Helsinkách, kde se na doplnění nebo odstranění gelu můžete objednat na [stránce rezervací Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Je špatné strhávat gel lak?",
      a: "Ano, nehtu to škodí. Gel se velmi pevně spojí se svrchní vrstvou přírodního nehtu, takže když ho strhnete, vezme s sebou tuto tenkou vrstvu nehtu. Potom je nehet obvykle drsný, místy bílý, tenký, měkký a snadno se láme.",
    },
    {
      q: "Co dělat po strhnutí gelu z nehtů?",
      a: "Zkraťte nehty, aby se tenký nehet méně lámal, a každý den na nehet i okolní kůži aplikujte olej. Zbylý gel neodlupujte; objednejte se do salonu na jeho odstranění. Nehet postupně sílí, jak dorůstá nový.",
    },
    {
      q: "Jak dlouho se nehty po strhnutí gelu zotavují?",
      a: "Ztenčený nehet sám od sebe nezesílí; musíte počkat, až vyroste nový, který ho nahradí. Nehty na rukou rostou asi 3 mm za měsíc a zcela nový nehet vyroste za asi 4–6 měsíců.",
    },
    {
      q: "Jak salon odstraňuje gel lak?",
      a: "Stylistka zapiluje lesk a část barvy, přiloží na nehet vatu nasáklou odlakovačem, zabalí ji do alobalu nebo přidrží klipsem a nechá působit podle návodu k přípravku. Když gel změkne, nafoukne se a popraská, jemně se sejme dřevěnou tyčinkou a přírodní nehet zůstane neporušený.",
    },
    {
      q: "Proč mám po gelu bílé nehty?",
      a: "Po řádném odstranění jsou mírně bílé a suché nehty obvykle jen dočasně dehydratované a pomůže olejíček na nehtovou kůžičku. Drsné bílé skvrny po strhnutí gelu značí, že se odtrhly vrstvy nehtu, a musíte počkat, až vyroste nový nehet.",
    },
  ],
  related: ["5-thoi-quen-gel-bong", "mong-co-can-tho", "gel-biab-bot-gelx", "thao-gel-hieu-dung"],
};

export default article;
