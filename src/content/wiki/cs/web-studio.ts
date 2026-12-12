import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-studio/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-fotostudio-workshopy-a-poradenstvi",
  lesson: "web-studio",
  category: "website",
  title: "Web pro fotostudio, keramickou nebo svíčkařskou dílnu a poradnu pro studium v zahraničí: balíčky focení se zálohou, kurzy s omezeným počtem míst, úvodní konzultace",
  metaTitle: "Web pro fotostudio, workshopy a poradenství",
  metaDescription:
    "Web pro fotostudio, keramickou či svíčkařskou dílnu nebo poradnu ze šablony: balíčky focení se zálohou a kurzy s omezeným počtem míst. Rychlé nastavení.",
  keyword: "web pro fotostudio",
  keywords: [
    "web keramické dílny",
    "rezervace focení online",
    "web poradenství pro studium v zahraničí",
    "rezervace kurzu výroby svíček",
    "rezervace pronájmu studia",
    "online rezervace konzultace",
  ],
  excerpt: "Tři šablony pro studia, řemeslné dílny a poradce: Lumen Photo Studio, Clay & Wick Workshop a Nordic Pathway Study & Visa. Jak nastavit balíčky focení, vybírat zálohy, vést workshopy s omezeným počtem míst a objednávat úvodní konzultace.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-studio-anh-lumen", 1200, 675),
    alt: "Úvodní stránka Lumen Photo Studio na počítači, s tmavým pozadím, velkým nadpisem, fotografem při práci a tlačítkem pro rezervaci focení",
  },
  takeaways: [
    "K dispozici jsou šablony pro **fotostudia**, **řemeslné dílny** (keramika, svíčky, květiny, malování, pečení) a **poradce** (studium v zahraničí, víza, povolení k pobytu).",
    "Fotostudio prodává **balíčky focení** s jasnou cenou, délkou a počtem upravených fotografií. U větších balíčků by měla být **„Záloha“** (záloha).",
    "Workshopy s pevným rozvrhem fungují nejlépe se **„Group classes“**: každá lekce má pevný počet míst a **čekací listinu**, když je plná.",
    "Poradna by měla nabízet levnou nebo bezplatnou **úvodní konzultaci**. Je to cesta k drahým balíčkům.",
    "Tisky, alba, svíčky, hrnky a průvodce patří na stránku **„Shop“**, která se zobrazí, až když přidáte produkty.",
  ],
  intro: [
    "Lidé, kteří si prohlížejí web pro fotostudio, kurz keramiky nebo poradce pro studium v zahraničí, obvykle porovnávají několik míst najednou. Chtějí rychle tři odpovědi: kolik to stojí, co je v ceně a které dny jsou volné. Web, který odpoví na všechny tři a nabídne tlačítko pro rezervaci, klienta získá. Ten, který píše „napište nám pro ceny“, bývá přeskočen.",
    "Tento návod používá tři šablony z [knihovny šablon](/website) VaraaAi: Lumen Photo Studio a Nordic Pathway Study & Visa v Hanoji a Clay & Wick Workshop v Hoi An. Ukázkové ceny jsou ve vietnamských dongech (VND), takže je nahraďte svými. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-ktera-sedi-vasemu-podnikani",
      title: "Vyberte šablonu, která sedí vašemu podnikání",
      blocks: [
        {
          table: {
            head: ["Šablona", "Vhodná pro", "Vzhled"],
            rows: [
              ["Lumen Photo Studio", "Portréty, rodinné fotografie, fotografie na doklady, focení produktů", "Černé pozadí, velké písmo, zlatá"],
              ["Clay & Wick Workshop", "Keramiku, svíčky, květiny, malování, pečení", "Terakotové tóny, ruce na hrnčířském kruhu"],
              ["Nordic Pathway Study & Visa", "Studium v zahraničí, víza, povolení, podnikatelské poradenství", "Námořnická modř, čistý a vážný vzhled"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-studio-anh"), alt: "Úvodní stránka Lumen Photo Studio na telefonu s velkým nadpisem o fotografiích, které stojí za zarámování, a tlačítkem pro rezervaci focení", caption: "Šablona Lumen Photo Studio." } },
        { img: { ...img("trang-chu-website-workshop-gom-nen"), alt: "Úvodní stránka Clay & Wick Workshop na telefonu s velkou fotografií dvou rukou tvarujících hlínu na hrnčířském kruhu", caption: "Šablona Clay & Wick Workshop." } },
        { img: { ...img("trang-chu-website-tu-van-du-hoc"), alt: "Úvodní stránka Nordic Pathway na telefonu s námořnicky modrým pozadím, nadpisem o cestě ke studiu v Evropě a tlačítkem pro konzultaci", caption: "Šablona Nordic Pathway Study & Visa." } },
        { p: "Přepište nadpis jako slib svým klientům, například „Uvolněné rodinné focení, soubory do pěti dnů“ nebo „Dvě hodiny u kruhu a dva hrnky domů“. Hlavní tlačítko má říkat přesně, co bude následovat, třeba rezervovat focení nebo rezervovat konzultaci." },
      ],
    },
    {
      id: "fotostudio-balicky-zalohy-a-pronajem-mistnosti",
      title: "Fotostudio: balíčky, zálohy a pronájem místností",
      blocks: [
        { p: "Lumen rozděluje služby na Portréty, Fotografie pro firmy a na doklady a Produkty a pronájem studia. Každý balíček uvádí cenu, délku a to, co klient dostane: hodinové portrétní focení stojí 1 500 000 VND se dvěma převleky a 10 upravenými fotografiemi, rodinné focení stojí 2 500 000 VND až pro šest lidí, fotografie na doklady stojí 100 000 VND a půldenní firemní focení stojí 8 000 000 VND." },
        { img: { ...img("bang-gia-goi-chup-anh"), alt: "Ceník Lumen Photo Studio na telefonu s portrétním focením, rodinným focením a focením páru, u každého cena a délka", caption: "Každý balíček uvádí, kolik upravených fotografií obsahuje." } },
        { p: "Klient vybere balíček, klepne na **„Continue“**, zvolí fotografa nebo **„Kterýkoli dostupný zaměstnanec“**, potom den a čas. Nastavte délku balíčku tak, aby zahrnovala převlékání a líčení, aby se rezervace nepřekrývaly." },
        { h3: "U větších focení vybírejte zálohu" },
        { p: "Rodinné nebo firemní focení zabere velkou část vašeho dne a pozdní zrušení vás stojí celý slot. Při přidávání nebo úpravě služby zadejte částku do pole **„Záloha“**. Klienti, kteří platí online, zaplatí nejdřív zálohu a zbytek ve studiu. Vaše bankovní údaje jsou v části **„Nastavení“**, **„Payments & invoices“**. U levných služeb, jako jsou fotografie na doklady, zálohu vynechejte." },
        { h3: "Pronajímejte místnosti studia po hodinách" },
        { p: "Šablona rezervuje „Pronájem studia, 1 hodina“ jako každou jinou službu. Pokud máte několik místností a chcete, aby si klient mohl vybrat volnou, přejděte do **„Nastavení“**, **„Booking & policies“**, **„Extra features“**, zapněte **„Courts & rooms“** a přidejte jednotlivé místnosti. Každá místnost přijímá jednu rezervaci najednou. Nastavení je stejné jako u sportovních kurtů, viz [web s rezervací sportovních kurtů](lesson:web-san-the-thao)." },
        { h3: "Prodávejte tisky a alba" },
        { p: "Jakmile přidáte produkty, objeví se v menu stránka **„Shop“**. Lumen prodává zarámované tisky, lněná alba, plátna, malé sady tisků a dřevěnou krabici na památky. Odkaz na obchod pošlete spolu s hotovými fotografiemi, kdy klienti nejčastěji objednávají tisky." },
        { img: { ...img("cua-hang-anh-in-album-studio"), alt: "Stránka obchodu Lumen Photo Studio s vyhledávacím polem, filtrem tisků a alb, zarámovaným portrétním tiskem a lněným fotoalbem", caption: "Tisky a alba v části Shop." } },
      ],
    },
    {
      id: "keramicke-svickarske-a-kvetinove-workshopy-s-omezenym-poctem",
      title: "Keramické, svíčkařské a květinové workshopy s omezeným počtem míst",
      blocks: [
        { p: "Clay & Wick používá na jednom webu dva způsoby rezervace. Zážitek u kruhu (450 000 VND), keramické rande pro páry (800 000 VND) a zdobení dortů se rezervují na časový slot s lektorem, protože k jednomu kruhu se vejde jeden člověk nebo jeden pár. Workshop výroby svíček (400 000 VND) a akvarel pro začátečníky (350 000 VND) probíhají jako skupinové kurzy s 8 místy na lekci." },
        { img: { ...img("bang-gia-workshop-lam-gom-nen"), alt: "Ceník Clay & Wick Workshop na telefonu se zážitkem u kruhu, keramickým randem pro páry a malováním keramiky, u každého cena", caption: "Skupina keramiky v šabloně Clay & Wick." } },
        {
          ol: [
            "Přejděte do **„Nastavení“**, otevřete **„Booking & policies“**, najděte **„Extra features“** a zapněte **„Group classes“**.",
            "V menu administrace otevřete **„Group classes“** a u workshopu, například výroby svíček, zaškrtněte **„Group class“**.",
            "Zadejte **„Places per session“**. Počítejte stoly nebo sady nářadí, ne velikost místnosti.",
            "V části **„Weekly schedule“** klepněte u každé lekce na **„Add a class time“** a zadejte den, čas a lektora, potom klepněte na **„Uložit“**.",
          ],
        },
        { p: "Klienti pak uvidí **„Choose a session“** s každou nadcházející lekcí, jejím lektorem a počtem volných míst. Vyberou počet míst (**„Places“**), zadají své údaje a klepnou na **„Book my place“**. Plná lekce ukazuje **„Full · Waitlist“** a **„Join the waitlist“** znamená, že dostanou e-mail, jakmile někdo zruší účast." },
        { img: { ...img("chon-buoi-workshop-lam-nen-con-cho"), alt: "Výběr lekce workshopu výroby svíček za 400 000 dong se sobotní lekcí ve 14:00 a středeční lekcí v 18:00, u každé zbývá 8 míst", caption: "Klienti hned vidí, u kterých lekcí ještě zbývá místo." } },
        { note: "Soukromá narozeninová nebo firemní oslava, například skupinová párty za 3 500 000 VND pro až 12 lidí, má zůstat běžnou rezervací časového slotu. Skupina zabere celou lekci a nesdílí ji s cizími lidmi.", kind: "tip", title: "Soukromé skupinové oslavy" },
        { p: "Do každého popisu napište, co si lidé odnesou domů, kdy si to mohou vyzvednout (glazovaná a vypálená keramika obvykle trvá asi týden), zda jsou potřeba zkušenosti a zda zasíláte zásilky cestovatelům." },
      ],
    },
    {
      id: "poradci-pro-studium-v-zahranici-viza-a-podnikani",
      title: "Poradci pro studium v zahraničí, víza a podnikání",
      blocks: [
        { p: "Nordic Pathway nabízí služby od úvodní konzultace za 300 000 VND až po balíček přihlášky na univerzitu za 25 000 000 VND, mezi nimiž je vyřízení povolení k pobytu, nácvik pohovoru o vízum a podpora po příjezdu. U takového cenového rozpětí záleží na pořadí seznamu." },
        { img: { ...img("bang-gia-tu-van-du-hoc-visa"), alt: "Ceník Nordic Pathway na telefonu s úvodní konzultací, balíčkem přihlášky na univerzitu a koučinkem ke stipendiím, u každého cena", caption: "Úvodní konzultace je na prvním místě." } },
        {
          ul: [
            "Dejte **úvodní konzultaci** na začátek a udržte ji levnou nebo zdarma. Nikdo si nekoupí velký balíček od cizího člověka.",
            "U velkých balíčků je rezervovaný čas první schůzka, ne celá práce. Kroky vypište v popisu.",
            "Přidejte každého poradce v části **„Personál“** s jeho specializací, například studijní víza nebo návštěvy rodiny.",
            "Účetní, právníci a podnikatelští poradci mohou použít stejnou šablonu se skupinami, jako je založení firmy nebo daně.",
          ],
        },
        { note: "Web nevytváří odkazy na videohovory. Pokud se scházíte přes Zoom nebo Google Meet, napište do popisu služby „osobně nebo online“ a odkaz pošlete po rezervaci klienta.", kind: "info", title: "Online konzultace" },
      ],
    },
    {
      id: "darkove-poukazy-akce-a-pripomenuti",
      title: "Dárkové poukazy, akce a připomenutí",
      blocks: [
        {
          ul: [
            "**Dárkové poukazy** na focení nebo workshop jsou oblíbeným dárkem k narozeninám a výročím. Každý je vázaný na službu, má datum platnosti a QR kód, který ve vybraný den naskenujete.",
            "**Akční nabídky** s odpočítáváním, například rodinné focení před svátky nebo sezonní kurz výroby svíček.",
            "**Slevové kódy** pro partnerské školy, firmy nebo skupiny turistů.",
            "**Připomínací e-maily** 24 hodin a 2 hodiny před rezervací snižují počet nedostavených klientů u dlouhých focení.",
          ],
        },
        { p: "Jak každou z těchto funkcí zapnout, najdete v návodu [Funkce šablony webu](lesson:web-tinh-nang). Pokud vedete vícetýdenní kurzy, viz [web vzdělávací akademie](lesson:web-dao-tao)." },
      ],
    },
  ],
  howTo: {
    title: "Zprovozněte online rezervaci pro studio, dílnu nebo poradnu",
    lead: "Zabere to asi 30 až 45 minut.",
    supplies: ["Vaše balíčky, ceny a délky", "Týdenní rozvrh workshopů a počty míst", "Jména a fotografie personálu", "Vaše nejlepší fotografie"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte Lumen pro fotostudio, Clay & Wick pro workshopy nebo Nordic Pathway pro poradenství a klepněte na Use this template." },
      { name: "Upravte ceník", text: "Změňte názvy balíčků, ceny a délky a napište, co klient dostane." },
      { name: "Přidejte zálohy", text: "U větších balíčků zadejte Záloha a zkontrolujte své bankovní údaje v části Payments & invoices." },
      { name: "Zapněte Group classes", text: "Přejděte do Nastavení, Booking & policies, Extra features a zapněte Group classes. Zadejte počty míst a týdenní rozvrh." },
      { name: "Přidejte produkty", text: "Přidejte tisky, svíčky, hrnky nebo knihy, aby se zobrazil Shop. Skryjte produkty ze šablony, které neprodáváte." },
      { name: "Vyzkoušejte rezervaci", text: "Rezervujte z jiného telefonu a zkontrolujte potvrzovací e-mail." },
    ],
  },
  faq: [
    { q: "Je web pro fotostudio zdarma?", a: "Ano. Web, rezervace, skupinové kurzy i obchod jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Jak fungují zálohy?", a: "Při přidávání nebo úpravě služby zadejte částku do pole Záloha. Klienti, kteří platí online, zaplatí nejdřív zálohu a zbytek v den služby." },
    { q: "Co se stane, když je workshop plný?", a: "Lekce se zobrazí jako plná a klienti se mohou přihlásit na čekací listinu. Když někdo zruší účast, všichni čekající dostanou e-mail." },
    { q: "Může být úvodní konzultace zdarma?", a: "Ano. Nastavte cenu na 0 nebo ji nechte nízkou. Klienti si stále vyberou poradce, den a čas." },
    { q: "Vytváří web odkazy na Zoom nebo Google Meet?", a: "Ne. Zmiňte online schůzky v popisu a odkaz pošlete po rezervaci klienta." },
    { q: "Neprodávám produkty. Zobrazí se i tak Shop?", a: "Ne. Stránka Shop se zobrazí jen tehdy, když máte produkty. Skryjte produkty ze šablony a z menu zmizí." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-dao-tao", "web-thoi-trang"],
};

export default article;
