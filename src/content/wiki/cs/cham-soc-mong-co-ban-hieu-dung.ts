import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-mong-co-ban-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-je-manikura-a-pedikura",
  lesson: "cham-soc-mong-co-ban-hieu-dung",
  category: "nail",
  title: "Co je manikúra a pedikúra: kůžička, stříhání nehtů na nohou, hygiena pedikúrní vaničky a klasický lak",
  metaTitle: "Co je manikúra a pedikúra: 7 věcí, které je třeba znát",
  metaDescription:
    "Co je manikúra a pedikúra: proč se živá kůže neřeže, nehty na nohou se stříhají rovně, hygiena pedikúrní vaničky, diabetes, ztvrdlá kůže, lak a gel.",
  keyword: "co je manikúra a pedikúra",
  keywords: ["stříhat nehtovou kůžičku", "jak správně stříhat nehty na nohou", "hygiena pedikúry", "pedikúra pro diabetiky", "klasický lak nebo gel lak", "zarostlý nehet po zastřižení koutků", "odstraňovat ztvrdlou kůži na patách"],
  excerpt: "Základní manikúra a pedikúra s klasickým lakem vypadá jednoduše. Sedm věcí, které musí designérka chápat, aby klientky odcházely s hezkými nehty, zdravou kůží a klidem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("mong-tay-son-thuong-mau-do-dang-cho-kho"),
    alt: "Obě ruce klientky položené na krémovém polštářku s čerstvě nalakovanými lesklými červenými nehty, vedle nich lahvička červeného laku na nehty",
  },
  takeaways: [
    "Cílem služby jsou **zdravé nehty a zdravá kůže**. Barva je jen poslední část.",
    "Nikdy neřežte živý kožní záhyb u spodiny nehtu. Odstraňte jen tenkou odumřelou tkáň na nehtové plotýnce a suché odlepené šupinky.",
    "Nehty na nohou se **stříhají rovně**, rohy se jen nepatrně zjemní, nikdy se nezařezává do koutků a okraj je v úrovni špičky prstu.",
    "Pro každou klientku jednorázová fólie ve vaničce na nohy; pedikúrní nástroje vždy sterilizované a skladované odděleně (podle pokynů města Helsinky; pravidla tam, kde pracujete, se mohou lišit).",
    "Vždy se ptejte na diabetes a prokrvení. Vředy, rány nebo ztluštělé či změněné nehty znamenají neošetřovat a doporučit lékaře.",
  ],
  intro: [
    "Co je manikúra a pedikúra s klasickým lakem? Často se považuje za práci pro začátečníky. Ve skutečnosti jde o službu, která klientce nejlépe ukáže, jestli je váš salon pečlivý a čistý: sleduje, jak otevíráte sáček s nástroji, vyložíte vaničku na nohy a držíte kleštičky u její kůže.",
    "Článek vychází z lekce VaraaAi Academy „Základní manikúra a pedikúra: pochopte je pro zdravé a krásné ruce a nohy“ z kurzu Nehty. Potom dokážete klientce vysvětlit, proč se hluboko neřeže, stříhat nehty na nohou tak, aby nezarůstaly, dodržovat hygienická pravidla pro vaničku na nohy a poznat, kdy postupovat jemně nebo říct ne.",
  ],
  sections: [
    {
      id: "co-je-manikura-a-pedikura-a-proc-se-nestriha-ziva-kuze",
      title: "Co je manikúra a pedikúra a proč se nestříhá živá kůže?",
      blocks: [
        { p: "Začněte účelem. U základní manikúry nebo pedikúry je lak až na konci. Hlavní je zdravý nehet a zdravá kůže: pěkně zastřižené a zapilované nehty, měkká čistá kůže kolem nich, nohy, které jsou lehké. Pozorná designérka také bývá první, kdo si u klientky všimne něčeho neobvyklého na nehtech nebo kůži a doporučí jí lékaře." },
        { p: "Tento účel vysvětluje pravidlo o kůži. Nehet roste z matrixu pod kožním záhybem u spodiny nehtu. Ten živý kožní záhyb funguje jako těsnění a brání bakteriím v přístupu k místu, kde nehet vzniká. Živá kůže se proto neřeže." },
        { img: { src: img("mat-cat-dau-ngon-tay-mam-mong-va-nep-da"), alt: "Ilustrace průřezu špičkou prstu, na které je vidět nehtová plotýnka na nehtovém lůžku a její kořen ukrytý pod kožním záhybem u spodiny", caption: "Nehet roste z matrixu pod kožním záhybem u své spodiny. Ten živý záhyb matrix utěsňuje a chrání." } },
        { p: "Designérka odstraňuje jen dvě věci: tenkou čirou odumřelou tkáň přilepenou na nehtové plotýnce a suché odlepené šupinky kůže. Podrobněji je to vysvětleno v článku [co je gel lak](lesson:gel-hieu-dung)." },
        { img: { src: img("kem-chi-cat-manh-da-chet-da-bong"), alt: "Nehtová designérka v černých rukavicích špičkou malých kleštiček odstraňuje suchou odlepenou šupinku kůže u přírodního nehtu klientky", caption: "Kleštičky se dotýkají jen odumřelé odlepené šupinky, nikdy živé kožní řasy." } },
        { p: "Častá situace: klientka je zvyklá na velmi hluboce vystřižené kůžičky a chce ještě hlouběji. Řezání do živé kůže vypadá dnes úhledně, ale kůže často dorůstá silnější a drsnější, snadno se tvoří záděry a každý řez je vstupní branou pro infekci." },
        { note: "Když klientka na hlubokém střihu kůžičky trvá, neustupujte. Vysvětlete jí alternativu: jemné zatlačení zpět, odstranění odumřelé tkáně a každodenní olejíček na nehtovou kůžičku. Objednejte ji znovu za pár týdnů, ať sama vidí, o kolik je kůže měkčí.", kind: "tip", title: "Co říct klientce" },
      ],
    },
    {
      id: "jak-spravne-strihat-nehty-na-nohou-rovne-nikdy-do-koutku",
      title: "Jak správně stříhat nehty na nohou: rovně, nikdy do koutků",
      blocks: [
        { p: "U nehtů na nohou platí jedno zlaté pravidlo: stříhat rovně a koutky zakulatit jen velmi nepatrně. Nestříhejte dolů v hlubokém oblouku po stranách, nezařezávejte do koutků a nestříhejte příliš nakrátko. Okraj nehtu v úrovni špičky prstu je tak akorát." },
        { img: { src: img("mong-chan-cat-thang-ngang-dung-cach"), alt: "Detail palce nohy shora, přírodní nehet zastřižený rovně, okraj je v úrovni špičky prstu", caption: "Správně: rovný okraj s nedotčenými rohy, jen zjemněnými, aby nebyly ostré." } },
        { p: "Důvod je v tom, jak nehet roste. Když se koutky vystříhají hluboko, nehet může při dorůstání zarůst do kůže a stát se zarostlým nehtem: oteklým, zarudlým, bolestivým a občas infikovaným. Stejně může skončit i příliš nakrátko zastřižený nehet. [Stránka NHS o zarostlém nehtu](https://www.nhs.uk/conditions/ingrown-toenail/) je jedním ze zdrojů, které lekce uvádí." },
        { img: { src: img("loi-cat-mong-chan-cong-sau-vao-khoe"), alt: "Detail palce nohy s nehtem zastřiženým do zaobleného půlměsíce, oba koutky vystřižené hluboko do boků", caption: "Příklad chyby: zakulacený střih hluboko do obou koutků. Při dorůstání se hrana snadno zařízne do kůže." } },
        { p: "Tuto radu má klientka odnést domů: když si sama stříhá nehty na nohou, stříhá rovně a koutky nechává být. Pokud nehet zaroste do kůže a zčervená a bolí, má jít včas k lékaři." },
      ],
    },
    {
      id: "hygiena-pedikurni-vanicky-a-nastroju",
      title: "Hygiena pedikúrní vaničky a nástrojů",
      blocks: [
        { p: "Toto je nejdůležitější část pedikúry. Teplá, vlhká vanička na nohy je místo, kde bakterie a houby velmi snadno rostou, pokud se s ní nezachází správně. Lekce vychází z [hygienických pokynů města Helsinky](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf), které jsou také základem lekce [nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
        {
          table: {
            head: ["Položka", "Jak se s ní zachází", "Kdy"],
            rows: [
              ["Vanička na nohy", "Jednorázová fólie; vanička se vyčistí a pak vydezinfikuje", "Nová fólie pro každou klientku; vanička po každé klientce"],
              ["Pedikúrní nástroje", "Vždy sterilizované a uložené odděleně", "Po každé klientce"],
              ["Kovové kleštičky a zatlačovače", "Vyčištěné a pak sterilizované, protože mohou porušit kůži", "Po každé klientce"],
              ["Papírové pilníky, leštičky, dřevěné tyčinky, separátory prstů", "Na jedno použití: po použití vyhodit", "Nová sada pro každou klientku"],
            ],
          },
        },
        { img: { src: img("bon-ngam-chan-lot-tui-dung-mot-lan"), alt: "Bílá vanička na nohy vyložená čirou jednorázovou plastovou fólií, ruka v černé rukavici ji napouští teplou vodou ze sprchové hlavice", caption: "Nová fólie pro každou klientku. Vanička se i s fólií po každé klientce vyčistí a vydezinfikuje." } },
        { p: "U manikúry je to stejné: čistota je první, čeho si klientka všimne. Před každou klientkou si umyjte a vydezinfikujte ruce a sáček s nástroji otevřete přímo před ní. Když to klientky vidí, uklidní je to." },
        { img: { src: img("mo-tui-dung-cu-tiet-trung-truoc-mat-khach"), alt: "Nehtová designérka v černých rukavicích roztrhává sterilizační sáček s kleštičkami a zatlačovačem před usmívající se klientkou u mramorového stolu" } },
        { note: "Hygienická pravidla se v jednotlivých zemích liší. Výše uvedené body vycházejí z pokynů města Helsinky; zjistěte si pravidla, která platí tam, kde pracujete. Tento článek je pomůcka pro výuku, ne povolení k činnosti.", kind: "warn", title: "Pravidla se místo od místa liší" },
      ],
    },
    {
      id: "pedikura-pro-klientky-s-diabetem-nebo-s-poruchami-prokrveni",
      title: "Pedikúra pro klientky s diabetem nebo s poruchami prokrvení",
      blocks: [
        { p: "U některých klientek musí být designérka mnohonásobně opatrnější: u klientek s diabetem nebo s poruchami prokrvení nohou a chodidel. Proto se před začátkem vždy zeptejte. Jejich nohy mohou mít sníženou citlivost, takže si nemusí všimnout, že je voda příliš horká nebo že se poškrábaly, a i malé škrábnutí se hojí dlouho." },
        {
          ul: [
            "Jen vlažná voda.",
            "Krátká koupel.",
            "Žádné řezání kůže, žádné čepele.",
            "Velmi jemné pilování.",
          ],
        },
        { img: { src: img("mong-chan-day-doi-mau-khong-nen-lam"), alt: "Detail horní strany nohy na krémovém ručníku, nehet na palci je ztluštělý, zakalený a zežloutlý, na rozdíl od ostatních nehtů", caption: "Ztluštělý, změněný nehet je znamení, že se neošetřuje. Designérka nediagnostikuje; doporučí lékaře." } },
        { note: "Nehtové designérky nediagnostikují. Vředy, rány, silné nebo změněné nehty či zarostlý nehet znamenají neošetřovat a doporučit lékaře nebo odborníka na péči o nohy. Lekce [Kdy službu neprovádět](lesson:khi-nao-khong-lam) tyto případy popisuje podrobně.", kind: "warn", title: "Kdy říct ne" },
      ],
    },
    {
      id: "ztvrdla-kuze-na-patach-vyhladit-ji-ne-celou-odstranit",
      title: "Ztvrdlá kůže na patách: vyhladit ji, ne celou odstranit",
      blocks: [
        { p: "Ztvrdlá kůže je kůže, která zesílí, aby chránila nohu v místech velkého tlaku, jako je pata a chodidlo. Úkolem designérky je ji změkčit a vyhladit, ne celou sundat. Použijte jemný pilník na chodidla a vedte ho lehce podle pokynů nástroje." },
        { img: { src: img("dua-chan-min-lam-min-vet-chai-o-got"), alt: "Nehtová designérka v černých rukavicích drží klientce jednou rukou chodidlo a druhou lehce vede plochý pilník na chodidla po patě", caption: "Jemný pilník na chodidla: k vyhlazení kůže stačí pár lehkých tahů." } },
        { p: "Nepoužívejte čepele na ztvrdlou kůži ani struhadla, pokud nejste vyškolená a pokud to místo, kde pracujete, nedovoluje. Když sundáte příliš, noha je citlivá, snadno se poškrábe a ztvrdlá kůže obvykle dorůstá silnější." },
      ],
    },
    {
      id: "klasicky-lak-a-gel-v-cem-je-rozdil",
      title: "Klasický lak a gel: v čem je rozdíl",
      blocks: [
        {
          table: {
            head: ["Bod", "Klasický lak", "Gel"],
            rows: [
              ["Jak schne", "Rozpouštědla se odpaří do vzduchu, lampa není potřeba", "Potřebuje lampu"],
              ["Sundání", "Odlakovač, k nehtům velmi šetrný", "Sundání vyžaduje víc péče"],
              ["Jak dlouho vydrží", "Měkčí; obvykle vypadá dobře několik dní až zhruba týden", "Vydrží déle"],
              ["Úplně tvrdý", "Povrch rychle zaschne, pod ním to trvá několik hodin", "Vytvrzený v lampě"],
            ],
          },
        },
        { p: "Ani jedno není pro každou klientku lepší. Pomozte každé vybrat podle toho, co potřebuje. Pokud zvolí gel, příprava je trochu jiná: viz [jak nanášet gel lak](lesson:son-gel)." },
      ],
    },
    {
      id: "masaz-hydratace-a-rady-po-zakroku",
      title: "Masáž, hydratace a rady po zákroku",
      blocks: [
        { p: "S masáží a hydratací nespěchejte. To je chvíle, kdy se klientka nejvíc uvolní a na váš salon nejdéle vzpomíná. Krém udržuje kůži měkkou a olejíček na nehtovou kůžičku brání vysychání a praskání kůže kolem nehtů. Pamatujte na jeden technický bod: před lakováním setřete krém a olej z nehtové plotýnky, jinak lak nedrží." },
        { p: "Rady pro klientku, než odejde:" },
        {
          ul: [
            "Lak potřebuje několik hodin, než úplně ztvrdne: vyhněte se horké vodě a hned si neobouvejte uzavřenou obuv.",
            "Každý den používejte olejíček na nehtovou kůžičku a na mytí nádobí a úklid noste rukavice.",
            "Doma si také stříhejte nehty na nohou rovně a nezařezávejte do koutků.",
            "Pokud nehet zaroste do kůže, zčervená a bolí, jděte včas k lékaři.",
          ],
        },
        { img: { src: img("mong-chan-son-do-sau-buoi-cham-soc"), alt: "Dvě nohy klientky vedle sebe na krémovém ručníku, deset krátkých nehtů na nohou nalakovaných lesklou červenou, právě sundané separátory prstů leží vedle" } },
        { p: "Správně provedená základní manikúra a pedikúra je důvod, proč se klientky vracejí každý měsíc. Ve VaraaAi si do [karty klientky](lesson:khach-hang) poznamenejte, co je důležité, třeba diabetes, alergie nebo sklon k zarůstání nehtů, aby to celý tým věděl a příště dával pozor. Klientky, které chodí pravidelně každý měsíc, se hodí i pro [věrnostní kartu](lesson:the-khach-quen). Každý pohyb od sundání starého laku po top coat je v praktickém článku [jak udělat manikúru a pedikúru](lesson:cham-soc-mong-co-ban)." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je manikúra a pedikúra: má se při ní stříhat nehtová kůžička?",
      a: "Živý kožní záhyb u spodiny nehtu neřežte, protože utěsňuje a chrání matrix nehtu. Jemně ho zatlačte zpět a odstraňte jen tenkou odumřelou tkáň přilepenou na nehtové plotýnce a suché odlepené šupinky. Zastřižená živá kůže obvykle dorůstá silnější a drsnější, s víc záděrami, a každý řez je vstupní branou pro infekci.",
    },
    {
      q: "Jak se správně stříhají nehty na nohou?",
      a: "Stříhejte rovně, koutky zakulaťte jen velmi nepatrně, nezařezávejte do koutků a nestříhejte příliš nakrátko. Správný je okraj nehtu v úrovni špičky prstu. Hluboko vystřižené koutky nebo příliš krátce zastřižené nehty snadno zarostou do kůže.",
    },
    {
      q: "Mohou lidé s diabetem na pedikúru do salonu?",
      a: "Designérka to musí vědět předem a pracovat velmi jemně: jen vlažná voda, krátká koupel, žádné řezání kůže, žádné čepele a velmi jemné pilování. Nohy mohou mít sníženou citlivost a škrábance se hojí pomalu. Vředy, rány nebo ztluštělé či změněné nehty znamenají neošetřovat a klientka by měla jít k lékaři nebo k odborníkovi na péči o nohy.",
    },
    {
      q: "Jak dlouho vydrží klasický lak a jak dlouho schne?",
      a: "Klasický lak obvykle vypadá dobře několik dní až zhruba týden. Povrch rychle zaschne, ale pod ním trvá několik hodin, než úplně ztvrdne, proto se po tu dobu vyhněte horké vodě a hned si neobouvejte uzavřenou obuv.",
    },
    {
      q: "Má se ztvrdlá kůže na patách odstranit úplně?",
      a: "Ne. Ztvrdlá kůže je zesílená kůže, která chrání nohu v místech tlaku. Jen se změkčuje a vyhlazuje jemným pilníkem na chodidla. Když sundáte příliš, bolí to, snadno se to poškrábe a ztvrdlá kůže obvykle dorůstá silnější. Čepele na ztvrdlou kůži jsou jen pro vyškolené osoby tam, kde je to dovoleno.",
    },
    {
      q: "Jak má salon čistit pedikúrní vaničku na nohy?",
      a: "Podle hygienických pokynů města Helsinky, z nichž lekce vychází, dostane vanička pro každou klientku jednorázovou fólii a po každé klientce se vyčistí a pak vydezinfikuje. Pedikúrní nástroje se vždy sterilizují a ukládají odděleně. Pravidla se v jednotlivých zemích liší, proto si ověřte ta, která platí tam, kde pracujete.",
    },
  ],
  related: ["cham-soc-mong-co-ban", "ve-sinh-dung-cu", "khi-nao-khong-lam", "gel-hieu-dung"],
};

export default article;
