import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dich-vu/${name}.webp`;
const shot = (name: string) => `/wiki/dich-vu/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "cenik-sluzeb-salonu",
  lesson: "dich-vu",
  category: "salon",
  title: "Ceník služeb salonu: jak přidat služby, délku trvání a ceny do online rezervační stránky",
  metaTitle: "Ceník služeb salonu: služby, délka, ceny a záloha",
  metaDescription:
    "Jak sestavit ceník služeb nehtového, kadeřnického, řasového či spa salonu ve VaraaAi: název, délka, čas na úklid, cena, záloha a lidé, kteří službu provádějí.",
  keyword: "ceník služeb salonu",
  keywords: [
    "jak přidat služby a ceny v salonu",
    "jak pojmenovat služby nehtového salonu",
    "doba trvání služby v salonu",
    "čas na úklid mezi klienty",
    "záloha při rezervaci v salonu",
    "duplikovat službu ve VaraaAi",
    "změnit pořadí služeb na rezervační stránce",
  ],
  excerpt: "Každá služba potřebuje srozumitelný název, reálnou délku, cenu a lidi, kteří ji provádějí. Klienti vidí přesně to, co zadáte, proto to jednou nastavte pečlivě.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-lam-mong-cho-khach-tai-ban"),
    alt: "Blonďatá nehtová designérka lakuje nehty klientce s kaštanovými vlasy u dřevěného stolu vedle velkého okna salonu",
  },
  takeaways: [
    "Služby a ceny jsou první, na co se klienti při rezervaci dívají, a vidí **přesně to, co zadáte**.",
    "**Doba trvání** má být skutečná pracovní doba. **Čas na úklid poté** je mezera, kterou kalendář nechá volnou mezi dvěma klienty.",
    "Zlatý řádek **„Customers see: …“** zobrazí délku a cenu ještě před uložením.",
    "Klienti si mohou rezervovat jen ty zaměstnance, které u dané služby zaškrtnete v části „Who performs it“.",
    "Tlačítkem „Duplicate“ rychle vytvoříte podobnou službu a tažením za úchyt ⋮⋮ nastavíte pořadí, ve kterém služby klienti uvidí.",
  ],
  intro: [
    "Ceník služeb salonu na rezervační stránce se od ceníku na zdi liší v jednom: každý jeho řádek zároveň řídí kalendář. Název služby říká klientovi, co si rezervuje, doba trvání říká kalendáři, kolik minut držet, a část o personálu rozhoduje, koho si klient může vybrat.",
    "Tento návod vychází z lekce VaraaAi Academy „Add services and prices“. Budete umět sami přidat kompletní službu, pochopíte každé pole v části „Time & price“ a uspořádáte celou nabídku tak, aby klienti rychle našli, co hledají.",
  ],
  sections: [
    {
      id: "proc-prehledny-cenik-sluzeb-salonu-prinasi-vic-rezervaci",
      title: "Proč přehledný ceník služeb salonu přináší víc rezervací",
      blocks: [
        { p: "Když klient otevře stránku salonu, dívá se nejdřív na seznam služeb. Chce tři odpovědi: dělá salon to, co potřebuju, jak dlouho to trvá a kolik to stojí. Řádek služby s názvem, délkou a cenou odpoví na všechny tři, aniž by někdo musel psát zprávu." },
        { p: "Ve VaraaAi je „Služby“ na nástěnce celá nabídka služeb salonu s cenami a délkami. Karta nahoře to říká jasně: zákazníci vidí přesně tohle, když rezervují online. Jak to vypadá z pohledu klienta, ukazuje návod na [online rezervaci do salonu](lesson:dat-lich-online)." },
        { p: "Špatná délka způsobí víc potíží než špatná cena. Zadáte-li méně času, než práce trvá, další klient přijde včas, zatímco stylistka je ještě zaneprázdněná. Zadáte-li víc, den se zaplní mezerami, které nikdo nemůže rezervovat." },
      ],
    },
    {
      id: "co-si-pripravit-pred-pridanim-sluzeb-a-cen",
      title: "Co si připravit před přidáním služeb a cen",
      blocks: [
        { p: "Seznam služeb si napište na papír, než otevřete nástěnku. U každé služby potřebujete znát pět věcí:" },
        {
          ul: [
            "**Název**, který používají klienti, ne interní zkratku salonu.",
            "**Skutečnou pracovní dobu**, od chvíle, kdy si klient sedne, až po dokončení práce.",
            "**Čas na úklid stolu a výměnu nástrojů** před dalším klientem.",
            "**Cenu** a měnu, ve které salon účtuje.",
            "**Kdo ze salonu** službu umí provádět.",
          ],
        },
        { note: "„Who performs it“ vám nechá vybrat z lidí, kteří už jsou uvedeni v personálu. Propojit je můžete i opačně: když [přidáváte zaměstnance](lesson:nhan-vien), vyberete služby, které daná osoba dělá. Funguje to oběma směry.", kind: "info", title: "Nejdřív služby, nebo nejdřív personál" },
      ],
    },
    {
      id: "jak-pojmenovat-sluzby-a-napsat-popisy-kterym-klienti-rozumej",
      title: "Jak pojmenovat služby a napsat popisy, kterým klienti rozumějí",
      blocks: [
        { p: "Název služby má být fráze, kterou by klient řekl do telefonu: gel lak, pánský střih, klasické prodloužení řas. Nepoužívejte kódy ani názvy balíčků, kterým rozumí jen váš tým, a názvy pište v jazyce, ve kterém čtou vaši klienti." },
        { p: "„Popis“ je text, který se „zobrazuje pod názvem služby, když si ji zákazník vybere“. Stačí jeden řádek, pokud říká, co služba zahrnuje. V lekci ve videu má ukázková služba „French manicure“ popis „Classic French tips with a glossy gel finish.“" },
        { p: "„Skupina služeb“ je nepovinná a slouží k rozdělení nabídky do skupin. Salon, který dělá ruce, nohy a řasy, by skupiny používat měl, aby klienti nemuseli číst jeden dlouhý smíšený seznam." },
        { note: "Když má služba dvě varianty, například ruce a nohy, vytvořte dvě samostatné služby s vlastní délkou a cenou. U první stiskněte „Duplicate“ a změňte jen název a cenu.", kind: "tip", title: "Malá rada" },
      ],
    },
    {
      id: "doba-trvani-sluzby-cas-na-uklid-a-zaloha",
      title: "Doba trvání služby, čas na úklid a záloha",
      blocks: [
        { p: "Část „Time & price“ má pět polí. Každé ovlivňuje kalendář nebo to, co vidí klienti, po svém:" },
        {
          table: {
            head: ["Pole", "Co dělá", "Co zadat"],
            rows: [
              ["„Doba trvání (minuty)“", "Jak dlouho služba trvá. Klepněte na přednastavenou hodnotu nebo zadejte libovolný počet minut", "Čas běžné rezervace, ne vašeho nejrychlejšího výkonu"],
              ["„Čas na úklid poté (minuty)“", "Přestávka mezi dvěma klienty. Kalendář ji po každé rezervaci drží volnou", "Dost na otření stolu, přípravu čistých nástrojů a umytí rukou"],
              ["„Měna“", "Měna zobrazená u ceny", "Měna, ve které salon účtuje"],
              ["Cena", "Částka, kterou klienti vidí při rezervaci", "Cena, kterou skutečně účtujete"],
              ["Záloha", "Platba předem, označená jako nepovinná", "Vyplňte jen tehdy, když chcete, aby klienti platili zálohu"],
            ],
          },
        },
        { img: { src: shot("cleanup-time-after-each-client"), alt: "Část Time & price s polem Cleanup time after (minutes) ve zlatém rámečku pod přednastavenými délkami (anglické zobrazení)", caption: "„Čas na úklid poté (minuty)“ je hned pod dobou trvání. Nechte ho na 0 a dvě rezervace mohou následovat bez mezery." } },
        { p: "Čas na úklid je pole, které mnoho majitelů přeskočí a pak celý den závodí s hodinami. Mezi dvěma klienty je třeba otřít stůl a vyměnit nástroje, jak popisuje návod na [čištění a dezinfekci nástrojů](lesson:ve-sinh-dung-cu). Když mezeru zadáte, kalendář ten čas drží za vás." },
      ],
    },
    {
      id: "uprava-duplikovani-skryti-a-razeni-sluzeb",
      title: "Úprava, duplikování, skrytí a řazení služeb",
      blocks: [
        { p: "Po uložení se nová služba okamžitě objeví v seznamu. U každé služby jsou čtyři tlačítka a jeden úchyt:" },
        {
          table: {
            head: ["Tlačítko", "Kdy ho použít"],
            rows: [
              ["„Edit“", "Změnit název, délku, cenu nebo to, kdo službu provádí"],
              ["„Duplicate“", "Rychle vytvořit podobnou službu a změnit jen název a cenu"],
              ["„Add-ons“", "K této službě připojit doplňky"],
              ["„Hide“", "Službu na čas pozastavit"],
              ["Úchyt ⋮⋮ vlevo", "Tažením nahoru nebo dolů změníte pořadí. Klienti vidí služby při rezervaci v tomto pořadí"],
            ],
          },
        },
        { img: { src: shot("edit-duplicate-add-ons-hide-buttons"), alt: "Seznam služeb salonu s Gel manicure a Gel pedicure, u každé délka, cena a tlačítka Edit, Duplicate, Add-ons a Hide (anglické zobrazení)", caption: "Tlačítko „Duplicate“ je ve zlatém rámečku. Řádek nahoře připomíná, že klienti vidí pořadí, které nastavíte." } },
        { p: "Pořadí si zaslouží chvilku přemýšlení. Nejčastěji rezervované služby dejte na začátek, protože v telefonu klienti vidí jen prvních pár řádků, než musí posouvat." },
        { img: { src: shot("drag-handle-reorder-services"), alt: "Šest teček úchytu vlevo od služby Gel manicure ve zlatém rámečku, kterým se služby přetahují do pořadí" } },
      ],
    },
    {
      id: "az-je-cenik-sluzeb-hotovy",
      title: "Až je ceník služeb hotový",
      blocks: [
        { p: "S hotovou nabídkou má rezervační stránka z čeho vybírat. Zbývají dva úkoly, než si klienti vyberou čas: [přidat personál a nastavit jeho přístup](lesson:nhan-vien) a [nastavit otevírací dobu](lesson:gio-mo-cua), protože klienti si mohou rezervovat jen v době, kdy je salon otevřený." },
        { p: "Pokud u některé služby nastavíte zálohu, napište jasné storno podmínky, aby klienti znali pravidla předem. Tomu se věnuje návod na [storno podmínky a platby](lesson:thanh-toan-chinh-sach). Pokud potřebujete ceník k vytištění nebo zveřejnění na sociálních sítích, podívejte se na lekci o [ceníku](lesson:bang-gia)." },
      ],
    },
  ],
  howTo: {
    title: "Jak přidat službu do ceníku služeb salonu ve VaraaAi",
    id: "jak-pridat-sluzbu-do-ceniku-sluzeb-salonu-ve-varaaai",
    after: "co-si-pripravit-pred-pridanim-sluzeb-a-cen",
    lead: "Osm kroků vede od horní části formuláře „Nová služba“ až k jeho konci, ve stejném pořadí jako video k lekci.",
    steps: [
      {
        name: "Otevřete „Služby“ a stiskněte „Add service“",
        text: "Na nástěnce klepněte v nabídce na „Služby“. Tato stránka obsahuje celou nabídku služeb salonu. Stiskněte zlaté tlačítko „Add service“ a otevře se formulář nové služby.",
        image: { src: shot("services-menu-add-service-button"), alt: "Nástěnka podniku se záložkou Services ve zlatém rámečku a kartou Your salon's service menu s tlačítkem Add service (anglické zobrazení)" },
      },
      {
        name: "Zadejte „Název služby“ a vyberte „Skupina služeb“",
        text: "V části „Basics“ napište „Název služby“, například French manicure. Pokud nabídku dělíte do skupin, vyberte „Skupina služeb“, jinak nechte „Žádná skupina“. Pojmenujte ji tak, jak ji říkají klienti, aby ji hned poznali.",
        image: { src: shot("service-name-under-basics"), alt: "Formulář New service s částí Basics a polem Service name s textem French manicure ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Napište jednořádkový „Popis“",
        text: "Stručně řekněte, co služba zahrnuje. Tento řádek se objeví hned pod názvem služby, když si ji klient vybere, proto ho pište pro někoho, kdo ve vašem salonu ještě nebyl.",
        image: { src: shot("short-service-description"), alt: "Pole Description s textem Classic French tips with a glossy gel finish ve zlatém rámečku a pod ním část Time & price (anglické zobrazení)" },
      },
      {
        name: "Vyberte dobu trvání",
        text: "Přejděte na „Time & price“. Klepněte na jednu z přednastavených délek, například 45 minut, nebo zadejte libovolný počet minut do pole níže. Zadejte čas, který práce ve vašem salonu skutečně trvá.",
        image: { src: shot("choose-service-duration-minutes"), alt: "Přednastavené hodnoty pole Duration (minutes) 15, 30, 45, 60, 90 a 120 ve zlatém rámečku, vybraných 45 (anglické zobrazení)" },
      },
      {
        name: "Vyplňte „Čas na úklid poté“",
        text: "Zadejte počet minut, který potřebujete mezi dvěma klienty. Kalendář pak tuto mezeru po každé rezervaci drží volnou, takže další klient není rezervován přímo na konec předchozího.",
      },
      {
        name: "Vyberte měnu, potom zadejte cenu a zálohu",
        text: "Vyberte „Měna“ a zadejte cenu. Pokud chcete, aby klienti platili předem, vyplňte i zálohu; je označena jako nepovinná. Podle zlatého řádku „Customers see: …“ níže ověřte délku a cenu přesně tak, jak je uvidí klienti.",
        image: { src: shot("customers-see-duration-and-price"), alt: "Pole Price a nepovinné pole Deposit se zlatým řádkem Customers see: 45 min · €50.00 pod nimi (anglické zobrazení)" },
      },
      {
        name: "Vyberte, kdo službu provádí",
        text: "V části „Who performs it“ klepněte na zaměstnance, kteří službu umějí, nebo stiskněte „Select all“. Klienti si mohou rezervovat jen osoby vybrané u služby, proto nezaškrtávejte nikoho, kdo ji zatím neumí.",
        image: { src: shot("who-performs-it-staff"), alt: "Část Who performs it se třemi zaměstnanci, Emma, Sofia a Léa, ve zlatém rámečku a vpravo Select all (anglické zobrazení)" },
      },
      {
        name: "Stiskněte „Uložit“",
        text: "Sjeďte dolů a stiskněte „Uložit“. Nová služba se okamžitě objeví v seznamu s dobou trvání a cenou. Postup zopakujte u zbývajících služeb, nebo u skoro stejných použijte „Duplicate“.",
      },
    ],
  },
  faq: [
    {
      q: "Co je „Čas na úklid poté“ u služby?",
      a: "Je to přestávka mezi dvěma klienty. Po každé rezervaci této služby kalendář drží volný zadaný počet minut, takže máte čas uklidit stůl a připravit se na dalšího klienta.",
    },
    {
      q: "Kolik minut mám v ceníku služeb salonu zadat u služby?",
      a: "Zadejte čas, který práce ve vašem salonu skutečně trvá. Můžete klepnout na přednastavenou hodnotu, například 45 minut, nebo zadat libovolný počet minut. Použijte čas běžné rezervace, aby den nenabíral zpoždění.",
    },
    {
      q: "Musím při rezervaci vybírat zálohu?",
      a: "Ne. Pole zálohy je nepovinné. Vyplňte ho jen tehdy, když chcete, aby klienti za danou službu něco zaplatili předem, jinak ho nechte prázdné.",
    },
    {
      q: "Jak rychle vytvořím několik podobných služeb?",
      a: "Stiskněte „Duplicate“ u služby, kterou už máte. Služba se zkopíruje a vy jen změníte název a cenu, místo abyste vše zadávali znovu.",
    },
    {
      q: "Proč si klienti nemohou u služby vybrat konkrétního zaměstnance?",
      a: "Protože tato osoba není u služby zaškrtnutá v části „Who performs it“. Klienti si mohou rezervovat jen zaměstnance přiřazené ke službě. Stiskněte u služby „Edit“ a danou osobu zaškrtněte.",
    },
    {
      q: "Jak změním pořadí služeb na rezervační stránce?",
      a: "V části „Služby“ přetáhněte úchyt ⋮⋮ vlevo od každé služby nahoru nebo dolů. Klienti vidí služby při rezervaci přesně v tomto pořadí.",
    },
  ],
  related: ["nhan-vien", "gio-mo-cua", "thanh-toan-chinh-sach", "bang-gia"],
};

export default article;
