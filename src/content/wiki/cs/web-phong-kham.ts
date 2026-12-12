import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-phong-kham/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "rezervacni-system-pro-ordinace",
  lesson: "web-phong-kham",
  category: "website",
  title: "Rezervační systém pro ordinace: web kliniky, zubaře, dermatologie nebo fyzioterapie s jasnými cenami, výběrem lékaře a online objednáním",
  metaTitle: "Rezervační systém pro ordinace: web kliniky a zubaře",
  metaDescription:
    "Jak z hotové šablony vytvořit web kliniky, zubní ordinace, dermatologie nebo fyzioterapie: ceny podle oboru, profily lékařů a online objednání pacientů.",
  keyword: "rezervační systém pro ordinace",
  keywords: [
    "web zubní ordinace",
    "objednání k lékaři online",
    "šablona webu pro kliniku",
    "objednávkový systém pro ordinace",
    "web dermatologické kliniky",
    "web fyzioterapie",
  ],
  excerpt: "Čtyři šablony pro zdravotnictví: Bright Smile Dental (zubař), Nordlys Clinic (praktický lékař), Clarity Skin Clinic (dermatologie) a Motion Physio (fyzioterapie). Jak uspořádat obory, ukázat ceny návštěv, představit lékaře a přijímat objednávky online.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-nha-khoa-bright-smile-dental", 1200, 675),
    alt: "Úvodní stránka webu Bright Smile Dental v tyrkysové barvě na notebooku, s fotografií kliniky a tlačítkem pro objednání",
  },
  takeaways: [
    "K dispozici jsou čtyři šablony: **Bright Smile Dental** (zubař), **Nordlys Clinic** (praktický lékař), **Clarity Skin Clinic** (dermatologie) a **Motion Physio** (fyzioterapie).",
    "Služby seskupte podle **oboru** nebo **druhu ošetření** a každé návštěvě dejte cenu a délku, aby se termíny nikdy nepřekrývaly.",
    "Pacienti si **vyberou lékaře** nebo „Kterýkoli dostupný zaměstnanec“, potom datum a čas. U každého lékaře se zobrazují jen jeho volné termíny.",
    "U dlouhých ošetření, například implantátů nebo fazet, začněte **levnou konzultací** a samotné ošetření objednávejte až poté.",
    "Web představuje kliniku a přijímá objednávky. **Nevede** zdravotnickou dokumentaci, takže se v poznámce k rezervaci nikdy neptejte na příznaky ani na anamnézu.",
  ],
  intro: [
    "Pacienti většinou najdou ordinaci přes Google a chtějí hned tři odpovědi: kde se nachází, kolik návštěva stojí a jestli je dnes volný termín. Rezervační systém pro ordinace a web kliniky s jasnými cenami odpoví na všechno najednou a ušetří vaší recepci telefonáty, které se ptají jen na volné časy.",
    "Tento návod používá zdravotnické šablony z knihovny [šablon webu](/website) VaraaAi: Bright Smile Dental v Hanoji, Nordlys Clinic v Da Nangu a Clarity Skin Clinic s Motion Physio v Ho Či Minově Městě. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-pro-svou-kliniku",
      title: "Vyberte šablonu pro svou kliniku",
      blocks: [
        {
          table: {
            head: ["Šablona", "Vhodná pro", "Skupiny služeb"],
            rows: [
              ["Bright Smile Dental", "Zubaře a ortodontisty", "Prohlídky a čištění; Estetická stomatologie; Léčba a implantáty"],
              ["Nordlys Clinic", "Praktické lékaře a rodinné kliniky", "Běžné prohlídky; Specialisté"],
              ["Clarity Skin Clinic", "Dermatologii a lékařskou estetiku", "Konzultace; Laser a omlazení; Lékařská péče o pleť"],
              ["Motion Physio", "Fyzioterapii a rehabilitaci", "Fyzioterapie; Rehabilitace"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-nha-khoa"), alt: "Úvodní stránka Bright Smile Dental na telefonu s nadpisem o zdravých zubech a sebejistém úsměvu a tlačítkem pro objednání", caption: "Šablona Bright Smile Dental pro zubaře." } },
        { p: "Všechny čtyři šablony mají světlé barvy a přehledné uspořádání, takže klinika působí od první obrazovky čistě a důvěryhodně. Hlavní tlačítko nese text **„Book an appointment“** nebo **„Book a session“** místo nejasného „Book“, aby pacienti přesně věděli, co se stane, když na něj klepnou." },
        { img: { ...img("trang-chu-website-phong-kham"), alt: "Úvodní stránka Nordlys Clinic se štítky General Practice a Specialists, nadpisem o lékaři, když ho potřebujete, a tlačítkem pro objednání", caption: "Šablona Nordlys Clinic pro praktické lékaře." } },
      ],
    },
    {
      id: "ceny-seskupte-je-podle-oboru-a-uvedte-cenu-i-delku",
      title: "Ceny: seskupte je podle oboru a uveďte cenu i délku",
      blocks: [
        { p: "Mnoho pacientů se stydí zeptat, kolik návštěva stojí. Když je cena přímo na webu, objednávají se jistěji. Zubařská šablona obsahuje tyto ukázkové ceny, které změníte na své:" },
        {
          table: {
            head: ["Služba", "Cena", "Délka"],
            rows: [
              ["Běžná zubní prohlídka", "200 000 VND", "30 min"],
              ["Odstranění zubního kamene a leštění", "350 000 VND", "45 min"],
              ["Dětská zubní prohlídka", "150 000 VND", "30 min"],
              ["Bělení zubů v ordinaci", "2 500 000 VND", "75 min"],
              ["Konzultace k implantátu", "100 000 VND", "45 min"],
              ["Kontrola rovnátek", "300 000 VND", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nha-khoa"), alt: "Ceník zubní ordinace na telefonu s běžnou prohlídkou za 200 000 VND, odstraněním zubního kamene a leštěním za 350 000 VND a dětskou prohlídkou za 150 000 VND", caption: "Každá služba má fotografii, popis, cenu a délku." } },
        {
          ul: [
            "**Délka** je doba, po kterou je obsazené zubařské křeslo nebo ošetřovna. Když ji nastavíte správně, termíny se nebudou překrývat.",
            "Když cena závisí na pacientovi (implantáty, rovnátka, fazety), nabídněte místo toho levnou **konzultaci**. Podrobnou cenovou nabídku dá lékař po vyšetření.",
            "V popisu uveďte, co cena zahrnuje, například „RTG v ceně“ nebo „léky nejsou v ceně“.",
          ],
        },
        { p: "Praktická ordinace seskupuje služby podle **oboru**: ušní, nosní a krční, ženské zdraví, dětské zdraví, vyšetření očí. Každý obor je jedna služba, propojená s lékaři, kteří ji skutečně poskytují." },
        { img: { ...img("chuyen-khoa-phong-kham-tren-website"), alt: "Stránka služeb Nordlys Clinic s běžnou lékařskou prohlídkou za 200 000 VND, balíčkem zdravotní prohlídky za 1 200 000 VND a skupinou Specialists", caption: "Běžné prohlídky a návštěvy u specialistů." } },
      ],
    },
    {
      id: "predstavte-sve-lekare-a-nechte-pacienty-vybrat-si",
      title: "Představte své lékaře a nechte pacienty vybrat si",
      blocks: [
        { p: "Pacienti se rádi vracejí k lékaři, u kterého byli naposledy. Ve své administraci přidejte v části **„Personál“** každého lékaře s fotografií, titulem (například „MUDr. Tran Mai“), službami, které poskytuje, a pracovní dobou. Při rozhodování novému pacientovi pomůže i krátká věta o zkušenostech lékaře." },
        { img: { ...img("chon-bac-si-dat-lich-kham"), alt: "Objednání běžné zubní prohlídky v kroku Vybrat zaměstnance s volbami Kterýkoli dostupný zaměstnanec, Dr Tran Mai, Dr Minh Khoi a kalendářem na prosinec", caption: "Pacient nejdřív vybere lékaře, pak datum." } },
        {
          ol: [
            "Pacient zvolí službu a klepne na **„Continue“**.",
            "V kroku **„Vybrat zaměstnance“** vybere lékaře nebo **„Kterýkoli dostupný zaměstnanec“**.",
            "V kalendáři zvolí datum. Zobrazí se jen časy, kdy je daný lékař volný.",
            "Zadá jméno, telefonní číslo a e-mail a klepne na **„Potvrdit rezervaci“**. Pacient dostane potvrzovací e-mail a před návštěvou také připomenutí.",
          ],
        },
        { note: "Poznámky k rezervaci si nechte na praktické věci, například „potřebuji bezbariérový přístup“ nebo „přijdu s malým dítětem“. Nežádejte pacienty, aby na webu popisovali příznaky nebo zdravotní anamnézu. Na to se ptejte osobně při návštěvě.", kind: "warn", title: "Nežádejte na webu zdravotní údaje" },
      ],
    },
    {
      id: "dermatologie-a-fyzioterapie-kury-z-vice-sezeni",
      title: "Dermatologie a fyzioterapie: kúry z více sezení",
      blocks: [
        { p: "Šablona **Clarity Skin Clinic** má tři skupiny: **Konzultace** (konzultace s dermatologem o pleti za 300 000 VND, léčba akné, léčba pigmentových skvrn), **Laser a omlazení** (laserové tonizační ošetření, mikrojehličkování) a **Lékařská péče o pleť** (hydratační ošetření, následná péče). **Konzultaci s lékařem** dejte na první místo, aby noví pacienti věděli, kde začít." },
        { p: "Šablona **Motion Physio** odděluje **první návštěvu** (60 minut, 500 000 VND) od **kontrolních návštěv** (45 minut, 400 000 VND). První návštěva je delší, protože zahrnuje vstupní vyšetření. Přidejte služby jako sportovní zranění, rehabilitaci po operaci a nácvik rovnováhy pro seniory." },
        { img: { ...img("trang-chu-website-vat-ly-tri-lieu"), alt: "Úvodní stránka Motion Physio na tmavě modrém pozadí s nadpisem o návratu k tomu, co máte rádi, a tlačítkem Book a session", caption: "Šablona Motion Physio pro fyzioterapii." } },
        { p: "Kúru z více sezení můžete prodávat jako **dárkový poukaz** s víc použitími, například balíček 5 fyzioterapeutických sezení se slevou 10 %. Pacient ho koupí na webu a dostane kartu s QR kódem, který klinika při každé návštěvě jednou naskenuje. Jak to nastavit, najdete v návodu k [funkcím šablony webu](lesson:web-tinh-nang)." },
        { p: "Zapněte **čekací listinu**, aby se pacienti, kteří čekají, hned dozvěděli o uvolněném termínu, když někdo zruší návštěvu. V rušné ordinaci takto zaplníte spoustu volných míst, která by jinak zůstala nevyužitá." },
      ],
    },
  ],
  howTo: {
    title: "Začněte přijímat objednávky do ordinace online",
    lead: "Zabere to asi 30 minut.",
    supplies: ["Seznam služeb a cen návštěv", "Jména, fotografie a pracovní doba vašich lékařů", "Vaše otevírací doba"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte šablonu, která odpovídá vašemu oboru: zubař, praktický lékař, dermatologie nebo fyzioterapie, a klepněte na Use this template." },
      { name: "Upravte ceny", text: "U každé služby změňte název, cenu a délku. U ošetření s proměnlivou cenou nabídněte místo toho konzultaci." },
      { name: "Přidejte své lékaře", text: "Přejděte do části Personál a přidejte každého lékaře s fotografií, titulem, poskytovanými službami a směnami." },
      { name: "Zadejte otevírací dobu", text: "Online termíny se zobrazují jen v rámci vaší otevírací doby a směn jednotlivých lékařů." },
      { name: "Nahraďte fotografie a texty", text: "Použijte fotografie vlastní kliniky a týmu a napište úvod, ve kterém zmíníte své město." },
      { name: "Vyzkoušejte testovací rezervaci", text: "Objednejte se z jiného telefonu a zkontrolujte, že se rezervace objeví ve vaší administraci a že přijde potvrzovací e-mail." },
    ],
  },
  faq: [
    { q: "Je web kliniky zdarma?", a: "Ano. Web i online objednávání jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Mohu na webu vést zdravotní dokumentaci pacientů?", a: "Ne. Web slouží k představení kliniky a k přijímání objednávek. Zdravotní dokumentace patří do vlastního systému vaší kliniky." },
    { q: "Mohou si pacienti vybrat lékaře?", a: "Ano. Pacient vybere lékaře nebo „Kterýkoli dostupný zaměstnanec“ a zobrazí se jen volné termíny daného lékaře." },
    { q: "Jak uvést ceny implantátů nebo rovnátek, když je každý případ jiný?", a: "Uveďte levnou konzultaci. Podrobnou cenovou nabídku dá lékař po vyšetření." },
    { q: "Co když pacient návštěvu zruší?", a: "Pacienti mohou návštěvu zrušit z potvrzovacího e-mailu. Pokud je zapnutá čekací listina, čekající lidé se dozvědí, že se termín uvolnil." },
    { q: "Dostanou pacienti před návštěvou připomenutí?", a: "Ano. Pacient dostane potvrzovací e-mail při rezervaci a připomínací e-mail před návštěvou." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nha-hang"],
};

export default article;
