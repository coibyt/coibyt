import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fill-mong-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-je-doplneni-nehtu-gel-a-akryl",
  lesson: "fill-mong-hieu-dung",
  category: "nail",
  title: "Co je doplnění nehtů? Doplnění gelu a akrylu: jak často a kdy se musí sundat všechno",
  metaTitle: "Co je doplnění nehtů? Jak často a kdy sundat všechno",
  metaDescription:
    "Co je doplnění nehtů, proč se nehty bez něj lámou, jak často doplňovat gel a akryl, kdy doplnit a kdy sundat všechno a proč nikdy nestavět přes odlepení.",
  keyword: "co je doplnění nehtů",
  keywords: ["jak často doplňovat gelové nehty", "jak často doplňovat akrylové nehty", "doplnění, nebo úplné sundání nehtů", "dá se doplnit odlepený gel", "proč se nehty lámou před doplněním", "doplnění stavebního gelu", "dá se dát gel na akryl"],
  excerpt: "Doplnění znovu vyvažuje sadu z gelu nebo akrylu po několika týdnech růstu. Proč se musí dělat včas, kdy je doplnění možné a kdy se musí sundat všechno.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-tu-van-lich-dam-mong-cho-khach"),
    alt: "Nehtová designérka v černých rukavicích drží klientce ruku a něco jí vysvětluje u kamenného stolu v elegantním salonu, hnědovlasá klientka se při poslechu usmívá",
  },
  takeaways: [
    "Jak nehet roste, bere s sebou produkt: u kůžičky se objeví pás holého nehtu a **apex se posouvá ke špičce**.",
    "Obvyklé intervaly doplnění: **stavební gel zhruba každé 3–4 týdny, akryl zhruba každé 2–3 týdny**. Rychlý růst nebo těžká práce rukama znamenají objednat dřív.",
    "Doplňujte, dokud je starý produkt ještě dobře přilepený. Velké odlepené plochy nebo vzduchové bubliny znamenají sundat všechno. Změna barvy, bolest nebo zarudlá oteklá kůže znamenají, že se nedoplňuje, a doporučte lékaře.",
    "**Nikdy nedávejte produkt přes odlepení.** Odlepení odpilujte, dokud zbývající okraj není přilepený a v rovině s nehtem.",
    "Doplnění znovu vyvažuje sadu: ztenčit starý produkt, pokrýt narostlou část a znovu vytvořit apex nad zátěžovou oblastí.",
  ],
  intro: [
    "Co je doplnění nehtů a proč každý salon zve klientky zpět po několika týdnech? Klientce se stavebním gelem nebo akrylem brzy pod sadou roste přírodní nehet a sada potřebuje doplnění, někdy se říká také fill nebo rebalance. Provedené správně vydrží sada velmi dlouho a zůstane vyvážená a pevná. Provedené špatně nebo pozdě se nehty lámou a odlepují a klientka obviňuje produkt.",
    "Článek vychází z lekce VaraaAi Academy „Doplnění: pochopte je, aby nehty zůstaly vyvážené a pevné“ z kurzu Nehty. Na konci dokážete klientce vysvětlit, proč musí doplnění přijít včas, budete vědět, kdy doplnit a kdy sundat všechno, a pochopíte, proč se produkt nikdy nesmí dávat přes odlepení.",
  ],
  sections: [
    {
      id: "co-je-doplneni-nehtu-a-co-se-deje-se-sadou-kdyz-nehty-rostou",
      title: "Co je doplnění nehtů a co se děje se sadou, když nehty rostou",
      blocks: [
        { p: "Přírodní nehet každý den trochu naroste a bere s sebou gel nebo akryl. U kůžičky se objeví proužek nového přírodního nehtu, který nic nekryje. Proužek se každý týden rozšiřuje a tam, kde stará vrstva končí, je malý schůdek." },
        { img: { src: img("mong-moc-ra-lo-khoang-mong-that-o-chan-mong"), alt: "Detail shora na narostlý akrylový nehet, u kůžičky pás světlého přírodního nehtu a pak schůdek, kde začíná starý produkt", caption: "Po několika týdnech: pás nového nehtu u kůžičky a schůdek tam, kde starý produkt končí." } },
        { p: "Mezeru vidí každý. Důležitější je to, co vidět hůř: apex. V den služby leží apex přímo nad zátěžovou oblastí, lehce směrem dozadu. Jak nehet roste, apex se pomalu posouvá také ke špičce. Nejsilnější část je teď vpředu a nehet je dlouhý a nahoře těžký." },
        { img: { src: img("diem-apex-dung-cho-ngay-moi-lam"), alt: "Nehet pokrytý čirým růžovým gelem z boku, nejvyšší bod gelu leží zhruba uprostřed nehtu", caption: "V den služby: nejvyšší bod leží nad zátěžovou oblastí." } },
        { img: { src: img("apex-troi-ra-dau-mong-sau-vai-tuan"), alt: "Narostlý gelový nehet z boku, nejsilnější část gelu je posunutá ke špičce a u kůžičky je vidět holý přírodní nehet", caption: "O pár týdnů později: nejsilnější část se posunula dopředu a nehet je dlouhý a nahoře těžký." } },
        { p: "Představte si páku. Čím je špička delší a těžší, tím víc síly jde do zátěžové oblasti pokaždé, když klientka píše, otevírá víčko nebo narazí rukou. A tato oblast už není podepřená apexem. Výsledkem je nehet, který se právě tam zlomí napříč, nebo produkt, který u kůžičky odskočí a postupně se odlepí." },
      ],
    },
    {
      id: "jak-casto-se-ma-delat-doplneni-nehtu",
      title: "Jak často se má dělat doplnění nehtů",
      blocks: [
        { p: "Nečekejte, až se nehet zlomí nebo odlepí, abyste doplnění objednali. Dvě níže uvedené hodnoty jsou obvyklé rozmezí." },
        {
          table: {
            head: ["Typ sady", "Obvyklý interval doplnění"],
            rows: [
              ["Stavební gel", "Zhruba každé 3–4 týdny"],
              ["Akryl", "Zhruba každé 2–3 týdny"],
            ],
          },
        },
        { p: "Správná hodnota pro každou klientku záleží také na tom, jak rychle jí nehty rostou, co dělá rukama a na značce produktu. Rychle rostoucí nehty nebo těžká práce rukama znamenají objednat dřív." },
      ],
    },
    {
      id: "doplneni-nebo-uplne-sundani",
      title: "Doplnění, nebo úplné sundání",
      blocks: [
        { p: "Když klientka přijde, je to vždy první otázka. Odpověď je ve stavu starého produktu." },
        {
          table: {
            head: ["Co vidíte", "Co dělat"],
            rows: [
              ["Starý produkt je stále pevně přilepený, jen s lehkým odlepením na okraji, které odstraní pilník", "Doplnit"],
              ["Starý produkt se odlepil ve velkých plochách se vzduchovými bublinami pod ním", "Sundat všechno a začít znovu"],
              ["Zelená skvrna nebo změna barvy pod odlepením, bolest, zarudlá oteklá kůže, nehet odlepující se od lůžka", "Žádné doplnění, žádný nový produkt; klientce doporučte lékaře"],
            ],
          },
        },
        { img: { src: img("ho-nho-o-mep-chan-mong-con-dam-duoc"), alt: "Detail růžového akrylového nehtu, jehož okraj je u kůžičky lehce zvednutý, zatímco zbytek je stále pevně přilepený k nehtu", caption: "Lehké odlepení na okraji: odlepenou část odpilujte a nehet lze doplnit." } },
        { img: { src: img("vet-xanh-duoi-cho-ho-khong-dam"), alt: "Detail akrylového nehtu odlepujícího se u kůžičky s malou olivově zelenou skvrnou na přírodním nehtu pod mezerou", caption: "Zelená skvrna pod odlepením může být znamením infekce: žádné doplnění, žádná barva přes ni a doporučení lékaře." } },
        { p: "Příznaky, kdy je třeba říct ne, popisuje lekce [Kdy službu neprovádět](lesson:khi-nao-khong-lam). Jak sundat starý produkt bez poškození přírodního nehtu, je v lekci [jak řádně sundat gel](lesson:thao-gel)." },
      ],
    },
    {
      id: "proc-se-nikdy-nesmi-doplnovat-pres-odlepeni",
      title: "Proč se nikdy nesmí doplňovat přes odlepení",
      blocks: [
        { p: "Je to známá scéna: trochu odlepení, hektický den, a tak se gel nebo akryl dá přes ně, aby ho zapečetil. Vypadá to hezky. Ale pod odlepenou částí už se dostala voda, olej a nečistoty. Stavbou přes ně se uvnitř uzavřou, v teple a vlhku. To je místo, kde rostou bakterie a houby, a přírodní nehet pod tím trpí. Nová vrstva se také velmi rychle odlepí." },
        { note: "Všude, kde se odlepil, vše odpilujte, dokud zbývající okraj není pevně přilepený, tenký a v rovině s nehtem. Odlepenou část nepáčte, protože s sebou stáhne vrstvy přírodního nehtu.", kind: "warn", title: "Pravidlo pro odlepení" },
      ],
    },
    {
      id: "gel-na-gel-akryl-na-akryl",
      title: "Gel na gel, akryl na akryl",
      blocks: [
        { p: "Při doplnění se používá stejný typ produktu jako ve staré vrstvě. Pokud chcete použít dva různé typy nebo dvě různé značky, ověřte si, jestli značka uvádí, že je lze používat společně. Mnoho značek vyrábí celý systém, v němž patří spojovací vrstva, gel a top coat k sobě. Když je smícháte náhodně, někdy nepřilnou a někdy nevytvrdnou rovnoměrně." },
        { p: "Abyste si osvěžili, čím se každý systém liší, přečtěte si [co je stavební gel](lesson:builder-gel-hieu-dung) a [co jsou akrylové nehty](lesson:dap-bot-hieu-dung)." },
      ],
    },
    {
      id: "doplneni-je-znovu-vyvazeni",
      title: "Doplnění je znovu vyvážení",
      blocks: [
        { p: "Vyplnit mezeru u kůžičky je ta snadná část. Nejdůležitější úkol doplnění je vrátit stavbu tam, kam patří:" },
        {
          ol: [
            "Starý produkt zapilujte tenčí, hlavně tlustou část, která se posunula dopředu.",
            "Pokud nehty příliš narostly, zkraťte je a zachovejte tvar, který klientka zvolila.",
            "Pokryjte novou narostlou část.",
            "Znovu vytvořte apex nad zátěžovou oblastí, lehce směrem dozadu.",
          ],
        },
        { img: { src: img("lop-cu-da-dua-mong-truoc-khi-dam"), alt: "Detail shora na gelový nehet zapilovaný do tenka do rovnoměrně matného povrchu, černé rukavice designérky jsou pokryté prachem z pilování", caption: "Starý produkt je zapilovaný do tenka a rovnoměrně matný, než se nanese nová vrstva." } },
        { p: "Po doplnění by měl nehet z boku vypadat stejně jako první den. Častá chyba je dělat doplnění za doplněním, aniž by se stará vrstva ztenčila, a pokaždé přidat další vrstvu. Sada je tlustší, tužší a těžší na pohled a úplně ztratí přirozený tvar. Když se starý produkt odlepil na mnoha místech nebo změnil barvu, sundejte všechno a začněte od nuly. To je pro nehty klientky dobré." },
        { note: "Než začnete, podívejte se na sadu z boku a najděte nejvyšší bod. Kam se posunul, tam pilujte tenčeji a nový apex se musí odtud posunout dozadu.", kind: "tip", title: "Přečtěte si sadu, než začnete pilovat" },
      ],
    },
    {
      id: "bezpecne-pilovani-u-kuzicky-prach-a-alergie",
      title: "Bezpečné pilování u kůžičky, prach a alergie",
      blocks: [
        { p: "Oblast u kůžičky vyžaduje mimořádnou opatrnost. To je nový přírodní nehet, pořád tenký a měkký. Leštičkou po něm přejíždějte jen velmi lehce, aby zmizel lesk." },
        {
          ul: [
            "**Nikdy nepilujte přírodní nehet.** S každým doplněním je nehet o něco tenčí, klientka cítí teplo a bolest a nehet postupně slábne.",
            "**Nikdy nepilujte kůži.** Vznikne otevřená rána, vstupní brána pro bakterie.",
            "S ručním pilníkem i s frézkou držte špičku pilníku vždy dál od kůže.",
          ],
        },
        { img: { src: img("tho-nail-deo-khau-trang-dua-mong-co-may-hut"), alt: "Nehtová designérka v ochranných brýlích, roušce a černých rukavicích používá frézku na nehtech klientky vedle otvoru odsávání prachu ve stole", caption: "Doplnění znamená hodně pilování: odsávání u stolu, rouška a rukavice. Frézka je jen pro ty, kdo jsou zaškoleni." } },
        { p: "Doplnění znamená hodně pilování, a tedy hodně prachu. Zapněte odsávání u stolu a noste roušku a rukavice. Prach smetejte a neodfukujte ho. Prach z nedovytvrzeného gelu i gel na kůži mohou způsobit alergii, u klientky i u vás. Víc je v lekci [Alergie a chemické látky](lesson:di-ung-hoa-chat). Pravidla pro produkty a odsávání prachu se liší stát od státu." },
      ],
    },
    {
      id: "co-rict-klientce-a-objednani-dalsiho-doplneni",
      title: "Co říct klientce a objednání dalšího doplnění",
      blocks: [
        { p: "Sada, která dostává doplnění včas a pokaždé se znovu vyváží, vydrží velmi dlouho a přírodní nehty zůstanou zdravé. Sada, kterou necháte přejít, je nahoře těžká a dříve nebo později se zlomí nebo odlepí. Pak se často musí úplně sundat, což klientku stojí víc času i peněz. Proto objednejte další doplnění, než klientka odejde, a vysvětlete jí proč." },
        { p: "Ve VaraaAi další doplnění zapíšete u pultu do [kalendáře rezervací](lesson:lich-hen) a zvolíte, že klientce přijde e-mailem potvrzení a připomínka. Do [karty klientky](lesson:khach-hang) poznamenejte, které její nehty se mají tendenci odlepovat nebo lámat, abyste příště věděli, co upravit. Praktická část doplnění je v článku [postup doplnění nehtů](lesson:fill-mong)." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je doplnění nehtů?",
      a: "Doplnění je návštěva, při které se sada ze stavebního gelu nebo akrylu po několika týdnech růstu předělá. Designérka odpilovává odlepení, ztenčuje starý produkt, pokryje novou narostlou část u kůžičky a znovu vytvoří apex nad zátěžovou oblastí, místo aby všechno sundala a začínala znovu.",
    },
    {
      q: "Jak často se má dělat doplnění nehtů?",
      a: "Obvyklé rozmezí je zhruba každé 3–4 týdny u stavebního gelu a zhruba každé 2–3 týdny u akrylu. Záleží na tom, jak rychle nehty rostou, na práci klientky a na značce. Rychle rostoucí nehty nebo těžká práce rukama znamenají objednat dřív.",
    },
    {
      q: "Proč se nehty lámou, když doplnění přijde pozdě?",
      a: "Protože růst posouvá apex ke špičce. Dlouhá těžká špička funguje jako páka a zátěžová oblast už není podepřená apexem. Nehet se tam zlomí napříč, nebo produkt u kůžičky odskočí.",
    },
    {
      q: "Dá se doplnit nehet, který se odlepil?",
      a: "Ano, pokud je starý produkt stále pevně přilepený a jen na okraji lehce odlepený. Designérka odlepení odpilovává, dokud není okraj přilepený, a pak udělá doplnění. Když se odlepily velké plochy nebo jsou pod produktem vzduchové bubliny, musí se sundat všechno. Produkt se nikdy nedává přes odlepení.",
    },
    {
      q: "Co znamená zelená skvrna pod odlepeným gelem nebo akrylem?",
      a: "Změna barvy pod odlepením může být znamením infekce. Nedoplňujte, nenanášejte nový produkt a nezakrývejte to barvou. Designérka přestane a klientce doporučí lékaře.",
    },
    {
      q: "Dá se akryl doplnit gelem?",
      a: "Pravidlo je používat stejný typ produktu: gel na gel, akryl na akryl. Chcete-li použít jiný typ nebo značku, ověřte si, jestli značka uvádí, že je lze používat společně, protože náhodné míchání nemusí přilnout nebo nemusí vytvrdnout rovnoměrně.",
    },
  ],
  related: ["fill-mong", "builder-gel-hieu-dung", "dap-bot-hieu-dung", "thao-gel-hieu-dung"],
};

export default article;
