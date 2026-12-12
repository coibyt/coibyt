import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cai-app/${name}.webp`;
const shot = (name: string) => `/wiki/cai-app/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "instalace-rezervacni-aplikace-pro-salony",
  lesson: "cai-app",
  category: "booking",
  title: "Jak nainstalovat rezervační aplikaci do Androidu, iPhonu i počítače: aplikace VaraaAi",
  metaTitle: "Instalace rezervační aplikace pro salony: Android a iPhone",
  metaDescription:
    "Jak nainstalovat rezervační aplikaci VaraaAi na plochu: na Androidu a v počítači jedním tlačítkem, na iPhonu přes Safari. Zdarma, bez Google Play a App Store.",
  keyword: "instalace rezervační aplikace pro salony",
  keywords: [
    "nainstalovat aplikaci VaraaAi",
    "přidat na plochu v iPhonu",
    "instalace aplikace bez Google Play",
    "rezervační aplikace pro salony zdarma",
    "nainstalovat VaraaAi do počítače",
    "aplikace pro rezervaci manikúry",
  ],
  excerpt: "Dejte si VaraaAi na plochu jedním klepnutím na Androidu a v počítači, nebo několika klepnutími na iPhonu. Zdarma a bez obchodu s aplikacemi.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-mo-app-varaaai-tren-dien-thoai-o-quan-ca-phe"),
    alt: "Blondýnka v švestkovém šátku sedí u okna v kavárně a drží telefon oběma rukama vedle šálku kávy",
  },
  takeaways: [
    "Aplikace VaraaAi se instaluje **přímo z prohlížeče** na stránce varaaai.com/app, bez Google Play a App Store, a je zdarma.",
    "**Android a počítač:** otevřete stránku v Chromu, Edgi nebo Samsung Internetu, stiskněte „Install the app“ a pak zvolte „Instalovat“.",
    "**iPhone a iPad:** otevřete stránku v Safari, klepněte na tlačítko Sdílet, zvolte „Přidat na plochu“ a pak klepněte na „Přidat“.",
    "Aplikace se aktualizuje společně s webem, takže si nikdy nestahujete novou verzi.",
    "Adresu si pamatovat nemusíte: dole na každé stránce VaraaAi jsou tlačítka pro instalaci na Android, iPhone a počítač.",
  ],
  intro: [
    "Pokud si často objednáváte nehty, střih nebo řasy online, vyplatí se mít rezervační aplikaci pro salony přímo v telefonu: nemusíte otevírat prohlížeč a psát adresu. U VaraaAi se instalace dělá jedním klepnutím na Androidu a několika klepnutími na iPhonu, bez obchodu s aplikacemi.",
    "Tento návod vychází z lekce VaraaAi Academy „Install the VaraaAi app“. Dozvíte se, který prohlížeč použít na jednotlivých zařízeních, která tlačítka stisknout a co dělat, když se tlačítko instalace nezobrazí.",
  ],
  sections: [
    {
      id: "co-je-aplikace-varaaai-a-proc-ji-instalovat",
      title: "Co je aplikace VaraaAi a proč ji instalovat",
      blocks: [
        { p: "Aplikace VaraaAi je přímo web varaaai.com umístěný na ploše vašeho telefonu s vlastní ikonou, takže se otevírá jako každá jiná aplikace. Protože se instaluje z prohlížeče, v Google Play ani v App Store ji nenajdete a účet v obchodě s aplikacemi nepotřebujete." },
        { p: "Instalační stránka uvádí čtyři důvody, všechny pro lidi, kteří si rezervují pravidelně:" },
        {
          ul: [
            "**Rezervace během pár vteřin:** otevřete aplikaci, vaše salony jsou hned po ruce, vyberete čas a rezervujete bez psaní adresy.",
            "**Připomínky termínů:** připomenutí, potvrzení a změny od salonu vám chodí rovnou do telefonu.",
            "**Nabídky salonů, které sledujete:** akce, nové účesy a novinky se objeví ve vašich novinkách.",
            "**Vždy aktuální:** aplikace se aktualizuje spolu s webem, takže nic nestahujete znovu a nezabírá místo v telefonu.",
          ],
        },
        { img: { src: shot("why-install-the-app"), alt: "Sekce Why install the app na tabletu s kartami Book in seconds a Appointment reminders (anglické zobrazení)", caption: "„Why install the app?“ na instalační stránce VaraaAi (anglické zobrazení)." } },
        { p: "I bez aplikace můžete [rezervovat termín v salonu online](lesson:dat-lich-online) v prohlížeči jako dosud. Aplikace jen zkracuje cestu: jedno klepnutí na ikonu místo otevírání prohlížeče, psaní adresy a čekání na načtení stránky." },
      ],
    },
    {
      id: "zvolte-spravny-prohlizec-pro-sve-zarizeni",
      title: "Zvolte správný prohlížeč pro své zařízení",
      blocks: [
        { p: "Jediné, na čem záleží, je otevřít instalační stránku ve správném prohlížeči. Většina případů typu „nevidím tlačítko instalace“ vzniká tím, že stránka byla otevřená v jiném prohlížeči, než jaký návod uvádí." },
        {
          table: {
            head: ["Zařízení", "Prohlížeč", "Co stisknout"],
            rows: [
              ["Telefon s Androidem", "Chrome, Edge nebo Samsung Internet", "„Install the app“, potom „Instalovat“"],
              ["Počítač", "Chrome nebo Edge", "„Install the app“, potom „Instalovat“"],
              ["iPhone a iPad", "Safari", "Tlačítko Sdílet, „Přidat na plochu“, potom „Přidat“"],
            ],
          },
        },
        { note: "Když klepnete na odkaz na VaraaAi v aplikaci pro zprávy nebo ve sociální síti, stránka se často otevře ve vestavěném prohlížeči té aplikace. Před instalací otevřete varaaai.com/app znovu v Safari na iPhonu nebo v Chromu na Androidu.", kind: "tip", title: "Odkaz otevřený z jiné aplikace" },
      ],
    },
    {
      id: "nepamatujete-si-adresu-instalacni-stranky",
      title: "Nepamatujete si adresu instalační stránky?",
      blocks: [
        { p: "Adresu varaaai.com/app nemusíte znát nazpaměť. Sjeďte na konec libovolné stránky VaraaAi a najdete tam rámeček „Get the VaraaAi app“ se třemi tlačítky: „Install on Android“, „Install on iPhone“ a „Install on Desktop“. Stiskněte to, které odpovídá vašemu zařízení, a nemusíte se vracet na úvodní stránku ani hledat v nabídce." },
        { img: { src: shot("install-buttons-at-bottom-of-every-page"), alt: "Rámeček Get the VaraaAi app dole na stránce se třemi tmavými tlačítky pro instalaci na Android, iPhone a počítač (anglické zobrazení)", caption: "Tři tlačítka pro instalaci jsou dole na každé stránce VaraaAi." } },
        { p: "Na instalační stránce je pod řádkem „On a computer?“ také QR kód. Pokud se na VaraaAi díváte v počítači, ale aplikaci chcete mít v telefonu, stačí kód naskenovat fotoaparátem telefonu: instalační stránka se otevře v telefonu a adresu nemusíte přepisovat." },
      ],
    },
    {
      id: "bezne-situace-pri-instalaci-aplikace-varaaai",
      title: "Běžné situace při instalaci aplikace VaraaAi",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Hledali jste v Google Play nebo App Store a nic jste nenašli", "Aplikace v obchodech s aplikacemi není. Otevřete v prohlížeči varaaai.com/app a nainstalujte ji odtud"],
              ["Android: stiskli jste „Install the app“, ale prohlížeč se na nic nezeptal", "Zkontrolujte, že jste v Chromu, Edgi nebo Samsung Internetu. Pokud ne, otevřete stránku znovu v jednom z těchto tří prohlížečů"],
              ["iPhone: chybí „Přidat na plochu“", "Zkontrolujte, že jste v Safari, a potom v nabídce Sdílet sjeďte níže: tato volba je pod prvním řádkem možností"],
              ["Nevíte, které tlačítko je Sdílet", "Je to čtverec se šipkou nahoru dole na obrazovce Safari"],
              ["Chcete aplikaci v počítači doma nebo na recepci", "Otevřete varaaai.com/app v Chromu nebo Edgi a postupujte podle kroků pro Android"],
              ["Aplikace je nainstalovaná, ale nemůžete ji najít", "Hledejte ikonu VaraaAi na ploše telefonu"],
            ],
          },
        },
      ],
    },
    {
      id: "pouzivani-aplikace-po-instalaci",
      title: "Používání aplikace po instalaci",
      blocks: [
        { p: "Klepněte na ikonu VaraaAi na ploše a aplikace se otevře se vším, co znáte z webu. Pokud ještě nemáte účet, [vytvořte si účet a přihlaste se](lesson:tai-khoan) jednou, aby vás rezervace, věrnostní karty i zprávy se salony provázely i v aplikaci." },
        { p: "Od té doby budete v aplikaci nejčastěji rezervovat ve svém oblíbeném salonu a otevírat [Moje rezervace](lesson:lich-hen-cua-toi), abyste zkontrolovali čas termínu. Pokud [sledujete salon](lesson:theo-doi-salon), jeho nabídky a novinky na vás čekají v novinkách při každém otevření aplikace." },
        { note: "Vlastníte salon? Vaši zákazníci instalují aplikaci přesně podle kroků v tomto návodu. Na stránce [VaraaAi pro salony](/business) si můžete salon zdarma přidat na VaraaAi.", kind: "info", title: "Pro majitele salonů" },
      ],
    },
  ],
  howTo: {
    title: "Postup instalace rezervační aplikace VaraaAi",
    id: "postup-instalace-rezervacni-aplikace-varaaai",
    after: "zvolte-spravny-prohlizec-pro-sve-zarizeni",
    lead: "První dva kroky platí pro Android a počítač, další dva pro iPhone a iPad. Udělejte jen tu část, která odpovídá vašemu zařízení.",
    steps: [
      {
        name: "Android a počítač: otevřete instalační stránku",
        text: "Otevřete [varaaai.com/app](/app) v Chromu, Edgi nebo Samsung Internetu. Sekce „Install in 3 steps“ uvádí přesné pořadí pro každý typ zařízení, takže můžete číst a klepat zároveň.",
        image: { src: shot("install-in-3-steps-android-and-computer"), alt: "Sekce Install in 3 steps na instalační stránce s pokyny pro Android a počítač zvýrazněnými zlatou barvou (anglické zobrazení)" },
      },
      {
        name: "Stiskněte „Install the app“ a zvolte „Instalovat“",
        text: "Nahoře na stránce stiskněte tlačítko „Install the app“. Prohlížeč vás požádá o potvrzení; zvolte „Instalovat“. Ikona VaraaAi se hned objeví na ploše a na Androidu i v počítači je hotovo.",
        image: { src: shot("press-install-the-app-android"), alt: "Stránka Install the VaraaAi app na tabletu s tlačítkem Install the app zvýrazněným zlatou barvou (anglické zobrazení)" },
      },
      {
        name: "iPhone a iPad: otevřete stránku v Safari a klepněte na Sdílet",
        text: "Otevřete [varaaai.com/app](/app) v Safari. Klepněte na tlačítko Sdílet, tedy čtverec se šipkou nahoru dole na obrazovce. Zespodu vyjede nabídka možností.",
        image: { src: shot("iphone-tap-share-button-safari"), alt: "Pokyny pro iPhone a iPad na instalační stránce s řádkem o klepnutí na tlačítko Sdílet zvýrazněným zlatou barvou (anglické zobrazení)" },
      },
      {
        name: "Zvolte „Přidat na plochu“ a klepněte na „Přidat“",
        text: "V nabídce sjeďte níže, dokud neuvidíte „Přidat na plochu“, a klepněte na to. Potvrďte klepnutím na „Přidat“. Ikona VaraaAi je nyní na ploše jako každá jiná aplikace.",
        image: { src: shot("iphone-add-to-home-screen"), alt: "Pokyny pro iPhone a iPad s řádkem Choose Add to Home Screen, then tap Add zvýrazněným zlatou barvou (anglické zobrazení)" },
      },
      {
        name: "Otevřete aplikaci z plochy",
        text: "Najděte na ploše ikonu VaraaAi a klepněte na ni. Od teď vstupujete do VaraaAi bez prohlížeče a rezervace je jen pár klepnutí daleko.",
      },
    ],
  },
  faq: [
    {
      q: "Je aplikace VaraaAi zdarma?",
      a: "Ano. Aplikace VaraaAi je zdarma a instaluje se přímo ze stránky varaaai.com/app. Také hledání salonů a rezervace na VaraaAi jsou pro zákazníky zdarma.",
    },
    {
      q: "Proč VaraaAi nenajdu v Google Play ani v App Store?",
      a: "Protože aplikace není zveřejněná v obchodech s aplikacemi. Instaluje se z prohlížeče: otevřete varaaai.com/app a na Androidu a v počítači stiskněte „Install the app“, na iPhonu použijte tlačítko Sdílet v Safari.",
    },
    {
      q: "Jak nainstalovat aplikaci VaraaAi na iPhone?",
      a: "Otevřete varaaai.com/app v Safari. Klepněte na tlačítko Sdílet, tedy čtverec se šipkou nahoru dole na obrazovce, sjeďte k „Přidat na plochu“ a klepněte na „Přidat“.",
    },
    {
      q: "Musí se aplikace aktualizovat a zabírá místo v telefonu?",
      a: "Aplikace se aktualizuje spolu s webem, takže máte vždy nejnovější verzi a nic se nestahuje znovu. Podle instalační stránky VaraaAi nezabírá žádné místo.",
    },
    {
      q: "Mohu rezervovat i bez instalace aplikace?",
      a: "Ano. Na varaaai.com můžete rezervovat v libovolném prohlížeči jako dosud. Aplikace se jen rychleji otevře z plochy a posílá do telefonu připomínky termínů.",
    },
    {
      q: "Mohu aplikaci VaraaAi nainstalovat do počítače?",
      a: "Ano. Otevřete varaaai.com/app v Chromu nebo Edgi, stiskněte „Install the app“ a když se prohlížeč zeptá, zvolte „Instalovat“, stejně jako na Androidu.",
    },
  ],
  related: ["dat-lich-online", "tai-khoan", "lich-hen-cua-toi", "theo-doi-salon"],
};

export default article;
