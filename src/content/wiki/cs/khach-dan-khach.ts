import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dan-khach/${name}.webp`;
const shot = (name: string) => `/wiki/khach-dan-khach/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "doporucovaci-program-pro-salon",
  lesson: "khach-dan-khach",
  category: "marketing",
  title: "Doporučovací program pro salon: stálé klientky sdílejí pozvánku, kamarádka přijde a ta, která ji pozvala, dostane 2 body",
  metaTitle: "Doporučovací program pro salon: pozvánka a 2 body navíc",
  metaDescription:
    "Jak funguje doporučovací program pro salon ve VaraaAi: odkaz s pozvánkou na každé věrnostní kartě, 60 dní na rezervaci a 2 body, když kamarádka přijde.",
  keyword: "doporučovací program pro salon",
  keywords: [
    "program přiveď kamarádku pro salon",
    "jak získat nové klientky do nehtového studia",
    "odkaz s pozvánkou pro kamarádky",
    "odměna za doporučení salonu kamarádce",
    "doporučení od klientů jako marketing spa",
    "odměna za doporučení v kadeřnictví",
    "doporuč kamarádce a získej odměnu",
  ],
  excerpt: "Každá věrnostní karta už má svůj odkaz s pozvánkou. Když si přes něj kamarádka rezervuje a poprvé přijde, ta, která ji pozvala, automaticky získá 2 body. Nic dalšího nastavovat nemusíte.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("hai-nguoi-ban-om-chao-nhau-trong-salon"),
    alt: "Dvě ženy se vřele objímají ve světlém salonu a za nimi sedí na fialových židlích dvě další klientky s hrnky kávy",
  },
  takeaways: [
    "Věrnostní karta každého klienta **už má svůj odkaz s pozvánkou**. Nic dalšího nastavovat nemusíte.",
    "Klientka otevře kartu, sjede dolů k „Invite a friend“ a stiskne „Copy my invite link“ nebo tlačítko „Share“.",
    "Odkaz se **pamatuje 60 dní**, takže se počítá i kamarádka, která se objedná o něco později.",
    "Ta, která pozvala, získá **2 body**, až kamarádka skutečně poprvé přijde, ne v okamžiku odeslání odkazu.",
    "Počítají se jen noví klienti při první návštěvě a nikdo nemůže pozvat sám sebe.",
  ],
  intro: [
    "Doporučovací program pro salon odpovídá na otázku, kterou si pokládal každý majitel: jaká je nejúčinnější reklama, která skoro nic nestojí? Odpovědí jsou stálé klientky, které salon doporučují svým kamarádkám. Obvykle chybí snadný způsob, jak to udělat, a poděkování, když to udělají.",
    "Tento návod vychází z lekce VaraaAi Academy „Doporučení: stálí klienti přivádějí nové“. Uvidíte, kde je odkaz s pozvánkou, co vidí kamarádka, když ho otevře, kdy se přidávají bonusové body a jak to klientům připomenout, aby program skutečně fungoval.",
  ],
  sections: [
    {
      id: "proc-jsou-doporuceni-od-stalych-klientu-kanal-ktery-stoji-za",
      title: "Proč jsou doporučení od stálých klientů kanál, který stojí za námahu",
      blocks: [
        { p: "Nehty, vlasy i řasy se dělají na vlastním těle klienta, takže slovo kamarádky váží víc než jakákoli reklama. Kamarádka, která řekne „starají se tam opravdu pečlivě“, už odpověděla na největší obavu nového klienta." },
        { p: "Doporučovací program ve VaraaAi se pro malý salon hodí ve dvou ohledech:" },
        {
          ul: [
            "**Odměňujete jen skutečné klienty.** Bonusové body se přidají, až když kamarádka přijde. Žádný nový klient, žádné náklady pro salon.",
            "**Nikdo nemusí nic hlídat ručně.** Systém ví podle odkazu, kdo koho pozval, sám body přidá a odesílateli pošle e-mail.",
          ],
        },
        { p: "Odměnou jsou body na téže věrnostní kartě, takže doporučení jsou odnoží věrnostního programu, který už provozujete, ne zvláštní systém, který byste museli spravovat." },
      ],
    },
    {
      id: "co-potrebujete-na-zacatek-zapnute-a-aktivovane-vernostni-kar",
      title: "Co potřebujete na začátek: zapnuté a aktivované věrnostní karty",
      blocks: [
        { p: "Pro doporučení jako takové není co nastavovat. Potřebujete dvě věci, které možná už máte:" },
        {
          ol: [
            "Zapnutý program věrnostních karet v administraci salonu.",
            "Aktivovanou kartu pro klienta.",
          ],
        },
        { p: "Jakmile je obojí hotové, odkaz s pozvánkou je už součástí karty každého klienta. Nastavení programu a aktivaci karet krok za krokem popisuje návod [věrnostní program salonu](lesson:the-tich-diem)." },
        { note: "Čím víc klientů má kartu, tím víc lidí nosí odkaz s pozvánkou. Proto je první úkol aktivovat karty svým nejvěrnějším stálým klientům, lidem, kteří o vás rádi mluví dobře.", kind: "tip", title: "Začněte nejlepšími stálými klienty" },
      ],
    },
    {
      id: "odmena-za-doporuceni-2-body-60-dni-a-kdo-se-pocita",
      title: "Odměna za doporučení: 2 body, 60 dní a kdo se počítá",
      blocks: [
        { p: "Klienti se budou ptát na pravidla, takže by celý tým měl odpovídat stejně. Všechno se vejde do této tabulky:" },
        {
          table: {
            head: ["Otázka", "Pravidlo"],
            rows: [
              ["Co dostane ten, kdo pozval?", "2 body, automaticky přidané na jeho věrnostní kartu"],
              ["Kdy se body přidají?", "Když kamarádka skutečně poprvé navštíví salon. Ne při odeslání odkazu a ne ve chvíli, kdy ho kamarádka otevře"],
              ["Jak dlouho má kamarádka na rezervaci?", "Odkaz se pamatuje 60 dní, takže se počítá i rezervace o něco později"],
              ["Kdo se počítá jako doporučený klient?", "Jen noví klienti při první návštěvě"],
              ["Může klient pozvat sám sebe?", "Ne"],
              ["Jak se ten, kdo pozval, dozví, že body přibyly?", "Systém mu pošle e-mail s dobrou zprávou, jakmile se body přidají"],
            ],
          },
        },
        { p: "Jestli jsou dva body hodně, záleží na vašem programu. Pokud například sleva přichází po 5 návštěvách, jedno úspěšné doporučení posune klienta téměř do poloviny cesty. To je poděkování dost velké na to, aby se sdílení odkazu vyplatilo." },
      ],
    },
    {
      id: "odkaz-s-pozvankou-co-vidi-kamaradka-kdyz-ho-otevre",
      title: "Odkaz s pozvánkou: co vidí kamarádka, když ho otevře",
      blocks: [
        { p: "Kamarádka nepřistane na neosobní registrační stránce. Odkaz otevře pozvánku se jménem vaší stálé klientky, názvem a adresou salonu a řádkem vysvětlujícím, že rezervací přes tento odkaz salon pozná, kdo ji poslal." },
        { img: { src: shot("invitation-page-with-referrer-name"), alt: "Stránka s pozvánkou s textem Nam invites you to Lumi Beauty Paris, adresou a zprávou od Nam ve zlatém rámečku nad zlatým tlačítkem Book now", caption: "Pozvánka nese jméno toho, kdo ji poslal, takže kamarádka hned ví, kdo ji zve a kde salon najde." } },
        { p: "Hned pod tlačítkem „Rezervovat nyní“ jsou oblíbené služby salonu, každá s délkou a cenou. Kamarádka vidí, co salon dělá a kolik to stojí, ještě než se rozhodne." },
        { img: { src: shot("popular-services-on-invitation-page"), alt: "Seznam Popular services na stránce s pozvánkou s položkami Gel manicure, Gel pedicure, Classic lashes a Lash lift and tint, každá s minutami a cenou v eurech", caption: "Oblíbené služby se berou z nabídky služeb vašeho salonu." } },
        { p: "Pozvánka používá název, adresu a služby, které jste pro svůj salon zadali. Přehledná nabídka se správnými cenami, jak ukazuje návod [nabídka služeb salonu](lesson:dich-vu), a [profil salonu](lesson:ho-so-salon) s kvalitními fotkami činí pozvánku vaší stálé klientky mnohem přesvědčivější." },
      ],
    },
    {
      id: "doporuceni-jako-marketing-pro-spa-nebo-nehtovy-salon-kdy-to",
      title: "Doporučení jako marketing pro spa nebo nehtový salon: kdy to zmínit a co říct",
      blocks: [
        { p: "To, že odkaz s pozvánkou existuje, neznamená, že o něm klienti vědí. Většina otevře kartu jen proto, aby ukázala QR kód ke skenování, a možná nikdy nesjela níž. Úkolem salonu je ukázat jim to jednou." },
        { p: "Rada z lekce zní: zmínit to u pultu hned po ošetření, když je klient nejspokojenější. To je chvíle, kdy se obdivuje nové nehty nebo vlasy v zrcadle a kdy mu nejsnáz vyvstane na mysli kamarádka, která by salon měla vyzkoušet." },
        {
          ul: [
            "**Ukažte to osobně.** Až budete skenovat kartu kvůli přidání bodu, požádejte klienta, aby sjel dolů k „Invite a friend“ a zkusil „Copy my invite link“.",
            "**Řekněte, jaká je odměna.** Stačí jedna krátká věta, například: „Pošlete tento odkaz kamarádce, a až poprvé přijde, dostane vaše karta dva body navíc.“",
            "**Dejte k přepážce malou cedulku** s textem „Refer a friend, get 2 tickets“, aby si ji klienti mohli přečíst, i když má personál plné ruce práce.",
          ],
        },
        { p: "Klientům můžete také poslat návod [věrnostní karta salonu](lesson:the-thanh-vien), psaný z jejich pohledu, který obsahuje i část o zvaní kamarádek." },
      ],
    },
    {
      id: "bezne-situace-s-doporucovacim-programem-salonu",
      title: "Běžné situace s doporučovacím programem salonu",
      blocks: [
        {
          table: {
            head: ["Situace", "Vysvětlení"],
            rows: [
              ["Klientka poslala odkaz, ale nemá nové body", "Body se přidají, až když kamarádka skutečně poprvé přijde, ne při odeslání odkazu"],
              ["Kamarádka otevřela odkaz minulý měsíc a objednává se až teď", "Odkaz se pamatuje 60 dní. Rezervace v tomto období se stále počítá"],
              ["Klientka doporučila někoho, kdo už klientem byl", "Nepočítá se. Počítají se jen noví klienti při první návštěvě"],
              ["Klientka nemůže najít svůj odkaz s pozvánkou", "Otevře svou věrnostní kartu a sjede dolů k „Invite a friend“"],
              ["Klientka ještě nemá kartu", "Nejdřív jí kartu aktivujte. Odkaz s pozvánkou je součástí karty"],
            ],
          },
        },
        { p: "Kartu aktivujte i doporučené klientce hned při první návštěvě. Právě viděla, jak byla její kamarádka odměněna, takže program pochopí rychleji než kdokoli jiný a může se stát vaší další doporučovatelkou. Další způsob, jak oslovit nové klienty přes lidi, které znají, ukazuje návod [prodej dárkových karet salonu](lesson:the-qua-tang-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Jak provozovat doporučovací program salonu krok za krokem",
    id: "jak-provozovat-doporucovaci-program-salonu-krok-za-krokem",
    after: "co-potrebujete-na-zacatek-zapnute-a-aktivovane-vernostni-kar",
    lead: "Pět kroků sleduje jednu pozvánku, od karty vaší stálé klientky po okamžik, kdy se přidají bonusové body.",
    steps: [
      {
        name: "Zapněte věrnostní karty a aktivujte klientovi kartu",
        text: "Nastavte program věrnostních karet v administraci salonu a aktivujte klientovi kartu. Žádnou další funkci zapínat nemusíte: odkaz s pozvánkou je už na kartě každého klienta.",
        image: { src: shot("customer-card-in-cardholders-list"), alt: "Seznam Cardholders v administraci s kartou Nam, která ukazuje 2 z 5 bodů, 2 skeny a 0 odměn, a pod ním část Activate a card for a customer" },
      },
      {
        name: "Ukažte klientovi část „Invite a friend“",
        text: "Požádejte klienta, aby otevřel svou kartu a sjel dolů k „Invite a friend“. Část to říká jasně: když si kamarádka rezervuje přes odkaz a poprvé přijde, klient automaticky získá 2 body.",
        image: { src: shot("invite-a-friend-section-on-card"), alt: "Část Invite a friend na kartě klienta ve zlatém rámečku se značkou +2 ticket, zlatým tlačítkem Copy my invite link a kulatým tlačítkem pro sdílení" },
      },
      {
        name: "Klient stiskne „Copy my invite link“ nebo „Share“",
        text: "Klient stiskne „Copy my invite link“ a odkaz vloží, kam chce, nebo tlačítko „Share“ a pošle ho zprávou nebo na sociálních sítích. Každý klient má svůj vlastní odkaz, takže systém ví, kdo kamarádku pozval.",
        image: { src: shot("share-button-invite-link"), alt: "Kulaté tlačítko pro sdílení vedle Copy my invite link ve zlatém rámečku v části Invite a friend na kartě" },
      },
      {
        name: "Kamarádka otevře odkaz a stiskne „Rezervovat nyní“",
        text: "Kamarádka otevře odkaz a uvidí pozvánku se jménem vaší stálé klientky a oblíbenými službami salonu. Stiskne „Rezervovat nyní“ a vybere službu a čas. Odkaz se pamatuje 60 dní, takže se počítá i rezervace o něco později.",
        image: { src: shot("friend-presses-book-now"), alt: "Pozvánka do Lumi Beauty Paris se zlatým tlačítkem Book now ve zlatém rámečku pod zprávou od Nam pro kamarádku" },
      },
      {
        name: "Kamarádka přijde a ta, která ji pozvala, dostane 2 body",
        text: "Když kamarádka poprvé navštíví salon, systém přidá klientce, která kamarádku pozvala, 2 body a pošle jí e-mail se zprávou. Nemusíte nic mačkat. Až stálou klientku příště uvidíte, osobní poděkování ji povzbudí, aby doporučovala znovu.",
      },
    ],
  },
  faq: [
    {
      q: "Potřebuje doporučovací program pro salon ve VaraaAi vlastní nastavení?",
      a: "Ne. Stačí mít zapnutý program věrnostních karet a klientovi aktivovanou kartu. Odkaz s pozvánkou je už součástí karty každého klienta.",
    },
    {
      q: "Co dostane klientka, když její kamarádka navštíví salon?",
      a: "Dostane 2 body na svou věrnostní kartu. Systém je přidá automaticky a pošle jí e-mail.",
    },
    {
      q: "Kdy se bonusové body přidají?",
      a: "Když kamarádka skutečně poprvé navštíví salon. Nepřidají se při odeslání odkazu ani když ho kamarádka otevře, takže salon neplatí nic, dokud nepřijde nový klient.",
    },
    {
      q: "Jak dlouho platí odkaz s pozvánkou?",
      a: "Odkaz se pamatuje 60 dní. Kamarádka, která se objedná později, v rámci těch 60 dní, se klientce, která ji pozvala, stále počítá.",
    },
    {
      q: "Může klient pozvat sám sebe a získat body?",
      a: "Ne. Počítají se jen noví klienti při první návštěvě a nikdo nemůže pozvat sám sebe.",
    },
    {
      q: "Kde klient najde svůj odkaz s pozvánkou?",
      a: "Otevře svou věrnostní kartu, sjede dolů k „Invite a friend“ a stiskne „Copy my invite link“ nebo tlačítko „Share“, aby ho poslal kamarádkám.",
    },
  ],
  related: ["the-tich-diem", "the-khach-quen", "the-qua-tang-salon", "the-thanh-vien"],
};

export default article;
