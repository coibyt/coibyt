import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/doanh-thu-nhan-vien/${name}.webp`;
const shot = (name: string) => `/wiki/doanh-thu-nhan-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "evidence-trzeb-v-salonu",
  lesson: "doanh-thu-nhan-vien",
  category: "salon",
  title: "Evidence tržeb v salonu podle zaměstnanců: hlášení po každém klientovi, schvalování majitelem, součty a spropitné",
  metaTitle: "Evidence tržeb v salonu podle zaměstnanců a spropitné",
  metaDescription:
    "Hlášení tržeb zaměstnanců ve VaraaAi pro nehtové, kadeřnické a spa salony: zaměstnanci zadají, co vybrali, majitel schválí a vidí součty za každého člověka.",
  keyword: "evidence tržeb v salonu",
  keywords: [
    "tržby salonu podle zaměstnance",
    "hlášení tržeb zaměstnanců",
    "jak spočítat provizi nehtové designérky",
    "evidence spropitného pro nehtové designérky",
    "odsouhlasení hotovosti a karet na konci dne",
    "software pro evidenci tržeb v salonu",
    "připomenout zaměstnancům hlášení tržeb",
  ],
  excerpt: "Zaměstnanci po každém klientovi stisknou „Report income“ a zadají částku do správného pole. Majitel otevře „Income management“, porovná ji s dlužnou částkou a schválí.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-tra-tien-tai-quay-salon-voi-nhan-vien"),
    alt: "Světlovlasý muž ve svetru a hnědovlasá žena s telefonem se spolu smějí u světlého dřevěného pultu vedle velkého okna salonu",
  },
  takeaways: [
    "Zaměstnanci hlásí hned po každém klientovi: otevřou danou rezervaci na stránce „Rezervace“ a stisknou **„Report income“**.",
    "Částka patří do správného pole: hotovost, banka nebo karta, MobilePay, zaplaceno online předem nebo dárková karta. Tlačítko **„Fill in“** zadá celou částku.",
    "**Spropitné patří zaměstnanci**: nepřičítá se k příjmu salonu a počítá se jen do měsíčního součtu spropitného.",
    "Majitel otevře **„Income management“**, porovná každý report s dlužnou částkou a stiskne „Approve“, nebo „Don't approve“, aby ho zaměstnanec opravil.",
    "Část **„By staff member“** ukazuje, kolik každý člověk za zvolené období vybral.",
  ],
  intro: [
    "Evidence tržeb v salonu se nejvíc komplikuje u jedné otázky na konci dne: kolik každá stylistka vybrala a bylo to v hotovosti, nebo kartou? Když platby přijímají tři nebo čtyři lidé, hotovost v zásuvce, peníze na účtu a paměť jednotlivých lidí se málokdy shodnou samy. Řešením je zapsat každou platbu ve chvíli, kdy proběhne, a to tím, kdo ji právě přijal.",
    "Tento návod vychází z lekce VaraaAi Academy „Staff income reports“. Uvidíte, jak zaměstnanci hlásí rezervaci, jak ji majitel schvaluje, kde se počítá spropitné a jak přečíst příjem každého člověka za dané období.",
  ],
  sections: [
    {
      id: "proc-maji-zamestnanci-hlasit-trzbu-po-kazdem-klientovi",
      title: "Proč mají zaměstnanci hlásit tržbu po každém klientovi",
      blocks: [
        { p: "V mnoha salonech je zvykem, že si všichni na zavírací době sednou, každý přečte svá čísla a majitel je sečte na papíře. To se spoléhá výhradně na paměť po dlouhém dni. Stačí jeden klient, který platí půl hotově a půl kartou, nebo jeden s dárkovou kartou, a celkový součet se rozejde." },
        { p: "Když je hlášení svázané s každou rezervací, kontrola je jednoduchá. Rezervace už obsahuje dlužnou částku. Zaměstnanec zadá jen to, co klient skutečně zaplatil a jak. Majitel se nemusí nikoho znovu ptát; jen se podívá a schválí." },
        { p: "Je to také spravedlivé k týmu. Spropitné se eviduje zvlášť u každého člověka a to, co kdo za období vybral, je vidět přímo na obrazovce, takže se nikdo nemusí přít o sešit." },
      ],
    },
    {
      id: "evidence-trzeb-v-salonu-co-obsahuje-formular-hlaseni-zamestn",
      title: "Evidence tržeb v salonu: co obsahuje formulář hlášení zaměstnance",
      blocks: [
        { p: "Formulář se otevře, když zaměstnanec stiskne „Report income“ v detailu rezervace. Nahoře je jméno klienta, služba a řádek „Due for this booking“. Pod nimi jsou pole pro každý způsob, jakým klient mohl zaplatit:" },
        {
          table: {
            head: ["Pole", "Co zadat"],
            rows: [
              ["„Cash payment“", "Hotovost, kterou klient předal"],
              ["„Bank / card payment“", "Co klient zaplatil převodem nebo kartou"],
              ["„MobilePay payment“", "Co klient zaplatil přes MobilePay"],
              ["„Paid online in advance“", "Co klient zaplatil předem online, s polem „Channel“ pro místo, kde platil"],
              ["„Gift card 1“, „Gift card 2“", "Částky zaplacené dárkovou kartou. Pole „Card code (optional)“ může zůstat prázdné"],
              ["„Tip“", "Peníze navíc, které klient dal a které patří zaměstnanci"],
              ["„Note“", "Cokoli, co je třeba vysvětlit, například slevu pro stálého klienta"],
            ],
          },
        },
        { img: { src: shot("cash-bank-card-mobilepay-payment"), alt: "Hlášení tržby s řádkem Due for this booking 70,00 € nahoře a poli Cash payment, Bank / card payment a MobilePay payment ve zlatém rámečku, každé s tlačítkem Fill in (anglické zobrazení)", caption: "Každé pole má tlačítko „Fill in“, které zadá celou dlužnou částku." } },
        { p: "Pokud klient zaplatil dvěma způsoby, zaměstnanec vyplní dvě pole. Řádek „Total collected“ je sečte sám, a když se součet rovná dlužné částce, napíše „Matches the amount due“. Zaměstnanci tak před odesláním zachytí vlastní překlepy." },
        { img: { src: shot("paid-online-in-advance-and-gift-cards"), alt: "Spodní část hlášení s polem Paid online in advance a jeho polem Channel a poli Gift card 1 a Gift card 2 s nepovinnými kódy karet a volbami slevy (anglické zobrazení)" } },
      ],
    },
    {
      id: "evidence-spropitneho-pro-nehtove-designerky-zapisuje-se-zvla",
      title: "Evidence spropitného pro nehtové designérky: zapisuje se zvlášť a nepřičítá se k příjmu",
      blocks: [
        { p: "Pokud klient nechal spropitné, zaměstnanec ho zadá do pole „Tip“. Řádek pod polem uvádí pravidlo: je to „Your own tip“, nepřičítá se k příjmu salonu a používá se pro měsíční součet spropitného." },
        { img: { src: shot("tip-not-added-to-salon-income"), alt: "Řádek Total collected s 70,00 € a textem Matches the amount due, pod ním pole Tip ve zlatém rámečku s poznámkou, že se spropitné nepřičítá k příjmu salonu (anglické zobrazení)" } },
        { p: "Oddělení spropitného od příjmu pomáhá ve dvou směrech. Příjem salonu není nafouknutý penězi, které salonu nepatří. A každá stylistka má jasné měsíční číslo spropitného, aniž by vedla vlastní sešit. Na stránce majitele má spropitné také vlastní pole vedle součtů příjmu." },
        { note: "To, jak se spropitné eviduje a přiznává, se v každé zemi liší. Lekce se zabývá jen jeho započítáním v aplikaci. Daňovou stránku spropitného proberte s účetním v zemi, kde salon působí.", kind: "warn", title: "Pravidla pro spropitné závisejí na zemi" },
      ],
    },
    {
      id: "majitel-kontroluje-a-schvaluje-reporty-v-income-management",
      title: "Majitel kontroluje a schvaluje reporty v „Income management“",
      blocks: [
        { p: "Strana majitele je „Income management“. Nahoře jsou pole za období, které si prohlížíte. Pod nimi je každý report, který zaměstnanci odeslali." },
        {
          table: {
            head: ["Pole", "Význam"],
            rows: [
              ["Total collected", "Součet všech reportů s počtem reportů"],
              ["Approved", "Částka, kterou jste zkontrolovali a přijali"],
              ["Waiting", "Částka nahlášená zaměstnanci, která čeká na vás"],
              ["Not approved, to fix", "Částka v reportech, které jste vrátili k opravě"],
              ["Tips", "Celkové spropitné zapsané zaměstnanci, které se nepočítá jako příjem"],
            ],
          },
        },
        { img: { src: shot("income-management-totals"), alt: "Horní část Income management s poli Total collected 115,00 €, Approved 45,00 €, Waiting 70,00 € a Not approved ve zlatém rámečku a pod nimi Tips 0,00 € (anglické zobrazení)" } },
        { p: "Každý report ukazuje klienta, službu, zaměstnance, částku přijatou jednotlivými způsoby a částku „Due“. Obě porovnejte a pokud se shodují, stiskněte „Approve“. Částka se přesune z „Waiting“ do „Approved“." },
        {
          table: {
            head: ["Tlačítko", "Kdy ho použít"],
            rows: [
              ["„Approve“", "Nahlášená částka odpovídá dlužné částce i penězům, které jste skutečně dostali"],
              ["„Don't approve“", "Částka je špatně. Report se vrátí zaměstnanci k úpravě"],
              ["„Approve all … waiting“", "Prošli jste všechno a všechny čekající reporty jsou správně"],
            ],
          },
        },
        { img: { src: shot("dont-approve-report"), alt: "Report čekající na schválení s tlačítkem Don't approve ve zlatém rámečku vedle Update report a zeleného tlačítka Approve (anglické zobrazení)", caption: "„Don't approve“ vrátí report zaměstnanci k opravě." } },
        { note: "Schválit všechno najednou se hodí při zavírání, ale až poté, co jste spočítali hotovost a zkontrolovali účet. Schválení je potvrzení majitele, že číslo je správné.", kind: "tip", title: "Nejdřív spočítat, potom schválit" },
      ],
    },
    {
      id: "trzby-podle-zamestnancu-a-vypocet-provize",
      title: "Tržby podle zaměstnanců a výpočet provize",
      blocks: [
        { p: "Část „By staff member“ uvádí každého člověka s počtem reportů a celkem, které za zvolené období vybral. Tohle číslo mnoho majitelů potřebuje nejvíc, protože v mnoha nehtových salonech je výplata stylistky svázaná s tržbou, kterou přinese." },
        { img: { src: shot("income-by-staff-member"), alt: "Část By staff member ve zlatém rámečku s Léou na 70,00 € a Emmou na 45,00 €, každá s jedním reportem, a pod ní karta Remind staff to report (anglické zobrazení)" } },
        { p: "Lekce neukazuje žádný automatický výpočet výplaty ani provize. Tahle stránka vám dává spolehlivý základ: celkovou částku, kterou každý člověk za období vybral, poté co reporty zkontrolujete a schválíte. Pak použijete rozdělení, na kterém se domluvil salon a stylistka. Spropitné součástí tohoto čísla není, protože se eviduje zvlášť." },
        { p: "Číslo je správné jen tehdy, když je nahlášena každá rezervace, proto zapněte „Remind staff to report“. Když je zapnuto a rezervace skončila před více než 24 hodinami bez reportu, aplikace zaměstnanci připomene." },
        { p: "Chcete-li čísla převést do tabulky pro výplaty nebo pro účetního, můžete tabulku příjmů stáhnout z „Income management“ jako soubor Excel s řádkem součtu pod každým zaměstnancem. Lekce o [exportu do Excelu](lesson:xuat-excel) ukazuje, jak na to." },
      ],
    },
    {
      id: "bezne-situace-pri-evidenci-trzeb-podle-stylistky",
      title: "Běžné situace při evidenci tržeb podle stylistky",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Klient zaplatil část hotově, část kartou", "Zaměstnanec zadá dvě částky do dvou polí. „Total collected“ je sečte"],
              ["Klient už zaplatil online", "Zadejte to do „Paid online in advance“"],
              ["Klient nechal spropitné", "Zadejte ho do „Tip“, ne do polí plateb"],
              ["Report neodpovídá přijatým penězům", "Majitel stiskne „Don't approve“, aby zaměstnanec report opravil"],
              ["Zaměstnanci zapomínají hlásit", "Zapněte „Remind staff to report“"],
              ["Potřebujete doklad o převodu", "Zaměstnanec vyfotí potvrzení a připojí ho k reportu"],
            ],
          },
        },
        { p: "Hlášení tržeb a pokladna u pultu jsou dvě různé činnosti u téže rezervace. Pokladna zaznamená platbu a vystaví klientovi fakturu; viz návod na [pokladní systém pro salon](lesson:thanh-toan-hoa-don). Hlášení tržby je potvrzení stylistky majiteli, s jakými penězi pracovala. Aby zaměstnanci mohli otevírat své rezervace a odesílat reporty, potřebuje každý přihlášení s příslušným přístupem, jak popisuje návod na [správu zaměstnanců v salonu](lesson:nhan-vien)." },
        { p: "Obojí vychází z kalendáře, takže pokud salon ještě nepracuje s kalendářem každý den, přečtěte si nejdřív návod na [kalendář rezervací salonu](lesson:lich-hen). Celkový obraz salonu v čase najdete na stránce [Přehled](lesson:tong-quan)." },
      ],
    },
  ],
  howTo: {
    title: "Jak hlásit a schvalovat tržby podle zaměstnanců ve VaraaAi",
    id: "jak-hlasit-a-schvalovat-trzby-podle-zamestnancu-ve-varaaai",
    after: "proc-maji-zamestnanci-hlasit-trzbu-po-kazdem-klientovi",
    lead: "První tři kroky jsou úkolem zaměstnance po každém klientovi. Poslední tři patří majiteli, v pořadí videa k lekci.",
    steps: [
      {
        name: "Zaměstnanec otevře rezervaci a stiskne „Report income“",
        text: "Když klient skončí, zaměstnanec otevře jeho rezervaci na stránce „Rezervace“ a stiskne „Report income“. Report se otevře s dlužnou částkou za rezervaci nahoře. Protože report patří k dané rezervaci, snadno se kontroluje.",
        image: { src: shot("report-income-button-in-booking"), alt: "Detail rezervace s 70,00 € k výběru a zlatým tlačítkem Report income vedle řádku Enter what you collected from this customer (anglické zobrazení)" },
      },
      {
        name: "Zadejte, co klient zaplatil, do správného pole",
        text: "Zadejte částku do odpovídajícího pole: hotovost, banka nebo karta, nebo MobilePay. Tlačítkem „Fill in“ zadáte celou částku najednou. Platba online předem a dárková karta mají také vlastní pole. Zkontrolujte, že „Total collected“ říká, že odpovídá dlužné částce.",
        image: { src: shot("total-collected-matches-amount-due"), alt: "Řádek Total collected na 70,00 € s textem Matches the amount due pod polem Gift card 2 a nad polem Tip (anglické zobrazení)" },
      },
      {
        name: "Přidejte „Tip“, poznámku a stiskněte „Send report“",
        text: "Pokud klient nechal spropitné, zadejte ho do „Tip“. Lze přidat i poznámku a fotku potvrzení. Pak stiskněte „Send report“. Report teď čeká na schválení majitelem.",
        image: { src: shot("send-income-report"), alt: "Konec hlášení tržby s Total collected, poli Tip a Note a zlatým tlačítkem Send report vedle Close (anglické zobrazení)" },
      },
      {
        name: "Majitel otevře „Income management“",
        text: "Klepněte na „Income management“. Nahoře je celková vybraná částka, schválené, čekající a spropitné. Pod tím je každý report, který zaměstnanci odeslali.",
      },
      {
        name: "Porovnejte, potom stiskněte „Approve“ nebo „Don't approve“",
        text: "Porovnejte částku v každém reportu s dlužnou částkou a stiskněte „Approve“. Pokud je částka špatně, stiskněte „Don't approve“, aby ji zaměstnanec opravil. Chcete-li to urychlit, stiskněte tlačítko schválit vše. Po schválení se částka přesune do „Approved“.",
        image: { src: shot("compare-report-with-amount-due"), alt: "Report čekající na schválení ve zlatém rámečku se Sofií Rossi, masáží Relax, platbou v hotovosti 70,00 €, Due 70,00 € a tlačítky Approve a Don't approve (anglické zobrazení)" },
      },
      {
        name: "Zkontrolujte „By staff member“ a zapněte „Remind staff to report“",
        text: "Sjeďte dolů k „By staff member“, kde uvidíte, kolik každý člověk za období vybral. Hned pod tím zapněte „Remind staff to report“: když rezervace skončila před více než 24 hodinami a nemá report, aplikace zaměstnanci připomene.",
        image: { src: shot("remind-staff-to-report"), alt: "Karta Remind staff to report ve zlatém rámečku s vypnutým přepínačem a poznámkou o rezervacích, které skončily před více než 24 hodinami bez reportu (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Kde v evidenci tržeb v salonu zaměstnanci hlásí peníze, které vybrali?",
      a: "Otevřou rezervaci klienta na stránce „Rezervace“ a stisknou „Report income“. Report je svázaný s danou rezervací, takže ho majitel snadno porovná s dlužnou částkou.",
    },
    {
      q: "Přičítá se spropitné k příjmu salonu?",
      a: "Ne. Spropitné patří zaměstnanci a nepřičítá se k příjmu salonu. Eviduje se jen pro měsíční součet spropitného.",
    },
    {
      q: "Co má majitel udělat, když je částka v reportu špatně?",
      a: "Stisknout u reportu „Don't approve“. Neschválený report se vrátí zaměstnanci k úpravě, vy ho pak znovu zkontrolujete a schválíte.",
    },
    {
      q: "Jak zjistím, kolik každá stylistka tento měsíc vybrala?",
      a: "Otevřete „Income management“ a podívejte se na „By staff member“. Uvidíte, kolik každý člověk za zvolené období vybral, i s počtem reportů.",
    },
    {
      q: "Jak zaměstnanci nahlásí klienta, který zaplatil půl hotově, půl kartou?",
      a: "Každou částku zadají do vlastního pole: hotovost do „Cash payment“ a zbytek do „Bank / card payment“. „Total collected“ je sečte a napíše, kdy se shodují s dlužnou částkou.",
    },
    {
      q: "Co když zaměstnanci zapomínají hlásit?",
      a: "Zapněte „Remind staff to report“ v „Income management“. Když je zapnuto a rezervace skončila před více než 24 hodinami bez reportu, aplikace zaměstnanci připomene.",
    },
  ],
  related: ["thanh-toan-hoa-don", "lich-hen", "xuat-excel", "nhan-vien"],
};

export default article;
