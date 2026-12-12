import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chi-nhanh/${name}.webp`;
const shot = (name: string) => `/wiki/chi-nhanh/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "sprava-pobocek-salonu",
  lesson: "chi-nhanh",
  category: "salon",
  title: "Správa poboček salonu: jak přidat novou pobočku a používat jeden rezervační odkaz pro celý řetězec",
  metaTitle: "Správa poboček salonu: nová pobočka v jednom účtu",
  metaDescription:
    "Jak vést řetězec salonů ve VaraaAi: přidejte pobočku v Nastavení, nastavte jí služby a personál, přepínejte mezi provozovnami a sdílejte jeden odkaz.",
  keyword: "správa poboček salonu",
  keywords: [
    "řízení salonu s více pobočkami",
    "otevření druhé provozovny salonu",
    "software pro řetězec salonů",
    "přidat pobočku ve VaraaAi",
    "jedna rezervační stránka pro řetězec salonů",
    "více poboček v jednom účtu",
  ],
  excerpt: "Všechny pobočky jsou v jednom účtu a každá má vlastní rezervační stránku, kalendář a personál. Přepnutí mezi nimi zabere jedno klepnutí.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-toc-cho-khach-tai-chi-nhanh-moi"),
    alt: "Stylistka v krémovém saku češe blonďatou klientku, která sedí ve fialovém sametovém křesle v místnosti se třemi zrcadly ve zlatých rámech",
  },
  takeaways: [
    "Otevření další provozovny **nevyžaduje nový účet**: všechny pobočky jsou ve stejném účtu.",
    "Přidáte ji v **Nastavení, v sekci „Branches“ tlačítkem „Add branch“**, vyplníte údaje a stisknete „Odeslat žádost“.",
    "Každá pobočka má **vlastní rezervační stránku, kalendář a personál**, takže se čísla nikdy nemíchají.",
    "Jakmile máte dvě nebo více poboček, objeví se nahoře na nástěnce výběr **„Branch“**, kterým mezi nimi přepínáte.",
    "**Společná rezervační stránka řetězce** je jeden sdílený odkaz: zákazník si nejdřív vybere pobočku a pak rezervuje.",
  ],
  intro: [
    "Správa poboček salonu začíná v den, kdy podepíšete nájem druhých prostor. Od té chvíle už nestačí jeden diář: máte dvě adresy, dva týmy, dvoje otevírací hodiny a klienty, kteří musí mít jistotu, na kterou provozovnu se objednávají.",
    "Tento návod vychází z lekce VaraaAi Academy „Several branches“. Naučíte se přidat novou pobočku k účtu, který už používáte, zjistíte, co je pro ni potřeba nastavit znovu, jak mezi provozovnami při správě přepínat a kdy klientům poslat jeden společný odkaz pro celý řetězec.",
  ],
  sections: [
    {
      id: "proc-sprava-vice-pobocek-znamena-drzet-kazdou-provozovnu-zvl",
      title: "Proč správa více poboček znamená držet každou provozovnu zvlášť",
      blocks: [
        { p: "Majitelé, kteří otevřou druhou provozovnu, často sklouznou k tomu, že vedou všechno v jednom diáři a před jméno klienta píšou zkratku. To se rychle zhroutí. Klient se objedná na jedné pobočce a přijde na druhou. V jednom seznamu se objeví zaměstnanci z obou míst. A na konci měsíce nepoznáte, které provozovně se daří." },
        { p: "VaraaAi jde opačnou cestou: jeden účet, více poboček, a každá pobočka je plnohodnotný salon. Každá provozovna má vlastní rezervační stránku, kalendář a personál. Kalendář a čísla každé provozovny zůstávají oddělené a přihlašujete se pořád jen jednou." },
        { img: { src: img("tho-cat-toc-nam-tai-co-so-thu-hai"), alt: "Vousatý holič v tmavě zelené vestě stříhá klienta, který sedí v hnědém koženém křesle u velkého okna", caption: "Každá provozovna má vlastní tým i klienty, proto potřebuje i vlastní kalendář." } },
        { p: "Oddělení pomáhá i klientům. Kdo bydlí poblíž nové pobočky, potřebuje vidět jen její volné termíny a její tým. Nemusí procházet seznam zaměstnanců z druhého konce města." },
      ],
    },
    {
      id: "co-si-pripravit-nez-pridate-novou-pobocku",
      title: "Co si připravit, než přidáte novou pobočku",
      blocks: [
        { p: "Formulář nové pobočky se ptá na stejné údaje, které jste zadávali při [registraci prvního salonu](lesson:dang-ky-salon). Když budete mít připraveno následující, vyplníte ho na jeden zátah:" },
        {
          ul: [
            "**Název pobočky.** Za název salonu přidejte čtvrť nebo ulici, aby se obě provozovny daly rozlišit už podle názvu.",
            "**Krátký popis** nové provozovny.",
            "**Hlavní kategorie služeb** té provozovny. Obě provozovny nemusí nabízet stejný druh služeb.",
            "**Úplná adresa, země a město.**",
            "**Vlastní telefonní číslo nové provozovny**, aby klienti volali tam, kam skutečně půjdou.",
          ],
        },
        { note: "Poznámka pod polem „Země“ vysvětluje, že země určuje časové pásmo salonu, které můžete později změnit v Nastavení. Pokud je nová pobočka v jiné zemi než první, vyberte zemi té pobočky, aby časy rezervací odpovídaly místnímu času.", kind: "info", title: "Pole „Země“ a časová pásma" },
      ],
    },
    {
      id: "co-je-mezi-pobockami-oddelene-a-co-spolecne",
      title: "Co je mezi pobočkami oddělené a co společné",
      blocks: [
        { p: "Když toto rozdělení pochopíte předem, ušetříte si úpravy na nesprávném místě." },
        {
          table: {
            head: ["Část", "Oddělené, nebo společné", "Co to znamená"],
            rows: [
              ["Přihlašovací účet", "Společný", "Jedno přihlášení a vidíte všechny své provozovny"],
              ["Rezervační stránka", "Zvlášť pro každou pobočku", "Každá provozovna má vlastní stránku, kterou pošlete klientům"],
              ["Kalendář", "Zvlášť pro každou pobočku", "Rezervace jedné provozovny se na druhé nezobrazují"],
              ["Personál", "Zvlášť pro každou pobočku", "Klienti vidí jen tým provozovny, na kterou se objednávají"],
              ["Společná rezervační stránka řetězce", "Společná", "Jeden odkaz pro celý řetězec, klient si nejprve vybere pobočku"],
            ],
          },
        },
        { p: "Protože jsou kalendáře i personál oddělené, každé číslo na nástěnce patří pobočce, která je právě vybraná. V sekci „Branches“ je tato pobočka označená „Viewing“. Zvykněte si před změnou ceny nebo otevírací doby tento štítek zkontrolovat." },
      ],
    },
    {
      id: "nastaveni-nove-pobocky-sluzby-personal-a-oteviraci-doba",
      title: "Nastavení nové pobočky: služby, personál a otevírací doba",
      blocks: [
        { p: "Po stisknutí „Odeslat žádost“ má nová pobočka vlastní rezervační stránku, ale stránka je zatím prázdná. Lekce uvádí tři věci, které je třeba pro pobočku doplnit, stejně jako u prvního salonu:" },
        {
          ol: [
            "[Služby a ceny](lesson:dich-vu). Nová provozovna může mít užší nabídku nebo jiné ceny, proto zadejte to, co skutečně nabízí.",
            "[Personál](lesson:nhan-vien), který na nové provozovně pracuje, a služby, které každý z lidí provádí.",
            "[Otevírací doba a dny volna](lesson:gio-mo-cua), protože klienti se mohou objednat jen v otevírací době.",
          ],
        },
        { img: { src: img("le-tan-don-khach-tai-quay-mot-chi-nhanh"), alt: "Recepční ve fialovém saku podává sklenici vody klientce v krémovém kabátě u mramorového pultu, za nimi čekají klienti na sametových křeslech", caption: "Nová pobočka přijímá rezervace, až když má služby, personál a otevírací dobu." } },
        { p: "Neposílejte odkaz na novou pobočku klientům, dokud nemáte hotové všechny tři body. Rezervační stránka bez služeb k výběru vzbuzuje dojem, že provozovna ještě není otevřená." },
        { note: "Otevřete rezervační stránku nové pobočky v telefonu a zkuste si sami vytvořit zkušební rezervaci. Hned uvidíte, která služba nebo otevírací doba ještě chybí.", kind: "tip", title: "Vyzkoušejte zkušební rezervaci" },
      ],
    },
    {
      id: "jedna-rezervacni-stranka-pro-retezec-salonu-nebo-odkaz-pro-k",
      title: "Jedna rezervační stránka pro řetězec salonů, nebo odkaz pro každou pobočku",
      blocks: [
        { p: "V Nastavení najdete také kartu „Řetězová rezervační stránka (všechny pobočky)“. Je to jeden sdílený odkaz: klient ho otevře, vybere pobočku a rezervuje. Pro celý řetězec stačí sdílet jediný odkaz." },
        { p: "Každá pobočka má navíc i svůj vlastní odkaz. Který z nich použít, záleží na tom, jestli klient už ví, na kterou provozovnu chce. Tabulka níže je návrh z tohoto návodu:" },
        {
          table: {
            head: ["Kam odkaz patří", "Co použít"],
            rows: [
              ["Společná facebooková nebo instagramová stránka značky", "Společná rezervační stránka řetězce, protože sledující bydlí všude možně"],
              ["QR plakát na dveřích jedné provozovny", "Odkaz té provozovny, protože klient stojí přímo u ní"],
              ["Zpráva stálým klientům jedné provozovny", "Odkaz provozovny, kterou klient už navštěvuje"],
              ["Vizitky nebo letáky sdílené pro celý řetězec", "Společná rezervační stránka řetězce"],
            ],
          },
        },
        { img: { src: img("chu-salon-cam-may-tinh-bang-quan-ly-chuoi-salon"), alt: "Žena s kudrnatými vlasy ve fialové hedvábné halence stojí u mramorového pultu s tabletem v ruce, za ní je světlý salon se zrcadly ve zlatých rámech", caption: "Se společným odkazem si pamatujete a sdílíte jen jednu adresu pro všechny provozovny." } },
        { p: "Jak získat odkaz a QR kód jednotlivých provozoven, popisuje návod na [sdílení rezervačního odkazu](lesson:chia-se-link). Kód pro nálepku na dveře vytisknete podle návodu na [vytvoření QR plakátu](lesson:poster-qr)." },
      ],
    },
    {
      id: "bezne-situace-pri-sprave-vice-pobocek",
      title: "Běžné situace při správě více poboček",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Nahoře na nástěnce nevidíte výběr „Branch“", "Objeví se, až má účet dvě nebo více poboček"],
              ["Nejste si jistí, kterou provozovnu právě upravujete", "Otevřete „Nastavení“, sekci „Branches“. Provozovna, kterou spravujete, je označená „Viewing“"],
              ["Klient chce odkaz na rezervaci a neřekl, na kterou pobočku", "Pošlete společnou rezervační stránku řetězce, ať si klient pobočku vybere sám"],
              ["Nová pobočka zatím nemá žádné rezervace", "Zkontrolujte, zda jsou pro ni doplněné služby, personál a otevírací doba"],
            ],
          },
        },
        { p: "Při více provozovnách stojí za přečtení dva další návody: [přehled na nástěnce](lesson:tong-quan), abyste každé ráno viděli, jak se podniku daří, a [sklad salonu](lesson:kho-hang), kde uvidíte, kolik zásob má která pobočka." },
      ],
    },
  ],
  howTo: {
    title: "Jak přidat pobočku a zahájit správu poboček salonu ve VaraaAi",
    id: "jak-pridat-pobocku-a-zahajit-spravu-pobocek-salonu-ve-varaaa",
    after: "co-si-pripravit-nez-pridate-novou-pobocku",
    lead: "Sedm kroků vede od otevření Nastavení až po jeden společný rezervační odkaz pro celý řetězec.",
    steps: [
      {
        name: "Otevřete „Nastavení“ a sjeďte k sekci „Branches“",
        text: "Na nástěnce podniku klepněte na „Nastavení“ a sjeďte dolů k sekci „Branches“. Najdete v ní seznam svých provozoven. Ta, kterou právě spravujete, je označená „Viewing“.",
        image: { src: shot("branches-section-in-settings"), alt: "Sekce Branches v Nastavení (anglické zobrazení) ve zlatém rámečku s vysvětlením, že každá pobočka má vlastní rezervační stránku, kalendář a personál; salon Lumi Beauty Paris je označen Viewing a pod ním je Add branch" },
      },
      {
        name: "Stiskněte „Add branch“",
        text: "Stiskněte „Add branch“ hned pod seznamem provozoven. Otevře se formulář s údaji o nové pobočce. Zůstáváte ve svém stávajícím účtu a nemusíte se registrovat od začátku.",
        image: { src: shot("add-branch-button"), alt: "Tlačítko Add branch (anglické zobrazení) ve zlatém rámečku těsně pod aktivním salonem v sekci Branches" },
      },
      {
        name: "Zadejte název, krátký popis a kategorii",
        text: "Vyplňte „Název podniku“ pobočky, napište několik řádků do pole „Krátký popis“ a vyberte „Kategorie služeb“. Zvolte název, který se od první provozovny dá rozlišit, protože dva stejné názvy vedou klienty k nesprávné volbě.",
        image: { src: shot("new-branch-business-name-description"), alt: "Formulář nové pobočky (anglické zobrazení) se zlatě orámovanými poli Business name a Short description, kategorií Spa & massage a polem Address níže" },
      },
      {
        name: "Zadejte adresu, zemi, město a telefonní číslo",
        text: "Vyplňte adresu, vyberte zemi a zadejte město a telefonní číslo nové pobočky. Na tuto adresu budou klienti hledat, takže uveďte celý název ulice a číslo domu.",
        image: { src: shot("new-branch-country-city-phone"), alt: "Pole Country s poznámkou o časovém pásmu a pole City a Phone number nové pobočky ve zlatém rámečku nad tlačítkem Submit application (anglické zobrazení)" },
      },
      {
        name: "Stiskněte „Odeslat žádost“",
        text: "Všechno si jednou přečtěte a dole na formuláři stiskněte „Odeslat žádost“. Nová pobočka dostane vlastní rezervační stránku.",
        image: { src: shot("submit-application-new-branch"), alt: "Konec formuláře nové pobočky s poli Address, Country, City a Phone number a černým tlačítkem Submit application ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Doplňte pobočce služby, personál a otevírací dobu",
        text: "Doplňte pro pobočku služby, personál a otevírací dobu, stejně jako u prvního salonu. Teprve potom mají klienti z čeho vybírat a kdy se objednat.",
      },
      {
        name: "Přepínejte výběrem „Branch“ a sdílejte odkaz řetězce",
        text: "Jakmile máte dvě nebo více poboček, objeví se nahoře na nástěnce výběr „Branch“. Jedním klepnutím jím přepnete mezi provozovnami. V Nastavení získáte na kartě „Řetězová rezervační stránka (všechny pobočky)“ jeden společný odkaz pro klienty.",
      },
    ],
  },
  faq: [
    {
      q: "Potřebuji pro otevření další pobočky nový účet VaraaAi?",
      a: "Ne. Všechny pobočky jsou v jednom účtu. Novou provozovnu přidáte v sekci „Branches“ v Nastavení a přihlašujete se dál jako dosud.",
    },
    {
      q: "Kde ve VaraaAi přidám novou pobočku?",
      a: "Otevřete „Nastavení“, sjeďte k sekci „Branches“ a stiskněte „Add branch“. Vyplňte název, krátký popis, kategorii služeb, adresu, zemi, město a telefonní číslo a stiskněte „Odeslat žádost“.",
    },
    {
      q: "Co má každá pobočka vlastní?",
      a: "Každá pobočka má vlastní rezervační stránku, kalendář a personál. Díky tomu zůstávají kalendář a čísla každé provozovny oddělené.",
    },
    {
      q: "Jak při správě poboček salonu přepínám mezi pobočkami?",
      a: "Když má účet dvě nebo více poboček, objeví se nahoře na nástěnce výběr „Branch“. Klepněte na něj a vyberte provozovnu, kterou chcete spravovat.",
    },
    {
      q: "K čemu slouží společná rezervační stránka řetězce?",
      a: "Je to jeden sdílený odkaz pro celý řetězec. Klient ho otevře, vybere pobočku a rezervuje, takže nesdílíte několik odkazů, ale jediný.",
    },
    {
      q: "Mohou si klienti rezervovat na nové pobočce hned po jejím přidání?",
      a: "Nová pobočka má vlastní rezervační stránku, jakmile žádost odešlete. Doplňte jí služby, personál a otevírací dobu jako u prvního salonu, aby klienti měli z čeho vybírat.",
    },
  ],
  related: ["tong-quan", "kho-hang", "dang-ky-salon", "chia-se-link"],
};

export default article;
