import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thanh-toan-chinh-sach/${name}.webp`;
const shot = (name: string) => `/wiki/thanh-toan-chinh-sach/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "storno-podminky-salonu",
  lesson: "thanh-toan-chinh-sach",
  category: "salon",
  title: "Storno podmínky salonu: nastavte lhůtu, přijímejte bankovní převody a vyplňte fakturační údaje",
  metaTitle: "Storno podmínky salonu: lhůta, bankovní převod, faktury",
  metaDescription:
    "Jak ve VaraaAi nastavit storno podmínky salonu: zvolte lhůtu, napište stručná pravidla, přidejte bankovní údaje pro převody a údaje potřebné na fakturách.",
  keyword: "storno podmínky salonu",
  keywords: [
    "lhůta pro zrušení rezervace v salonu",
    "poplatek za nedostavení se do salonu",
    "storno podmínky nehtového studia vzor",
    "přijímat platby bankovním převodem v salonu",
    "fakturační údaje salonu",
    "pozdní zrušení rezervace v salonu",
    "nastavení plateb v salonu",
  ],
  excerpt: "Tři drobné úkoly v „Nastavení“ ušetří salonu spoustu starostí: lhůta pro zrušení, údaje pro bankovní převod a údaje potřebné na fakturách.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-kiem-tra-cai-dat-tren-may-tinh-bang"),
    alt: "Majitelka salonu s kudrnatými vlasy v švestkové hedvábné blůze drží tablet u mramorového pultu v salonu s lustry",
  },
  takeaways: [
    "**„Zákazníci mohou zrušit až“** je lhůta: po jejím uplynutí už zákazníci nemohou rezervaci online zrušit sami, zrušit ji může jen salon.",
    "**„Storno podmínky“** je text, který zákazníci čtou hned po rezervaci a v potvrzovacím e-mailu.",
    "Přidejte své bankovní údaje, aby zákazníci při rezervaci viděli, kam **poslat peníze přímo salonu**.",
    "**„Fakturační údaje“** musí být kompletní, než budete moci u pokladny vystavovat faktury.",
    "Každá ze tří částí má vlastní tlačítko pro uložení. Až s ní skončíte, uložte ji.",
  ],
  intro: [
    "Jasně napsané storno podmínky salonu zákazníky neodradí, naopak. Zákazníci předem vědí, jak pozdě mohou rezervaci zrušit, a salon se nemusí pokaždé dohadovat, když někdo zruší na poslední chvíli. Zákazníky rozčilují pravidla, o kterých se dozvědí až dodatečně.",
    "Tento návod vychází z lekce VaraaAi Academy „Payments, cancellation policy and invoice details“. Nastavíte lhůtu pro zrušení, napíšete pár řádků pravidel, přidáte účet, na který mohou zákazníci platit, a vyplníte údaje potřebné na fakturách, to vše na stránce „Nastavení“.",
  ],
  sections: [
    {
      id: "proc-salon-potrebuje-pisemne-storno-podminky",
      title: "Proč salon potřebuje písemné storno podmínky",
      blocks: [
        { p: "Hodinu práce stylistky nelze uložit a prodat později. Když zákazník zruší den předem, má salon ještě čas termín znovu obsadit. Když zruší deset minut před začátkem nebo se prostě nedostaví, je ta hodina ztracená. U dlouhých služeb, jako je prodloužení řas nebo barvení vlasů, může jediné nedostavení se stylistce vzít půl dne." },
        { p: "Lhůta pro zrušení vyřeší většinu věcí, aniž by kdokoli musel zvyšovat hlas. Zákazníci pravidlo vidí při rezervaci, takže kdo potřebuje termín přesunout, udělá to včas. A když všichni čtou stejné pravidlo, nemusíte dělat výjimky pro jednoho a pro druhého ne." },
        { p: "Další dvě části lekce jsou také jednorázové. Když jsou vyplněné bankovní údaje, zákazníci se vás nemusí ptát na číslo účtu. Když jsou vyplněné fakturační údaje, můžete u pokladny vystavit fakturu ve chvíli, kdy o ni zákazník požádá." },
      ],
    },
    {
      id: "lhuta-pro-zruseni-a-storno-podminky-dve-ruzne-veci",
      title: "Lhůta pro zrušení a storno podmínky: dvě různé věci",
      blocks: [
        { p: "V části „Předvolby salonu“ jsou hned vedle sebe dva řádky, které se snadno spletou. Plní zcela odlišné úkoly:" },
        {
          table: {
            head: ["Řádek", "Co to je", "Co dělá"],
            rows: [
              ["„Zákazníci mohou zrušit až“", "Lhůta, kterou zvolíte, například 24 hodin před termínem", "Po uplynutí lhůty už zákazníci nemohou rezervaci online zrušit sami. Může to udělat jen salon z nástěnky"],
              ["„Storno podmínky“", "Krátký text, který napíšete sami", "Zákazníci si ho přečtou hned po rezervaci a v potvrzovacím e-mailu"],
            ],
          },
        },
        { p: "Jednoduše řečeno: první řádek je zámek a druhý cedule, která zámek vysvětluje. Lhůtu za vás hlídá rezervační stránka. Storno podmínky jsou to, co salon zákazníkům sděluje, například jestli se pozdní zrušení účtuje." },
        { note: "Oba řádky musí uvádět stejné číslo. Když zvolíte 24 hodin, měl by text podmínek říkat také 24 hodin. Kdykoli lhůtu změníte, přečtěte si text pod ní a upravte ho, aby seděl.", kind: "tip", title: "Držte je v souladu" },
      ],
    },
    {
      id: "jak-napsat-strucne-storno-podminky-kterym-zakaznici-hned-por",
      title: "Jak napsat stručné storno podmínky, kterým zákazníci hned porozumí",
      blocks: [
        { p: "Lekce doporučuje napsat pravidla salonu na pár řádků, například že se pozdní zrušení a nedostavení se účtují. Použitelné podmínky odpovídají na dvě otázky: dokdy může zákazník zrušit nebo přesunout termín zdarma a co se stane potom." },
        { p: "Ve videu k lekci ukázkový salon píše, že zákazníci mohou termín zdarma zrušit nebo přesunout až 24 hodin před začátkem a že při pozdějším zrušení nebo nedostavení se si salon může účtovat 50 % ceny služby. Stejnou dvouvětnou stavbu můžete použít a doplnit čísla, která si váš salon určí." },
        {
          ul: [
            "**Pište vlídně a zdvořile.** Zákazníci to čtou hned po rezervaci, když mají z salonu dobrý pocit.",
            "**Uveďte konkrétní číslo.** „Zrušte včas“ znamená pro každého něco jiného, „24 hodin před termínem“ lze vyložit jen jednou.",
            "**Pište jen to, co salon opravdu dělá.** Stálí zákazníci brzy poznají pravidlo, které se nikdy neuplatňuje.",
          ],
        },
        { note: "Výše poplatku za pozdní zrušení je rozhodnutím každého salonu a pravidla pro účtování spotřebitelům se v jednotlivých zemích liší. Než poplatek uvedete, zjistěte si pravidla v zemi, kde salon působí.", kind: "warn", title: "K poplatkům za pozdní zrušení" },
      ],
    },
    {
      id: "jak-v-salonu-prijimat-platby-bankovnim-prevodem",
      title: "Jak v salonu přijímat platby bankovním převodem",
      blocks: [
        { p: "Pole „Přijímat platby bankovním převodem“ je v části „Payments & invoices“. Poznámka u něj říká: „Zákazníci uvidí tyto údaje, aby mohli při rezervaci poslat peníze přímo vašemu salonu.“ Peníze jdou přímo z účtu zákazníka na účet salonu." },
        { img: { src: shot("receive-bank-transfer-payments"), alt: "Pole Receive bank transfer payments s políčky Bank name, Account number, Account holder name a nepovinným kódem BIC/SWIFT", caption: "Řádek pod nadpisem říká, že tyto údaje zákazníci při rezervaci vidí." } },
        { p: "K vyplnění jsou tři pole: „Název banky“, „Číslo účtu“ a „Jméno majitele účtu“. Video ukazuje i pole „Kód BIC/SWIFT“ označené jako nepovinné. Číslo účtu zkopírujte z bankovní aplikace a nepište ho po paměti a jméno majitele napište přesně tak, jak ho má banka. Převod na špatný účet kvůli jediné špatné číslici zbytečně zdržuje obě strany." },
        { p: "Tato část se hodí zvlášť tehdy, když u některých služeb vybíráte [zálohy](lesson:dich-vu), protože zákazníci pak mají kam zaplatit hned." },
      ],
    },
    {
      id: "fakturacni-udaje-vaseho-salonu",
      title: "Fakturační údaje vašeho salonu",
      blocks: [
        { p: "Poslední pole je „Fakturační údaje“. Poznámka u něj je přímočará: vyplňte ho dřív, než budete moci vystavit fakturu přes „Pay at the counter“. Název firmy, adresa, identifikační číslo a DPH se tisknou na fakturu." },
        {
          table: {
            head: ["Pole", "Co zadat"],
            rows: [
              ["„Název firmy“", "Právní název podniku, který se může lišit od názvu na vašem štítě"],
              ["„Adresa firmy“", "Sídlo podniku"],
              ["„IČO / DIČ“", "Přesně tak, jak jsou uvedeny ve vaší registraci podnikání"],
              ["„DPH (%)“", "Sazba DPH, která se vztahuje na služby vašeho salonu"],
            ],
          },
        },
        { p: "Pokud si nejste jistí identifikačním číslem nebo sazbou DPH, zeptejte se před uložením účetní, protože tyto údaje jsou na každé faktuře. Jak vystavit fakturu jednotlivým zákazníkům, vysvětluje návod [platba u pokladny a odeslání faktury](lesson:thanh-toan-hoa-don)." },
      ],
    },
    {
      id: "caste-situace-pozdni-zruseni-a-dalsi-otazky",
      title: "Časté situace: pozdní zrušení a další otázky",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Zákazník chce zrušit po uplynutí lhůty", "Online už rezervaci zrušit nemůže. Obrátí se na salon a vy ji z nástěnky zrušíte, pokud s tím souhlasíte"],
              ["Zákazník se ptá, kde jsou storno podmínky", "Na obrazovce hned po rezervaci a v potvrzovacím e-mailu, který dostal"],
              ["Zákazník se ptá, na který účet má platit", "Bankovní údaje salonu se zobrazí při rezervaci"],
              ["U pokladny nemůžete vystavit fakturu", "Zkontrolujte, že jsou vyplněna všechna čtyři pole „Fakturační údaje“ a že jste stiskli „Uložit fakturační údaje“"],
            ],
          },
        },
        { p: "Na straně zákazníka se rušení v rámci lhůty provádí v „Moje rezervace“, jak popisuje návod [zrušení rezervace v salonu](lesson:lich-hen-cua-toi). Na straně salonu vyřizujete každý termín v [kalendáři rezervací](lesson:lich-hen) na nástěnce." },
      ],
    },
  ],
  howTo: {
    title: "Jak nastavit storno podmínky salonu, bankovní převody a fakturační údaje ve VaraaAi",
    id: "jak-nastavit-storno-podminky-salonu-bankovni-prevody-a-faktu",
    after: "lhuta-pro-zruseni-a-storno-podminky-dve-ruzne-veci",
    lead: "Osm kroků vede od horní části „Nastavení“ k dolní: čtyři pro storno podmínky, dva pro bankovní převody a dva pro faktury.",
    steps: [
      {
        name: "Otevřete „Nastavení“ a najděte „Předvolby salonu“",
        text: "Na nástěnce otevřete „Nastavení“ a sjeďte k části „Booking & policies“, kde je pole „Předvolby salonu“. Shrnuje výchozí jazyk salonu, výchozí měnu, lhůtu pro zrušení a storno podmínky.",
        image: { src: shot("salon-preferences-in-settings"), alt: "Část Booking & policies v Nastavení s nadpisem Salon preferences orámovaným zlatě, výchozím jazykem, výchozí měnou a lhůtou pro zrušení" },
      },
      {
        name: "Zvolte lhůtu v poli „Zákazníci mohou zrušit až“",
        text: "Otevřete seznam u „Zákazníci mohou zrušit až“ a zvolte lhůtu, například 24 hodin předem. Po tomto okamžiku už zákazníci nemohou rezervaci online zrušit sami. Zvolte lhůtu, která salonu nechá dost času znovu obsadit prázdný termín.",
        image: { src: shot("customers-can-cancel-up-to-24-hours"), alt: "Řádek Customers can cancel up to nastavený na 24 hours before, orámovaný zlatě v poli Salon preferences" },
      },
      {
        name: "Napište „Storno podmínky“",
        text: "Hned pod tím je pole „Storno podmínky“. Napište pravidla svého salonu na pár řádků, například že se pozdní zrušení a nedostavení se účtují. Zákazníci tento text uvidí hned po rezervaci a v potvrzovacím e-mailu.",
        image: { src: shot("cancellation-policy-text-box"), alt: "Pole Cancellation policy orámované zlatě s textem o bezplatném zrušení nebo přesunutí až 24 hodin před termínem" },
      },
      {
        name: "Stiskněte „Uložit“",
        text: "Stiskněte tlačítko „Uložit“ těsně pod polem s podmínkami. Uloží lhůtu i text podmínek, které jste napsali.",
        image: { src: shot("save-cancellation-policy"), alt: "Černé tlačítko Save pod polem Cancellation policy orámované zlatě a pod ním část Payments & invoices" },
      },
      {
        name: "Vyplňte „Přijímat platby bankovním převodem“",
        text: "Sjeďte dolů do části „Payments & invoices“. V poli „Přijímat platby bankovním převodem“ zadejte „Název banky“, „Číslo účtu“ a „Jméno majitele účtu“. Než půjdete dál, přečtěte si číslo účtu číslici po číslici zpátky.",
        image: { src: shot("bank-name-account-number-holder"), alt: "Políčka Bank name, Account number a Account holder name orámovaná zlatě v poli Receive bank transfer payments" },
      },
      {
        name: "Stiskněte „Uložit bankovní údaje“",
        text: "Stiskněte „Uložit bankovní údaje“. Od této chvíle zákazníci při rezervaci vidí údaje salonu pro převod.",
        image: { src: shot("save-bank-details"), alt: "Tlačítko Save bank details orámované zlatě a pod ním pole Invoice details s políčkem Company name" },
      },
      {
        name: "Vyplňte „Fakturační údaje“",
        text: "V poli „Fakturační údaje“ zadejte „Název firmy“, „Adresa firmy“, „IČO / DIČ“ a „DPH (%)“. Všechna čtyři pole musí být vyplněná, než budete moci u pokladny vystavovat faktury.",
        image: { src: shot("invoice-details-business-id-vat"), alt: "Pole Invoice details s políčky Company name, Company address, Business ID / tax number a VAT (%) orámovanými zlatě" },
      },
      {
        name: "Stiskněte „Uložit fakturační údaje“",
        text: "Stiskněte „Uložit fakturační údaje“ a máte hotovo. Tyto údaje se budou tisknout na fakturách salonu.",
        image: { src: shot("save-invoice-details"), alt: "Tlačítko Save invoice details orámované zlatě pod políčky Business ID / tax number a VAT (%) v Nastavení" },
      },
    ],
  },
  faq: [
    {
      q: "Co znamená „Zákazníci mohou zrušit až 24 hodin předem“?",
      a: "Zákazníci mohou rezervaci online zrušit sami nejpozději 24 hodin před termínem. Po této lhůtě ji už sami zrušit nemohou a zrušit ji může jen salon z nástěnky.",
    },
    {
      q: "Kde zákazníci vidí storno podmínky salonu?",
      a: "Text z pole „Storno podmínky“ zákazníci vidí hned po rezervaci a v potvrzovacím e-mailu. Proto má být tak krátký, aby šel pochopit na jedno přečtení.",
    },
    {
      q: "Co by měly obsahovat storno podmínky nehtového nebo kadeřnického salonu?",
      a: "Dvě věci: dokdy může zákazník zrušit nebo přesunout termín zdarma a co se stane potom nebo když se nedostaví, například jestli se účtuje poplatek. Číslo v podmínkách by mělo odpovídat lhůtě, kterou jste zvolili v poli „Zákazníci mohou zrušit až“.",
    },
    {
      q: "Kdy zákazníci vidí údaje salonu pro bankovní převod?",
      a: "Při rezervaci. Jakmile zadáte název banky, číslo účtu a jméno majitele účtu a stisknete „Uložit bankovní údaje“, zákazníci je uvidí a mohou poslat peníze přímo salonu.",
    },
    {
      q: "Proč musím vyplnit „Fakturační údaje“?",
      a: "Protože faktury u pokladny lze vystavit až tehdy, když jsou tyto údaje kompletní. Název firmy, adresa, identifikační číslo a procento DPH se tisknou na fakturu.",
    },
    {
      q: "Co když chce zákazník zrušit po uplynutí lhůty?",
      a: "Online už rezervaci sám zrušit nemůže, takže musí kontaktovat salon. Salon může termín z nástěnky stále zrušit a to, zda se účtuje poplatek, se řídí podmínkami, které jste zveřejnili.",
    },
  ],
  related: ["gio-mo-cua", "dich-vu", "thanh-toan-hoa-don", "lich-hen"],
};

export default article;
