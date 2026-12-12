import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/email-marketing/${name}.webp`;
const shot = (name: string) => `/wiki/email-marketing/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "emailovy-marketing-pro-salon",
  lesson: "email-marketing",
  category: "marketing",
  title: "E-mailový marketing pro salon: pošlete akční e-mail těm správným klientům na 7 kroků",
  metaTitle: "E-mailový marketing pro salon: akční e-mail na 7 kroků",
  metaDescription:
    "Jak majitelé nehtových, kadeřnických, řasových studií a spa posílají ve VaraaAi akční e-maily: vyberte okruh příjemců, šablonu, kupon, vyzkoušejte a odešlete.",
  keyword: "e-mailový marketing pro salon",
  keywords: [
    "akční e-mail pro klienty salonu",
    "e-mailový marketing pro spa",
    "jak napsat akční e-mail pro nehtové studio",
    "vzor e-mailu s nabídkou pro salon",
    "jak získat zpět klienty, kteří se nevrátili",
    "co jsou body vara",
    "e-mail klientům, kteří se dlouho neobjevili",
  ],
  excerpt: "Vyberte správnou skupinu klientů, klepněte na hotovou šablonu, přidejte kupon s nabídkou a rezervační tlačítko, zkontrolujte náhled a odešlete. Každý odeslaný e-mail stojí 1 bod Vara.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-om-chao-khach-quen-quay-lai"),
    alt: "Dvě ženy se objímají uprostřed světlého salonu s velkými okny a za nimi sedí několik klientek u kávy",
  },
  takeaways: [
    "Prvním krokem je vždy **výběr příjemců**. Nabídka na návrat funguje lépe, když ji pošlete skupině „Haven't been back“ než všem.",
    "Klepněte na **hotovou šablonu**, aby se předmět a zpráva vyplnily, a pak je upravte podle svého salonu.",
    "Tlačítko **„Customer name“** vloží jméno každého příjemce, takže každý klient dostane osobní oslovení.",
    "**„Preview email“** i **„Send a test“** jsou zdarma. Body se spotřebují, až když e-mail posíláte klientům.",
    "Každý odeslaný e-mail stojí **1 bod Vara**. Další body získáte tlačítkem „Check-in“ nebo doporučením jiného salonu do VaraaAi.",
  ],
  intro: [
    "E-mailový marketing pro salon zní jako věc pro velké řetězce s vlastním marketingovým oddělením, ale každý salon má stejnou potřebu: stálé klientky, které se už dlouho neukázaly, a novou nabídku, o které se klienti nedozvěděli. Jeden e-mail poslaný správným lidem, se jménem klienta v oslovení a rezervačním tlačítkem na konci, udělá práci, kterou byste jinak museli odvést ručním psaním každému zvlášť.",
    "Tento návod vychází z lekce VaraaAi Academy „Akční e-maily a body Vara“. Na konci budete umět vytvořit e-mailovou kampaň ze šablony, vybrat správnou skupinu klientů, pochopit, jak se spotřebovávají body Vara, a sledovat výsledky po odeslání.",
  ],
  sections: [
    {
      id: "proc-by-mel-salon-posilat-klientum-e-maily",
      title: "Proč by měl salon posílat klientům e-maily",
      blocks: [
        { p: "Většina klientů, kteří se nevrátí, si nemá na co stěžovat. Mají hodně práce, zapomenou, nebo jim to dřív připomněl jiný salon blízko domova. Každý v oboru ví, že udržet klienta stojí méně úsilí než získat nového, ale uprostřed pracovního dne nikdo nemá čas psát každému zvlášť." },
        { p: "Tuto mezeru vyplní e-mail. Napíšete jednou, vyberete skupinu a každý dostane zprávu se svým jménem. Čeká v e-mailové schránce, dokud ji klient neotevře, na rozdíl od příspěvku, který za pár hodin zmizí v proudu novinek. Pokud váš salon už zveřejňuje nabídky na [fanouškovské stránce](lesson:fanpage), e-mail ji doplní: příspěvek oslovuje lidi, kteří vás sledují, zatímco e-mail jde přímo klientům, kteří se u vás už objednali." },
        { p: "Ve VaraaAi se to nachází pod „Marketing“ v administraci salonu. Příjemci pocházejí z vlastních klientů salonu, takže e-mailové adresy nikdy nemusíte kopírovat do jiného nástroje." },
      ],
    },
    {
      id: "co-pripravit-pred-odeslanim-akcniho-e-mailu",
      title: "Co připravit před odesláním akčního e-mailu",
      blocks: [
        { p: "Kampaň zabere pár minut, když si předem ujasníte tři věci:" },
        {
          ul: [
            "**Pro koho je.** Klienti, kteří dlouho nebyli, noví klienti a stálí klienti potřebují každý jinou zprávu.",
            "**Jaká je nabídka.** Jedna krátká věta, například ukázka z videa k lekci: 20 % sleva na každou službu. Má-li nabídka konec platnosti, rozhodněte o něm hned.",
            "**Kam klient po přečtení půjde.** Obvykle na rezervační tlačítko, aby si mohl vzít termín, dokud ho nabídka zajímá.",
          ],
        },
        { p: "Pomůže také mít připravenou fotku salonu nebo posledních prací, protože e-mail má část „Picture“. Je nepovinná." },
        { note: "Než začnete psát, zkontrolujte svůj „Zůstatek bodů vara“, který najdete pod krokem „Send the campaign“ v části „Marketing“. Každý odeslaný e-mail stojí 1 bod, takže zůstatek říká, kolik klientů tentokrát oslovíte.", kind: "info", title: "Nejdřív zkontrolujte body" },
      ],
    },
    {
      id: "komu-e-mail-poslat-skupiny-klientu-a-zprava-ktera-se-ke-kazd",
      title: "Komu e-mail poslat: skupiny klientů a zpráva, která se ke každé hodí",
      blocks: [
        { p: "Řádek pod „Choose who receives it“ vysvětluje smysl: správná zpráva pro správné lidi vyvolá u klientů pocit, že e-mail byl napsán pro ně. Každá skupina na obrazovce ukazuje, kolik klientů v ní je. Třetí sloupec tabulky níže je vlastní návrh tohoto článku, přizpůsobte ho tedy svému salonu." },
        {
          table: {
            head: ["Skupina", "Kdo v ní je", "Navržená zpráva (příklad)"],
            rows: [
              ["„All customers“", "Všichni, kdo se objednali", "Obecné novinky salonu, například nová služba"],
              ["„Recent customers“", "Navštívili salon v posledních 60 dnech", "Připomínka, že se blíží doplnění nebo oprava"],
              ["„Haven't been back“", "Nebyli 90 a více dní, nic nemají objednané", "Nabídka, která je zve zpět"],
              ["„Loyal customers“", "Navštívili salon 3krát nebo vícekrát", "Poděkování s nabídkou jen pro ně"],
              ["„New customers“", "První návštěva v posledních 30 dnech", "Přivítání a představení vašich dalších služeb"],
              ["„Card members“", "Mají vaši členskou kartu", "Novinky o výhodách jejich karty"],
            ],
          },
        },
        { img: { src: shot("new-customers-card-members-contact-list"), alt: "Karty příjemců New customers a Card members, každá s počtem klientů, a pod nimi karta Your contact list pro kontakty importované z Excelu", caption: "V kroku 1 sjeďte dolů pro další skupiny. Video ukazuje i „Your contact list“ pro klienty importované z Excelu nebo přidané ručně." } },
        { p: "Lekce zdůrazňuje jeden příklad: nabídka na návrat odeslaná skupině „Haven't been back“ funguje lépe než odeslaná všem. Důvod je prostý. Klient, který byl u vás minulý týden a dostane e-mail „we haven't seen you for ages“, pozná hromadnou zprávu a další váš e-mail otevře méně ochotně." },
        { p: "Pokud váš salon provozuje [věrnostní karty](lesson:the-tich-diem), stojí za to psát „Card members“ zvlášť, protože jsou to lidé, kteří se rozhodli zůstat vám věrní. Kolikrát byl který klient na návštěvě, uvidíte v [evidenci klientů](lesson:khach-hang)." },
      ],
    },
    {
      id: "jak-napsat-akcni-e-mail-predmet-zprava-a-kupon-s-nabidkou",
      title: "Jak napsat akční e-mail: předmět, zpráva a kupon s nabídkou",
      blocks: [
        { p: "„Email content“ začíná řádkem „Start from a template“. Klepněte na šablonu, například „Special offer“, a pole níže se vyplní za vás, přičemž všechno zůstává upravitelné. Každé pole má v e-mailové schránce klienta svou úlohu:" },
        {
          table: {
            head: ["Pole", "Kde ho klient uvidí", "Jak ho napsat"],
            rows: [
              ["„Subject line“", "Tučný řádek ve schránce, před otevřením", "Krátký, uvádí nabídku, obsahuje jméno klienta"],
              ["„Preview text“", "Světlejší řádek hned za předmětem", "Další důvod k otevření, například termín"],
              ["„Headline in the email“", "Velký řádek nahoře po otevření", "Jedna věta, která odpovídá předmětu"],
              ["„Zpráva“", "Samotný text e-mailu", "Pár vět, jako byste mluvili se stálou klientkou"],
            ],
          },
        },
        { img: { src: shot("customer-name-button"), alt: "Pole Subject line s textem {ten}, here's 20% off just for you a nad ním tlačítko Customer name ve zlatém rámečku", caption: "{ten} v předmětu nebo zprávě se při odeslání nahradí jménem každého klienta." } },
        { p: "Tlačítko „Customer name“ vloží {ten} tam, kde máte kurzor. Při odeslání e-mailu se nahradí jménem každého klienta. V náhledu ve videu se předmět „{ten}, here's 20% off just for you“ změní na oslovení se jménem Anna. Jméno na začátku řádku je rozdíl mezi reklamou a pozvánkou." },
        { h3: "Kupon s nabídkou a tlačítko" },
        { p: "Zapněte „Add an offer coupon“ a uprostřed e-mailu vyniká zlatý kupon. Nabídku napište do pole „Offer“. „Offer code (optional)“ a „Valid until (optional)“ můžou zůstat prázdné. Kupon s datem konce dává klientům důvod objednat se brzy, místo aby to odkládali." },
        { p: "Pod „Button“ jsou tři možnosti: „Booking“, „Other link“ a „No button“. Pro akční e-mail dává největší smysl „Booking“, protože jedno klepnutí vede klienta k rezervaci, stejně jako [online rezervace](lesson:dat-lich-online), kterou už zná." },
        { img: { src: shot("button-booking-other-link-no-button"), alt: "Pole Offer s textem 20% off every service, nepovinná pole Offer code a Valid until a volby tlačítka Booking, Other link a No button s textem tlačítka Book now" } },
        { note: "Zprávu napište tak, jak byste mluvili s klientem u pultu: důvěrně, krátkými větami a s jedinou nabídkou. Čím víc nápadů e-mail obsahuje, tím hůř se pamatuje, k čemu je klient vlastně zván.", kind: "tip", title: "Jeden e-mail, jedna pozvánka" },
      ],
    },
    {
      id: "co-jsou-body-vara-a-kolik-stoji-jeden-e-mail",
      title: "Co jsou body vara a kolik stojí jeden e-mail",
      blocks: [
        { p: "Body Vara jsou to, čím ve VaraaAi platíte za odesílání e-mailů. Pravidlo je krátké: každý odeslaný e-mail stojí 1 bod Vara. Odeslání 40 klientům spotřebuje 40 bodů (40 je jen příklad). „Send a test“ na vlastní adresu je zdarma a body se spotřebují, až když posíláte klientům." },
        { p: "Krok „Send the campaign“ ukazuje tři čísla ke kontrole, než stisknete odeslání: „Recipients“, „Cost“ a „Points left“. Společně vám říkají, kolik lidí kampaň osloví a kolik bodů vám potom zbude." },
        { img: { src: shot("vara-points-balance-check-in"), alt: "Zůstatek bodů Vara 1000 a tlačítko Check in (+5) ve zlatém rámečku, pod nimi odkaz pro doporučení majitelům salonů a Recent points history", caption: "Pod krokem „Send the campaign“ ve videu: váš zůstatek, tlačítko „Check-in“ a odkaz salonu pro doporučení." } },
        { p: "Lekce uvádí dva způsoby, jak získat víc bodů:" },
        {
          ul: [
            "**„Check-in“.** Tlačítko je vedle vašeho „Zůstatku bodů vara“. Ve videu je na něm „Check-in (+5)“.",
            "**Doporučení jiného salonu do VaraaAi.** Pod ním je doporučující odkaz pro budoucí majitele salonů, který můžete zkopírovat a poslat majitelům, které znáte. Poznámka ve videu říká, že body získáte, když se někdo zaregistruje a dokončí profil salonu.",
          ],
        },
        { p: "„Nedávná historie bodů“ hned pod tím uvádí, kdy byly body přidány, takže je můžete v případě potřeby zkontrolovat." },
      ],
    },
    {
      id: "po-odeslani-sledujte-otevreni-a-prokliky-plus-bezne-situace",
      title: "Po odeslání: sledujte otevření a prokliky, plus běžné situace",
      blocks: [
        { p: "Odeslaná kampaň se zobrazí na kartě „Campaigns“ vedle „New campaign“. Tam můžete sledovat její otevření a prokliky. Obě čísla odpovídají na různé otázky. Otevření říkají, zda předmět vzbudil u klientů zvědavost. Prokliky říkají, zda po přečtení stiskli tlačítko, tedy že je nabídka a zpráva přesvědčily." },
        { p: "Hodně otevření, ale málo prokliků: příště nechte předmět a změňte nabídku. Málo otevření: pracujte nejdřív na předmětu a na textu náhledu." },
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Vybraná skupina ukazuje 0 zákazníků", "Vyberte jinou skupinu. Každá skupina ukazuje svůj počet a v prázdné zatím nikdo není"],
              ["Chcete, aby e-mail dorazil jiný den nebo v jinou dobu", "Zvolte „Schedule“ místo „Send now“ a nastavte datum a čas"],
              ["Nejste si jisti, jak e-mail vypadá v běžné schránce", "Zadejte svou adresu do „Send a test to“ a stiskněte „Send a test“. Body se nespotřebují"],
              ["Chcete e-mail vidět na větší obrazovce", "V náhledu přepínejte mezi „Phone“ a „Desktop“"],
              ["Nechcete v e-mailu tlačítko", "Pod „Button“ zvolte „No button“"],
            ],
          },
        },
        { p: "E-mail funguje nejlépe spolu s důvodem, proč se vrátit. Dobře se s ním pojí dva nástroje: [věrnostní karty](lesson:the-tich-diem), které mají mezi šablonami e-mailů hotovou šablonu „Loyalty card gift“, a [doporučení klientů](lesson:khach-dan-khach) pro stálé klienty, kteří vás rádi doporučí přátelům." },
      ],
    },
  ],
  howTo: {
    title: "Jak na e-mailový marketing pro salon ve VaraaAi krok za krokem",
    id: "jak-na-e-mailovy-marketing-pro-salon-ve-varaaai-krok-za-krok",
    after: "co-pripravit-pred-odeslanim-akcniho-e-mailu",
    lead: "Sedm kroků probíhá shora dolů po kartě „New campaign“, ve stejném pořadí jako ve videu k lekci.",
    steps: [
      {
        name: "Otevřete „Marketing“ a vyberte příjemce",
        text: "V administraci salonu stiskněte „Marketing“. V části „Choose who receives it“ klepněte na skupinu: All customers, Recent customers, Haven't been back, Loyal customers, New customers nebo Card members. Než vyberete, podívejte se na číslo na každé kartě, abyste věděli, kolik lidí e-mail osloví.",
        image: { src: shot("choose-who-receives-it"), alt: "Karta New campaign s nadpisem Choose who receives it ve zlatém rámečku a vybranou kartou All customers vedle Recent customers" },
      },
      {
        name: "Klepněte na šablonu v části „Email content“",
        text: "Sjeďte na „Email content“ a klepněte na šablonu, například „Special offer“. Předmět a zpráva se vyplní za vás. Je to rychlejší než začínat s prázdnou stránkou a každé slovo můžete stále změnit.",
        image: { src: shot("start-from-a-template-subject-line"), alt: "Krok 2 Email content s řádkem Start from a template a polem Subject line s textem {ten}, here's 20% off just for you ve zlatém rámečku" },
      },
      {
        name: "Upravte předmět a zprávu a přidejte jméno klienta",
        text: "Změňte předmět a zprávu podle nabídky svého salonu. Klepněte na „Customer name“, aby e-mail oslovoval každého jménem. Máte-li dobrou fotku salonu, přidejte ji v části „Picture“.",
      },
      {
        name: "Zapněte „Add an offer coupon“",
        text: "Zapněte přepínač „Add an offer coupon“, aby uprostřed e-mailu vynikl zlatý kupon. Pod něj napište nabídku, například „20% off every service“ jako ve videu. Nabízejte jen to, co salon skutečně dodrží, když klient přijde.",
        image: { src: shot("add-an-offer-coupon"), alt: "Krok 3 Offer and button se zapnutým přepínačem Add an offer coupon ve zlatém rámečku a polem Offer s textem 20% off every service" },
      },
      {
        name: "Zvolte tlačítko „Booking“",
        text: "Pod „Button“ zvolte „Booking“, aby se klienti mohli objednat jedním klepnutím. Pole „Button text“ umožňuje změnit slova na tlačítku. Bez něj by klient, kterého nabídka zaujala, musel rezervační stránku ještě hledat.",
        image: { src: shot("email-customers-get-offer-coupon"), alt: "E-mail, který klient dostane: nadpis A special offer just for you, oslovení Anna, zlatý kupon na 20% off every service a tlačítko Book now ve zlatém rámečku" },
      },
      {
        name: "Stiskněte „Preview email“ a „Send a test“",
        text: "Stiskem „Preview email“ uvidíte e-mail přesně tak, jak vypadá v telefonu klienta. Pro jistotu stiskněte „Send a test“ a dostanete kopii do vlastní schránky, zdarma. Zkontrolujte teď název salonu, nabídku i datum konce, protože odeslaný e-mail už změnit nejde.",
        image: { src: shot("preview-email-and-send-a-test"), alt: "Recipients 1, Cost 1 a Points left 999 nad zlatým tlačítkem pro odeslání, Save draft, tlačítko Preview email ve zlatém rámečku a pole Send a test" },
      },
      {
        name: "Zvolte „Send now“ nebo „Schedule“ a odešlete",
        text: "V části „Send the campaign“ zvolte „Send now“, nebo „Schedule“ pro odeslání v den a čas, který chcete. Zkontrolujte počet příjemců a zbývající body a stiskněte zlaté tlačítko pro odeslání. Potom otevřete kartu „Campaigns“ a sledujte otevření a prokliky.",
        image: { src: shot("send-now-or-schedule"), alt: "Krok 4 Send the campaign s Send now a Schedule ve zlatém rámečku, boxy Recipients, Cost a Points left a zlaté tlačítko Send" },
      },
    ],
  },
  faq: [
    {
      q: "Kolik stojí odeslání akčního e-mailu klientům ve VaraaAi?",
      a: "Každý odeslaný e-mail stojí 1 bod Vara. Zkušební e-mail na vlastní adresu je zdarma a body se spotřebují, až když posíláte klientům. Před odesláním krok „Send the campaign“ ukazuje příjemce, cenu a zbývající body.",
    },
    {
      q: "Jak získat víc bodů Vara?",
      a: "Lekce uvádí dva způsoby: stiskněte „Check-in“, nebo doporučte jiný salon do VaraaAi svým odkazem. Obojí najdete v části bodů Vara v „Marketing“.",
    },
    {
      q: "Má salon posílat e-mail všem klientům, nebo je rozdělit do skupin?",
      a: "Rozdělte je do skupin. Nabídka na návrat odeslaná skupině „Haven't been back“ funguje lépe než odeslaná všem, protože klienti mají pocit, že e-mail je určen jim. „All customers“ se hodí pro obecné novinky salonu.",
    },
    {
      q: "Jak zařídit, aby e-mail oslovoval každého klienta jménem?",
      a: "Při psaní předmětu nebo zprávy stiskněte tlačítko „Customer name“. Vloží {ten}, což se při odeslání e-mailu nahradí jménem každého klienta.",
    },
    {
      q: "Můžu si e-mail prohlédnout před odesláním klientům?",
      a: "Ano. Stiskem „Preview email“ ho uvidíte přesně tak, jak vypadá v telefonu klienta. Můžete také stisknout „Send a test“ a dostat kopii do vlastní schránky bez spotřeby bodů.",
    },
    {
      q: "Můžu akční e-mail naplánovat na později?",
      a: "Ano. V kroku „Send the campaign“ zvolte „Schedule“ místo „Send now“ a nastavte datum a čas, kdy má e-mail odejít.",
    },
    {
      q: "Jak poznám, jestli klienti e-mail salonu otevřeli?",
      a: "Otevřete kartu „Campaigns“ v části „Marketing“. U každé odeslané kampaně uvidíte její otevření a prokliky.",
    },
  ],
  related: ["khach-hang", "the-tich-diem", "the-khach-quen", "fanpage"],
};

export default article;
