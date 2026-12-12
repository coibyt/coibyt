import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cong-tac-vien/${name}.webp`;
const shot = (name: string) => `/wiki/cong-tac-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "affiliate-program-pro-salon",
  lesson: "cong-tac-vien",
  category: "salon",
  title: "Affiliate program pro salon: vlastní odkaz pro každého partnera, provize a sledování přivedených klientů",
  metaTitle: "Affiliate program pro salon: vlastní odkaz a provize",
  metaDescription:
    "Affiliate marketing ve VaraaAi pro nehtové, kadeřnické a spa salony: přidejte partnery, nastavte provizi, pošlete odkaz či QR kód a sledujte dlužnou provizi.",
  keyword: "affiliate program pro salon",
  keywords: [
    "affiliate marketing pro salony",
    "doporučovací partneři pro nehtové studio",
    "provize za doporučení",
    "jak získat partnery, kteří doporučují klienty",
    "osobní odkaz pro doporučení pro každého partnera",
    "jak vyplácet provizi doporučovatelům",
    "QR kód partnera na letáky",
  ],
  excerpt: "Každý doporučovatel dostane vlastní odkaz a QR kód. Rezervace přes odkaz se připíše jemu i s provizí a vy mu platíte sami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("le-tan-chao-don-khach-duoc-gioi-thieu-den-salon"),
    alt: "Usměvavá recepční ve fialovém saku vítá ženu v krémovém kabátě u mramorového pultu salonu, za ní čeká několik klientů",
  },
  takeaways: [
    "Klienty mohou doporučovat zaměstnanci, přátelé i stálí klienti. Každý dostane **vlastní odkaz a QR kód**.",
    "Přidáte je v částech **„Marketing“, „Affiliate marketing“, „Add partner“** se jménem, e-mailem a procentem provize.",
    "Provize je **5 %, 10 %, 15 %, 20 %** nebo vlastní hodnota a počítá se z hodnoty rezervací provedených přes odkaz.",
    "U každého partnera sledujete kliknutí na odkaz, rezervace, tržby i dlužnou provizi.",
    "**VaraaAi provizi jen sleduje a vypočítá.** Partnery platíte sami a platbu pak zapíšete.",
  ],
  intro: [
    "Affiliate program pro salon přivádí nové klienty bez placení reklamy předem: platíte, jen když si někdo skutečně rezervuje. Nejtěžší bývalo vedení záznamů. Klientka řekne, že ji poslala kamarádka, na konci měsíce si je nikdo všechny nepamatuje a nejpravděpodobněji přijde zkrátka ten nejhorlivější doporučovatel.",
    "Tento návod vychází z lekce VaraaAi Academy „Affiliates who bring customers“. Přidáte partnera, nastavíte mu provizi, pošlete mu jeho vlastní odkaz nebo QR kód a z výsledků poznáte, kolik komu dlužíte.",
  ],
  sections: [
    {
      id: "co-je-affiliate-program-pro-salon-a-kdo-muze-byt-partner",
      title: "Co je affiliate program pro salon a kdo může být partner",
      blocks: [
        { p: "Affiliate marketing je odborný název pro něco, co dělal každý salon: požádat známé, aby vás doporučili, a poděkovat jim provizí. Software jen nahrazuje sešit. Každý doporučovatel dostane vlastní odkaz. Když klient rezervuje přes odkaz, systém rezervaci i s provizí připíše dané osobě." },
        { p: "Lekce jmenuje tři skupiny, které mohou salonu přivádět klienty: zaměstnanci, přátelé a stálí klienti. V praxi je dobrý doporučovatel ten, kdo se s vaším typem klientů potkává dřív než vy. Příklady z tohoto návodu: svatební vizážistka, kamarádka s velkým publikem na sociálních sítích nebo jedna z vašich stylistek, která chce přivést i své stálé klienty." },
        { p: "Nezaměňujte to s [doporučováním mezi klienty](lesson:khach-dan-khach). Obojí míří na nové klienty, ale hodí se pro jiné typy doporučovatelů:" },
        {
          table: {
            head: ["", "Doporučení od klientů", "Affiliate marketing"],
            rows: [
              ["Kdo doporučuje", "Klienti s věrnostní kartou salonu", "Partneři, které přidáte: zaměstnanci, přátelé, stálí klienti"],
              ["Odměna", "Body na věrnostní kartě", "Procentuální provize"],
              ["Kdo odměňuje", "Systém přidává body automaticky", "Platíte vy; VaraaAi jen sleduje"],
            ],
          },
        },
      ],
    },
    {
      id: "co-si-pripravit-nez-zacnete-ziskavat-partnery-kteri-doporucu",
      title: "Co si připravit, než začnete získávat partnery, kteří doporučují klienty",
      blocks: [
        { p: "Zadání partnera zabere minutu. Čas zabere domluva s doporučovatelem. Než vytvoříte odkaz, domluvte se osobně nebo zprávou na třech věcech:" },
        {
          ul: [
            "**Procento.** Počítá se z hodnoty rezervací provedených přes odkaz.",
            "**Kdy platíte.** Například na konci každého měsíce. Ve videu to přesně říká pole „Note“ u ukázkového partnera.",
            "**Jak platíte.** VaraaAi za vás peníze neposílá, takže si způsob platby domluvíte mezi sebou.",
          ],
        },
        { p: "Potřebujete také jméno a e-mail partnera. Pokud chcete snadno zapamatovatelný odkaz, vymyslete pro něj krátký kód, například jeho jméno s číslem." },
        { note: "To, jak se provize zaznamenává a zdaňuje, se v každé zemi liší a lekce se tím nezabývá. Pokud váš salon provize vyplácí pravidelně, poraďte se se svým účetním.", kind: "warn", title: "Zeptejte se účetního na provize" },
      ],
    },
    {
      id: "provize-za-doporuceni-z-ceho-se-pocita-a-jake-procento-nasta",
      title: "Provize za doporučení: z čeho se počítá a jaké procento nastavit",
      blocks: [
        { p: "V poli „Commission (%)“ klepněte na jednu z přednastavených sazeb, 5 %, 10 %, 15 % nebo 20 %, nebo zadejte jinou hodnotu. Poznámka pod polem vysvětluje výpočet: jde o podíl z hodnoty rezervací provedených přes odkaz. Příklad na obrazovce: rezervace za 50,00 € při 10 % dává provizi 5,00 €." },
        { p: "Lekce žádné číslo nedoporučuje a video používá 10 % jen jako příklad. Až se budete rozhodovat sami, stojí za to zvážit tři věci:" },
        {
          ul: [
            "**Co salonu zbude po zaplacení.** Provize se počítá z hodnoty rezervace, ale salon přitom stále platí za materiál a čas stylistky.",
            "**Zda se noví klienti vracejí.** Doporučený klient, který se stane stálým, má mnohonásobně větší hodnotu než první návštěva.",
            "**Spravedlnost mezi partnery.** Lidé, kteří dělají totéž, by měli dostat stejnou sazbu, aby se nikdo necítil srovnávaný.",
          ],
        },
        { p: "Každý partner má vlastní sazbu, zobrazenou vedle jeho jména v seznamu, například „10% commission“. Ikona tužky vedle jména umožňuje upravit údaje partnera." },
      ],
    },
    {
      id: "osobni-odkaz-a-qr-kod-pro-kazdeho-partnera",
      title: "Osobní odkaz a QR kód pro každého partnera",
      blocks: [
        { p: "Po uložení se partner objeví v seznamu „Your partners“ se svým vlastním odkazem. Partner ho sdílí, klienti na něj klepnou a rezervují jako obvykle. Klienti nemusí zadávat žádný kód ani zmiňovat žádné jméno, protože odkaz tyto informace už obsahuje." },
        { p: "Pole „Link code (optional)“ je na vás. Poznámka u něj říká: velká písmena a čísla, 3–20 znaků; nechte prázdné pro náhodný kód. Kód se jménem doporučovatele mu pomůže svůj odkaz poznat a sdílet ho s jistotou." },
        { img: { src: shot("partner-qr-code-for-flyers"), alt: "Okno s QR kódem partnerky Camille Laurent: velký QR kód na fialové kartě ve zlatém rámečku, nahoře název salonu, dole odkaz (anglické zobrazení)", caption: "QR kód každého partnera: vytiskněte ho na letáky nebo vizitky, nebo ho mějte u pultu partnera." } },
        { p: "QR kód je pro místa, kde nejde na odkaz klepnout. Stáhněte ho a vytiskněte na letáky nebo vizitky. Po naskenování se otevře rezervační stránka a rezervace se připíše správnému partnerovi. Partner, který má vlastní obchod, může mít kartičku s kódem u pultu." },
        { note: "Toto je vlastní odkaz každého partnera, odlišný od obecného rezervačního odkazu salonu z návodu na [sdílení rezervačního odkazu](lesson:chia-se-link). Rezervace přes obecný odkaz nikomu provizi nepřinášejí.", kind: "info", title: "Osobní odkaz a obecný odkaz" },
      ],
    },
    {
      id: "sledovani-vysledku-a-vyplaceni-provize-doporucovatelum",
      title: "Sledování výsledků a vyplácení provize doporučovatelům",
      blocks: [
        { p: "Nahoře na stránce „Affiliate marketing“ jsou souhrny: partneři, kliknutí na odkaz, doporučené rezervace, doporučené tržby a dlužná provize. Můžete je zobrazit za 30 dní, 90 dní, 12 měsíců nebo za celé období." },
        { img: { src: shot("affiliate-totals-clicks-bookings-commission-owed"), alt: "Souhrny na stránce Affiliate marketing: dlaždice Partners, Link clicks, Bookings referred a Revenue referred ve zlatém rámečku a pod nimi zlatá dlaždice Commission owed (anglické zobrazení)", caption: "Zlatá dlaždice „Commission owed“ počítá návštěvy, které proběhly, mínus to, co jste už zaplatili." } },
        { p: "Drobný text u „Commission owed“ je důležitý: počítá návštěvy, které proběhly, mínus to, co jste už zaplatili. Níže má každý partner čtyři vlastní čísla. Když je čtete ve dvojicích, řeknou vám hodně:" },
        {
          table: {
            head: ["Co vidíte", "Co to může znamenat"],
            rows: [
              ["Hodně kliknutí, málo rezervací", "Lidé se zajímají, ale nerezervují. Zkontrolujte rezervační stránku: služby, ceny, volné termíny"],
              ["Málo kliknutí", "Partner odkaz moc nesdílel. Zeptejte se, co potřebuje, například QR kód k vytištění"],
              ["Stálé rezervace a tržby", "Partner, kterého stojí za to si udržet. Plaťte včas a poděkujte mu"],
            ],
          },
        },
        { img: { src: shot("still-owed-all-paid"), alt: "Karta partnera s kliknutími, rezervacemi, tržbami a provizí a rámeček Still owed s nápisem All paid ve zlatém rámečku (anglické zobrazení)", caption: "Rámeček „Still owed“ u každého partnera. Když se nic nedluží, stojí tam „All paid“." } },
        { p: "VaraaAi jen sleduje. Provizi partnerovi zaplatíte způsobem, na kterém jste se domluvili. Po zaplacení použijte „Record payment“, aby vaše evidence zůstala přehledná. Zapište platbu v den, kdy ji provedete. Necháte-li to na několik měsíců, ani vy sami si nebudete pamatovat, dokdy máte zaplaceno." },
        { p: "Tyto souhrny počítají jen klienty, kteří přišli přes partnery. Pro salon jako celek se podívejte na [stránku s přehledem](lesson:tong-quan)." },
      ],
    },
    {
      id: "bezne-situace-pri-praci-s-partnery",
      title: "Běžné situace při práci s partnery",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Partner chce odkaz, který pro klienty dobře vypadá", "Při přidávání partnera nastavte „Link code (optional)“ s jeho jménem"],
              ["Partner rozdává letáky a nemůže poslat odkaz", "Klepněte na ikonu QR vedle jeho odkazu a stáhněte kód k vytištění"],
              ["Partner se ptá, kolik tento měsíc vydělal", "Podívejte se na provizi a „Still owed“ na jeho kartě"],
              ["Klient tvrdí, že ho někdo doporučil, ale rezervoval přes obecný odkaz", "Připisují se jen rezervace přes osobní odkaz. Připomeňte partnerům, ať vždy sdílejí svůj vlastní odkaz"],
            ],
          },
        },
        { p: "Chcete-li, aby výtisk partnera vypadal jako plakáty salonu, vložte jeho osobní odkaz do [nástroje na QR plakáty](lesson:poster-qr), protože QR kód na plakátu otevře jakýkoli odkaz, který vložíte. Pro stálé klienty, kteří vás rádi doporučí i bez provize, je lehčí variantou doporučování mezi klienty a [věrnostní karta](lesson:the-tich-diem)." },
      ],
    },
  ],
  howTo: {
    title: "Jak nastavit affiliate program pro salon ve VaraaAi",
    id: "jak-nastavit-affiliate-program-pro-salon-ve-varaaai",
    after: "co-si-pripravit-nez-zacnete-ziskavat-partnery-kteri-doporucu",
    lead: "Sedm kroků vede od otevření „Affiliate marketing“ až po vyplacení provize, v pořadí videa k lekci.",
    steps: [
      {
        name: "Otevřete „Marketing“, potom „Affiliate marketing“",
        text: "Na nástěnce podniku klepněte na „Marketing“. Tlačítko „Affiliate marketing“ je nahoře na této stránce. Klepnutím otevřete stránku partnerů.",
      },
      {
        name: "Klepněte na „Add partner“",
        text: "Nahoře na stránce je krátký úvod a zlaté tlačítko „Add partner“. Klepnutím otevřete formulář „Add a new partner“.",
        image: { src: shot("add-partner-button-affiliate-marketing"), alt: "Stránka Affiliate marketing se zlatým tlačítkem Add partner ve zlatém rámečku a pod ním tlačítka období a dlaždice Partners a Link clicks (anglické zobrazení)" },
      },
      {
        name: "Vyplňte „Partner name“ a e-mail",
        text: "Zadejte „Partner name“ a jeho e-mail. Použijte celé jméno, aby byl seznam přehledný, až budete mít partnerů víc.",
        image: { src: shot("add-a-new-partner-name-and-email"), alt: "Formulář Add a new partner s poli Partner name a Email ve zlatém rámečku a pod nimi Phone a sazby provize (anglické zobrazení)" },
      },
      {
        name: "Zvolte „Commission (%)“",
        text: "Klepněte na 5 %, 10 %, 15 % nebo 20 %, nebo zadejte jinou hodnotu do pole níže. Je to procento z hodnoty rezervací provedených přes odkaz, proto zvolte sazbu, na které jste se oba domluvili.",
        image: { src: shot("choose-commission-percentage"), alt: "Pole Commission (%) se sazbami 5 %, 10 %, 15 % a 20 %, vybraných 10 %, a příklad rezervace za 50,00 € s provizí 5,00 € (anglické zobrazení)" },
      },
      {
        name: "Podle potřeby nastavte kód odkazu a klepněte na „Save“",
        text: "Můžete si zvolit vlastní snadno zapamatovatelný kód odkazu, nebo pole nechat prázdné pro náhodný kód. Do pole „Note“ patří vaše dohoda, například kdy se provize vyplácí. Potom klepněte na „Save“.",
        image: { src: shot("set-link-code-for-partner"), alt: "Pole Link code (optional) s kódem CAMILLE10 ve zlatém rámečku, poznámka o velkých písmenech a číslech a níže pole Note a tlačítko Save (anglické zobrazení)" },
      },
      {
        name: "Zkopírujte odkaz nebo stáhněte QR kód pro partnera",
        text: "V seznamu „Your partners“ klepněte na ikonu kopírování, získáte osobní odkaz partnera a pošlete mu ho. Klepněte na ikonu QR, pokud potřebuje kód k vytištění na letáky nebo vizitky.",
        image: { src: shot("copy-partner-link"), alt: "Karta partnera v seznamu Your partners s ikonou kopírování vedle osobního odkazu partnera ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Sledujte výsledky a zapisujte platby",
        text: "Pokaždé, když klient rezervuje přes odkaz, VaraaAi u každého partnera zaznamená kliknutí na odkaz, rezervace, tržby a dlužnou provizi. Platíte sami. Po zaplacení platbu zapište.",
        image: { src: shot("results-for-each-partner"), alt: "Karta partnera s dlaždicemi Clicks, Bookings, Revenue a Commission ve zlatém rámečku a pod nimi rámeček Still owed (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Jak funguje affiliate program pro salon a jak systém pozná, který partner klienta doporučil?",
      a: "Každý partner má vlastní odkaz a QR kód. Rezervace provedená přes odkaz se připíše danému partnerovi i s provizí.",
    },
    {
      q: "Kdo vyplácí provizi partnerům salonu?",
      a: "Vyplácí majitel salonu. VaraaAi provizi jen sleduje a vypočítá. Po zaplacení platbu zapište, aby vaše evidence zůstala přehledná.",
    },
    {
      q: "Z čeho se počítá provize partnera?",
      a: "Z hodnoty rezervací provedených přes odkaz partnera. Zvolíte 5 %, 10 %, 15 %, 20 % nebo vlastní hodnotu. Příklad na obrazovce: rezervace za 50,00 € při 10 % dává provizi 5,00 €.",
    },
    {
      q: "Kdo může být doporučovacím partnerem salonu?",
      a: "Zaměstnanci, přátelé nebo stálí klienti. Přidáte je jako partnery v „Affiliate marketing“ a každý z nich dostane vlastní odkaz.",
    },
    {
      q: "Jak dám odkaz partnera na leták?",
      a: "Použijte QR kód partnera. V seznamu „Your partners“ klepněte na ikonu QR, stáhněte kód a vytiskněte ho na letáky nebo vizitky. Po naskenování se otevře rezervační stránka salonu.",
    },
    {
      q: "Mohu každému partnerovi dát snadno zapamatovatelný kód odkazu?",
      a: "Ano. Pole „Link code (optional)“ přijímá velká písmena a číslice, 3–20 znaků. Pokud ho necháte prázdné, vytvoří se náhodný kód.",
    },
  ],
  related: ["khach-dan-khach", "tong-quan", "chia-se-link", "poster-qr"],
};

export default article;
