import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gio-mo-cua/${name}.webp`;
const shot = (name: string) => `/wiki/gio-mo-cua/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "oteviraci-doba-salonu",
  lesson: "gio-mo-cua",
  category: "salon",
  title: "Otevírací doba salonu: týdenní rozvrh, polední pauza a svátky na rezervační stránce",
  metaTitle: "Otevírací doba salonu: týden, polední pauza, svátky",
  metaDescription:
    "Jak nastavit otevírací dobu salonu ve VaraaAi: vyplňte týden rychlou předvolbou, upravte jednotlivé dny, přidejte směnu pro polední pauzu a zablokujte svátky.",
  keyword: "otevírací doba salonu",
  keywords: [
    "otevírací doba nehtového salonu na rezervační stránce",
    "polední pauza v otevírací době salonu",
    "jak přidat svátky do kalendáře salonu",
    "zablokovat dny v online rezervaci",
    "týdenní rozvrh salonu",
    "rezervace mimo otevírací dobu",
  ],
  excerpt: "Klienti si mohou rezervovat jen v otevírací době. Rychlá předvolba vyplní týden, „Add shift“ vyřeší polední pauzu a svátek zablokujete jedním klepnutím.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-thu-gian-trong-spa-sang-trong"),
    alt: "Žena v bílém županu odpočívá u spa bazénku osvětleného svíčkami, kolem prochází zaměstnankyně v černém s podnosem",
  },
  takeaways: [
    "Klienti si **mohou rezervovat jen v otevírací době**, proto ji nastavte dřív, než začnete přijímat online rezervace.",
    "Stiskněte **rychlou předvolbu**, vyplníte celý týden, a pak upravte jednotlivé dny.",
    "Pokud salon zavírá na oběd, stiskněte **„Add shift“** pro druhou směnu daného dne. Mezera mezi oběma směnami je pauza.",
    "Dny přidané v části **„Holidays & closed days“** nelze rezervovat, ani když jsou jinak běžnými pracovními dny.",
    "Po změně otevírací doby nezapomeňte stisknout „Save opening hours“.",
  ],
  intro: [
    "Otevírací doba salonu na rezervační stránce je nejkratší úkol při uvedení salonu online, nastavíte ji asi za minutu, a přitom rozhoduje, které časy si klienti mohou vybrat. Rezervační stránka dovolí klientům rezervovat jen tehdy, když máte otevřeno. Splete-li se jediný den, někdo se objedná, když tam nikdo není, nebo je salon otevřený a nikdo se objednat nemůže.",
    "Tento návod vychází z lekce VaraaAi Academy „Opening hours and days off“. Vyplníte týdenní rozvrh, rozdělíte den kolem polední pauzy a předem zablokujete dny, kdy je salon zavřený.",
  ],
  sections: [
    {
      id: "proc-musi-byt-oteviraci-doba-salonu-spravne-nez-zacnete-prij",
      title: "Proč musí být otevírací doba salonu správně, než začnete přijímat online rezervace",
      blocks: [
        { p: "Když klient zavolá, ten, kdo telefon zvedne, ví, zda je ten den salon otevřený. Rezervační stránka nemá nikoho mezi tím. Při rozhodování, které časy zobrazit, se spoléhá výhradně na hodiny, které jste zadali." },
        { p: "Řádek nahoře v „Otevírací doba“ uvádí pravidlo: „Customers can only book while you're open.“ Dodává, že online rezervace se okamžitě aktualizuje, když přidáte polední pauzy a svátky. Hodiny měníte na jednom místě a klienti změnu vidí všude, kde rezervují." },
        { p: "Rezervace na den, kdy je salon zavřený, rozčílí všechny. Klient najde zamčené dveře a vy musíte volat, omlouvat se a přeobjednávat. Minuta strávená správným zadáním hodin stojí mnohem méně než jeden takový den." },
      ],
    },
    {
      id: "nez-zacnete-zapiste-si-skutecny-pracovni-tyden-salonu",
      title: "Než začnete: zapište si skutečný pracovní týden salonu",
      blocks: [
        { p: "Než otevřete nástěnku, odpovězte si na čtyři otázky o svém salonu:" },
        {
          ul: [
            "Které dny v týdnu je salon otevřený a které zavřený?",
            "Od kdy do kdy je každý den otevřeno? Liší se víkendy od pracovních dnů?",
            "Zavírá salon na oběd, a od kdy do kdy?",
            "Blíží se státní svátky nebo jiné dny, kdy bude salon zavřený?",
          ],
        },
        { note: "Pod nadpisem „Weekly schedule“ je řádek s časovým pásmem salonu, například „Time zone: Europe/Paris“. Podívejte se na něj. Časové pásmo vychází ze země, kterou jste vybrali při [registraci salonu](lesson:dang-ky-salon), a všechny zadané časy otevření se čtou v něm.", kind: "info", title: "Zkontrolujte časové pásmo" },
      ],
    },
    {
      id: "rychle-predvolby-a-uprava-jednotlivych-dnu",
      title: "Rychlé předvolby a úprava jednotlivých dnů",
      blocks: [
        { p: "Rychlé předvolby jsou běžné rozvrhy připravené k použití. Stiskněte jednu a vyplní se najednou všechny dny týdne. Video k lekci ukazuje tři:" },
        {
          table: {
            head: ["Rychlá předvolba", "Význam"],
            rows: [
              ["Mon–Fri · 9:00–18:00", "Otevřeno od pondělí do pátku, od 9 do 18 hodin"],
              ["Mon–Sat · 9:00–19:00", "Otevřeno od pondělí do soboty, od 9 do 19 hodin"],
              ["Every day · 10:00–20:00", "Otevřeno všech sedm dní, od 10 do 20 hodin"],
            ],
          },
        },
        { p: "Málokterý salon odpovídá předvolbě přesně. Vyberte nejbližší a změňte dny, které se liší. Každý den má přepínač pro zapnutí a vypnutí a dvě pole pro čas otevření a zavření. Den, který je zapnutý, má pod názvem napsáno „Open“." },
        { note: "Pokud salon v sobotu zavírá dřív, stiskněte předvolbu a změňte jen sobotní čas zavření. Není třeba zadávat celý týden znovu.", kind: "tip", title: "Malá rada" },
      ],
    },
    {
      id: "poledni-pauza-v-oteviraci-dobe-salonu-add-shift",
      title: "Polední pauza v otevírací době salonu: „Add shift“",
      blocks: [
        { p: "Každý den může mít dvě směny. Čas mezi první a druhou směnou je pauza a klienti si do ní rezervovat nemohou. Tak zablokujete polední pauzu, aniž byste vypínali celý den." },
        { p: "Řekněme, že salon pracuje dopoledne do 12, hodinu má volno a pak pracuje do večera. Nastavte konec první směny na 12:00, stiskněte „Add shift“ a druhou směnu začněte ve 13:00. Klienti si pak nemohou rezervovat nic mezi 12:00 a 13:00." },
        { p: "Nejvíc to potřebuje salon, kde pracuje jediný člověk. Když ho nemá kdo zastoupit, neblokovaná polední hodina může nechat kalendář zaplnit od rána do večera, aniž by zbyla chvilka na jídlo." },
      ],
    },
    {
      id: "svatky-a-blokovani-dnu-v-online-rezervaci",
      title: "Svátky a blokování dnů v online rezervaci",
      blocks: [
        { p: "Týdenní rozvrh se opakuje každý týden. Výjimky patří do části „Holidays & closed days“ pod týdenním rozvrhem. V těchto dnech si klienti nemohou rezervovat, ani když je den normálně pracovní." },
        { img: { src: shot("closed-days-reason-and-add-button"), alt: "Část Holidays & closed days s poli dat From a To (optional), polem pro důvod ve zlatém rámečku a tlačítkem Add closed days (anglické zobrazení)", caption: "„To (optional)“ může zůstat prázdné. Pro jediný den volna stačí vybrat „From“." } },
        { p: "Přidat je lze dvěma způsoby. První: vyberte „From“, a „To (optional)“, pokud máte zavřeno několik dní, napište důvod a stiskněte „Add closed days“. Pole pro důvod nabízí příklady, například vánoční přestávka nebo rekonstrukce. Druhý: klepněte na návrh v části „Upcoming holidays“ hned pod tím; jedno klepnutí den přidá." },
        { note: "Zavřené dny přidávejte co nejdřív, jakmile je znáte. Klienti si často rezervují mnoho dní předem a zablokování dne dřív, než si ho někdo rezervuje, vám ušetří telefonáty kvůli přesunům.", kind: "tip", title: "Udělejte to včas" },
      ],
    },
    {
      id: "oteviraci-doba-salonu-a-pracovni-doba-jednotlivych-zamestnan",
      title: "Otevírací doba salonu a pracovní doba jednotlivých zaměstnanců",
      blocks: [
        { p: "Otevírací doba je rámec pro celý salon. Uvnitř rámce může mít každý zaměstnanec vlastní rozvrh, například dopolední, odpolední nebo jiné dny volna. Nastavíte to na stránce Personál tlačítkem „Schedule“ na kartě každého člověka. Popisuje to návod na [přidání personálu a oprávnění](lesson:nhan-vien)." },
        { p: "Když je otevírací doba správně, má vaše rezervační stránka tři věci, které klienti potřebují: [služby a ceny](lesson:dich-vu), lidi, kteří je provádějí, a volné časy. Než klienty pozvete, zbývá [nastavit storno podmínky](lesson:thanh-toan-chinh-sach) a pak [sdílet rezervační odkaz](lesson:chia-se-link)." },
      ],
    },
  ],
  howTo: {
    title: "Jak nastavit otevírací dobu salonu ve VaraaAi",
    id: "jak-nastavit-oteviraci-dobu-salonu-ve-varaaai",
    after: "nez-zacnete-zapiste-si-skutecny-pracovni-tyden-salonu",
    lead: "Prvních šest kroků je týdenní rozvrh a poslední dva se týkají zavřených dnů. Všechno je v „Otevírací doba“ na nástěnce.",
    steps: [
      {
        name: "Otevřete „Otevírací doba“",
        text: "Na nástěnce klepněte v nabídce na „Otevírací doba“. Karta nahoře říká, zda je salon právě otevřený, a ukazuje otevírací hodiny za týden, pracovní dny a nadcházející zavřené dny.",
        image: { src: shot("your-salons-opening-hours-card"), alt: "Karta Your salon's opening hours s údaji Closed now, 60 h open hours a week, 6/7 working days a 0 upcoming closed days (anglické zobrazení)" },
      },
      {
        name: "Stiskněte rychlou předvolbu",
        text: "V části „Weekly schedule“ stiskněte jednu z „Quick presets“, například Mon–Sat · 9:00–19:00. Všechny dny se vyplní najednou. Je to nejrychlejší způsob, jak získat hodiny pro celý týden.",
        image: { src: shot("quick-presets-fill-whole-week"), alt: "Weekly schedule se třemi rychlými předvolbami a řádkem časového pásma, předvolba Mon–Sat 9:00–19:00 ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Zapněte nebo vypněte každý den",
        text: "Každý den má vlevo přepínač. Vypněte dny, kdy je salon zavřený, a zapněte dny, kdy je otevřený. Než půjdete dál, zkontrolujte pravidelný den volna salonu.",
        image: { src: shot("switch-day-on-or-off"), alt: "Přepínač zapnuto a vypnuto u pondělí ve zlatém rámečku, pod názvem dne text Open a časy otevření a zavření (anglické zobrazení)" },
      },
      {
        name: "Upravte čas otevření a zavření",
        text: "Klepněte na pole s časy u daného dne a změňte, kdy se otevírá a zavírá. Projděte dny, jejichž hodiny se od předvolby liší, například víkend.",
        image: { src: shot("edit-opening-and-closing-times"), alt: "Čas otevření 09:00 a zavření 18:00 u pondělí ve zlatém rámečku v týdenním rozvrhu salonu" },
      },
      {
        name: "Pokud salon zavírá na oběd, stiskněte „Add shift“",
        text: "Pokud salon zavírá v poledne, stiskněte u daného dne „Add shift“ a získáte druhou směnu. První směnu ukončete, když začíná pauza, a druhou zahajte, když znovu otevřete. Mezera mezi nimi je pauza.",
        image: { src: shot("add-shift-for-lunch-break"), alt: "Tlačítko Add shift vpravo od pondělí ve zlatém rámečku, kterým se přidá druhá směna téhož dne (anglické zobrazení)" },
      },
      {
        name: "Stiskněte „Save opening hours“",
        text: "Když něco změníte, lišta dole na obrazovce napíše „You have unsaved changes“. Stiskněte „Save opening hours“. Dokud neuložíte, rezervační stránka používá staré hodiny.",
        image: { src: shot("save-opening-hours-button"), alt: "Lišta You have unsaved changes dole na obrazovce s tlačítkem Undo a tlačítkem Save opening hours ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Přidejte zavřené dny pomocí „From“ a „To“",
        text: "Sjeďte dolů k „Holidays & closed days“. Vyberte „From“, a „To (optional)“, pokud máte zavřeno několik dní, napište důvod a stiskněte „Add closed days“. V těchto dnech si klienti rezervovat nemohou.",
        image: { src: shot("holidays-closed-days-from-to"), alt: "Část Holidays & closed days s poli dat From a To (optional) ve zlatém rámečku a pod nimi pole pro důvod (anglické zobrazení)" },
      },
      {
        name: "Nebo klepněte na navržený svátek",
        text: "Pod „Add closed days“ je seznam „Upcoming holidays“. Klepněte na návrh a den se okamžitě přidá, aniž byste museli datum vybírat ručně.",
        image: { src: shot("upcoming-holidays-suggestions"), alt: "Návrhy v Upcoming holidays, například Finnish Independence Day Dec 6, Christmas Eve, Christmas Day, Boxing Day a New Year's Eve, ve zlatém rámečku (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Mohou si klienti rezervovat mimo otevírací dobu salonu?",
      a: "Ne. Klienti si mohou rezervovat jen časy v rámci nastavené otevírací doby a nikdy v zavřený den. Proto musí být otevírací doba správně, než začnete přijímat online rezervace.",
    },
    {
      q: "Jak nastavím polední pauzu v otevírací době salonu?",
      a: "Stiskněte u daného dne „Add shift“ a získáte druhou směnu. Každý den může mít dvě směny a čas mezi nimi je pauza, kterou si klienti nemohou rezervovat.",
    },
    {
      q: "Jaký je nejrychlejší způsob, jak vyplnit otevírací dobu na celý týden?",
      a: "Stiskněte jednu z „Quick presets“ v části „Weekly schedule“, například Mon–Sat · 9:00–19:00. Předvolba vyplní všechny dny a jednotlivé dny můžete potom ještě upravit.",
    },
    {
      q: "Kde přidám svátky salonu?",
      a: "V „Otevírací doba“ sjeďte dolů k „Holidays & closed days“. Vyberte „From“ a podle potřeby „To (optional)“, napište důvod a stiskněte „Add closed days“, nebo klepněte na jeden z navržených svátků.",
    },
    {
      q: "Mohou si klienti rezervovat svátek, který připadne na běžný pracovní den?",
      a: "Ne. Dny přidané v části „Holidays & closed days“ nelze rezervovat, ani když jsou v týdenním rozvrhu pracovními dny.",
    },
    {
      q: "Kde nastavím různou pracovní dobu pro jednotlivé zaměstnance?",
      a: "Otevírací doba je společná doba salonu. Pracovní dobu každého člověka nastavíte na stránce Personál tlačítkem „Schedule“ na jeho kartě.",
    },
  ],
  related: ["nhan-vien", "dich-vu", "thanh-toan-chinh-sach", "chia-se-link"],
};

export default article;
