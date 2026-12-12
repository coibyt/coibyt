import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-sua-xe/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-autoservis-myci-linku-a-servis-telefonu",
  lesson: "web-sua-xe",
  category: "website",
  title: "Web pro autoservis, myčku aut, detailing nebo opravnu telefonů: jasné ceny a online rezervace",
  metaTitle: "Web pro autoservis, autoumyvárnu a opravnu telefonů",
  metaDescription:
    "Jak ze šablony vytvořit web pro autoservis, myčku, detailing nebo opravnu telefonů: ceny za úkon, termín na prohlídku před nabídkou a díly v internetovém obchodě.",
  keyword: "web pro autoservis",
  keywords: [
    "web autoumyvárny",
    "online rezervace myčky aut",
    "web pro detailing aut",
    "objednání do autoservisu online",
    "web opravny telefonů",
    "rezervační systém autoservis",
  ],
  excerpt: "Tři šablony pro péči o auta a opravy: Gloss Garage Auto Detailing a Torque Auto Service v Da Nangu a FixPoint Phone & Laptop v Ho Či Minově Městě. Jak stanovit cenu za úkon a podle velikosti auta, nabídnout prohlídku před cenovou nabídkou, plánovat rezervace podle mechaniků a prodávat díly na webu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-rua-xe-gloss-garage", 1200, 675),
    alt: "Úvodní stránka Gloss Garage Auto Detailing na notebooku, tmavé pozadí s fotografií sportovního auta a oranžové tlačítko pro rezervaci",
  },
  takeaways: [
    "K dispozici jsou šablony pro **myčky a detailing** (Gloss Garage), **autoservisy** (Torque Auto Service) a **opravy telefonů a notebooků** (FixPoint).",
    "U každého úkonu uveďte skutečnou cenu a čas. Pokud velká auta zaberou víc času, vytvořte pro každou velikost auta jednu službu pomocí **„Duplicate“**.",
    "Když cena závisí na tom, co zjistíte, nabídněte nejdřív levnou nebo bezplatnou **prohlídku**. Klient si zarezervuje čas, vy se podíváte a potom nabídnete cenu.",
    "Jeden mechanik přijímá jednu rezervaci najednou. Přidejte tým v části **„Personál“**, přiřaďte jim práce a **„Kterýkoli dostupný zaměstnanec“** zabrání dvojí rezervaci v dílně.",
    "Přidejte produkty a objeví se menu **„Shop“**: motorový olej, stěrače, ochranná skla, nabíječky, sady pro péči o auto.",
  ],
  intro: [
    "Lidé, kteří přivezou auto nebo telefon do opravy, se bojí dvou věcí: kolik to bude stát a jak dlouho to potrvá. Web pro autoservis, stránka myčky aut nebo web opravny telefonů s jasnými cenami, časy úkonů a tlačítkem pro rezervaci odpoví na obojí. Klienti přijdou včas, vy dopředu víte, kolik zvedáků a mechaniků dnes potřebujete, a dostanete méně telefonátů s dotazy na ceny.",
    "Tento návod používá tři šablony z knihovny [šablon webu](/website) VaraaAi: Gloss Garage Auto Detailing a Torque Auto Service v Da Nangu a FixPoint Phone & Laptop v Ho Či Minově Městě. Ceny v šablonách jsou ukázkové, uvedené ve VND, takže je nahraďte svými. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-pro-svuj-podnik",
      title: "Vyberte šablonu pro svůj podnik",
      blocks: [
        {
          table: {
            head: ["Šablona", "Vhodná pro", "Obsažené skupiny služeb"],
            rows: [
              ["Gloss Garage Auto Detailing", "Mytí aut, detailing, fólie na okna", "Mytí a interiér; Lak a ochrana; Skla a světla"],
              ["Torque Auto Service", "Autoservis, pneuservis, brzdy", "Servis a výměna oleje; Pneumatiky a kola"],
              ["FixPoint Phone & Laptop", "Opravy telefonů, tabletů a notebooků", "Telefony a tablety; Notebooky"],
            ],
          },
        },
        { p: "Každá šablona obsahuje tři ukázkové členy týmu, šest produktů v obchodě a běžný postup rezervace: klient vybere službu, osobu a čas. Měníte jen název, fotografie, ceny a otevírací dobu." },
        { img: { ...img("trang-chu-website-rua-xe-detailing"), alt: "Úvodní stránka Gloss Garage na telefonu s velkým nadpisem o lesku jako u nového auta a oranžovým tlačítkem pro rezervaci péče o auto", caption: "Šablona Gloss Garage pro myčky aut a detailing." } },
        { img: { ...img("trang-chu-website-garage-sua-xe"), alt: "Úvodní stránka Torque Auto Service s nadpisem o poctivých opravách a jasných cenách a zlatým tlačítkem pro rezervaci", caption: "Šablona Torque Auto Service pro autoservisy." } },
        { img: { ...img("trang-chu-website-sua-dien-thoai"), alt: "Úvodní stránka FixPoint Phone & Laptop s nadpisem o opravě displeje ještě týž den a fotografií technika", caption: "Šablona FixPoint pro opravy telefonů a notebooků." } },
      ],
    },
    {
      id: "ceny-myti-a-detailingu-za-ukon-a-podle-velikosti-auta",
      title: "Ceny mytí a detailingu: za úkon a podle velikosti auta",
      blocks: [
        { p: "Gloss Garage dělí nabídku do tří skupin. Několik příkladů:" },
        {
          table: {
            head: ["Služba", "Cena", "Čas"],
            rows: [
              ["Prémiové ruční mytí", "250 000 VND", "60 min"],
              ["Čištění motorového prostoru", "400 000 VND", "45 min"],
              ["Hloubkové čištění interiéru", "1 200 000 VND", "150 min"],
              ["Jednokrokové leštění", "2 500 000 VND", "240 min"],
              ["Keramický nátěr", "8 000 000 VND", "480 min"],
              ["PPF fólie na přední část", "12 000 000 VND", "480 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-rua-xe-phu-ceramic"), alt: "Ceník Gloss Garage na telefonu s prémiovým ručním mytím, hloubkovým čištěním interiéru a čištěním motorového prostoru", caption: "Každá služba má fotografii, krátký popis, cenu a čas." } },
        {
          ul: [
            "Šablona má u každé služby jednu cenu. Pokud SUV zabere víc času než malé auto, stiskněte **„Duplicate“** a upravte kopii, například „Ruční mytí, malé auto“ a „Ruční mytí, SUV“.",
            "Čas nastavte podle toho, jak dlouho úkon skutečně trvá. Keramický nátěr na 480 minut zablokuje danou osobu na celý den.",
            "Po každé rezervaci můžete přidat čas na úklid, aby bylo stání připravené pro další auto.",
            "Drobné příplatky, například lesk na pneumatiky, patří do **„Doplňky“**, aby je klienti mohli přidat k mytí.",
            "U velkých úkonů, jako je keramický nátěr nebo PPF fólie, můžete požadovat zálohu.",
          ],
        },
      ],
    },
    {
      id: "autoservisy-planujte-podle-mechaniku-a-zvedaku",
      title: "Autoservisy: plánujte podle mechaniků a zvedáků",
      blocks: [
        { p: "Torque Auto Service nabízí výměnu oleje a filtru za 650 000 VND (45 min), pravidelný servis za 1 800 000 VND (120 min), počítačovou diagnostiku za 300 000 VND (30 min) a brzdové destičky za 900 000 VND. Skupina pneumatik obsahuje přezutí nebo přehození kol, nastavení geometrie a kontrolu baterie." },
        { img: { ...img("bang-gia-bao-duong-thay-dau"), alt: "Ceník Torque Auto Service s výměnou oleje a filtru, pravidelným servisem a počítačovou diagnostikou", caption: "Ceny servisních úkonů v šabloně Torque." } },
        { p: "Autoservis nepronajímá zvedáky po hodinách, takže všechny tři šablony používají běžnou rezervaci podle osoby, ne kurty a místnosti. Jednoduché nastavení:" },
        {
          ol: [
            "Každého mechanika nebo zvedák započítejte v části **„Personál“** jako jednu osobu. Tři zvedáky znamenají tři osoby, které přijímají rezervace současně.",
            "Každému přiřaďte jen úkony, které dělá. Specialista na pneumatiky přebírá pneumatiky a geometrii, servisní technik nepřijímá rezervace na opravy.",
            "Zadejte pracovní dobu každé osoby. Když jsou časy plné, klienti nemohou zarezervovat víc aut, než zvládnete.",
          ],
        },
        { p: "Klienti mohou vybrat několik služeb najednou, například výměnu oleje a přehození kol, a stisknout **„Continue“**. V kroku **„Vybrat zaměstnance“** zvolí mechanika nebo **„Kterýkoli dostupný zaměstnanec“**, vyberou čas a stisknou **„Potvrdit rezervaci“**. Do pole **„Poznámka pro salon (nepovinné)“** napíšou model auta, rok výroby, SPZ a případný divný zvuk." },
        { note: "Auto může po rozebrání vyžadovat víc práce. Do popisu napište, že cena zahrnuje práci a že další díly vám před zahájením nacení.", kind: "warn", title: "Nacenění dalších prací dopředu" },
      ],
    },
    {
      id: "opravy-telefonu-a-notebooku-nejdriv-bezplatna-prohlidka-poto",
      title: "Opravy telefonů a notebooků: nejdřív bezplatná prohlídka, potom nabídka",
      blocks: [
        { p: "Dva telefony, které se nezapnou, mohou potřebovat vyčištěný konektor nabíjení, nebo novou desku. Když cena není jistá, nenuťte klienty rezervovat drahý úkon. FixPoint má bezplatnou prohlídku za 0 VND, 15 minut, popsanou jako zjištění závady a nacenění před opravou." },
        { img: { ...img("dat-lich-kiem-tra-mien-phi-chon-ky-thuat-vien"), alt: "Krok rezervace bezplatné 15minutové prohlídky se seznamem pro výběr zaměstnance, dlaždicí Kterýkoli dostupný zaměstnanec a technikem", caption: "Klient si rezervuje čas prohlídky a vybere technika nebo kohokoli volného." } },
        { img: { ...img("bang-gia-sua-dien-thoai-laptop"), alt: "Ceník FixPoint s výměnou displeje, výměnou baterie a opravou nabíjecího konektoru, u každého tlačítko pro rezervaci", caption: "Výměna displeje 1 200 000 VND, baterie 600 000 VND, nabíjecí konektor 400 000 VND." } },
        {
          ul: [
            "Úkony s pevnou cenou, například výměnu baterie, lze rezervovat přímo.",
            "Ceny displejů se liší podle modelu. Uveďte nejnižší cenu a v popisu napište „podle modelu“, nebo vytvořte jednu službu pro každý oblíbený model.",
            "Čas služby je doba, po kterou klient čeká. Pokud zařízení necháváte přes noc, napište to do popisu.",
          ],
        },
      ],
    },
    {
      id: "prodavejte-dily-a-prislusenstvi-a-udrzte-si-klienty",
      title: "Prodávejte díly a příslušenství a udržte si klienty",
      blocks: [
        { p: "Jakmile přidáte produkty, zobrazí se na webu menu **„Shop“**. Torque prodává 5l syntetický motorový olej, stěrače, chladicí kapalinu a nouzovou sadu. Gloss Garage prodává rychlý keramický sprej a mikrovláknové utěrky. FixPoint prodává ochranná skla na displej, rychlé nabíječky, kabely, powerbanky a sluchátka." },
        { img: { ...img("cua-hang-phu-tung-garage"), alt: "Obchod Torque Auto Service s 5l motorovým olejem, stěrači a nouzovou sadou označenou slevou 14 procent", caption: "Obchod má vyhledávání, filtry a zboží ve slevě." } },
        {
          ul: [
            "Připomínací e-maily 24 hodin a 2 hodiny před termínem pomáhají klientům nezapomenout přivézt auto.",
            "**Věrnostní karty**: mytí zdarma po určitém počtu mytí se hodí pro týdenní štamgasty.",
            "**Dárkové poukazy** na jednu službu, například čištění interiéru, s datem platnosti a QR kódem, který zkontrolujete v provozovně.",
            "Akční nabídky s odpočítáváním a slevové kódy pro období dešťů nebo svátky.",
            "**„Wait list“**: ve dnech, kdy je plno, mohou klienti čekat na volný čas.",
          ],
        },
        { p: "Nastavení jednotlivých funkcí je v návodu k [funkcím šablony webu](lesson:web-tinh-nang). Pokud pracujete také u klienta doma, například při mobilním mytí aut, přečtěte si návod k [webu pro služby u zákazníka doma](lesson:web-tai-nha). Tento režim se zapíná v části **„Nastavení“**, **„Booking & policies“**, **„Extra features“**." },
      ],
    },
  ],
  howTo: {
    title: "Zprovozněte online rezervaci pro autoservis nebo opravnu",
    lead: "Zabere to asi 30 minut.",
    supplies: ["Ceny za úkon a podle velikosti auta", "Váš tým a jeho pracovní doba", "Skutečné fotografie dílny a hotových aut"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte Gloss Garage, Torque Auto Service nebo FixPoint a stiskněte Use this template." },
      { name: "Upravte ceník", text: "Zadejte skutečné ceny a časy. Pomocí Duplicate rozdělte služby podle velikosti auta nebo modelu telefonu." },
      { name: "Přidejte prohlídku", text: "Vytvořte levnou nebo bezplatnou službu prohlídky nebo diagnostiky pro úkony, které nelze nacenit předem." },
      { name: "Přidejte svůj tým", text: "Každý mechanik nebo zvedák je jedna osoba v části Personál s vlastními úkony a pracovní dobou." },
      { name: "Přidejte produkty", text: "Přidejte díly a příslušenství, aby se zobrazilo menu Shop." },
      { name: "Vyzkoušejte to", text: "Z jiného telefonu zarezervujte výměnu oleje a přehození kol a zkontrolujte časy." },
    ],
  },
  faq: [
    { q: "Je web pro autoservis zdarma?", a: "Ano. Web, rezervace i obchod jsou zdarma. Nové weby dostanou 30denní zkušební verzi tarifu Pro." },
    { q: "Jak stanovit cenu mytí podle velikosti auta?", a: "Vytvořte jednu službu pro každou velikost, například malé auto a SUV. Stiskněte Duplicate a změňte název, cenu a čas." },
    { q: "Co si klienti rezervují, když zatím nemohu nacenit opravu?", a: "Službu prohlídky nebo diagnostiky. Podíváte se na auto nebo telefon a cenu sdělíte před opravou, jako u bezplatné prohlídky v šabloně FixPoint." },
    { q: "Může se v dílně stát dvojí rezervace?", a: "Každá osoba přijímá jednu rezervaci najednou. Když počet osob, které přijímají rezervace, odpovídá počtu zvedáků, nikdy nedostanete víc aut, než zvládnete." },
    { q: "Může klient rezervovat několik úkonů najednou?", a: "Ano. Vybere několik služeb, například výměnu oleje a přehození kol, a potom stiskne Continue, aby zvolil osobu a čas." },
    { q: "Mohu na webu prodávat díly a příslušenství?", a: "Ano. Přidejte produkty a zobrazí se menu Shop s vyhledáváním, filtry a zbožím ve slevě." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-tai-nha"],
};

export default article;
