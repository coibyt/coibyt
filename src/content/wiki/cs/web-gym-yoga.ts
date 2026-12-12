import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-gym-yoga/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "rezervacni-system-pro-fitness",
  lesson: "web-gym-yoga",
  category: "website",
  title: "Rezervační systém pro fitness: web pro posilovnu, jógu, box, tanec i plavání s rezervací lekcí, omezeným počtem míst a permanentkami",
  metaTitle: "Rezervační systém pro fitness a jógu: web s rezervací lekcí",
  metaDescription:
    "Jak ze šablony vytvořit web pro posilovnu, jógu, box, tanec nebo plavání: rezervace lekcí, skupinové lekce s omezeným počtem míst, pořadník a permanentky.",
  keyword: "rezervační systém pro fitness",
  keywords: [
    "web pro jógové studio",
    "online rezervace fitness lekcí",
    "rezervační systém pro jógu",
    "web pro osobního trenéra",
    "web pro taneční studio",
    "rezervace skupinových lekcí",
  ],
  excerpt: "Pět šablon pro sport a fitness: Still Flow Yoga, Iron Fist Boxing, Pulse Dance Studio, Blue Lane Swim School a Forge Personal Training. Jak oddělit skupinové lekce od individuálních, zapnout Group classes pro omezení míst a prodávat balíček 10 lekcí.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-yoga-still-flow", 1200, 675),
    alt: "Úvodní stránka webu Still Flow Yoga na notebooku s velkým textem, fotkou lidí cvičících jógu a tlačítkem pro rezervaci lekce",
  },
  takeaways: [
    "Jsou k dispozici šablony pro **jógu a pilates**, **box**, **taneční kurzy**, **plavecké školy** a **osobní trenéry**. Každá má barvy a tón svého sportu.",
    "Rozdělte služby na **skupinové lekce** a **individuální lekce** s jasnou cenou a délkou každé lekce.",
    "Ve výchozím nastavení si zákazníci **vyberou trenéra a pak čas**, stejně jako při rezervaci v salonu.",
    "Pro lekce s pevným rozvrhem zapněte **„Group classes“**: každá lekce má **počet míst**, zákazníci vidí, **kolik míst zbývá**, a při naplnění se mohou zapsat do **pořadníku**.",
    "Permanentku na 10 lekcí prodávejte jako **dárkový poukaz s několika použitími** s QR kódem, který naskenujete při každém příchodu na trénink.",
  ],
  intro: [
    "Rezervační systém pro fitness na webu rozhoduje hlavně večer, když se noví členové rozmýšlejí, jestli zítra půjdou cvičit. Pokud na webu posilovny nebo jógového studia hned uvidí rozvrh lekcí, cenu jedné lekce a tlačítko rezervace, rezervují si. Když musí napsat zprávu a čekat na odpověď, mnozí to vzdají.",
    "Návod používá šablony z knihovny [šablon webu](/website) VaraaAi: Still Flow Yoga v Hanoji, Iron Fist Boxing, Pulse Dance Studio a Forge Personal Training v Ho Či Minově Městě a Blue Lane Swim School v Da Nangu. Ceny v šablonách jsou ukázkové, ve vietnamských dongech (VND), nahraďte je vlastními. Pokud ještě nemáte web, nejdřív si přečtěte návod, jak [vybrat šablonu webu zdarma](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "rezervacni-system-pro-fitness-vyberte-sablonu-pro-svuj-sport",
      title: "Rezervační systém pro fitness: vyberte šablonu pro svůj sport",
      blocks: [
        {
          table: {
            head: ["Šablona", "Hodí se pro", "Styl úvodní stránky"],
            rows: [
              ["Still Flow Yoga", "Jóga, pilates, meditace", "Klidná, velké písmo, mechově zelená"],
              ["Iron Fist Boxing", "Box, kickbox, bojová umění", "Výrazná, žlutá a černá, tučné písmo"],
              ["Pulse Dance Studio", "Taneční kurzy, zumba, aerobik", "Tmavé pozadí, neonově růžová"],
              ["Blue Lane Swim School", "Plavecké kurzy, aqua fitness", "Vodní modrá, světlá"],
              ["Forge Personal Training", "Individuální trénink, malé posilovny", "Tmavá, limetkově zelená, fotky z tréninků"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-yoga"), alt: "Úvodní stránka Still Flow Yoga v telefonu s velkým názvem Still Flow Yoga, řádkem o zpomalení, dýchání a pohybu a tlačítkem pro rezervaci lekce", caption: "Šablona Still Flow Yoga." } },
        { img: { ...img("trang-chu-website-phong-boxing"), alt: "Úvodní stránka Iron Fist Boxing ve žluté a černé s nadpisem o silnějších úderech a pevnějším postoji a tlačítkem pro rezervaci lekce", caption: "Šablona Iron Fist Boxing." } },
        { p: "Nadpis na úvodní stránce změňte na pozvání, které osloví vaše členy, například „Ranní jóga pro lidi, kteří pracují v kanceláři“ nebo „Naučte se plavat za 10 lekcí, pro dospělé“. Hlavní tlačítko by mělo říkat něco jako „Rezervovat lekci“ nebo „Rezervovat trénink“." },
      ],
    },
    {
      id: "cenik-skupinove-lekce-a-individualni-lekce",
      title: "Ceník: skupinové lekce a individuální lekce",
      blocks: [
        { p: "Každá šablona dělí služby do dvou skupin. Skupinové lekce stojí méně, individuální více. Jako příklad uvádíme šablonu pro jógu:" },
        {
          table: {
            head: ["Služba", "Cena", "Délka"],
            rows: [
              ["Vinyasa flow", "200 000 VND", "60 min"],
              ["Yin & sound bath", "250 000 VND", "75 min"],
              ["Jóga pro začátečníky", "180 000 VND", "60 min"],
              ["Řízená meditace", "100 000 VND", "30 min"],
              ["Reformer pilates", "350 000 VND", "50 min"],
              ["Individuální lekce", "700 000 VND", "60 min"],
            ],
          },
        },
        { img: { ...img("lich-lop-yoga-pilates"), alt: "Ceník jógy v telefonu s Vinyasa flow za 200 000 VND, Yin a sound bath za 250 000 VND a jógou pro začátečníky za 180 000 VND", caption: "Dvě skupiny: Jóga a meditace a Pilates." } },
        { p: "Šablona pro box má skupinu skupinových lekcí (box pro začátečníky, kickbox, kondiční box a sparing) a skupinu individuálního tréninku (individuální práce na lapách a hodnocení před zápasem)." },
        { img: { ...img("lop-nhom-va-huan-luyen-rieng"), alt: "Stránka služeb Iron Fist Boxing se skupinovými lekcemi: box pro začátečníky za 150 000 VND, kickbox, kondiční box a sparing", caption: "Skupinové lekce a individuální trénink." } },
        {
          ul: [
            "U každé lekce v popisu uveďte **úroveň** (začátečníci, všechny úrovně, mírně pokročilí) a **co si vzít s sebou** (podložku, rukavice, plavky).",
            "U dětských lekcí uveďte **věkové rozmezí**, například „Plavání pro děti (5 až 8 let)“.",
            "Levná **úvodní lekce s vyhodnocením** je dobrý způsob, jak získat nové lidi. Šablona Forge má hodnocení kondice za 150 000 VND.",
          ],
        },
      ],
    },
    {
      id: "zakaznici-si-rezervuji-lekci-s-trenerem",
      title: "Zákazníci si rezervují lekci s trenérem",
      blocks: [
        { p: "Ve výchozím nastavení se každá služba rezervuje stejně jako termín v salonu. Zákazník vybere službu, klepne na **„Continue“**, zvolí trenéra nebo **„Kterýkoli dostupný zaměstnanec“**, pak den a čas. Dobře to funguje u individuálních lekcí a osobního tréninku." },
        { img: { ...img("chon-huan-luyen-vien-dat-buoi-tap"), alt: "Krok rezervace lekce Vinyasa flow s výběrem „Kterýkoli dostupný zaměstnanec“ a trenérky Phuong Linh nad prosincovým kalendářem", caption: "Vyberte trenéra, pak den." } },
        { p: "Trenéry přidejte v části **Personál** s fotkou, jménem, lekcemi, které vedou, a směnami. Členové často zůstávají věrní jednomu trenérovi, takže při výběru pomůže dobrá fotka a krátké představení." },
      ],
    },
    {
      id: "lekce-s-pevnym-rozvrhem-zapnete-group-classes-a-omezte-pocet",
      title: "Lekce s pevným rozvrhem: zapněte Group classes a omezte počet míst",
      blocks: [
        { p: "Lekce jógy v 7 hodin ráno v pondělí, ve středu a v pátek pro 12 lidí by se neměla rezervovat jako termín. Místo toho zapněte **„Group classes“**:" },
        {
          ol: [
            "Otevřete **Nastavení**, část **„Booking & policies“**, najděte **„Extra features“** a zapněte **„Group classes“**.",
            "V nabídce správy otevřete **„Group classes“**. U každé služby, kterou vedete jako lekci, například Vinyasa flow, zaškrtněte **„Group class“**.",
            "Zadejte **„Places per session“**, například 12.",
            "V části **„Weekly schedule“** klepněte u každé lekce na **„Add a class time“**: den, čas a lektora. Pak klepněte na **„Uložit“**.",
          ],
        },
        { p: "Když zákazník lekci otevře, uvidí **„Choose a session“** s lekcemi na další dva týdny a u každé počet volných míst, například **„5 places left“**. Zvolí počet **míst** (přijde sám, nebo s kamarádem), zadá své údaje a klepne na **„Book my place“**. U lekce může být i **„Pay at the class“**." },
        { p: "Plná lekce ukáže **„Full · Waitlist“** a zákazník klepne na **„Join the waitlist“**. Když někdo svou účast zruší, všichni čekající hned dostanou e-mail a místo získá ten, kdo si ho rezervuje první." },
        { img: { ...img("trang-chu-website-lop-nhay"), alt: "Úvodní stránka Pulse Dance Studio s tmavým pozadím, neonově růžovým nadpisem o zhasnutí světel a tanci a tlačítkem pro rezervaci lekce", caption: "Taneční lekce se hodí pro Group classes s pevným rozvrhem." } },
        { p: "V části **„Group classes“** seznam **„Next 7 days“** ukazuje, kolik lidí si každou lekci rezervovalo a kdo je v **„Waitlist“**. Služby, u kterých není zaškrtnuto Group classes, se dál rezervují u trenéra jako obvykle." },
        { note: "Group classes nepotřebujete na všechno. Jsou určené pro lekce s pevným časem a mnoha lidmi. Individuální lekce, osobní trénink a soukromé plavecké lekce se dál rezervují u trenéra.", kind: "tip", title: "Kdy zapnout Group classes" },
      ],
    },
    {
      id: "permanentky-na-10-lekci-zkusebni-lekce-a-navrat-clenu",
      title: "Permanentky na 10 lekcí, zkušební lekce a návrat členů",
      blocks: [
        { p: "Šablona Forge má **balíček 10 lekcí osobního tréninku** za 4 500 000 VND, tedy o 500 000 VND méně než deset jednotlivých lekcí. Chcete-li na webu prodávat balíček, vytvořte **dárkový poukaz s několika použitími**: propojte ho se službou, nastavte procentní slevu, počet použití 10 a platnost 90 dní. Zákazník ho koupí online a dostane poukaz s QR kódem, který při každém příchodu jednou naskenujete." },
        { img: { ...img("trang-chu-website-personal-trainer"), alt: "Úvodní stránka Forge Personal Training s tmavým pozadím, fotkou z tréninku, nadpisem o skutečném tréninku a skutečných výsledcích a tlačítkem pro rezervaci lekce", caption: "Šablona Forge Personal Training." } },
        {
          ul: [
            "**Věrnostní karta**: po stanoveném počtu návštěv dostane člen jednu lekci zdarma.",
            "**Nabídka** pro nováčky, například sleva 50 % na první lekci tento měsíc, s odpočtem času.",
            "**Slevový kód** pro skupiny kamarádů, kteří se přihlásí společně.",
          ],
        },
        { img: { ...img("trang-chu-website-hoc-boi"), alt: "Úvodní stránka Blue Lane Swim School ve vodní modré s nadpisem, že plavat se může naučit kdokoli, a tlačítkem pro rezervaci lekce", caption: "Šablona Blue Lane Swim School." } },
        { p: "Jak nastavit dárkové poukazy, věrnostní karty a nabídky, je popsáno v návodu na [funkce šablony webu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Otevřete online rezervaci lekcí pro své studio",
    lead: "Zabere to asi 30 minut.",
    supplies: ["Seznam lekcí a cena jedné lekce", "Váš týdenní rozvrh lekcí", "Jména a fotky vašich trenérů"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte šablonu, která sedí vašemu sportu: jóga, box, tanec, plavání nebo osobní trénink, a klepněte na „Use this template“." },
      { name: "Upravte ceník", text: "Změňte názvy lekcí, ceny a délky a napište úroveň a co si vzít s sebou." },
      { name: "Přidejte trenéry", text: "Otevřete Personál a přidejte fotku, jméno, lekce, které vedou, a směny." },
      { name: "Zapněte Group classes", text: "Otevřete Nastavení, „Booking & policies“, „Extra features“ a zapněte „Group classes“. Zadejte počet míst na lekci a týdenní rozvrh." },
      { name: "Vytvořte balíček lekcí", text: "Vytvořte dárkový poukaz s 10 použitími pro danou službu, s datem konce platnosti." },
      { name: "Vyzkoušejte rezervaci", text: "Rezervujte si místo z jiného telefonu a pak to zkontrolujte v části „Group classes“." },
    ],
  },
  faq: [
    { q: "Je rezervační systém pro fitness a web pro posilovnu zdarma?", a: "Ano. Web, rezervace lekcí i skupinové lekce jsou zdarma. Nové weby dostanou 30 dní zkušební verze Pro." },
    { q: "Co se stane, když je lekce plná?", a: "Lekce se zobrazí jako plná a zákazníci se mohou zapsat do pořadníku. Když někdo zruší účast, čekající hned dostanou e-mail." },
    { q: "Může si jeden člověk rezervovat místo i pro kamaráda?", a: "Ano. Při rezervaci zákazník zvolí počet míst, pokud jich v lekci zbývá dost." },
    { q: "Jak prodat permanentku na 10 lekcí?", a: "Vytvořte dárkový poukaz s 10 použitími pro danou službu, se slevou a datem konce platnosti. Při každém příchodu zákazníka naskenujete QR kód na poukazu." },
    { q: "Potřebuji Group classes pro individuální lekce?", a: "Ne. Individuální lekce se rezervují u trenéra jako obvykle. Group classes jsou určené pro lekce s pevným časem a mnoha lidmi." },
    { q: "Mohou zákazníci zrušit své místo?", a: "Ano. Při rezervaci se vytvoří účet VaraaAi, takže se mohou přihlásit, vidět svou rezervaci a zrušit ji." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-spa"],
};

export default article;
