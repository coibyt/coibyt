import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lash-lift/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "lash-lifting-postup",
  lesson: "lash-lift",
  category: "lash",
  title: "Lash lifting: postup ve 12 krocích od výběru silikonové formičky po péči po zákroku",
  metaTitle: "Lash lifting: postup ve 12 krocích, krok za krokem",
  metaDescription:
    "Lash lifting krok za krokem: test snášenlivosti, odmaštění, formička u linie řas, srovnání řas, dva roztoky, barvení, sundání řas z formičky a péče po zákroku.",
  keyword: "lash lifting postup",
  keywords: [
    "jak se dělá lash lifting",
    "lash lifting řas postup",
    "lash lifting a barvení řas",
    "jak nasadit silikonovou formičku na lash lifting",
    "jak nanést roztok na lash lifting",
    "lash lifting pro začátečníky",
    "péče po lash liftingu",
  ],
  excerpt: "Dvanáct kroků lash liftingu a barvení řas: formička u linie řas, každá řasa rovně na formičce, roztok jen na spodní část řasy, doba působení podle tabulky výrobce.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-uon-mi-lash-lift-cho-khach-tai-studio"),
    alt: "Řasová stylistka s drdolem, ve smetanovém topu a černých rukavicích se sklání nad klientkou ležící na lehátku, vedle lehátka stojí tácek s růžovými silikonovými formičkami",
  },
  takeaways: [
    "Tři věci platí po celou dobu: klientka má zavřené oči, **přípravek se nikdy nesmí dostat na kůži ani do oka** a doba působení se vždy řídí výrobcem.",
    "Řasy musí být před nasazením na formičku bez mastnoty a **úplně suché**: olej způsobí, že roztok působí nerovnoměrně, a mokré řasy se neudrží.",
    "Formička sedí **těsně u linie řas** a sleduje oblouk oka. Formička posazená dál od linie řas řasy zlomí.",
    "Rovnání řas na formičku si zaslouží nejvíc času: řasa, která na formičce leží křivě, zůstane křivá i po liftingu.",
    "Barvit se smí jen po negativním **testu snášenlivosti**. Pokud klientka ucítí štípání nebo pálení, přípravek ihned setřete, vypláchněte čistou vodou a zákrok ukončete.",
  ],
  intro: [
    "Postup lash liftingu nezahrnuje tak náročné úkony jako izolace řas nebo vytváření vějířků, ale každá chyba se otiskne přímo do přírodních řas klientky a nedá se hned napravit. Pěkný lifting stojí na čtyřech věcech: na formičce, na poloze každé řasy na ní, na tom, kam se nanese roztok, a na době působení.",
    "Tento článek vychází z lekce VaraaAi Academy „Lash lifting a barvení řas krok za krokem“ z kurzu Řasy: dvanáct kroků od konzultace po poznámky na příště. Neuvádí žádné časy působení ani poměry míchání, protože ty najdete v návodu k výrobku, který používáte. Nejdřív si pusťte video níže a pak si každý krok přečtěte ještě jednou.",
  ],
  sections: [
    {
      id: "pred-lash-liftingem-tri-veci-ktere-plati-vzdy",
      title: "Před lash liftingem: tři věci, které platí vždy",
      blocks: [
        {
          ul: [
            "Klientka má po celou dobu zavřené oči.",
            "Přípravek se nikdy nedostane na kůži ani do oka.",
            "Doba působení se vždy řídí návodem výrobce.",
          ],
        },
        { p: "Co roztok s řasou dělá, pro koho je zákrok vhodný a proč přepracované řasy zůstanou zkadeřené, vysvětluje článek [co je lash lifting řas](lesson:lash-lift-hieu-dung). Pokud jste ho ještě nečetli, přečtěte si ho dřív, než vezmete do ruky vatovou tyčinku." },
        { img: { src: img("bo-dung-cu-uon-mi-lash-lift-khuon-va-thuoc"), alt: "Mramorový tácek se zlatým lemem, na něm řada růžových silikonových formiček od malé po velkou, sáčky s roztoky, dvě malé lahvičky, kartáček na řasy, lifting nástroj a vata", caption: "Sada na lash lifting: formičky v několika velikostech, roztoky, lifting nástroj, kartáček a vata." } },
        { note: "Pokud se přípravek dostane do oka, ihned vyplachujte velkým množstvím čisté vody; pokud oko zůstane bolestivé, zarudlé nebo vidíte rozmazaně, vyhledejte lékaře. Doby působení, poměry míchání, velikosti formiček i test snášenlivosti se vždy řídí návodem k výrobku. Pravidla se v jednotlivých zemích liší a tento text je studijní pomůcka, ne osvědčení.", kind: "warn", title: "Bezpečnost" },
      ],
    },
    {
      id: "jak-vybrat-formicku-na-lash-lifting-a-vyzkouset-jak-sedi",
      title: "Jak vybrat formičku na lash lifting a vyzkoušet, jak sedí",
      blocks: [
        { p: "Nejdřív se podívejte na přírodní řasy: dlouhé nebo krátké, jemné nebo silné. Délka rozhoduje o velikosti formičky, tloušťka a tvrdost řas o době působení v tabulce výrobce." },
        {
          table: {
            head: ["Chcete", "Formička"],
            rows: [
              ["Lifting krátkých řas", "Malá formička"],
              ["Lifting dlouhých řas", "Větší formička"],
              ["Výraznější zakroucení", "O něco menší"],
              ["Jemnější zakroucení", "O něco větší"],
            ],
          },
        },
        { p: "Než formičku přilepíte, vyzkoušejte, jak sedí: lehce na ni přičešte řasy a podívejte se, kam sahají konečky. Mnozí výrobci uvádějí, že by konečky měly končit někde mezi středem a horním okrajem formičky, podle toho, jak výrazné zakroucení chcete. Řiďte se tabulkou značky, kterou používáte." },
      ],
    },
    {
      id: "kam-patri-roztok-na-lash-lifting-a-barva",
      title: "Kam patří roztok na lash lifting a barva",
      blocks: [
        {
          table: {
            head: ["Přípravek", "Kam se nanáší", "Jak se odstraňuje"],
            rows: [
              ["První roztok (zjemňující)", "Tenká vrstva na spodní část řas, od kořínků zhruba do poloviny délky", "Suchou vatovou tyčinkou od kořínků ke špičkám"],
              ["Druhý roztok (fixační)", "Přesně na stejné místo jako první", "Suchou vatovou tyčinkou, stejně jako předtím"],
              ["Barva", "Jen na řasy ležící na formičce, nikdy na kůži", "Navlhčenou vatou, dokud se nepřestane barvit"],
            ],
          },
        },
        { p: "Roztok na lifting nepatří na kůži víčka ani až ke špičkám. Špičky jsou jemné a snadno se poškodí a k tomu, aby řasa přijala tvar formičky, stačí tenká vrstva na její spodní části." },
      ],
    },
    {
      id: "caste-chyby-pri-lash-liftingu-a-jak-se-jim-vyhnout",
      title: "Časté chyby při lash liftingu a jak se jim vyhnout",
      blocks: [
        {
          table: {
            head: ["Chyba", "Co se stane", "Jak tomu předejít"],
            rows: [
              ["Řasy jsou při nasazení na formičku ještě vlhké", "Lepidlo nedrží a řasy sklouznou", "Počkejte, až budou úplně suché"],
              ["Na řasách zůstala řasenka nebo olej", "Roztok působí nerovnoměrně", "Řasy očistěte přípravkem bez oleje"],
              ["Formička posazená dál od linie řas", "Řasy jsou zalomené", "Nasaďte ji co nejblíž k linii řas"],
              ["Řasy se na formičce kříží nebo leží křivě", "Po liftingu zůstanou křivé", "Přičesávejte malé skupinky tak, aby každá řasa ležela rovně a zvlášť"],
              ["Roztok ponechán déle, než uvádí tabulka", "Zkadeřené, křehké řasy", "Používejte časovač a minuty nikdy nepřidávejte po svém"],
              ["Barva není úplně odstraněná", "Může zabarvit kůži a dráždit", "Stírejte navlhčenou vatou, dokud se nepřestane barvit"],
            ],
          },
        },
      ],
    },
    {
      id: "kdyz-klientka-citi-stipani-zatimco-roztok-pusobi",
      title: "Když klientka cítí štípání, zatímco roztok působí",
      blocks: [
        { p: "Během působení roztoku se klientky ptejte, jestli něco neštípe, nepálí nebo není nepříjemné. Štípání nebo pálení znamená, že se přípravek dostal na kůži, je blízko oka, nebo že klientka reaguje. Nikdy jí neříkejte, ať vydrží do konce časovače: přípravek ihned setřete, vypláchněte čistou vodou a zákrok ukončete." },
        { p: "Totéž platí, když na konci otevře oči. Pokud ji oči štípou nebo slzí, nechte ji je zavřít, vypláchněte čistou vodou a dál ji sledujte. Co dělat, když se chemická látka dostane do oka, najdete v lekci [Mimořádné události](lesson:xu-ly-su-co) a případy, kdy klientku odmítnout už při konzultaci, v lekci [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "po-lash-liftingu-pece-poznamky-a-uklid",
      title: "Po lash liftingu: péče, poznámky a úklid",
      blocks: [
        { p: "Klientce řekněte, ať řasy udržuje v suchu tak dlouho, jak výrobce doporučuje, často jeden den. Do té doby žádná řasenka, žádná pára a žádné tření. Výsledek obvykle vydrží asi 6–8 týdnů. Neopakujte lifting dřív, než výrobce doporučuje, a další zákrok objednejte, až naroste dost nových řas." },
        { note: "Do poznámek v [profilu klientky](lesson:khach-hang) ve VaraaAi si zapište velikost formičky, dobu každého roztoku, odstín barvy a datum testu snášenlivosti. Pokud výsledek vyšel krásně, příště ho zopakujte přesně stejně; pokud ne, víte přesně, co upravit.", kind: "tip", title: "Návyk, který se vyplatí" },
        { p: "Po odchodu klientky se vatové tyčinky, tampony, fólie i zbytek namíchaného přípravku vyhazují, nikdy se neuchovávají. Formičky a opakovaně použitelné nástroje se čistí a dezinfikují jako v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
        { p: "Pokud salon přijímá rezervace přes VaraaAi, nastavte u lash liftingu ve svých [službách](lesson:dich-vu) reálnou délku včetně barvení. U klientky, která chce barvení, je na prvním místě test snášenlivosti, proto se [termín](lesson:lich-hen) liftingu rezervuje až po datu testu." },
      ],
    },
  ],
  howTo: {
    title: "Jak na lash lifting a barvení řas krok za krokem",
    id: "jak-na-lash-lifting-a-barveni-ras-krok-za-krokem",
    after: "pred-lash-liftingem-tri-veci-ktere-plati-vzdy",
    lead: "Dvanáct kroků v pořadí, v jakém jsou ve videu lekce. Doba působení jednotlivých roztoků tu uvedena není: vezměte ji z tabulky výrobce.",
    supplies: [
      "Silikonové formičky na lash lifting v několika velikostech a lepidlo na lash lifting",
      "První roztok (zjemňující) a druhý roztok (fixační)",
      "Barva na řasy a obočí, pokud se bude barvit",
      "Čisticí přípravek na řasy bez oleje",
      "Podložky pod oči a potravinářská fólie",
      "Lifting nástroj, vatové tyčinky, navlhčené vatové tampony",
      "Sérum na řasy, pokud je součástí systému",
    ],
    steps: [
      {
        name: "Konzultace a test snášenlivosti",
        text: "Zeptejte se na oči, alergie a na poslední lifting. Klientce s prodlouženými řasami se nejdřív sundají, jako v článku [doplnění a odstranění prodloužených řas](lesson:mi-dam-thao). Pokud se bude barvit, proveďte test snášenlivosti podle návodu výrobce, často 48 hodin před termínem, a datum i výsledek zapište do karty klientky.",
      },
      {
        name: "Očistěte řasy a nechte je úplně oschnout",
        text: "Použijte čisticí přípravek bez oleje. Zbytek řasenky nebo oleje způsobí, že roztok působí nerovnoměrně. Řasy pečlivě osušte a počkejte, až budou úplně suché, protože mokré řasy se na formičce neudrží a sklouznou.",
      },
      {
        name: "Nasaďte podložky pod oči",
        text: "Klientce zajistěte pohodlí se zavřenýma očima a pak přiložte podložky tak, aby zakrývaly všechny spodní řasy. Podložky drží spodní řasy mimo formičku a chrání kůži pod okem před roztokem. Položte je naplocho, aniž by se dotýkaly oka.",
      },
      {
        name: "Vyberte formičku a nasaďte ji k linii řas",
        text: "Velikost formičky zvolte podle délky řas a požadovaného zakroucení a vyzkoušejte, jak sedí, podle tabulky výrobce. Formičku přilepte na horní víčko co nejblíž k linii řas, po oblouku oka od vnitřního koutku k vnějšímu. Formička sedí jen na kůži víčka a nikdy se nedotýká oka.",
        image: { src: img("dan-khuon-uon-mi-sat-chan-mi"), alt: "Konečky prstů v černé rukavici přitlačují růžovou silikonovou formičku na horní víčko klientky, okraj formičky těsně u linie řas, pod okem bílá podložka" },
      },
      {
        name: "Přičešte řasy na formičku",
        text: "Na formičku naneste velmi tenkou vrstvu lepidla na lash lifting. Lifting nástrojem přičesávejte malé skupinky řas nahoru na formičku, od vnitřního koutku k vnějšímu. Každá řasa leží rovně a zvlášť, nekříží se, kořínek stojí těsně u okraje formičky a nezachytí se žádná spodní řasa. Tohle je krok, který děláte pomalu.",
        image: { src: img("chai-mi-len-khuon-bang-que-tach-mi"), alt: "Kovový lifting nástroj v ruce v černé rukavici přičesává přírodní řasy rovně nahoru na růžovou silikonovou formičku, každá řasa leží zvlášť" },
      },
      {
        name: "Naneste první roztok",
        text: "Malou vatovou tyčinkou naneste velmi tenkou vrstvu zjemňujícího roztoku na spodní část řas, od kořínků zhruba do poloviny. Ne na kůži víčka. Ne až ke špičkám, protože špičky jsou jemné a snadno se poškodí.",
        image: { src: img("boi-thuoc-uon-mi-o-phan-duoi-soi-mi"), alt: "Malá vatová tyčinka v ruce v černé rukavici roztírá tenkou bílou vrstvu roztoku na spodní část řas ležících na silikonové formičce" },
      },
      {
        name: "Zakryjte, hlídejte čas a sledujte klientku",
        text: "Přes formičku položte tenký kus potravinářské fólie, aby se udrželo teplo a vlhkost, a nastavte časovač podle tabulky výrobce a typu řas klientky. Nenechávejte roztok působit déle „pro jistotu“: přepracované řasy jsou zkadeřené a křehké. Zatímco čekáte, ptejte se, jestli něco neštípe nebo nepálí; pokud ano, roztok ihned setřete, vypláchněte čistou vodou a zákrok ukončete.",
        image: { src: img("phu-mang-boc-len-khuon-khi-cho-thuoc-uon-mi"), alt: "Kus průhledné potravinářské fólie zakrývá řasy a silikonovou formičku na zavřeném oku klientky, okraj fólie spočívá na bílé podložce" },
      },
      {
        name: "Odstraňte první roztok",
        text: "Suchou vatovou tyčinkou jemně stírejte od kořínků ke špičkám, dokud na řasách nezůstane žádný roztok. Řasy musí na formičce zůstat na místě, proto stírejte velmi lehce a vždy jedním směrem.",
        image: { src: img("lau-thuoc-uon-mi-bang-que-bong-kho"), alt: "Suchá vatová tyčinka v ruce v černé rukavici jemně stírá od kořínků ke špičkám řasy ležící na růžové silikonové formičce" },
      },
      {
        name: "Naneste druhý roztok",
        text: "Fixační roztok se nanáší přesně na stejné místo jako první. Zakryjte fólií, hlídejte čas podle výrobce a pak ho odstraňte suchou vatovou tyčinkou stejně jako předtím.",
      },
      {
        name: "Obarvěte řasy",
        text: "Barvěte jen po negativním testu snášenlivosti. Odstín zvolte podle obočí a vlasů klientky a barvu těsně před použitím namíchejte přesně podle výrobce. Naneste ji na řasy na formičce, jen na řasy a nikdy na kůži, a hlídejte čas podle výrobce. Potom důkladně stírejte navlhčenou vatou, dokud se nepřestane barvit.",
        image: { src: img("lau-sach-thuoc-nhuom-mi-bang-bong-am"), alt: "Navlhčený vatový tampon v ruce v černé rukavici stírá čerstvě obarvené černé řasy na formičce, na vatě je vidět tmavý pruh barvy" },
      },
      {
        name: "Sundejte řasy z formičky",
        text: "Na vatovou tyčinku dejte trochu vody nebo roztoku výrobce pro uvolnění a jemně nadzvedněte řasy z formičky. Žádné tahání ani škubání. Potom formičku sundejte a víčko očistěte.",
        image: { src: img("go-mi-khoi-khuon-uon-mi-nhe-nhang"), alt: "Malá navlhčená vatová tyčinka v ruce v černé rukavici jemně nadzvedává zakroucené řasy ze silikonové formičky na víčku klientky" },
      },
      {
        name: "Pečujte o řasy, porovnejte obě oči a dejte pokyny po zákroku",
        text: "Pokud je součástí systému sérum na řasy, naneste na řasy jeho tenkou vrstvu. Porovnejte obě oči, jestli mají stejné zakroucení i barvu. Sundejte podložky, nechte klientku pomalu otevřít oči, řekněte jí, ať řasy udržuje v suchu tak dlouho, jak výrobce doporučuje, a návštěvu zapište do jejího profilu.",
        image: { src: img("chai-serum-duong-mi-sau-khi-uon"), alt: "Pohled od hlavy lehátka: kartáček na řasy v ruce v černé rukavici pročesává zakroucené řasy klientky, pod oběma očima jsou stále bílé podložky" },
      },
    ],
  },
  faq: [
    {
      q: "Jaké jsou kroky lash liftingu?",
      a: "Konzultace a při barvení test snášenlivosti, očištění bez oleje a osušení, podložky pod oči, formička u linie řas, přičesání řas na formičku, první roztok a jeho odstranění, druhý roztok a jeho odstranění, barvení, sundání řas z formičky, sérum a pokyny po zákroku. Doba působení každého roztoku se řídí tabulkou výrobce.",
    },
    {
      q: "Jak dlouho nechat roztok na lash lifting působit?",
      a: "Jednotné číslo neexistuje. Doba závisí na typu řas klientky a na použitém výrobku, proto ji hlídejte podle tabulky výrobce. Když roztok necháte působit déle „pro jistotu“, řasy zkadeří a zkřehnou.",
    },
    {
      q: "Proč jsou řasy po lash liftingu zalomené nebo křivé?",
      a: "Zalomené jsou, když byla formička posazená dál od linie řas. Křivé jsou, když už při přičesávání na formičce ležely křivě nebo zkříženě. Formičku nasaďte těsně k linii řas a přičesávejte malé skupinky tak, aby každá řasa ležela rovně a zvlášť.",
    },
    {
      q: "Barví se řasy před liftingem, nebo po něm?",
      a: "V lekci se řasy barví po druhém roztoku, dokud jsou ještě na formičce, a to jen po negativním testu snášenlivosti. Barva patří jen na řasy, nikdy na kůži, a stírá se navlhčenou vatou, dokud se nepřestane barvit.",
    },
    {
      q: "Co dělat, když klientku při lash liftingu štípou oči?",
      a: "Přípravek ihned setřete, vypláchněte čistou vodou a zákrok ukončete. Štípání nebo pálení znamená, že se přípravek dostal na kůži, je blízko oka, nebo že klientka reaguje. Pokud se přípravek dostane do oka, vyplachujte velkým množstvím čisté vody a pokud oko zůstane bolestivé, zarudlé nebo je vidění rozmazané, vyhledejte lékaře.",
    },
    {
      q: "Kdy se po lash liftingu můžu zase malovat řasenkou?",
      a: "Řasy udržujte v suchu tak dlouho, jak výrobce doporučuje, často jeden den. Do té doby žádná řasenka, žádná pára a žádné tření.",
    },
  ],
  related: ["lash-lift-hieu-dung", "mi-dam-thao", "mi-chuan-bi", "di-ung-hoa-chat"],
};

export default article;
