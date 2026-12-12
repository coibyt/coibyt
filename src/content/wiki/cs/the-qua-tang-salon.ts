import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-qua-tang-salon/${name}.webp`;
const shot = (name: string) => `/wiki/the-qua-tang-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "prodej-darkovych-poukazu-pro-salon",
  lesson: "the-qua-tang-salon",
  category: "marketing",
  title: "Prodej dárkových poukazů pro salon: vytvořte šablonu, pošlete poukaz e-mailem a při návštěvě ověřte kód",
  metaTitle: "Prodej dárkových poukazů pro salon: šablony a QR kódy",
  metaDescription:
    "Jak salony prodávají dárkové poukazy ve VaraaAi: vytvořte šablonu, pošlete e-mailem poukaz s QR kódem, potvrďte platbu a zapište každé uplatnění poukazu.",
  keyword: "prodej dárkových poukazů pro salon",
  keywords: [
    "dárkový poukaz do kosmetického salonu",
    "dárkové poukazy pro nehtové studio",
    "jak vytvořit dárkový poukaz pro spa",
    "dárkový poukaz salon krásy",
    "dárkový poukaz s QR kódem",
    "prodej dárkových poukazů online na webu salonu",
    "platnost dárkového poukazu a počet použití",
  ],
  excerpt: "Vytvořte šablonu, pošlete klientovi e-mailem obrázek poukazu s QR kódem a při návštěvě kód naskenujte a zapište použití. U poukazů koupených na webu potvrdíte platbu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("nhan-vien-spa-mang-tra-cho-khach-ben-ho-nuoc"),
    alt: "Pracovnice spa v černé uniformě nese podnos s čajem hostovi v bílém županu, který sedí u vnitřního bazénu osvětleného svíčkami a orchidejemi",
  },
  takeaways: [
    "Začněte **vytvořením alespoň jedné šablony poukazu**. Šablona určuje službu, slevu, platnost, počet použití a cenu.",
    "K odeslání poukazu stačí jméno a e-mail příjemce. Systém vytvoří **obrázek poukazu s QR kódem** a pošle mu ho rovnou e-mailem.",
    "Poukaz funguje až po **aktivaci**: při odeslání zaškrtněte políčko zaplaceno, nebo u poukazu koupeného na webu stiskněte „Confirm payment“.",
    "Když klient přijde: naskenujte QR nebo zadejte kód, stiskněte „Check code“ a potom **„Record a use“**.",
    "Seznam „Cards sold / sent“ umožňuje poukaz zobrazit, stáhnout jeho obrázek a znovu poslat e-mail.",
  ],
  intro: [
    "Při prodeji dárkových poukazů pro salon získáte dvě věci najednou. Salon dostane zaplaceno dřív, než je ošetření hotové, a získá nové klienty: lidé kupují poukazy pro přátele a rodinu a ten, kdo ho dostane, přijde k vám. Pro nehtový, kadeřnický nebo spa salon je dárkový poukaz také jemný způsob, jak mohou stálí klienti představit salon někomu dalšímu.",
    "Tento návod vychází z lekce VaraaAi Academy „Dárkové poukazy“. Naučíte se vytvořit šablonu poukazu, poslat poukaz klientovi e-mailem, aktivovat ho, jakmile dostanete zaplaceno, a ověřit kód, když příjemce poukaz přinese.",
  ],
  sections: [
    {
      id: "proc-by-mel-nehtovy-salon-nebo-spa-nabizet-darkove-poukazy",
      title: "Proč by měl nehtový salon nebo spa nabízet dárkové poukazy",
      blocks: [
        { p: "Manikúra nebo kosmetické ošetření je snadný dárek: dárce nemusí hádat velikost ani barvu a obdarovaný dostane důvod dopřát si něco pro sebe. Většina majitelů už slyšela klienta zeptat se, jestli salon prodává dárkové poukazy. Když je odpověď ano, salon vybere platbu za ošetření, které ještě neproběhlo, a přivítá klienta, který u něj ještě nebyl." },
        { p: "Dárkové poukazy ve VaraaAi se netisknou. Každý poukaz je obrázek s QR kódem poslaný e-mailem a kontrola, zda je poukaz ještě platný, probíhá přímo v administraci salonu. Nepotřebujete ručně psanou knihu o tom, které poukazy už byly použity." },
        { p: "Co vidí kupující a obdarovaný, popisuje samostatný návod [dárkový poukaz do salonu](lesson:the-qua-tang). Tento článek je pohled majitele." },
      ],
    },
    {
      id: "jak-vytvorit-darkovy-poukaz-pro-spa-nebo-salon-sest-poli-sab",
      title: "Jak vytvořit dárkový poukaz pro spa nebo salon: šest polí šablony",
      blocks: [
        { p: "Než můžete poslat jakýkoli poukaz, potřebujete alespoň jednu šablonu poukazu. Šablona je vzor: vytvoříte ji jednou a při každém prodeji poukazu ji jen znovu vyberete. Šablona má šest polí:" },
        {
          table: {
            head: ["Pole", "Co znamená", "Příklad z videa k lekci"],
            rows: [
              ["„Service“", "Služba, na kterou poukaz platí, vybraná z nabídky salonu", "Gelová manikúra"],
              ["„Card name“", "Název zobrazený na poukazu a v seznamu", "Dárkový poukaz na gelovou manikúru"],
              ["„Discount (%)“", "Sleva poukazu v procentech", "20"],
              ["„Valid for (days after activation)“", "Kolik dní lze poukaz používat, počítáno od aktivace", "90"],
              ["„Times it can be used“", "Kolikrát lze poukaz použít", "1"],
              ["„Value / price“", "Kolik klient za poukaz platí, s měnou", "36 EUR"],
            ],
          },
        },
        { p: "Pole „Service“ bere možnosti ze seznamu služeb salonu, takže nabídka musí existovat dřív. Pokud ještě neexistuje, přečtěte si návod [nabídka služeb salonu](lesson:dich-vu)." },
        { p: "Nejvíc úvahy si zaslouží dvě pole: platnost a počet použití. Platnost se počítá ode dne aktivace poukazu, ne ode dne vytvoření šablony. Obdarovaní se zřídka objednávají hned, takže velmi krátká doba může znamenat, že klient přijde s prošlým poukazem, což je nepříjemné pro všechny. Víc než jedno použití se hodí pro poukazy, se kterými chcete, aby se klienti vraceli víckrát." },
        { img: { src: shot("times-it-can-be-used-value-price"), alt: "Pole šablony Discount (%) 20 a Valid for 90 days, s Times it can be used nastaveným na 1 ve zlatém rámečku nad Value / price 36 EUR a tlačítkem Create template" } },
        { note: "Poukaz pojmenujte podle služby a napište to tak, aby obdarovaný hned pochopil, co dostává. Název poukazu se zobrazuje na obrázku, který klient dostane e-mailem.", kind: "tip", title: "Název poukazu čtou obdarovaní jako první" },
      ],
    },
    {
      id: "dva-zpusoby-prodeje-odeslani-z-administrace-nebo-prodej-dark",
      title: "Dva způsoby prodeje: odeslání z administrace nebo prodej dárkových poukazů online na webu salonu",
      blocks: [
        { p: "Poukazy se ke klientům dostávají dvěma způsoby. Klíčový rozdíl je v tom, kdo poukaz aktivuje a kdy." },
        {
          table: {
            head: ["Způsob prodeje", "Jak to probíhá", "Aktivace poukazu"],
            rows: [
              ["Poukaz posíláte vy", "Klient koupí na recepci nebo se zeptá zprávou. Vyplníte „Send a gift card“ a pošlete e-mailem", "Před odesláním zaškrtněte políčko zaplaceno a poukaz se aktivuje hned"],
              ["Klient koupí na webu salonu", "Klient vybere poukaz a objedná ho. Zobrazí se v seznamu „Cards sold / sent“", "Stisknete „Confirm payment“, jakmile dorazí peníze"],
            ],
          },
        },
        { p: "U druhého způsobu klient dostane kód e-mailem hned po objednání, ale poukaz funguje až po potvrzení platby salonem. Toto pravidlo chrání salon: nikdo nemůže použít poukaz, který nebyl zaplacen." },
        { img: { src: shot("confirm-payment-button"), alt: "Poukaz označený Awaiting payment v seznamu Cards sold / sent s tlačítky View card, Download a Resend email a černým tlačítkem Confirm payment ve zlatém rámečku", caption: "Poukaz koupený na webu čeká ve stavu „Awaiting payment“, dokud nestisknete „Confirm payment“." } },
        { note: "Seznam „Cards sold / sent“ kontrolujte každý den. Poukaz, který klient zaplatil, ale vy jste ho nepotvrdili, stále nefunguje, když obdarovaný přijde, a to dárek pokazí.", kind: "warn", title: "Nenechávejte zaplacené poukazy čekat" },
        { p: "Dárkové poukazy na webu jsou dostupné, až když salon web má. Návod [bezplatný web salonu](lesson:website-salon) ukazuje, jak si ho vytvořit." },
      ],
    },
    {
      id: "overeni-kodu-darkoveho-poukazu-kdyz-klient-poukaz-prinese",
      title: "Ověření kódu dárkového poukazu, když klient poukaz přinese",
      blocks: [
        { p: "Ten, kdo poukaz přinese, bývá nový klient, který ho dostal darem. První dojem ze salonu začíná tím, jak poukaz převezmete, proto musí být tento krok rychlý a jistý." },
        { p: "V části „Check and redeem a card“ naskenujte QR kód na poukazu fotoaparátem telefonu, nebo zadejte kód a stiskněte „Check code“. Poukaz se zobrazí s tím, co potřebujete vědět před ošetřením:" },
        {
          ul: [
            "Název poukazu, služba a sleva.",
            "Stav, například „Active“.",
            "Jméno klienta, kterému byl poukaz dán.",
            "Počet zbývajících použití.",
            "Datum vypršení platnosti.",
          ],
        },
        { img: { src: shot("check-and-redeem-card-code"), alt: "Box Check and redeem a card s kódem poukazu ve zlatém rámečku, tlačítkem Check code a poukazem Active Gel manicure gift card s 1 z 1 zbývajících použití" } },
        { p: "Je-li poukaz platný a má zbývající použití, proveďte ošetření a stiskněte „Record a use“. Z poukazu se odečte jedno použití. Kód ověřte hned, jak klient přijde, před začátkem, aby se případné otázky ohledně data vypršení vyjasnily od začátku." },
        { p: "Při placení na recepci je „Gift card“ jedním ze způsobů platby, jak ukazuje návod [placení a faktury](lesson:thanh-toan-hoa-don). Správná volba způsobu platby udržuje platby poukazy odděleně ve vašich přehledech příjmů." },
      ],
    },
    {
      id: "seznam-cards-sold-sent-zobrazeni-stazeni-a-opetovne-odeslani",
      title: "Seznam „Cards sold / sent“: zobrazení, stažení a opětovné odeslání",
      blocks: [
        { p: "Níže na stránce je seznam všech prodaných a odeslaných poukazů. Každá položka ukazuje jméno klienta, e-mail, kód poukazu, název šablony, cenu, zbývající použití a platnost se stavem poukazu." },
        { img: { src: shot("cards-sold-sent-list"), alt: "Seznam Cards sold / sent s poukazem pro Nam označeným Awaiting payment ve zlatém rámečku, s kódem, Gel manicure gift card, 36 eur a tlačítky akcí", caption: "Každý poukaz má tlačítka „View card“, „Download“ a „Resend email“." } },
        {
          table: {
            head: ["Tlačítko", "Kdy ho použít"],
            rows: [
              ["„View card“", "Chcete vidět poukaz, který klient dostal"],
              ["„Download“", "Chcete obrázek poukazu jako soubor, abyste ho poslali jiným kanálem"],
              ["„Resend email“", "Klient e-mail nemůže najít nebo ho smazal"],
              ["„Confirm payment“", "Poukaz, který klient koupil na vašem webu, jakmile máte peníze"],
            ],
          },
        },
        { p: "Kupující často rádi dárek předají sami. Prostě přepošlou e-mail s kódem poukazu obdarovanému. Chce-li klient dárek předat po svém, stáhněte obrázek poukazu a pošlete mu ho." },
      ],
    },
    {
      id: "bezne-situace-pri-prodeji-darkovych-poukazu-salonu",
      title: "Běžné situace při prodeji dárkových poukazů salonu",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Při odesílání poukazu není co vybrat jako šablonu", "Stiskněte „New template“ a nejdřív vytvořte alespoň jednu"],
              ["Klient, který koupil online, říká, že poukaz nefunguje", "Ověřte, že peníze dorazily, a v seznamu poukazů stiskněte „Confirm payment“"],
              ["Klient ztratil e-mail s poukazem", "Najděte poukaz v „Cards sold / sent“ a stiskněte „Resend email“"],
              ["Klient nemůže otevřít QR kód", "Zadejte kód poukazu ručně a stiskněte „Check code“"],
              ["Klient se ptá, kolik použití mu zbývá", "Ověřte kód. Poukaz ukazuje zbývající použití a datum vypršení"],
            ],
          },
        },
        { p: "Dárkový poukaz přivede nového klienta jednou. Udržet ho je úkolem té návštěvy a [věrnostního programu salonu](lesson:the-tich-diem): aktivujte obdarovanému věrnostní kartu v den, kdy přijde uplatnit svůj dárek." },
      ],
    },
  ],
  howTo: {
    title: "Jak vytvářet, posílat a uplatňovat dárkové poukazy salonu ve VaraaAi",
    id: "jak-vytvaret-posilat-a-uplatnovat-darkove-poukazy-salonu-ve",
    after: "jak-vytvorit-darkovy-poukaz-pro-spa-nebo-salon-sest-poli-sab",
    lead: "Sedm kroků sleduje život jednoho poukazu, ve stejném pořadí jako video k lekci.",
    steps: [
      {
        name: "Otevřete „Dárkové poukazy“ a stiskněte „New template“",
        text: "V administraci salonu stiskněte „Dárkové poukazy“. V části „Gift card templates“ stiskněte „New template“ a otevřou se pole. Než budete moct poslat poukaz, potřebujete alespoň jednu šablonu.",
        image: { src: shot("gift-card-templates-new-template"), alt: "Část Gift card templates s tlačítkem New template nahoře, polem Service nastaveným na Gel manicure a polem Card name ve zlatém rámečku" },
      },
      {
        name: "Vyplňte šablonu a stiskněte „Create template“",
        text: "Vyberte „Service“, zadejte „Card name“ a „Discount (%)“, počet dní do „Valid for (days after activation)“, „Times it can be used“ a „Value / price“. Jednou si to přečtěte a stiskněte „Create template“.",
      },
      {
        name: "Vyberte „Card template“ a zadejte příjemce",
        text: "V části „Send a gift card“ vyberte „Card template“. Zadejte „Recipient name“, „Email“ a „Message on the card“, například přání k narozeninám. Pole pro telefon je nepovinné.",
        image: { src: shot("send-a-gift-card-recipient-name-email"), alt: "Část Send a gift card s vybranou šablonou Gel manicure gift card a poli Recipient name a Email ve zlatém rámečku" },
      },
      {
        name: "Zaškrtněte políčko zaplaceno a pošlete poukaz",
        text: "Pokud klient už zaplatil, zaškrtněte políčko „Paid“, které poukaz hned aktivuje. Potom stiskněte „Create card image & email it“. Klient dostane obrázek poukazu s QR kódem a „Preview of the card“ těsně pod tím vám ukáže, co dostane.",
        image: { src: shot("paid-box-and-create-card-image-button"), alt: "Zaškrtnuté políčko Paid, activate the card now ve zlatém rámečku nad černým tlačítkem Create card image & email it a náhledem poukazu" },
      },
      {
        name: "Když klient přijde, stiskněte „Check code“",
        text: "Přejděte na „Check and redeem a card“. Naskenujte QR kód na poukazu fotoaparátem telefonu, nebo zadejte kód a stiskněte „Check code“. Poukaz se zobrazí a ukáže, zda je ještě platný a kolik použití zbývá.",
      },
      {
        name: "Stiskněte „Record a use“",
        text: "Když klient poukaz pro ošetření uplatní, stiskněte „Record a use“. Z poukazu se odečte jedno použití. Tento krok nevynechávejte, jinak poukaz zachová všechna použití.",
        image: { src: shot("record-a-use-button"), alt: "Výsledek kontroly kódu s poukazem Active Gel manicure gift card pro Claire a černým tlačítkem Record a use ve zlatém rámečku" },
      },
      {
        name: "Potvrďte platbu u poukazů koupených online",
        text: "Poukazy, které klienti koupí na webu salonu, se také zobrazí v seznamu „Cards sold / sent“. Až dorazí peníze, stiskněte „Confirm payment“ a poukaz se aktivuje.",
      },
    ],
  },
  faq: [
    {
      q: "Co musím udělat jako první, abych ve VaraaAi mohl prodávat dárkové poukazy salonu?",
      a: "Vytvořte alespoň jednu šablonu poukazu. Šablona určuje službu, slevu, platnost, počet použití a cenu. Teprve potom můžete klientům poukazy posílat.",
    },
    {
      q: "Jak klient dárkový poukaz dostane?",
      a: "Vyberete šablonu, zadáte jméno příjemce, e-mail a zprávu a stisknete „Create card image & email it“. Klient dostane do schránky obrázek poukazu s QR kódem.",
    },
    {
      q: "Kdy se aktivuje dárkový poukaz koupený na webu salonu?",
      a: "Když stisknete „Confirm payment“. Klient dostane kód e-mailem hned po objednání, ale poukaz funguje až po potvrzení platby salonem.",
    },
    {
      q: "Co mám dělat, když klient přinese do salonu dárkový poukaz?",
      a: "Naskenujte QR kód na poukazu nebo zadejte kód a stiskněte „Check code“, abyste viděli, zda je poukaz platný a kolik použití zbývá. Potom stiskněte „Record a use“.",
    },
    {
      q: "Kdy začíná platnost dárkového poukazu?",
      a: "Pole platnosti udává počet dní po aktivaci. Doba začíná aktivací poukazu a datum vypršení se zobrazí při ověření kódu.",
    },
    {
      q: "Co když klient ztratí e-mail s dárkovým poukazem?",
      a: "Najděte poukaz v seznamu „Cards sold / sent“ a stiskněte „Resend email“. Tam můžete poukaz také zobrazit a stáhnout jeho obrázek.",
    },
  ],
  related: ["the-tich-diem", "khach-dan-khach", "thanh-toan-hoa-don", "the-qua-tang"],
};

export default article;
