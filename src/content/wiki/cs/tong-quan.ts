import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tong-quan/${name}.webp`;
const shot = (name: string) => `/wiki/tong-quan/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "prehled-trzeb-salonu",
  lesson: "tong-quan",
  category: "salon",
  title: "Denní přehled tržeb salonu: jak číst stránku Přehled a mít celý salon na očích",
  metaTitle: "Přehled tržeb salonu každé ráno na stránce Přehled",
  metaDescription:
    "Jak číst stránku Přehled ve VaraaAi: očekávané tržby dnes, čtyři měsíční čísla vůči minulému měsíci, co vyžaduje pozornost, příštích 7 dní a nejlepší služby.",
  keyword: "přehled tržeb salonu",
  keywords: [
    "sledovat tržby nehtového studia denně",
    "nástěnka salonu přehled",
    "tržby salonu po měsících",
    "nejprodávanější služby salonu",
    "porovnat tržby s minulým měsícem",
    "co má majitel salonu kontrolovat každé ráno",
    "graf tržeb salonu za 6 měsíců",
  ],
  excerpt: "Tržby, rezervace, věci vyžadující pozornost a nejlepší služby na jedné stránce. Jedno rolování každé ráno vám řekne, jak se salonu daří.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-xem-trang-tong-quan-tren-may-tinh-bang"),
    alt: "Žena s kudrnatými vlasy ve fialové hedvábné blůze se opírá o mramorový pult, drží tablet a usmívá se, za ní salon osvětlený lustrem",
  },
  takeaways: [
    "Přehled je první stránka nástěnky: nahoře jsou dnešní termíny, **„Expected revenue today“** a **„Next up“**.",
    "Čtyři měsíční čísla jsou tržby, rezervace, noví zákazníci a průměrné hodnocení, každé **porovnané se stejným obdobím minulého měsíce**.",
    "**„Needs attention“** vám připomíná čekající věci, například nepřečtené zprávy nebo objednávky k vyřízení.",
    "Rolováním dolů najdete **„Next 7 days“**, **„Revenue, last 6 months“** a **„Top services this month“**.",
    "Stránka také počítá za 30 dní skenování QR kódů vytištěných na vašem ceníku a plakátech.",
  ],
  intro: [
    "Přehled tržeb salonu je nejužitečnější tehdy, když si ho můžete přečíst u první ranní kávy, než přijde první zákazník. Majitel nepotřebuje hromady grafů. Potřebuje vědět, kolik zákazníků dnes přijde, jak se vyvíjejí peníze a co na něj čeká.",
    "Tento návod vychází z lekce VaraaAi Academy „The overview page“. Projdete jednotlivé části stránky shora dolů, pochopíte, na jakou otázku každé číslo odpovídá, a budete vědět, co dělat, když číslo klesne.",
  ],
  sections: [
    {
      id: "co-ma-majitel-salonu-kontrolovat-kazde-rano",
      title: "Co má majitel salonu kontrolovat každé ráno",
      blocks: [
        { p: "Rušný salon není vždy zdravý salon. Některé týdny jsou všechna křesla plná a tržby jsou přesto nižší než minulý měsíc, protože zákazníci přešli na levnější služby. Některé měsíce vypadají tržby dobře, ale nových zákazníků je skoro nula. Od pultu to nepoznáte. Ukáže se to až tehdy, když čísla leží vedle sebe." },
        { p: "Přesně to dělá stránka Přehled ve VaraaAi. Když ráno otevřete nástěnku, hned víte tři věci: kolik zákazníků dnes máte, jak se vyvíjejí tržby a co na vás čeká. Pro tuto stránku nic nezadáváte ani nenastavujete. Všechno sbírá z rezervací, recenzí a zpráv salonu." },
        { p: "Stránka je uspořádaná v pořadí, v jakém to majitel potřebuje. Nahoře je dnešek, pak tento měsíc, pak věci k vyřízení a nakonec dlouhodobější trendy. Podle toho, kolik máte minut, se můžete zastavit na kterékoli úrovni." },
      ],
    },
    {
      id: "ctyri-mesicni-cisla-a-jak-porovnat-trzby-s-minulym-mesicem",
      title: "Čtyři měsíční čísla a jak porovnat tržby s minulým měsícem",
      blocks: [
        { p: "Těsně pod dnešní částí jsou čtyři měsíční karty. Každá nese řádek „vs. same period last month“. Číslo za tento měsíc má vždy vedle sebe něco, s čím se měří, takže víte, jestli salon roste, nebo klesá, aniž byste otevírali účetnictví minulého měsíce." },
        {
          table: {
            head: ["Karta", "Na jakou otázku odpovídá", "Když je nižší než minulý měsíc"],
            rows: [
              ["„Tržby tento měsíc“", "Kolik salon tento měsíc vydělal", "V „Top services this month“ zjistěte, která služba poklesla"],
              ["„Bookings this month“", "Kolik rezervací zákazníci vytvořili", "V „Next 7 days“ hledejte prázdné dny, které je třeba zaplnit"],
              ["„New customers“", "Jestli salon objevují noví lidé", "Zkontrolujte kanály, které přivádějí váš odkaz pro rezervace k novým lidem"],
              ["„Průměrné hodnocení“", "Kolik hvězdiček vám zákazníci dávají", "Přečtěte si nedávné recenze a odpovězte zákazníkům"],
            ],
          },
        },
        { img: { src: shot("new-customers-and-average-rating"), alt: "Karta New customers s číslem 4 a karta Average rating s hodnotou 5,0 z 1 recenze, orámované zlatě, obě s řádkem vs. same period last month", caption: "Pod kartou hodnocení vidíte také zobrazení stránky za posledních 30 dní." } },
        { p: "Třetí sloupec tabulky je doporučení tohoto návodu, ne automatická výzva softwaru. Hlavní je nečíst jedno číslo samo o sobě. Tržby dolů při stabilním počtu rezervací jsou otázkou cen a skladby služeb. Pokles obojího je otázkou počtu zákazníků." },
        { p: "Rozdělení tržeb podle členů týmu najdete v návodu [sledování tržeb podle zaměstnanců](lesson:doanh-thu-nhan-vien). Čísla do tabulky pro účetní získáte podle návodu [export do Excelu](lesson:xuat-excel). U karty hodnocení se schvalování recenzí a odpovídání na ně věnují [recenze a Google](lesson:danh-gia-google)." },
      ],
    },
    {
      id: "today-s-appointments-a-needs-attention-dve-casti-pro-pracovn",
      title: "„Today's appointments“ a „Needs attention“: dvě části pro pracovní den",
      blocks: [
        { p: "„Today's appointments“ vypisuje zákazníky podle času. Každý řádek má začátek a konec, jméno zákazníka, službu a zaměstnance. Přečtěte si ho na začátku dne a víte, které hodiny jsou plné, které volné a kdo se na co musí připravit. Podrobnosti zobrazíte tlačítkem „View all“ nebo otevřete kalendář a [podívejte se na rezervace podle zaměstnance a přidejte telefonické rezervace](lesson:lich-hen)." },
        { img: { src: shot("needs-attention-unread-messages-orders"), alt: "Část Needs attention orámovaná zlatě se 2 nepřečtenými zprávami, 1 objednávkou k vyřízení a 1 dárkovým poukazem čekajícím na aktivaci a pod ní část Next 7 days", caption: "„Needs attention“ vypisuje, co čeká, každou věc s počtem." } },
        { p: "„Needs attention“ je váš box s úkoly. Připomíná věci, které čekají, například nepřečtené zprávy nebo objednávky k vyřízení, ve videu ukazuje i dárkové poukazy čekající na aktivaci. Když nic nečeká, napíše, že je vše v pořádku. Dotaz na cenu, který zůstane přes noc bez odpovědi, často znamená zákazníka, který se do rána objednal jinde, takže se touto částí zabývejte před čímkoli jiným. Když se zprávy hromadí, návod ke [schránce zpráv a AI asistentovi](lesson:tin-nhan-ai) ukazuje, jak nechat odpovídat AI, zatímco máte plné ruce práce." },
      ],
    },
    {
      id: "next-7-days-graf-trzeb-za-6-mesicu-a-nejlepe-prodavane-sluzb",
      title: "Next 7 days, graf tržeb za 6 měsíců a nejlépe prodávané služby salonu",
      blocks: [
        { p: "Dolní část stránky odpovídá na otázky přesahující jeden den. Každý graf je spojený s konkrétním rozhodnutím." },
        { h3: "„Next 7 days“" },
        { p: "Sloupcový graf ukazuje, kolik rezervací má už každý den nadcházejícího týdne. Vysoký sloupec je den, který potřebuje dost lidí. Nízký sloupec je den s volnou kapacitou a ještě máte čas ho zaplnit příspěvkem nebo [e-mailem s nabídkou](lesson:email-marketing) stálým zákazníkům." },
        { h3: "„Revenue, last 6 months“" },
        { img: { src: shot("revenue-last-6-months-chart"), alt: "Sloupcový graf Revenue, last 6 months od června do listopadu, na kterém má hodnotu jen listopad, 295 €, a pod ním Appointment outcomes (90 days)", caption: "Šest sloupců za posledních šest měsíců. Ve videu má ukázkový salon čísla jen za poslední měsíc." } },
        { p: "Práce v oblasti krásy je sezónní: v některých měsících zákazníci kolem svátků chodí hromadně, v jiných je ticho. Když se podíváte na šest měsíců vedle sebe, rozeznáte měsíc, který je nízký kvůli sezóně, od propadu, který pokračuje. Jsou to dvě situace, které vyžadují jinou reakci." },
        { h3: "„Top services this month“" },
        { img: { src: shot("top-services-this-month"), alt: "Žebříček Top services this month s gelovou manikúrou za 90 € a 2 rezervacemi, klasickými řasami za 80 €, relaxační masáží za 70 € a gelovou pedikúrou za 55 €, každá s barevným sloupcem", caption: "U každé služby vidíte tržby, které přinesla, a počet rezervací v tomto měsíci." } },
        { p: "Žebříček ukazuje, kolik každá služba tento měsíc vynesla a kolik měla rezervací. Služba na prvním místě patří na začátek vaší [nabídky služeb](lesson:dich-vu), protože ji zákazníci hledají nejvíc. Služba, která je měsíc co měsíc na konci, si zaslouží, abyste se znovu podívali na její název, cenu nebo délku." },
      ],
    },
    {
      id: "pocitani-skenu-qr-kodu-na-ceniku-a-plakatech",
      title: "Počítání skenů QR kódů na ceníku a plakátech",
      blocks: [
        { p: "Stránka Přehled počítá za 30 dní také skenování QR kódů vytištěných na vašem ceníku a plakátech. Číslo vám prozradí, jestli papír na dveřích opravdu funguje." },
        { p: "Pokud jste právě vyvěsili [plakát s QR kódem „Scan to book“](lesson:poster-qr) nebo vytiskli [ceník s QR kódem](lesson:bang-gia), poznamenejte si datum a po několika týdnech zkontrolujte skenování. Když je skenů málo, zkuste plakát přesunout, než usoudíte, že zákazníci kód nepoužívají." },
      ],
    },
    {
      id: "sledovani-trzeb-salonu-denne-tydne-a-mesicne",
      title: "Sledování tržeb salonu denně, týdně a měsíčně",
      blocks: [
        { p: "Stránka plná čísel je užitečná jen tehdy, když víte, kdy se na kterou část podívat. Rytmus níže je doporučení tohoto návodu, přizpůsobte si ho svému salonu:" },
        {
          table: {
            head: ["Kdy", "Která část", "K čemu"],
            rows: [
              ["Každé ráno", "Dnešní část, „Today's appointments“, „Needs attention“", "Příprava na den a vyřízení toho, co čeká"],
              ["Na začátku týdne", "„Next 7 days“", "Plánování personálu a zaplnění klidných dnů"],
              ["Na konci měsíce", "Čtyři měsíční čísla, „Revenue, last 6 months“, „Top services this month“", "Zhodnocení měsíce a úprava nabídky, cen a akcí"],
            ],
          },
        },
        { note: "Nereagujte na čísla jednoho dne. Klidný den může způsobit počasí nebo státní svátek. Počkejte, až srovnání s minulým měsícem a graf za šest měsíců vyprávějí stejný příběh, než změníte ceny nebo nabídku.", kind: "tip", title: "Sledujte trend, ne den" },
      ],
    },
  ],
  howTo: {
    title: "Jak číst přehled tržeb salonu na stránce Přehled",
    id: "jak-cist-prehled-trzeb-salonu-na-strance-prehled",
    after: "co-ma-majitel-salonu-kontrolovat-kazde-rano",
    lead: "Pět kroků vede od horní části stránky k dolní, v pořadí podle videa k lekci.",
    steps: [
      {
        name: "Otevřete nástěnku a přečtěte si horní část",
        text: "Otevřete nástěnku a jako první je záložka „Přehled“. Nahoře je pozdrav, dnešní počet termínů, „Expected revenue today“ a „Next up“ s časem, zákazníkem a službou. Slovo „expected“ připomíná, že jde o odhad dne, ne o peníze, které už jsou vybrané.",
        image: { src: shot("expected-revenue-today-and-next-up"), alt: "Horní část stránky Přehled s kartou Expected revenue today ukazující 250 € a kartou Next up, orámovanými zlatě" },
      },
      {
        name: "Používejte „Open calendar“, „View salon page“ a „Copy booking link“",
        text: "Tato tlačítka jsou zkratky k nejběžnějším úkonům. „Open calendar“ vás přenese k rezervacím. „View salon page“ otevře stránku, kterou vidí zákazníci. „Copy booking link“ zkopíruje odkaz, který vložíte na Facebook, Instagram nebo do zprávy, aby si zákazníci mohli rezervovat sami. Vedle nich je také tlačítko „Zprávy“.",
        image: { src: shot("open-calendar-view-salon-page-copy-booking-link"), alt: "Večerní pozdrav na stránce Přehled s tlačítky Open calendar, Messages, View salon page a Copy booking link orámovanými zlatě" },
      },
      {
        name: "Zkontrolujte čtyři měsíční čísla",
        text: "Sjeďte kousek dolů a uvidíte čtyři karty: tržby, rezervace, noví zákazníci a průměrné hodnocení. Přečtěte si i řádek „vs. same period last month“ pod každou, protože číslo má smysl jen tehdy, když se s něčím porovná.",
        image: { src: shot("revenue-and-bookings-this-month"), alt: "Karta Revenue this month s 295 € a karta Bookings this month s číslem 5, orámované zlatě, obě s řádkem vs. same period last month" },
      },
      {
        name: "Přečtěte si „Today's appointments“ a „Needs attention“",
        text: "„Today's appointments“ vypisuje zákazníky podle času. „Needs attention“ připomíná, co čeká, například nepřečtené zprávy nebo objednávky k vyřízení. Tuto část vyřiďte před začátkem pracovního dne, aby žádný zákazník nezůstal bez odpovědi.",
        image: { src: shot("todays-appointments-by-time"), alt: "Část Today's appointments orámovaná zlatě, vypisující čtyři rezervace podle času se jménem zákazníka, službou a zaměstnancem" },
      },
      {
        name: "Sjeďte k „Next 7 days“, „Revenue, last 6 months“ a „Top services this month“",
        text: "Poslední tři části ukazují trend: jak je příští týden už plný, jestli tržby za šest měsíců vzrostly, nebo klesly, a které služby vynášejí nejvíc. Nepotřebujete je každý den. Stačí jednou týdně, abyste včas upravili plány.",
        image: { src: shot("next-7-days-bookings-chart"), alt: "Sloupcový graf Next 7 days orámovaný zlatě s 5 zarezervovanými termíny a pondělkem jako nejvyšším sloupcem, a pod ním nadpis Revenue, last 6 months" },
      },
    ],
  },
  faq: [
    {
      q: "Co obsahuje přehled tržeb salonu ve VaraaAi?",
      a: "Dnešní počet termínů, očekávané tržby dnes, další termín, čtyři měsíční čísla, dnešní termíny a to, co vyžaduje pozornost. Níže jsou příštích 7 dní, graf tržeb za posledních 6 měsíců a nejlepší služby tohoto měsíce.",
    },
    {
      q: "S čím se porovnávají čtyři měsíční čísla?",
      a: "Se stejným obdobím minulého měsíce. Karty tržeb, rezervací, nových zákazníků a průměrného hodnocení mají každá řádek „vs. same period last month“, takže víte, jestli salon roste, nebo klesá.",
    },
    {
      q: "Co mi připomíná „Needs attention“?",
      a: "Věci, které na vás čekají, například nepřečtené zprávy nebo objednávky k vyřízení. Když nic nečeká, napíše, že je vše v pořádku.",
    },
    {
      q: "Které tlačítko mi dá odkaz pro rezervace, který rychle pošlu zákazníkům?",
      a: "Stiskněte „Copy booking link“ nahoře na stránce Přehled. Pak odkaz vložte na Facebook, Instagram nebo do zprávy, aby si zákazníci mohli rezervovat sami.",
    },
    {
      q: "Kde zjistím, které služby mého salonu se prodávají nejlépe?",
      a: "Sjeďte dolů na stránce Přehled k „Top services this month“. Služby jsou seřazené podle toho, kolik tento měsíc vynesly, spolu s počtem rezervací.",
    },
    {
      q: "Jak zjistím, kolik lidí naskenovalo QR kód na plakátu a ceníku?",
      a: "Stránka Přehled počítá za 30 dní skenování QR kódů vytištěných na ceníku a plakátech. Podle tohoto čísla poznáte, jestli se vaše tištěné materiály používají.",
    },
  ],
  related: ["chi-nhanh", "doanh-thu-nhan-vien", "xuat-excel", "lich-hen"],
};

export default article;
