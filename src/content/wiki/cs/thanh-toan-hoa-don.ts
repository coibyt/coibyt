import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thanh-toan-hoa-don/${name}.webp`;
const shot = (name: string) => `/wiki/thanh-toan-hoa-don/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "pokladni-system-pro-salon",
  lesson: "thanh-toan-hoa-don",
  category: "salon",
  title: "Pokladní systém pro salon: přijměte platbu u pokladny a pošlete fakturu e-mailem nebo přes QR kód",
  metaTitle: "Pokladní systém pro salon: platba u pokladny a faktury",
  metaDescription:
    "Jak ve VaraaAi přijmout platbu v salonu: vyplňte fakturační údaje, zvolte způsob platby a pošlete zákazníkovi fakturu e-mailem nebo přes QR kód.",
  keyword: "pokladní systém pro salon",
  keywords: [
    "pokladna v nehtovém studiu",
    "platba u pokladny v salonu",
    "jak vystavit fakturu zákaznici v nehtovém studiu",
    "poslat fakturu zákazníkovi e-mailem",
    "faktura přes QR kód pro salony",
    "fakturační údaje salonu",
    "zaznamenat platbu v hotovosti, převodem a dárkovým poukazem",
  ],
  excerpt: "Fakturační údaje vyplníte jednou. Potom stačí u každého zákazníka pár klepnutí: otevřete rezervaci, „Pay at the counter“, zvolte způsob platby, potvrďte a pošlete fakturu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-va-nhan-vien-cam-dien-thoai-tai-quay-salon"),
    alt: "Zrzavá žena a světlovlasý muž v obleku stojí po obou stranách mramorového pultu salonu, oba s telefonem v ruce a s úsměvem",
  },
  takeaways: [
    "Nejdřív jednou udělejte tohle: vyplňte **„Fakturační údaje“** v „Nastavení“. Dokud nejsou kompletní, nelze platby potvrzovat.",
    "Když zákazník přijde zaplatit: otevřete „Rezervace“, klepněte na jeho rezervaci a stiskněte **„Pay at the counter“**.",
    "Způsoby platby jsou tři: **„Cash“, „Bank transfer“ a „Gift card“**. Zvolte ten správný, aby přehledy příjmů zůstaly přesné.",
    "Po stisknutí „Confirm payment“ obrazovka ukáže „Payment confirmed“ s číslem faktury.",
    "Fakturu můžete zákazníkovi předat třemi způsoby: „View / download invoice“, jeho e-mail a „Send“, nebo „Show QR code“, který zákazník naskenuje.",
  ],
  intro: [
    "Majitelé salonů, kteří hledají pokladní systém pro salon, málokdy potřebují složitou pokladnu. Potřebují, aby u pultu hladce proběhly tři věci: vědět, kolik zákazník dluží, zapsat, jak zaplatil, a předat řádnou fakturu. Když je termín už ve VaraaAi, všechny tři věci začínají u rezervace zákazníka, protože služba i cena tam už jsou.",
    "Tento návod vychází z lekce VaraaAi Academy „Checkout and invoices“. Vyplníte fakturační údaje, zaznamenáte platbu od začátku do konce a pošlete fakturu každému zákazníkovi tak, jak mu to vyhovuje.",
  ],
  sections: [
    {
      id: "proc-v-pokladnim-systemu-pro-salon-zapisovat-platby-rovnou-z",
      title: "Proč v pokladním systému pro salon zapisovat platby rovnou z rezervace",
      blocks: [
        { p: "V mnoha salonech se peníze vezmou u pultu a účetnictví se doplňuje na konci dne z paměti. Právě v těch několika hodinách se dělají chyby: zapomenutý bankovní převod, dárkový poukaz zapsaný jako hotovost. Když platbu zaznamenáte, zatímco zákazník stojí u pultu, opravíte čísla, dokud máte všechno před sebou." },
        { p: "Práce přímo z rezervace také šetří psaní. Služba, cena i jméno zákazníka už v kalendáři jsou. Zkontrolujete celkovou částku, zvolíte způsob platby a potvrdíte, vše na pár klepnutí." },
        { p: "Výhodu má i zákazník. Dostane fakturu v telefonu nebo ve schránce s názvem firmy salonu, adresou a identifikačním číslem. Kdo potřebuje doklad, má hned přehlednou fakturu a nemusí čekat na ručně psanou." },
      ],
    },
    {
      id: "fakturacni-udaje-vaseho-salonu-jednorazova-prace-pred-prijet",
      title: "Fakturační údaje vašeho salonu: jednorázová práce před přijetím platby",
      blocks: [
        { p: "Před první platbou vyplňte „Fakturační údaje“ v „Nastavení“. Poznámka na obrazovce to říká přímo: vyplňte je, než budete moci vystavit fakturu přes „Pay at the counter“. Jsou tam čtyři pole:" },
        {
          table: {
            head: ["Pole", "Co zadat", "Ukázkový salon z videa"],
            rows: [
              ["„Název firmy“", "Právní název podniku, který se může lišit od názvu na vašem štítě", "Lumi Beauty SARL"],
              ["„Adresa firmy“", "Sídlo podniku", "10 Rue de Rivoli, 75004 Paris"],
              ["„IČO / DIČ“", "Číslo vydané tam, kde je podnik registrován", "FR 00 000 000 000"],
              ["„DPH (%)“", "Sazba DPH, která se vztahuje na vaše služby", "20"],
            ],
          },
        },
        { img: { src: shot("invoice-details-company-name-address"), alt: "Část Invoice details v Nastavení s polem Company name, polem Company address orámovaným zlatě, polem Business ID / tax number, polem VAT (%) a tlačítkem Save invoice details" } },
        { p: "Tyto čtyři údaje jsou na každé faktuře, kterou salon vystaví, takže je opište z registrace podnikání a nepište je po paměti. Až budete hotovi, stiskněte „Uložit fakturační údaje“." },
        { note: "Sazby DPH a to, co musí být na faktuře, se v jednotlivých zemích liší. Číslo 20 ve videu je jen příklad ukázkového salonu. Zeptejte se své účetní nebo na finančním úřadě tam, kde podnikáte, abyste zadali správné hodnoty.", kind: "warn", title: "Daňová pravidla se v jednotlivých zemích liší" },
        { p: "Tuto část popisuje také návod [storno podmínky a platby salonu](lesson:thanh-toan-chinh-sach), kde nastavíte i lhůtu pro zrušení a bankovní údaje pro převody." },
      ],
    },
    {
      id: "zaznamenani-platby-v-hotovosti-bankovnim-prevodem-a-darkovym",
      title: "Zaznamenání platby v hotovosti, bankovním převodem a dárkovým poukazem",
      blocks: [
        { p: "Pokladna nabízí v části „Payment method“ tři možnosti. Vyberte tu, která odpovídá tomu, jak zákazník právě zaplatil:" },
        {
          table: {
            head: ["Způsob", "Kdy ho zvolit"],
            rows: [
              ["„Cash“", "Zákazník platí hotově u pultu"],
              ["„Bank transfer“", "Zákazník platí přes banku, například převodem"],
              ["„Gift card“", "Zákazník platí jedním z dárkových poukazů salonu"],
            ],
          },
        },
        { img: { src: shot("payment-method-cash-bank-transfer-gift-card"), alt: "Okno Pay at the counter s relaxační masáží za 70 EUR, celkem 70,00 € a způsoby platby Cash, Bank transfer a Gift card, přičemž Bank transfer je orámovaný zlatě" } },
        { p: "Správná volba způsobu platby drží přehledy příjmů přesné. Na konci dne by hotovost v zásuvce měla odpovídat součtu všech plateb „Cash“. Jediná špatná volba znamená pokladnu, která nesedí, a nikdo neví proč." },
        { p: "Nad způsobem platby jsou služba s cenou a řádek „Total“. Cenu můžete v případě potřeby změnit, například když zákazník oproti rezervaci něco přidal nebo vynechal. Pod tím je „Add info to the receipt“ pro poznámku k této platbě." },
        { p: "Pokud salon dárkové poukazy zatím neprodává, zjistěte, jak je zavést, v lekci o [dárkových poukazech salonu](lesson:the-qua-tang-salon)." },
      ],
    },
    {
      id: "tri-zpusoby-jak-poslat-fakturu-stazeni-e-mail-nebo-qr-kod",
      title: "Tři způsoby, jak poslat fakturu: stažení, e-mail nebo QR kód",
      blocks: [
        { p: "Když stisknete „Confirm payment“, obrazovka ukáže „Payment confirmed“ s číslem faktury a částkou. Hned pod tím jsou tři způsoby, jak fakturu dostat k zákazníkovi:" },
        {
          table: {
            head: ["Způsob", "Co uděláte", "Hodí se pro"],
            rows: [
              ["Otevřít fakturu", "Stiskněte „View / download invoice“", "Kontrolu faktury nebo stažení souboru"],
              ["E-mail", "Zadejte e-mail zákazníka do „Email the invoice“ a stiskněte „Send“", "Zákazníky, kteří chtějí fakturu ve schránce, aby si ji uložili nebo přeposlali"],
              ["QR kód", "Stiskněte „Show QR code“ a nechte zákazníka obrazovku naskenovat", "Zákazníky, kteří ji chtějí hned v telefonu, bez e-mailu"],
            ],
          },
        },
        { img: { src: shot("payment-confirmed-view-download-invoice"), alt: "Obrazovka Payment confirmed s číslem faktury, 70,00 €, tlačítkem View / download invoice orámovaným zlatě, polem Email the invoice a tlačítkem Show QR code" } },
        { p: "QR kód je nejrychlejší možnost, když zákazník stojí před vámi: naskenuje ho, faktura se otevře v jeho telefonu a vy se nemusíte ptát na e-mail a přepisovat ho. Jak skenování a opětovné otevření faktury vypadá z pohledu zákazníka, popisuje návod [faktura ze salonu přes QR kód](lesson:hoa-don)." },
        { img: { src: shot("show-qr-code-for-invoice"), alt: "Obrazovka Payment confirmed s tlačítkem Show QR code orámovaným zlatě, pod View / download invoice a polem Email the invoice" } },
      ],
    },
    {
      id: "caste-situace-u-pokladny",
      title: "Časté situace u pokladny",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Stisknete potvrzení, ale stránka chce fakturační údaje", "Jděte do „Nastavení“, vyplňte „Fakturační údaje“ a stiskněte „Uložit fakturační údaje“. Pak se vraťte a platbu potvrďte"],
              ["Přijatá částka se liší od ceny v rezervaci", "Před stisknutím „Confirm payment“ změňte cenu v pokladně"],
              ["Zákazník nechce e-mail", "Stiskněte „Show QR code“, aby fakturu mohl naskenovat a stáhnout"],
              ["Zákazník platí dárkovým poukazem", "V části „Payment method“ zvolte „Gift card“"],
              ["Potřebujete k této platbě poznámku", "Napište ji do „Add info to the receipt“"],
            ],
          },
        },
        { p: "Pokladna zaznamenává, co zákazník zaplatil. Pokud má salon víc zaměstnanců a chcete vědět, kolik který vybral včetně spropitného, přečtěte si návod k [přehledům příjmů zaměstnanců](lesson:doanh-thu-nhan-vien). Všechno ostatní v kalendáři, od přidávání rezervací po označování nedostavení se, najdete v návodu ke [kalendáři rezervací salonu](lesson:lich-hen)." },
      ],
    },
  ],
  howTo: {
    title: "Jak vyúčtovat zákazníka a poslat fakturu ve VaraaAi krok za krokem",
    id: "jak-vyuctovat-zakaznika-a-poslat-fakturu-ve-varaaai-krok-za",
    after: "fakturacni-udaje-vaseho-salonu-jednorazova-prace-pred-prijet",
    lead: "První krok uděláte jednou. Dalších pět se opakuje u každého zákazníka, který přijde platit, v pořadí podle videa k lekci.",
    steps: [
      {
        name: "Vyplňte „Fakturační údaje“ v „Nastavení“",
        text: "Otevřete „Nastavení“ a sjeďte dolů k „Fakturační údaje“. Zadejte „Název firmy“, „Adresa firmy“, „IČO / DIČ“ a „DPH (%)“ a stiskněte „Uložit fakturační údaje“. Uděláte to jen jednou.",
        image: { src: shot("vat-and-save-invoice-details"), alt: "Pole Company address, Business ID / tax number a VAT (%) s polem VAT orámovaným zlatě a pod nimi tlačítko Save invoice details" },
      },
      {
        name: "Otevřete „Rezervace“ a klepněte na rezervaci zákazníka",
        text: "Když je zákazník obsloužen a přijde k pultu, otevřete „Rezervace“ a klepněte na jeho rezervaci. Detail ukazuje službu, čas a částku k vybrání.",
        image: { src: shot("open-the-customers-booking"), alt: "Denní kalendář tří zaměstnanců s rezervací relaxační masáže Sofie Rossi od 10:45 do 11:45 ve sloupci zaměstnankyně Léa, orámovanou zlatě" },
      },
      {
        name: "Stiskněte „Pay at the counter“",
        text: "V detailu rezervace stiskněte „Pay at the counter“. Pokladna se otevře se službou a cenou převzatými z rezervace, takže je nemusíte psát znovu.",
        image: { src: shot("pay-at-the-counter-in-booking-details"), alt: "Detail rezervace relaxační masáže s 70,00 € k vybrání a tlačítkem Pay at the counter orámovaným zlatě vedle Complete" },
      },
      {
        name: "Zkontrolujte částku a zvolte „Payment method“",
        text: "Prohlédněte si řádek „Total“ a v případě potřeby změňte cenu. Pak zvolte „Payment method“: „Cash“, „Bank transfer“ nebo „Gift card“ podle toho, jak zákazník právě zaplatil.",
        image: { src: shot("check-total-before-payment"), alt: "Okno Pay at the counter s řádkem relaxační masáže za 70 EUR a částkou Total 70,00 € orámovanou zlatě, pod ní způsoby platby" },
      },
      {
        name: "Stiskněte „Confirm payment“",
        text: "V případě potřeby přidejte poznámku do „Add info to the receipt“. Pak stiskněte „Confirm payment“. Obrazovka ukáže „Payment confirmed“ s číslem faktury.",
        image: { src: shot("add-info-to-receipt-confirm-payment"), alt: "Okno Pay at the counter s polem Add info to the receipt a černým tlačítkem Confirm payment orámovaným zlatě vedle Cancel" },
      },
      {
        name: "Pošlete zákazníkovi fakturu",
        text: "Stisknutím „View / download invoice“ ji otevřete. Chcete-li ji poslat, zadejte e-mail zákazníka do „Email the invoice“ a stiskněte „Send“. Nebo stiskněte „Show QR code“: zákazník ho naskenuje a faktura se otevře v jeho telefonu.",
        image: { src: shot("email-the-invoice-send"), alt: "Obrazovka Payment confirmed s polem Email the invoice a tlačítkem Send orámovanými zlatě, pod nimi Show QR code a Close" },
      },
    ],
  },
  faq: [
    {
      q: "Co musím udělat před potvrzením první platby ve VaraaAi?",
      a: "Vyplnit v „Nastavení“ fakturační údaje: název firmy, adresu firmy, identifikační číslo a DPH. Ty se objeví na faktuře. Dokud nejsou vyplněné, nelze platby potvrzovat a stránka vám připomene, abyste je nejdřív doplnili v Nastavení.",
    },
    {
      q: "Kolik způsobů platby u pokladny mohu zvolit?",
      a: "Tři: „Cash“, „Bank transfer“ a „Gift card“. Zvolte ten, který odpovídá tomu, jak zákazník zaplatil, aby přehledy příjmů zůstaly přesné.",
    },
    {
      q: "Jak zákazník dostane fakturu hned do telefonu?",
      a: "Po potvrzení platby stiskněte „Show QR code“ a nechte zákazníka kód naskenovat. Faktura se mu otevře v telefonu. Můžete také zadat jeho e-mail a stisknout „Send“.",
    },
    {
      q: "Mohu u pokladny změnit cenu?",
      a: "Ano. Pokladna ukazuje celkovou částku převzatou z rezervace a před stisknutím „Confirm payment“ můžete cenu v případě potřeby změnit.",
    },
    {
      q: "Kde začnu s vyúčtováním zákazníka v pokladním systému salonu?",
      a: "Na stránce „Rezervace“. Klepnutím na rezervaci zákazníka otevřete detail a pak stiskněte „Pay at the counter“. Pokladna se otevře se službou a celkovou částkou této rezervace.",
    },
    {
      q: "Jakou sazbu DPH mám zadat na fakturách salonu?",
      a: "„DPH (%)“ zadáváte sami v části „Fakturační údaje“. Sazby se v jednotlivých zemích liší, takže se zeptejte své účetní nebo na finančním úřadě tam, kde salon působí, abyste to zadali správně.",
    },
  ],
  related: ["lich-hen", "doanh-thu-nhan-vien", "thanh-toan-chinh-sach", "the-qua-tang-salon"],
};

export default article;
