import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thoi-trang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-modni-obchod-svatebni-salon-a-krejcovstvi",
  lesson: "web-thoi-trang",
  category: "website",
  title: "Web pro módní obchod, šperkařství, svatební salon nebo krejčího: internetový obchod, zkoušky šatů a objednání na měření",
  metaTitle: "Web pro módní obchod, svatební salon a krejčího",
  metaDescription:
    "Jak ze šablony zdarma vytvořit web pro módní obchod: internetový obchod se šperky a doplňky, termíny zkoušek svatebních šatů a měření u krejčího.",
  keyword: "web pro módní obchod",
  keywords: [
    "web šperkařství",
    "internetový obchod s doplňky",
    "web svatebního salonu",
    "rezervace zkoušky svatebních šatů online",
    "web krejčího",
    "objednat online a vyzvednout v obchodě",
  ],
  excerpt: "Tři šablony pro módu: Aurum Accessories (šperky a ozdoby do vlasů), Maison Blanche Bridal (svatební šaty a obleky) a Thread & Needle Tailors (šití na míru). Jak nastavit obchod, přijímat objednávky a otevřít termíny zkoušek.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-ao-cuoi-maison-blanche", 1200, 675),
    alt: "Úvodní stránka Maison Blanche Bridal na notebooku s velkým nadpisem, fotografií zkušební místnosti s lustrem a tlačítkem pro rezervaci zkoušky",
  },
  takeaways: [
    "K dispozici jsou šablony pro **obchody se šperky a doplňky**, **svatební salony** a **krejčí**. Všechny tři mají internetový obchod a rezervace.",
    "Menu **„Shop“** se zobrazí, až když přidáte produkty v části **„Products“**.",
    "Zákazníci objednávají a vyzvedávají v obchodě. Vybírají mezi **„Pay in person“**, **„Bank transfer“** a **„Talk to us“**. Web nepřijímá platby kartou online.",
    "Vyplňte **„Regular price (when on sale)“** a zákazníci uvidí starou cenu přeškrtnutou s procentuálním štítkem.",
    "Zkoušky šatů a měření obleků jsou běžné schůzky: zákazník vybere osobu, datum a čas.",
  ],
  intro: [
    "Lidé, kteří kupují šperky, vybírají svatební šaty nebo si objednávají oblek, si chtějí věc dobře prohlédnout, než se rozhodnou. Dobrý web pro módní obchod ukáže jasné fotografie a ceny a potom usnadní další krok: přidat do tašky, nebo si zarezervovat zkoušku. Objednávky a schůzky vám pak chodí do telefonu místo toho, abyste jednu po druhé odpovídali na stejné dotazy na cenu.",
    "Tento návod používá tři šablony z knihovny [šablon webu](/website) VaraaAi: Aurum Accessories v Da Nangu, Maison Blanche Bridal v Hanoji a Thread & Needle Tailors v Hoi An. Ceny v šablonách jsou ukázkové, uvedené ve VND, takže je nahraďte svými. Pokud ještě nemáte web, začněte návodem [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-podle-toho-jak-prodavate",
      title: "Vyberte šablonu podle toho, jak prodáváte",
      blocks: [
        { p: "Šablony se liší tím, co zákazník dělá nejdřív. Obchod s doplňky prodává hlavně produkty a jen pár služeb navíc. Svatební salon nebo krejčí je opak: zákazník musí přijít na zkoušku a produkty jsou doplňky." },
        {
          table: {
            head: ["Šablona", "Vhodná pro", "Obsah"],
            rows: [
              ["Aurum Accessories", "Šperky, ozdoby do vlasů, tašky, dárky", "12 produktů, propichování uší, zúžení prstenů, opravy"],
              ["Maison Blanche Bridal", "Svatební šaty a svatební obleky", "Zkoušky šatů, konzultace k designu, měření obleků, 6 svatebních doplňků"],
              ["Thread & Needle Tailors", "Krejčí a úpravy oděvů", "Měření obleků, košile, šaty a ao dai, úpravy, 6 doplňků"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-phu-kien-trang-suc"), alt: "Úvodní stránka Aurum Accessories na telefonu s nadpisem o malých detailech a velkém stylu, tlačítkem do obchodu a tlačítkem pro rezervaci propichování uší", caption: "Aurum Accessories: první tlačítko vede do obchodu." } },
        { p: "Na úvodní stránce Aurum vede hlavní tlačítko do obchodu a druhé rezervuje propichování uší. Text úvodní stránky změňte podle toho, na co se zákazníci ptají nejčastěji." },
      ],
    },
    {
      id: "obchody-s-doplnky-nastavte-internetovy-obchod",
      title: "Obchody s doplňky: nastavte internetový obchod",
      blocks: [
        { p: "Otevřete **„Products“** ve své nástěnce a klepněte na **„Add product“**. Každý produkt má:" },
        {
          ul: [
            "**„Photos“**: až 8, první je titulní. Fotografujte na jednobarevném pozadí při dobrém světle a přidejte jednu fotografii kousku na těle, aby byla jasná velikost.",
            "**„Product name“**, **„Brand“** a **„Description“**: materiál, velikost a péče. U šperků uveďte, zda je pozlacený, nebo z masivního zlata a zda neobsahuje nikl.",
            "**„Group“**: každá skupina je oddíl obchodu. Aurum používá šperky, ozdoby do vlasů a tašky a dárky.",
            "**„Price“** a **„Regular price (when on sale)“**. S běžnou cenou ji zákazníci uvidí přeškrtnutou vedle štítku se slevou.",
            "**„Featured“**: připne produkt do části **„Customer favourites“** nahoře v obchodě.",
            "**„Sold out“** (zůstane zobrazený, ale nelze ho objednat) a **„Hide from shop“** (vidíte ho jen vy).",
          ],
        },
        { img: { ...img("cua-hang-online-phu-kien-trang-suc"), alt: "Internetový obchod Aurum Accessories na telefonu s vyhledávacím polem, filtry všech produktů, produktů ve slevě a šperků a řadou doporučených produktů", caption: "Vyhledávání, filtry skupin a doporučené produkty." } },
        { p: "Zákazníci filtrují podle skupiny, prohlížejí zboží ve slevě nebo třídí podle ceny. V ukázce se vrstvený náhrdelník prodává za 750 000 VND místo 890 000 a dárková sada Aurum za 990 000 místo 1 130 000, takže oba mají na kartě produktu štítek se slevou." },
        { img: { ...img("trang-san-pham-day-chuyen-giam-gia"), alt: "Stránka produktu vrstveného náhrdelníku s cenou 750 000 dongů, přeškrtnutou starou cenou, štítkem úspory a tlačítkem pro přidání do tašky", caption: "Stránka produktu ukazuje cenu, úsporu, množství a tlačítko pro přidání." } },
        { note: "Prodej dárků vrcholí kolem Valentýna, Dne žen a Vánoc. Vytvořte předem skupinu dárků a asi dva týdny předem zvýrazněte několik dárkových sad.", kind: "tip", title: "Dárková sezóna" },
      ],
    },
    {
      id: "jak-zakaznici-objednavaji-a-plati",
      title: "Jak zákazníci objednávají a platí",
      blocks: [
        { p: "Na tohle se majitelé obchodů ptají nejčastěji, takže tady je přesně to, co web dělá:" },
        {
          ol: [
            "Zákazník klepne na **„Add to bag“** nebo **„Buy now“** a otevře tašku.",
            "Taška uvádí, že se objednávka vyzvedává ve vašem obchodě. Zákazník klepne na **„Continue to checkout“**. Pokud není přihlášený, zobrazí se **„Sign in to order“**.",
            "Vybere způsob platby: **„Pay in person“** (hotově nebo kartou při vyzvednutí), **„Bank transfer“**, nebo **„Talk to us“** (domluvíte se přes chat).",
            "Může přidat **„Note for the seller“**, například kdy se zastaví, a klepne na **„Place order“**.",
          ],
        },
        { img: { ...img("gio-hang-nhan-tai-tiem"), alt: "Nákupní taška na webu Aurum Accessories s jedním náhrdelníkem za 750 000 dongů, třemi kroky pokladny a tlačítkem pro přihlášení k objednávce", caption: "Taška má tři kroky a zákazníci se před objednáním přihlásí." } },
        {
          ul: [
            "Web **neúčtuje platby kartou online**. Peníze dostanete, když zákazník zaplatí v obchodě nebo převodem, a kontrolujete to sami.",
            "Chcete-li přijímat převody, přejděte do **„Nastavení“** a vyplňte kartu **„Přijímat platby bankovním převodem“**. Zákazníci vidí údaje o vašem účtu hned po objednání. Bez nich nelze vybrat bankovní převod.",
            "Výchozí je vyzvednutí v obchodě a pole pro doručovací adresu neexistuje. Pokud doručujete, napište to do popisu produktu a požádejte zákazníky, aby adresu uvedli v poznámce, nebo se domluvte přes chat.",
            "Objednávky se zobrazují v části **„Product orders“**. Objednávky, u kterých se zákazník rozhodl domluvit, přijdou do **„To confirm“**, objednávky s platbou v obchodě a převodem přijdou do **„Potvrzeno“**. Po vyzvednutí je označte jako **„Dokončeno“**.",
          ],
        },
        { note: "Ukázkové šablony slouží jen k prohlížení a nepřijímají skutečné objednávky. Objednání v ukázce zobrazí zprávu, že jde o ukázku. Skutečné objednávky začnou chodit, až použijete šablonu pro vlastní obchod.", kind: "warn" },
      ],
    },
    {
      id: "svatebni-salony-soukrome-zkousky-satu",
      title: "Svatební salony: soukromé zkoušky šatů",
      blocks: [
        { img: { ...img("trang-chu-website-ao-cuoi"), alt: "Úvodní stránka Maison Blanche Bridal na telefonu s větou o svatebních šatech a oblecích v Hanoji, velkým nadpisem a tlačítkem pro rezervaci zkoušky", caption: "Šablona Maison Blanche Bridal." } },
        { p: "Nevěsta obvykle přijde s maminkou, sestrami nebo nejlepší kamarádkou a chce klidný termín jen pro sebe, proto je tlačítko pro zkoušku hned nahoře. Služby jsou rozdělené na nevěstu a ženicha:" },
        {
          table: {
            head: ["Služba", "Cena", "Čas"],
            rows: [
              ["Zkouška svatebních šatů", "0", "90 min"],
              ["Konzultace k šatům na míru", "1 000 000", "60 min"],
              ["Zkouška a úpravy", "500 000", "60 min"],
              ["Styling doplňků", "300 000", "45 min"],
              ["Měření obleku (ženich)", "0", "60 min"],
              ["Zkouška obleku (ženich)", "400 000", "45 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-hen-thu-vay-cuoi"), alt: "Ceník Maison Blanche Bridal se skupinami pro nevěstu a ženicha, zkouškou šatů za 0 dongů na 90 minut a konzultací k designu za 1 000 000 dongů", caption: "Bezplatná zkouška má cenu 0, v popisu uveďte, že je zdarma." } },
        { p: "První zkouška bývá zdarma, proto nastavte cenu 0 a do popisu napište, co zahrnuje, například soukromou místnost, šampaňské a až pět šatů. Dejte jí dost času, třeba 90 minut, aby další nevěsta nemusela čekat." },
        { p: "Nevěsta vybere službu, klepne na **„Continue“**, potom v kroku **„Vybrat zaměstnance“** zvolí návrhářku, stylistku nebo **„Kterýkoli dostupný zaměstnanec“**. Vybere datum a čas a klepne na **„Potvrdit rezervaci“**." },
        { img: { ...img("chon-stylist-hen-thu-vay"), alt: "Krok výběru zaměstnance při rezervaci zkoušky šatů s volbami kterýkoli dostupný zaměstnanec, návrhářka a stylistka a pod tím kalendář na prosinec", caption: "Nevěsta si vybere návrhářku nebo stylistku, kterou chce." } },
        { p: "V obchodě prodávejte závoje, tiáry a boty. Ukázka má dlouhý závoj za 3 500 000, křišťálovou tiáru za 2 200 000 a saténové svatební boty za 1 600 000. Nevěsty si zboží prohlížejí doma a na zkoušku přijdou s tím, že vědí, co se jim líbí." },
      ],
    },
    {
      id: "krejci-objednani-na-mereni-a-zkousky",
      title: "Krejčí: objednání na měření a zkoušky",
      blocks: [
        { img: { ...img("trang-chu-website-tiem-may-do"), alt: "Úvodní stránka Thread & Needle Tailors s velkým názvem, větou o oblečení šitém pro jednoho člověka a tlačítkem pro rezervaci měření", caption: "Šablona Thread & Needle Tailors v Hoi An." } },
        { p: "Krejčí potřebuje, aby zákazníci přišli na měření včas a vrátili se na zkoušku. Šablona má dvě skupiny, šití na míru a úpravy:" },
        {
          table: {
            head: ["Služba", "Cena", "Čas"],
            rows: [
              ["Konzultace k obleku a měření", "0", "60 min"],
              ["Zkouška obleku", "0", "45 min"],
              ["Košile šitá na míru", "450 000", "30 min"],
              ["Šaty nebo ao dai", "1 200 000", "60 min"],
              ["Zkrácení kalhot", "80 000", "20 min"],
              ["Úprava saka", "250 000", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-may-do-sua-do"), alt: "Ceník Thread & Needle Tailors s měřením obleku a zkouškou obleku za 0 dongů a košilí šitou na míru za 450 000 dongů", caption: "Ceny šití na míru a úprav, u každé fotografie a čas." } },
        {
          ul: [
            "Ceny obleků závisejí na látce, proto nechte měření za 0 a do popisu napište „cena závisí na látce“.",
            "Čas je doba, kterou zákazník stráví v obchodě, ne doba šití. Dobu šití uveďte na úvodní stránce nebo v popisu, například hotovo za 48 hodin.",
            "Přidejte své krejčí v části **„Personál“**: hlavního krejčího, krejčí pro dámy a asistenta pro zkoušky.",
            "Návštěvníci v Hoi An zůstávají jen pár dní. Web má nahoře přepínač jazyka a anglický název v popisu každé služby jim pomůže rezervovat měření hned první den.",
          ],
        },
        { p: "Drobné úpravy, například zkrácení, zaberou 20 minut a lze je rezervovat společně s měřením. Prodej kravat a kapesníčků v obchodě funguje stejně jako u obchodu s doplňky výše." },
      ],
    },
    {
      id: "ziskejte-zakazniky-zpet",
      title: "Získejte zákazníky zpět",
      blocks: [
        {
          ul: [
            "Dárkové poukazy na službu, například konzultaci k designu nebo košili šitou na míru. QR kód se kontroluje v obchodě.",
            "Slevové kódy a akční nabídky s odpočítáváním pro svatební sezónu nebo dárkovou sezónu.",
            "Věrnostní karta pro stálé zákazníky, kteří si nechávají upravovat oděvy.",
            "Připomínací e-maily 24 hodin a 2 hodiny před zkouškou, aby nikdo nezapomněl.",
            "Přihlášení zákazníci mohou na stránce produktu klepnout na **„Write a review“**. Skutečné recenze pomáhají novým zákazníkům důvěřovat internetovému obchodu se šperky.",
          ],
        },
        { p: "Jak je nastavit, najdete v návodu [Funkce šablony webu](lesson:web-tinh-nang). Pokud děláte také svatební focení nebo workshopy stylingu, přečtěte si návod k [webu pro fotostudio a workshopy](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Zprovozněte internetový obchod a rezervace zkoušek pro módní podnik",
    lead: "Asi 45 minut, pokud máte hotové fotografie produktů.",
    supplies: ["Fotografie produktů na jednobarevném pozadí", "Ceny zkoušek, měření a úprav", "Údaje o vašem bankovním účtu"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte Aurum, Maison Blanche nebo Thread & Needle a klepněte na Use this template." },
      { name: "Přidejte produkty", text: "V části Products vytvořte skupiny a přidejte fotografie, ceny a popisy. Zvýrazněte několik kousků." },
      { name: "Přidejte údaje pro bankovní převod", text: "V Nastavení vyplňte Přijímat platby bankovním převodem, aby zákazníci mohli platit převodem." },
      { name: "Upravte služby", text: "Dejte zkouškám šatů a měření obleků dost času. Bezplatná sezení nastavte na 0 a v popisu to uveďte." },
      { name: "Přidejte personál", text: "Přidejte návrhářku, stylistky a krejčí s fotografiemi a směnami." },
      { name: "Vyzkoušejte to", text: "Z jiného telefonu zadejte zkušební objednávku a zarezervujte zkoušku, potom zkontrolujte Product orders a svůj kalendář." },
    ],
  },
  faq: [
    { q: "Je web pro módní obchod zdarma?", a: "Ano. Web, internetový obchod i rezervace jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Mohou zákazníci platit online kartou?", a: "Ne. Platí v obchodě při vyzvednutí, bankovním převodem na účet, který nastavíte, nebo se s vámi na platbě domluví přes chat." },
    { q: "Mohu objednávky doručovat?", a: "Výchozí je vyzvednutí v obchodě a pole pro adresu neexistuje. Pokud doručujete, zákazníci napíšou adresu do poznámky nebo se s vámi domluví přes chat." },
    { q: "Co se stane, když je něco vyprodané?", a: "Označte to jako Sold out. Zůstane viditelné, ale nelze ho objednat a zákazníci uvidí tlačítko pro kontaktování vás." },
    { q: "Jak ukázat bezplatnou zkoušku?", a: "Nastavte cenu na 0 a do popisu napište, že je zdarma, a co zahrnuje." },
    { q: "Dělám jen krejčovinu a neprodávám žádné produkty. Je to v pořádku?", a: "Ano. Jen nepřidávejte žádné produkty. Menu Shop se zobrazí jen tehdy, když máte produkty." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-studio"],
};

export default article;
