import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xuat-excel/${name}.webp`;
const shot = (name: string) => `/wiki/xuat-excel/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "export-do-excelu-trzby-zakaznici-objednavky",
  lesson: "xuat-excel",
  category: "salon",
  title: "Export do Excelu ze salonu: stáhněte tabulku tržeb, seznam zákazníků a objednávky",
  metaTitle: "Export do Excelu: tržby salonu, zákazníci a objednávky",
  metaDescription:
    "Jak si z VaraaAi stáhnout tabulku tržeb salonu, seznam zákazníků a objednávky produktů jako soubory pro Excel pro účetní a jak chránit údaje o zákaznících.",
  keyword: "export do excelu",
  keywords: [
    "tržby salonu v Excelu",
    "export seznamu zákazníků do Excelu",
    "export objednávek do CSV",
    "poslat čísla salonu účetní",
    "tržby podle zaměstnanců v Excelu",
    "co obsahuje tabulka tržeb salonu",
  ],
  excerpt: "Tři tlačítka ke stažení jsou na třech místech: Income management, Zákazníci a Orders. Nejdřív zvolte správné období a skupinu, protože soubor obsahuje přesně to, co právě vidíte.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-va-khach-ben-quay-da-cam-thach"),
    alt: "Muž v saku a žena v bílé halence se smějí u mramorového pultu s velkou vázou květin, žena drží v ruce telefon",
  },
  takeaways: [
    "Tržby stáhnete v „Income management“: zvolte období, stiskněte **„Spreadsheet“** a pak **„Download (Excel)“**.",
    "Soubor s tržbami má **jeden řádek na rezervaci**, hotovost, banku, MobilePay, dárkový poukaz a spropitné v oddělených sloupcích a řádek součtů pod každým zaměstnancem.",
    "Soubor se zákazníky obsahuje **přesně tu skupinu, kterou máte vybranou**. Chcete-li stáhnout všechny, zvolte před stisknutím „Export to Excel (CSV)“ skupinu „All“.",
    "Stránka „Orders“ má také tlačítko „Export to Excel (CSV)“, jakmile má salon objednávky produktů.",
    "Tyto soubory obsahují jména a telefonní čísla zákazníků. **Posílejte je jen těm, kdo je opravdu potřebují**, například své účetní.",
  ],
  intro: [
    "Na konci měsíce majitelé salonů obvykle potřebují export do Excelu z jednoho ze dvou důvodů: účetní chce čísla, nebo si chcete počítat po svém. Ve VaraaAi lze tržby, seznam zákazníků i objednávky stáhnout a soubory se hned otevřou v Excelu.",
    "Tento návod vychází z lekce VaraaAi Academy „Excel exports: income, customers, orders“. Na konci budete vědět, kde jsou tři tlačítka ke stažení, co který soubor obsahuje a co zvolit před stisknutím, aby soubor obsahoval přesně to, co potřebujete.",
  ],
  sections: [
    {
      id: "kdy-potrebujete-cisla-salonu-na-vlastnim-pocitaci",
      title: "Kdy potřebujete čísla salonu na vlastním počítači",
      blocks: [
        { p: "Nástěnka podniku už ukazuje tržby a zákazníky na obrazovce. Jsou ale úkoly, které obrazovka za vás nevyřeší." },
        {
          ul: [
            "**Poslání čísel účetní na konci měsíce.** Účetní nepotřebuje přihlášení do vašeho salonu. Potřebuje soubor se všemi platbami rozdělenými podle toho, jak zákazník zaplatil.",
            "**Vlastní výpočty.** V Excelu můžete přidávat sloupce, filtrovat a sčítat po svém, což pevná stránka přehledu neumožňuje.",
            "**Uchování kopie každého období.** Tabulku tržeb stáhněte jednou měsíčně a uložte do složky, aby byla po ruce, až budete později něco ověřovat.",
          ],
        },
        { p: "Soubor je jen tak přesný jako čísla v systému. Tržby vycházejí z výkazů, které zaměstnanci odevzdávají k jednotlivým rezervacím, jak popisuje návod k [přehledům příjmů zaměstnanců](lesson:doanh-thu-nhan-vien). Před stažením a odesláním tedy zkontrolujte výkazy za dané období." },
      ],
    },
    {
      id: "tri-soubory-ke-stazeni-trzby-seznam-zakazniku-a-objednavky",
      title: "Tři soubory ke stažení: tržby, seznam zákazníků a objednávky",
      blocks: [
        { p: "Každý druh údajů je na vlastní stránce nástěnky a má vlastní tlačítko ke stažení:" },
        {
          table: {
            head: ["Údaje", "Kam jít, co stisknout", "Co soubor obsahuje"],
            rows: [
              ["Tržby", "„Income management“, zvolte období, stiskněte „Spreadsheet“ a pak „Download (Excel)“", "Jeden řádek na rezervaci, řádek součtů pod každým zaměstnancem"],
              ["Zákazníci", "„Zákazníci“, zvolte skupinu a pak „Export to Excel (CSV)“", "Jméno, telefonní číslo, počet návštěv a utracená částka pro vybranou skupinu"],
              ["Objednávky", "„Orders“ a pak „Export to Excel (CSV)“", "Objednávky produktů salonu"],
            ],
          },
        },
        { note: "Tlačítka na stránkách „Zákazníci“ a „Orders“ mají nápis „Export to Excel (CSV)“. CSV je jednoduchý formát tabulky, který Excel i další tabulkové programy otevřou bez potíží.", kind: "info", title: "Co znamená CSV" },
      ],
    },
    {
      id: "co-obsahuje-tabulka-trzeb-salonu",
      title: "Co obsahuje tabulka tržeb salonu",
      blocks: [
        { p: "Tabulku vidíte na obrazovce ještě před stažením. Zobrazení „Spreadsheet“ seskupuje rezervace podle zaměstnance: nahoře jméno, pak jeden řádek na rezervaci s datem a časem, zákazníkem a službou a nakonec řádek „Total“. Malý řádek nad tabulkou připomíná, že klepnutím na řádek zobrazíte rezervace toho dne." },
        { img: { src: shot("income-spreadsheet-by-staff-member"), alt: "Tabulka tržeb zaměstnankyně Emma se sloupci Date, Customer a Service, jednou rezervací gelové manikúry a řádkem Total orámovanými zlatě", caption: "Zobrazení „Spreadsheet“: jeden blok na zaměstnance, jeden řádek na rezervaci, na konci každého bloku řádek „Total“." } },
        { p: "Stažený soubor pro Excel tuto strukturu zachovává a přidává to, co účetní potřebuje nejvíc: částky rozdělené podle toho, jak zákazník zaplatil." },
        {
          table: {
            head: ["V souboru", "K čemu to slouží"],
            rows: [
              ["Jeden řádek na rezervaci", "Párování každé platby s účetnictvím nebo bankovním výpisem"],
              ["Hotovost, banka, MobilePay a dárkový poukaz v oddělených sloupcích", "Přehled o tom, co je v pokladně a co dorazilo na účet"],
              ["Spropitné ve zvláštním sloupci", "Sečtení spropitného každého zaměstnance na konci měsíce"],
              ["Řádek součtů pod každým zaměstnancem", "Přehled o tom, kolik který zaměstnanec za období vybral"],
            ],
          },
        },
        { p: "Způsob platby v souboru je ten, který byl zvolen při placení zákazníka. Když se u pokladny zvolí špatný způsob, je špatný i soubor, takže si krok platby zaslouží pozornost, viz návod [platba u pokladny a faktury](lesson:thanh-toan-hoa-don)." },
      ],
    },
    {
      id: "export-seznamu-zakazniku-do-excelu-nejdriv-zvolte-skupinu",
      title: "Export seznamu zákazníků do Excelu: nejdřív zvolte skupinu",
      blocks: [
        { p: "Tady se chybuje nejsnáz. Tlačítko „Export to Excel (CSV)“ na stránce „Zákazníci“ standardně nestahuje všechny zákazníky. Stáhne **přesně tu skupinu, kterou máte vybranou** v řadě tlačítek nad ním, například „All“, „New“ nebo „Haven't been back“." },
        { p: "To se hodí, když potřebujete jen jednu skupinu. Vyberte „Haven't been back“, exportujte a máte seznam zákazníků, které stojí za to pozvat zpátky. Každý řádek souboru má jméno, telefonní číslo, počet návštěv a utracenou částku." },
        { p: "Skupiny zákazníků jsou podrobněji vysvětleny v návodu k [zákaznické knize](lesson:khach-hang). Pokud chcete skupině poslat nabídku, soubor vůbec nepotřebujete: vedle tlačítka exportu je „Email this group“ a psaní zprávy popisuje návod k [reklamním e-mailům](lesson:email-marketing)." },
        { note: "Než stisknete export, podívejte se ještě jednou na tlačítka skupin. Zvýrazněná skupina je ta, která skončí v souboru. Pro všechny zákazníky nejdřív klepněte na „All“.", kind: "tip", title: "Zkontrolujte vybranou skupinu" },
      ],
    },
    {
      id: "soubory-s-udaji-o-zakaznicich-drzte-v-soukromi",
      title: "Soubory s údaji o zákaznících držte v soukromí",
      blocks: [
        { p: "Uvnitř nástěnky jsou údaje za přihlášením do salonu. Po stažení soubor tuto ochranu ztrácí: kdokoli, kdo soubor má, může číst jména a telefonní čísla zákazníků." },
        { note: "Tyto soubory obsahují údaje o zákaznících. Posílejte je jen těm, kdo je opravdu potřebují, například své účetní. Nezveřejňujte je na sociálních sítích ani je neposílejte zákazníkům.", kind: "warn", title: "Upozornění z lekce" },
        { p: "Z toho upozornění plyne několik zvyků:" },
        {
          ul: [
            "Pokud účetní potřebuje jen tabulku tržeb, pošlete jen ji, ne i seznam zákazníků.",
            "Soubor pošlete jednomu konkrétnímu příjemci, ne do skupinového chatu salonu.",
            "Pokud stahujete na sdíleném počítači salonu, soubor po skončení smažte ze složky stažených souborů.",
          ],
        },
      ],
    },
    {
      id: "caste-situace-pri-exportu-do-excelu",
      title: "Časté situace při exportu do Excelu",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Nemůžete najít „Download (Excel)“", "Je v „Income management“ ve stejné řadě jako „Spreadsheet“ a „List“, pod tlačítky období"],
              ["V souboru s tržbami chybí první dny měsíce", "Zkontrolujte zvolené období, například „This month“, a stáhněte znovu"],
              ["Soubor se zákazníky obsahuje méně lidí, než jste čekali", "Je vybraná malá skupina. Klepněte na „All“ a exportujte znovu"],
              ["Na stránce „Orders“ není co exportovat", "Soubor s objednávkami má obsah, až když má salon objednávky produktů"],
            ],
          },
        },
        { img: { src: shot("orders-export-to-excel-csv"), alt: "Stránka Product orders s tlačítkem Export to Excel (CSV) orámovaným zlatě pod vyhledávacím polem a nad potvrzenou objednávkou za 18,00 €", caption: "Na stránce „Orders“ je „Export to Excel (CSV)“ hned pod vyhledávacím polem, nad seznamem objednávek." } },
        { p: "Pokud salon produkty zatím neprodává, třetí soubor nepotřebujete. Až budete chtít na stránce salonu otevřít malý obchod, návod [prodej produktů a správa objednávek](lesson:san-pham-don-hang) ukazuje, jak přidat produkty a vyřídit každou objednávku." },
      ],
    },
  ],
  howTo: {
    title: "Jak na export do Excelu krok za krokem: tržby, seznam zákazníků a objednávky",
    id: "jak-na-export-do-excelu-krok-za-krokem-trzby-seznam-zakaznik",
    after: "tri-soubory-ke-stazeni-trzby-seznam-zakazniku-a-objednavky",
    lead: "Šest kroků postupně projde tři stránky nástěnky v pořadí podle videa k lekci.",
    steps: [
      {
        name: "Otevřete „Income management“ a zvolte období",
        text: "Na nástěnce podniku klepněte na „Income management“. V horní řadě tlačítek zvolte potřebné období, například „This month“. Soubor bude obsahovat jen rezervace z tohoto období, takže ho zvolte před dalším krokem.",
        image: { src: shot("choose-period-this-month"), alt: "Stránka Income management s tlačítkem This month orámovaným zlatě v řadě Today, 7 days, This month a Last month" },
      },
      {
        name: "Stiskněte „Spreadsheet“",
        text: "Stiskněte „Spreadsheet“. Obrazovka se přepne na tabulku, kde je každá rezervace uvedená pod svým zaměstnancem, a řádek součtů. Rychle se podívejte, jestli jsou čísla za období kompletní.",
        image: { src: shot("press-spreadsheet"), alt: "Tlačítka Download (Excel), Spreadsheet a List v Income management, přičemž Spreadsheet je orámované zlatě" },
      },
      {
        name: "Stiskněte „Download (Excel)“",
        text: "Stiskněte „Download (Excel)“, těsně vlevo od „Spreadsheet“. Soubor se hned stáhne a otevře v Excelu. Každá rezervace je jeden řádek a každý zaměstnanec má pod sebou řádek součtů.",
        image: { src: shot("download-excel-button"), alt: "Tlačítko Download (Excel) orámované zlatě nad tabulkou tržeb zaměstnankyně Emma s jednou rezervací gelové manikúry" },
      },
      {
        name: "Otevřete „Zákazníci“ a zvolte skupinu",
        text: "Klepněte na „Zákazníci“. V řadě tlačítek skupin klepněte na skupinu, kterou chcete stáhnout, například „All“, „New“ nebo „Haven't been back“. Soubor bude obsahovat přesně tuto skupinu, takže tento krok nevynechávejte.",
        image: { src: shot("choose-customer-group-before-export"), alt: "Stránka Customers s tlačítky skupin All, VIP a Regulars orámovanými zlatě a pod nimi vyhledávací pole a tlačítko Export to Excel (CSV)" },
      },
      {
        name: "Stiskněte „Export to Excel (CSV)“",
        text: "Stiskněte „Export to Excel (CSV)“ pod vyhledávacím polem. Stažený seznam obsahuje jméno, telefonní číslo, počet návštěv a utracenou částku každého zákazníka ve vybrané skupině.",
        image: { src: shot("customers-export-to-excel-csv"), alt: "Tlačítko Export to Excel (CSV) orámované zlatě na stránce Customers, těsně nad zlatým tlačítkem Email this group" },
      },
      {
        name: "Otevřete „Orders“ a stiskněte „Export to Excel (CSV)“",
        text: "Jakmile má salon objednávky produktů, klepněte na „Orders“ a otevřete „Product orders“. Sjeďte k vyhledávacímu poli a těsně pod ním stiskněte „Export to Excel (CSV)“, čímž stáhnete seznam objednávek.",
        image: { src: shot("product-orders-page"), alt: "Stránka Product orders s vybranou záložkou Orders v nabídce mezi Products a Stock a pod ní období 30 days a dlaždice To handle" },
      },
    ],
  },
  faq: [
    {
      q: "Kde je tlačítko pro stažení tržeb do Excelu ve VaraaAi?",
      a: "Tlačítko „Download (Excel)“ je v „Income management“. Zvolte období, stisknutím „Spreadsheet“ zobrazte každou rezervaci podle zaměstnance a pak stisknutím „Download (Excel)“ soubor stáhněte.",
    },
    {
      q: "Co obsahuje Excelový soubor s tržbami salonu?",
      a: "Každá rezervace je jeden řádek. Částky jsou rozdělené na hotovost, banku, MobilePay, dárkový poukaz a spropitné. Každý zaměstnanec má pod sebou řádek součtů.",
    },
    {
      q: "Kteří zákazníci jsou v exportovaném seznamu?",
      a: "Přesně ta skupina, kterou máte vybranou na stránce „Zákazníci“, když stisknete „Export to Excel (CSV)“. Chcete-li stáhnout všechny zákazníky, zvolte nejdřív skupinu „All“.",
    },
    {
      q: "Jaké sloupce má soubor se seznamem zákazníků?",
      a: "Obsahuje jméno, telefonní číslo, počet návštěv a utracenou částku každého zákazníka. Protože obsahuje kontaktní údaje, je třeba soubor držet v soukromí.",
    },
    {
      q: "Mohu exportovat objednávky produktů?",
      a: "Ano. Jakmile má salon objednávky produktů, otevřete „Orders“ a stisknutím „Export to Excel (CSV)“ stáhněte seznam objednávek.",
    },
    {
      q: "Komu mám posílat Excelové soubory salonu?",
      a: "Jen těm, kdo je opravdu potřebují, například své účetní. Soubory obsahují jména a telefonní čísla zákazníků, takže je nezveřejňujte na sociálních sítích a nešiřte je dál.",
    },
  ],
  related: ["doanh-thu-nhan-vien", "khach-hang", "thanh-toan-hoa-don", "san-pham-don-hang"],
};

export default article;
