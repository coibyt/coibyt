import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-lam-dep/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-kosmeticke-studio",
  lesson: "web-lam-dep",
  category: "website",
  title: "Web pro kosmetické studio: řasy, obočí, permanentní make-up, kosmetika, depilace, svatební vizáž i tetování s doplněním, konzultací a zálohou",
  metaTitle: "Web pro kosmetické studio: řasy, obočí a make-up s rezervací",
  metaDescription:
    "Jak ze šablony vytvořit web pro řasové studio, obočí a rty (PMU), kosmetiku, depilaci, svatební vizáž nebo tetování: ceník, doplnění, konzultace a zálohy.",
  keyword: "web pro kosmetické studio",
  keywords: [
    "web pro permanentní make-up",
    "web pro vizážistku svatební make-up",
    "online rezervace prodloužení řas",
    "web pro tetovací studio",
    "web pro depilační studio",
    "web pro kosmetiku a péči o pleť",
  ],
  excerpt: "Šest šablon pro specializovanou krásu: Flutter Lash Studio, Lumi Brow & Lip Studio, Glow Lab Beauty, Silk Wax & Laser, Rose Bridal Makeup a Black Lotus Tattoo. Jak uvést doplnění s načasováním, nabídnout nejdřív konzultaci, vybírat zálohu u dlouhých služeb a napsat pokyny k péči.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-tiem-mi-flutter-lash", 1200, 675),
    alt: "Úvodní stránka webu Flutter Lash Studio na notebooku s velkým nadpisem, třemi fotkami prodloužených řas a tlačítkem pro rezervaci řas",
  },
  takeaways: [
    "Jsou k dispozici šablony pro **řasová studia**, **permanentní make-up obočí a rtů**, **kosmetiku a péči o pleť**, **depilaci voskem a laserovou epilaci**, **svatební vizáž** a **tetovací studia**.",
    "**Doplnění** dejte do ceníku jako samostatnou službu s načasováním v názvu, například doplnění řas po 2 až 3 týdnech.",
    "U permanentního make-upu, tetování a laseru nechte zákazníky nejdřív rezervovat krátkou **konzultaci**, levnou nebo zdarma.",
    "Dlouhé nebo drahé služby, například obočí, svatební vizáž nebo celodenní tetování, by měly mít **zálohu**, kterou nastavíte u každé služby.",
    "V **popisu** uveďte přípravu a péči po ošetření a **fotkami služby** ukažte skutečné výsledky.",
  ],
  intro: [
    "Kdo si prohlíží web pro kosmetické studio, ať jde o řasy, obočí, nebo svatební vizážistku, většinou ví, co chce. Zjišťuje tři věci: jak vypadají výsledky, kolik to stojí a kdy máte volný termín. Web, který odpoví na všechny tři a má tlačítko rezervace, přijímá rezervace o půlnoci, zatímco spíte.",
    "Návod používá šest šablon z knihovny [šablon webu](/website) VaraaAi: Flutter Lash Studio a Lumi Brow & Lip Studio v Hanoji, Glow Lab Beauty a Rose Bridal Makeup v Ho Či Minově Městě, Silk Wax & Laser v Da Nangu a Black Lotus Tattoo v Hanoji. Ceny v šablonách jsou ukázkové, ve vietnamských dongech (VND), nahraďte je vlastními. Pokud ještě nemáte web, nejdřív si přečtěte návod, jak [vybrat šablonu webu zdarma](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "web-pro-kosmeticke-studio-vyberte-sablonu-pro-sve-remeslo",
      title: "Web pro kosmetické studio: vyberte šablonu pro své řemeslo",
      blocks: [
        { p: "Všech šest šablon má úvodní stránku, ceník, stránku rezervace, stránku o vás a kontakty. Liší se barvou, písmem a slovy na úvodní stránce, která jsou napsána tak, jak mluví zákazníci daného oboru." },
        {
          table: {
            head: ["Šablona", "Hodí se pro", "Styl úvodní stránky"],
            rows: [
              ["Flutter Lash Studio", "Prodloužení řas, lash lifting, laminace obočí", "Pudrově růžová, jemné kurzivní písmo"],
              ["Lumi Brow & Lip Studio", "Permanentní make-up, microblading, lip blush", "Hnědá a krémová, výrazná, minimalistická"],
              ["Glow Lab Beauty", "Analýza pleti, ošetření obličeje, obchod s péčí o pleť", "Fotka obchodu, tlačítka obchodu a rezervace"],
              ["Silk Wax & Laser", "Depilace voskem, cukrová depilace, laserová epilace", "Světle béžová, klidná a čistá"],
              ["Rose Bridal Makeup", "Svatební a společenský make-up, lekce", "Velké písmo, zlatá kurziva, elegantní"],
              ["Black Lotus Tattoo", "Tetování, piercing", "Černá, bronzově zlatá, velká písmena"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-mi"), alt: "Úvodní stránka Flutter Lash Studio v telefonu s nadpisem o probuzení s krásnými řasami a tlačítkem pro rezervaci řas", caption: "Šablona Flutter Lash Studio." } },
        { img: { ...img("trang-chu-website-phun-xam-chan-may"), alt: "Úvodní stránka Lumi Brow & Lip Studio s nadpisem o probuzení s dokonalým obočím a tlačítkem pro rezervaci konzultace", caption: "Lumi Brow & Lip: hlavní tlačítko rezervuje konzultaci." } },
        { p: "Podívejte se na hlavní tlačítko na úvodní stránce každé šablony. Řasové studio rezervuje řasy, obočí a tetovací studio konzultaci a svatební šablona zkoušku. Vaše hlavní tlačítko by mělo být prvním krokem, který zákazníci opravdu dělají. Přepište nadpis vlastními slovy a pokud můžete, doplňte svou lokalitu, například „Přirozené prodloužení řas v Kallio“." },
      ],
    },
    {
      id: "cenik-s-doplnenim-a-nacasovanim",
      title: "Ceník s doplněním a načasováním",
      blocks: [
        { p: "Řasová a obočí studia žijí z opakovaných návštěv. Neschovávejte doplnění do zpráv v chatu. Dejte ho do ceníku jako samostatnou službu s načasováním v názvu. Flutter Lash Studio to dělá takto:" },
        {
          table: {
            head: ["Služba", "Cena", "Délka"],
            rows: [
              ["Klasické prodloužení řas", "350 000 VND", "90 min"],
              ["Hybridní prodloužení řas", "450 000 VND", "105 min"],
              ["Objemové prodloužení řas (volume)", "550 000 VND", "120 min"],
              ["Doplnění řas (po 2 až 3 týdnech)", "250 000 VND", "60 min"],
              ["Lash lifting s kolagenem a barvením", "380 000 VND", "60 min"],
              ["Laminace obočí", "350 000 VND", "50 min"],
              ["Bezpečné odstranění řas", "80 000 VND", "20 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-noi-mi-va-dam-mi"), alt: "Ceník řas v telefonu s klasickým prodloužením za 350 000 VND, hybridním za 450 000 VND, objemovým za 550 000 VND a doplněním", caption: "Doplnění je přímo ve skupině řas." } },
        { p: "Zákazník, který si přečte „doplnění (po 2 až 3 týdnech)“, ví, kdy se má vrátit, aniž by se ptal. Lumi Brow & Lip dělá totéž ve skupině konzultací a korekcí: roční oživení barvy za 1 200 000 VND, popsané jako oživení po 12 až 18 měsících, a popis microbladingu uvádí, že korekce po 6 týdnech je v ceně." },
        { img: { ...img("bang-gia-phun-xam-chan-may-moi"), alt: "Ceník Lumi Brow & Lip s microbladingem za 3 500 000 VND, pudrovým obočím ombré za 3 000 000 VND a kombinovaným obočím", caption: "Každá služba permanentního make-upu ukazuje skutečnou délku, 150 až 180 minut." } },
        {
          ul: [
            "Používejte **skutečnou délku** každé služby. Obočí, které trvá 150 minut, ale je uvedeno jako 60, donutí čekat každého dalšího zákazníka.",
            "Pokud potřebujete čas na výměnu lůžka, výměnu jehel nebo dezinfekci, vyplňte v službě **„Čas na úklid poté (minuty)“**.",
            "Drobné doplňky, například odstranění starých řas nebo barvení obočí, mohou být **doplňkové služby**, které si zákazníci vyberou při rezervaci.",
            "Zákazníci dostávají před termínem připomínací e-maily, takže na něj zapomínají méně.",
          ],
        },
      ],
    },
    {
      id: "nejdriv-konzultace-potom-osetreni",
      title: "Nejdřív konzultace, potom ošetření",
      blocks: [
        { p: "Permanentní make-up, tetování a laser zákazníky znervózňují. Nejjednodušší řešení je krátká konzultace, kterou si lze rezervovat online jako jakoukoli jinou službu. Tři šablony ji už mají:" },
        {
          table: {
            head: ["Šablona", "Konzultace", "Cena", "Délka"],
            rows: [
              ["Lumi Brow & Lip", "Konzultace a test barvy", "200 000 VND (odečte se z ceny ošetření)", "30 min"],
              ["Silk Wax & Laser", "Konzultace a laserový test snášenlivosti", "Zdarma", "20 min"],
              ["Black Lotus Tattoo", "Konzultace k tetování", "Zdarma", "30 min"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-xam"), alt: "Úvodní stránka Black Lotus Tattoo v černé s nadpisem o umění, které zůstane na celý život, a tlačítkem pro rezervaci konzultace", caption: "Black Lotus Tattoo zve zákazníky nejdřív na konzultaci zdarma." } },
        { p: "Služba zdarma má cenu 0 a zákazníci si přesto vyberou čas a umělce. Místo vyřizování dotazů na cenu v chatu jednotlivě máte přehledný diář a hlavní sezení si pak domluvíte osobně." },
        { img: { ...img("trang-chu-website-wax-triet-long"), alt: "Úvodní stránka Silk Wax & Laser v béžové s nadpisem o hladké pokožce jednoduše a tlačítkem rezervace", caption: "Silk Wax & Laser nabízí laserový test snášenlivosti zdarma." } },
        { p: "Tetovací studia mohou ceny stanovit podle velikosti a času místo podle motivu: malé tetování do 5 cm za 800 000 VND, půldenní sezení za 3 000 000 VND a celodenní sezení za 6 000 000 VND. Zákazníci tak získají základní představu a podrobnosti se domluví při konzultaci." },
      ],
    },
    {
      id: "rezervace-umelce-a-vybirani-zalohy",
      title: "Rezervace umělce a vybírání zálohy",
      blocks: [
        { p: "Každá služba v těchto šablonách se rezervuje známým způsobem. Zákazník vybere službu, klepne na **„Continue“**, zvolí osobu nebo **„Kterýkoli dostupný zaměstnanec“**, vybere datum a čas, zadá své údaje a klepne na **„Potvrdit rezervaci“**." },
        { img: { ...img("chon-chuyen-vien-dat-lich-noi-mi"), alt: "Krok rezervace klasického prodloužení řas za 350 000 VND, kde zákazník volí „Kterýkoli dostupný zaměstnanec“ nebo jednu ze dvou stylistek řas, a pak datum", caption: "Zákazník vybere umělce, pak datum." } },
        { p: "Zákazníci řasových a obočních studií zůstávají věrní jednomu umělci. V části **Personál** přidejte fotku, jméno a jasný titul, například lip artist nebo laserový technik. U každé služby vyberte, kdo ji může dělat, aby si nikdo nerezervoval umělce, který dané ošetření nenabízí." },
        { p: "Dlouhé, drahé nebo jednou denně poskytované služby si zaslouží zálohu: obočí za 3 500 000 VND, svatební vizáž za 3 500 000 VND, celodenní tetování za 6 000 000 VND. Otevřete službu v části **Služby** a vyplňte **„Záloha“**, což je nepovinné. Když zákazník platí online, při rezervaci zaplatí jen zálohu a zbytek ve studiu. Pokud zvolí platbu ve studiu nebo bankovním převodem, uvidí plnou cenu." },
        { note: "V šablonách nejsou zálohy nastaveny. Výši si u každé služby určete sami a napište také storno podmínky, viz návod na [storno a platební podmínky](lesson:thanh-toan-chinh-sach).", kind: "warn", title: "Zálohy se nastavují ručně" },
        { img: { ...img("trang-chu-website-trang-diem-co-dau"), alt: "Úvodní stránka Rose Bridal Makeup s velkým nadpisem o nejkrásnějším dni života a tlačítkem pro rezervaci zkoušky", caption: "Rose Bridal Makeup: zkouška před svatbou." } },
        { p: "Rose Bridal Makeup má svatební skupinu (zkouška 800 000 VND, svatební den 3 500 000 VND, družičky a matka nevěsty 700 000 VND za osobu) a skupinu akcí a lekcí. Nejdřív přijde zkouška, pak si nevěsta rezervuje svatební den u téže umělkyně. Pokud pracujete u zákazníka doma, přečtěte si návod na [weby pro služby u zákazníka doma](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "fotky-vysledku-pece-po-osetreni-a-prodej",
      title: "Fotky výsledků, péče po ošetření a prodej",
      blocks: [
        { p: "Zákazníci řas, obočí a rtů chtějí vidět výsledky ještě před rezervací. Otevřete službu a přidejte několik obrázků v části **„Service photos“**. První je hlavní fotka v ceníku a na stránce rezervace a ostatní si zákazníci prolistují. Používejte vlastní práci při stejném světle a zeptejte se zákazníků, než zveřejníte fotku, na které je vidět jejich obličej." },
        { p: "**Popis** se zobrazí pod názvem služby, když ji zákazník vybere. Pište stručně a užitečně:" },
        {
          ul: [
            "Před: žádná káva před lip blush, žádné opalování 2 týdny před laserem.",
            "Po: nechte řasy 24 hodin suché, na ošetřené obočí 7 dní žádná voda ani make-up.",
            "Jak dlouho to vydrží, například lash lifting ve Flutter: 6 až 8 týdnů.",
            "Pro koho to je, například neutralizace tmavých rtů.",
          ],
        },
        { img: { ...img("trang-chu-website-cham-soc-da"), alt: "Úvodní stránka Glow Lab Beauty s fotkou obchodu s kosmetikou, nadpisem o produktech vhodných pro vaši pleť, tlačítkem obchodu a tlačítkem rezervace analýzy pleti", caption: "Glow Lab Beauty: rezervujte si analýzu pleti nebo nakupujte péči o pleť." } },
        { p: "Glow Lab Beauty má analýzu pleti kamerou za 99 000 VND a ve svém obchodě 12 produktů. Když máte produkty, obchod se v nabídce webu objeví sám. Řasová studia mohou prodávat čisticí přípravek na řasy, obočí studia balzám pro péči po ošetření a tetovací studia krém na tetování, aby zákazníci koupili přesně to, co jste jim doporučili používat." },
        { p: "Aby se zákazníci vraceli včas, použijte **věrnostní kartu** (doplnění zdarma po stanoveném počtu návštěv), **nabídky** s odpočtem času pro svatební sezonu a **dárkové poukazy** k narozeninám. Nastavení je popsáno v návodu na [funkce šablony webu](lesson:web-tinh-nang). Pokud děláte také nehty, přečtěte si návod na [web pro nehtové studio](lesson:web-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Otevřete online rezervaci pro řasové, obočí nebo make-up studio",
    lead: "Zabere to asi 30 až 45 minut.",
    supplies: ["Váš ceník, délky služeb a načasování doplnění", "Jméno, fotka a titul každého umělce", "Několik skutečných fotek výsledků ke každé službě"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte šablonu pro své řemeslo, řasy, obočí, pleť, depilaci, svatby nebo tetování, a klepněte na „Use this template“." },
      { name: "Upravte ceník", text: "Změňte názvy, ceny a skutečné délky. Přidejte doplnění s načasováním a konzultaci." },
      { name: "Napište popisy a přidejte fotky", text: "U každé služby napište pokyny k přípravě a péči po ošetření a pak přidejte fotky výsledků." },
      { name: "Přidejte umělce", text: "V části Personál přidejte fotky, jména a tituly a vyberte, kdo dělá kterou službu." },
      { name: "Nastavte zálohy", text: "U dlouhých nebo drahých služeb vyplňte u služby Zálohu a napište storno podmínky." },
      { name: "Vyzkoušejte rezervaci", text: "Rezervujte z jiného telefonu, abyste viděli, co vidí zákazníci, a pak ji zrušte." },
    ],
  },
  faq: [
    { q: "Je web pro kosmetické studio nebo řasové studio zdarma?", a: "Ano. Web a online rezervace jsou zdarma. Nové weby dostanou 30 dní zkušební verze plánu Pro." },
    { q: "Jak přimět zákazníky, aby se vraceli na doplnění?", a: "Uveďte doplnění jako samostatnou službu s načasováním v názvu. Zákazníci dostávají před termíny připomínací e-maily a věrnostní karta jim dá důvod vrátit se." },
    { q: "Mohu vybírat zálohu?", a: "Ano. Vyplňte Zálohu u každé služby. Když zákazníci platí online, při rezervaci zaplatí zálohu a zbytek ve studiu." },
    { q: "Mohou si zákazníci rezervovat konzultaci zdarma?", a: "Ano. Vytvořte službu s cenou 0 na 20 až 30 minut. Zákazníci si vyberou čas a umělce jako u jakékoli jiné služby." },
    { q: "Kam dát fotky před a po?", a: "U každé služby do části „Service photos“. První je hlavní fotka a ostatní si zákazníci prolistují na stránce rezervace." },
    { q: "Jak má tetovací studio uvádět ceny?", a: "Ceny podle velikosti a hodin, například malé, půlden a celý den, a podrobnosti se domluví při konzultaci." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nail", "web-spa"],
};

export default article;
