import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dap-bot-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-jsou-akrylove-nehty",
  lesson: "dap-bot-hieu-dung",
  category: "nail",
  title: "Co jsou akrylové nehty? Jak akryl tuhne, poměr tekutiny a prášku a bezpečná práce",
  metaTitle: "Co jsou akrylové nehty? Poměr, primer, MMA a bezpečnost",
  metaDescription:
    "Co jsou akrylové nehty, jak akryl tuhne bez lampy, příliš mokrá a suchá kulička, primer, proč se akryl odlepuje, výpary a prach, MMA, doplnění a sundání.",
  keyword: "co jsou akrylové nehty",
  keywords: ["akrylové nehty", "poměr akrylové tekutiny a prášku", "příliš mokrá akrylová kulička", "proč se akryl odlepuje", "co je MMA v akrylu", "potřebují akrylové nehty UV lampu", "jak sundat akrylové nehty"],
  excerpt: "Akrylové nehty se staví z tekutiny a prášku, které tuhnou na vzduchu bez lampy. Poměr, stavba, primer, MMA a jak udržet výpary a prach mimo salon.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dap-bot-acrylic-cho-khach-tai-salon"),
    alt: "Nehtová designérka s tmavými vlasy v nízkém drdolu a v černých rukavicích nanáší akryl blonďaté klientce u kamenného stolu s vestavěným odsáváním prachu",
  },
  takeaways: [
    "Akryl je **tekutina plus prášek**. Jakmile se setkají, reakce začne okamžitě na volném vzduchu, bez lampy, a kulička zatuhne během minut.",
    "Nejdůležitější je **poměr tekutiny a prášku**: dobrá kulička je vlhká, lesklá a kulatá, drží tvar a jen mírně sedne.",
    "Primer se nanáší velmi tence a jen na nehtovou plotýnku. Tekutina, primer a nezatuhlý akryl se **nikdy nedotýkají kůže**.",
    "Tekutina má silné výpary a je hořlavá: místní odsávání u stolu, zavřená víčka, žádné plameny a žádný zbytek tekutiny do dřezu.",
    "Pokud se akryl odlepil, **odpilujte odlepenou část před doplněním**; nikdy na ni nestavějte. Doplnění bývá obvykle každé 2–3 týdny.",
  ],
  intro: [
    "Co jsou akrylové nehty? Jsou to prodloužení postavená z akrylu, technika, která tu je velmi dlouho, je velmi pevná a mnoho klientek ji volí dodnes. Akryl ale neodpouští nedbalost. Špatný poměr, špatná stavba nebo produkt na kůži a nehty se odlepují, lámou, a někdy se u klientky objeví alergie.",
    "Článek vychází z lekce VaraaAi Academy „Akryl: pochopte ho pro trvanlivé a bezpečné nehty“ z kurzu Nehty. Na konci budete rozumět tomu, jak akryl tuhne, podle kuličky poznáte, jestli je příliš mokrá, nebo suchá, budete vědět, proč se akryl odlepuje, a jak si zařídit stůl, aby výpary a prach nezůstávaly v salonu.",
  ],
  sections: [
    {
      id: "jak-akryl-tuhne-bez-lampy",
      title: "Jak akryl tuhne bez lampy",
      blocks: [
        { p: "Systém má dvě části: tekutinu, které se v oboru říká prostě liquid, a prášek. Když se štětec navlhčený tekutinou dotkne prášku, obojí se smísí a reakce začne okamžitě, na volném vzduchu. Během několika minut měkká kulička ztvrdne v pevnou hmotu." },
        { p: "To je největší rozdíl oproti gelu. Gel tvrdne jen v lampě; akryl na nikoho nečeká. Čas na položení a přitlačení kuličky je velmi krátký, takže ruka musí být pevná a rozhodná. Proto by kdokoli, kdo se akryl učí, měl cvičit na cvičných nehtech, než začne pracovat na klientkách." },
      ],
    },
    {
      id: "pomer-tekutiny-a-prasku-spravna-kulicka-prilis-mokra-prilis",
      title: "Poměr tekutiny a prášku: správná kulička, příliš mokrá, příliš suchá",
      blocks: [
        { p: "Správná kulička je vlhká, lesklá a kulatá. Položená na nehet drží tvar, pak se pomalu trochu usadí, aniž by stékala. Každá značka má svůj poměr, takže si přečtěte pokyny výrobce a trénujte ruku, dokud to nebude samozřejmé." },
        { img: { src: img("hat-bot-acrylic-tron-bong-tren-dau-co"), alt: "Špička akrylového štětce se dotýká dózy s růžovým práškem, na štětci sedí kulatá, hladká kulička vlhkého vzhledu", caption: "Správná kulička: kulatá a vlhce lesklá, nekape a není suchá ani drobivá." } },
        {
          table: {
            head: ["Kulička", "Znaky", "Výsledek"],
            rows: [
              ["Správný poměr", "Vlhká, lesklá, kulatá; drží tvar a jen mírně sedne", "Hladký, vlhce lesklý povrch bez důlků po přitlačení"],
              ["Příliš mokrá (hodně tekutiny, málo prášku)", "Stéká, zaplavuje boční stěny a oblast u kůžičky", "Tuhne pomalu a po ztuhnutí je slabá. Nezreagovaná tekutina se může hromadit na kůži, což je jedna z cest k alergii"],
              ["Příliš suchá (málo tekutiny, hodně prášku)", "Zrnitý povrch s drobnými dírkami, drobivý na volném okraji", "Špatně přilne a snadno se odlepuje. Pórovitý povrch nasává nečistoty a barví se"],
            ],
          },
        },
        { img: { src: img("loi-hat-bot-qua-uot-chay-tran-len-da"), alt: "Detail nehtu s růžovou akrylovou vrstvou, která je mnohem příliš mokrá, produkt stéká na kůži u kůžičky a po boku prstu", caption: "Tento obrázek ukazuje chybu: příliš mokrá kulička stekla na kůži kolem nehtu." } },
        { img: { src: img("loi-hat-bot-qua-kho-mat-bot-san-co-lo"), alt: "Detail růžového akrylového nehtu s drsným povrchem plným drobných dírek a drobivým okrajem", caption: "Tento obrázek ukazuje chybu: příliš suchá kulička dává zrnitý důlkovitý povrch a drobivý okraj." } },
        { note: "Svůj poměr zkontrolujete tak, že se podíváte na povrch, který jste právě přitlačili: hladký, vlhce lesklý a bez důlků znamená, že je správný.", kind: "tip", title: "Jak se zkontrolovat" },
      ],
    },
    {
      id: "stavba-akryloveho-nehtu-a-k-cemu-je-primer",
      title: "Stavba akrylového nehtu a k čemu je primer",
      blocks: [
        { p: "Stavbou je akryl úplně jako [stavební gel](lesson:builder-gel-hieu-dung): tenký přímo u kůžičky, tenký na špičce a nejsilnější v apexu nad zátěžovou oblastí, tedy tam, kde nehet opouští nehtové lůžko, mírně směrem dozadu. Zepředu je C-křivka na obou stranách stejná, s rovnými a úhlednými bočními stěnami. U prodloužení na tom záleží ještě víc, protože čím je prodloužení delší, tím větší síla nehet každý den ohýbá." },
        { img: { src: img("cau-truc-mong-bot-diem-apex-nhin-tu-canh-ben"), alt: "Růžové akrylové prodloužení z boku, tenké u kůžičky, nejvyšší uprostřed a k špičce jemně zeštíhlené" } },
        { p: "O tom, jestli akryl dobře přilne, se rozhoduje při přípravě: pracujte nasucho bez odmáčení, zatlačte kůžičku a odstraňte tenkou vrstvu kůže, která ještě lpí na nehtové plotýnce, lehce přeleštěte, aby zmizel lesk, a pak odstraňte prach a mastnotu. Teprve potom přijde primer." },
        { img: { src: img("thoa-primer-mong-chi-tren-mat-mong"), alt: "Nehtová designérka v černých rukavicích nanáší malým štětečkem z víčka lahvičky tenkou vrstvu primeru na přírodní nehet, daleko od kůže", caption: "Primer zůstává jen na nehtové plotýnce, daleko od kůže u kůžičky a v koutcích." } },
        { note: "Existují kyselé a bezkyselinové primery. V obou případech naneste velmi tenkou vrstvu jen na nehtovou plotýnku a nikdy nenechte primer dotknout se kůže, protože může popálit. Který použít, jak ho nanášet a jak dlouho ho nechat schnout, se řídí pokyny značky akrylu, kterou používáte.", kind: "warn", title: "Primer mimo kůži" },
      ],
    },
    {
      id: "proc-se-akryl-u-kuzicky-odlepuje",
      title: "Proč se akryl u kůžičky odlepuje",
      blocks: [
        { p: "Klientka se vrátí po týdnu a akryl se u kůžičky odlepil. Důvod je obvykle jeden z těchto šesti:" },
        {
          ul: [
            "Nehet nebyl důkladně připraven.",
            "Příliš málo primeru, nebo příliš mnoho.",
            "Akryl se dotýká kůže nebo zaplavil koutky.",
            "Příliš tlustý okraj u kůžičky.",
            "Příliš suchá kulička.",
            "Žádný apex, takže se nehet každý den ohýbá.",
          ],
        },
        { img: { src: img("mong-bot-bi-ho-o-chan-mong"), alt: "Detail růžového akrylového nehtu odlepujícího se u kůžičky, okraj akrylu je zvednutý a pod ním je světlá půlměsíčitá mezera", caption: "Akryl odlepený u kůžičky: okraj se zvedl a pod ním zůstala mezera." } },
        { note: "Když vidíte odlepení, nestavějte přes něj. Pod odlepenou částí se může zachytit voda a nečistoty a další akryl je tam zapečetí. Odlepenou část nejdřív odpilujte a pak udělejte doplnění.", kind: "warn", title: "Nikdy nepřekrývejte odlepenou oblast" },
      ],
    },
    {
      id: "vypary-z-akrylu-prach-z-pilovani-a-bezpecne-pracoviste",
      title: "Výpary z akrylu, prach z pilování a bezpečné pracoviště",
      blocks: [
        { p: "Tekutina má velmi silný zápach, rychle se odpařuje a je hořlavá. [Hygienické pokyny města Helsinky](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) to říkají jasně: tam, kde se dělají akrylové nehty, musí mít pracoviště dostatečně účinné místní odsávání a prach z pilování se musí odsávat přímo u zdroje, aby se nešířil salonem. Pravidla se liší stát od státu a město od města, ale zásada je stejná: výpary a prach odsávat přesně tam, kde vznikají, a při pilování nosit roušku." },
        { img: { src: img("dua-mong-bot-tren-mieng-hut-bui-tai-ban"), alt: "Nehtová designérka v roušce a černých rukavicích pilí nehty klientky přímo nad kulatým otvorem odsávání prachu zabudovaným v kamenném stole", caption: "Pilování přímo nad odsáváním: prach je stahován dolů místo toho, aby stoupal k designérce a klientce." } },
        { p: "Pár malých zvyků s tekutinou stojí za to dodržovat každý den:" },
        {
          ul: [
            "Lijte jen málo, tolik, kolik stačí pro jednu klientku, do malé misky (dappen) s víčkem. Kdykoli ji nepoužíváte, zakryjte ji.",
            "Velkou lahev zavřete hned po nalití.",
            "Držte ji daleko od plamenů a zdrojů tepla.",
            "Zbytek tekutiny nikdy nelijte do dřezu. Zlikvidujte ho podle bezpečnostního listu produktu a podle pravidel pro odpad tam, kde pracujete.",
            "Papírové ubrousky nasáklé tekutinou patří do koše s víkem.",
          ],
        },
        { img: { src: img("day-nap-chai-liquid-va-chen-nho-co-nap"), alt: "Ruka v černé rukavici utahuje uzávěr na malé skleněné lahvičce, vedle stojí zakrytá skleněná miska a žlutý koš s víkem" } },
        { p: "K alergii stačí jedna věta: tekutina a akryl, který ještě nezatuhl, se nikdy nesmějí dotknout kůže klientky ani vaší. Zbytek je v lekci [Alergie a chemické látky](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "co-je-mma-v-akrylove-tekutine-a-proc-se-mu-vyhnout",
      title: "Co je MMA v akrylové tekutině a proč se mu vyhnout",
      blocks: [
        { p: "Některé tekutiny se vyrábějí s MMA. V USA nechal Úřad pro kontrolu potravin a léčiv (FDA) v 70. letech stáhnout z trhu tekutiny vyrobené celé z této látky po mnoha případech poškozených nehtů a kůže ([informace FDA](https://www.fda.gov/cosmetics/cosmetic-products/nail-care-products)). V Německu Spolkový ústav pro posuzování rizik (BfR) doporučuje výrobcům nepoužívat MMA v systémech prášku a tekutiny ([stanovisko BfR 014/2012](https://www.bfr.bund.de/cm/349/liquid-agents-for-nail-modelling-with-high-methyl-methacrylate-contents-present-a-health-risk.pdf)). Tekutiny pro profesionály obvykle používají jiné monomery, například EMA." },
        { note: "Kupujte jen jasně označené produkty s bezpečnostním listem od dodavatele, kterému důvěřujete. Neobvykle levné, bez jasného označení, bez bezpečnostního listu: nekupujte.", kind: "warn", title: "Výběr tekutiny" },
      ],
    },
    {
      id: "jak-casto-potrebuji-akrylove-nehty-doplnit-a-jak-se-sundavaj",
      title: "Jak často potřebují akrylové nehty doplnit a jak se sundávají",
      blocks: [
        { p: "Jak nehet roste, akryl se pomalu posouvá ke špičce a bere s sebou apex. Nehet je nahoře těžký a snáz se láme a odlepuje. Klientka by se obvykle měla vracet každé 2–3 týdny na doplnění. Buďte k ní upřímní: akryl je velmi pevný, ale přírodní nehet pod ním pořád potřebuje šetrnou péči. Žádné dloubání a nepoužívat nehty jako nástroje k páčení nebo otevírání věcí." },
        { p: "Akryl se rozpouští v acetonu, ale trvá to znatelně déle než u gelu. Nejdřív zbruste většinu akrylu, namočte ho v acetonu a jemně odsuňte jen ty části, které změkly. Nikdy nepáčte a nikdy neodlamujte. Kroky jsou stejné jako v lekci [jak řádně sundat gel](lesson:thao-gel); jen to chce víc trpělivosti." },
        { img: { src: img("u-acetone-bang-giay-bac-de-thao-bot"), alt: "Ruka klientky na polštářku s pěti konečky prstů obalenými fólií, vedle stojí malé přesýpací hodiny", caption: "Odmáčení v acetonu zabere čas, u akrylu déle než u gelu." } },
        { p: "Až vám bude tohle jasné, přejděte k praktickému článku [akrylové nehty postup krok za krokem](lesson:dap-bot-acrylic) a procvičte si nabírání kuličky a stavění třemi kuličkami na formě." },
      ],
    },
    {
      id: "evidence-akrylove-tekutiny-a-prasku-ve-skladu",
      title: "Evidence akrylové tekutiny a prášku ve skladu",
      blocks: [
        { p: "Tekutina a prášek musí pocházet z ověřeného zdroje a je lepší se vyhnout tomu, že vám uprostřed práce dojdou a narychlo koupíte něco bez označení. Ve VaraaAi můžete tyto produkty přidat do [skladu](lesson:kho-hang), takže víte, kdy objednat. Historie alergií každé klientky patří do její [karty klientky](lesson:khach-hang), aby kdokoli, kdo ji příště obsluhuje, věděl dřív, než otevře tekutinu." },
      ],
    },
  ],
  faq: [
    {
      q: "Potřebují akrylové nehty UV nebo LED lampu?",
      a: "Ne. Když se štětec navlhčený tekutinou dotkne prášku, reakce začne okamžitě na volném vzduchu a kulička zatuhne během několika minut bez jakékoli lampy. Protože akryl nečeká, musí designérka každou kuličku položit a přitlačit rozhodně.",
    },
    {
      q: "Jaký je správný poměr tekutiny a prášku u akrylu?",
      a: "Správná kulička je vlhká, lesklá a kulatá. Položená na nehet drží tvar, pak se trochu usadí, aniž by stékala, a po přitlačení je povrch hladký, vlhce lesklý a bez důlků. Každá značka má svůj poměr, takže si přečtěte pokyny a nejdřív cvičte na cvičných nehtech.",
    },
    {
      q: "Proč se mi akryl u kůžičky odlepuje?",
      a: "Obvykle kvůli spěchané přípravě, příliš malému nebo příliš velkému množství primeru, akrylu na kůži, příliš tlustému okraji u kůžičky, příliš suché kuličce nebo vrstvě bez apexu. Nikdy nestavějte přes odlepenou oblast: nejdřív odlepenou část odpilujte a pak doplňte.",
    },
    {
      q: "Co je MMA v akrylových nehtech?",
      a: "MMA je látka, která se používala k výrobě akrylové tekutiny. Americký FDA nechal stáhnout z trhu tekutiny vyrobené celé z MMA po mnoha případech poškozených nehtů a kůže a německý BfR doporučuje výrobcům nepoužívat MMA v systémech prášku a tekutiny. Profesionální tekutiny obvykle používají jiné monomery, například EMA.",
    },
    {
      q: "Jak často se akrylové nehty doplňují?",
      a: "Obvykle každé 2–3 týdny. Jak nehet roste, akryl i apex se posouvají ke špičce, takže je nehet nahoře těžký a snáz se láme a odlepuje. Včasné doplnění vrátí stavbu tam, kam patří.",
    },
    {
      q: "Dají se akrylové nehty sundat acetonem?",
      a: "Ano. Akryl se v acetonu rozpouští, ale trvá to znatelně déle než u gelu. Designérka zbrousí většinu, nehty namočí v acetonu a jemně odsune jen změklý produkt. Akryl se nikdy nesmí páčit ani odlamovat z nehtu.",
    },
  ],
  related: ["dap-bot-acrylic", "fill-mong-hieu-dung", "noi-mong-form-hieu-dung", "di-ung-hoa-chat"],
};

export default article;
