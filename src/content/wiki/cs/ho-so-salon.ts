import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ho-so-salon/${name}.webp`;
const shot = (name: string) => `/wiki/ho-so-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "profil-salonu",
  lesson: "ho-so-salon",
  category: "salon",
  title: "Profil salonu: jak vyplnit popis, logo a titulní fotku, aby klienti rezervovali s důvěrou",
  metaTitle: "Profil salonu: popis, logo a titulní fotka až na 85 %",
  metaDescription:
    "Jak vyplnit profil salonu ve VaraaAi: přečtěte si kartu úplnosti, napište popis o 80 a více znacích, nahrajte titulní fotku a logo a přidejte sociální sítě.",
  keyword: "profil salonu",
  keywords: [
    "jak napsat popis salonu",
    "titulní fotka a logo salonu",
    "úplnost profilu salonu",
    "příklad popisu nehtového salonu",
    "odemknout věrnostní karty ve VaraaAi",
    "kontaktní údaje salonu na rezervační stránce",
  ],
  excerpt: "Karta „Profile completeness“ vypíše všechno, co chybí. Napište popis, nahrajte titulní fotku a logo, doplňte kontakty a profil překoná 85 %.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-cam-may-tinh-bang-trong-tiem"),
    alt: "Žena s kudrnatými vlasy ve švestkové hedvábné halence drží tablet a usmívá se u mramorového pultu v elegantním salonu",
  },
  takeaways: [
    "Karta **„Profile completeness“** nahoře v „Nastavení“ ukazuje vaše procento a které položky ještě chybí.",
    "Profil na **85 %** odemkne „Věrnostní karty“ a „Marketing“.",
    "Nechte „Krátký popis“ dlouhý aspoň **80 znaků**, protože popis salonu se do úplnosti započítává.",
    "Titulní fotka je první, co klienti na rezervační stránce vidí, proto použijte skutečnou, dobře nasvícenou fotku salonu.",
    "Tlačítko „Add“ u každé chybějící položky vás zavede přímo na správné pole, takže nemusíte nic hledat.",
  ],
  intro: [
    "Úplný profil salonu dělá online práci vaší cedule i recepční. Klient, který u vás ještě nebyl, se podívá na titulní fotku, přečte pár řádků popisu, zkontroluje adresu a rozhodne se, zda rezervovat. Prázdný profil bez fotky a popisu mu dává málo důvodů svěřit vám místo v diáři.",
    "Tento návod vychází z lekce VaraaAi Academy „Salon profile, logo and cover photo“. Naučíte se číst kartu „Profile completeness“, vyplnit každou část „Nastavení“ a dostat profil přes 85 %, čímž odemknete nástroje, které přivádějí klienty zpět.",
  ],
  sections: [
    {
      id: "co-uplny-profil-salonu-prinasi-vasemu-podnikani",
      title: "Co úplný profil salonu přináší vašemu podnikání",
      blocks: [
        { p: "VaraaAi uvádí důvod přímo na kartě: „A complete profile stands out on the search map and makes customers more confident to book.“ Obojí patří k sobě. Klient, který hledá nehtový nebo kadeřnický salon poblíž domova, vidí několik výsledků naráz a první klepnutí dostane salon s jasnou titulní fotkou a konkrétním popisem." },
        { p: "Je tu i praktický důvod. Když profil dosáhne 85 %, na nástěnce se odemknou „Věrnostní karty“ a „Marketing“. To jsou nástroje, které přivádějí bývalé klienty zpět, například [věrnostní karta pro stálé klienty](lesson:the-tich-diem). Pod touto hranicí je zatím používat nelze." },
        { img: { src: shot("profile-completeness-card-92-percent"), alt: "Karta Profile completeness na 92 procentech s řádkem Loyalty cards & Marketing unlocked a seznamem položek pod ní (anglické zobrazení)", caption: "Karta je nahoře v „Nastavení“. Procento roste, jak vyplňujete jednotlivé položky." } },
      ],
    },
    {
      id: "co-procento-uplnosti-profilu-pocita",
      title: "Co procento úplnosti profilu počítá",
      blocks: [
        { p: "Karta má dvě skupiny. Nahoře, pod řádkem jako „1 items left to complete“, jsou chybějící položky, každá s tlačítkem „Add“ vpravo. Pod nimi jsou položky už hotové, každá se zelenou fajfkou. Ve videu k lekci karta uvádí tyto položky:" },
        {
          table: {
            head: ["Položka na kartě", "Kde ji vyplníte"],
            rows: [
              ["Salon logo, Cover photo", "„Nastavení“, tlačítka „Nahrát logo“ a „Nahrát titulní fotku“"],
              ["Description (80+ characters)", "Pole „Krátký popis“ v části „Informace o salonu“"],
              ["Address and map location, Service categories", "Část „Informace o salonu“"],
              ["Contact phone, Website or social media", "Část „Kontakt a sociální sítě“"],
              ["Opening hours", "Sekce „Otevírací doba“ na nástěnce"],
              ["At least 1 service, At least 1 staff member", "Sekce služeb a personálu na nástěnce"],
              ["Cancellation policy, Bank account, Invoicing details", "„Nastavení“, části „Booking & policies“ a „Payments & invoices“"],
            ],
          },
        },
        { p: "Jak tabulka ukazuje, profil je širší než fotky a text. Karta započítává i práci, kterou děláte jinde, například [přidání služeb](lesson:dich-vu), [nastavení otevírací doby](lesson:gio-mo-cua) nebo [napsání storno podmínek](lesson:thanh-toan-chinh-sach). Když projdete lekce prvního kurzu v pořadí, procento roste samo." },
      ],
    },
    {
      id: "jak-napsat-kratky-popis-salonu-podle-ktereho-chteji-klienti",
      title: "Jak napsat krátký popis salonu, podle kterého chtějí klienti rezervovat",
      blocks: [
        { p: "„Krátký popis“ se zobrazuje pod názvem salonu na vaší veřejné stránce, takže je to první text, který o vás klient čte. Lekce požaduje alespoň 80 znaků. To je minimum, aby se položka započítala, ne ideální délka." },
        { p: "Dobrý popis odpovídá na otázky, které si klient už klade: na co se salon specializuje, kde je a proč si ho vybrat místo toho vedle. Pište ho se skutečnými podrobnostmi svého salonu." },
        {
          ul: [
            "**Stojí za to napsat:** své nejsilnější služby, čtvrť, jazyky, kterými váš tým mluví, a zda přijímáte jen na objednávku, nebo i bez objednání.",
            "**Raději se vyhněte:** větám, které by mohl napsat jakýkoli salon, například „špičková kvalita za férové ceny“. Klient se o vás nedozví nic nového.",
          ],
        },
        { note: "Například: „Malé nehtové studio poblíž hlavního nádraží, specializované na gel lak a modelování nehtů na šablony. Jen na objednávku, mluvíme anglicky a španělsky.“ Dvě takové věty přesáhnou 80 znaků a dají klientovi důvod prohlédnout si seznam služeb.", kind: "tip", title: "Ukázka, kterou upravíte pro svůj salon" },
      ],
    },
    {
      id: "vyber-titulni-fotky-a-loga-salonu",
      title: "Výběr titulní fotky a loga salonu",
      blocks: [
        { p: "V „Nastavení“ krátký řádek pod každou položkou říká, kde se obrázek používá. Titulní fotka se „zobrazuje v horní části stránky vašeho podniku a ve výsledcích vyhledávání“. Logo je „čtvercový obrázek použitý jako avatar vašeho podniku“." },
        { p: "Protože se titulní fotka zobrazuje i ve výsledcích vyhledávání, přímo soutěží s fotkami jiných salonů. Dobře nasvícená a uklizená fotka vašeho skutečného salonu přesvědčí víc než stock fotografie, protože klienti po příchodu uvidí stejnou místnost. Jako logo zvolte jednoduchou značku, která je poznat i ve zmenšení na malý čtverec." },
        { note: "Pokud zatím nemáte fotku, která se vám líbí, vyfoťte ji hned po úklidu salonu, za denního světla, a nahrajte ji jako první. Kdykoli ji můžete vyměnit stejným tlačítkem „Nahrát titulní fotku“.", kind: "tip", title: "Zatím nemáte dobrou fotku" },
      ],
    },
    {
      id: "kontaktni-udaje-salonu-a-odkazy-na-socialni-site",
      title: "Kontaktní údaje salonu a odkazy na sociální sítě",
      blocks: [
        { p: "Část „Kontakt a sociální sítě“ se „zobrazuje na vaší veřejné stránce, aby vás zákazníci mohli přímo kontaktovat“. Lekce zahrnuje tato pole: telefonní číslo, e-mail, web, Facebook, Instagram a TikTok." },
        { img: { src: shot("facebook-instagram-tiktok-links"), alt: "Pole Facebook, Instagram a TikTok v části Contact & social links v Nastavení ve zlatém rámečku (anglické zobrazení)", caption: "Do každého pole vložte úplnou adresu vlastní stránky salonu. Čím víc vyplníte, tím snáz vás najdou." } },
        { p: "Vyplňte jen kanály, které salon skutečně používá. Instagram s čerstvými fotkami nehtů nebo vlasů ukáže klientům, co váš tým umí. Odkaz na stránku, která měsíce zůstala prázdná, působí opačně. Telefonní číslo má být takové, které v otevírací době někdo zvedá." },
      ],
    },
    {
      id: "az-profil-prekroci-85",
      title: "Až profil překročí 85 %",
      blocks: [
        { p: "Vraťte se nahoru do „Nastavení“ a podívejte se na nové číslo na kartě. Pokud některá položka ještě má tlačítko „Add“, stiskněte ho a dokončete i ji. Po překročení 85 % karta ukazuje „Loyalty cards & Marketing unlocked“." },
        { p: "Stránka salonu už teď má fotky a slova, která potřebuje, aby se mohla šířit. Rozumným dalším krokem je [sdílet rezervační odkaz](lesson:chia-se-link) na kanálech, které jste právě doplnili, nebo [vytvořit plakát s QR kódem](lesson:poster-qr) pro salon." },
      ],
    },
  ],
  howTo: {
    title: "Jak doplnit profil salonu ve VaraaAi",
    id: "jak-doplnit-profil-salonu-ve-varaaai",
    after: "co-procento-uplnosti-profilu-pocita",
    lead: "Všechno níže se děje v „Nastavení“ na nástěnce. Zvládnete to v telefonu i na počítači.",
    steps: [
      {
        name: "Otevřete „Nastavení“ a přečtěte si kartu úplnosti",
        text: "Přejděte do „Nastavení“. Karta „Profile completeness“ nahoře ukazuje, kolika procent váš profil dosáhl a které položky chybí. Nejdřív si přečtěte seznam, abyste věděli, zda potřebujete připravit fotky, nebo texty.",
      },
      {
        name: "Stiskněte „Add“ u chybějící položky",
        text: "U každé chybějící položky je vpravo tlačítko „Add“. Stiskněte ho a stránka vás zavede přesně na místo, kde ji vyplníte. Je to rychlejší než procházet všechny části „Nastavení“ sami.",
        image: { src: shot("items-left-to-complete-add-button"), alt: "Karta úplnosti s chybějící položkou Bank account a jejím tlačítkem Add ve zlatém rámečku nad odškrtnutými položkami (anglické zobrazení)" },
      },
      {
        name: "Vyplňte „Informace o salonu“",
        text: "V části „Informace o salonu“ zadejte „Název salonu“ a „Krátký popis“ o 80 nebo více znacích. Potom vyplňte „Adresa“, „Město“ a „Země“. Zkontrolujte, že špendlík na mapě leží na vašem salonu, protože podle něj klienti trefí cestu.",
        image: { src: shot("short-description-and-address-on-map"), alt: "Pole Short description s ukázkovým textem, pole Address a mapa s modrým špendlíkem na poloze salonu (anglické zobrazení)" },
      },
      {
        name: "Zaškrtněte kategorie služeb a stiskněte „Uložit“",
        text: "Zaškrtněte kategorie salonu v části „Kategorie služeb“, například „Nehty“, „Kadeřnictví“ nebo „Obočí a řasy“. Klienti hledají podle služby, takže správné kategorie vás dostanou před lidi, kteří hledají to, co děláte. Pak stiskněte „Uložit“.",
        image: { src: shot("service-categories-and-save"), alt: "Políčka Service categories se zaškrtnutou kategorií Nails, včetně Spa & massage, Barber a Brows & lashes, a tlačítko Save ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Nahrajte titulní fotku",
        text: "Sjeďte dolů k „Titulní fotka“, stiskněte „Nahrát titulní fotku“ a vyberte obrázek ze zařízení. Objeví se nahoře na stránce salonu a ve výsledcích vyhledávání, takže je to první, co klienti vidí.",
        image: { src: shot("upload-cover-photo"), alt: "Část Cover photo s fotkou interiéru salonu a tlačítkem Upload cover photo ve zlatém rámečku, pod ní část Logo (anglické zobrazení)" },
      },
      {
        name: "Nahrajte logo",
        text: "Hned pod tím je „Logo“. Stiskněte „Nahrát logo“ a vyberte čtvercový obrázek. Dokud žádné nepřidáte, v poli je jen první písmeno názvu salonu.",
        image: { src: shot("upload-salon-logo"), alt: "Část Logo se čtvercovým fialovým logem L a tlačítkem Upload logo ve zlatém rámečku, pod ní Contact & social links (anglické zobrazení)" },
      },
      {
        name: "Vyplňte „Kontakt a sociální sítě“",
        text: "V části „Kontakt a sociální sítě“ zadejte „Telefonní číslo“ a „Email“ salonu, potom web, Facebook, Instagram a TikTok, pokud je máte. Tyto údaje se zobrazují na vaší veřejné stránce, aby vás klienti mohli kontaktovat přímo.",
        image: { src: shot("contact-phone-number-and-email"), alt: "Část Contact & social links s poli Phone number a Email ve zlatém rámečku a pod nimi poli Website a WhatsApp (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Kolik procent musí profil salonu mít, aby se odemkly Věrnostní karty a Marketing?",
      a: "85 %. Karta „Profile completeness“ v „Nastavení“ tuto hranici uvádí a ukazuje, kde se váš profil nachází.",
    },
    {
      q: "Jak dlouhý má být krátký popis salonu?",
      a: "Alespoň 80 znaků. Položka „Description (80+ characters)“ se do úplnosti profilu započítává, takže kratší text se zatím nepočítá. Stačí dvě konkrétní věty o vašich službách a vaší čtvrti.",
    },
    {
      q: "Kde se zobrazuje titulní fotka a logo?",
      a: "Titulní fotka se zobrazuje nahoře na stránce vašeho podniku a ve výsledcích vyhledávání. Logo je čtvercový obrázek, který slouží jako avatar salonu.",
    },
    {
      q: "Jak zjistím, co v profilu salonu chybí?",
      a: "Otevřete „Nastavení“ a podívejte se na kartu „Profile completeness“. Uvádí každou chybějící položku s tlačítkem „Add“, které vás zavede na správné místo k vyplnění.",
    },
    {
      q: "Musím přidat Facebook, Instagram a TikTok?",
      a: "Přidejte jen kanály, které váš salon skutečně používá. Karta úplnosti má jedinou položku „Website or social media“ a čím víc vyplníte, tím snáz vás klienti najdou.",
    },
    {
      q: "Stojí vyplnění profilu salonu něco?",
      a: "Ne. VaraaAi je pro majitele salonů zdarma a každá část profilu, od popisu a titulní fotky po logo a kontakty, se vyplňuje v „Nastavení“ ve vašem účtu salonu.",
    },
  ],
  related: ["dang-ky-salon", "dich-vu", "gio-mo-cua", "thanh-toan-chinh-sach"],
};

export default article;
