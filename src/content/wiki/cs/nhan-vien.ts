import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nhan-vien/${name}.webp`;
const shot = (name: string) => `/wiki/nhan-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "sprava-zamestnancu-v-salonu",
  lesson: "nhan-vien",
  category: "salon",
  title: "Správa zaměstnanců v salonu: přidejte tým, přiřaďte služby a nastavte, co kdo smí vidět",
  metaTitle: "Správa zaměstnanců v salonu: profily, služby, oprávnění",
  metaDescription:
    "Jak ve VaraaAi přidat zaměstnance na rezervační stránku salonu: profil, služby, které každý dělá, přihlášení a tři role Stylist, Reception a Manager.",
  keyword: "správa zaměstnanců v salonu",
  keywords: [
    "oprávnění zaměstnanců v salonu",
    "přidat zaměstnance do rezervačního systému salonu",
    "vlastní pracovní doba každé stylistky",
    "role stylistka, recepce a manažer",
    "nechat zákazníky vybrat si stylistku online",
    "přihlášení zaměstnanců do rezervačního systému",
  ],
  excerpt: "Každý zaměstnanec má vlastní kalendář, služby a přístup. Zákazníci si vyberou osobu, kterou znají, a vy rozhodnete, kdo co uvidí.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-cat-toc-nam-dang-cat-cho-khach"),
    alt: "Vousatý holič ve vestě stříhá usmívajícího se mladého muže sedícího v kožené židli v elegantním holičství",
  },
  takeaways: [
    "Ve VaraaAi má každý zaměstnanec **vlastní kalendář, vlastní služby a vlastní přístup**.",
    "Zákazníci si mohou rezervovat jen u té osoby a jen ty služby, které zaškrtnete v části **„Services they perform“**.",
    "E-mail a heslo potřebujete jen tehdy, když chcete, aby se dotyčný **přihlašoval sám** a viděl rozvrh.",
    "Tři rychlé role: **Stylist** vidí jen své rezervace, **Reception** vidí celý kalendář a zákazníky, **Manager** vidí všechno.",
    "V seznamu nastavíte přes „Schedule“ pracovní dobu jedné osoby a „Remove“ použijete, když odejde.",
  ],
  intro: [
    "Správa zaměstnanců v salonu v papírovém diáři funguje, dokud jsou v salonu dva lidé. Se třetím a čtvrtým se to začne drolit: kdo umí kterou službu, kdo má který den volno, kdo smí vidět telefonní čísla zákazníků. Dobrý rezervační systém musí odpovědět na všechny tři otázky pro každého.",
    "Tento návod vychází z lekce VaraaAi Academy „Add staff and set permissions“. Přidáte kompletního zaměstnance, přiřadíte mu správné služby a zvolíte úroveň přístupu, která odpovídá jeho práci.",
  ],
  sections: [
    {
      id: "proc-sprava-zamestnancu-v-salonu-zacina-vlastnim-profilem-ka",
      title: "Proč správa zaměstnanců v salonu začíná vlastním profilem každé stylistky a technika",
      blocks: [
        { p: "V péči o krásu se zákazníci vracejí spíš za konkrétním člověkem než za jménem nad dveřmi. Komu se líbí, jak mu nehtová designérka dělá nehty nebo jak ho stylistka stříhá, chce příště stejnou osobu. Když má každý zaměstnanec profil, může si zákazník při rezervaci vybrat toho, koho zná." },
        { p: "Oddělené profily také udržují kalendář přesný. Každý má svůj kalendář, takže nikdo nemůže dostat dva zákazníky ve stejnou dobu. Každý je spojený jen se službami, které umí, takže zákazník objednaný na prodloužení řas se nikdy nedostane k někomu, kdo dělá jen nehty." },
        { p: "Třetím důvodem je přístup. Salon uchovává seznamy zákazníků, tržby a další informace, které nemusí vidět každý. Nastavení přístupu pro každého zvlášť vám umožní práci rozdělit a zároveň si nechat to, co si nechat má." },
      ],
    },
    {
      id: "co-si-pripravit-nez-do-rezervacniho-systemu-pridate-zamestna",
      title: "Co si připravit, než do rezervačního systému přidáte zaměstnance",
      blocks: [
        {
          ul: [
            "**Zřetelnou fotku** obličeje každého. Stálí zákazníci svou stylistku podle fotky poznají.",
            "**Jméno**, které zákazníci v salonu používají, a **pozici**, například nehtová designérka nebo řasová stylistka.",
            "**Pár řádků popisu** o tom, v čem je dotyčný nejlepší.",
            "**Seznam služeb**, které dotyčný zvládne sám.",
            "**Vlastní e-mailovou adresu** dotyčného, pokud chcete, aby se přihlašoval a viděl rozvrh.",
          ],
        },
        { p: "Nejdřív si připravte nabídku služeb, protože v části „Services they perform“ vybíráte z již existujících služeb. Pokud jste to ještě neudělali, přečtěte si návod, jak [přidat služby a ceny](lesson:dich-vu)." },
      ],
    },
    {
      id: "opravneni-zamestnancu-v-salonu-stylist-reception-a-manager",
      title: "Oprávnění zaměstnanců v salonu: Stylist, Reception a Manager",
      blocks: [
        { p: "Část „Login & access“ nabízí tři „Quick roles“. Každá je hotová sada přístupových práv:" },
        {
          table: {
            head: ["Role", "Co vidí", "Hodí se pro"],
            rows: [
              ["Stylist", "Jen své vlastní rezervace", "Nehtové designérky, kadeřnice a kadeřníky, řasové stylistky, spa terapeuty"],
              ["Reception", "Celý kalendář, zákazníky a kontaktní údaje", "Toho, kdo zvedá telefon, objednává zákazníky a vítá je"],
              ["Manager", "Všechno včetně dalších stránek (jen pro čtení)", "Toho, kdo salon vede, když jste pryč"],
            ],
          },
        },
        { p: "Pokud žádná ze tří rolí nesedí na to, jak váš salon funguje, upravte přepínače v části „Can view these sections“. Každá část nástěnky má vlastní přepínač, například „Bookings“, „Customers“, „Customer phone & email“, „Services“ a „Opening hours“." },
        { img: { src: shot("can-view-these-sections-toggles"), alt: "Seznam Can view these sections s přepínači pro Bookings, Customers, Customer phone & email, Services, Products, Opening hours, Reviews a Stock", caption: "Každý řádek je jedna část nástěnky. Přepínačem ji povolíte nebo skryjete." } },
        { note: "Telefonní čísla a e-mailové adresy zákazníků by měl vidět co nejmenší počet lidí. Začněte nízko, například rolí Stylist, a přístup rozšiřte, jen když to práce dotyčného opravdu vyžaduje.", kind: "warn", title: "Údaje o zákaznících" },
      ],
    },
    {
      id: "services-they-perform-aby-si-zakaznici-rezervovali-spravnou",
      title: "„Services they perform“: aby si zákazníci rezervovali správnou osobu na správnou službu",
      blocks: [
        { p: "Tato část rozhoduje o tom, kde se zaměstnanec na rezervační stránce objeví. Zákazník vybere službu a stránka nabídne jen zaměstnance zvolené pro tuto službu. Kdo zůstane nezaškrtnutý, v nabídce se neobjeví." },
        { p: "Zaškrtněte tedy jen služby, které dotyčný zvládne dokončit sám. Nová stylistka, která se ještě učí objemové řasy, by zatím neměla přijímat rezervace na volume sama. Až bude jistá, třeba po kurzech řemesla ve [VaraaAi Academy](/academy), stiskněte na její kartě „Edit“ a zaškrtněte další službu." },
        { p: "Propojit je můžete i opačně. Když službu vytváříte nebo upravujete, část „Who performs it“ vám umožní vybrat lidi, kteří ji dělají." },
      ],
    },
    {
      id: "seznam-zamestnancu-vlastni-pracovni-doba-a-odebrani-cloveka",
      title: "Seznam zaměstnanců: vlastní pracovní doba a odebrání člověka",
      blocks: [
        { p: "Po uložení se nový zaměstnanec objeví v seznamu jako karta. Karta ukazuje jméno, pozici, rezervace a tržby za posledních 30 dní. Chcete-li vidět výdělky jednotlivých lidí, má Academy samostatnou lekci o [přehledech příjmů zaměstnanců](lesson:doanh-thu-nhan-vien)." },
        { img: { src: shot("staff-card-schedule-button"), alt: "Karta zaměstnance v seznamu s tlačítkem Edit, tlačítkem Schedule orámovaným zlatě a tlačítkem Remove" } },
        {
          ul: [
            "**„Edit“:** změníte fotku, jméno, služby nebo přístup.",
            "**„Schedule“:** nastavíte vlastní pracovní dobu dotyčného. Hodí se pro zaměstnance na zkrácený úvazek nebo pro ty, jejichž volné dny se liší od [obecné otevírací doby](lesson:gio-mo-cua) salonu.",
            "**„Remove“:** pro případ, že dotyčný v salonu už nepracuje.",
          ],
        },
      ],
    },
    {
      id: "caste-situace-pri-pridavani-zamestnancu",
      title: "Časté situace při přidávání zaměstnanců",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Dotyčný se nepotřebuje přihlašovat", "Nechte e-mail i heslo prázdné. Karta pak ukazuje „Zatím bez přihlášení“"],
              ["Zákazníci při rezervaci služby nevidí stylistku", "Stiskněte „Edit“ a zaškrtněte tuto službu v části „Services they perform“"],
              ["Někdo pracuje jen několik dní v týdnu", "Stiskněte „Schedule“ na jeho kartě a nastavte jeho vlastní pracovní dobu"],
              ["Recepce potřebuje vidět kalendáře všech", "Místo role „Stylist“ zvolte „Reception“"],
              ["Někdo odešel natrvalo", "Stiskněte „Remove“ na jeho kartě"],
            ],
          },
        },
        { p: "Jakmile je tým pohromadě, sledujete celý den salonu v [kalendáři rezervací](lesson:lich-hen) na nástěnce." },
      ],
    },
  ],
  howTo: {
    title: "Jak přidat zaměstnance a nastavit oprávnění ve VaraaAi krok za krokem",
    id: "jak-pridat-zamestnance-a-nastavit-opravneni-ve-varaaai-krok",
    after: "co-si-pripravit-nez-do-rezervacniho-systemu-pridate-zamestna",
    lead: "Sedm kroků vede od horní části formuláře zaměstnance k dolní podle videa k lekci.",
    steps: [
      {
        name: "Otevřete „Personál“ a stiskněte „Add staff“",
        text: "Na nástěnce klepněte v nabídce na „Personál“. Na této stránce najdete pohromadě profil, služby, rozvrh, přístup a výkon každého zaměstnance. Stiskněte zlaté tlačítko „Add staff“.",
        image: { src: shot("staff-tab-add-staff-button"), alt: "Nástěnka podniku VaraaAi se záložkou Staff orámovanou zlatě a kartou Your salon's staff s tlačítkem Add staff" },
      },
      {
        name: "Vyplňte „Profile“",
        text: "Nahrajte fotku, pak zadejte „Jméno zaměstnance“, „Pozice“ a krátký „Popis“. Použijte jméno, které zákazníci už ze salonu znají, aby dotyčného poznali.",
        image: { src: shot("staff-profile-photo-name-title"), alt: "Část Profile formuláře zaměstnance s tlačítkem Upload photo, polem Staff name se jménem Léa orámovaným zlatě a pozicí Massage therapist" },
      },
      {
        name: "Vyberte „Services they perform“",
        text: "Klepněte na služby, které dotyčný umí. Zákazníci si u něj mohou rezervovat jen tyto služby, takže vynechte všechno, co zatím sám nezvládne.",
        image: { src: shot("services-they-perform"), alt: "Část Services they perform se zaškrtnutými službami Gel manicure, Gel pedicure, Classic lashes, Lash lift & tint a Relax massage a tlačítkem Select all" },
      },
      {
        name: "Případně dejte přihlášení",
        text: "V části „Login & access“ zadejte e-mail a heslo o délce alespoň 8 znaků, pokud chcete, aby se dotyčný přihlašoval a viděl svůj rozvrh. Když někomu přihlášení dáte, hned mu přijde uvítací e-mail s vysvětlením, jak se přihlásit. Pokud ho nepotřebuje, nechte obě pole prázdná.",
        image: { src: shot("login-and-access-email-password"), alt: "Část Login & access s poznámkou o uvítacím e-mailu a poli pro e-mail a heslo orámovanými zlatě" },
      },
      {
        name: "Vyberte rychlou roli",
        text: "Zvolte jednu ze tří rolí: „Stylist“ vidí jen své rezervace, „Reception“ vidí celý kalendář, zákazníky a kontaktní údaje a „Manager“ vidí všechno. Vybírejte podle skutečné práce dotyčného, ne podle toho, jak dlouho u vás pracuje.",
        image: { src: shot("quick-roles-stylist-reception-manager"), alt: "Rychlé role Stylist, Reception a Manager, role Reception orámovaná zlatě a její popis Whole calendar, customers and contact details" },
      },
      {
        name: "Doladění v části „Can view these sections“",
        text: "Pokud potřebujete něco jiného než přednastavenou roli, přepínáním jednotlivých přepínačů danou část povolíte nebo skryjete. Stylistce můžete například nechat vidět rezervace, ale vypnout „Customer phone & email“.",
      },
      {
        name: "Stiskněte „Uložit“",
        text: "Stiskněte „Uložit“. Nový zaměstnanec se objeví v seznamu s rezervacemi a tržbami za posledních 30 dní. Postup zopakujte pro každého v salonu.",
        image: { src: shot("staff-card-bookings-revenue"), alt: "Karta zaměstnance v seznamu s jménem, pozicí, dnešní pracovní dobou, rezervacemi, tržbami, počtem služeb a nápisem No login yet" },
      },
    ],
  },
  faq: [
    {
      q: "Jaký je při správě zaměstnanců ve VaraaAi rozdíl mezi rolemi Stylist, Reception a Manager?",
      a: "Stylist vidí jen své rezervace. Reception vidí celý kalendář, zákazníky a kontaktní údaje. Manager vidí všechno včetně dalších stránek, ale jen pro čtení. Jednotlivé části můžete dál zapínat a vypínat v části „Can view these sections“.",
    },
    {
      q: "Musí mít každý zaměstnanec přihlášení?",
      a: "Ne. E-mail a heslo potřebujete jen tehdy, když chcete, aby se dotyčný přihlašoval a viděl svůj rozvrh. Když je necháte prázdné, zůstane dotyčný v seznamu zaměstnanců salonu i tak.",
    },
    {
      q: "Proč vybírat služby, které každý zaměstnanec dělá?",
      a: "Protože rezervační stránka nabízí jen zaměstnance přiřazené ke službě, kterou zákazník chce. Zákazníci si tak u každého mohou rezervovat jen služby, které dotyčný skutečně dělá.",
    },
    {
      q: "Kde nastavím vlastní pracovní dobu jednoho zaměstnance?",
      a: "V seznamu zaměstnanců stiskněte „Schedule“ na kartě dotyčného. Tam nastavíte pracovní dobu jen pro něj.",
    },
    {
      q: "Co mám v systému udělat, když někdo ze salonu odejde?",
      a: "V seznamu zaměstnanců stiskněte „Remove“ na kartě dotyčného. Přestane dostávat rezervace a už se nebude moci přihlásit.",
    },
    {
      q: "Mohou zaměstnanci vidět telefonní čísla zákazníků?",
      a: "To záleží na přístupu, který jim dáte. Stylist vidí jen své rezervace, zatímco Reception vidí zákazníky a kontaktní údaje. V části „Can view these sections“ je také samostatný přepínač „Customer phone & email“.",
    },
  ],
  related: ["dich-vu", "gio-mo-cua", "lich-hen", "doanh-thu-nhan-vien"],
};

export default article;
