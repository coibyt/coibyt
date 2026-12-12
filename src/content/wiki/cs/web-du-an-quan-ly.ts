import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an-quan-ly/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-nastavit-developersky-projekt",
  lesson: "web-du-an-quan-ly",
  category: "website",
  title: "Jak nastavit developerský projekt ve VaraaAi Estate: import ceníku z Excelu, kreslení hlavního plánu, prodejní podmínky a pozvání týmu",
  metaTitle: "Jak nastavit developerský projekt: jednotky, plán a tým",
  metaDescription:
    "Návod pro developery k VaraaAi Estate: vytvoření projektu, import ceníku z Excelu, zakreslení jednotek do plánu, zálohy, slevy a pozvání obchodních zástupců.",
  keyword: "jak nastavit developerský projekt",
  keywords: [
    "import ceníku nemovitostí z Excelu",
    "nakreslit hlavní plán jednotek",
    "řízení prodejního týmu v realitách",
    "zadržení jednotek z prodeje",
    "prodejní podmínky developera",
  ],
  excerpt: "Krok za krokem pro skutečný projekt: vytvořte ho, vyplňte údaje a prodejní podmínky, vložte ceník z Excelu, nakreslete řady jednotek na obrázek plánu, pošlete pozvánkové odkazy zástupcům a účetní a uvolňujte zónu po zóně.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("varaaai-estate-tao-du-an-mo-ban", 1200, 675),
    alt: "Úvodní stránka VaraaAi Estate na počítači, vietnamská verze, s nadpisem o jednom systému pro celý den zahájení prodeje a tlačítkem zkušební verze zdarma",
  },
  takeaways: [
    "K zahájení stačí název projektu. Každý nový projekt má **14 dní Pro** zdarma a poté běží dál v plánu Free, aniž byste přišli o data.",
    "Správa projektu má pět záložek: **„Details“**, **„Price list“**, **„Master plan“**, **„Team“**, **„Plan“**.",
    "Ceník vložte přímo z Excelu v 8 sloupcích: kód jednotky, zóna, plocha, šířka průčelí, hloubka, orientace, cena, roh.",
    "Kreslete na vlastní obrázek plánu: přetáhněte myší přes celou řadu a ta se rovnoměrně rozdělí na jednotky podle pořadí kódů.",
    "Zástupci a účetní se připojují přes **pozvánkový odkaz**. Zadržení jednotek, otevírání zón a změny cen se dělají na stránce přehledu jednotek v roli „Developer“.",
  ],
  intro: [
    "Jak nastavit developerský projekt ve VaraaAi Estate tak, aby kupující, zástupci i účetní sdíleli jednu živou evidenci jednotek? Tento návod je určen developerům a prodejním distributorům. Všechno funguje na počítači a většina i v telefonu. Ceny v návodu jsou ve vietnamských dongech (VND), použijte vlastní.",
    "Pokud jste evidenci jednotek ještě neviděli v provozu, nejdřív si přečtěte [software pro prodej developerských projektů](lesson:web-du-an) a vyzkoušejte ukázku Marlowe Riverside. Realitní kanceláře, které prodávají pro více majitelů, najdou informace v [návodu na web realitní kanceláře](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "prihlaseni-a-vytvoreni-projektu",
      title: "Přihlášení a vytvoření projektu",
      blocks: [
        { p: "Otevřete [VaraaAi Estate](/estate) a klepněte na **„Start a free 14-day trial“**. Ocitnete se v části **„My projects“**. Bez přihlášení stránka nabízí jen **„Sign in“** a **„Create account“**. Je to váš běžný účet VaraaAi." },
        { img: { ...img("trang-gioi-thieu-varaaai-estate"), alt: "Stránka VaraaAi Estate v telefonu, vietnamská verze, s nadpisem, tlačítkem zkušební verze zdarma a tlačítkem ukázky Marlowe Riverside", caption: "Úvodní stránka VaraaAi Estate." } },
        { img: { ...img("dang-nhap-du-an-cua-toi"), alt: "Stránka My projects bez přihlášení, vietnamská verze, s upozorněním na přihlášení do VaraaAi a tlačítky pro přihlášení a vytvoření účtu", caption: "Přihlaste se účtem VaraaAi." } },
        { p: "Po přihlášení se v poli **„New project“** ptá jen na **„Project name“**. Klepněte na **„Create project“** a přejdete rovnou do správy. Nový projekt má jednu zónu, dobu blokace 30 minut a **zkušební verzi Pro** na 14 dní." },
        { p: "**„My projects“** vypisuje každý projekt s jeho plánem, zbývajícími dny zkušební verze, vaší rolí a počtem jednotek. Jako developer máte navíc **„Manage“**. Jeden účet může současně vést až 3 neplacené projekty." },
      ],
    },
    {
      id: "zalozka-details-popis-zony-a-prodejni-podminky",
      title: "Záložka „Details“: popis, zóny a prodejní podmínky",
      blocks: [
        { p: "**„Details“** je jeden dlouhý formulář s tlačítkem **„Save“** na konci. Horní část vidí kupující: název, **„Short tagline“**, **„About the project“**, **„Location“**, **„Developer“**, velikost, předání a právní stav. Zadáte to jednou a stránka projektu to zobrazí ve všech jazycích." },
        { p: "**„Show the project to buyers“** určuje, kdo může stránku otevřít. Pokud je vypnuto, mohou ji otevřít jen členové projektu. Při importu a kreslení ho nechte vypnuté a pak ho zapněte." },
        { h3: "Zóny" },
        { p: "Každá zóna má název, typ (**„Villa“**, **„Townhouse / land lot“**, **„Shophouse“**) a políčko **„On sale“**. **„Add zone“** přidá další, nejvýše 12. Zóna, která není v prodeji, je na plánu šedá a nikdo nemůže blokovat její jednotky." },
        { h3: "Prodej" },
        {
          table: {
            head: ["Pole", "Význam", "Výchozí hodnota"],
            rows: [
              ["„Hold time (minutes)“", "Jak dlouho smí zástupce jednotku blokovat, než nahraje doklad, 5 až 240", "30"],
              ["„Fast payment discount (%)“", "Sleva, když kupující zaplatí 95 % najednou, 0 až 30", "0"],
              ["„Multi-lot discount (%)“", "Sleva při koupi 2 a více jednotek, 0 až 30", "0"],
              ["„Holding deposit (VND)“", "Nastavuje se zvlášť pro řadový dům, vilu a obchodní dům s bydlením", "100, 200 a 150 milionů"],
            ],
          },
        },
        { p: "**„Deposit account (VietQR)“**: **„Choose bank“** z 20 velkých vietnamských bank, pak zadejte **„Account number“** a **„Account holder“**. Kód QR v přehledu jednotek pošle zálohu přímo na tento účet s kódem jednotky a telefonem kupujícího v poznámce." },
        { p: "**„Contact for buyers“**: **„Hotline“** a volitelný odkaz na Zalo. Kupující, kteří klepnou na volnou jednotku, uvidí tlačítko pro volání a tlačítko Zalo." },
        { note: "Nové projekty používají tento splátkový kalendář: 30 % 15 dní po podpisu, 30 % po 90 dnech, 35 % po 180 dnech, 5 % s listem vlastnictví, přičemž záloha se odečte od 1. splátky. Kupující, který platí rychle, dostane 95 % a 5 %. Správa zatím nemá pole pro změnu kalendáře.", kind: "info", title: "Splátkový kalendář" },
      ],
    },
    {
      id: "zalozka-price-list-import-jednotek-z-excelu",
      title: "Záložka „Price list“: import jednotek z Excelu",
      blocks: [
        { p: "V části **„Import the price list from Excel“** je uvedeno pořadí sloupců:" },
        {
          table: {
            head: ["Sloupec", "Příklad", "Poznámky"],
            rows: [
              ["Kód jednotky", "A01", "Povinný, převede se na velká písmena"],
              ["Zóna", "Zone A", "Název nebo klíč zóny; bez shody jde do první zóny"],
              ["Plocha (m²)", "100", "Povinná"],
              ["Šířka průčelí (m)", "5", "Pokud je prázdná, dopočítá se"],
              ["Hloubka (m)", "20", "Pokud je prázdná, dopočítá se z plochy a šířky průčelí"],
              ["Orientace", "South East", "Zredukuje se na North, South, East nebo West"],
              ["Cena", "3.2 bn", "Povinná"],
              ["Roh (yes/no)", "no", "yes, x nebo 1 pro rohovou jednotku"],
            ],
          },
        },
        { p: "V Excelu vyberte sloupce v tomto pořadí (řádek záhlaví se přeskočí), zkopírujte je a vložte do pole. Nebo použijte **„Choose CSV file“**. **„Download template“** vám dá soubor CSV se dvěma ukázkovými řádky." },
        {
          ul: [
            "Ceny lze zapsat jako „3.2 bn“, „3200 m“ nebo celým číslem. Číslo menší než 1000 se čte jako miliardy.",
            "Kombinované orientace jako South East se změní na South, protože plán používá čtyři světové strany.",
            "**„Preview“** ukáže řádky a kolik jednotek se naimportuje. Pak klepněte na **„Import“**.",
            "Řádky bez plochy nebo ceny se přeskočí a vypíšou.",
            "Opětovný import stejného kódu jednotky aktualizuje tu jednotku místo vytvoření kopie. Využijte to ke změně mnoha cen před zahájením prodeje.",
          ],
        },
        { p: "**„Lots in the project“** vypisuje každou jednotku se zónou, plochou, cenou, stavem a **„On plan“**. Zaškrtněte jednotky a klepněte na **„Delete selected“**; smazat lze jen volné nebo zadržené jednotky. Plán Free umožňuje 60 jednotek." },
      ],
    },
    {
      id: "zalozka-master-plan-kresleni-rad-jednotek-na-obrazek-planu",
      title: "Záložka „Master plan“: kreslení řad jednotek na obrázek plánu",
      blocks: [
        { p: "Nejdřív importujte ceník. Pak v **„Master plan“** klepněte na **„Upload plan picture“** a vyberte JPG, PNG nebo WebP: fotku výkresu nebo export souboru PDF či CAD. Velké obrázky se před nahráním zmenší." },
        {
          ol: [
            "Vpravo vyberte **„First lot“** řady, například A01.",
            "Zadejte **„Lots in the row“**, například 12.",
            "Zvolte **„Row direction“**: **„Horizontal“** nebo **„Vertical“**. U šikmé řady zadejte **„Tilt (°)“**.",
            "Na obrázku přetáhněte myší přes celou řadu, z rohu do rohu. Řada se rovnoměrně rozdělí na 12 jednotek podle pořadí kódů. Přetažení zprava doleva je očísluje zprava doleva.",
            "Chyba? Klepněte na **„Undo last row“**. Chcete-li odebrat jednu jednotku, klepněte na ni a zvolte **„Remove from plan“**.",
          ],
        },
        { p: "**„Lots not on the plan“** ukazuje, co zbývá nakreslit. Nenakreslené jednotky lze přesto prodávat: v přehledu se objeví jako tlačítka s kódy pod plánem. Na konci záložky **„Cover render“** nahraje úvodní obrázek stránky projektu." },
        { note: "**„Project setup service“** (od 2 000 000 VND) znamená, že plán nakreslí a ceník naimportuje za vás VaraaAi.", kind: "tip" },
      ],
    },
    {
      id: "zalozka-team-pozvani-zastupcu-a-ucetni",
      title: "Záložka „Team“: pozvání zástupců a účetní",
      blocks: [
        { p: "**„Team“** má tři pozvánkové odkazy: **„Sales“**, **„Accountant“** a **„Developer“**. Klepněte na **„Make link“**, pak na **„Copy“** (Kopírovat) a pošlete ho přes Zalo nebo e-mailem." },
        { p: "Osoba odkaz otevře, uvidí **„Project invitation“** s rolí, přihlásí se do VaraaAi (nebo si vytvoří účet) a klepne na **„Join project“**. Od té chvíle jí **„Team sign-in“** na stránce projektu ukáže přehled jednotek s jejími vlastními oprávněními." },
        {
          ul: [
            "Odkaz se rozšířil příliš? Klepněte na **„New link (the old one stops working)“**.",
            "Zástupce odchází: klepněte na koš vedle jeho jména v **„Project team“**.",
            "Plán Free umožňuje 3 obchodní zástupce, Pro bez omezení.",
          ],
        },
      ],
    },
    {
      id: "zadrzeni-jednotek-uvolnovani-zon-a-zmeny-cen",
      title: "Zadržení jednotek, uvolňování zón a změny cen",
      blocks: [
        { p: "Tyto tři úkoly se dělají na stránce přehledu jednotek v roli **„Developer“**. Nejdřív si je vyzkoušejte na ukázce Marlowe Riverside." },
        { p: "**Zadržení jednotky** pro VIP kupující: klepněte na volnou jednotku, sjeďte na konec a klepněte na **„Keep lot back“**. Jednotka zešedne, **„Not released“**, a zástupci ji nemohou blokovat. Pokud ji chcete později prodat, klepněte na ni a zvolte **„Release this lot“**." },
        { img: { ...img("khoa-lo-ngoai-giao-chu-dau-tu"), alt: "Panel jednotky v roli Developer, vietnamská verze, se splátkovým kalendářem, formulářem blokace a tlačítkem zadržení jednotky na konci", caption: "Tlačítko zadržení na konci panelu jednotky." } },
        { p: "**Uvolňování po zónách**: každá zóna má **„Open sales“** nebo **„Close sales“**. Uzavřená zóna zešedne; prodané jednotky zůstávají červené." },
        { p: "**Úprava ceny neprodaných jednotek**: zadejte procento od minus 20 do plus 30 a klepněte na **„Apply“**. Změní se volné a zadržené jednotky v zóně, zaokrouhleno na 10 milionů VND. Blokované, čekající a prodané jednotky si cenu ponechají. Každá změna se zobrazí v **„Latest activity“**." },
        { img: { ...img("mo-khoa-phan-khu-dieu-chinh-gia"), alt: "Panel uvolňování po zónách, vietnamská verze, s The Oakwood, Willow Park a Harbor Lane, tlačítky otevření a zavření a poli pro procenta změny ceny", caption: "Otevírání a zavírání zón a úprava cen." } },
      ],
    },
    {
      id: "zalozka-plan-free-a-pro",
      title: "Záložka „Plan“: Free a Pro",
      blocks: [
        {
          table: {
            head: ["", "Free", "Pro"],
            rows: [
              ["Cena", "0 VND", "1 990 000 VND měsíčně za projekt, nebo 19 104 000 VND ročně"],
              ["Jednotky", "Až 60", "Bez omezení"],
              ["Obchodní zástupci", "Až 3", "Bez omezení"],
              ["Plán, blokace, schvalování záloh", "Ano", "Ano"],
              ["VietQR, rezervační list v PDF, LED obrazovka", "Ne", "Ano"],
              ["Značka VaraaAi", "Ano", "Ne"],
            ],
          },
        },
        { img: { ...img("bang-gia-goi-mien-phi-va-pro"), alt: "Ceník VaraaAi Estate v telefonu, vietnamská verze, s plánem Free za 0 VND: jeden projekt, až 60 jednotek, až 3 zástupci", caption: "Ceník na stránce VaraaAi Estate." } },
        { p: "Pro upgrade otevřete **„Plan“**, zvolte **„Pay 1 month“** nebo **„Pay 1 year“** a naskenujte kód QR. Poznámka už obsahuje kód projektu a VaraaAi zapne Pro v pracovní době. K dispozici je také **„Launch day package“** (4 990 000 VND) s podporou na místě, nastavením LED obrazovky a kontrolou přehledu jednotek před zahájením." },
      ],
    },
  ],
  howTo: {
    title: "Jak nastavit developerský projekt od nuly",
    lead: "Asi 1 až 2 hodiny pro několik set jednotek.",
    supplies: ["Účet VaraaAi", "Ceník v Excelu", "Obrázek hlavního plánu", "Úvodní vizualizace", "Bankovní účet pro zálohy"],
    steps: [
      { name: "Vytvořte projekt", text: "V části „My projects“ zadejte název projektu a klepněte na „Create project“." },
      { name: "Vyplňte údaje", text: "V záložce „Details“ doplňte popis, zóny, dobu blokace, zálohy, slevy, bankovní účet a hotline. Projekt zatím nechte skrytý. Uložte." },
      { name: "Naimportujte jednotky", text: "V záložce „Price list“ vložte 8 sloupců z Excelu, zobrazte náhled a naimportujte." },
      { name: "Nakreslete plán", text: "V záložce „Master plan“ nahrajte obrázek plánu, nakreslete každou řadu a nahrajte úvodní obrázek." },
      { name: "Pozvěte tým", text: "V záložce „Team“ vytvořte pozvánkové odkazy pro „Sales“ a „Accountant“ a pošlete je přes Zalo." },
      { name: "Zadržte jednotky", text: "Na stránce projektu zadržte jednotky vyhrazené pro VIP kupující." },
      { name: "Otevřete pro kupující", text: "Zapněte „Show the project to buyers“ a sdílejte odkaz na projekt." },
    ],
  },
  faq: [
    { q: "Stojí vytvoření projektu něco?", a: "Ne. Nový projekt dostane 14 dní Pro zdarma. Poté běží v plánu Free a data zůstávají." },
    { q: "Můj ceník má sloupce navíc. Co s tím?", a: "Před kopírováním vyberte jen 8 sloupců v daném pořadí, nebo nejdřív upravte soubor CSV." },
    { q: "Jak změnit cenu několika jednotek?", a: "Upravte je v Excelu a vložte tyto řádky znovu. Stejný kód jednotky aktualizuje existující jednotku." },
    { q: "Nemám soubor CAD. Mohu plán přesto nakreslit?", a: "Ano. Pořiďte ostrou fotku papírového plánu nebo snímek obrazovky s PDF, nahrajte ho a přetáhněte myší přes každou řadu." },
    { q: "Dostane se bývalý zástupce ještě dovnitř?", a: "Odeberte ho v části „Team“ a vytvořte nový pozvánkový odkaz, aby ten starý přestal fungovat." },
    { q: "Vidí kupující zadržené jednotky?", a: "Ano, šedě jako „Not released“. Nikdo je nemůže blokovat, dokud je neuvolníte." },
  ],
  related: ["web-du-an", "web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
