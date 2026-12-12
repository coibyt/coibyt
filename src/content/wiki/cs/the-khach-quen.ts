import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-khach-quen/${name}.webp`;
const shot = (name: string) => `/wiki/the-khach-quen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "digitalni-vernostni-karta-pro-salon",
  lesson: "the-khach-quen",
  category: "marketing",
  title: "Digitální věrnostní karta pro salon zdarma: vytvořte QR kartu, dejte ji klientům a razítkujte každou návštěvu",
  metaTitle: "Digitální věrnostní karta pro salon zdarma s QR kódem",
  metaDescription:
    "Jak zdarma vytvořit QR věrnostní kartu pro salon: nastavte razítka a odměnu, pošlete kartu klientům e-mailem, razítkujte každou návštěvu a uplatněte odměnu.",
  keyword: "digitální věrnostní karta pro salon",
  keywords: [
    "digitální razítková karta",
    "věrnostní karta s QR kódem",
    "razítková karta pro stálé klienty",
    "věrnostní karta bez tisku",
    "věrnostní karta pro nehtové studio",
    "jak přimět klienty salonu, aby se vraceli",
    "věrnostní karta bez aplikace",
  ],
  excerpt: "Žádné papírové karty k tisku a žádná aplikace, kterou by si klienti museli instalovat. Zvolte razítka a odměnu, pošlete kartu e-mailem a při každé návštěvě stiskněte „Add 1 stamp“.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-dua-the-tich-diem-tren-dien-thoai-de-quet"),
    alt: "Žena s kaštanovými vlasy drží displej telefonu a mladý muž naproti ho skenuje svým telefonem v salonu s policemi s produkty",
  },
  takeaways: [
    "QR razítková karta od VaraaAi je **zdarma**: žádné papírové karty k tisku a klienti nemusejí instalovat aplikaci.",
    "Začněte nastavením karty: zvolte **„Stamps for a reward“** a napište **„Reward“**. Nastavení platí pro všechny karty, i pro ty, které už jste rozdali.",
    "Klienti s e-mailem dostanou kartu do schránky. Klienti bez e-mailu si prostě vyfotí QR kód na vaší obrazovce.",
    "Při každé návštěvě stiskněte **„Add 1 stamp“**. „Redeem reward“ stiskněte, až když klient odměnu skutečně uplatní.",
    "Pokud jste začali zkušební verzí, zadejte e-mail a stiskněte **„Save my salon“**, aby se karty neztratily při výměně telefonu nebo vymazání prohlížeče.",
  ],
  intro: [
    "Digitální věrnostní karta pro salon řeší problém, který zná každý majitel z papírových karet: klienti je nechávají doma a salon netuší, kdo kolik razítek má. Starý způsob byl balík vytištěných karet a razítko. Tento návod ukazuje ten druhý: razítkovou kartu s QR kódem, která žije v telefonu klienta a ve VaraaAi se vytvoří asi za třicet sekund.",
    "Návod vychází z lekce VaraaAi Academy „Bezplatná razítková karta za 30 sekund“. Na konci budete umět nastavit razítkovou kartu, dát první kartu klientovi, razítkovat ji při každé návštěvě a uplatnit odměnu, až je karta plná.",
  ],
  sections: [
    {
      id: "proc-razitkova-karta-vraci-klienty-do-vaseho-salonu",
      title: "Proč razítková karta vrací klienty do vašeho salonu",
      blocks: [
        { p: "Klient přijde jednou a už se nevrátí. Každý salon to zná. Obvykle nebylo nic špatně: příště, když potřeboval nehty, šel prostě tam, kam měl cestou. Razítková karta mu dává konkrétní důvod vybrat si znovu vás. Každá návštěva přinese razítko a dost razítek přinese odměnu." },
        { p: "Karta v telefonu odstraňuje obvyklé problémy papírových karet:" },
        {
          ul: [
            "**Není co tisknout.** Karta je stránka s QR kódem, hotová hned po vytvoření.",
            "**Klienti na ni nezapomenou.** Otevře se v telefonu rovnou z e-mailu, bez instalace aplikace.",
            "**Víte, kdo má kolik razítek.** Každá karta má svůj kód a je v seznamu salonu.",
          ],
        },
        { p: "Karta v tomto návodu je samostatný nástroj, který funguje i tehdy, když váš salon ještě nemá rezervační stránku VaraaAi. Salony, které už vedou rezervace v administraci VaraaAi, mají věrnostní program propojený s rezervacemi: viz návod [věrnostní program v administraci salonu](lesson:the-tich-diem)." },
      ],
    },
    {
      id: "nez-zacnete-zvolte-pocet-razitek-a-odmenu",
      title: "Než začnete: zvolte počet razítek a odměnu",
      blocks: [
        { p: "Razítková karta se skládá ze dvou rozhodnutí a oba stojí za to vyřešit, ještě než stránku otevřete." },
        { h3: "Razítka na odměnu" },
        { p: "Obrazovka umožňuje zvolit od 3 do 20 razítek. Video k lekci používá jako příklad 10. Počet přizpůsobte tomu, jak často vaši klienti chodí. U služby, kterou se lidé objednávají často, může mít karta víc razítek. U ošetření, na které klienti chodí jen občas, zvolte méně, jinak bude odměna příliš daleko, než aby stálo za to ji sbírat." },
        { img: { src: shot("stamps-for-a-reward"), alt: "Část Your stamp card s mřížkou Stamps for a reward od 3 do 20 ve zlatém rámečku a vybraným číslem 10", caption: "Zvolte mezi 3 a 20 razítky. Příklad z lekce je 10." } },
        { h3: "Odměna" },
        { p: "Pole „Reward“ je volný text. Příklad z lekce je „15% off your next visit“. Napište ji tak, aby klient na první pohled věděl, co dostane a kdy to může uplatnit. Vágní slib typu „milé překvapení“ nikoho nevrátí." },
        { note: "Nastavení karty platí pro všechny karty, i pro ty, které už jste rozdali. To se hodí, když chcete něco upravit, ale znamená to také, že změna počtu razítek zasáhne klienty, kteří jsou v polovině karty. Na začátku vybírejte pečlivě a měňte co nejméně.", kind: "warn", title: "Jedna změna platí pro všechny karty" },
      ],
    },
    {
      id: "vytvoreni-razitkove-karty-online-nejdriv-zkusebni-verze-nebo",
      title: "Vytvoření razítkové karty online: nejdřív zkušební verze, nebo rovnou s e-mailem",
      blocks: [
        { p: "Stránka bezplatných věrnostních karet má dva vstupy. Ani jeden nevyžaduje nastavit heslo." },
        {
          table: {
            head: ["Vstup", "Co uděláte", "Kdy se hodí"],
            rows: [
              ["Zkušební verze", "Stiskněte „Try it now“. Tlačítko uvádí, že není třeba e-mail", "Chcete se nejdřív porozhlédnout, s ukázkovou kartou na procvičení"],
              ["S e-mailem", "Zadejte „Salon name“ a „Your email“ a stiskněte „Create free cards“", "Rozhodli jste se to používat a chcete mít salon hned uložený"],
            ],
          },
        },
        { p: "Pokud vstoupíte přes zkušební verzi, salon ještě není uložen. Existuje jen v prohlížeči, který používáte, takže při změně zařízení nebo vymazání dat prohlížeče o karty svých klientů přijdete. Studio karet na to upozorní boxem s nadpisem „Your salon isn't saved yet“, s polem pro e-mail a tlačítkem „Save my salon“. Ve videu box také ukazuje, kolik zkušebních karet už jste rozdali, jako 0/3." },
        { note: "Chystáte-li se dát karty skutečným klientům, uložte salon se svým e-mailem dřív, než rozdáte první. Zkušební verze je na porozhlédnutí, ne na dlouhodobý provoz karty.", kind: "tip", title: "Uložte, než dáte skutečné karty" },
      ],
    },
    {
      id: "jak-vypada-qr-razitkova-karta-klienta",
      title: "Jak vypadá QR razítková karta klienta",
      blocks: [
        { p: "Jakmile klient dostane kartu, má vlastní stránku karty. Ukazuje název salonu, jméno klienta, QR kód, řadu razítek, kód karty a odměnu, kterou jste napsali. Pod kartou řádek říká, kolik razítek klientovi ještě chybí k odměně." },
        { img: { src: shot("customers-vip-card-qr-code"), alt: "Sytě růžová razítková karta VIP v telefonu s názvem salonu, jménem Anna (sample card), velkým QR kódem a řadou razítek, z nichž 3 z 10 jsou získána", caption: "Karta klienta: QR kód uprostřed a pod ním razítka." } },
        { p: "Klienti s e-mailem dostanou kartu do schránky a otevřou ji jedním klepnutím. Stránka karty také doporučuje udělat snímek obrazovky, aby se v salonu otevřela rychle. Klienti bez e-mailu kartu dostanou také: vyfotí si QR kód zobrazený na vaší obrazovce." },
        { p: "Klientům můžete poslat návod [věrnostní karta salonu](lesson:the-thanh-vien), psaný z jejich pohledu, aby pochopili, jak razítka sbírat a kartu používat." },
      ],
    },
    {
      id: "razitkovani-karet-stalych-klientu-a-uplatneni-odmeny",
      title: "Razítkování karet stálých klientů a uplatnění odměny",
      blocks: [
        { p: "Dvě tlačítka na kartě dělají dvě různé věci a jejich záměna je nejčastější chyba nových zaměstnanců:" },
        {
          table: {
            head: ["Tlačítko", "Kdy ho stisknout", "Co se stane"],
            rows: [
              ["„Add 1 stamp“", "Při každé návštěvě", "Karta dostane další razítko. Klient s e-mailem se to dozví automaticky"],
              ["„Redeem reward“", "Když je karta plná a klient odměnu uplatňuje", "Karta začíná nové kolo"],
            ],
          },
        },
        { p: "Razítko spojte s pevným okamžikem, například s placením. Jakmile je to součást placení, zaměstnanci na to zřídka zapomenou a klienti si zvyknou podávat telefon." },
        { p: "Část „Scan a card at a visit“ najde kartu dvěma způsoby: naskenujete QR kód fotoaparátem, nebo zadáte kód karty do pole. Ve videu je na obrazovce také upozornění pro prohlížeče, které nemohou skenovat přímo na stránce. V takovém případě otevřete fotoaparát telefonu, zamiřte na QR kód a na stránce karty klienta se zobrazí tlačítko „Add 1 stamp“." },
        { img: { src: shot("customers-list-search-cards"), alt: "Karta Customers ve studiu karet s vyhledávacím polem pro jméno, e-mail nebo kód karty a ukázkovou kartou s tlačítkem Add 1 stamp ve zlatém rámečku", caption: "„Customers“ uvádí všechny karty, které jste rozdali. Hledat můžete podle jména, e-mailu nebo kódu karty." } },
        { p: "V části „Customers“ uvidíte všechny své karty, můžete je vyhledávat podle jména, e-mailu nebo kódu karty a razítko lze přidat i přímo ze seznamu." },
      ],
    },
    {
      id: "jakmile-ma-vas-salon-razitkovou-kartu",
      title: "Jakmile má váš salon razítkovou kartu",
      blocks: [
        { p: "Karta funguje, jen když o ní klienti vědí. Nabídněte ji při první návštěvě a první razítko přidejte před jejich očima. Karta, která už má jedno razítko, působí jako něco, co klient začal." },
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Klient nemá e-mail", "Kartu přesto dejte. Klient si vyfotí QR kód na obrazovce"],
              ["Klient zapomněl telefon nebo kartu nemůže otevřít", "Zadejte kód karty do vyhledávacího pole, nebo hledejte jeho jméno v části „Customers“"],
              ["Klient smazal e-mail s kartou", "Najděte ho v části „Customers“ a pošlete kartu znovu"],
              ["Někdo stiskl „Redeem reward“ místo „Add 1 stamp“", "Řekněte zaměstnancům, že „Redeem reward“ je jen pro případ, kdy klient odměnu skutečně uplatňuje"],
              ["Rozdali jste karty během zkušební verze", "Zadejte hned e-mail a stiskněte „Save my salon“, aby se karty uchovaly"],
            ],
          },
        },
        { p: "Až budou mít vaši stálí klienti karty, dalším krokem je přimět je, aby přiváděli nové. Návod [doporučení klientů](lesson:khach-dan-khach) vysvětluje odkaz s pozvánkou, který je součástí věrnostní karty v administraci salonu." },
        { p: "Studio karet odkazuje také na plnou verzi VaraaAi pro salony s online rezervací a připomínkami. Podle textu na obrazovce se karty a razítka klientů přenesou automaticky, když se zaregistrujete se stejným e-mailem. Registraci popisuje návod [registrace a aktivace salonu](lesson:dang-ky-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Jak vytvořit digitální věrnostní kartu pro svůj salon zdarma ve VaraaAi",
    id: "jak-vytvorit-digitalni-vernostni-kartu-pro-svuj-salon-zdarma",
    after: "nez-zacnete-zvolte-pocet-razitek-a-odmenu",
    lead: "Devět kroků sleduje video k lekci v pořadí. Všechno zvládnete v telefonu u recepce.",
    steps: [
      {
        name: "Otevřete stránku bezplatných věrnostních karet",
        text: "Otevřete varaaai.com, sjeďte na konec stránky a stiskněte „Free loyalty cards“ v odkazech pro firmy. Můžete také přejít rovnou na [stránku bezplatné razítkové karty](/loyalty-lite).",
        image: { src: shot("free-loyalty-cards-link-in-footer"), alt: "Spodní část úvodní stránky VaraaAi v telefonu s odkazem Free loyalty cards ve zlatém rámečku ve skupině Business" },
      },
      {
        name: "Zvolte, jak začít",
        text: "Stiskněte „Try it now“ a rovnou se dostanete do studia karet s ukázkovou kartou, bez e-mailu. Nebo zadejte „Salon name“ a „Your email“ a stiskněte „Create free cards“. Žádný způsob nevyžaduje heslo.",
        image: { src: shot("try-it-now-or-create-free-cards"), alt: "Okno Welcome to VaraaAi s růžovým tlačítkem Try it now ve zlatém rámečku a pod ním možností vytvořit karty s e-mailem" },
      },
      {
        name: "Zvolte „Stamps for a reward“",
        text: "Ve studiu karet najděte „Your stamp card“. Klepněte na číslo pod „Stamps for a reward“, například 10. Tolik návštěv klient potřebuje k získání odměny.",
      },
      {
        name: "Napište „Reward“ a stiskněte „Save“",
        text: "Odměnu napište do pole „Reward“, například „15% off your next visit“, a stiskněte „Save“. Nastavení platí pro všechny karty, i pro ty, které už jste rozdali, takže odměnu formulujte jasně od začátku.",
        image: { src: shot("reward-and-save"), alt: "Pole Reward s textem 15% off your next visit, pod ním růžové tlačítko Save a níže karty Customers, Guide a Profile" },
      },
      {
        name: "Dejte klientovi kartu",
        text: "V části „Give a customer a card“ zadejte „Customer's name“ a „Customer's email“. S vyplněným e-mailem tlačítko pošle kartu rovnou do schránky klienta. Je-li e-mail prázdný, tlačítko zní „Create card“: kartu můžete vytvořit i tak a klient si QR kód vyfotí na obrazovce.",
        image: { src: shot("give-a-customer-a-card"), alt: "Část Give a customer a card s poli Customer's name a Customer's email ve zlatém rámečku a pod nimi tlačítko Create card" },
      },
      {
        name: "Naskenujte kartu, když klient přijde",
        text: "Při každé návštěvě přejděte na „Scan a card at a visit“, otevřete fotoaparát telefonu a zamiřte na QR kód na kartě klienta. Pokud se kód nenačte, zadejte kód karty do pole.",
        image: { src: shot("scan-a-card-at-a-visit"), alt: "Část Scan a card at a visit ve zlatém rámečku s upozorněním na skenování fotoaparátem telefonu a polem pro kód karty pod ním" },
      },
      {
        name: "Stiskněte „Add 1 stamp“",
        text: "Otevře se karta klienta. V boxu „For the salon“ stiskněte „Add 1 stamp“. Karta dostane další razítko a klient s e-mailem se o novém razítku dozví automaticky.",
        image: { src: shot("add-1-stamp-for-the-salon"), alt: "Spodní část karty klienta s tlačítkem Add 1 stamp ve zlatém rámečku v boxu For the salon a pod ním řádek 7 more stamps to your reward" },
      },
      {
        name: "Když klient odměnu uplatní, stiskněte „Redeem reward“",
        text: "Poslední razítko na kartě je hvězda. Když ho klient získá, má nárok na odměnu uvedenou na kartě. Když ji uplatní, stiskněte „Redeem reward“. Karta začne nové kolo a klient sbírá znovu od začátku.",
      },
      {
        name: "Zadejte e-mail a stiskněte „Save my salon“",
        text: "Pokud jste začali přes „Try it now“, salon ještě není uložen. Zadejte svůj e-mail do boxu „Your salon isn't saved yet“ a stiskněte „Save my salon“, abyste při výměně telefonu nebo vymazání prohlížeče o karty svých klientů nepřišli.",
        image: { src: shot("save-my-salon"), alt: "Box Your salon isn't saved yet s názvem salonu, polem pro e-mail a růžovým tlačítkem Save my salon ve zlatém rámečku" },
      },
    ],
  },
  faq: [
    {
      q: "Stojí digitální věrnostní karta pro salon ve VaraaAi něco?",
      a: "Ne. QR razítkovou kartu si vytvoříte zdarma. Netisknete papírové karty a klienti nemusejí instalovat aplikaci, protože se karta otevře v telefonu rovnou z e-mailu.",
    },
    {
      q: "Jak získá razítkovou kartu klient bez e-mailu?",
      a: "Karta se vytvoří i tak. Klient si prostě vyfotí QR kód zobrazený na vaší obrazovce a při každé návštěvě ukáže ten obrázek, aby ho salon mohl naskenovat.",
    },
    {
      q: "Které tlačítko stisknout při každé návštěvě?",
      a: "Stiskněte „Add 1 stamp“. „Redeem reward“ je jen pro případ, kdy je karta plná a klient odměnu uplatňuje. Po uplatnění začne karta nové kolo.",
    },
    {
      q: "Kolik razítek by měla mít razítková karta salonu?",
      a: "Obrazovka umožňuje zvolit od 3 do 20 razítek a příklad z lekce je 10. Přizpůsobte to tomu, jak často klienti chodí: u ošetření, na které se lidé objednávají jen občas, zvolte méně razítek, aby odměna nepůsobila příliš daleko.",
    },
    {
      q: "Proč musím po zkušební verzi stisknout „Save my salon“?",
      a: "Zkušební salon žije jen v prohlížeči, který používáte, dokud ho neuložíte s e-mailem. Pokud ho neuložíte, můžete při výměně telefonu nebo vymazání prohlížeče o karty svých klientů přijít.",
    },
    {
      q: "Změní se i už rozdané karty, když změním razítka nebo odměnu?",
      a: "Ano. Nastavení v části „Your stamp card“ platí pro všechny karty, i pro ty, které už jste rozdali. Proto se vyplatí počet razítek a odměnu na začátku zvolit pečlivě.",
    },
  ],
  related: ["the-tich-diem", "khach-dan-khach", "the-qua-tang-salon", "the-thanh-vien"],
};

export default article;
