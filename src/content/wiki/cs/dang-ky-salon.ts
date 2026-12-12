import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-ky-salon/${name}.webp`;
const shot = (name: string) => `/wiki/dang-ky-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "rezervacni-system-zdarma-pro-salon",
  lesson: "dang-ky-salon",
  category: "salon",
  title: "Rezervační systém zdarma pro salon: jak zaregistrovat a aktivovat salon ve VaraaAi",
  metaTitle: "Rezervační systém zdarma: registrace salonu za pár minut",
  metaDescription:
    "Jak se zaregistrují majitelé nehtových, kadeřnických, řasových a spa salonů ve VaraaAi: vytvořte účet, zadejte údaje o salonu, vyberte zemi a ověřte e-mail.",
  keyword: "rezervační systém zdarma",
  keywords: [
    "registrace salonu ve VaraaAi",
    "online rezervační stránka pro nehtové studio",
    "rezervační systém pro kadeřnictví",
    "rezervační aplikace pro salon bez měsíčního poplatku",
    "musí se registrace salonu schvalovat",
    "rezervační systém pro salony",
  ],
  excerpt: "Vytvořte si účet, zadejte údaje o salonu, vyberte správnou zemi a ověřte e-mail. Salon se spustí okamžitě, bez schvalování a bez poplatku.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("salon-lam-dep-dong-khach-nhan-dat-lich-online"),
    alt: "Interiér elegantního kadeřnického salonu s vysokými obloukovými okny, kde několik kadeřnic pracuje s klientkami ve fialových křeslech",
  },
  takeaways: [
    "Registrace salonu ve VaraaAi je **zdarma**, zabere pár minut a zvládnete ji i v telefonu.",
    "Stiskněte **„Verify email“** v e-mailu, který vám VaraaAi pošle, a salon je okamžitě spuštěn, bez čekání na něčí schválení.",
    "Pole **„Země“** určuje časové pásmo vašeho kalendáře, proto vyberte zemi, ve které salon skutečně funguje.",
    "Ověřovací e-mail nedorazil? Než uděláte cokoli jiného, podívejte se do složky Spam nebo Reklamy.",
    "Jakmile je salon aktivní, stiskněte „Go to dashboard“ a doplňte služby, personál a otevírací dobu.",
  ],
  intro: [
    "Většina majitelů začne hledat rezervační systém zdarma ve chvíli, kdy jim zvoní telefon, když mají ruce plné štětečků na gel, a zprávy s dotazem na volné termíny chodí o půlnoci. S vlastní rezervační stránkou si klienti vyberou službu i volný termín sami, ve dne v noci, a vy za to neplatíte žádný měsíční poplatek.",
    "Tento návod vychází z lekce VaraaAi Academy „Register and activate your salon“. Na konci budete vědět, co mít připravené, než formulář otevřete, jak vyplnit jednotlivá pole a proč malá volba, jako je „Země“, ovlivní každou další rezervaci.",
  ],
  sections: [
    {
      id: "proc-nehtove-kadernicke-rasove-a-spa-salony-potrebuji-online",
      title: "Proč nehtové, kadeřnické, řasové a spa salony potřebují online rezervační stránku",
      blocks: [
        { p: "Spousta klientů má čas přemýšlet o nehtech nebo vlasech až večer, když je salon zavřený. Když je jediný způsob rezervace telefon, musí si ráno vzpomenout, že mají zavolat, a mnozí na to zapomenou. Rezervační stránka jim umožní místo si podržet ve chvíli, kdy je napadne." },
        { p: "Pro salon znamená každý hovor s dotazem, jestli je zítra volno, že stylistka přeruší práci, sundá rukavice a otevře diář. Rezervační stránka odpoví za vás: klienti vidí služby, ceny a skutečně volné termíny a jeden si vyberou. Celý postup si můžete projít z pohledu klienta v návodu na [online rezervaci do salonu](lesson:dat-lich-online)." },
        { p: "Pomáhá to i tehdy, když klient a salon nesdílejí první jazyk. Klient si přečte názvy služeb a vybere datum a čas na obrazovce, takže méně rezervací závisí na telefonátu v cizím jazyce." },
        { p: "VaraaAi je zdarma pro majitele salonů i pro klienty, kteří rezervují. Registrace nemá ani schvalovací krok: vyplníte údaje, ověříte e-mail a salon je spuštěn." },
      ],
    },
    {
      id: "co-mit-pripraveno-pred-registraci-salonu",
      title: "Co mít připraveno před registrací salonu",
      blocks: [
        { p: "Registrační stránka má dvě části: váš vlastní účet a údaje o salonu. Abyste ji vyplnili bez zastavování kvůli dohledávání, připravte si:" },
        {
          ul: [
            "**E-mailovou adresu, kterou hned otevřete.** Přijde na ni ověřovací e-mail a salon se aktivuje až stisknutím tlačítka v něm.",
            "**Název podniku** přesně tak, jak je na vaší cedulce, aby klient, který uvidí název na dveřích, online našel správný salon.",
            "**Několik řádků úvodu:** co salon dělá a proč se k vám klienti vracejí.",
            "**Úplnou adresu**, město a zemi, ve které salon funguje.",
            "**Telefonní číslo salonu**, na které se klienti dovolají v otevírací době.",
            "**Hlavní kategorii služeb**, například nehty, vlasy nebo spa.",
          ],
        },
        { note: "Úvod si nejdřív napište v poznámkách a pak ho vložte. Lekce o [profilu salonu](lesson:ho-so-salon) doporučuje alespoň 80 znaků, takže když ho jednou napíšete pečlivě, ušetříte si pozdější úpravy.", kind: "tip", title: "Malá rada" },
      ],
    },
    {
      id: "pole-zeme-a-casove-pasmo-vaseho-kalendare",
      title: "Pole „Země“ a časové pásmo vašeho kalendáře",
      blocks: [
        { p: "Ze všech polí na stránce se vybírá nejčastěji ve spěchu právě toto. VaraaAi podle vybrané země nastaví časové pásmo salonu a každý čas rezervace se potom zobrazuje v něm. Když vyberete špatnou zemi, časy v kalendáři už nebudou odpovídat hodinám na zdi salonu." },
        { p: "Pokud žijete v jedné zemi a salon provozujete v jiné, vyberte zemi, ve které salon otevírá své dveře. Lidé, kteří rezervují, žijí v okolí salonu a časy, které vidí, musí být jejich místní čas." },
        { note: "Drobný text pod „Země“ říká, že „Nastavuje časové pásmo vašeho salonu“ a že ho později můžete změnit v Nastavení. I přesto zvolte správně hned od začátku, než přijde první rezervace.", kind: "info", title: "Vybrali jste špatnou zemi?" },
      ],
    },
    {
      id: "po-aktivaci-co-dal-na-nastence",
      title: "Po aktivaci: co dál na nástěnce",
      blocks: [
        { p: "„Go to dashboard“ vás zavede na místo, odkud salon řídíte. Salon je už spuštěný, ale stránka je zatím prázdná: nejsou žádné služby k výběru, nikdo, kdo by je prováděl, a žádná otevírací doba. Další lekce prvního kurzu Academy probírají každou část, v pořadí, které stojí za to dodržet:" },
        {
          ol: [
            "[Dokončete profil salonu](lesson:ho-so-salon): logo, titulní fotka a kontaktní údaje.",
            "[Přidejte služby a ceny](lesson:dich-vu): název, délka a cena každé služby.",
            "[Přidejte personál](lesson:nhan-vien) a vyberte, které služby každý z nich provádí.",
            "[Nastavte otevírací dobu a dny volna](lesson:gio-mo-cua), protože klienti si mohou rezervovat jen v otevírací době.",
            "[Nastavte storno podmínky a způsob přijímání plateb](lesson:thanh-toan-chinh-sach).",
          ],
        },
        { img: { src: img("le-tan-don-khach-tai-quay-salon"), alt: "Recepční ve švestkovém kostýmu vítá ženu v krémovém trenčkotu u mramorového pultu salonu, za nimi čekají další klienti", caption: "Když jsou služby, personál a otevírací doba nastaveny, klienti, kteří rezervují online, přicházejí včas jako na jakoukoli jinou rezervaci." } },
        { p: "Až budou těchto pět úkolů hotové, můžete [sdílet svůj rezervační odkaz](lesson:chia-se-link) na Facebooku a Instagramu nebo ho poslat přímo stálým klientům." },
      ],
    },
    {
      id: "bezne-situace-pri-registraci-salonu",
      title: "Běžné situace při registraci salonu",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Formulář jste odeslali, ale nedorazil žádný e-mail", "Podívejte se do složky Spam nebo Reklamy. Ověřovací e-mail tam někdy skončí"],
              ["Už máte účet VaraaAi z rezervace jako klient", "Místo vytváření nového účtu stiskněte „Přihlásit se“ na řádku „Už máte účet?“ dole na formuláři"],
              ["Salon nabízí několik druhů služeb", "V poli „Kategorie služeb“ vyberte hlavní druh služeb salonu"],
              ["Zatím nemáte dobrý úvod", "Napište několik upřímných řádků o salonu. Můžete je přepsat, až budete doplňovat profil"],
              ["Nejste si jistí, zda je země správná", "Zkontrolujte ji před stisknutím „Odeslat žádost“, protože země určuje časové pásmo kalendáře"],
            ],
          },
        },
        { p: "Pokud někde uvíznete, otevřete [VaraaAi pro salony](/business) a přečtěte si přehled znovu, nebo pošlete dotaz přes [stránku podpory](/support)." },
      ],
    },
  ],
  howTo: {
    title: "Jak zaregistrovat salon do rezervačního systému zdarma VaraaAi",
    id: "jak-zaregistrovat-salon-do-rezervacniho-systemu-zdarma-varaa",
    after: "co-mit-pripraveno-pred-registraci-salonu",
    lead: "Sedm kroků následuje obrazovky videa k lekci v pořadí. Názvy v uvozovkách jsou slova, která na stránce uvidíte.",
    steps: [
      {
        name: "Otevřete varaaai.com a stiskněte řádek pro majitele salonů",
        text: "Na úvodní stránce [varaaai.com](/) najděte řádek „Own a salon? Bring it to VaraaAi for free“ a stiskněte ho. Je nad tlačítkem „Stáhnout aplikaci“ a sekcí „Procházet podle kategorie“.",
        image: { src: shot("own-a-salon-link-on-home-page"), alt: "Úvodní stránka VaraaAi na tabletu s řádkem Own a salon? Bring it to VaraaAi for free ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Stiskněte „Register your salon free“",
        text: "Otevře se stránka pro majitele salonů. Stiskněte oranžové tlačítko „Register your salon free“ a dostanete se k registračnímu formuláři. Řádek pod tlačítkem říká „No credit card needed“.",
        image: { src: shot("register-your-salon-free-button"), alt: "Stránka VaraaAi pro majitele salonů s oranžovým tlačítkem Register your salon free ve zlatém rámečku a pod ním textem No credit card needed (anglické zobrazení)" },
      },
      {
        name: "Vytvořte si účet",
        text: "Pokud ještě účet nemáte, stránka začíná nadpisem „Vytvořte si účet“. Zadejte „Celé jméno“, „E-mail“, „Heslo“ a „Potvrdit heslo“. Použijte e-mail, který hned otevřete v telefonu, protože ho potřebuje poslední krok. Tento účet je vaše přihlášení jako majitele salonu a zároveň váš vlastní zákaznický účet VaraaAi.",
        image: { src: shot("create-your-account-form-salon-owner"), alt: "Formulář Create your account s poli Full name, Email, Password a Confirm password ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Zadejte název, popis a kategorii salonu",
        text: "Sjeďte dolů k údajům o salonu. Zadejte „Název podniku“, napište několik řádků do pole „Krátký popis“ a vyberte „Kategorie služeb“, například nehty, vlasy nebo spa. Název podniku vidí klienti, proto ho napište přesně tak, jak je na vaší cedulce.",
        image: { src: shot("business-name-short-description-service-category"), alt: "Část formuláře s údaji o salonu: pole Business name, pole Short description ve zlatém rámečku a seznam Service category (anglické zobrazení)" },
      },
      {
        name: "Zadejte adresu, zemi, město a telefonní číslo",
        text: "Vyplňte „Adresa“, vyberte „Země“, potom zadejte „Město“ a „Telefonní číslo“. U pole „Země“ se na chvíli zastavte: určuje časové pásmo vašeho kalendáře, proto musí být zemí, ve které salon funguje.",
        image: { src: shot("address-country-city-salon"), alt: "Pole Address ve zlatém rámečku nad polem Country s poznámkou Sets your salon's timezone, pod ním pole City a Phone number (anglické zobrazení)" },
      },
      {
        name: "Všechno zkontrolujte a stiskněte „Odeslat žádost“",
        text: "Přečtěte si formulář jednou odshora dolů, především e-mailovou adresu a zemi. Až bude všechno správně, stiskněte černé tlačítko „Odeslat žádost“ dole na stránce.",
        image: { src: shot("submit-application-button"), alt: "Konec registračního formuláře s poli City a Phone number a černým tlačítkem Submit application ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Ověřte e-mail a otevřete nástěnku",
        text: "VaraaAi vám pošle e-mail. Otevřete ho a stiskněte „Verify email“, salon se okamžitě aktivuje. Pokud ho nevidíte, podívejte se do složky Spam nebo Reklamy. Pak stiskněte „Go to dashboard“ a začněte přidávat služby, personál a otevírací dobu.",
        image: { src: shot("verify-email-salon-activated"), alt: "Žena s kudrnatými vlasy se usmívá na telefon na pohovce, vedle ní zlatá fajfka znázorňující ověřený e-mail" },
      },
    ],
  },
  faq: [
    {
      q: "Je rezervační systém VaraaAi pro salony opravdu zdarma?",
      a: "Ano. VaraaAi je zdarma pro majitele salonů i pro klienty, kteří rezervují, a žádný měsíční poplatek neexistuje. Stránka pro majitele salonů také uvádí, že k registraci není potřeba kreditní karta.",
    },
    {
      q: "Za jak dlouho po odeslání se salon spustí?",
      a: "Jakmile v e-mailu od VaraaAi stisknete „Verify email“. Žádné několikadenní posuzování neexistuje, takže se můžete zaregistrovat a hned v tomtéž sezení začít přidávat služby.",
    },
    {
      q: "Co když ověřovací e-mail nedorazí?",
      a: "Nejdřív se podívejte do složky Spam nebo Reklamy ve své schránce, protože tam e-mail někdy skončí. Nemusíte se znovu registrovat od začátku jen proto, že e-mail není v hlavní složce.",
    },
    {
      q: "Proč musí být při registraci správně vybraná země?",
      a: "Země určuje časové pásmo vašeho kalendáře a časy rezervací se zobrazují v něm. Vyberte zemi, ve které salon otevírá své dveře, aby kalendář odpovídal skutečnému času v salonu.",
    },
    {
      q: "Už mám zákaznický účet VaraaAi. Potřebuji nový?",
      a: "Ne. „Vytvořte si účet“ je pro lidi bez účtu. Pokud už účet máte, stiskněte „Přihlásit se“ dole na registrační stránce. Jeden účet funguje pro obě role, majitele salonu i zákazníka.",
    },
    {
      q: "Mohou klienti rezervovat hned po mé registraci?",
      a: "Salon je spuštěný, jakmile ověříte e-mail, ale klienti potřebují služby k výběru a mohou rezervovat jen v otevírací době. Než klientům pošlete odkaz, otevřete nástěnku a přidejte služby, personál a otevírací dobu.",
    },
  ],
  related: ["ho-so-salon", "dich-vu", "nhan-vien", "gio-mo-cua"],
};

export default article;
