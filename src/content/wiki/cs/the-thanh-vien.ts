import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-thanh-vien/${name}.webp`;
const shot = (name: string) => `/wiki/the-thanh-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "vernostni-karta-salonu",
  lesson: "the-thanh-vien",
  category: "booking",
  title: "Věrnostní karta salonu na VaraaAi: jak sbírat body, zvát kamarádky a získat slevu",
  metaTitle: "Věrnostní karta salonu: sbírejte body, zvěte přátele, šetřte",
  metaDescription:
    "Jak funguje věrnostní karta salonu na VaraaAi: při každé návštěvě ukažte její QR kód pro bod, pozvěte přátele pro 2 body navíc a po naplnění karty získejte slevu.",
  keyword: "věrnostní karta salonu",
  keywords: [
    "věrnostní program kosmetického salonu",
    "věrnostní karta nehtového studia",
    "sbírání razítek v salonu",
    "odměna za doporučení salonu kamarádce",
    "jak funguje členská karta salonu",
    "QR kód členské karty",
  ],
  excerpt: "Každá návštěva oblíbeného salonu přináší bod, plná karta slevu a první návštěva kamaráda další dva body. Karta je uložená ve vašem účtu VaraaAi.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-quen-lam-mong-tai-salon-co-the-thanh-vien"),
    alt: "Blondýnka v krémovém svetru, nehtová stylistka, lakuje nehty klientce se zrzavými vlasy u dřevěného stolu ve světlém salonu",
  },
  takeaways: [
    "Kartu **aktivuje salon** a pošle vám ji e-mailem. Zobrazíte ji klepnutím nahoře na své jméno a volbou „Věrnostní karty“.",
    "Při každé návštěvě ukažte obsluze **QR kód na kartě**, aby ho mohla naskenovat a přidat 1 bod.",
    "Karta ukazuje, kolik máte bodů a kolik jich ještě potřebujete na slevu.",
    "Pošlete přátelům svůj odkaz s pozvánkou: když si přes něj některý rezervuje a **přijde do salonu poprvé**, získáte 2 body navíc.",
    "Když je karta plná, řekněte to obsluze při další návštěvě a dostanete slevu.",
  ],
  intro: [
    "Věrnostní karta salonu je způsob, jak salon děkuje zákazníkům, kteří se vracejí: každé ošetření přináší bod a dost bodů přináší slevu. Na VaraaAi to není papírová karta, kterou zapomenete doma. Je ve vašem účtu, má vlastní QR kód a body počítá za vás.",
    "Tento návod vychází z lekce VaraaAi Academy „Member card: collect stamps, invite friends“. Dozvíte se, kde kartu získat, jak ji otevřít, co udělat u přepážky, abyste získali bod, a jak zvát přátele pro bonusové body.",
  ],
  sections: [
    {
      id: "co-je-clenska-karta-salonu-a-komu-se-hodi",
      title: "Co je členská karta salonu a komu se hodí",
      blocks: [
        { p: "Je to věrnostní karta pro jeden konkrétní salon. Můžete mít kartu v nehtovém studiu a jinou v kadeřnictví a každá počítá své vlastní body. Pokud chodíte na stejné místo každých pár týdnů na doplnění nehtů, doplnění řas nebo střih, karta tyto návštěvy promění ve slevu." },
        { p: "Na kartě stojí za pozornost čtyři věci:" },
        {
          ul: [
            "**Název salonu a odměna:** malý řádek pod názvem salonu říká, kolik bodů potřebujete a co za ně dostanete. Ve videu k lekci stojí na kartě „Collect 5 tickets, get 15% off“.",
            "**Váš vlastní QR kód:** ten obsluha skenuje při každé návštěvě.",
            "**Body:** kolik jich máte z celkového počtu, s řádkem, kolik jich ještě potřebujete na slevu.",
            "**Tlačítko „Open card & invite friends (+2 tickets)“:** otevře celou stránku karty.",
          ],
        },
        { img: { src: shot("member-card-qr-code-and-tickets"), alt: "Členská karta salonu Lumi Beauty Paris zvýrazněná zlatou barvou s QR kódem, řádkem Tickets 1 of 5 a tlačítkem Open card and invite friends (anglické zobrazení)" } },
        { note: "Každý salon si určuje vlastní počet bodů a vlastní slevu, takže čísla na vaší kartě se mohou od příkladu z videa lišit. Přečtěte si řádek s odměnou těsně pod názvem salonu na své kartě.", kind: "info", title: "Každý salon si určuje vlastní odměnu" },
      ],
    },
    {
      id: "kde-ziskat-clenskou-kartu",
      title: "Kde získat členskou kartu",
      blocks: [
        { p: "Kartu si nevytváříte sami. Salon ji pro vás aktivuje a pošle vám ji e-mailem. Získat ji je proto jednoduché: při další návštěvě oblíbeného salonu se zeptejte, zda mají členské karty na VaraaAi, a požádejte, aby vám jednu aktivovali." },
        { p: "Dejte salonu e-mailovou adresu, kterou se přihlašujete na VaraaAi, aby karta dorazila do správné schránky a objevila se ve vašem účtu. Pokud účet ještě nemáte, [vytvoření účtu a přihlášení](lesson:tai-khoan) trvá asi minutu." },
      ],
    },
    {
      id: "pozvani-pratel-pro-body-navic-podminky",
      title: "Pozvání přátel pro body navíc: podmínky",
      blocks: [
        { p: "Každá karta má vlastní odkaz s pozvánkou v sekci „Invite a friend“. Odkaz zkopírujte a pošlete lidem, které znáte, v libovolné aplikaci pro zprávy. Když ho otevřou, uvidí stránku, která říká, kdo je pozval a do kterého salonu, s tlačítkem „Book now“. Stránka také vysvětluje, že rezervace přes odkaz dá salonu vědět, kdo je poslal." },
        { img: { src: shot("friend-invite-page-book-now"), alt: "Stránka s pozvánkou, kterou přítel dostane, s uvedením jména pozvaného a salonu Lumi Beauty Paris a zlatým tlačítkem Book now", caption: "Co váš přítel uvidí, když otevře odkaz s pozvánkou." } },
        { p: "Bonusové body mají dvě podmínky a musí být splněny obě:" },
        {
          ol: [
            "Váš přítel **rezervuje přes váš odkaz**, a ne tak, že salon najde a rezervuje na vlastní pěst.",
            "Váš přítel **navštíví salon poprvé** při této rezervaci.",
          ],
        },
        { note: "Bonusové body se přidají, až když přítel do salonu skutečně přijde, ne když pošlete odkaz. Poslat odkaz mnoha lidem nic nezmění, dokud někdo nepřijde. Když jsou obě podmínky splněny, 2 body se přidají automaticky; nikomu to hlásit nemusíte.", kind: "warn", title: "Poslání odkazu nestačí" },
      ],
    },
    {
      id: "bezne-situace-s-clenskou-kartou",
      title: "Běžné situace s členskou kartou",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["V „Věrnostní karty“ se žádná karta nezobrazuje", "Salon vám ji možná ještě neaktivoval. Zeptejte se salonu a zkontrolujte, zda vám nepřišel e-mail s kartou"],
              ["Zapomněli jste nechat naskenovat kód", "Bod se přidá, jen když obsluha kód naskenuje. Kartu otevřete, zatímco čekáte na zaplacení"],
              ["Chcete si ověřit, že byl bod přidán", "Stiskněte „Open card & invite friends“ a podívejte se do „Ticket history“: každá návštěva salonu je jeden řádek"],
              ["Poslali jste odkaz s pozvánkou, ale bonus se neobjevil", "Bonusové body se přidají, až když přítel rezervuje přes odkaz a přijde poprvé"],
              ["Vaše karta je plná", "Řekněte to obsluze při další návštěvě a dostanete slevu"],
              ["Máte karty ve více salonech", "Každý salon má v „Věrnostní karty“ svou vlastní kartu s vlastním QR kódem a počtem bodů"],
            ],
          },
        },
      ],
    },
    {
      id: "karta-spolu-s-online-rezervaci",
      title: "Karta spolu s online rezervací",
      blocks: [
        { p: "Členská karta se přirozeně hodí k objednávání předem. V oblíbeném salonu [rezervujete termín online](lesson:dat-lich-online), přijdete, u přepážky ukážete QR kód a body se návštěvu po návštěvě sčítají. Aby se vám karta u přepážky otevřela rychle a nemuseli jste psát adresu, [nainstalujte si aplikaci VaraaAi](lesson:cai-app) na plochu." },
        { p: "Pokud byste někoho raději obdarovali ošetřením, než ho zvali na rezervaci, přečtěte si, jak [koupit a použít dárkový poukaz](lesson:the-qua-tang). Obě karty se liší: členská karta sbírá body vám, dárkový poukaz je dárek koupený předem pro někoho jiného." },
        { note: "Salony nastavují program, aktivují karty a přidávají body na své nástěnce. Viz lekce [Věrnostní karty s QR kódem na nástěnce](lesson:the-tich-diem) a [Doporučení: stálí zákazníci přivádějí nové](lesson:khach-dan-khach).", kind: "info", title: "Vlastníte salon?" },
      ],
    },
  ],
  howTo: {
    title: "Postup, jak používat věrnostní kartu salonu na VaraaAi",
    id: "postup-jak-pouzivat-vernostni-kartu-salonu-na-varaaai",
    after: "kde-ziskat-clenskou-kartu",
    lead: "Jakmile vám salon kartu aktivuje, zbytek se děje v telefonu.",
    steps: [
      {
        name: "Otevřete „Věrnostní karty“ ve svém účtu",
        text: "Přihlaste se na VaraaAi, klepněte nahoře na své jméno a zvolte „Věrnostní karty“. Stránka „My member cards“ ukáže karty, které máte, jednu na salon.",
        image: { src: shot("open-my-member-cards-from-account-menu"), alt: "Stránka My member cards na VaraaAi se zvýrazněným tlačítkem účtu a kartou Lumi Beauty Paris s QR kódem a řádkem Tickets 1 of 5 (anglické zobrazení)" },
      },
      {
        name: "Zkontrolujte, kolik máte bodů",
        text: "Řádek „Tickets“ ukazuje, kolik jich máte z celkového počtu. Těsně pod ním řádek říká, kolik jich ještě potřebujete k odemčení slevy. Před každým termínem se na tyto dva řádky podívejte, abyste věděli, zda je to návštěva se slevou.",
        image: { src: shot("tickets-left-to-unlock-discount"), alt: "Členská karta na VaraaAi s řádkem Tickets 1 of 5 a řádkem o 4 dalších bodech k odemčení slevy zvýrazněnými zlatou barvou (anglické zobrazení)" },
      },
      {
        name: "Ukažte QR kód obsluze v salonu",
        text: "U přepážky otevřete kartu a ukažte obsluze obrazovku s QR kódem. Jakmile ho naskenuje, získáte 1 bod. Dělejte to při každé návštěvě, protože bez naskenování není bod.",
        image: { src: shot("show-qr-code-to-staff"), alt: "QR kód na členské kartě Lumi Beauty Paris zvýrazněný zlatou barvou, připravený k naskenování obsluhou salonu" },
      },
      {
        name: "Stiskněte „Open card & invite friends“ a podívejte se na svůj postup",
        text: "Toto tlačítko otevře celou stránku karty. Kruhový ukazatel ukazuje, jak daleko jste ke slevě, s připomenutím, kolik bodů ještě chybí.",
        image: { src: shot("open-card-and-invite-friends-button"), alt: "Černé tlačítko Open card and invite friends plus 2 tickets zvýrazněné zlatou barvou dole na členské kartě (anglické zobrazení)" },
      },
      {
        name: "Přečtěte si „How to collect tickets“ a svou „Ticket history“",
        text: "Níže „How to collect tickets“ opakuje pravidla karty a „Ticket history“ uvádí každý získaný bod s datem. Tady zkontrolujete, když si nejste jisti, zda byla vaše poslední návštěva naskenována.",
        image: { src: shot("how-to-collect-tickets-and-ticket-history"), alt: "Sekce How to collect tickets a Ticket history na kartě zvýrazněná zlatou barvou s jedním řádkem Salon visit plus 1 (anglické zobrazení)" },
      },
      {
        name: "Stiskněte „Copy my invite link“ a pošlete ho přátelům",
        text: "V sekci „Invite a friend“ stiskněte „Copy my invite link“ a vložte ho do zprávy lidem, které znáte. Když si přes odkaz některý z nich rezervuje a přijde do salonu poprvé, na vaši kartu se automaticky přidají 2 body navíc.",
        image: { src: shot("copy-my-invite-link"), alt: "Sekce Invite a friend na členské kartě se zlatým tlačítkem Copy my invite link zvýrazněným a štítkem plus 2 (anglické zobrazení)" },
      },
      {
        name: "Karta je plná: řekněte to obsluze a získáte slevu",
        text: "Když karta ukazuje, že máte všechny body, zmiňte to obsluze při další návštěvě. Salon uplatní slevu uvedenou na vaší kartě na tuto návštěvu.",
        image: { src: shot("tickets-away-from-discount"), alt: "Kruhový ukazatel na 1 z 5 bodů s řádkem Only 4 tickets away from 15% off zvýrazněným zlatou barvou (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Jak získám členskou kartu salonu na VaraaAi?",
      a: "Zeptejte se svého oblíbeného salonu. Salon kartu aktivuje a pošle vám ji e-mailem. Poté ji uvidíte klepnutím nahoře na své jméno a volbou „Věrnostní karty“.",
    },
    {
      q: "Kolik bodů dostanu za návštěvu?",
      a: "Jeden. Otevřete kartu, ukážete obsluze QR kód a jakmile ho naskenuje, přidá se vám za tuto návštěvu 1 bod.",
    },
    {
      q: "Kolik bodů potřebuji na slevu?",
      a: "Záleží na salonu. Počet bodů a sleva jsou napsané na vaší kartě, těsně pod názvem salonu. Ve videu k lekci přinese 5 bodů slevu 15 % na příští návštěvu.",
    },
    {
      q: "Co dostanu za pozvání kamaráda a kdy?",
      a: "Dostanete 2 body navíc. Přidají se automaticky, když si váš kamarád rezervuje přes váš odkaz s pozvánkou a přijde do salonu poprvé, ne když odkaz pošlete.",
    },
    {
      q: "Kde vidím svou členskou kartu a body?",
      a: "Přihlaste se na VaraaAi, klepněte nahoře na své jméno a zvolte „Věrnostní karty“. Každá karta ukazuje vlastní QR kód, body, které máte, a kolik jich ještě potřebujete na slevu.",
    },
    {
      q: "Uplatní se sleva automaticky, když je karta plná?",
      a: "Řekněte obsluze při další návštěvě, že chcete slevu. Otevřete kartu a při placení ukažte své body.",
    },
  ],
  related: ["the-qua-tang", "theo-doi-salon", "hoa-don", "lich-hen-cua-toi"],
};

export default article;
