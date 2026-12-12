import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/5-thoi-quen-gel-bong/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "proc-se-mi-odlupuje-gel-lak",
  lesson: "5-thoi-quen-gel-bong",
  category: "tips",
  title: "Proč se mi odlupuje gel lak? 5 denních návyků, kvůli kterým se gel odlepuje, a jak každý napravit",
  metaTitle: "Proč se mi odlupuje gel lak? 5 návyků, které změnit",
  metaDescription:
    "Odlupuje se vám gel lak už po pár dnech? Často za to můžou návyky: loupání okrajů, nehty jako nářadí, mytí nádobí bez rukavic, sauna a pozdní doplnění.",
  keyword: "proč se mi odlupuje gel lak",
  keywords: [
    "jak prodloužit trvanlivost gel laku",
    "odlepuje se gel lak na okrajích",
    "sauna po gel laku",
    "mytí nádobí a gel lak",
    "jak často chodit na doplnění gel laku",
    "gel lak se odlupuje po pár dnech",
  ],
  excerpt: "Gel lak, který se odlepuje po pár dnech, často nezpůsobil produkt, ale běžné denní návyky. Pět nejčastějších a jak každý z nich napravit.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-cho-tho-xem-mong-gel-bi-bong"),
    alt: "Klientka v tmavě modré košili ukazuje ruku s červeným gel lakem blonďaté nehtové designérce u mramorového stolu v elegantním salonu",
  },
  takeaways: [
    "Když se okraj gel laku začne odlepovat, **neloupejte ho**: čím víc lupete, tím je mezera větší a s gelem se strhne i povrch přírodního nehtu.",
    "**Nepoužívejte nehty jako nářadí** k otevírání plechovek, odlepování nálepek nebo páčení víček. Veškerá síla dopadne na okraj nehtu.",
    "**Při dlouhém mytí nádobí nebo praní používejte rukavice.** Voda a čisticí prostředky okraje postupně uvolňují.",
    "První den po návštěvě salonu **se vyhněte sauně a horkým koupelím**.",
    "**Na doplnění se objednejte včas** a nečekejte déle než čtyři týdny: s růstem nehtu se gel posouvá ke špičce a snáz se láme a odlepuje.",
  ],
  intro: [
    "Proč se mi odlupuje gel lak už po pár dnech? Tuhle otázku si klade spousta lidí a vinu hledá v laku nebo u manikérky. Přitom řada případů začíná drobnými denními návyky: jednou si něco odloupnete na okraji, otevřete plechovku nehtem, jednou umyjete nádobí bez rukavic. Každý z těchto návyků působí silou nebo vlhkostí, kterou tenká vrstva gelu dlouho nevydrží.",
    "Tento článek vychází z lekce „5 návyků, kvůli kterým se gel lak odlepuje“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete vědět, které návyky vám gel lak kazí, jak každý z nich napravit a kdy se vrátit do salonu, aby se na nehty podívala vaše manikérka.",
  ],
  sections: [
    {
      id: "proc-se-gel-odlepuje-drzi-jen-na-povrchu-nehtu",
      title: "Proč se gel odlepuje: drží jen na povrchu nehtu",
      blocks: [
        { p: "Gel do nehtu nevsakuje. Pevně se spojí s vrchní vrstvou přírodního nehtu jako tenký film. Nejslabším místem tohoto filmu je jeho okraj: u nehtové kůžičky, po obou stranách a na volném okraji. Když se okraj nadzvedne, pod gel se dostane voda nebo nehet pod ním nabobtná a zase se smrští, gel se začne od nehtu oddělovat." },
        { img: { src: img("mong-son-gel-do-moi-lam-mong-va-deu"), alt: "Detailní záběr na jeden prst v černé rukavici manikérky, krátký nehet čerstvě nalakovaný lesklým červeným gelem s úhlednými, rovnoměrnými okraji", caption: "Čerstvý gelový lak: úhledné, uzavřené okraje. Jak dlouho vydrží, záleží hodně na tom, jak ruce používáte." } },
        { p: "To mají všech pět návyků níže společné: napadají okraj gelu. Když je odstraníte, správně aplikovaný gel lak obvykle vydrží v dobré kondici až do dalšího doplnění." },
      ],
    },
    {
      id: "5-navyku-kvuli-kterym-se-gel-lak-odlepuje",
      title: "5 návyků, kvůli kterým se gel lak odlepuje",
      blocks: [
        { h3: "1. Loupání okraje hned, jak se trochu zvedne" },
        { p: "Když se okraj mírně zvedne, prsty samy hledají, co by oloupaly. Jenže čím víc lupete, tím se mezera zvětšuje a gel se neodloupne sám od sebe: strhne s sebou tenkou vrstvu přírodního nehtu. Na takto odřený povrch pak gel příště drží hůř." },
        { img: { src: img("son-gel-ho-mep-o-chan-mong"), alt: "Detailní záběr na červený gelový nehet v ruce manikérky v černých rukavicích, gel u nehtové kůžičky je odlepený a zvednutý od povrchu nehtu", caption: "Odlepený gel u nehtové kůžičky. Neloupejte ho, nechte to na manikérce." } },
        { h3: "2. Otevírání plechovek, odlepování nálepek a páčení víček nehty" },
        { p: "Nehty nejsou nářadí. Když špičkou nehtu páčíte víčko, veškerá síla jde do okraje. Gel praskne, okraj se zvedne a někdy se ulomí celý kousek na špičce. Místo toho použijte lžíci, malý nožík nebo otvírák, případně bříško prstu místo špičky nehtu." },
        { img: { src: img("son-gel-me-o-dau-mong-do-cay-mo-do"), alt: "Detailní záběr na červený gelový nehet s ulomeným rohem špičky, kde prosvítá přírodní nehet, na ruce v rukavici", caption: "Ulomená špička obvykle vzniká tím, že se nehtem něco páčí." } },
        { h3: "3. Dlouhé mytí nádobí nebo praní bez rukavic" },
        { p: "Voda a čisticí prostředky způsobují, že gel bobtná, a okraje se postupně zvedají. Přírodní nehet navíc nasává vodu jako houba, bobtná a po vyschnutí se zase smršťuje, ale gel se s ním pohybovat nedokáže. K uvolnění okrajů stačí několikrát týdně dlouho máčet ruce." },
        { img: { src: img("deo-gang-tay-truoc-khi-lam-viec-voi-nuoc"), alt: "Člověk u mramorového dřezu si navléká černé rukavice, vedle stojí lahvička s mýdlem na ruce a krabice rukavic", caption: "Před mytím nádobí, praním nebo úklidem si nasaďte rukavice." } },
        { h3: "4. Sauna nebo horká koupel hned první den" },
        { p: "Teplo a vlhkost přírodní nehet nafouknou, takže se od něj gel oddělí snáz. Pokud chodíte pravidelně do sauny, je to jediná věc, kterou si po každé návštěvě salonu pamatujte. První den po úpravě nehtů je nechte na pokoji: žádná sauna, žádný vířivý bazén, žádné dlouhé namáčení." },
        { img: { src: img("ngam-tay-trong-nuoc-am-lam-mong-no-ra"), alt: "Klientka noří konečky prstů do bílé porcelánové misky s teplou vodou a okvětními lístky růží na mramorovém stole v salonu", caption: "V teplé vodě nehet nasákne a nabobtná. Gel nabobtnat nemůže." } },
        { h3: "5. Čekání s doplněním déle než čtyři týdny" },
        { p: "Jak nehet roste, gel se postupně posouvá ke špičce. Nehet je pak nahoře těžký a snáz se láme a odlepuje. U nehtové kůžičky se objeví pruh dorostlého nehtu bez gelu." },
        { img: { src: img("mong-moc-ra-lo-khoang-o-chan-mong"), alt: "Detailní záběr na nehet s čirým gelem, který vyrostl, s pruhem nepokrytého přírodního nehtu těsně u nehtové kůžičky", caption: "Dorůstající nehet u báze: je čas na doplnění." } },
      ],
    },
    {
      id: "jak-prodlouzit-trvanlivost-gel-laku-oprava-kazdeho-navyku",
      title: "Jak prodloužit trvanlivost gel laku: oprava každého návyku",
      blocks: [
        {
          table: {
            head: ["Návyk", "Proč se gel odlepuje", "Řešení"],
            rows: [
              ["Loupání okraje", "Mezera se zvětšuje, strhávají se vrstvy nehtu", "Nechat být, objednat se do salonu"],
              ["Nehty jako nářadí", "Síla dopadá na okraj", "Použít otvírák nebo bříško prstu"],
              ["Mytí nádobí bez rukavic", "Voda a čisticí prostředky způsobují bobtnání gelu", "Při práci s vodou nosit rukavice"],
              ["Sauna první den", "Teplo a vlhkost nehet nafouknou", "Počkat do konce prvního dne"],
              ["Pozdní doplnění", "Gel se posouvá ke špičce", "Objednat se včas, do 4 týdnů"],
            ],
          },
        },
        { p: "Ještě jeden dobrý návyk: každý den vmasírujte olejíček na nehtovou kůžičku do kůže kolem nehtů. Měkká kůže kolem nehtu znamená méně záděr a méně důvodů hrát si s okrajem gelu." },
        { note: "Pokud se okraj už zvedl, nelepte pod něj lepidlo ani přes něj nic nelakujte. Pod odlepenou částí se může zachytit voda a špína. Objednejte se, aby manikérka odlepenou část zapilovala a doplnila, nebo gel řádně odstranila. Proč, vysvětluje článek [co dělá s nehty strhávání gel laku](lesson:tu-cay-son-gel).", kind: "warn", title: "Když se gel už odlepil" },
      ],
    },
    {
      id: "gel-lak-se-odlupuje-po-par-dnech-kdyz-za-to-nemuzete-vy",
      title: "Gel lak se odlupuje po pár dnech: když za to nemůžete vy",
      blocks: [
        { p: "Ne každé odlepení je otázkou návyků. Pokud jste se vyhnuli všem pěti a gel se přesto odlepuje během několika dnů, všimněte si, kde se odlepuje, a řekněte to manikérce. Místo obvykle prozradí příčinu." },
        {
          table: {
            head: ["Kde se odlepuje", "Častá příčina"],
            rows: [
              ["U nehtové kůžičky", "Na nehtové ploténce zůstala tenká vrstva kůžičky ještě před nanesením gelu"],
              ["Na špičce", "Volný okraj nebyl zapečetěný, nebo se nehtem páčilo"],
              ["Odlepí se celý kus", "Na nehtu byl olej nebo vlhkost, nebo byl gel nedostatečně vytvrzený"],
            ],
          },
        },
        { p: "Pečlivý salon se podívá, kde se gel odlepil, a opraví ten správný krok, místo aby ze všeho obviňoval klientku. Technickou stránku vysvětluje lekce [co je gel lak](lesson:gel-hieu-dung) v kurzu pro nehtové designérky." },
      ],
    },
    {
      id: "jak-casto-chodit-na-doplneni-gel-laku",
      title: "Jak často chodit na doplnění gel laku?",
      blocks: [
        { p: "Podle lekce nečekejte déle než čtyři týdny. Po 3–4 týdnech je přírodní nehet viditelně dorostlý. Doplnění v tuto chvíli znovu vyváží tvar a zakryje dorostlou část, takže nehty zůstanou pevné a rovnoměrné, aniž by se začínalo od nuly." },
        { img: { src: img("mong-dai-ra-lop-gel-troi-ra-dau-mong"), alt: "Detailní záběr na nehet s čirým gelem, který vyrostl daleko za konečky prstů, na ruce manikérky v černé rukavici ve světlém salonu", caption: "Když se nehet nechá příliš dlouho, je dlouhý a nahoře těžký. Tehdy se gel nejsnáz láme a odlepuje." } },
        { p: "Nejjednodušší je objednat se na další doplnění hned po skončení jedné návštěvy. Víc se dozvíte v lekci [proč chodit na doplnění řas a nehtů včas](lesson:dam-mi-mong-dung-hen) a [co je doplnění nehtů](lesson:fill-mong-hieu-dung) vysvětluje, co manikérka při doplnění dělá." },
      ],
    },
    {
      id: "gel-se-odlepuje-porad-brzy-nechte-se-podivat-u-manikerky",
      title: "Gel se odlepuje pořád brzy? Nechte se podívat u manikérky",
      blocks: [
        { p: "Pokud se vám gel lak odlepuje brzy pokaždé, vyfoťte místo, kde se odlepuje, a před návštěvou [napište salonu](lesson:chat-voi-salon). Na VaraaAi se [objednáte online](lesson:dat-lich-online) výběrem služby a času a rezervaci můžete zkontrolovat nebo přesunout v části [moje rezervace](lesson:lich-hen-cua-toi). Tato lekce pochází ze salonu Moja Beauty v Helsinkách a na doplnění se můžete objednat na [stránce rezervací Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Proč se mi gel lak odlupuje po pár dnech?",
      a: "Obvykle kvůli nějakému návyku: loupání okraje, otevírání věcí nehty, mytí nádobí bez rukavic nebo saunování hned první den. Pokud jste se všem těmto věcem vyhnuli a gel se přesto odlepuje brzy, může být příčina v přípravě nehtu. Vraťte se do salonu a nechte manikérku podívat se, kde se odlepuje.",
    },
    {
      q: "Může se po gel laku do sauny?",
      a: "První den po návštěvě salonu se saunám a horkým koupelím vyhněte. Teplo a vlhkost přírodní nehet nafouknou, takže se od něj gel snáz oddělí.",
    },
    {
      q: "Ničí mytí nádobí gel lak?",
      a: "Dlouhé mytí nádobí nebo praní bez rukavic může časem způsobit odlepování gelu. Voda a čisticí prostředky gel nabobtnají a okraje se od nehtu oddělí. Rukavice při práci s vodou jsou nejjednodušší způsob, jak gel udržet déle.",
    },
    {
      q: "Co dělat, když se gel lak odlepuje na okrajích?",
      a: "Neloupejte ho ani neodtrhávejte, protože se mezera jen zvětší a s gelem se strhne i povrch přírodního nehtu. Objednejte se, aby manikérka odlepenou část zapilovala a doplnila, nebo gel řádně odstranila v salonu.",
    },
    {
      q: "Jak často chodit na doplnění gel laku?",
      a: "Nečekejte déle než čtyři týdny. Po 3–4 týdnech nehet dorostl, gel se posunul ke špičce a nehet je nahoře těžký a snáz se láme nebo odlepuje. Včasné doplnění udrží nehty pevné a rovnoměrné, aniž by se začínalo od nuly.",
    },
  ],
  related: ["tu-cay-son-gel", "mong-co-can-tho", "dam-mi-mong-dung-hen", "gel-hieu-dung"],
};

export default article;
