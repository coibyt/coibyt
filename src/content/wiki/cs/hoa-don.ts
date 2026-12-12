import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hoa-don/${name}.webp`;
const shot = (name: string) => `/wiki/hoa-don/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "faktura-ze-salonu-pres-qr-kod",
  lesson: "hoa-don",
  category: "booking",
  title: "Faktura ze salonu přes QR kód: doklad v telefonu u přepážky nebo e-mailem",
  metaTitle: "Faktura ze salonu přes QR kód: doklad rovnou v telefonu",
  metaDescription:
    "Jak získat fakturu ze salonu přes QR kód: naskenujte kód na obrazovce salonu, přečtěte si služby, DPH a celkovou částku, uložte odkaz nebo ji dostaňte e-mailem.",
  keyword: "faktura ze salonu přes qr kód",
  keywords: [
    "elektronická účtenka ze salonu",
    "naskenovat QR kód a získat doklad",
    "faktura za kosmetické služby na firmu",
    "poslat fakturu ze salonu e-mailem",
    "uložit účtenku z kadeřnictví",
    "elektronická faktura ze salonu",
  ],
  excerpt: "Naskenujte při placení QR kód na obrazovce salonu a faktura se otevře v telefonu. Nejste u přepážky? Požádejte obsluhu, aby ji poslala e-mailem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-thanh-toan-tai-quay-salon-va-nhan-hoa-don-tren-dien-thoai"),
    alt: "Žena s telefonem v ruce stojí u přepážky salonu naproti usmívající se blonďaté recepční, na pultu je platební terminál",
  },
  takeaways: [
    "Když platíte u přepážky, požádejte obsluhu, aby na obrazovce salonu stiskla **„Show QR code“**.",
    "Otevřete fotoaparát telefonu a kód naskenujte: faktura se hned otevře v prohlížeči.",
    "Faktura obsahuje název salonu, číslo faktury, datum a čas, služby, daň, celkovou částku a způsob platby.",
    "**Pořiďte snímek obrazovky** nebo **uložte odkaz**, abyste se k ní mohli kdykoli vrátit.",
    "Nejste u přepážky? Požádejte obsluhu, aby fakturu poslala e-mailem, a potom klepněte na odkaz v e-mailu.",
  ],
  intro: [
    "Papírová účtenka z kosmetické návštěvy obvykle pár dní leží v kapse kabátu a pak zmizí, právě když ji potřebujete ke kontrole výdajů nebo k odeslání do firmy. V salonech, které používají VaraaAi, dostanete fakturu ze salonu přes QR kód: jedno naskenování u přepážky a faktura je v telefonu.",
    "Tento návod vychází z lekce VaraaAi Academy „Open your invoice with a QR code“. Dozvíte se, které tlačítko obsluha stiskne, jak kód naskenovat, co jednotlivé části faktury říkají, jak ji uchovat, abyste ji později našli, a co dělat, když u přepážky nejste.",
  ],
  sections: [
    {
      id: "k-cemu-je-faktura-v-telefonu-dobra",
      title: "K čemu je faktura v telefonu dobrá",
      blocks: [
        { p: "Lekce uvádí dva důvody, proč si zákazníci chtějí fakturu ponechat: aby ji mohli později zkontrolovat a aby ji mohli poslat do firmy. První zná každý, kdo sleduje své výdaje: co jste měli naposledy udělané, kolik to stálo a jak jste platili. Druhý se týká lidí, jejichž zaměstnavatel část nákladů hradí a potřebuje k tomu doklad." },
        { p: "Obojí je snazší, když je faktura odkaz, a ne útržek papíru. Odkaz se nepomačká ani nevybledne a poslat ho dál trvá pár vteřin." },
        { note: "Ke zobrazení faktury žádnou zvláštní aplikaci nepotřebujete. V lekci kód naskenuje fotoaparát telefonu a faktura se otevře v prohlížeči.", kind: "info", title: "Co potřebujete" },
      ],
    },
    {
      id: "jak-cist-fakturu-co-ktera-cast-rika",
      title: "Jak číst fakturu: co která část říká",
      blocks: [
        { p: "Faktura se čte shora dolů: kdo prodal, komu, co a za kolik. Tabulka vychází z ukázkové faktury ve videu k lekci." },
        {
          table: {
            head: ["Část faktury", "Co ukazuje"],
            rows: [
              ["Název salonu", "Název a adresu místa, kde jste ošetření absolvovali"],
              ["Číslo faktury, datum a čas", "Vlastní označení faktury a kdy byla vystavena. Uveďte je, když se salonu ptáte na platbu"],
              ["QR kód „Scan to view this invoice“", "Kód, který tutéž fakturu později znovu otevře"],
              ["Služby", "Každou službu, kterou jste měli, s množstvím, jednotkovou cenou a celkem"],
              ["Daň a celkem", "Mezisoučet, DPH a celkovou zaplacenou částku"],
              ["Způsob platby", "Jak jste platili, například hotově"],
            ],
          },
        },
        { img: { src: shot("vat-total-and-payment-method"), alt: "Konec faktury na telefonu zvýrazněný zlatou barvou s mezisoučtem, DPH 20 %, celkovou částkou a způsobem platby Cash (anglické zobrazení)", caption: "Daň, celková částka a způsob platby jsou na konci faktury." } },
        { p: "Fakturu si projděte ještě u přepážky. Když chybí služba nebo se částka liší od toho, co jste právě zaplatili, vyřeší se to tehdy mnohem snáz než o pár dní později." },
      ],
    },
    {
      id: "naskenovat-u-prepazky-nebo-dostat-fakturu-e-mailem",
      title: "Naskenovat u přepážky, nebo dostat fakturu e-mailem",
      blocks: [
        { p: "Faktura k vám může dorazit dvěma způsoby a oba vedou na stejnou stránku s fakturou." },
        {
          table: {
            head: ["Jak", "Co uděláte", "Hodí se, když"],
            rows: [
              ["Naskenovat QR kód u přepážky", "Požádáte obsluhu, aby stiskla „Show QR code“, a naskenujete ho fotoaparátem telefonu", "Jste u přepážky a máte telefon v ruce"],
              ["E-mailem", "Požádáte obsluhu, aby fakturu poslala e-mailem, otevřete e-mail a klepnete na odkaz", "Už jste odešli, máte vybitý telefon, nebo za vás platil někdo jiný"],
            ],
          },
        },
        { note: "Když žádáte o fakturu e-mailem, adresu obsluze pomalu hláskujte a požádejte ji, aby ji přečetla zpět. Jediný chybný znak a faktura zabloudí.", kind: "tip", title: "Hláskujte e-mail jasně" },
      ],
    },
    {
      id: "jak-fakturu-ulozit-abyste-ji-znovu-nasli",
      title: "Jak fakturu uložit, abyste ji znovu našli",
      blocks: [
        { p: "Lekce doporučuje dva způsoby uložení: snímek obrazovky, nebo uložení odkazu. Každý má své přednosti." },
        {
          ul: [
            "**Snímek obrazovky:** nejrychlejší a funguje bez připojení. Dlouhá faktura může potřebovat dva snímky, aby se vešly služby i celková částka.",
            "**Uložený odkaz:** znovu otevře celou fakturu. Přidejte stránku v prohlížeči do záložek, nebo si odkaz pošlete v aplikaci pro zprávy.",
            "**QR kód na faktuře:** faktura nese vlastní kód „Scan to view this invoice“. Když pořídíte snímek horní části faktury, příště stačí kód na tomto obrázku naskenovat.",
          ],
        },
        { img: { src: shot("services-and-prices-on-invoice"), alt: "Faktura na telefonu s řádkem služby Gel manicure, množstvím, jednotkovou cenou a celkem zvýrazněným zlatou barvou", caption: "Při pořizování snímku obrazovky zachyťte služby i celkovou částku." } },
        { note: "Které doklady firma pro proplacení přijímá, závisí na firmě a na zemi. Než fakturu odešlete, zeptejte se finančního oddělení, zda stačí odkaz nebo snímek faktury, nebo zda potřebují od salonu další údaje.", kind: "warn", title: "Odeslání faktury do firmy" },
      ],
    },
    {
      id: "bezne-situace-pri-ziskavani-faktury-ze-salonu",
      title: "Běžné situace při získávání faktury ze salonu",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Obsluha kód nenabídne", "Řekněte, že byste chtěli fakturu, a požádejte ji, aby na obrazovce salonu stiskla „Show QR code“"],
              ["Fotoaparát kód nepřečte", "Přibližte telefon trochu blíž, držte ho klidně a zamezte odlesku na obrazovce"],
              ["Vzpomenete si až po odchodu", "Kontaktujte salon a požádejte o fakturu e-mailem"],
              ["Omylem jste zavřeli stránku s fakturou", "Znovu otevřete uložený odkaz, nebo naskenujte QR kód na snímku faktury"],
              ["Na faktuře chybí služba nebo je chybná", "Řekněte to hned obsluze u přepážky, aby to salon mohl zkontrolovat"],
            ],
          },
        },
        { p: "Chcete-li salon kontaktovat doma, můžete mu na VaraaAi [napsat zprávu](lesson:chat-voi-salon), nebo najít jeho telefonní číslo v [Moje rezervace](lesson:lich-hen-cua-toi). Tato sekce ukazuje také datum, čas a cenu každého termínu." },
        { p: "Pokud platíte [dárkovou kartou](lesson:the-qua-tang) nebo sbíráte body na [věrnostní kartě](lesson:the-thanh-vien), je přepážka také okamžikem, kdy obsluze ukážete kód té karty." },
        { note: "Salony přijímají platby u přepážky, posílají faktury e-mailem nebo nechávají zákazníky skenovat QR kód ze své nástěnky. Viz lekce [Platba a faktury](lesson:thanh-toan-hoa-don).", kind: "info", title: "Vlastníte salon?" },
      ],
    },
  ],
  howTo: {
    title: "Postup, jak otevřít fakturu ze salonu přes QR kód",
    id: "postup-jak-otevrit-fakturu-ze-salonu-pres-qr-kod",
    after: "k-cemu-je-faktura-v-telefonu-dobra",
    lead: "První tři kroky se dějí u přepážky a zaberou méně než minutu. Ostatní jsou pro případ, že u přepážky nejste nebo chcete fakturu otevřít znovu.",
    steps: [
      {
        name: "Požádejte obsluhu, aby stiskla „Show QR code“",
        text: "Po zaplacení se na obrazovce salonu zobrazí „Payment confirmed“ s číslem faktury a částkou. Požádejte obsluhu, aby stiskla „Show QR code“. Na obrazovce se objeví QR kód, který naskenujete.",
        image: { src: shot("salon-screen-payment-confirmed"), alt: "Obrazovka salonu s hlášením Payment confirmed, číslem faktury a částkou 45 eur nad tlačítkem View / download invoice a polem Email the invoice (anglické zobrazení)" },
      },
      {
        name: "Naskenujte kód fotoaparátem telefonu",
        text: "Otevřete fotoaparát telefonu a namiřte ho na QR kód. Klepněte na odkaz, který telefon nabídne. Faktura se hned otevře v prohlížeči.",
        image: { src: shot("invoice-qr-code-on-salon-screen"), alt: "QR kód na obrazovce salonu zvýrazněný zlatou barvou s řádkem Customer scans to download the invoice pod ním (anglické zobrazení)" },
      },
      {
        name: "Přečtěte si fakturu",
        text: "Nahoře zkontrolujte název salonu, číslo faktury, datum a čas. Sjeďte níže na služby, které jste měli, daň, celkovou částku a způsob platby. Pokud něco nesedí, zeptejte se hned obsluhy.",
        image: { src: shot("invoice-opens-on-phone-after-scan"), alt: "Horní část faktury na telefonu zvýrazněná zlatou barvou s názvem salonu, adresou, číslem faktury, datem a časem a malým QR kódem" },
      },
      {
        name: "Pořiďte snímek obrazovky nebo uložte odkaz",
        text: "Pořiďte snímek obrazovky s fakturou, nebo uložte odkaz stránky, abyste se k ní mohli kdykoli vrátit. Pokud ji potřebujete poslat do firmy, nejsnáz se přeposílá odkaz.",
      },
      {
        name: "Nejste u přepážky: požádejte o fakturu e-mailem",
        text: "Pokud u přepážky nejste, může vám obsluha fakturu poslat e-mailem. Otevřete e-mail a klepněte na odkaz a faktura se otevře úplně stejně, jako když kód naskenujete.",
        image: { src: shot("email-the-invoice-to-customer"), alt: "Obrazovka salonu s polem Email the invoice a tlačítkem Send zvýrazněnými zlatou barvou a tlačítkem Show QR code pod nimi (anglické zobrazení)" },
      },
      {
        name: "Příště: naskenujte QR kód na faktuře",
        text: "Faktura nese vlastní QR kód s řádkem „Scan to view this invoice“. Když ji budete potřebovat znovu, naskenujte tento kód místo hledání starého odkazu.",
        image: { src: shot("scan-to-view-this-invoice-qr"), alt: "Faktura salonu na telefonu s malým QR kódem vedle čísla faktury zvýrazněným zlatou barvou" },
      },
    ],
  },
  faq: [
    {
      q: "Jak dostanu fakturu do telefonu u přepážky salonu?",
      a: "Požádejte obsluhu, aby na obrazovce salonu stiskla „Show QR code“, a potom otevřete fotoaparát telefonu a kód naskenujte. Faktura se hned otevře v prohlížeči.",
    },
    {
      q: "Co faktura ze salonu obsahuje?",
      a: "Název salonu, číslo faktury, datum a čas, služby, které jste měli, daň, celkovou částku a způsob platby. To stačí k uložení nebo k odeslání do firmy.",
    },
    {
      q: "Jsem už pryč ze salonu. Jak fakturu získám?",
      a: "Požádejte salon, aby fakturu poslal e-mailem. E-mail obsahuje odkaz; klepnutím na něj fakturu uvidíte, aniž byste se do salonu vraceli.",
    },
    {
      q: "Jak najdu starou fakturu?",
      a: "Otevřete snímek obrazovky nebo odkaz, který jste uložili. Faktura nese i vlastní QR kód „Scan to view this invoice“, takže příště ho stačí naskenovat.",
    },
    {
      q: "Musím k naskenování kódu faktury instalovat aplikaci?",
      a: "V lekci kód naskenuje fotoaparát telefonu a faktura se otevře v prohlížeči. Nepotřebujete nic kromě telefonu.",
    },
    {
      q: "Mohu tuto fakturu poslat do firmy?",
      a: "Faktura obsahuje název salonu, číslo faktury, služby, daň, celkovou částku a způsob platby a můžete ji přeposlat jako odkaz nebo snímek obrazovky. Které doklady vaše firma přijímá, záleží na jejích vlastních pravidlech, proto se zeptejte finančního oddělení.",
    },
  ],
  related: ["the-qua-tang", "the-thanh-vien", "theo-doi-salon", "lich-hen-cua-toi"],
};

export default article;
