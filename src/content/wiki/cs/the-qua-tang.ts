import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-qua-tang/${name}.webp`;
const shot = (name: string) => `/wiki/the-qua-tang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "darkovy-poukaz-do-salonu",
  lesson: "the-qua-tang",
  category: "booking",
  title: "Dárkový poukaz do salonu: jak ho koupit online na webu salonu a využít v salonu",
  metaTitle: "Dárkový poukaz do salonu: koupě online a využití v salonu",
  metaDescription:
    "Jak koupit dárkový poukaz do salonu na webu salonu: výběr poukazu, kód a QR kód v e-mailu, kdy se poukaz aktivuje a jak ho použít přímo v salonu.",
  keyword: "dárkový poukaz do salonu",
  keywords: [
    "kosmetický dárkový poukaz",
    "koupit poukaz do spa online",
    "dárkový poukaz na manikúru",
    "jak použít dárkový poukaz v salonu",
    "kód dárkového poukazu do salonu",
    "kosmetické ošetření jako dárek pro maminku",
  ],
  excerpt: "Vyberte poukaz na webu salonu, koupíte ho za minutu, kód a QR kód dostanete e-mailem a přepošlete je tomu, koho chcete obdarovat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("nguoi-nhan-the-qua-tang-lam-dep-qua-email"),
    alt: "Mladá žena s krátkými vlasy v krémovém svetru sedí v salonu a s radostí se usmívá na telefon pod zářící zlatou ikonou dárku",
  },
  takeaways: [
    "Dárkové poukazy se prodávají v sekci **„Gift cards“** na webu salonu. U každého je uvedena služba, sleva, doba platnosti a cena.",
    "Stiskněte „Buy this card“, vyplňte jméno a e-mail a stiskněte „Buy“. Kód poukazu a QR kód vám přijdou e-mailem hned.",
    "Poukaz funguje **až po potvrzení platby salonem**.",
    "Chcete-li ho darovat, **přepošlete e-mail** s kódem tomu, koho obdarováváte.",
    "V salonu ukažte QR kód nebo kód přečtěte nahlas. Obsluha ho zkontroluje a zaznamená jedno použití poukazu.",
  ],
  intro: [
    "Dárkový poukaz do salonu je snadný dárek k narozeninám kamarádky nebo poděkování mamince: obdarovaný dostane ošetření v salonu a vy nemusíte hádat velikost šatů nebo odstín rtěnky. V salonech, které používají VaraaAi, koupíte poukaz přímo na webu salonu a kód máte v e-mailu asi za minutu.",
    "Tento návod vychází z lekce VaraaAi Academy „Buy and use a gift card“. Dozvíte se, kde poukazy najdete, co si přečíst před koupí, proč poukaz nemusí fungovat ve chvíli, kdy už máte kód, a co obdarovaný dělá v salonu.",
  ],
  sections: [
    {
      id: "co-je-darkovy-poukaz-salonu",
      title: "Co je dárkový poukaz salonu",
      blocks: [
        { p: "Je to poukaz, který vydává a prodává samotný salon na svém webu. Každý poukaz je vázaný na jednu službu salonu a na slevu na tuto službu. Nikdo nepotřebuje plastovou kartu: držitel má kód poukazu a QR kód v e-mailu." },
        { p: "Protože každý poukaz patří jednomu salonu, využijete ho v salonu, kde jste ho koupili. Než poukaz koupíte jako dárek, vyberte salon, který je pro obdarovaného pohodlně dostupný, a službu, kterou by opravdu chtěl." },
        { img: { src: img("khach-thu-gian-o-spa-voi-the-qua-tang-lam-dep"), alt: "Žena v bílém županu odpočívá u bazénu při svíčkách ve spa, zatímco jí zaměstnankyně v černé uniformě přináší podnos s čajem", caption: "Ošetření v salonu je dárek, který obdarovaný může využít hned." } },
      ],
    },
    {
      id: "pred-koupi-si-poukaz-pozorne-prectete",
      title: "Před koupí si poukaz pozorně přečtěte",
      blocks: [
        { p: "Rada z lekce zní: než stisknete koupit, zkontrolujte, jak dlouho poukaz platí a kolikrát ho lze použít. U každého poukazu v sekci „Gift cards“ jsou uvedené níže popsané údaje." },
        {
          table: {
            head: ["Na poukazu", "Co to znamená"],
            rows: [
              ["Služba", "Pro kterou službu salonu je poukaz určen, například gelová manikúra"],
              ["Sleva", "Kolik procent z ceny této služby držitel ušetří"],
              ["Platnost", "Jak dlouho lze poukaz použít. Ve videu k lekci platí ukázkový poukaz 90 dní od aktivace"],
              ["Počet použití", "Kolikrát lze poukaz použít. Ukázkový poukaz ve videu umožňuje 1 použití"],
              ["Cena", "Kolik za poukaz platíte salonu"],
            ],
          },
        },
        { note: "Platnost je údaj, který dárci přehlédnou nejčastěji. Pokud je obdarovaný vytížený nebo bydlí daleko, vyberte poukaz s dostatečně dlouhou platností a při předání mu řekněte datum vypršení.", kind: "tip", title: "Ze zkušenosti" },
      ],
    },
    {
      id: "mate-kod-ale-poukaz-jeste-nefunguje-aktivace",
      title: "Máte kód, ale poukaz ještě nefunguje: aktivace",
      blocks: [
        { p: "Po stisknutí „Buy“ vám kód poukazu přijde hned e-mailem. Mít kód ale neznamená, že už lze poukaz použít. Poukaz se aktivuje, až salon potvrdí vaši platbu, a říká to i děkovná obrazovka po nákupu." },
        { p: "Rozumné pořadí je tedy: koupit, zaplatit salonu, počkat na potvrzení salonu a teprve potom poukaz předat. Pokud si nejste jistí, jak salon platbu přijímá, zeptejte se ho přímo přes [chat se salonem](lesson:chat-voi-salon) nebo zavolejte na číslo na jeho stránce." },
        { note: "Nepřeposílejte e-mail obdarovanému těsně před jeho termínem, pokud salon vaši platbu ještě nepotvrdil. Neaktivovaný poukaz nelze použít a obdarovaný zůstane u přepážky zmatený.", kind: "warn", title: "Dárek předejte, až bude poukaz aktivní" },
      ],
    },
    {
      id: "predani-poukazu-a-jeho-pouziti-v-salonu",
      title: "Předání poukazu a jeho použití v salonu",
      blocks: [
        { p: "Předat poukaz znamená jen přeposlat e-mail. E-mail, který po koupi dostanete, obsahuje kód poukazu a QR kód. Přepošlete obdarovanému celý e-mail s pár vlastními slovy a má všechno, co si má vzít do salonu." },
        { p: "V salonu vy nebo obdarovaný ukážete obsluze QR kód k naskenování, nebo kód poukazu přečtete nahlas. Obsluha kód zkontroluje na obrazovce salonu: o jaký poukaz jde, zda je aktivní, kolik použití zbývá a kdy vyprší. Poté zaznamená použití a z poukazu se odečte jedno použití." },
        { img: { src: shot("staff-record-a-use-on-gift-card"), alt: "Obrazovka salonu Check and redeem a card s aktivním dárkovým poukazem na gelovou manikúru, zbývajícími použitími, datem vypršení a tlačítkem Record a use (anglické zobrazení)", caption: "Co obsluha uvidí po zadání kódu poukazu." } },
        { p: "Obdarovaný by měl před návštěvou rezervovat. Může si v tomtéž salonu [objednat termín online](lesson:dat-lich-online): v kroku s údaji je pole „Discount code“, které přijímá slevové kódy i kódy dárkových poukazů, a za ním „Apply“." },
      ],
    },
    {
      id: "bezne-situace-s-darkovym-poukazem-salonu",
      title: "Běžné situace s dárkovým poukazem salonu",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Na webu salonu není sekce „Gift cards“", "Tento salon zatím poukazy na webu neprodává. Zeptejte se salonu nebo vyberte jiný"],
              ["Po koupi nepřišel e-mail", "Zkontrolujte složku se spamem a zadanou e-mailovou adresu. Kód poukazu je také na děkovné obrazovce, takže si ho poznamenejte"],
              ["V salonu obsluha říká, že poukaz není aktivní", "Salon zatím nepotvrdil platbu. Dokončete platbu v salonu, aby se poukaz mohl aktivovat"],
              ["Obdarovaný nemůže otevřít QR kód", "Kód poukazu přečtěte nahlas, písmena i čísla, aby ho obsluha zadala ručně"],
              ["Nechcete uvádět telefonní číslo", "Pole pro telefon je nepovinné. Stačí jméno a e-mail"],
              ["Chcete poukaz použít na jinou službu", "Na poukazu je uvedeno, pro kterou službu platí. Chcete-li ji změnit, zeptejte se salonu před návštěvou"],
            ],
          },
        },
        { p: "Pokud osoba, kterou obdarováváte, chodí pravidelně do stejného salonu, může se také zeptat na jeho [věrnostní kartu](lesson:the-thanh-vien), na kterou po každé návštěvě sbírá body. Dárkový poukaz je dárek na jednu příležitost; věrnostní karta zůstává zákazníkovi dlouhodobě." },
        { note: "Salony vytvářejí šablony poukazů, potvrzují platby a kontrolují kódy na své nástěnce. Viz lekce pro majitele [Dárkové poukazy](lesson:the-qua-tang-salon).", kind: "info", title: "Vlastníte salon?" },
      ],
    },
  ],
  howTo: {
    title: "Postup, jak koupit dárkový poukaz do salonu a využít ho v salonu",
    id: "postup-jak-koupit-darkovy-poukaz-do-salonu-a-vyuzit-ho-v-sal",
    after: "pred-koupi-si-poukaz-pozorne-prectete",
    lead: "První čtyři kroky probíhají na webu salonu; poslední dva jsou předání poukazu a jeho použití.",
    steps: [
      {
        name: "Otevřete web salonu a najděte „Gift cards“",
        text: "Otevřete web salonu, u kterého chcete nakoupit, a sjeďte k „Gift cards“. U každého poukazu je uvedena služba, sleva, platnost a cena. Všechno si přečtěte a vyberte poukaz, který se vám líbí.",
        image: { src: shot("choose-gift-card-on-salon-website"), alt: "Sekce Gift cards na webu salonu se zvýrazněným dárkovým poukazem na gelovou manikúru, ukazujícím slevu 20 %, platnost 90 dní, cenu 36 eur a tlačítko Buy this card" },
      },
      {
        name: "Stiskněte „Buy this card“",
        text: "Tlačítko „Buy this card“ je hned pod cenou poukazu. Stiskněte ho a uvnitř karty se otevřou pole pro vaše údaje.",
        image: { src: shot("press-buy-this-card"), alt: "Dárkový poukaz na gelovou manikúru na webu salonu s tlačítkem Buy this card zvýrazněným zlatou barvou pod cenou" },
      },
      {
        name: "Vyplňte své údaje a stiskněte „Buy“",
        text: "Zadejte jméno a e-mail. Telefonní číslo je na vás; pole je nepovinné. E-mail pište pozorně, protože se na něj posílá kód poukazu, a pak stiskněte „Buy“.",
        image: { src: shot("fill-in-name-email-and-buy"), alt: "Formulář koupě dárkového poukazu s poli pro jméno, e-mail a Phone (optional) zvýrazněnými zlatou barvou nad tlačítkem Buy" },
      },
      {
        name: "Poznamenejte si kód poukazu a otevřete e-mail",
        text: "Na obrazovce se objeví „Thanks for buying a gift card!“ a váš kód poukazu. Současně vám e-mailem přijde kód a QR kód. Poukaz se aktivuje, až salon potvrdí platbu.",
        image: { src: shot("thanks-for-buying-a-gift-card-code"), alt: "Děkovná zpráva po koupi dárkového poukazu s kódem poukazu a poznámkou, že se poukaz aktivuje po potvrzení platby salonem" },
      },
      {
        name: "Přepošlete e-mail obdarovanému",
        text: "Pokud je poukaz dárek, přepošlete e-mail s kódem poukazu tomu, kdo ho dostává. Řekněte mu, pro jakou službu a salon poukaz platí a kdy vyprší.",
      },
      {
        name: "V salonu: ukažte QR kód nebo přečtěte kód poukazu",
        text: "V salonu držitel poukazu ukáže obsluze QR kód, nebo přečte kód poukazu nahlas. Obsluha kód zkontroluje a zaznamená na poukazu jedno použití.",
        image: { src: shot("staff-check-gift-card-code"), alt: "Obrazovka salonu Check and redeem a card s polem pro kód poukazu zvýrazněným zlatou barvou nad tlačítkem Check code (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Kde koupím dárkový poukaz salonu?",
      a: "V sekci „Gift cards“ na webu salonu. Vyberte poukaz, stiskněte „Buy this card“, vyplňte jméno a e-mail a stiskněte „Buy“. Trvá to asi minutu.",
    },
    {
      q: "Jak se dárkový poukaz využije v salonu?",
      a: "Držitel poukazu ukáže obsluze QR kód nebo přečte kód poukazu nahlas. Obsluha kód zkontroluje a zaznamená použití, čímž se z poukazu odečte jedno použití.",
    },
    {
      q: "Mohu poukaz použít hned po koupi?",
      a: "Nemusí to jít. Kód poukazu a QR kód přijdou e-mailem hned po koupi, ale poukaz se aktivuje až po potvrzení vaší platby salonem.",
    },
    {
      q: "Jak dárkový poukaz darovat někomu jinému?",
      a: "Přepošlete e-mail s kódem poukazu a QR kódem tomu, koho obdarováváte. V salonu ukáže QR kód nebo přečte kód poukazu obsluze, stejně jako byste to udělali vy.",
    },
    {
      q: "Vyprší platnost dárkového poukazu salonu?",
      a: "Ano. U každého poukazu je uvedeno, jak dlouho platí a kolikrát ho lze použít, podle nastavení salonu. Obojí zkontrolujte před koupí, zvlášť když jde o dárek.",
    },
    {
      q: "Musím při koupi poukazu uvést telefonní číslo?",
      a: "Ne. Vyplníte jméno a e-mail; telefonní číslo je nepovinné. Nejdůležitější je e-mail, protože se na něj posílá kód poukazu.",
    },
  ],
  related: ["the-thanh-vien", "theo-doi-salon", "hoa-don", "dat-lich-online"],
};

export default article;
