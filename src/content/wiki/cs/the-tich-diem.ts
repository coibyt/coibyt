import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-tich-diem/${name}.webp`;
const shot = (name: string) => `/wiki/the-tich-diem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "vernostni-program-pro-salon",
  lesson: "the-tich-diem",
  category: "marketing",
  title: "Věrnostní program pro salon: nastavte QR věrnostní karty, přidávejte body a dejte stálým klientům slevu",
  metaTitle: "Věrnostní program pro salon s QR kartami: návod",
  metaDescription:
    "Jak vést věrnostní program salonu ve VaraaAi: nastavte počet návštěv na slevu, aktivujte klientům QR karty a při každé návštěvě přidejte bod.",
  keyword: "věrnostní program pro salon",
  keywords: [
    "věrnostní program pro spa",
    "věrnostní karta pro nehtové studio",
    "odměna pro stálé klienty ve formě slevy",
    "software pro věrnostní program salonu",
    "jak udržet stálé klienty v kadeřnictví",
    "naskenovat QR kód a přidat věrnostní bod",
    "jak velká sleva pro věrné klienty",
  ],
  excerpt: "Každá návštěva přináší bod a dost bodů přináší slevu. Jednou nastavíte tři čísla, každému klientovi pošlete e-mailem QR kartu a při příchodu stisknete „Add 1 ticket“.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("le-tan-don-khach-tai-quay-salon-sang-trong"),
    alt: "Usměvavá recepční ve švestkovém kostýmu se přivítá s klientkou v krémovém kabátě u mramorového pultu salonu, za nimi čekají další klienti",
  },
  takeaways: [
    "Program stojí na jednom pravidle: **každá návštěva přináší bod a dost bodů přináší slevu**.",
    "V části „Program settings“ vyplňte tři pole: „Visits needed for a discount“, „Discount (%)“ a „Card price (0 = free)“.",
    "K vydání karty klientovi stačí jeho jméno a e-mail: stiskněte **„Activate and email the QR“**.",
    "Když klient přijde, naskenujte QR kód nebo zadejte kód vytištěný na kartě a stiskněte **„Add 1 ticket“**.",
    "Bod se přidá jen tehdy, když má klient proběhlou rezervaci, která ještě nebyla naskenována, takže body nemohou předběhnout skutečné návštěvy.",
  ],
  intro: [
    "Věrnostní program pro salon nemusí být tak složitý jako u letecké společnosti nebo supermarketu. Salon krásy potřebuje jediný slib, kterému se snadno rozumí: přijďte určitý počet návštěv a dostanete slevu. Vaši stálí klienti jsou to nejcennější, co salon má, a tento slib jim dává o jeden důvod víc nezkoušet jiné místo.",
    "Tento návod vychází z lekce VaraaAi Academy „QR věrnostní karty v administraci“. Naučíte se nastavit program, aktivovat klientovi kartu, přidávat body při návštěvách a sledovat, kdo má ke slevě blízko.",
  ],
  sections: [
    {
      id: "jak-funguje-vernostni-program-pro-spa-nebo-nehtovy-salon",
      title: "Jak funguje věrnostní program pro spa nebo nehtový salon",
      blocks: [
        { p: "Ve VaraaAi je věrnostní program pod „Věrnostní karty“ v administraci salonu. Řádek nahoře na stránce shrnuje celý postup: dejte zákazníkům věrnostní kartu, při každé návštěvě ji naskenujte a uplatňujte odměny." },
        {
          ol: [
            "Pravidlo nastavíte jednou: kolik návštěv přináší slevu a kolik procent činí.",
            "Klientovi aktivujete kartu. Dostane e-mailem kartu s QR kódem.",
            "Při každé návštěvě naskenujete kód a přidáte jeden bod.",
            "Když má klient dost bodů, jeho karta ukáže čekající odměnu. Dáte mu slevu a body přidáváte dál jako obvykle.",
          ],
        },
        { p: "V administraci se jednotka, kterou klient sbírá, jmenuje **ticket** a obrazovka skenování označuje klientovu kartu jako loyalty member card. Co vidí klient, ukazuje návod [věrnostní karta salonu](lesson:the-thanh-vien), psaný z jeho pohledu." },
      ],
    },
    {
      id: "kdy-se-vernostni-karty-otevrou-a-co-pripravit",
      title: "Kdy se „Věrnostní karty“ otevřou a co připravit",
      blocks: [
        { note: "„Věrnostní karty“ se odemknou, až když je profil vašeho salonu vyplněn alespoň z 85 %. Údaj uvidíte na kartě „Profile completeness“ v Nastavení. Pokud tam ještě nejste, návod [profil salonu](lesson:ho-so-salon) ukazuje, jak doplnit popis, logo a úvodní fotku.", kind: "info", title: "Profil vyplněný alespoň z 85 %" },
        { p: "Než cokoli vyplníte, rozhodněte se na papíře o třech věcech:" },
        {
          ul: [
            "**Kolik návštěv přináší slevu.** Video k lekci používá jako příklad 5 návštěv.",
            "**Jak velká je sleva.** Příklad z videa je 15 %.",
            "**Zda je karta zdarma, nebo se prodává.** U karty zdarma nechte cenu 0, nebo nastavte cenu, pokud ji chcete prodávat.",
          ],
        },
        { p: "K odeslání karty potřebujete také e-mail klienta. Pokud si váš tým zvykne ptát se na e-mail při rezervaci nebo placení, bude aktivace karet mnohem rychlejší." },
      ],
    },
    {
      id: "jak-velka-sleva-pro-verne-klienty-tri-pole-v-program-setting",
      title: "Jak velká sleva pro věrné klienty: tři pole v „Program settings“",
      blocks: [
        {
          table: {
            head: ["Pole", "Co znamená", "Jak o něm přemýšlet"],
            rows: [
              ["„Visits needed for a discount“", "Kolik bodů klient potřebuje k odměně", "Natolik blízko, aby klient, který chodí pravidelně, viděl cíl na dosah"],
              ["„Discount (%)“", "Sleva, kterou klient získá s plným počtem bodů", "Pro klienta stojí za sbírání a pro vás je únosná, i když ji najednou dosáhne víc klientů"],
              ["„Card price (0 = free)“", "Cena karty s měnou", "Nechte 0, pokud chcete, aby kartu mělo co nejvíc klientů"],
            ],
          },
        },
        { p: "Lekce nedoporučuje žádné konkrétní číslo, protože záleží na vašich cenách a na tom, jak často klienti chodí. Jak se zkontrolovat: spočítejte, jak dlouho by obyčejný stálý klient sbíral dost bodů. Pokud to trvá tak dlouho, že zapomene, že sbírá, je odměna příliš daleko." },
        { p: "Po uložení uvádí stručný souhrnný řádek pod „Program settings“ pravidlo několika slovy. Ve videu zní: 5 návštěv, sleva 15 % a karta zdarma. Přečíst si tento řádek zpět je nejrychlejší způsob, jak ověřit, že jste zadali, co jste chtěli." },
      ],
    },
    {
      id: "proc-jsou-body-vazane-na-probehle-rezervace",
      title: "Proč jsou body vázané na proběhlé rezervace",
      blocks: [
        { p: "Papírová razítková karta má známou slabinu: kdo drží razítko, může přidat další. Program v administraci tuto mezeru zavírá jedním pravidlem. Bod se přidá jen tehdy, když má klient proběhlou rezervaci, která ještě nebyla naskenována, takže počet bodů nikdy nepřekročí počet skutečných návštěv." },
        { p: "Z toho pro salon plyne jedna věc: návštěva klienta musí být v kalendáři salonu. Pokud už [spravujete rezervace](lesson:lich-hen) ve VaraaAi, nemusíte dělat nic navíc. U klientů bez objednání návštěvu do kalendáře také zapište, protože bod následuje rezervaci." },
        { img: { src: shot("scanned-plus-1-point-loyalty-member"), alt: "Věrnostní karta člena pro Nam ve zlatém rámečku pod zprávou Scanned! +1 point (2/5), s kruhem znázorňujícím 2 z 5 bodů a textem 3 more tickets for 15% off", caption: "Po naskenování obrazovka ukáže kartu klienta: kolik má bodů a kolik jich ještě potřebuje na slevu." } },
      ],
    },
    {
      id: "sledujte-drzitele-karet-a-dejte-slevu-kdyz-je-karta-plna",
      title: "Sledujte držitele karet a dejte slevu, když je karta plná",
      blocks: [
        { p: "Nahoře na stránce „Věrnostní karty“ jsou čtyři čítače: „Cardholders“, „Total scans“, „Rewards given“ a „Rewards waiting“. Poslední z nich stojí za pohled každé ráno, protože říká, kolik klientů drží slevu, kterou ještě nevyužili." },
        { img: { src: shot("cardholders-total-scans-rewards-waiting"), alt: "Čtyři čítače Cardholders, Total scans, Rewards given a Rewards waiting ve zlatém rámečku nahoře na stránce Loyalty cards nad polem pro skenování", caption: "Čtyři čísla programu, těsně nad polem pro naskenování karty při návštěvě klienta." } },
        { p: "Když má klient dost bodů, jeho karta ukáže čekající odměnu. Dejte mu slevu při té návštěvě a pak body přidávejte dál jako obvykle. Řekněte klientovi u pultu, že dnešní návštěva je se slevou: je to chvíle, kdy se program klientovi za jeho věrnost odvděčí, a on si ji zapamatuje." },
        { p: "Seznam „Cardholders“ níže ukazuje, kolik bodů má který klient a kolikrát byla jeho karta naskenována. Klienti, kterým chybí jeden bod, jsou nejlepší lidé k pozvání zpět. Návod [e-mailový marketing](lesson:email-marketing) má hotovou skupinu pro členy věrnostních karet, takže můžete psát přesně těm, kdo sbírají." },
      ],
    },
    {
      id: "srovnani-bezplatne-razitkove-karty-a-vernostniho-programu-v",
      title: "Srovnání bezplatné razítkové karty a věrnostního programu v administraci",
      blocks: [
        { p: "VaraaAi má dva způsoby, jak vést věrnostní kartu, vyučované ve dvou různých lekcích. Mají společnou myšlenku, ale hodí se do různých situací:" },
        {
          table: {
            head: ["Hledisko", "Bezplatná razítková karta", "Věrnostní program v administraci"],
            rows: [
              ["Začátek", "Z dolní části úvodní stránky, hned se zkušební verzí", "„Věrnostní karty“, odemčené při 85% vyplnění profilu"],
              ["Jednotka", "Razítka, při každé návštěvě „Add 1 stamp“", "Body, vázané na proběhlé rezervace"],
              ["Odměna", "Řádek textu, který napíšete sami", "Procentuální sleva"],
              ["Zvaní přátel", "V lekci se neřeší", "Každá karta má svůj odkaz s pozvánkou"],
            ],
          },
        },
        { p: "Salon bez rezervační stránky VaraaAi může začít s [bezplatnou razítkovou kartou](lesson:the-khach-quen). Salonu, který už přijímá rezervace ve VaraaAi, lépe poslouží program v administraci, protože body následují kalendář a stálí klienti mohou přivádět nové přes svůj odkaz s pozvánkou, jak vysvětluje návod [doporučení klientů](lesson:khach-dan-khach)." },
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Nevidíte „Věrnostní karty“", "Zkontrolujte „Profile completeness“ v Nastavení. Stránka se otevře při 85 %"],
              ["Stiskli jste „Add 1 ticket“, ale počet nevzrostl", "Bod se přidá jen za proběhlou rezervaci, která ještě nebyla naskenována. Zkontrolujte rezervace klienta"],
              ["Fotoaparát QR kód nepřečte", "Zadejte kód vytištěný na kartě do pole a stiskněte „Add 1 ticket“"],
              ["Chcete kartu prodávat místo rozdávání zdarma", "Zadejte cenu do „Card price (0 = free)“ a stiskněte „Save“"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Jak nastavit věrnostní program pro salon ve VaraaAi",
    id: "jak-nastavit-vernostni-program-pro-salon-ve-varaaai",
    after: "kdy-se-vernostni-karty-otevrou-a-co-pripravit",
    lead: "Šest kroků sleduje video k lekci v pořadí: jednou vše nastavíte a poslední kroky pak opakujete při každé návštěvě klienta.",
    steps: [
      {
        name: "Otevřete „Věrnostní karty“ a najděte „Program settings“",
        text: "V administraci salonu stiskněte „Věrnostní karty“ a najděte „Program settings“. Zadejte „Visits needed for a discount“, tedy kolikrát musí klient přijít, a potom „Discount (%)“.",
        image: { src: shot("program-settings-visits-needed-for-a-discount"), alt: "Nadpis Program settings ve zlatém rámečku s poli Visits needed for a discount nastaveným na 5, Discount (%) nastaveným na 15 a Card price (0 = free)" },
      },
      {
        name: "Zadejte „Card price (0 = free)“ a stiskněte „Save“",
        text: "Je-li karta zdarma, nechte cenu 0, nebo zadejte cenu, pokud ji chcete prodávat. Stiskněte „Save“. Přečtěte si souhrnný řádek pod nadpisem a ověřte, že pravidlo odpovídá tomu, co jste zamýšleli.",
        image: { src: shot("card-price-0-free-and-save"), alt: "Program settings s 5 návštěvami, 15% slevou a cenou karty 0 EUR a černým tlačítkem Save ve zlatém rámečku vedle Cancel" },
      },
      {
        name: "Aktivujte klientovi kartu",
        text: "V části „Activate a card for a customer“ zadejte jméno a e-mail klienta. „Phone (optional)“ může zůstat prázdné. Stiskněte „Activate and email the QR“ a klient dostane kartu s QR kódem hned e-mailem.",
        image: { src: shot("activate-and-email-the-qr"), alt: "Část Activate a card for a customer vyplněná jménem Nam a e-mailovou adresou, s černým tlačítkem Activate and email the QR ve zlatém rámečku" },
      },
      {
        name: "Naskenujte kartu při návštěvě a stiskněte „Add 1 ticket“",
        text: "Při každé návštěvě klienta naskenujte QR kód na jeho kartě fotoaparátem telefonu, nebo zadejte kód vytištěný na kartě do pole v části „Scan a card when a customer visits“. Potom stiskněte „Add 1 ticket“.",
        image: { src: shot("add-1-ticket-at-each-visit"), alt: "Pole Scan a card when a customer visits se zadaným kódem karty a oranžovým tlačítkem Add 1 ticket ve zlatém rámečku nad seznamem Cardholders" },
      },
      {
        name: "Zkontrolujte potvrzení skenu",
        text: "Obrazovka potvrdí naskenování a ukáže kartu klienta: kolik má bodů a kolik jich ještě potřebuje na slevu. Řekněte klientovi to číslo, aby věděl, jak daleko je od odměny.",
      },
      {
        name: "Dejte slevu, když je karta plná",
        text: "Když má klient dost bodů, jeho karta ukáže čekající odměnu. Dejte mu slevu a body přidávejte dál jako obvykle. V seznamu „Cardholders“ uvidíte, kolik bodů má který klient a kolikrát byla jeho karta naskenována.",
        image: { src: shot("cardholders-list-tickets"), alt: "Seznam Cardholders s kartou Nam ve zlatém rámečku, která ukazuje 2 z 5 bodů, 2 skeny a 0 odměn, a tlačítky Summary a Details" },
      },
    ],
  },
  faq: [
    {
      q: "Jak funguje věrnostní program pro salon ve VaraaAi?",
      a: "Při každé návštěvě klienta přidáte jeden bod na jeho QR věrnostní kartu. Když dosáhne počtu bodů, který jste nastavili, dostane procentuální slevu, kterou jste zvolili. Potom body přidáváte dál jako obvykle.",
    },
    {
      q: "Proč v administraci nevidím „Věrnostní karty“?",
      a: "„Věrnostní karty“ se odemknou, až když je profil salonu vyplněn alespoň z 85 %. Zkontrolujte kartu „Profile completeness“ v Nastavení a doplňte, co chybí.",
    },
    {
      q: "Jak klient získá věrnostní kartu?",
      a: "V části „Activate a card for a customer“ zadejte jméno a e-mail klienta a stiskněte „Activate and email the QR“. Klient hned dostane e-mailem kartu s QR kódem.",
    },
    {
      q: "Jak přidám bod, když klient přijde?",
      a: "Naskenujte QR kód na kartě klienta fotoaparátem telefonu, nebo zadejte kód vytištěný na kartě, a stiskněte „Add 1 ticket“. Obrazovka potvrdí naskenování a ukáže body klienta.",
    },
    {
      q: "Co znamená cena karty 0?",
      a: "Znamená to, že karta je zdarma. Pokud chcete kartu prodávat, zadejte cenu do „Card price (0 = free)“ a stiskněte „Save“.",
    },
    {
      q: "Může klient nasbírat víc bodů než návštěv?",
      a: "Ne. Bod se přidá jen tehdy, když má klient proběhlou rezervaci, která ještě nebyla naskenována. Proto počet bodů nikdy nepřekročí počet skutečných návštěv.",
    },
  ],
  related: ["khach-dan-khach", "the-khach-quen", "the-qua-tang-salon", "email-marketing"],
};

export default article;
