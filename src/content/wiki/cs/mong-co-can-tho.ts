import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-co-can-tho/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "potrebuji-nehty-dychat",
  lesson: "mong-co-can-tho",
  category: "tips",
  title: "Potřebují nehty dýchat? Pravda o pauze mezi gelovými manikúrami",
  metaTitle: "Potřebují nehty dýchat? Kdy dát pauzu od gel laku",
  metaDescription:
    "Potřebují nehty dýchat mezi gelovými manikúrami? Co nehty skutečně poškozuje, kdy přestat a zeptat se lékaře a jak nehty udržet zdravé při stálém nošení gelu.",
  keyword: "potřebují nehty dýchat",
  keywords: [
    "je pauza mezi gelovými manikúrami nutná",
    "škodí gelové nehty pořád",
    "kdy dát nehtům pauzu",
    "slabé nehty po gel laku",
    "gelové nehty při plísni nehtů",
    "jak udržet nehty zdravé s gelem",
  ],
  excerpt: "Nehty nedýchají, takže „nechat je dýchat“ je nezdraví. Nehty oslabuje to, jak se gel sundává a jak se pilují, a existují situace, kdy opravdu máte přestat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-soi-mong-khach-bang-den-lup"),
    alt: "Nehtová designérka v černém oblečení a černých rukavicích zblízka zkoumá nehty klientky pod kulatou lupou s lampou u mramorového stolu v elegantním salonu",
  },
  takeaways: [
    "**Nehty nedýchají.** Viditelná část nehtu je keratin a vzduch nepotřebuje.",
    "Nehet se vyživuje z **nehtového kořene pod kůží**, prostřednictvím cév.",
    "Nehty ztenčuje **odlupování gelu, příliš silné broušení povrchu nehtu a špatné sundávání**.",
    "Pauzu si dejte, když je nehet **tenký, bolestivý, divně zbarvený, nebo máte podezření na plísňovou infekci**, a než budete pokračovat, zeptejte se lékaře nebo lékárníka.",
    "Při správné péči, s **olejíčkem každý den a gelem sundávaným v salonu**, můžete gel nosit nepřetržitě a nehty zůstanou v dobré kondici.",
  ],
  intro: [
    "Potřebují nehty dýchat a máte jim po pár gelových manikúrách dopřát chvíli bez gelu, aby se „nadechly“? Tuhle radu slyší mnoho lidí od kamarádek a rodiny. Stručná odpověď: nehty nedýchají. To neznamená, že pauzu nikdy nepotřebují. Potřebují ji z jiných důvodů a znalost skutečných důvodů nehty drží zdravé.",
    "Tento článek vychází z lekce „Potřebují nehty mezi gelovými manikúrami ‚dýchat‘?“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice ze salonu Moja Beauty v Helsinkách. Na konci budete vědět, odkud nehet bere výživu, co ho skutečně poškozuje, kdy přestat a jak o nehty pečovat mezi návštěvami.",
  ],
  sections: [
    {
      id: "fakt-nehty-nedychaji",
      title: "Fakt: nehty nedýchají",
      blocks: [
        { p: "Tvrdá část nehtu, kterou vidíte a lakujete, se nazývá nehtová ploténka. Je tvořená keratinem v mnoha tenkých vrstvách naskládaných na sobě a vzduch nepotřebuje. Překrytí gelem ji „neudusí“." },
        { p: "Nehet se vyživuje z nehtového kořene, což je část ukrytá pod kůží u báze nehtu. Právě tam cévy přivádějí živiny a vzniká nový nehet, který se postupně posouvá ke špičce prstu. To, zda nehet vyroste silný, nebo slabý, tedy nemá nic společného s tím, jestli je jeho povrch holý." },
        { img: { src: img("mat-cat-dau-ngon-tay-goc-mong-va-mach-mau"), alt: "Ilustrace podélného řezu špičkou prstu, na které je nahoře nehtová ploténka, nehtový kořen skrytý pod kožním záhybem a pod ním cévy", caption: "Nehtová ploténka je nahoře. Nehet se vyživuje z kořene pod kůží, prostřednictvím cév." } },
        { note: "Několik týdnů bez gelu nehty nezpevní tak, jak si mnoho lidí myslí. Pokud po pauze vypadají lépe, je to obvykle proto, že poškozená část dorostla a byla ostřižena, nebo proto, že se nehty už nesundávají špatným způsobem.", kind: "info", title: "Co tedy dělá „nechat nehty dýchat“?" },
      ],
    },
    {
      id: "co-nehty-po-gelu-opravdu-oslabuje",
      title: "Co nehty po gelu opravdu oslabuje",
      blocks: [
        { p: "Když se nehty po období nošení gelu ztenčí, příčinou jsou ztracené vrstvy, ne nedostatek vzduchu. Takto k tomu nejčastěji dochází:" },
        {
          table: {
            head: ["Co se děje", "Co to dělá s nehtem"],
            rows: [
              ["Odlupování gelu doma", "Gel strhne vrchní vrstvu keratinu"],
              ["Příliš silné broušení povrchu", "Každou návštěvou zmizí další vrstva"],
              ["Špatné sundání", "Škrábání nebo broušení dřív, než gel změkne, nehet ztenčí"],
            ],
          },
        },
        { img: { src: img("cha-nham-nhe-mat-mong-truoc-khi-son-gel"), alt: "Nehtová designérka v černých rukavicích jemně matuje přírodní nehet klientky bílým leštícím blokem, v pozadí lampa na gel", caption: "Před gelem stačí odstranit leskem. Silnější broušení gel lépe nedrží, jen nehet ztenčí." } },
        { p: "Ztenčený nehet sám znovu nezesílí, musíte počkat, až doroste nový. Nehty na rukou rostou asi 3 mm za měsíc a zcela nový nehet vyroste zhruba za 4–6 měsíců. Jak nehet vypadá po odloupnutí, názorně ukazuje článek [co loupání gel laku dělá s vašimi nehty](lesson:tu-cay-son-gel)." },
        { img: { src: img("mong-mong-tach-lop-o-dau-mong"), alt: "Detail krátkého, tenkého přírodního nehtu s trhlinou a lehce bílou špičkou na ruce stylistky v černé rukavici" } },
        { p: "Nehet, který po správném sundání gelu vypadá lehce bíle a suše, je naopak obvykle jen dočasně dehydratovaný odstraňovačem. Pár dní olejíčku na nehtovou kůžičku a je méně suchý." },
        { img: { src: img("mong-trang-kho-sau-khi-thao-gel"), alt: "Detail přírodního nehtu těsně po sundání gelu, povrch lehce bílý a suchý, položený na prstech nehtové designérky v černých rukavicích", caption: "Bílý a suchý po sundání: obvykle dočasná dehydratace, ne poškození." } },
      ],
    },
    {
      id: "kdy-nehtum-dat-pauzu",
      title: "Kdy nehtům dát pauzu",
      blocks: [
        { p: "Nehty pauzu na dýchání nepotřebují, ale jsou situace, kdy je třeba gel přestat nosit. Je to tehdy, když je s nehtem něco v nepořádku:" },
        {
          ul: [
            "Nehet je **tenký**, měkký a pod lehkým tlakem se ohýbá.",
            "Nehet nebo kůže kolem něj je **bolestivá**.",
            "Nehet je **divně zbarvený**: nažloutlý, nazelenalý nebo nahnědlý, nebo s neobvyklými pruhy.",
            "**Máte podezření na plísňovou infekci**, nebo se nehet odděluje od nehtového lůžka.",
          ],
        },
        { img: { src: img("mong-doi-mau-can-hoi-bac-si"), alt: "Detail přírodního nehtu žloutnoucího na špičce se známkami oddělování od nehtového lůžka, položeného na ruce stylistky v černé rukavici", caption: "Zbarvený nehet oddělující se od lůžka: přestaňte a zeptejte se lékaře nebo lékárníka." } },
        { note: "Pokud se na vašich nehtech objeví některé z těchto znamení, než budete pokračovat, zeptejte se lékaře nebo lékárníka. Nehtové designérky nediagnostikují a svědomitý salon odmítne pracovat na problémovém nehtu, dokud ho nenecháte vyšetřit.", kind: "warn", title: "Nejdřív se zeptejte lékaře" },
        { p: "Během pauzy mějte nehty krátké, aby se tenké méně lámaly, každý den používejte olejíček na nehtovou kůžičku a počkejte, až doroste nový nehet. Až budou nehty v pořádku, nebo vám lékař řekne, že je to v pořádku, můžete se vrátit k obvyklé rutině." },
      ],
    },
    {
      id: "nepretrzite-noseni-gelu-a-zdrave-nehty",
      title: "Nepřetržité nošení gelu a zdravé nehty",
      blocks: [
        { p: "Lekce to říká jednoduše: při správné péči se gel dá nosit nepřetržitě a nehty zůstanou v pořádku. „Správně“ znamená několik jednoduchých návyků:" },
        {
          ol: [
            "**Každý den používejte olejíček na nehtovou kůžičku** na nehet i kůži kolem, i když máte gel.",
            "**Nechte gel sundat v salonu**, nejdřív se změkčí a pak se jemně sundá, bez loupání a škrábání.",
            "**Nepoužívejte nehty jako nástroje** a při dlouhých mokrých pracích noste rukavice.",
            "**Choďte na doplnění včas**, aby se gel neposouval ke špičce a nehet se nelámal snáze.",
          ],
        },
        { img: { src: img("nho-dau-duong-quanh-mong-son-gel"), alt: "Nehtová designérka v černých rukavicích kape kapku zlatavého olejíčku na kůži u kořene klientčina červeného gelového nehtu na polštářku pod ruce" } },
        { p: "Pokud máte od přírody tenké nehty, které se často lámou, zeptejte se designérky na BIAB: vrstva stavebního gelu zabrání tomu, aby se nehet každý den ohýbal dozadu. Rozdíl vysvětluje článek [BIAB nebo gel lak](lesson:gel-biab-bot-gelx). Zlozvyky, kvůli kterým se gel odlepuje předčasně a svádí k odloupnutí, jsou v článku [5 zlozvyků, kvůli kterým se gelové nehty odlepují](lesson:5-thoi-quen-gel-bong)." },
      ],
    },
    {
      id: "zeptejte-se-salonu-pred-dalsi-sadou",
      title: "Zeptejte se salonu před další sadou",
      blocks: [
        { p: "Nevíte, jestli jsou vaše nehty v pořádku, nebo jestli máte přestat? Vyfoťte nehty a nejdřív se salonu [zeptejte v chatu](lesson:chat-voi-salon), a až budete vědět, [rezervujte online](lesson:dat-lich-online). Tato lekce pochází ze salonu Moja Beauty v Helsinkách, jeho služby najdete a rezervovat se můžete na [stránce rezervací salonu Moja Beauty](/b/moja-beauty). Ze strany nehtové designérky podrobně vysvětluje, proč se nehty ztenčují a kdy klientce doporučit pauzu, článek [poškozuje sundávání gelu nehty](lesson:thao-gel-hieu-dung)." },
      ],
    },
  ],
  faq: [
    {
      q: "Potřebují nehty dýchat?",
      a: "Ne. Viditelná část nehtu je keratin a vzduch nepotřebuje. Nehet se vyživuje z kořene pod kůží prostřednictvím cév, takže překrytí povrchu gelem ho o vzduch nepřipraví.",
    },
    {
      q: "Je potřeba pauza mezi gelovými manikúrami?",
      a: "Ne, pokud jsou vaše nehty zdravé a gel se správně nanáší i sundává. Pauzu si dejte, když je nehet tenký, bolestivý, divně zbarvený nebo máte podezření na plísňovou infekci, a než budete pokračovat, zeptejte se lékaře nebo lékárníka.",
    },
    {
      q: "Škodí gelové nehty, když je nosím pořád?",
      a: "Při správné péči se gel dá nosit nepřetržitě a nehty zůstanou v pořádku. Záleží na tom, aby se gel sundával v salonu, nikdy se neodlupoval, povrch nehtu se příliš nebrousil a mezi návštěvami se každý den používal olejíček na nehtovou kůžičku.",
    },
    {
      q: "Proč mám po gelu slabé a tenké nehty?",
      a: "Nehty se ztenčí kvůli strženým vrstvám, ne kvůli nedostatku vzduchu. Tři nejčastější příčiny jsou odlupování gelu, příliš silné broušení povrchu nehtu a špatné sundávání. Ztenčený nehet zesílí, až doroste nový.",
    },
    {
      q: "Můžu mít gelové nehty při plísňové infekci?",
      a: "Nejlépe ne. Pokud je nehet divně zbarvený nebo ztluštělý, nebo máte podezření na plísňovou infekci, přestaňte a nejdřív se zeptejte lékaře nebo lékárníka. K gelu se vraťte, až bude nehet vyšetřen a řeknou vám, že je to v pořádku.",
    },
  ],
  related: ["tu-cay-son-gel", "5-thoi-quen-gel-bong", "gel-biab-bot-gelx", "thao-gel-hieu-dung"],
};

export default article;
