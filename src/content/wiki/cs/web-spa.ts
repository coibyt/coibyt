import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-spa/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "rezervacni-system-pro-masaze-a-spa",
  lesson: "web-spa",
  category: "website",
  title: "Rezervační systém pro masáže: web spa, masážního salonu nebo head spa s cenami ošetření, kosmetikou na prodej, akcemi a online rezervací",
  metaTitle: "Rezervační systém pro masáže: web spa s online rezervací",
  metaDescription:
    "Jak ze šablon Lumiere Spa a Kumo Head Spa vytvořit web spa nebo masážního salonu: ceny ošetření, kosmetika, e-shop, dárkové poukazy a online rezervace.",
  keyword: "rezervační systém pro masáže",
  keywords: [
    "web masážního salonu",
    "web head spa",
    "ceník spa online",
    "rezervace spa online",
    "prodej kosmetiky na webu spa",
    "dárkové poukazy do spa",
  ],
  excerpt: "Tři šablony pro spa: Lumiere Spa & Skin (masáže, péče o pleť, líčení), Kumo Head Spa (head spa v japonském stylu) a Sen Vang Massage (thajské a vietnamské masáže). Jak napsat ceny ošetření, prodávat kosmetiku, nabízet dárkové poukazy a zaplnit klidné hodiny.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-spa-lumiere-ha-noi", 1200, 675),
    alt: "Úvodní stránka webu Lumiere Spa and Skin Hanoi na notebooku v jemné růžové barvě s uvolněnou klientkou na fotografii a tlačítkem pro rezervaci",
  },
  takeaways: [
    "K dispozici jsou tři šablony pro spa: **Lumiere Spa & Skin** (masáže, péče o pleť, líčení), **Kumo Head Spa** (head spa a péče o pokožku hlavy) a **Sen Vang Massage** (thajské a vietnamské masáže).",
    "Klienti spa kupují **pocit klidu**. Fotografie prostoru, popis každého ošetření krok za krokem a jasná délka znamenají víc než reklamní slova.",
    "Zadejte **skutečnou délku** každého ošetření a k tomu čas na přípravu místnosti, aby se místnosti ani terapeuti nikdy nepřekrývali.",
    "**Obchod s kosmetikou** a **dárkové poukazy** už šablony obsahují a pro spa se velmi hodí.",
    "**Akční nabídky s odpočítáváním času** pomáhají zaplnit klidné denní hodiny.",
  ],
  intro: [
    "Lidé, kteří hledají spa, jsou často unavení a chtějí, aby se o ně někdo postaral. Vyberou si místo s příjemným prostorem, jasnými ošetřeními a časem, který si mohou rezervovat hned, bez psaní zprávy a čekání na odpověď. Dobrý rezervační systém pro masáže a web spa dá klientům tento pocit už na první stránce a pak jim dovolí vybrat si ošetření, terapeuta i čas.",
    "Tento návod používá šablony pro spa z knihovny [šablon webu](/website) VaraaAi, hlavně Lumiere Spa & Skin v Hanoji a Kumo Head Spa v Da Nangu. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-spravnou-sablonu-pro-spa",
      title: "Vyberte správnou šablonu pro spa",
      blocks: [
        {
          table: {
            head: ["Šablona", "Vhodná pro", "Skupiny služeb"],
            rows: [
              ["Lumiere Spa & Skin", "Spa, studia péče o pleť, spa s líčením", "Spa a masáže; Kosmetické ošetření pleti; Líčení"],
              ["Kumo Head Spa", "Head spa a péči o pokožku hlavy", "Head spa; Péče o pokožku hlavy; Relaxace těla"],
              ["Sen Vang Massage", "Thajskou masáž, vietnamskou masáž a akupresuru", "Thajská masáž; Vietnamská masáž; Masáž nohou a masáž pro páry"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa"), alt: "Úvodní stránka Lumiere spa na telefonu s nadpisem o jedné jemné, zářivé hodině jen pro vás a tlačítkem Book now", caption: "Šablona Lumiere Spa & Skin: jemná, s dostatkem bílého prostoru." } },
        { img: { ...img("trang-chu-website-goi-dau-duong-sinh"), alt: "Úvodní stránka Kumo Head Spa s velkou fotografií klientky, která leží a nechává si mýt vlasy pod tekoucí vodou, v zelených tónech", caption: "Šablona Kumo Head Spa pro head spa." } },
        { p: "Podnik, který nabízí head spa i masáže, může použít Kumo a přidat skupinu masáží, nebo použít Lumiere a přidat skupinu head spa. Vyberte šablonu, která obsahuje vaše hlavní služby, a zbytek doplňte později." },
      ],
    },
    {
      id: "ceny-osetreni-nazev-delka-cena-a-popis-krok-za-krokem",
      title: "Ceny ošetření: název, délka, cena a popis krok za krokem",
      blocks: [
        { p: "Šablona Lumiere má celotělovou relaxační masáž za 450 000 VND na 60 minut, masáž s aromaterapeutickými oleji za 500 000 VND, masáž horkými kameny za 750 000 VND na 75 minut a hydratační ošetření pleti za 550 000 VND na 60 minut. Šablona Kumo má základní head spa za 199 000 VND na 60 minut a head spa s tekoucí vodou za 259 000 VND na 75 minut. Tato čísla změňte na své ceny v části **„Služby“**." },
        { img: { ...img("bang-gia-massage-cham-soc-da"), alt: "Ceník spa na webu s celotělovou relaxační masáží za 450 000 VND, aromaterapeutickou masáží za 500 000 VND, masáží horkými kameny za 750 000 VND a tlačítkem Book", caption: "Skupina Spa & Massage v šabloně Lumiere." } },
        { p: "Popis ošetření odlišuje jedno spa od druhého. Pište ho stručně, v pořadí, v jakém ošetření klient prožije:" },
        {
          ol: [
            "Bylinná lázeň nohou a uvítací čaj.",
            "Masáž zad, ramen a šíje s citronovou trávou.",
            "Masáž nohou a rukou.",
            "Horké ručníky a 10 minut odpočinku se zázvorovým čajem.",
          ],
        },
        { p: "Klienti, kteří si to přečtou, si návštěvu dokážou představit a pochopí, proč trvá tak dlouho, jak trvá." },
        { note: "Mezi dvěma klienty je potřeba místnost uklidit a připravit čerstvé ručníky. Nastavte **přestávku po službě** asi 10 až 15 minut a web tento čas nechá volný sám. Jak na to, najdete v návodu [Správa služeb](lesson:dich-vu).", kind: "warn", title: "Nezapomeňte na čas na přípravu místnosti" },
        { p: "U ošetření pro dva, například masáže pro páry, v popisu jasně uveďte, že cena platí pro dva klienty a že jsou potřeba dva terapeuti současně. U dlouhých nebo drahých ošetření zapněte **zálohu**, aby byla rezervace jistější." },
      ],
    },
    {
      id: "prodavejte-kosmetiku-a-peci-pro-domaci-pouziti",
      title: "Prodávejte kosmetiku a péči pro domácí použití",
      blocks: [
        { p: "Klienti, kteří mají za sebou ošetření pleti, často chtějí koupit přípravky, které spa použilo. Stránka **„Shop“** v šabloně Lumiere už obsahuje masážní olej, sérum s vitaminem C, rtěnku a dárkové sady, roztříděné do skupin, s vyhledáváním, štítkem **„On sale“** a nákupním košíkem." },
        { img: { ...img("cua-hang-my-pham-spa"), alt: "Stránka obchodu Lumiere spa s částí Therapist's picks včetně masážního oleje za 420 000 VND a séra s vitaminem C za 650 000 VND", caption: "Obchod s kosmetikou: klienti si objednají online a vyzvednou ve spa." } },
        { p: "Uvádějte jen produkty, které vaše spa opravdu prodává, se skutečnými fotografiemi a správnými cenami. V popisu napište, pro jaký typ pleti se produkt hodí a jak se používá. Nové objednávky se zobrazí ve vaší administraci a jak je vyřizovat, najdete v návodu [Produkty a objednávky](lesson:san-pham-don-hang)." },
      ],
    },
    {
      id: "darkove-poukazy-a-akce-pro-klidne-hodiny",
      title: "Dárkové poukazy a akce pro klidné hodiny",
      blocks: [
        { p: "Návštěva spa patří k nejoblíbenějším dárkům ke Dni žen, k narozeninám a k lunárnímu Novému roku. **Dárkový poukaz** je navázaný na ošetření, má procentuální slevu, počet dní platnosti a počet použití. Poukaz je obrázek s QR kódem zaslaný e-mailem a spa kód zkontroluje při příchodu klienta. Jak dárkové poukazy zapnout a prodávat, najdete v návodu [Dárkové poukazy pro salony](lesson:the-qua-tang-salon)." },
        { p: "Spa bývají v pracovní dny dopoledne klidná a o víkendech plná. Stránka **„Offers“** pomáhá zaplnit klidné hodiny: každá nabídka má fotografii, procentuální slevu, přeškrtnutou původní cenu, novou cenu a odpočítávání času." },
        { img: { ...img("uu-dai-spa-co-dong-ho-dem-nguoc"), alt: "Karta nabídky aromaterapeutické masáže se slevou 20 procent, 400 000 VND místo 500 000 VND, s odpočítáváním zbývajícího času", caption: "Nabídka s novou cenou, původní cenou a zbývajícím časem." } },
        { p: "Každá nabídka má svůj odkaz, který můžete poslat přes Zalo nebo Facebook nebo použít v reklamě. Po skončení se nabídka z webu sama skryje." },
      ],
    },
    {
      id: "terapeuti-pracovni-doba-a-jak-se-klienti-rezervuji",
      title: "Terapeuti, pracovní doba a jak se klienti rezervují",
      blocks: [
        { p: "Klienti si spa rezervují stejně jako v jiných podnicích: vyberou jedno nebo více ošetření, zvolí terapeuta nebo **„Kterýkoli dostupný zaměstnanec“**, vyberou den a čas, zadají jméno a telefonní číslo a potvrdí. Jednotlivé kroky se snímky obrazovky jsou v návodu k [webu nehtového salonu](lesson:web-nail)." },
        {
          ul: [
            "Přiřaďte každému terapeutovi správná ošetření. Kdo dělá jen masáže, ten se klientovi nezobrazí, když si vybere ošetření pleti.",
            "Zadejte směny a volné dny každého člověka a web nabídne jen časy, kdy někdo pracuje. Viz návod [Personál](lesson:nhan-vien).",
            "Poznámky od klienta, například bolavé rameno nebo těhotenství, se zobrazí u rezervace, aby se terapeut mohl připravit.",
            "Klienti dostanou potvrzovací zprávu a před návštěvou připomenutí.",
          ],
        },
        { note: "U masáže pro těhotné, hluboké akupresury nebo ošetření pleti s mechanickým čištěním napište do popisu, kdy se má klient nejdřív poradit s lékařem. Klienti spa důvěřují víc, když vidí, že je opatrné.", kind: "info", title: "Přidejte zdravotní upozornění" },
      ],
    },
  ],
  howTo: {
    title: "Vytvořte web spa z hotové šablony",
    lead: "Zabere to asi 30 až 45 minut.",
    supplies: ["Seznam ošetření s cenami a délkami", "Fotografie prostoru vašeho spa", "Seznam kosmetických přípravků, které prodáváte"],
    steps: [
      { name: "Vyberte šablonu", text: "Podle hlavních služeb vyberte Lumiere Spa & Skin, Kumo Head Spa nebo Sen Vang Massage a klepněte na Use this template." },
      { name: "Upravte ošetření", text: "Změňte název, cenu a délku a ke každému ošetření napište popis krok za krokem." },
      { name: "Nastavte čas na přípravu místnosti", text: "Za každé ošetření přidejte přestávku 10 až 15 minut." },
      { name: "Nahraďte fotografie", text: "Nahraďte úvodní fotografii a fotografie ošetření snímky skutečných místností vašeho spa." },
      { name: "Přidejte produkty a dárkové poukazy", text: "Vložte do části Shop kosmetiku, kterou prodáváte, a zapněte dárkové poukazy." },
      { name: "Vytvořte nabídku", text: "Vytvořte nabídku pro klidné hodiny a pošlete odkaz dřívějším klientům." },
    ],
  },
  faq: [
    { q: "Je web spa zdarma?", a: "Ano. Web, online rezervace, obchod i dárkové poukazy jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Kterou šablonu má použít head spa?", a: "Šablonu Kumo Head Spa. Už obsahuje skupiny head spa, péče o pokožku hlavy a relaxace těla." },
    { q: "Jak zabráním tomu, aby byli dva klienti zapsáni do stejné místnosti?", a: "Zadejte skutečnou délku každého ošetření, nastavte čas na přípravu místnosti a přiřaďte ošetření správným terapeutům podle jejich směn." },
    { q: "Může spa prodávat balíček z několika návštěv?", a: "Ano. Vytvořte dárkový poukaz na dané ošetření s počtem použití, například 5 použití během 90 dnů. Při každé návštěvě klienta spa zkontroluje kód na kartě." },
    { q: "Mohou se rezervovat i zahraniční klienti?", a: "Ano. Web je k dispozici v angličtině a finštině. Klienti přepnou jazyk tlačítkem nahoře." },
    { q: "Musím nabídku po skončení vypnout?", a: "Ne. Nabídka se z webu sama skryje, jakmile vyprší její čas." },
  ],
  related: ["web-chon-mau", "web-nail", "the-qua-tang-salon"],
};

export default article;
