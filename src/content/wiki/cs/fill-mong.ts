import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fill-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "doplneni-nehtu-postup-gel-a-akryl",
  lesson: "fill-mong",
  category: "nail",
  title: "Doplnění nehtů: postup u gelu a akrylu v 10 krocích, od odpilování odlepeného po nový apex",
  metaTitle: "Doplnění nehtů: postup u gelu a akrylu v 10 krocích",
  metaDescription:
    "Doplnění nehtů krok za krokem u stavebního gelu a akrylu: hledání odlepení, ztenčení staré vrstvy, vyhlazení přechodu, bonder na narostlé části a nový apex.",
  keyword: "doplnění nehtů postup",
  keywords: ["doplnění gelových nehtů postup", "doplnění akrylových nehtů postup", "doplnění stavebního gelu krok za krokem", "doplnění nehtů jak na to", "jak odpilovat odlepený gel před doplněním", "doplnění akrylu", "doplnění nehtů pro začátečníky"],
  excerpt: "Jak doplnit sadu ze stavebního gelu nebo akrylu, která drží pár týdnů: deset kroků popořadě, v čem se gel a akryl liší, jak najít skryté odlepení a čemu se vyhnout.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dam-mong-cho-khach-tai-salon"),
    alt: "Nehtová designérka s tmavými vlasy v nízkém drdolu a v černých rukavicích pracuje na nehtech blonďaté klientky u bílého kamenného stolu pod křišťálovým lustrem",
  },
  takeaways: [
    "Tři věci platí při celém doplnění: **nikdy nedoplňovat přes odlepení**, nepilovat přírodní nehet ani kůži a apex vytvořit znovu na správném místě.",
    "Každý nehet zkontrolujte při dobrém světle a nakloňte ho sem a tam. Malé odlepení je často jen **slabá čárka na okraji**.",
    "Starý produkt před stavbou ztenčete, hlavně starý apex, který se posunul dopředu.",
    "Spojovací vrstva (báze, bonder nebo primer) jde **jen na narostlou část**, s jemnou mezerou od kůže.",
    "Další doplnění objednejte, než klientka odejde: u gelu zhruba za 3–4 týdny, u akrylu zhruba za 2–3 týdny.",
  ],
  intro: [
    "Postup doplnění nehtů správně začíná pilníkem, ne gelem ani akrylem. Sada, kterou klientka přinese, několik týdnů rostla: u kůžičky je nový nehet, apex se posunul dopředu a někde může být odlepený okraj, který je velmi těžké vidět. Tyto tři věci se řeší jako první a teprve potom přijde nový produkt.",
    "Článek vychází z lekce VaraaAi Academy „Doplnění stavebního gelu a akrylu: praktický postup krok za krokem“ z kurzu Nehty. Postup je pro stavební gel a akryl stejný a místa, kde se liší, jsou označena. Na konci zvládnete celé doplnění, od první kontroly po objednání dalšího termínu.",
  ],
  sections: [
    {
      id: "tri-pravidla-a-sady-ktere-se-nemaji-doplnovat",
      title: "Tři pravidla a sady, které se nemají doplňovat",
      blocks: [
        {
          ol: [
            "**Nikdy nedoplňovat přes odlepení.** Cokoli odlepeného se nejdřív odpilovává.",
            "**Nikdy nepilovat přírodní nehet ani kůži.** Narostlá část u kůžičky je pořád tenká a měkká.",
            "**Apex vytvořit znovu na správném místě.** Nejvyšší bod se vrací nad zátěžovou oblast, jako v den, kdy se sada dělala poprvé.",
          ],
        },
        { p: "Ne každou sadu, která přijde na termín, lze doplnit. Velké odlepené plochy, vzduchové bubliny, změna barvy, nehet, který bolí nebo je zarudlý a oteklý, znamenají, že se nedoplňuje: sundejte všechno, nebo klientce doporučte lékaře." },
        { img: { src: img("mong-ho-mang-lon-co-tui-khi-khong-dam"), alt: "Detail narostlého gelového nehtu s velkou stříbřitě bílou vzduchovou bublinou pod gelem, která pokrývá téměř polovinu nehtu", caption: "Velká odlepená plocha se vzduchovou bublinou pod ní: tuto sadu je třeba úplně sundat a udělat znovu, ne doplnit." } },
        { p: "Důvody každého pravidla a jak poznat, které sady lze doplnit a které se musí sundat, jsou v teoretickém článku [co je doplnění nehtů](lesson:fill-mong-hieu-dung). Když se musí sundat všechno, postupujte podle [jak řádně sundat gel](lesson:thao-gel)." },
      ],
    },
    {
      id: "v-cem-se-doplneni-stavebniho-gelu-lisi-od-doplneni-akrylu",
      title: "V čem se doplnění stavebního gelu liší od doplnění akrylu",
      blocks: [
        { p: "Prvních šest kroků je úplně stejných. Oba systémy se rozcházejí až u spojovací vrstvy a stavby." },
        {
          table: {
            head: ["Fáze", "Stavební gel", "Akryl"],
            rows: [
              ["Spojovací vrstva na narostlé části", "Báze nebo bonder značky; vytvrzuje se, nebo ne, podle pokynů", "Primer, nanesený velmi tence, jen na přírodní nehet"],
              ["Stavba", "Velmi tenká vrstva přes celý nehet, pak kapka doprostřed, rozetřená ke kůžičce, bokům a špičce", "Malá, o něco mokřejší kulička u kůžičky; pak kulička na zátěžovou oblast"],
              ["Vytvoření apexu", "Prst na pár vteřin otočte, aby se gel srazil", "Druhou kuličku přitlačte a roztáhněte tak, aby splynula se starým produktem"],
              ["Vytvrzení", "Vytvrzujte po celou dobu, kterou značka doporučuje", "Počkejte dobu podle značky; poklepejte násadou štětce a poslouchejte suché cvaknutí"],
              ["Další doplnění", "Zhruba za 3–4 týdny", "Zhruba za 2–3 týdny"],
            ],
          },
        },
        { p: "Techniku kuličky pro každý systém popisuje samostatný praktický článek: [jak nanést stavební gel](lesson:builder-gel) a [postup na akrylové nehty](lesson:dap-bot-acrylic). Při doplnění používáte úplně stejné pohyby na menší ploše." },
      ],
    },
    {
      id: "jak-najit-skryte-odlepeni-a-par-slov-o-frezce",
      title: "Jak najít skryté odlepení a pár slov o frézce",
      blocks: [
        { p: "Malé odlepení se snadno přehlédne, protože je to často jen slabá čárka na okraji produktu. Podívejte se na kůžičku a podél obou bočních stěn při dobrém světle a prst nakloňte sem a tam, aby světlo klouzalo po nehtu." },
        { note: "Po odpilování odlepení nehet pod světlem ještě jednou nakloňte. Slabá bílá čárka na okraji znamená, že je stále odlepený: pilujte dál, nepřekrývejte ho.", kind: "tip", title: "Znovu zkontrolujte pod světlem" },
        { p: "Pokud pilujete dál a pořád je odlepený, nebo se uvolnila celá oblast, přestaňte. Tuto sadu je třeba úplně sundat a udělat znovu. Nedloubejte do ní a neodtrhávejte odlepenou část, protože s sebou stáhne vrstvy přírodního nehtu." },
        { note: "Frézku (e-file) používejte až po řádném zaškolení: střední otáčky, nástavec vždy na produktu, nikdy u kůžičky ani u kůže. Dokud nemáte potřebný výcvik, používejte ruční pilník.", kind: "warn", title: "Frézka" },
      ],
    },
    {
      id: "caste-chyby-pri-doplneni-a-jak-se-jim-vyhnout",
      title: "Časté chyby při doplnění a jak se jim vyhnout",
      blocks: [
        {
          table: {
            head: ["Chyba", "Výsledek", "Co dělat místo toho"],
            rows: [
              ["Stavba přes odlepení", "Zapečetí se vlhkost a nečistoty a nová vrstva se velmi rychle odlepí", "Odlepení odpilujte, dokud není okraj přilepený a v rovině s nehtem"],
              ["Neztenčení starého produktu", "Není místo na nový apex; sada je s každým doplněním tlustší a těžší", "Zmenšete objem, hlavně starý apex, který se posunul dopředu"],
              ["Ponechání schůdku mezi starým produktem a narostlou částí", "Přes novou vrstvu prosvítá hrana", "Schůdek lehce zapilujte, dokud není tenký a plochý, bez hrany, kterou by šlo nahmatat"],
              ["Bonder na kůži nebo přes celý nehet", "Produkt se dotýká kůže, snáz se odlepuje a může způsobit alergii", "Jen na narostlou část; na starý produkt jen když to značka uvádí"],
              ["Velká tlustá akrylová kulička u kůžičky", "Tlustý okraj, který snadno odskočí", "Malá kulička, velmi tence přitlačená ke kůži, aniž by se jí dotýkala"],
            ],
          },
        },
      ],
    },
    {
      id: "po-doplneni-rady-uklid-a-objednani",
      title: "Po doplnění: rady, úklid a objednání",
      blocks: [
        { p: "Než klientka odejde, objednejte další doplnění: u gelu zhruba za 3–4 týdny, u akrylu zhruba za 2–3 týdny. Řekněte jí, že když se něco odlepí, nemá na tom dloubat ani to odtrhávat, ale vrátit se včas do salonu." },
        {
          ul: [
            "Použité pilníky, leštičky a ubrousky patří do koše s víkem.",
            "Kovové nástroje se vyčistí a sterilizují.",
            "Lahvičky s gelem a miska na akryl se pevně zavřou.",
          ],
        },
        { p: "Ve VaraaAi [vytvoříte samostatné služby](lesson:dich-vu), „Doplnění gelu“ a „Doplnění akrylu“, se skutečnou délkou ve vašem salonu, aby se kalendář nepřekrýval, když si klientky doplnění rezervují samy. Další doplnění zapíšete u pultu do [kalendáře rezervací](lesson:lich-hen). Nehty, které se odlepují nebo lámou, poznamenejte do [karty klientky](lesson:khach-hang), abyste příště věděli, co upravit." },
      ],
    },
  ],
  howTo: {
    title: "Doplnění nehtů: postup u gelu a akrylu krok za krokem",
    id: "doplneni-nehtu-postup-u-gelu-a-akrylu-krok-za-krokem",
    after: "tri-pravidla-a-sady-ktere-se-nemaji-doplnovat",
    lead: "Deset kroků odpovídá pořadí v lekčním videu. Prvních šest používá jen pilníky, leštičky a ubrousky a rozhodují o tom, jestli sada vydrží.",
    supplies: [
      "Sterilizovaný zatlačovač kůžičky",
      "Pilníky, jemná leštička, štěteček na prach",
      "Ubrousky nepouštějící vlákna a cleaner na nehty",
      "Správná spojovací vrstva: báze nebo bonder značky gelu, nebo primer značky akrylu",
      "Stavební gel a lampa, nebo akrylová tekutina, prášek a akrylový štětec",
      "Odsávání u stolu, rouška, rukavice",
      "Barevný gel, pokud ho klientka chce, top coat, olejíček na nehtovou kůžičku",
    ],
    steps: [
      {
        name: "Konzultace a kontrola",
        text: "Umyjte a vydezinfikujte ruce sobě i klientce. Zeptejte se, jestli se v posledních týdnech nějaký nehet ulomil, odlepil nebo bolel, pak si každý nehet pozorně prohlédněte při dobrém světle a prst naklánějte sem a tam. Velké odlepené plochy, vzduchové bubliny, změna barvy, bolest nebo zarudlá oteklá kůže znamenají, že se nedoplňuje. Poznamenejte si nehty, které se odlepují nebo lámou, abyste příště mohli upravit postup.",
        image: { src: img("kiem-tra-mong-da-moc-duoi-anh-den"), alt: "Nehtová designérka v černých rukavicích zvedá klientce ruku pod mosaznou stolní lampou a naklání narostlé gelové nehty, aby je prohlédla", caption: "Každý nehet nakloňte pod lampou: malé odlepení je vidět jen jako slabá čárka na okraji." },
      },
      {
        name: "Připravte narostlou část",
        text: "S narostlou částí zacházejte jako s čerstvým nehtem a připravte ji jako u [gel laku](lesson:son-gel): pracujte nasucho bez odmáčení, jemně zatlačte kůžičku a odstraňte tenkou vrstvu kůže přilepenou na novém nehtu. Leštičkou velmi lehce přejeďte jen po narostlé části, jen aby zmizel lesk. Nehet neztenčujte.",
        image: { src: img("day-da-tren-phan-mong-moi-moc"), alt: "Ocelový zatlačovač kůžičky držený pod úhlem na proužku nového přírodního nehtu u kůžičky, před ním stará vrstva gelu" },
      },
      {
        name: "Odpilujte odlepení",
        text: "Najděte okraj produktu u kůžičky a podél obou bočních stěn. Všude, kde se odlepil, jemně pilujte, dokud odlepení nezmizí a zbývající okraj není pevně přilepený a v rovině s nehtem. Pak se znovu pozorně podívejte pod lampou. Nedloubejte do něj a neodtrhávejte odlepenou část.",
      },
      {
        name: "Ztenčete starý produkt",
        text: "Pilník položte naplocho na nehet a zmenšete objem, hlavně starého apexu, který se posunul dopředu. Pokud nehty příliš narostly, zastřihněte je a zapilujte kratší, při zachování tvaru, který klientka zvolila. Cílem je stará vrstva rovnoměrně tenká a úhledná, která nechává místo, aby nová vrstva mohla znovu vytvořit apex. Nepilujte starou vrstvu skrz až na přírodní nehet.",
      },
      {
        name: "Vyhlaďte přechod",
        text: "Tam, kde se starý produkt setkává s narostlou částí, je obvykle malý schůdek. Jemně ho zapilujte, až se zeštíhlí, bude plochý a v rovině s novým nehtem, takže už nehmatáte žádnou hranu. Pilujte naplocho, lehkou rukou a pilník držte dál od kůže u kůžičky.",
        image: { src: img("duong-noi-lop-cu-va-mong-moi-da-dua-lien"), alt: "Detail nehtu, jehož starý gel je zapilovaný do tenka a matný, okraj plynule přechází do proužku nového přírodního nehtu bez schůdku", caption: "Po kroku 5: starý produkt je tenký a rovnoměrně matný, bez schůdku tam, kde přechází do narostlé části." },
      },
      {
        name: "Odmastěte",
        text: "S běžícím odsáváním smeťte všechen prach místo odfoukávání, pak celý nehet otřete ubrouskem nepouštějícím vlákna a cleanerem na nehty. Od této chvíle se nehtové plotýnky nedotýkejte prsty.",
        image: { src: img("lau-sach-mong-bang-bong-khong-xo"), alt: "Nehtová designérka v černých rukavicích obtáčí malý přeložený ubrousek nepouštějící vlákna kolem konečku ukazováčku klientky, aby nehet odmastila" },
      },
      {
        name: "Naneste spojovací vrstvu na narostlou část",
        text: "Spojovací vrstva jde jen na nový přírodní nehet, s jemnou mezerou od kůže. Nerozetírejte ji přes starý produkt, pokud to značka neuvádí. U gelu je to báze nebo bonder značky, vytvrzovaný, nebo ne, podle pokynů. U akrylu je to primer, nanesený velmi tence, jen na přírodní nehet.",
        image: { src: img("lop-bam-chi-tren-phan-mong-moi-moc"), alt: "Špička malého štětce nanáší lesklý mokrý proužek bonderu na nový přírodní nehet u kůžičky, zatímco starý gel zůstává matný", caption: "Leskne se jen proužek narostlé části. Mezi bonderem a kůží zůstává jemná mezera." },
      },
      {
        name: "Stavba a nové vytvoření apexu",
        text: "Stavební gel: velmi tenká vrstva přes celý nehet, aby se nový gel spojil se starým, pak kapka doprostřed, jemně rozetřená ke kůžičce a zastavená na šířku vlasu od kůže, pak ven k bokům a ke špičce. Prst na pár vteřin otočte, aby se gel srazil do apexu, otočte ho zpět, zkontrolujte a vytvrzujte po celou dobu; když klientka cítí teplo, vytáhne ruku na pár vteřin a vytvrzování pokračuje. Akryl: malá, o něco mokřejší první kulička na narostlé části u kůžičky, velmi tence přitlačená ke kůži, aniž by se jí dotýkala. Druhá kulička jde na zátěžovou oblast a roztáhne se tak, aby splynula se starým produktem a znovu vytvořila apex; pak nechte zatuhnout.",
        image: { src: img("hat-builder-gel-o-giua-mong-khi-dam"), alt: "Plochý štětec právě položil kulatou kapku stavebního gelu doprostřed zbroušeného nehtu, narostlá část u kůžičky se leskne bází" },
      },
      {
        name: "Závěrečné pilování",
        text: "Povrch zapilujte do hladka a zachovejte apex, který jste právě vytvořili. Vyrovnejte boční stěny a srovnejte špičku. U kůžičky, kde se nová vrstva ztenčuje, ji nechte splynout s přírodním nehtem, aniž byste pilovali přírodní nehet nebo se dotkli kůže. Smeťte prach, odmastěte a zkontrolujte shora, z boku i zepředu: tenký u kůžičky, mírně vysoký nad zátěžovou oblastí, tenký na špičce.",
      },
      {
        name: "Barva, top coat a olejíček",
        text: "Barvu a top coat naneste jako u gel laku: tenké vrstvy, zapečetěný volný okraj, vytvrzené po celou dobu. Na kůži kolem každého nehtu kápněte kapku olejíčku, jemně vmasírujte a objednejte další doplnění.",
      },
    ],
  },
  faq: [
    {
      q: "Jaký je postup doplnění nehtů?",
      a: "Deset kroků: konzultace a kontrola, příprava narostlé části, odpilování odlepení, ztenčení starého produktu, vyhlazení přechodu, odmaštění, spojovací vrstva na narostlé části, stavba a nové vytvoření apexu, závěrečné pilování, pak barva, top coat a olejíček. Další doplnění se objednává, než klientka odejde.",
    },
    {
      q: "Kam jde při doplnění báze nebo primer?",
      a: "Jen na nový přírodní nehet, který narostl, s jemnou mezerou od kůže. Nerozetírá se přes starý produkt, pokud to značka neuvádí. Spojovací vrstva se nikdy nesmí dotknout kůže.",
    },
    {
      q: "Musí se před doplněním starý gel nebo akryl zapilovat?",
      a: "Ano. Starý produkt se ztenčuje, hlavně starý apex, který se posunul dopředu, aby měla nová vrstva místo znovu vytvořit apex nad zátěžovou oblastí. Starou vrstvu ale nikdy nepilujete skrz až na přírodní nehet.",
    },
    {
      q: "Jak se doplnění akrylu liší od doplnění gelu?",
      a: "U spojovací vrstvy a stavby. Akryl používá primer nanesený velmi tence na přírodní nehet, pak malou kuličku u kůžičky a kuličku na zátěžovou oblast, a tuhne na vzduchu. Gel používá bázi nebo bonder značky, kapku doprostřed, otočený prst pro vytvoření apexu a vytvrzení v lampě.",
    },
    {
      q: "Co dělat, když odlepení po pilování pořád zůstává?",
      a: "Přestaňte. Velkou odlepenou plochu nelze doplnit a sada se musí úplně sundat a udělat znovu. Nepřidávejte produkt, abyste ji zapečetili, a neodtrhávejte odlepenou část, protože to poškodí přírodní nehet.",
    },
    {
      q: "Dá se při doplnění použít frézka?",
      a: "Jen po řádném zaškolení. Používejte střední otáčky, držte nástavec stále na produktu a nikdy ho nepřibližujte ke kůžičce ani ke kůži. Dokud nemáte potřebný výcvik, používejte ruční pilník.",
    },
  ],
  related: ["fill-mong-hieu-dung", "builder-gel", "dap-bot-acrylic", "thao-gel"],
};

export default article;
