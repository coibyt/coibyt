import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tai-khoan/${name}.webp`;
const shot = (name: string) => `/wiki/tai-khoan/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "vytvorit-ucet-pro-online-rezervace",
  lesson: "tai-khoan",
  category: "booking",
  title: "Jak vytvořit účet pro online rezervace na VaraaAi: registrace, přihlášení a obnovení hesla",
  metaTitle: "Vytvořit účet pro online rezervace na VaraaAi za minutu",
  metaDescription:
    "Jak vytvořit účet pro online rezervace na VaraaAi: zdarma se zaregistrujete za minutu, přihlásíte se, obnovíte zapomenuté heslo a najdete jednotlivé části účtu.",
  keyword: "vytvořit účet pro online rezervace",
  keywords: [
    "registrace VaraaAi",
    "přihlášení VaraaAi",
    "zapomenuté heslo VaraaAi",
    "obnovení hesla rezervační účet",
    "je účet na VaraaAi zdarma",
    "změna e-mailu a hesla",
  ],
  excerpt: "Zaregistrujte se zdarma za minutu, přihlaste se, obnovte zapomenuté heslo a zjistěte, k čemu slouží jednotlivé části účtu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-thu-gian-tai-spa-sau-khi-co-tai-khoan-varaaai"),
    alt: "Žena v bílém županu odpočívá u bazénu elegantního spa, zatímco jí zaměstnankyně přináší podnos s čajem",
  },
  takeaways: [
    "Vytvoření účtu na VaraaAi je **zdarma** a zabere asi minutu.",
    "Vyplňujete pět polí: „Celé jméno“, „E-mail“, „Telefonní číslo“, „Heslo“ a „Potvrdit heslo“.",
    "Nabídky jsou na vás: zaškrtněte „By email“, „By text message“, obojí, nebo nic.",
    "Zapomněli jste heslo? Stiskněte „Forgot password?“, zadejte e-mail a postupujte podle **odkazu pro obnovení**, který vám přijde do schránky.",
    "Po přihlášení klepněte nahoře na **své jméno** a otevřete všechny části účtu; v „My profile“ změníte e-mail a heslo.",
  ],
  intro: [
    "Vytvořit účet pro online rezervace na VaraaAi trvá asi minutu a nic nestojí. S účtem znovu uvidíte své rezervace, můžete je zrušit, když se něco stane, sbírat body ve věrnostních kartách salonů, které navštěvujete, a napsat salonu bez telefonování.",
    "Tento návod vychází z lekce VaraaAi Academy „Create an account and sign in“. Na konci se dokážete zaregistrovat, příště se přihlásit, sami obnovit zapomenuté heslo a budete vědět, k čemu slouží jednotlivé části účtu.",
  ],
  sections: [
    {
      id: "k-cemu-je-ucet-na-varaaai",
      title: "K čemu je účet na VaraaAi",
      blocks: [
        { p: "Salony můžete hledat a porovnávat ceny i bez přihlášení. Účet se hodí ve chvíli, kdy máte termín: všechno kolem něj je na jednom místě a většinu toho, co dřív vyžadovalo telefonát do salonu, vyřídíte sami." },
        {
          ul: [
            "**Vidíte své rezervace:** datum, čas, službu a adresu salonu najdete v [Moje rezervace](lesson:lich-hen-cua-toi).",
            "**Zrušíte, když se něco stane:** rezervaci zrušíte sami v čase, který salon umožňuje, aniž byste se někoho ptali.",
            "**Sbíráte body:** váš oblíbený salon vám aktivuje [věrnostní kartu](lesson:the-thanh-vien) a karta je uložená ve vašem účtu.",
            "**Píšete salonu:** na ceny, volné časy nebo cokoli před návštěvou se zeptáte přes [chat se salonem](lesson:chat-voi-salon).",
          ],
        },
        { note: "Pokud jste už na VaraaAi rezervovali a v kroku s údaji jste zadali jméno, telefonní číslo, e-mail a heslo, účet vám vznikl hned tehdy. Znovu se registrovat nemusíte: stačí se přihlásit tímto e-mailem a heslem.", kind: "info", title: "Už jste rezervovali?" },
      ],
    },
    {
      id: "casti-uctu-po-prihlaseni",
      title: "Části účtu po přihlášení",
      blocks: [
        { p: "Když jste přihlášeni, nahoře na stránce se objeví vaše jméno. Klepněte na něj a otevře se nabídka se šesti sekcemi. Je to cesta ke všemu, co na VaraaAi patří vám." },
        {
          table: {
            head: ["Sekce", "K čemu slouží"],
            rows: [
              ["My profile", "Změna fotky, e-mailu a hesla"],
              ["Moje rezervace", "Každý termín, jeho zrušení a napsání recenze po návštěvě"],
              ["Věrnostní karty", "Věrnostní karty vašich oblíbených salonů, vaše body a QR kód"],
              ["Zprávy", "Znovu si přečtete své konverzace se salony"],
              ["Sledované", "Salony, které jste se rozhodli sledovat"],
              ["Novinky", "Nové příspěvky od salonů, které sledujete"],
            ],
          },
        },
        { img: { src: img("khach-mo-tai-khoan-varaaai-tren-dien-thoai"), alt: "Blondýnka v švestkovém šátku sedí u okna v kavárně, dívá se do telefonu a vedle má šálek kávy", caption: "Každá část vašeho účtu se v telefonu otevře po jednom klepnutí na jméno." } },
        { p: "Z těchto šesti stojí za to hned po registraci jednou otevřít „My profile“ a zkontrolovat, že máte správný e-mail. Jediný chybný znak v adrese a nedorazí vám ani potvrzení rezervací, ani odkaz pro obnovení hesla." },
      ],
    },
    {
      id: "volba-e-mailu-a-hesla-aby-pozdeji-nebyly-potize",
      title: "Volba e-mailu a hesla, aby později nebyly potíže",
      blocks: [
        { p: "E-mail je v účtu důležitější než cokoli jiného. Přihlašujete se jím, chodí na něj potvrzení rezervací a když zapomenete heslo, odkaz pro obnovení se pošle tam. Použijte adresu, kterou v telefonu opravdu čtete, ne starou schránku, kterou nikdy neotevřete." },
        { p: "Heslo píšete dvakrát, do polí „Heslo“ a „Potvrdit heslo“. Obě musí souhlasit znak po znaku, proto pište pomalu a dávejte pozor na velká písmena. Heslo používané jen pro VaraaAi, odlišné od hesla k e-mailu nebo bance, je bezpečný zvyk u každého účtu na internetu." },
        { note: "Ke konci formuláře se ptáme „How would you like to receive marketing messages?“ se dvěma políčky: „By email“ a „By text message“. Nechte zaškrtnuté, pokud chcete slyšet o nabídkách salonů; pokud nechcete, před stisknutím „Vytvořit účet“ odškrtněte obě.", kind: "tip", title: "Nabídky jsou na vás" },
      ],
    },
    {
      id: "bezne-situace-pri-registraci-a-prihlaseni",
      title: "Běžné situace při registraci a přihlášení",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Zapomněli jste heslo", "Na přihlašovací stránce stiskněte „Forgot password?“, zadejte e-mail a stiskněte „Send reset link“. Otevřete e-mail a podle něj zvolte nové heslo"],
              ["E-mail s obnovením nepřichází", "Zkontrolujte, že jste napsali stejný e-mail, kterým jste se registrovali, a podívejte se do složky se spamem"],
              ["Otevřeli jste stránku registrace, ale už účet máte", "Stiskněte „Přihlásit se“ na řádku „Už máte účet?“ pod tlačítkem „Vytvořit účet“"],
              ["Otevřeli jste přihlašovací stránku, ale účet ještě nemáte", "Stiskněte „Registrovat se“ na řádku „Nemáte účet?“ pod tlačítkem „Přihlásit se“"],
              ["Chcete změnit e-mail nebo heslo", "Přihlaste se, klepněte nahoře na své jméno a otevřete „My profile“"],
              ["Chcete změnit fotku", "Také v „My profile“"],
            ],
          },
        },
        { p: "Jediné, čemu je dobré se vyhnout, je vytvoření nového účtu jen proto, že jste zapomněli heslo. Vaše rezervace, věrnostní karty i zprávy se salony patří starému účtu, takže nejkratší cesta zpět je obnovit jeho heslo." },
      ],
    },
    {
      id: "co-delat-po-registraci",
      title: "Co dělat po registraci",
      blocks: [
        { p: "Obvykle je první věcí rezervace v salonu. Otevřete [vyhledávání salonů](/search), vyberte službu a místo a postupujte podle návodu [online rezervace do salonu](lesson:dat-lich-online). Protože jste přihlášeni, na konci nemusíte znovu psát své osobní údaje." },
        { p: "Pokud rezervujete často, [nainstalujte si aplikaci VaraaAi do telefonu](lesson:cai-app), aby se otevírala rovnou z plochy. Až budete mít oblíbený salon, můžete ho [sledovat](lesson:theo-doi-salon), aby se jeho nové příspěvky objevovaly v sekci „Novinky“." },
      ],
    },
  ],
  howTo: {
    title: "Postup vytvoření účtu, přihlášení a obnovení hesla",
    id: "postup-vytvoreni-uctu-prihlaseni-a-obnoveni-hesla",
    after: "k-cemu-je-ucet-na-varaaai",
    lead: "První tři kroky jsou registrace, kterou uděláte jednou. Poslední tři budete opakovat: přihlášení a obnovení hesla, když ho zapomenete.",
    steps: [
      {
        name: "Stiskněte „Registrovat se“ v pravém horním rohu",
        text: "Otevřete [varaaai.com](/) v telefonu nebo počítači. V pravém horním rohu jsou dvě tlačítka, „Přihlásit se“ a „Registrovat se“. Stiskněte „Registrovat se“ a otevře se stránka „Vytvořte si účet“.",
        image: { src: shot("press-sign-up-top-right"), alt: "Stránka VaraaAi na tabletu s tlačítkem Sign up zvýrazněným v pravém horním rohu a formulářem Create your account pod ním (anglické zobrazení)" },
      },
      {
        name: "Vyplňte své údaje",
        text: "Zadejte „Celé jméno“, „E-mail“, „Telefonní číslo“, „Heslo“ a „Potvrdit heslo“. Použijte e-mail, který opravdu používáte, protože na něj chodí potvrzení rezervací a odkazy pro obnovení hesla. Pole pro potvrzení musí s heslem přesně souhlasit.",
        image: { src: shot("create-your-account-form"), alt: "Formulář Create your account s poli Full name, Email, Phone number, Password a Confirm password (anglické zobrazení)" },
      },
      {
        name: "Zvolte, jak chcete slyšet o nabídkách, a stiskněte „Vytvořit účet“",
        text: "Pod poli jsou dvě volby, „By email“ a „By text message“. Zaškrtněte, jak chcete nabídky dostávat, nebo je odškrtněte, pokud je dostávat nechcete. Pak stiskněte „Vytvořit účet“. Drobný text pod tlačítkem říká, že pokračováním souhlasíte s podmínkami používání VaraaAi a se zásadami ochrany osobních údajů.",
        image: { src: shot("marketing-messages-and-create-account"), alt: "Konec registračního formuláře s políčky By email a By text message zvýrazněnými nad tlačítkem Create account (anglické zobrazení)" },
      },
      {
        name: "Při dalších návštěvách se přihlaste",
        text: "Příště stiskněte nahoře „Přihlásit se“. Na stránce „Přihlásit se do VaraaAi“ zadejte „E-mail“ a „Heslo“, kterými jste se registrovali, a stiskněte tlačítko „Přihlásit se“. Když se nahoře objeví vaše jméno, jste ve svém účtu.",
        image: { src: shot("sign-in-to-varaaai-email-password"), alt: "Stránka Sign in to VaraaAi s poli Email a Password zvýrazněnými zlatou barvou a tlačítkem Sign in pod nimi (anglické zobrazení)" },
      },
      {
        name: "Zapomněli jste ho? Stiskněte „Forgot password?“",
        text: "Pokud si nemůžete vzpomenout na heslo, nehádejte dál. Hned nad polem „Heslo“ na přihlašovací stránce je odkaz „Forgot password?“. Stiskněte ho a otevře se stránka „Reset your password“.",
        image: { src: shot("forgot-password-link-on-sign-in"), alt: "Přihlašovací stránka VaraaAi s odkazem Forgot password zvýrazněným zlatou barvou napravo od popisku Password (anglické zobrazení)" },
      },
      {
        name: "Pošlete odkaz pro obnovení a zvolte nové heslo",
        text: "Do pole „E-mail“ napište e-mail svého účtu a stiskněte „Send reset link“. Otevřete schránku, najděte e-mail, který jste právě dostali, a podle jeho kroků zvolte nové heslo. Potom se vraťte na přihlašovací stránku a přihlaste se novým.",
        image: { src: shot("reset-your-password-send-reset-link"), alt: "Stránka Reset your password s polem Email a tlačítkem Send reset link zvýrazněným zlatou barvou (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Stojí účet na VaraaAi něco?",
      a: "Ne. Zákazníci si vytvářejí účet a používají VaraaAi zcela zdarma. Platíte jen salonu za ošetření, které absolvujete.",
    },
    {
      q: "Musím se před rezervací registrovat?",
      a: "Ne. Při první rezervaci zadáte v kroku s údaji jméno, telefonní číslo, e-mail a heslo a účet se vytvoří hned tam. Předchozí registrace tento krok jen zrychlí, protože už jste přihlášeni.",
    },
    {
      q: "Jak obnovím zapomenuté heslo na VaraaAi?",
      a: "Na přihlašovací stránce stiskněte „Forgot password?“, zadejte e-mail účtu a stiskněte „Send reset link“. VaraaAi pošle na tento e-mail odkaz; otevřete ho a podle kroků zvolte nové heslo.",
    },
    {
      q: "Kde změním e-mail nebo heslo?",
      a: "Přihlaste se, klepněte nahoře na své jméno a zvolte „My profile“. Tam můžete změnit fotku, e-mail i heslo.",
    },
    {
      q: "Budu po registraci dostávat reklamu?",
      a: "To je na vás. Registrační formulář se ptá, zda chcete marketingové zprávy „By email“ nebo „By text message“. Pokud nechcete žádné, odškrtněte obě políčka.",
    },
    {
      q: "Kde najdu rezervace a věrnostní karty po přihlášení?",
      a: "Klepněte nahoře na stránce na své jméno. V nabídce jsou „My profile“, „Moje rezervace“, „Věrnostní karty“, „Zprávy“, „Sledované“ a „Novinky“. Termíny jsou v druhé sekci a karty ve třetí.",
    },
  ],
  related: ["dat-lich-online", "cai-app", "lich-hen-cua-toi", "chat-voi-salon"],
};

export default article;
