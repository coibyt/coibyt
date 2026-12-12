import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/kho-hang/${name}.webp`;
const shot = (name: string) => `/wiki/kho-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "evidence-zasob-v-salonu",
  lesson: "kho-hang",
  category: "salon",
  title: "Evidence zásob v salonu v telefonu: naskenujte příjem, naskenujte výdej a vytiskněte nákupní seznam",
  metaTitle: "Evidence zásob v salonu: příjem, výdej a co nakoupit",
  metaDescription:
    "Jak sledovat zásoby salonu s VaraaAi: přidejte položky, nastavte minima, skenujte příjem a výdej telefonem, udělejte inventuru a vytiskněte nákupní seznam.",
  keyword: "evidence zásob v salonu",
  keywords: [
    "zásoby nehtového salonu",
    "sledování spotřebního materiálu salonu",
    "evidence gel laků na skladě",
    "co je minimální zásoba",
    "skenování čárových kódů telefonem",
    "nákupní seznam materiálu pro salon",
    "měsíční inventura v salonu",
  ],
  excerpt: "Vězte, co salon má, ve které skříňce to je a co nakoupit, a to vše z telefonu: naskenujte, když zboží přijde, naskenujte, když ho vezmete, a na konci měsíce spočítejte.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("salon-toc-dong-khach-can-quan-ly-vat-tu"),
    alt: "Velký kadeřnický salon s vysokými stropy a obloukovými okny, kde několik kadeřnic pracuje s klientkami sedícími v řadě křesel před zrcadly",
  },
  takeaways: [
    "**„Minimum“** je nejdůležitější číslo u každé položky: když množství klesne na něj, položka se sama dostane na nákupní seznam.",
    "Když zboží přijde, stiskněte **„Scan in“**; když něco vezmete k použití, stiskněte **„Scan out“**. Když se skenování nehodí, použijte „+1“ nebo „−1“.",
    "U něčeho nového, co ještě není na skladě, **vyfoťte produkt**: umělá inteligence přečte název, značku a barvu a vy zadáte jen množství.",
    "Na konci měsíce spočítejte, co je ve skříňce, zadejte to do „Count“ a stiskněte **„Update the count“**.",
    "Karta **„To buy“** shromažďuje všechno, co dosáhlo minima, s odhadem nákladů, připravené ke zkopírování nebo vytištění.",
  ],
  intro: [
    "Evidence zásob v salonu většinou napadne majitele v nejhorší chvíli: uprostřed ošetření zjistí, že došel gel lak nebo odlakovač. Většina salonů dodnes sleduje materiál v hlavě jednoho člověka a ten nemůže počítat skříňky, zatímco se věnuje klientům.",
    "Tento návod vychází z lekce VaraaAi Academy „Inventory: scan in, scan out“. V telefonu nastavíte zásoby salonu, každé položce dáte minimální množství, příjem a výdej zaznamenáte skenováním a před každou cestou k dodavateli dostanete nákupní seznam.",
  ],
  sections: [
    {
      id: "proc-nehtove-a-kadernicke-salony-potrebuji-evidenci-zasob",
      title: "Proč nehtové a kadeřnické salony potřebují evidenci zásob",
      blocks: [
        { p: "Nehtový salon spotřebuje spoustu drobností: gel laky ve všech odstínech, báze, top coat, odlakovač, vatové tampony, fólie. Kadeřnické salony a spa na tom jsou stejně s barvami, šampony a voskem. Každá položka je levná, ale jedna chybějící znamená odmítnout službu nebo změnit barvu, kterou si klient vybral." },
        { p: "Bez evidence se obvykle stanou tři věci. Oblíbená položka dojde a nikdo to neřekne. Jiná se koupí dvakrát, protože si nikdo nebyl jistý, zda ještě nějaká zbyla. A lahvičky leží vzadu v šuplíku, dokud se nenajdou po datu expirace." },
        { p: "Sklad ve VaraaAi odpovídá na tři otázky: co salon má, kde to je uloženo a co nakoupit, a to vše z telefonu. Nahoře na stránce „Stock“ jsou čtyři dlaždice: „Items“, „Running low“, „Out of stock“ a „Taken in 7 days“. Pod nimi je hodnota zásob." },
        { img: { src: shot("your-salons-supplies-items-running-low"), alt: "Obrazovka Your salon's supplies se čtyřmi dlaždicemi Items, Running low, Out of stock a Taken in 7 days ve zlatém rámečku a pod nimi hodnotou zásob (anglické zobrazení)", caption: "Čtyři dlaždice nahoře ve „Stock“. „Running low“ a „Out of stock“ jsou dvě, které je dobré kontrolovat každé ráno." } },
        { note: "Sklad je pro věci, které salon používá při práci. Výrobky, které prodáváte klientům domů, jsou uvedeny jinde; viz návod na [prodej produktů a správu objednávek](lesson:san-pham-don-hang).", kind: "info", title: "Spotřební materiál, ne prodejní zboží" },
      ],
    },
    {
      id: "co-si-pripravit-pred-nastavenim-zasob-v-telefonu",
      title: "Co si připravit před nastavením zásob v telefonu",
      blocks: [
        {
          ul: [
            "**Telefon s fotoaparátem**, protože příjem i výdej zboží se dělá skenováním.",
            "**Seznam materiálu podle druhu.** Projděte skříňky a zapište si ho, například gel laky, klasické laky, tekutiny.",
            "**Jednotku počítání pro každou položku.** Ve videu se gel laky počítají v lahvičkách. Vyberte jednotky, kterým celý tým rozumí stejně.",
            "**Minimum pro každou položku**, tedy kolik jí zbývá, když je čas dokoupit.",
            "**Názvy skříněk a polic**, pokud chcete zaznamenávat i to, kde se věci uchovávají.",
          ],
        },
        { p: "Celé zásoby nemusíte zadat najednou. Začněte položkami, jejichž nedostatek by zastavil práci, a zbytek přidávejte postupně s novými dodávkami." },
      ],
    },
    {
      id: "co-je-minimalni-zasoba-a-jak-vysoko-ji-nastavit",
      title: "Co je minimální zásoba a jak vysoko ji nastavit",
      blocks: [
        { p: "Minimum je varovná čára položky. Poznámka těsně pod polem „Minimum“ to říká jasně: při tomto množství nebo pod ním se položka dostane na nákupní seznam. Díky tomu dokoupíte, než dojde, ne až stylistka otevře skříňku a najde prázdnou polici." },
        { img: { src: shot("set-minimum-level-for-item"), alt: "Formulář nové položky s Counted in nastaveným na bottles a polem Minimum s hodnotou 2 ve zlatém rámečku, s poznámkou At or below this it goes on the shopping list (anglické zobrazení)", caption: "Příklad z videa: odstín gel laku počítaný v lahvičkách s minimem 2." } },
        { p: "Lekce neuvádí jedno číslo, protože každá položka je jiná. Praktický způsob úvahy: kolik kusů této položky salon spotřebuje mezi objednávkou a příchodem dodávky? Minimum má tu dobu čekání pokrýt." },
        {
          table: {
            head: ["Druh materiálu", "Návrh minima"],
            rows: [
              ["Používá se každý den, například báze, top coat, odlakovač", "Nastavte vyšší, protože když dojde, zastaví se celý salon"],
              ["Odstíny, které si vybírá málo klientů", "Nastavte nízké, aby lahvičky neležely, dokud neexpirují"],
              ["Těžko sehnatelné, objednávané z dálky", "Nastavte tak, aby pokrylo celou dobu dodání"],
            ],
          },
        },
        { p: "Tabulka je návrh tohoto návodu, ne pravidlo softwaru. Po měsíci nebo dvou uvidíte, které položky se na kartě „To buy“ objeví příliš pozdě, a zvýšíte jim minimum." },
      ],
    },
    {
      id: "naskenovat-carovy-kod-vyfotit-nebo-klepnout-co-kdy-pouzit",
      title: "Naskenovat čárový kód, vyfotit, nebo klepnout: co kdy použít",
      blocks: [
        { p: "Zásoby jsou přesné, jen když se zaznamená každý příjem i výdej. Proto existuje několik způsobů zápisu, aby vždy byl nějaký dost rychlý." },
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Přijde dodávka, položka už na skladě je", "Stiskněte „Scan in“ a přidržte čárový kód produktu před fotoaparátem"],
              ["Přijde dodávka, položka je nová", "Vyfoťte produkt. Umělá inteligence přečte název, značku a barvu a vy doplníte množství"],
              ["Vezmete lahvičku k použití", "Stiskněte „Scan out“ a naskenujte kód"],
              ["Máte zaneprázdněné ruce a skenování se nehodí", "Klepněte na položku v seznamu a pak na „−1“ nebo „+1“"],
              ["Produkt nemá čárový kód", "Vytiskněte pro něj QR štítek v části „Cupboards & labels“ a nalepte ho"],
            ],
          },
        },
        { note: "Po vyfocení nové položky si před uložením přečtěte název, značku a barvu. Blízké odstíny se snadno zaměňují a špatný název pak položku provází do všech dalších seznamů.", kind: "tip", title: "Zkontrolujte po vyfocení" },
      ],
    },
    {
      id: "mesicni-inventura-skrinky-a-data-expirace",
      title: "Měsíční inventura, skříňky a data expirace",
      blocks: [
        { p: "Ať tým skenuje sebepečlivěji, číslo na obrazovce a lahvičky ve skříňce se postupně rozcházejí: lahvička se rozlije, sken se zapomene. Inventura je chvíle, kdy to opravíte. Lekce doporučuje dělat ji na konci měsíce: spočítejte, co skutečně je ve skříňce, zadejte číslo do „Count“ a stiskněte „Update the count“." },
        { p: "Na téže obrazovce můžete u každé položky zaznamenat, ve které skříňce je „Kept in“, a datum expirace. Umístění umožní novému členu týmu věci najít bez ptaní. Datum expirace umožní spotřebovat lahvičky, kterým expirace blízko, a vyřadit ty prošlé, místo abyste to zjistili uprostřed ošetření." },
        { img: { src: shot("cupboards-and-qr-labels"), alt: "Záložka Cupboards & labels s částí This branch's cupboards, polem pro pojmenování skříňky, tlačítkem Add a tlačítky Print cupboard QR labels a Print QR labels for items without a barcode ve zlatém rámečku (anglické zobrazení)", caption: "Záložka „Cupboards & labels“: vytvořte skříňky a police a vytiskněte QR štítky, které na ně nalepíte." } },
        { p: "Záložka „Cupboards & labels“ je místo, kde vytváříte skříňky a police a tisknete pro ně QR štítky. Při příjmu zboží nejdřív naskenujte štítek skříňky a položky se do ní automaticky zařadí. To je mnohem rychlejší než vybírat umístění u každé položky." },
      ],
    },
    {
      id: "nakupni-seznam-materialu-a-historie-prijmu-a-vydeju",
      title: "Nákupní seznam materiálu a historie příjmů a výdejů",
      blocks: [
        { p: "Karta „To buy“ shromažďuje všechno, co je na minimu nebo pod ním. Každý řádek ukazuje, kolik zbývá, minimum a doporučené množství k nákupu. Nahoře v seznamu je odhad nákladů, takže víte přibližně, kolik vás tato cesta k dodavateli bude stát." },
        { p: "Odtud jsou dvě tlačítka. „Copy the list“ se hodí pro objednávku u dodavatele zprávou nebo e-mailem. „Print the list“ se hodí, když si zboží vyzvedáváte osobně a chcete papír, na kterém budete řádek po řádku odškrtávat." },
        { img: { src: shot("stock-history-who-took-what"), alt: "Záložka History skladu s uvedenými dvěma inventurami gel laku nude pink a wine red, s datem a časem, jménem osoby a změnou množství (anglické zobrazení)", caption: "Záložka „History“ zaznamenává každou změnu: která položka, kdy, kdo a o kolik." } },
        { p: "Záložka „History“ zaznamenává, kdo zásoby přidal nebo odebral, a kdy. Není tu proto, aby sledovala vaše zaměstnance. Její hodnota je v tom, že když číslo nesedí, můžete dohledat, co se stalo, místo abyste hádali." },
        { p: "Zásoby fungují jen tehdy, když celý salon sdílí jeden zvyk: kdo něco vezme, naskenuje to. Řekněte to jasně, když [přidáváte personál](lesson:nhan-vien), a pokud salon už používá [týmové nástroje](lesson:tien-ich-nhom), zveřejněte oznámení nebo krátké školení o skenování. Salony s více provozovnami by si měly přečíst i návod na [více poboček](lesson:chi-nhanh), protože sklad ukazuje, co má která pobočka." },
      ],
    },
  ],
  howTo: {
    title: "Jak vést evidenci zásob v salonu ve VaraaAi",
    id: "jak-vest-evidenci-zasob-v-salonu-ve-varaaai",
    after: "co-si-pripravit-pred-nastavenim-zasob-v-telefonu",
    lead: "Sedm kroků následuje pořadí videa k lekci: nastavit zásoby, zaznamenat příjem, zaznamenat výdej, spočítat a jít nakupovat.",
    steps: [
      {
        name: "Otevřete „Stock“",
        text: "Na nástěnce podniku klepněte na „Stock“. Nahoře jsou počet položek, co docházejí, co došlo a hodnota zásob. Než ve skladu uděláte cokoli jiného, podívejte se na tato čísla.",
      },
      {
        name: "Stiskněte „Add an item“ a vyplňte ji",
        text: "Stiskněte „Add an item“, vyplňte název, barvu nebo odstín, značku, druh, v čem se počítá a „Minimum“ a stiskněte „Save“. Do pole odstínu uveďte kód barvy, protože u gel laku samotný název barvy k rozlišení odstínů nestačí.",
      },
      {
        name: "Přijde zboží: stiskněte „Scan in“",
        text: "Když přijde dodávka, stiskněte „Scan in“ a přidržte čárový kód produktu před fotoaparátem. Skenujte hned po otevření krabice, než věci uložíte do skříňky. Necháte-li to na konec dne, něco se vynechá.",
        image: { src: shot("scan-in-and-scan-out-buttons"), alt: "Stránka Stock se zeleným tlačítkem Scan in ve zlatém rámečku, vedle něj růžovým tlačítkem Scan out a pod nimi tlačítkem Add an item (anglické zobrazení)" },
      },
      {
        name: "Něco nového: vyfoťte produkt",
        text: "Pokud položka, která přišla, ještě není na skladě, stiskněte „Take a photo of the product“. Umělá inteligence přečte název, značku a barvu a vy zadáte jen množství. Obrazovka skenování má také pole pro ruční zadání čárového kódu, když se fotoaparát neotevře.",
        image: { src: shot("scan-barcode-or-take-photo"), alt: "Obrazovka skenování se záložkami Scan in, Scan out a Count, rámečkem fotoaparátu ve zlatém rámečku a pod ním tlačítkem Take a photo of the product (anglické zobrazení)" },
      },
      {
        name: "Výdej zboží: „Scan out“ nebo „−1“",
        text: "Pokaždé, když něco vezmete k použití, stiskněte „Scan out“ a naskenujte kód. Když se skenování nehodí, klepněte na položku v seznamu a pak na „−1“. Klepněte na „+1“, když vrátíte něco nepoužitého.",
        image: { src: shot("plus-one-minus-one-buttons"), alt: "Obrazovka gel laku wine red se 6 zbývajícími lahvičkami a minimem 2, s tlačítky −1 a +1 ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Spočítejte a stiskněte „Update the count“",
        text: "Klepněte na položku, spočítejte, co skutečně je ve skříňce, zadejte to do „Count“ a stiskněte „Update the count“. Hned pod tím můžete zaznamenat, ve které skříňce je uložena, a datum expirace.",
        image: { src: shot("count-and-update-the-count"), alt: "Část Count s číslem 6 a tlačítkem Update the count ve zlatém rámečku a pod ní pole Kept in a Expiry date (if any) (anglické zobrazení)" },
      },
      {
        name: "Než pojedete k dodavateli, otevřete „To buy“",
        text: "Otevřete kartu „To buy“ a uvidíte všechno, co dosáhlo minima, s odhadem nákladů. Stiskněte „Copy the list“ nebo „Print the list“ a můžete vyrazit. Až zboží přijde, vraťte se ke kroku příjmu.",
        image: { src: shot("to-buy-shopping-list"), alt: "Karta To buy se seznamem Shopping list, odhadem nákladů 30,00 € a tlačítky Copy the list a Print the list ve zlatém rámečku, pod nimi dvě položky k nákupu (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "K čemu slouží minimální zásoba při evidenci zásob v salonu?",
      a: "Je to hladina, která říká, že je čas dokoupit. Když množství položky klesne na minimum, sama se dostane na nákupní seznam, takže doplníte zásoby dřív, než dojdou.",
    },
    {
      q: "Jak nejrychleji přidám do skladu něco nového?",
      a: "Stiskněte „Scan in“ a vyberte „Take a photo of the product“. Umělá inteligence přečte název, značku a barvu produktu a vy zadáte jen množství.",
    },
    {
      q: "Co když se mi při výdeji zboží nehodí skenování čárového kódu?",
      a: "Klepněte na položku v seznamu a potom na „−1“, když jeden kus vezmete, nebo na „+1“, když jeden přidáte. Množství se aktualizuje bez přidržování čárového kódu před fotoaparátem.",
    },
    {
      q: "Kde zjistím, jaký materiál je třeba nakoupit?",
      a: "Na kartě „To buy“ na stránce „Stock“. Shromažďuje položky, které dosáhly minima, s odhadem nákladů. Stiskněte „Copy the list“ nebo „Print the list“ a vezměte si ho s sebou.",
    },
    {
      q: "Jak často má salon dělat inventuru?",
      a: "Lekce doporučuje konec každého měsíce. Spočítejte, co je ve skříňce, zadejte číslo u každé položky do „Count“ a stiskněte „Update the count“.",
    },
    {
      q: "Mohu vidět, kdo něco ze skladu vzal?",
      a: "Ano. Záložka „History“ zaznamenává, kdo zásoby přidal nebo odebral, a kdy. Když množství nesedí, podívejte se na tuto záložku, odkud změna přišla.",
    },
    {
      q: "K čemu jsou QR štítky na skříňky?",
      a: "V části „Cupboards & labels“ vytváříte skříňky a police a tisknete QR štítky, které na ně nalepíte. Při příjmu zboží nejdřív naskenujte štítek skříňky a položky se do ní zařadí, takže všichni vědí, kde je co uloženo.",
    },
  ],
  related: ["chi-nhanh", "tong-quan", "san-pham-don-hang", "nhan-vien"],
};

export default article;
