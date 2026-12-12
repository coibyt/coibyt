import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-dao-tao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-jazykovou-skolu",
  lesson: "web-dao-tao",
  category: "website",
  title: "Web pro jazykovou školu, kosmetickou akademii a kurzy: zkušební lekce, vstupní test, skupinové kurzy a balíčky lekcí",
  metaTitle: "Web pro jazykovou školu a kurzy s online rezervací",
  metaDescription:
    "Jak vytvořit web pro jazykovou školu nebo akademii ze šablony: zkušební lekce, vstupní test zdarma, skupinové kurzy s omezeným počtem míst a balíčky lekcí.",
  keyword: "web pro jazykovou školu",
  keywords: [
    "web pro kurzy",
    "web pro kosmetickou akademii",
    "online rezervace kurzů",
    "web pro kurzy nehtů",
    "rezervace zkušební lekce",
    "rezervační systém pro kurzy",
  ],
  excerpt: "Dvě šablony pro vzdělávací firmy: Bella Beauty Academy (kurzy nehtů, řas a péče o pleť) v Ho Či Minově Městě a Lingo Bridge Language Center v Hanoji. Jak napsat ceník kurzů, nabídnout zkušební lekci nebo vstupní test zdarma, zapnout Group classes pro omezení míst a prodávat balíčky lekcí.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-hoc-vien-lam-dep-bella", 1200, 675),
    alt: "Úvodní stránka Bella Beauty Academy na notebooku s velkým nadpisem o učení kosmetického řemesla a tlačítkem pro přihlášení do kurzu",
  },
  takeaways: [
    "Jsou k dispozici šablony pro **kosmetické a odborné akademie** (Bella Beauty Academy) a pro **jazykové školy a lektory** (Lingo Bridge).",
    "Nahoru dejte malý první krok: levnou **zkušební lekci** nebo **vstupní test zdarma**. Ten si lidé rezervují mnohem ochotněji než celý kurz.",
    "Obě šablony používají běžnou rezervaci: student **vybere kurz, lektora a pak den a čas**. Hodí se to pro individuální výuku a pružný rozvrh.",
    "Pro kurzy s pevným rozvrhem zapněte **„Group classes“**: každá lekce má **počet míst** a při naplnění i **pořadník**.",
    "Balíčky více lekcí prodávejte jako **dárkový poukaz s několika použitími** a QR kódem, který naskenujete při každé lekci.",
  ],
  intro: [
    "Web pro jazykovou školu nebo akademii musí hned odpovědět na tři otázky, které si klade každý, kdo se chce naučit nehtový design nebo zlepšit angličtinu a před zaplacením porovnává několik škol: co se naučím, jak dlouho to potrvá a kolik to stojí. Pak nabídne jeden malý krok, který si lze rezervovat v mobilu, například zkušební lekci nebo vstupní test.",
    "Návod používá dvě šablony z knihovny [šablon webu](/website) VaraaAi: Bella Beauty Academy v Ho Či Minově Městě a Lingo Bridge Language Center v Hanoji. Ceny v šablonách jsou ukázkové a uvedené ve vietnamských dongech (VND), nahraďte je vlastními. Pokud ještě nemáte web, nejdřív si přečtěte návod, jak [vybrat šablonu webu zdarma](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "web-pro-jazykovou-skolu-nebo-akademii-vyberte-sablonu-pro-sv",
      title: "Web pro jazykovou školu nebo akademii: vyberte šablonu pro svůj druh školy",
      blocks: [
        {
          table: {
            head: ["Šablona", "Hodí se pro", "Styl úvodní stránky"],
            rows: [
              ["Bella Beauty Academy", "Kosmetické akademie, kurzy nehtů, řas a spa, krátké workshopy", "Tmavá švestková, velké písmo, zlaté tlačítko pro přihlášení"],
              ["Lingo Bridge Language Center", "Jazykové školy, lektoři, dětské kurzy, konverzační kluby", "Světlá, oranžová tlačítka, zve na vstupní test zdarma"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-hoc-vien-lam-dep"), alt: "Úvodní stránka Bella Beauty Academy v telefonu s nadpisem o učení kosmetického řemesla a tlačítkem pro přihlášení do kurzu", caption: "Šablona Bella Beauty Academy." } },
        { p: "Úvodní stránka Bella studentům říká, co získají: malé skupiny, praxi na skutečných modelkách, certifikát a pozvání začít zkušební lekcí. Hlavní tlačítko vede k přihlášení do kurzu a druhé ukáže všechny služby." },
        { img: { ...img("trang-chu-website-trung-tam-ngoai-ngu"), alt: "Úvodní stránka Lingo Bridge v telefonu s nadpisem o sebejistém mluvení cizím jazykem a tlačítkem pro rezervaci vstupního testu zdarma", caption: "Šablona Lingo Bridge Language Center." } },
        { p: "Lingo Bridge dává tlačítko pro vstupní test zdarma hned pod nadpis. Pro jazykovou školu je to nejsnazší způsob, jak oslovit lidi, kteří hledají kurz. Nadpis přizpůsobte svým studentům, například „IELTS 6,5 za tři měsíce“ nebo „Naučte se nehty a po 5 lekcích začněte pracovat“." },
      ],
    },
    {
      id: "cenik-kurzu-pocet-lekci-delka-a-co-se-studenti-nauci",
      title: "Ceník kurzů: počet lekcí, délka a co se studenti naučí",
      blocks: [
        { p: "Bella dělí kurzy do tří skupin: kurzy nehtů, kurzy řas a péče o pleť a podnikání." },
        {
          table: {
            head: ["Kurz", "Cena", "Délka"],
            rows: [
              ["Základy nehtů (5 lekcí)", "6 500 000 VND", "360 min"],
              ["Pokročilý nehtový design", "3 500 000 VND", "300 min"],
              ["Kurz gelového prodlužování", "5 000 000 VND", "360 min"],
              ["Klasické prodloužení řas", "5 500 000 VND", "360 min"],
              ["Pokročilé objemové řasy", "4 500 000 VND", "300 min"],
              ["Kurz kosmetického ošetření pleti", "5 000 000 VND", "360 min"],
              ["Otevřete si vlastní salon", "2 000 000 VND", "180 min"],
              ["Zkušební lekce", "100 000 VND", "120 min"],
            ],
          },
        },
        { img: { ...img("khoa-hoc-nail-noi-mi-va-gia"), alt: "Seznam kurzů nehtů Bella Beauty Academy: základy nehtů v 5 lekcích za 6 500 000 VND, pokročilý nehtový design a kurz gelu", caption: "Skupina kurzů nehtů." } },
        {
          ul: [
            "Do názvu kurzu napište **počet lekcí**, například „Základy nehtů (5 lekcí)“. Délka služby je délka jedné lekce v kalendáři.",
            "V krátkém popisu uveďte, **co studenti po kurzu zvládnou**.",
            "U pokročilých kurzů napište, **pro koho jsou**, například pro ty, kdo už dělají klasické řasy.",
            "Krátký kurz o podnikání, například „Otevřete si vlastní salon“, ukazuje studentům, kam výuka vede.",
          ],
        },
        { img: { ...img("buoi-hoc-thu-va-khoa-kinh-doanh"), alt: "Seznam kurzů Bella s kurzem o podnikání za 2 000 000 VND, zkušební lekcí za 100 000 VND a polem se storno podmínkami", caption: "Zkušební lekce za 100 000 VND a storno podmínky." } },
        { p: "Pod ceníkem je pole se storno podmínkami. Bella umožňuje studentům přejít na jiný kurz zdarma, pokud to škole oznámí tři dny předem. Napište tam vlastní pravidlo, protože se studenti na ně před zaplacením často ptají." },
      ],
    },
    {
      id: "zkusebni-lekce-a-vstupni-testy-prvni-krok-studenta",
      title: "Zkušební lekce a vstupní testy: první krok studenta",
      blocks: [
        { p: "Málokdo zaplatí 6 milionů dongů za kurz, dokud nepozná lektora. Proto mají obě šablony malou službu na začátek:" },
        {
          ul: [
            "Bella má **zkušební lekci** za 100 000 VND: dvě hodiny praxe, při které zjistíte, jestli vám řemeslo sedí.",
            "Lingo Bridge má skupinu pro poradenství a testování se **vstupním testem** (psaní a mluvení) a **konzultací studijního plánu**, obojí zdarma a po 30 minutách.",
          ],
        },
        { img: { ...img("kiem-tra-trinh-do-mien-phi"), alt: "Služby Lingo Bridge pro poradenství a testování s vstupním testem zdarma a konzultací studijního plánu zdarma, každá 30 minut", caption: "Vstupní test a konzultace zdarma." } },
        { p: "Studenti si je rezervují jako termín v salonu: vyberou službu, klepnou na **„Continue“**, zvolí osobu nebo **„Kterýkoli dostupný zaměstnanec“**, vyberou den a čas a klepnou na **„Potvrdit rezervaci“**. Vy dostanete rezervaci s telefonním číslem a e-mailem. Po testu znáte jejich úroveň a můžete je pozvat do správného kurzu." },
        { note: "Bezplatným schůzkám dejte pevnou délku a jmenovanou osobu, například Thu Ha, studijní poradkyni v Lingo Bridge. Studenti, kteří vědí, s kým se setkají, chodí na schůzky spolehlivěji, a pomáhají i připomínací e-maily 24 hodin a 2 hodiny předem.", kind: "tip", title: "Bezplatné schůzky berte vážně" },
      ],
    },
    {
      id: "male-skupinove-kurzy-a-individualni-lekce",
      title: "Malé skupinové kurzy a individuální lekce",
      blocks: [
        { p: "Lingo Bridge účtuje lekce po jednotlivých hodinách:" },
        {
          table: {
            head: ["Lekce", "Cena", "Délka"],
            rows: [
              ["Malý skupinový kurz (až 8 studentů)", "250 000 VND", "90 min"],
              ["Individuální lekce", "450 000 VND", "60 min"],
              ["Angličtina pro děti (5 až 10 let)", "200 000 VND", "60 min"],
              ["Online lekce", "350 000 VND", "60 min"],
              ["Konverzační klub", "100 000 VND", "60 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-lop-nhom-va-hoc-1-kem-1"), alt: "Ceník Lingo Bridge s malým skupinovým kurzem za 250 000 VND na 90 minut, individuální lekcí za 450 000 VND a angličtinou pro děti", caption: "Malé skupinové kurzy a individuální lekce." } },
        { p: "Individuální a online lekce nechte rezervovat u konkrétního lektora. Student si vybere Mai Anh (IELTS 8,5) nebo Jamese (rodilý mluvčí) a pak volný čas v kalendáři daného lektora. Lektory přidejte v části **Personál** s fotkou, jménem, titulem a vyučovacími hodinami." },
        { img: { ...img("chon-giang-vien-dat-khoa-hoc"), alt: "Krok rezervace základního kurzu nehtů za 6 500 000 VND s výběrem „Kterýkoli dostupný zaměstnanec“ nebo lektorky Le Ha Na", caption: "Vyberte lektora, pak den." } },
        { p: "V Belle je každý kurz propojený s lektory, kteří ho učí. U kurzu nehtů se zobrazí jen hlavní lektorka nehtů a u kurzů řas lektorka řas, takže si studenti nemohou vybrat špatnou osobu." },
        { p: "Všimněte si, že v obou šablonách se malý skupinový kurz rezervuje stále běžným způsobem. „Až 8 studentů“ je jen popis a místa nikdo nepočítá. Pokud chcete skutečný limit, zapněte Group classes podle popisu níže." },
      ],
    },
    {
      id: "kurzy-podle-rozvrhu-zapnete-group-classes-a-omezte-pocet-mis",
      title: "Kurzy podle rozvrhu: zapněte Group classes a omezte počet míst",
      blocks: [
        { p: "Večerní konverzační kurz v úterý a ve čtvrtek pro 8 lidí nebo sobotní kurz nehtů pro 6 by měl používat **Group classes**:" },
        {
          ol: [
            "Otevřete **Nastavení**, část **„Booking & policies“**, najděte **„Extra features“** a zapněte **„Group classes“**.",
            "V nabídce správy otevřete **„Group classes“**. U každé služby, kterou učíte jako kurz, zaškrtněte **„Group class“**.",
            "Zadejte **„Places per session“**, například 8.",
            "V části **„Weekly schedule“** klepněte u každé lekce na **„Add a class time“**: den, čas a lektor. Pak klepněte na **„Uložit“**.",
          ],
        },
        { p: "Studenti, kteří kurz otevřou, uvidí **„Choose a session“** s lekcemi na dalších dva týdny a u každé počet volných míst, například **„5 places left“**. Zvolí počet **míst**, zadají své údaje a klepnou na **„Book my place“**. U kurzu může být i **„Pay at the class“**." },
        { p: "Plná lekce ukáže **„Full · Waitlist“** a studenti klepnou na **„Join the waitlist“**. Když někdo zruší účast, všichni čekající hned dostanou e-mail a místo získá ten, kdo si ho rezervuje první. V části Group classes vidíte, kolik lidí si každou lekci rezervovalo a kdo čeká." },
        { note: "Vstupní testy, konzultace a individuální lekce se dál rezervují u konkrétního lektora. Group classes jsou pro lekce s pevným časem a mnoha studenty. Oboje funguje vedle sebe na stejném webu.", kind: "tip", title: "Group classes nepotřebujete na všechno" },
        { p: "Rezervace kurzů funguje stejně jako v jógovém studiu. Další příklady najdete v návodu na [web pro posilovnu, jógu a fitness lekce](lesson:web-gym-yoga)." },
      ],
    },
    {
      id: "balicky-vice-lekci-nabidky-a-prodej-studijnich-materialu",
      title: "Balíčky více lekcí, nabídky a prodej studijních materiálů",
      blocks: [
        { p: "Jazykové školy často prodávají balíčky, například deset individuálních lekcí. Na webu vytvořte **dárkový poukaz s několika použitími**: propojte ho s individuální lekcí, nastavte procentní slevu, 10 použití a platnost 90 dní. Student ho koupí online a dostane poukaz s QR kódem, který při každé lekci jednou naskenujete. Může ho koupit i rodič pro dítě." },
        {
          ul: [
            "**Nabídka** s odpočtem času pro nový nábor do kurzu, například sleva 10 % pro včasné přihlášení.",
            "**Slevový kód** pro studenty, kteří přivedou kamaráda, nebo pro skupiny, které se přihlásí společně.",
            "**Věrnostní karta** pro konverzační klub: po stanoveném počtu návštěv je jedna lekce zdarma.",
          ],
        },
        { p: "Obě šablony mají malý obchod. Lingo Bridge prodává studijní materiály, například knihy a kartičky, a kosmetická akademie může prodávat startovací sady. Nabídka obchodu se zobrazí, jen když máte produkty." },
        { img: { ...img("cua-hang-sach-hoc-tieng-anh"), alt: "Obchod na webu Lingo Bridge s kategorií studijních materiálů, knihami a kartičkami mezi tipy personálu", caption: "Knihy a studijní materiály prodávejte na stejném webu." } },
        { p: "Dárkové poukazy, nabídky, slevové kódy a obchod jsou popsány v návodu na [funkce šablony webu](lesson:web-tinh-nang). Pokud vedete krátké workshopy nebo focení, přečtěte si i návod na [web pro fotostudio, workshopy a poradenství](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Otevřete online přihlašování do své školy",
    lead: "Zabere to asi 30 až 45 minut.",
    supplies: ["Vaše kurzy, počet lekcí a ceny", "Jména, fotky a předměty lektorů", "Termíny zahájení kurzů nebo týdenní rozvrh lekcí"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte Bella Beauty Academy pro odborné vzdělávání nebo Lingo Bridge pro jazyky a klepněte na „Use this template“." },
      { name: "Upravte ceník", text: "Přejmenujte kurzy a doplňte počet lekcí, cenu, délku jedné lekce a co se studenti naučí." },
      { name: "Přidejte první krok", text: "Vytvořte levnou zkušební lekci nebo vstupní test zdarma a nasměrujte na něj hlavní tlačítko." },
      { name: "Přidejte lektory", text: "V části Personál přidejte fotku, jméno, titul a vyučovací hodiny a propojte každého lektora s jeho kurzy." },
      { name: "Zapněte Group classes pro kurzy s pevným rozvrhem", text: "Otevřete Nastavení, „Booking & policies“, „Extra features“ a zapněte „Group classes“. Zadejte počet míst a týdenní rozvrh." },
      { name: "Vytvořte balíček více lekcí", text: "Vytvořte dárkový poukaz s několika použitími pro danou službu, se slevou a dobou platnosti." },
    ],
  },
  faq: [
    { q: "Je web pro jazykovou školu nebo akademii zdarma?", a: "Ano. Web, rezervace i Group classes jsou zdarma. Nové weby dostanou 30 dní zkušební verze Pro." },
    { q: "Jak si studenti rezervují kurz s několika lekcemi?", a: "V obou šablonách si student rezervuje první lekci v kalendáři a délka služby je délka jedné lekce. Zbytek s ním dohodnete sami, nebo použijete Group classes s týdenním rozvrhem, aby si každou lekci rezervoval sám." },
    { q: "Co se stane, když je kurz plný?", a: "Se zapnutými Group classes se lekce zobrazí jako plná a studenti se mohou přihlásit do pořadníku. Když někdo zruší účast, čekající hned dostanou e-mail." },
    { q: "Jak prodat balíček 10 lekcí?", a: "Vytvořte dárkový poukaz s 10 použitími pro danou službu, s procentní slevou a dobou platnosti. Při každé lekci naskenujte QR kód na poukazu." },
    { q: "Může být vstupní test zdarma?", a: "Ano. Lingo Bridge má vstupní test zdarma a konzultaci studijního plánu zdarma. Studenti si přesto vyberou čas a zanechají telefonní číslo a e-mail." },
    { q: "Mohu na webu prodávat knihy nebo sady?", a: "Ano. Přidejte produkty do zásob a v nabídce webu se objeví obchod." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-gym-yoga", "web-studio"],
};

export default article;
