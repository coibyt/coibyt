import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tin-nhan-ai/${name}.webp`;
const shot = (name: string) => `/wiki/tin-nhan-ai/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "chatbot-pro-salon",
  lesson: "tin-nhan-ai",
  category: "salon",
  title: "Chatbot pro salon: jedna schránka na zprávy zákazníků, rychlé odpovědi a AI asistent, když nemáte čas",
  metaTitle: "Chatbot pro salon: schránka zpráv, rychlé odpovědi, AI",
  metaDescription:
    "Jak používat schránku zpráv VaraaAi v salonu: filtrovat nepřečtené zprávy, odpovídat šablonami, nechat odpovídat AI asistenta a zapnout upozornění.",
  keyword: "chatbot pro salon",
  keywords: [
    "AI asistent pro salon",
    "automatická odpověď na zprávy zákazníků",
    "šablony rychlých odpovědí pro salon",
    "odpovídat na dotazy k rezervaci",
    "zprávy zákazníků v jedné schránce",
    "odpovídat zákazníkům, když nemáte čas",
    "chat na webu salonu",
  ],
  excerpt: "Schránka shromažďuje zprávy zákazníků na jednom místě. Rychlé odpovědi odpoví jedním klepnutím a AI asistent odpovídá podle vašich služeb a produktů, když nemáte čas.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-tiem-va-khach-noi-chuyen-ben-quay"),
    alt: "Světlovlasý muž ve svetru se usmívá a mluví se ženou s telefonem v ruce u dřevěného pultu vedle vysokého okna",
  },
  takeaways: [
    "Stránka „Zprávy“ shromažďuje všechny zprávy zákazníků na jednom místě, s počtem **nepřečtených** zpráv a těch, které **čekají na vás**.",
    "Je připraveno pět rychlých odpovědí: „Welcome“, „How to book“, „Available“, „Fully booked“ a „Thank you“. Před odesláním je můžete upravit a přidat vlastní.",
    "Zaškrtněte **„Enable AI assistant“** a AI odpovídá zákazníkům, když nejste k dispozici, podle **služeb a produktů salonu**.",
    "Zákazníci mohou kdykoli klepnout na „Talk to the owner“ a spojit se se skutečným člověkem.",
    "Stiskněte „Enable notifications on this device“, ať vám žádná zpráva neunikne.",
  ],
  intro: [
    "Majitelé salonů hledají chatbot pro salon z velmi praktického důvodu: když zákazník píše, máte v rukou štětec nebo nůžky. Zpráva, na kterou nikdo neodpoví, je ztracený zákazník. Schránka zpráv VaraaAi soustředí zprávy zákazníků na jednom místě a nabízí hotové odpovědi i AI asistenta, který vás zastoupí, když nemáte čas.",
    "Tento návod vychází z lekce VaraaAi Academy „Messages and the AI assistant“. Naučíte se číst čísla ve schránce, odpovědět zákazníkovi sami nebo rychlou odpovědí, zapnout AI asistenta a pochopit, z čeho při odpovídání vychází.",
  ],
  sections: [
    {
      id: "proc-pomale-odpovedi-stoji-salon-zakazniky",
      title: "Proč pomalé odpovědi stojí salon zákazníky",
      blocks: [
        { p: "Kdo se ptá, jestli máte volno v sobotu odpoledne, obvykle se rozhoduje právě teď. Když salon mlčí, napíše dalšímu. A práce v oblasti krásy patří k těm, při kterých se odpovídá nejhůř: při sadě nehtů nebo řas nemůžete jen tak položit ruce a vzít telefon." },
        { img: { src: shot("reply-sent-to-customer"), alt: "Konverzace se zákazníkem Nam, který se ptá na volný termín gelové manikúry v sobotu odpoledne, a odpověď Yes, we do! You can book 2 pm on Saturday orámovaná zlatě", caption: "Typická otázka a odpověď. Řádek nahoře ukazuje, jestli je AI asistent pro salon vypnutý, nebo zapnutý." } },
        { p: "Čekání zákazníka lze zkrátit třemi způsoby a stránka „Zprávy“ nabízí všechny tři. Zprávy jsou na jednom místě, takže se žádná neztratí. Rychlé odpovědi zredukují psaní na jedno klepnutí. AI asistent odpovídá, když nemůžete vy." },
        { p: "Co vidí zákazník, když salonu píše, se dozvíte v návodu [napsat salonu online](lesson:chat-voi-salon)." },
      ],
    },
    {
      id: "zpravy-zakazniku-v-jedne-schrance-salonu",
      title: "Zprávy zákazníků v jedné schránce salonu",
      blocks: [
        { p: "Nahoře na stránce „Zprávy“ je řada dlaždic s čísly. Jeden pohled vám řekne, kolik práce dnes schránka vyžaduje:" },
        {
          table: {
            head: ["Dlaždice", "Význam", "Co dělat"],
            rows: [
              ["„Conversations“", "Počet konverzací se zákazníky ve schránce", "Jen přehled"],
              ["„Unread messages“", "Zprávy, které jste neotevřeli", "Přečtěte je jako první, i když hned odpovědět nemůžete"],
              ["„Waiting for you“", "Zprávy, u nichž zákazník čeká na vaši odpověď", "Číslo, které snižte na nulu jako první"],
              ["„AI replies (30 days)“", "Kolik odpovědí poslal AI asistent za 30 dní", "Ukazuje, kolik práce vám asistent odebírá"],
            ],
          },
        },
        { p: "Níže jsou vyhledávací pole „Search customers…“ a seznam zákazníků. Filtry „Unread“ a „Waiting“ zúží seznam na konverzace, které vás potřebují. Dobrým zvykem je otevřít „Waiting“ v mezeře mezi dvěma zákazníky a odpovědět všem najednou." },
      ],
    },
    {
      id: "sablony-rychlych-odpovedi-pet-hotovych-a-vlastni",
      title: "Šablony rychlých odpovědí: pět hotových a vlastní",
      blocks: [
        { p: "Většina zpráv zákazníků se točí kolem několika stále stejných otázek. Proto je pod polem pro zprávu řádek „Quick replies“ s pěti hotovými odpověďmi:" },
        {
          table: {
            head: ["Rychlá odpověď", "Kdy ji použít"],
            rows: [
              ["„Welcome“", "Zahájení rozhovoru se zákazníkem, který právě napsal"],
              ["„How to book“", "Zákazník se ptá, jak si rezervovat termín"],
              ["„Available“", "Zákazník se ptá, jestli máte volno, a vy máte"],
              ["„Fully booked“", "Čas, na který se zákazník ptal, je obsazený"],
              ["„Thank you“", "Ukončení rozhovoru"],
            ],
          },
        },
        { p: "Klepněte na rychlou odpověď a text se vyplní za vás a před odesláním ho ještě můžete upravit. Využijte toho: doplňte konkrétní čas nebo název služby, aby se zákazník cítil osobně obsloužen. Ve videu k lekci se zákazníkovi řekne, že je volno, a nabídne se mu sobota ve 14 hodin." },
        { img: { src: shot("quick-replies-welcome-how-to-book"), alt: "Řada Quick replies s tlačítky Welcome a How to book orámovanými zlatě těsně pod polem pro zprávu, do kterého je napsána odpověď o sobotě ve 14 hodin", caption: "Rychlé odpovědi jsou přímo pod polem pro zprávu." } },
        { p: "Pomocí „Add reply“ si můžete vytvořit i vlastní. Udělejte si ji na všechno, co sami píšete pořád dokola. Časté příklady v kosmetickém salonu: jak se k salonu dostat a kde parkovat, co udělat před termínem na řasy a jak salon přijímá platby." },
        { note: "Dobrá rychlá odpověď zodpoví otázku a ukáže další krok. Po sdělení, že máte volno, například pozvěte zákazníka, ať si termín zarezervuje přes [odkaz pro rezervaci](lesson:chia-se-link) salonu, aby byl čas hned držen.", kind: "tip", title: "Odpovídejte dalším krokem" },
      ],
    },
    {
      id: "z-ceho-vychazi-odpovedi-ai-asistenta-salonu",
      title: "Z čeho vychází odpovědi AI asistenta salonu",
      blocks: [
        { p: "V „Message settings“ je část „AI assistant while you're away“. Text na obrazovce říká dvě věci. Když je zapnutý, AI asistent automaticky odpovídá zákazníkům podle aktuálních služeb a produktů salonu. A zákazníci mohou kdykoli klepnout na „Talk to the owner“ a požádat o vás přímo." },
        { img: { src: shot("ai-assistant-while-youre-away"), alt: "Message settings s částí AI assistant while you're away orámovanou zlatě, jejím vysvětlujícím textem a zaškrtávacím polem Enable AI assistant, pod ní nastavení upozornění" } },
        { p: "První bod rozhoduje o kvalitě odpovědí. AI asistent opakuje to, co obsahuje stránka vašeho salonu. Špatná cena v nabídce znamená špatnou cenu v odpovědi. Služba, kterou už nenabízíte, ale zůstala v seznamu, bude dál navrhována. Než ho tedy zapnete, zkontrolujte dvě místa:" },
        {
          ul: [
            "**Nabídku služeb**: názvy, délky trvání a ceny musí odpovídat skutečnosti. Viz návod k [nabídce služeb salonu](lesson:dich-vu).",
            "**Produkty**, pokud nějaké prodáváte: názvy, ceny a zda jsou skladem. Viz návod [prodej produktů a správa objednávek](lesson:san-pham-don-hang).",
          ],
        },
        { p: "Druhý bod zabrání tomu, aby zákazníci uvízli u stroje. Na některé otázky umí odpovědět jen někdo ze salonu, například na zvláštní přání k nehtové dekoraci nebo stížnost. Když zákazník klepne na „Talk to the owner“, dostanete upozornění a můžete odpovědět sami." },
        { note: "AI asistent vás zastupuje, když nejste k dispozici, ale nenahrazuje vás. Schránku otevírejte dál každý den, čtěte, co AI odpověděla, a převezměte rozhovor tam, kde zákazník potřebuje skutečného člověka.", kind: "warn", title: "Někdo to pořád musí číst" },
      ],
    },
    {
      id: "zapnete-upozorneni-a-pridejte-na-web-salonu-chat",
      title: "Zapněte upozornění a přidejte na web salonu chat",
      blocks: [
        { p: "Těsně pod částí AI je „Alerts when a customer wants you directly“. Stiskněte „Enable notifications on this device“ a telefon nebo tablet, který držíte v ruce, dostane push upozornění, navíc k e-mailu, když zákazník klepne na „Talk to the owner“. Upozornění se zapínají pro každé zařízení zvlášť, takže tlačítko stiskněte na zařízení, které máte u sebe." },
        { p: "Na téže stránce nastavení je část „Embed chat box“. Podle jejího popisu umožňuje zákazníkům chatovat s vámi přímo z vašeho webu, bez nutnosti účtu, a chat se objeví v této schránce. K tomu patří tlačítka „View page“ a „Copy link“ a také jedno pro získání vkládacího kódu. Pokud salon vlastní web ještě nemá, přečtěte si návod k [webu salonu zdarma](lesson:website-salon)." },
      ],
    },
    {
      id: "bezne-situace-pri-odpovidani-na-zpravy-zakazniku",
      title: "Běžné situace při odpovídání na zprávy zákazníků",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Zákazník se ptá, jestli máte volný termín, zatímco pracujete", "Klepněte na „Available“ nebo „Fully booked“, doplňte konkrétní čas a odešlete"],
              ["Zprávy přicházejí mimo otevírací dobu", "Zapněte AI asistenta, aby zákazníci hned dostali odpověď o službách a produktech"],
              ["AI uvede špatnou cenu", "Opravte cenu v nabídce služeb. AI odpovídá podle aktuálních služeb a produktů salonu"],
              ["Zákazník chce mluvit se skutečným člověkem", "Zákazník klepne na „Talk to the owner“. Dostanete upozornění a odpovíte sami"],
              ["Zprávy vám stále unikají", "Stiskněte „Enable notifications on this device“ na zařízení, které používáte každý den"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Jak odpovídat na zprávy zákazníků a zapnout chatbot pro salon ve VaraaAi",
    id: "jak-odpovidat-na-zpravy-zakazniku-a-zapnout-chatbot-pro-salo",
    after: "zpravy-zakazniku-v-jedne-schrance-salonu",
    lead: "Sedm kroků vede od schránky přes jeden rozhovor až k nastavení, v pořadí podle videa k lekci.",
    steps: [
      {
        name: "Otevřete „Zprávy“",
        text: "Na nástěnce podniku klepněte na „Zprávy“. Nahoře uvidíte počet konverzací, nepřečtených zpráv a zpráv, které čekají na vás. Podívejte se na ně jako první, abyste věděli, jestli na vás někdo čeká.",
        image: { src: shot("inbox-conversations-unread-waiting-for-you"), alt: "Dlaždice s čísly ve schránce orámované zlatě: 1 konverzace, 2 nepřečtené zprávy, 1 čekající na vás a 0 odpovědí AI za 30 dní" },
      },
      {
        name: "Filtrujte podle „Unread“ nebo „Waiting“",
        text: "Pod vyhledávacím polem klepněte na „Unread“ nebo „Waiting“, aby seznam ukazoval jen zákazníky, kteří vás potřebují. Až bude schránka plná konverzací, filtry vám zabrání přehlédnout někoho, kdo čeká.",
        image: { src: shot("filter-messages-unread-waiting"), alt: "Řada filtrů All, Unread, Waiting a AI answering orámovaná zlatě nad seznamem zákazníků ve schránce" },
      },
      {
        name: "Klepnutím na zákazníka otevřete konverzaci",
        text: "Klepněte na jméno zákazníka v seznamu. Konverzace se otevře se jménem zákazníka nahoře a zprávami pod ním. Než odpovíte, přečtěte si celou otázku.",
        image: { src: shot("tap-customer-to-open-conversation"), alt: "Seznam schránky s řádkem zákazníka Nam orámovaným zlatě, ukazujícím poslední zprávu o rezervaci v sobotu ve 14 hodin" },
      },
      {
        name: "Napište odpověď a stiskněte odeslat",
        text: "Napište odpověď do pole pro zprávu dole na obrazovce a stiskněte tlačítko odeslat vpravo. Odpovězte přesně na to, na co se zákazník ptal, a pokud se ptal na volné termíny, uveďte konkrétní čas.",
        image: { src: shot("type-reply-and-press-send"), alt: "Pole pro zprávu s odpovědí See you on Saturday at 2 pm a kulatým tlačítkem odeslat vedle něj, orámované zlatě" },
      },
      {
        name: "Použijte rychlou odpověď, ať to jde rychleji",
        text: "Těsně pod polem pro zprávu jsou „Welcome“, „How to book“, „Available“, „Fully booked“ a „Thank you“. Klepněte na jednu, upravte ji a odešlete. Stisknutím „Add reply“ vytvoříte vlastní pro věci, které píšete nejčastěji.",
      },
      {
        name: "Zaškrtněte „Enable AI assistant“",
        text: "Sjeďte dolů do „Message settings“ a zaškrtněte „Enable AI assistant“. Od té chvíle AI odpovídá zákazníkům, když nejste k dispozici, podle služeb a produktů salonu. Zákazníci mohou dál klepnout na „Talk to the owner“, když chtějí vás.",
        image: { src: shot("enable-ai-assistant-checkbox"), alt: "Zaškrtávací pole Enable AI assistant orámované zlatě pod částí AI assistant while you're away v Message settings" },
      },
      {
        name: "Stiskněte „Enable notifications on this device“",
        text: "Těsně pod tím stiskněte „Enable notifications on this device“. Zařízení vás pak upozorní, když s vámi chce zákazník mluvit přímo, takže vám zprávy neunikají, ani když je nástěnka zavřená.",
        image: { src: shot("enable-notifications-on-this-device"), alt: "Tlačítko Enable notifications on this device orámované zlatě, pod ním část Embed chat box a tlačítka View page a Copy link" },
      },
    ],
  },
  faq: [
    {
      q: "Z čeho vychází odpovědi AI asistenta VaraaAi?",
      a: "Odpovídá podle aktuálních služeb a produktů salonu. Udržujte správné názvy služeb, ceny a produkty, protože AI přesně opakuje to, co obsahuje stránka vašeho salonu.",
    },
    {
      q: "Jak se zákazník dostane ke skutečnému člověku, když je AI asistent zapnutý?",
      a: "Zákazník kdykoli klepne na „Talk to the owner“. Dostanete upozornění a můžete odpovědět sami.",
    },
    {
      q: "Jak zapnu automatické odpovědi chatbota pro salon na zprávy zákazníků?",
      a: "Otevřete „Zprávy“, sjeďte dolů do „Message settings“ a zaškrtněte „Enable AI assistant“. AI pak odpovídá zákazníkům, když nejste k dispozici.",
    },
    {
      q: "Mohu rychlou odpověď před odesláním upravit?",
      a: "Ano. Rychlé odpovědi jsou těsně pod polem pro zprávu a text můžete před odesláním upravit. Stisknutím „Add reply“ si můžete vytvořit i vlastní.",
    },
    {
      q: "Jak nejrychleji odpovědět na otázku „Máte volný termín?“",
      a: "Klepněte pod polem pro zprávu na rychlou odpověď „Available“, v případě potřeby doplňte konkrétní čas a odešlete. Pokud je tento čas obsazený, použijte „Fully booked“.",
    },
    {
      q: "Jak zajistím, aby mi žádná zpráva od zákazníka neunikla?",
      a: "V „Message settings“ stiskněte „Enable notifications on this device“ na zařízení, které používáte každý den. Ve schránce filtrujte podle „Unread“ nebo „Waiting“ a hned uvidíte, kdo čeká.",
    },
  ],
  related: ["khach-hang", "danh-gia-google", "dich-vu", "chat-voi-salon"],
};

export default article;
