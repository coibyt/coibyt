import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-san-the-thao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "rezervace-kurtu-online-web-pro-sportoviste",
  lesson: "web-san-the-thao",
  category: "website",
  title: "Rezervace kurtu online: web pro badminton, pickleball, padel a golfový simulátor, kde si hráči vyberou čas a kurt a rezervují několik hodin v řadě",
  metaTitle: "Rezervace kurtu online: web pro badminton a padel",
  metaDescription:
    "Jak ze šablony vytvořit web s rezervací kurtů pro badminton, pickleball nebo padel: přidejte každý kurt a hráči si zvolí délku, čas a volný kurt.",
  keyword: "rezervace kurtu",
  keywords: [
    "rezervace badmintonových kurtů online",
    "rezervace pickleball kurtu",
    "rezervační systém pro sportoviště",
    "web padelového klubu",
    "rezervace golfového simulátoru",
    "kalendář volných kurtů",
  ],
  excerpt: "Šablona Smash Point Courts pro badminton, pickleball a padel a šablona Fairway Golf & Padel pro golfové simulátory. Jak přidat každý kurt, zapnout „Book by court/room“ a umožnit hráčům rezervovat 1 až 4 hodiny v řadě na přesně tom kurtu, který chtějí.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-san-the-thao-smash-point", 1200, 675),
    alt: "Úvodní stránka webu Smash Point Courts na notebooku s tmavým pozadím, fotografií krytého kurtu a limetkově zeleným tlačítkem pro rezervaci",
  },
  takeaways: [
    "Šablonu **Smash Point Courts** použijte pro badminton, pickleball a padel a šablonu **Fairway Golf & Padel** pro boxy golfových simulátorů a golfové lekce.",
    "Každý kurt je samostatné místo v části **„Courts & rooms“**, například Badminton 1 a Badminton 2. Kurt přijímá **jednu rezervaci najednou**.",
    "Hráči zvolí **„Duration“** (1 až 4 sloty v řadě), **„Date“**, **„Start time“** a potom **kurt**. U každého času se zobrazuje, kolik kurtů je ještě volných.",
    "Cena na webu je **cena jednoho slotu**. Hráči vidí celkovou částku hned, jakmile vyberou 2, 3 nebo 4 hodiny.",
    "Společenské místnosti, zasedací místnosti a boxy golfových simulátorů se pronajímají po hodinách úplně stejným způsobem jako kurty.",
  ],
  intro: [
    "Hráči badmintonu a pickleballu se obvykle nejdřív domluví na hře ve skupinovém chatu a teprve potom hledají kurt. Pokud musejí volat a ptát se, jestli je v sobotu večer něco volné, často si raději vyberou sportoviště, které má web s rezervací kurtu. Web s živým kalendářem volných kurtů jim umožní zvolit si čas i kurt samostatně a vy přestanete vést papírovou knihu a řešit dvojí rezervace.",
    "Tento návod používá dvě šablony z knihovny [šablon webu](/website) VaraaAi: Smash Point Courts v Ho Či Minově Městě a Fairway Golf & Padel v Hanoji. Ceny v šablonách jsou ukázkové a jsou uvedené ve vietnamských dongech (VND), takže je nahraďte svými. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-pro-sve-kurty",
      title: "Vyberte šablonu pro své kurty",
      blocks: [
        { p: "**Smash Point Courts** má tmavé pozadí, limetkově zelené akcenty, velký nadpis o tom, že váš kurt je připravený, a velké tlačítko pro rezervaci. Hodí se pro badminton, pickleball, padel, tenis, stolní tenis i pětkové fotbalové hřiště." },
        { img: { ...img("trang-chu-website-san-cau-long-pickleball"), alt: "Úvodní stránka Smash Point Courts na telefonu se štítky Badminton, Pickleball a Padel, nadpisem o připraveném kurtu a tlačítkem pro rezervaci", caption: "Šablona Smash Point Courts." } },
        { p: "**Fairway Golf & Padel** je světlejší a klidnější. Hodí se pro místa s golfovými simulátory, golfový trénink a padelové kluby, které nabízejí také lekce s trenérem." },
        { img: { ...img("trang-chu-website-golf-padel"), alt: "Úvodní stránka Fairway Golf and Padel s nadpisem o tom, že zahrajete nejlépe za každého počasí, a fotografií boxu golfového simulátoru", caption: "Šablona Fairway Golf & Padel." } },
      ],
    },
    {
      id: "pridejte-kazdy-kurt-a-zapnete-book-by-court-room",
      title: "Přidejte každý kurt a zapněte „Book by court/room“",
      blocks: [
        { p: "Šablona Smash Point má 6 kurtů a 1 společenskou místnost. Ceník je rozdělen do dvou skupin:" },
        {
          table: {
            head: ["Služba", "Cena za slot", "Jeden slot", "Lze rezervovat na"],
            rows: [
              ["Badmintonový kurt · 1 hodina", "120 000 VND", "60 min", "Badminton 1, 2, 3"],
              ["Pickleballový kurt · 1 hodina", "180 000 VND", "60 min", "Pickleball 1, 2"],
              ["Padelový kurt · 90 minut", "400 000 VND", "90 min", "Padel 1"],
              ["Společenská místnost · 2 hodiny", "500 000 VND", "120 min", "Společenská místnost"],
            ],
          },
        },
        { img: { ...img("chon-loai-san-dat-online"), alt: "Rezervační stránka Smash Point Courts se skupinou Courts, v níž je badmintonový kurt za 120 000 VND, pickleballový kurt za 180 000 VND a padelový kurt za 400 000 VND", caption: "Hráči nejdřív vyberou typ kurtu." } },
        {
          ol: [
            "Přejděte do části **„Nastavení“**, otevřete **„Booking & policies“**, najděte **„Extra features“** a zapněte **„Courts & rooms“**.",
            "V menu administrace otevřete **„Courts & rooms“**. V části **„Your courts / rooms“** napište název každého kurtu, například „Kurt 1“, zvolte **„Court“** nebo **„Room“** a klepněte na **„Add“**.",
            "V části **„Služby“** zapněte u každé služby pronájmu kurtu volbu **„Book by court/room“**.",
            "Zkontrolujte **„One slot“** (třeba 60 minut) a zaškrtněte kurty u **„Bookable on:“**. Poté klepněte na **„Uložit“**.",
          ],
        },
        { note: "Pokud se kurt opravuje nebo je na čas zavřený, klepněte na **„Hide“**. Hráči ho nemohou rezervovat, dokud znovu neklepnete na **„Show“**.", kind: "tip", title: "Dočasné uzavření jednoho kurtu" },
      ],
    },
    {
      id: "jak-hraci-rezervuji-kurt",
      title: "Jak hráči rezervují kurt",
      blocks: [
        {
          ol: [
            "**„Duration“**: 1 h, 2 h, 3 h nebo 4 h. Každé tlačítko ukazuje celkovou cenu, například 360 000 VND za 2 hodiny pickleballu.",
            "**„Date“**: **„Dnes“**, **„Tomorrow“** nebo pozdější den.",
            "**„Start time“**: časy po 30 minutách. U každého se zobrazuje, kolik kurtů je volných, například **„2 free“**.",
            "**„Choose a court / room“**: konkrétní kurt, nebo **„Any free one“**.",
            "Zadají jméno, e-mail a telefon a klepnou na **„Rezervovat nyní“**. Celková částka je označena **„Total · pay on site“**.",
          ],
        },
        { img: { ...img("chon-thoi-luong-gio-va-san"), alt: "Krok rezervace pickleballu s délkou 1 hodina za 180 000 VND, sobotou 12. prosince jako datem a začátky od 5:30, u každého jsou volné 2 kurty", caption: "Zvolte délku, datum a potom čas začátku." } },
        { p: "Rezervace projde jen tehdy, pokud je kurt volný po **celou** dobu, kterou hráč zvolil. Když dva lidé klepnou na stejný kurt ve stejnou chvíli, druhý je vyzván, aby zvolil jiný čas nebo kurt, takže kurt nikdy nebude rezervovaný dvakrát." },
        { p: "Po rezervaci hráč dostane potvrzovací e-mail a zároveň se mu vytvoří účet VaraaAi, aby mohl rezervaci později zobrazit nebo zrušit. Skupiny kamarádů často mění plány na poslední chvíli, proto v části **„Nastavení“**, **„Booking & policies“** nastavte lhůtu pro zrušení a pravidla zrušení, například „zrušte nejpozději 6 hodin předem, potom nám prosím zavolejte“. Pravidla se zobrazují na stránce Služby vašeho webu." },
        { p: "U každého typu kurtu popište to, na co se hráči vždy ptají: dřevěná podlaha nebo sportovní povrch, zda si lze půjčit rakety a míčky, šatny a parkování. Skutečná fotografie vašich kurtů s rozsvícenými světly večer přesvědčí víc než fotka z fotobanky." },
        { p: "V části **„Courts & rooms“** zobrazí pohled **„Schedule by court“** každý kurt na daný den: které hodiny jsou obsazené, kdo je rezervoval a které kurty jsou **„Free all day“**." },
      ],
    },
    {
      id: "golfove-simulatory-lekce-a-jak-si-udrzet-hrace",
      title: "Golfové simulátory, lekce a jak si udržet hráče",
      blocks: [
        { p: "Šablona Fairway má **box golfového simulátoru** za 600 000 VND za hodinu pro až 4 lidi, **golfové lekce s trenérem PGA** za 900 000 VND a **kurz golfu pro začátečníky** za 1 200 000 VND. Box simulátoru se pronajímá po hodinách jako kurt. Lekce s trenérem se rezervují u trenéra stejně jako běžná schůzka." },
        { img: { ...img("bang-gia-golf-3d-padel"), alt: "Ceník Fairway Golf s boxem golfového simulátoru za 600 000 VND, golfovými lekcemi s trenérem PGA za 900 000 VND a kurzem golfu pro začátečníky za 1 200 000 VND", caption: "Pronájem boxu a trénink na jednom webu." } },
        {
          ul: [
            "U skupinových tréninků padelu nebo badmintonu podle pevného rozvrhu zapněte **„Group classes“** a omezte počet míst. Viz návod k [webu pro posilovny a jógu](lesson:web-gym-yoga).",
            "**Balíček 10 hodin na kurtu** prodávejte jako dárkový poukaz s více použitími, například pro skupiny, které hrají každý týden.",
            "Vytvořte **nabídku mimo špičku**, například slevu 30 % na kurty o polední pauze ve všední dny, s odpočítáváním času.",
          ],
        },
        { p: "Jak nastavit dárkové poukazy a akční nabídky, vysvětluje návod k [funkcím šablony webu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Zprovozněte online rezervaci kurtů",
    lead: "Zabere to asi 20 minut.",
    supplies: ["Názvy a počet vašich kurtů", "Cenu pronájmu za hodinu", "Vaši otevírací dobu"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte Smash Point Courts nebo Fairway Golf & Padel a klepněte na Use this template." },
      { name: "Zapněte Courts & rooms", text: "Přejděte do Nastavení, Booking & policies, Extra features a zapněte Courts & rooms." },
      { name: "Přidejte každý kurt", text: "V části Courts & rooms přidejte Kurt 1, Kurt 2 a tak dále, případně i místnosti, které pronajímáte." },
      { name: "Propojte služby s kurty", text: "Zapněte u každé služby pronájmu kurtu Book by court/room, zkontrolujte délku jednoho slotu a zaškrtněte kurty." },
      { name: "Zadejte otevírací dobu", text: "Časy začátku se zobrazují jen v rámci vaší otevírací doby." },
      { name: "Vyzkoušejte testovací rezervaci", text: "Z jiného telefonu zarezervujte kurt na 2 hodiny a zkontrolujte ho v Schedule by court." },
    ],
  },
  faq: [
    { q: "Je web s rezervací kurtu zdarma?", a: "Ano. Web i online rezervace kurtů jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Mohou dva lidé rezervovat stejný kurt ve stejnou dobu?", a: "Ne. Každý kurt přijímá jednu rezervaci najednou. Druhý člověk je vyzván, aby zvolil jiný čas nebo kurt." },
    { q: "Mohou hráči rezervovat 2 hodiny v řadě?", a: "Ano. Mohou rezervovat 1 až 4 sloty v řadě a celkovou částku vidí hned." },
    { q: "Musejí hráči platit předem?", a: "Ne. Celková částka je označena jako platba na místě." },
    { q: "Co dělat, když se kurt opravuje?", a: "Klepněte u daného kurtu v části Courts & rooms na Hide. Hráči ho nemohou rezervovat, dokud neklepnete na Show." },
    { q: "Mohu pronajímat zasedací nebo společenskou místnost?", a: "Ano. Přidejte ji s typem Room a propojte ji se službou pronájmu místnosti stejně jako kurt." },
  ],
  related: ["web-chon-mau", "web-gym-yoga", "web-tinh-nang"],
};

export default article;
