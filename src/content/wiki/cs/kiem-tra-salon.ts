import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/kiem-tra-salon/${name}.webp`;
const shot = (name: string) => `/wiki/kiem-tra-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "kontrola-online-prezentace-salonu",
  lesson: "kiem-tra-salon",
  category: "marketing",
  title: "Kontrola online prezentace salonu: zdarma ohodnoťte svůj web, Google, Facebook a Instagram",
  metaTitle: "Kontrola online prezentace salonu: skóre 4 kanálů zdarma",
  metaDescription:
    "Jak použít bezplatnou kontrolu salonu od VaraaAi: skóre online prezentace webu, profilu na Google, Facebooku a Instagramu a seznam, co opravit nejdřív.",
  keyword: "kontrola online prezentace salonu",
  keywords: [
    "jak vypadá můj salon na internetu",
    "skóre online prezentace salonu",
    "marketing salonu: kde začít",
    "profil firmy na Google pro salon",
    "jak klienti najdou nehtové studio na Google",
    "klíčová slova pro nehtový, kadeřnický nebo kosmetický salon",
    "kontrola webu salonu zdarma",
  ],
  excerpt: "Zadejte název a adresu salonu a získáte skóre ze 100 pro web, Google, Facebook a Instagram a přehled, co opravit jako první. Bez e-mailu a bez registrace.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-tim-salon-tren-dien-thoai-truoc-khi-den"),
    alt: "Mladá žena s dlouhými hnědými vlasy sedí na pohovce u okna s pokojovými rostlinami a usmívá se na telefon v rukou",
  },
  takeaways: [
    "Kontrola salonu od VaraaAi je **zdarma, bez e-mailu a bez registrace**. Výsledek se zobrazí přímo na stránce.",
    "Zpráva uvádí **skóre online prezentace** ze 100 a zvláštní skóre pro čtyři kanály: web, profil na Google, Facebook a Instagram.",
    "Každý kanál dostane hodnocení, například **„Strong“** nebo **„Weak“**. Stiskem „View details“ zjistíte proč.",
    "**„Your biggest opportunities“** říká, co udělat jako první, a ke každému bodu patří „What to do“.",
    "Procházejte návrhy jeden po druhém a pak kontrolu spusťte znovu, abyste viděli, jak skóre roste.",
  ],
  intro: [
    "Kontrola online prezentace salonu je lepší první krok v marketingu než reklama nebo každodenní přidávání příspěvků: podíváte se na svůj salon tak, jak ho vidí cizí člověk, který ho našel na internetu. Noví klienti si salon obvykle před návštěvou vyhledají a vidí jen to, co je venku.",
    "Tento návod vychází z lekce VaraaAi Academy „Zkontrolujte, jak váš salon vypadá online“. Použijete bezplatnou kontrolu, pochopíte zprávu a budete vědět, kterého úkolu se chopit jako prvního, abyste získali víc klientů.",
  ],
  sections: [
    {
      id: "proc-zkontrolovat-jak-salon-vypada-online-nez-zacnete-s-mark",
      title: "Proč zkontrolovat, jak salon vypadá online, než začnete s marketingem",
      blocks: [
        { p: "Svůj salon vidíte zevnitř: znáte otevírací dobu, ceny i to, jak se k němu dostat. Nový klient ho vidí zvenčí, na displeji telefonu. Pokud web neukazuje otevírací dobu nebo ceny, nebude volat a ptát se. Přejde na další salon ve výsledcích vyhledávání." },
        { p: "Než tedy začnete věnovat úsilí některému kanálu, zjistěte, které kanály jsou slabé a kde. Nástroj z této lekce ohodnotí web, Google, Facebook a Instagram vašeho salonu a ukáže přesně, co udělat, abyste získali víc klientů. Celé to trvá asi minutu." },
        { p: "Nástroj je otevřený všem. Kontrolu může spustit i salon, který VaraaAi nepoužívá, a také salon bez webu." },
      ],
    },
    {
      id: "co-kontrola-zkouma-na-vasem-webu-google-facebooku-a-instagra",
      title: "Co kontrola zkoumá na vašem webu, Google, Facebooku a Instagramu",
      blocks: [
        { p: "Hned pod tlačítkem kontroly je krátký seznam „What we check“. Když si ho přečtete, máte zároveň seznam toho, co salon potřebuje online:" },
        {
          table: {
            head: ["Kanál", "Co se kontroluje"],
            rows: [
              ["Web", "Mobilní verze, tlačítko pro rezervaci, ceny, otevírací doba"],
              ["Profil firmy na Google", "Profil a recenze"],
              ["Facebook a Instagram", "Nalezené z webu vašeho salonu"],
              ["Klíčová slova", "Klíčová slova k využití a nápady na marketing"],
            ],
          },
        },
        { img: { src: shot("check-for-free-now-button"), alt: "Oranžové tlačítko Check for free now s řádkem No email, no sign-up pod ním a začátkem seznamu What we check", caption: "Seznam „What we check“ je hned pod tlačítkem „Check for free now“." } },
        { p: "Položky u webu odpovídají tomu, co chce nový klient vědět: funguje stránka v telefonu, kde se objednám, kolik to stojí a kdy máte otevřeno." },
      ],
    },
    {
      id: "co-pripravit-pro-bezplatnou-kontrolu-salonu",
      title: "Co připravit pro bezplatnou kontrolu salonu",
      blocks: [
        {
          ul: [
            "**Název salonu**, přesně tak, jak je na štítu a na internetu.",
            "**Adresa salonu.** Ve videu k lekci nástroj při psaní nabízí celou adresu, takže ji stačí vybrat.",
            "**Typ salonu**, například nehtové studio, kadeřnictví, spa nebo řasové studio. Podle nápovědy na obrazovce se používá pro nápady na klíčová slova a marketing.",
            "**Adresa vašeho webu**, pokud ho máte. Pole je nepovinné a klidně ho nechte prázdné. Pokud ji zadáte, nástroj na ní automaticky najde váš Facebook a Instagram.",
            "**Odpověď na jednu otázku:** má salon profil firmy na Google? Pokud si nepamatujete, zvolte „Not sure“.",
          ],
        },
        { note: "Nepotřebujete účet a nezadáváte e-mail. Řádek pod tlačítkem kontroly to říká jasně: žádný e-mail, žádná registrace a výsledky se objeví hned tam.", kind: "info", title: "Bez registrace" },
      ],
    },
    {
      id: "jak-cist-skore-online-prezentace-salonu",
      title: "Jak číst skóre online prezentace salonu",
      blocks: [
        { p: "Zpráva postupuje od celkového obrazu k podrobnostem. Nahoře je skóre online prezentace ze 100 se stručným hodnocením. Pod ním jsou skóre jednotlivých kanálů, každé také ze 100, s hodnocením například „Strong“ nebo „Weak“." },
        { img: { src: shot("online-presence-score-out-of-100"), alt: "Horní část zprávy o online prezentaci s kruhem skóre 45 ze 100 ve zlatém rámečku a hodnocením Needs attention now pod názvem salonu" } },
        { p: "Ukázkový salon z videa k lekci vám to pomůže představit. Uvedená čísla patří jen tomuto ukázkovému salonu, nejde o žádnou normu:" },
        {
          table: {
            head: ["Kanál", "Skóre ukázkového salonu", "Hodnocení"],
            rows: [
              ["Celkově", "45/100", "Needs attention now"],
              ["Web", "0/100", "Weak"],
              ["Profil na Google", "90/100", "Strong"],
              ["Facebook", "Bez skóre", "Not checked"],
              ["Instagram", "Bez skóre", "Not checked"],
            ],
          },
        },
        { img: { src: shot("website-and-google-profile-scores"), alt: "Dvě karty se skóre ve zprávě: Website 0 ze 100 s hodnocením Weak ve zlatém rámečku a pod ní Google profile 90 ze 100 s hodnocením Strong" } },
        { p: "Ukázkový salon nemá web, takže nástroj neměl, kde najít Facebook a Instagram, a oba kanály ukazují „Not checked“. Je to dobrá připomínka, že kanály na sobě závisejí." },
        { img: { src: shot("facebook-instagram-not-checked"), alt: "Karty Facebook a Instagram ve zprávě, obě označené Not checked, bez skóre a s odkazem View details" } },
        { p: "Nezůstávejte jen u čísel. Každá karta má odkaz „View details“, který vysvětlí, proč kanál dostal takové skóre. Nejnižší skóre není vždy první úkol; odpovídá na to další část zprávy." },
      ],
    },
    {
      id: "your-biggest-opportunities-co-udelat-jako-prvni",
      title: "„Your biggest opportunities“: co udělat jako první",
      blocks: [
        { p: "To je nejdůležitější část zprávy. Uvádí věci, které nejvíc ovlivňují, zda si klient vybere váš salon. Každý bod je očíslovaný, má štítek dopadu a k němu patří „What to do“." },
        { img: { src: shot("biggest-opportunity-what-to-do"), alt: "Bod 1 ze sekce Your biggest opportunities se štítkem High impact, řádkem Your salon doesn't have a website a boxem What to do ve zlatém rámečku", caption: "Každý bod má štítek dopadu a box „What to do“." } },
        { p: "U ukázkového salonu z videa je prvním bodem, že nemá web. Rada zní vytvořit si zdarma profil a rezervační stránku ve VaraaAi, bez programování. Pro salony na VaraaAi má každý z úkolů, které kontrola často zjistí, vlastní návod:" },
        {
          table: {
            head: ["Úkol", "Návod"],
            rows: [
              ["Zobrazit otevírací dobu pro každý den", "[Nastavení otevírací doby salonu](lesson:gio-mo-cua)"],
              ["Zobrazit služby s cenami", "[Nabídka služeb salonu](lesson:dich-vu) a [vzor ceníku pro salon](lesson:bang-gia)"],
              ["Mít web s tlačítkem pro rezervaci", "[Bezplatný web salonu](lesson:website-salon)"],
              ["Získat víc recenzí na Google", "[Recenze a Google](lesson:danh-gia-google)"],
            ],
          },
        },
        { note: "Vyberte jeden úkol, dokončete ho a spusťte kontrolu znovu. Když je řešíte po jednom, uvidíte, jak skóre po každém roste, a poznáte, které úkoly opravdu mají smysl.", kind: "tip", title: "Jeden úkol po druhém" },
      ],
    },
    {
      id: "klicova-slova-pro-nehtovy-kadernicky-nebo-kosmeticky-salon-c",
      title: "Klíčová slova pro nehtový, kadeřnický nebo kosmetický salon: co zpráva navrhuje",
      blocks: [
        { p: "Ke konci zprávy je „Keywords to target“. Jsou to fráze, které může klient napsat, když hledá salon jako ten váš. Nápady vycházejí z typu a oblasti vašeho salonu, pro váš web, Google, Facebook a YouTube." },
        { p: "U ukázkového nehtového salonu z videa návrhy kombinují typ salonu s adresou ulice a se slovy pro blízko, důvěryhodný, cenově dostupný, rezervace a recenze." },
        { p: "Nejpraktičtější je dát tyto fráze tam, kde klienti čtou: do úvodu na webu, do popisu profilu a do textů pod příspěvky. Zapracujte je do přirozených vět, místo abyste celý seznam vložili na jedno místo." },
      ],
    },
    {
      id: "ulozte-zpravu-a-po-upravach-zkontrolujte-znovu",
      title: "Uložte zprávu a po úpravách zkontrolujte znovu",
      blocks: [
        { p: "Stiskem „Print / Save PDF“ si zprávu uložíte. Uložená kopie je váš výchozí stav: o pár týdnů později, až splníte navržené úkoly, spusťte kontrolu znovu a obě zprávy porovnejte." },
        { img: { src: shot("print-save-pdf-report"), alt: "Souhrn nahoře ve zprávě s tlačítkem Print / Save PDF ve zlatém rámečku a pod ním tlačítko Check another salon" } },
        { p: "„Check another salon“ vás vrátí k formuláři, kde zkontrolujete další salon. Majitelé s více provozovnami by měli zkontrolovat každou adresu, protože každá pobočka má online vlastní profil a adresu. Provoz více poboček ve VaraaAi popisuje lekce o [pobočkách](lesson:chi-nhanh)." },
      ],
    },
  ],
  howTo: {
    title: "Jak provést bezplatnou kontrolu online prezentace salonu ve VaraaAi",
    id: "jak-provest-bezplatnou-kontrolu-online-prezentace-salonu-ve",
    after: "co-pripravit-pro-bezplatnou-kontrolu-salonu",
    lead: "Těchto šest kroků sleduje pořadí videa k lekci. Od otevření nástroje po čtení zprávy to trvá asi minutu.",
    steps: [
      {
        name: "Otevřete kontrolu salonu",
        text: "Otevřete varaaai.com, sjeďte na konec stránky a klepněte na „Free salon check“ ve skupině „Pro firmy“, nebo přejděte přímo na [kontrolu salonu](/salon-check). Přihlašovat se nemusíte.",
        image: { src: shot("free-salon-check-link-in-footer"), alt: "Spodní část úvodní stránky VaraaAi v telefonu s odkazem Free salon check ve zlatém rámečku ve skupině Business" },
      },
      {
        name: "Zadejte „Salon name“ a „Salon address“",
        text: "V poli „Check your salon“ napište „Salon name“ a potom „Salon address“. Název napište tak, jak ho klienti vidí na štítu a na internetu, aby nástroj našel správný salon.",
        image: { src: shot("salon-name-and-address-to-check"), alt: "Box Check your salon s vyplněným Salon name a polem Salon address ve zlatém rámečku nad navrženou úplnou adresou" },
      },
      {
        name: "Zvolte „Salon type“ a případně přidejte „Website“",
        text: "Zvolte „Salon type“, například nehtové studio, kadeřnictví, spa nebo řasové studio. Pokud máte web, přidejte ho do pole „Website“. Je nepovinné, ale s webem je zpráva úplnější, protože nástroj z něj najde váš Facebook a Instagram.",
        image: { src: shot("salon-type-nail-salon"), alt: "Pole typu salonu s hodnotou Nail salon ve zlatém rámečku, pod ním nepovinné pole Website a otázka o Google Business Profile" },
      },
      {
        name: "Odpovězte na otázku o Google a stiskněte „Check for free now“",
        text: "U „Does your salon have a Google Business Profile?“ zvolte „Yes“, „Not sure“ nebo „No“. Potom stiskněte „Check for free now“. Nepotřebujete e-mail ani registraci a zpráva se objeví za několik sekund.",
        image: { src: shot("google-business-profile-question"), alt: "Otázka Does your salon have a Google Business Profile s volbami Yes, Not sure a No ve zlatém rámečku nad oranžovým tlačítkem Check for free now" },
      },
      {
        name: "Přečtěte si skóre online prezentace a jednotlivé kanály",
        text: "Podívejte se na celkové skóre ze 100 nahoře ve zprávě a potom sjeďte na skóre webu, profilu na Google, Facebooku a Instagramu. Stiskem „View details“ pod každým kanálem zjistíte, proč dostal své hodnocení.",
      },
      {
        name: "Přečtěte si „Your biggest opportunities“ a stiskněte „Print / Save PDF“",
        text: "Sjeďte na „Your biggest opportunities“ a u každého bodu si přečtěte box „What to do“. Stiskem „Print / Save PDF“ zprávu uložíte, nebo stiskněte „Check another salon“, pokud máte víc provozoven. Po každém úkolu se vraťte a kontrolu spusťte znovu.",
      },
    ],
  },
  faq: [
    {
      q: "Musím se pro kontrolu salonu od VaraaAi registrovat nebo zadat e-mail?",
      a: "Ne. Nástroj je zdarma a otevřený všem, bez e-mailu a bez registrace. Zadáte údaje o salonu, stisknete „Check for free now“ a výsledky se zobrazí přímo na stránce.",
    },
    {
      q: "Které kanály kontrola salonu hodnotí?",
      a: "Čtyři kanály: web, profil na Google, Facebook a Instagram. Každý dostane skóre ze 100 a hodnocení, například „Strong“ nebo „Weak“, a k tomu je i celkové skóre online prezentace.",
    },
    {
      q: "Mohu zkontrolovat salon, který nemá web?",
      a: "Ano. Pole „Website“ je nepovinné, takže ho můžete nechat prázdné a kontrolu spustit normálně. Pokud web přidáte, nástroj podle něj najde Facebook a Instagram vašeho salonu.",
    },
    {
      q: "Která část zprávy říká, co mám udělat jako první?",
      a: "„Your biggest opportunities“. Uvádí věci, které nejvíc ovlivňují, zda si klient vybere váš salon, a každý bod má box „What to do“, například vytvoření webu s rezervační stránkou.",
    },
    {
      q: "Jak uložím zprávu z kontroly salonu?",
      a: "Stiskněte „Print / Save PDF“ nahoře ve zprávě a vytiskněte ji nebo uložte jako PDF. Uložená kopie vám umožní porovnat výsledek s další kontrolou, až splníte navržené úkoly.",
    },
    {
      q: "Jak zkontrolovat salon s několika provozovnami?",
      a: "Až si přečtete zprávu pro jeden salon, stiskněte „Check another salon“ a zadejte název a adresu další provozovny. Každá provozovna dostane vlastní zprávu.",
    },
  ],
  related: ["website-salon", "bang-gia", "chia-se-link", "danh-gia-google"],
};

export default article;
