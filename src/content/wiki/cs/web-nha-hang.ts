import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nha-hang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-restaurace",
  lesson: "web-nha-hang",
  category: "website",
  title: "Web pro restauraci, kavárnu nebo karaoke bar: online rezervace stolu podle počtu hostů, menu, místnosti a balíčky na oslavy",
  metaTitle: "Web pro restaurace a kavárny s online rezervací stolu",
  metaDescription:
    "Jak vytvořit web pro restauraci, kavárnu nebo karaoke z hotové šablony: hosté rezervují stůl podle počtu osob a času, velké skupiny pošlou žádost.",
  keyword: "web pro restaurace",
  keywords: [
    "rezervační systém pro restaurace",
    "online rezervace stolu",
    "web pro kavárnu",
    "rezervace karaoke místnosti online",
    "šablona webu pro restauraci",
    "rezervace stolů na vlastním webu",
  ],
  excerpt: "Šablona Olive & Ember Bistro pro restaurace a kavárny a šablona Echo Lounge pro karaoke. Jak nastavit typy stolů, nejvyšší počet hostů najednou, velké skupiny, které potvrzujete sami, degustační menu, karaoke místnosti a balíčky na narozeniny.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-nha-hang-olive-ember-bistro", 1200, 675),
    alt: "Úvodní stránka webu restaurace Olive and Ember Bistro na notebooku v teplých hnědých tónech s fotkami jídel a tlačítkem pro rezervaci stolu",
  },
  takeaways: [
    "Šablona **Olive & Ember Bistro** je pro restaurace, bistra a kavárny. Šablona **Echo Lounge Karaoke** je pro karaoke, lounge a bary.",
    "Hosté **rezervují stůl podle počtu osob**: vyberou typ stolu, počet hostů, datum a pak volný čas. Časy jsou po 30 minutách v rámci vaší otevírací doby.",
    "Každý typ stolu má **nejvyšší počet hostů najednou** a **největší skupinu, která rezervuje online přímo**. Větší skupiny pošlou žádost a vy ji potvrdíte.",
    "Rezervace stolů nechte **za cenu 0**. U degustačního menu nebo balíčku na oslavu přidejte cenu a hosté uvidí celkovou částku, než rezervaci potvrdí.",
    "Karaoke má ceník **místností po hodinách** a **balíčky na narozeninové oslavy** a hosté si místnost rezervují stejně jako termín.",
  ],
  intro: [
    "Web pro restaurace s online rezervací stolu rozhoduje o tom, jestli lidé, kteří jdou na večeři nebo se scházejí s přáteli, ještě před odchodem z domu vědí, že na ně čeká stůl. Pokud zavolají v nejrušnější hodině a nikdo to nezvedne, prostě půjdou jinam. Web s online rezervací přijímá rezervace i tehdy, když nestíháte, a dopředu vám řekne, kolik hostů dnes večer přijde, takže se můžete připravit.",
    "Návod používá dvě šablony z knihovny [šablon webu](/website) VaraaAi: Olive & Ember Bistro v Hanoji a Echo Lounge Karaoke v Ho Či Minově Městě. Ceny v ukázkách jsou ve vietnamských dongech (VND), nahraďte je vlastními. Pokud ještě nemáte web, nejdřív si přečtěte návod, jak [vybrat šablonu webu zdarma](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-restaurace-kavarna-nebo-karaoke",
      title: "Vyberte šablonu: restaurace, kavárna nebo karaoke",
      blocks: [
        { p: "Šablona **Olive & Ember Bistro** má hřejivou úvodní stránku s velkým nadpisem, tlačítkem **„Book“** a vaší otevírací dobou hned nahoře. Hodí se pro kavárny, rodinné restaurace, hot pot i grilovací podniky. Stačí změnit fotky, text a typy stolů." },
        { img: { ...img("trang-chu-website-nha-hang"), alt: "Úvodní stránka restaurace Olive and Ember Bistro v telefonu s nadpisem o sezonním jídle a teplých večerech a tlačítkem pro rezervaci stolu", caption: "Šablona Olive & Ember Bistro pro restaurace a kavárny." } },
        { p: "Šablona **Echo Lounge Karaoke** má tmavé pozadí, neonově růžové akcenty a tlačítko pro rezervaci místnosti. Hodí se pro karaoke bary, lounge, koktejlové bary i podniky s živou hudbou." },
        { img: { ...img("trang-chu-website-karaoke"), alt: "Úvodní stránka karaoke Echo Lounge s tmavým pozadím, velkým nadpisem, že dnes večer jste zpěvákem, a růžovým tlačítkem pro rezervaci místnosti", caption: "Šablona Echo Lounge Karaoke." } },
      ],
    },
    {
      id: "typy-stolu-kazdy-je-sluzbou-rezervace-stolu",
      title: "Typy stolů: každý je službou rezervace stolu",
      blocks: [
        { p: "V šabloně pro restauraci má skupina **„Table bookings“** tři typy stolů. Každý typ je služba se zapnutou **rezervací stolů** a má tři důležitá čísla:" },
        {
          table: {
            head: ["Typ stolu", "Nejvyšší počet hostů najednou", "Největší skupina rezervující online", "Stůl obsazen"],
            rows: [
              ["Stůl pro 2 až 4", "40", "4", "120 min"],
              ["Velký stůl (5 až 10)", "20", "10", "150 min"],
              ["Stůl na střeše", "16", "6", "120 min"],
            ],
          },
        },
        { img: { ...img("chon-loai-ban-dat-ban-online"), alt: "Stránka rezervace restaurace se skupinou rezervace stolů se stolem pro 2 až 4, velkým stolem pro 5 až 10 a stolem na střeše, vše zdarma, s tlačítkem Book", caption: "Hosté nejdřív vyberou typ stolu." } },
        {
          ul: [
            "**Nejvyšší počet hostů najednou**: celkový počet hostů, které tento typ stolu pojme současně. Pokud má střecha 16 míst, zadejte 16.",
            "**Největší skupina rezervující online přímo**: větší skupina nemůže rezervovat hned a místo toho pošle žádost.",
            "**Stůl obsazen**: za jak dlouho se stůl uvolní pro další hosty. To je délka služby.",
          ],
        },
        { p: "Tato čísla nastavíte na stránce správy v části **„Table bookings“**. Pokud ji v nabídce nevidíte, otevřete **Nastavení**, část **„Booking & policies“**, **„Extra features“** a zapněte **„Table bookings“**." },
        { note: "Cenu rezervace stolu nechte na 0, pokud nevybíráte platbu předem. Hosté rezervují mnohem ochotněji, když vidí, že rezervace stolu je zdarma.", kind: "tip", title: "Rezervace stolu zdarma" },
      ],
    },
    {
      id: "jak-hoste-rezervuji-stul",
      title: "Jak hosté rezervují stůl",
      blocks: [
        { p: "Hosté vyberou typ stolu a klepnou na **„Continue“**. Další obrazovka má tři části:" },
        {
          ol: [
            "**„Guests“**: klepněte na 1, 2, 3, 4 a tak dále, až po největší skupinu, která může rezervovat online. Tlačítko **„Larger group“** je pro skupiny nad tento počet.",
            "**„Date“**: Today, Tomorrow nebo pozdější den.",
            "**„Time“**: časy, ve kterých je pro tuto skupinu ještě místo, po 30 minutách v rámci vaší otevírací doby. Časy, které jsou už plné, se nezobrazí.",
          ],
        },
        { img: { ...img("chon-so-nguoi-ngay-gio-dat-ban"), alt: "Krok rezervace stolu pro 2 až 4 s vybranými 2 hosty, sobotou 12. prosince a volnými časy od 10:30 do 18:00", caption: "Vyberte počet hostů, datum a pak čas." } },
        { p: "Nakonec host zadá jméno, e-mail, telefon a poznámku, například **zvláštní příležitost, dětská židlička nebo alergie**. Současně se vytvoří účet VaraaAi, aby mohl rezervaci později vidět a zrušit. Potvrzovací e-mail dostane hned." },
        { p: "Větší skupina se odešle jako **žádost** a host uvidí zprávu, že restaurace brzy potvrdí. Vy otevřete **„Table bookings“**, najdete žádost označenou **„Awaiting confirmation“** a klepnete na **„Confirm“** nebo **„Decline“**. Po potvrzení stolu host dostane e-mail." },
        { note: "Dva hosté mohou klepnout na poslední volný čas ve stejný okamžik. Pokud se právě zaplnil, druhý host bude vyzván, aby si vybral jiný čas. Nikdy nepřijmete víc hostů, než je číslo, které jste nastavili.", kind: "info", title: "Žádné přeplnění" },
      ],
    },
    {
      id: "degustacni-menu-akce-a-sledovani-kdo-prisel",
      title: "Degustační menu, akce a sledování, kdo přišel",
      blocks: [
        { p: "Skupina **„Menus & events“** v šabloně má **degustační menu šéfkuchaře** za 1 290 000 VND na osobu v ukázce: sedm chodů, 180 minut, až 12 hostů najednou. Hosté ho rezervují stejně jako stůl a před potvrzením vidí celkovou částku za svou skupinu." },
        { img: { ...img("thuc-don-nem-thu-va-dat-ban"), alt: "Stránka služeb restaurace s volnými typy stolů a nadpisem druhé skupiny Menus and events", caption: "Stoly zdarma a menu s cenou na stejné stránce." } },
        { p: "Stejným způsobem můžete přidat další akce: večer s živou hudbou, víkendový brunch bufet nebo slavnostní menu. Každá akce je služba rezervace stolu s vlastní cenou." },
        { p: "V části **„Table bookings“** na stránce správy vidíte rezervace dne a celkový počet hostů a každou můžete označit **„Arrived“**, **„No-show“** nebo **„Cancelled“**. Chcete-li ukázat menu předem, přidejte jídla na stránku **„Shop“**, pokud nabízíte jídlo s sebou, nebo zveřejněte fotky menu v **„News“** a na své **Fanouškovské stránce**." },
      ],
    },
    {
      id: "karaoke-a-lounge-mistnosti-po-hodinach-a-balicky-na-oslavy",
      title: "Karaoke a lounge: místnosti po hodinách a balíčky na oslavy",
      blocks: [
        { p: "Šablona Echo Lounge má dvě skupiny. **Karaoke místnosti**: standardní místnost na 2 hodiny za 400 000 VND až pro 6 osob, VIP místnost na 2 hodiny za 900 000 VND až pro 15 osob a balíček na narozeninovou oslavu za 2 500 000 VND na 180 minut s VIP místností, dortem a výzdobou. **Lounge & bar**: rezervace stolu v lounge, ochutnávka koktejlů a stoly na akustický večer." },
        { img: { ...img("bang-gia-phong-karaoke"), alt: "Ceník karaoke místností se standardní místností na 2 hodiny za 400 000 VND, VIP místností na 2 hodiny za 900 000 VND a narozeninovým balíčkem za 2 500 000 VND", caption: "Ceny karaoke místností a balíček na oslavu." } },
        { p: "Hosté vyberou místnost, datum a čas stejně jako při rezervaci jakéhokoli jiného termínu. V popisu každé místnosti uveďte, pro kolik lidí je, a co cena zahrnuje. U narozeninového balíčku vypište, co zajistíte vy a co si hosté mohou přinést sami." },
        { p: "Vytvořte **nabídky** pro klidnější hodiny, například všední odpoledne. Každá nabídka má odpočet času a vlastní odkaz, který lze poslat dřívějším hostům. Viz návod na [funkce šablony webu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Web pro restaurace: otevřete online rezervaci stolů",
    lead: "Zabere to asi 20 minut.",
    supplies: ["Počet míst v každé části podniku", "Vaše otevírací doba", "Fotky vašeho jídla a prostoru"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte Olive & Ember Bistro (nebo Echo Lounge pro karaoke) a klepněte na „Use this template“." },
      { name: "Zapněte rezervace stolů", text: "Otevřete Nastavení, část „Booking & policies“, „Extra features“ a zapněte „Table bookings“, pokud ještě není zapnuto." },
      { name: "Nastavte typy stolů", text: "Každá část podniku je jeden typ stolu. Zadejte nejvyšší počet hostů najednou, největší skupinu rezervující online a jak dlouho je stůl obsazen." },
      { name: "Zadejte otevírací dobu", text: "Časy rezervace se zobrazují jen v rámci vaší otevírací doby, po 30 minutách." },
      { name: "Nahraďte fotky a texty", text: "Změňte fotky jídla a interiéru a napište úvod, který jmenuje vaše části podniku." },
      { name: "Vyzkoušejte rezervaci", text: "Z jiného telefonu si rezervujte stůl pro 2 a pak to zkontrolujte v části Table bookings." },
    ],
  },
  faq: [
    { q: "Je web pro restauraci zdarma?", a: "Ano. Web i online rezervace stolů jsou zdarma. Nové weby dostanou 30 dní zkušební verze Pro." },
    { q: "Co když chce rezervovat skupina 15 lidí?", a: "Pokud je skupina větší než největší, kterou povolíte online, host klepne na „Larger group“ a pošle žádost. Vy ji potvrdíte nebo zamítnete v části Table bookings." },
    { q: "Mohu skončit s víc hosty, než mám míst?", a: "Ne. Každý časový úsek přijme nejvýše tolik hostů najednou, kolik jste u daného typu stolu nastavili." },
    { q: "Funguje to pro kavárnu?", a: "Ano. Použijte šablonu Olive & Ember, přejmenujte typy stolů a změňte fotky podle své kavárny." },
    { q: "Musí hosté při rezervaci stolu platit?", a: "Ne, pokud necháte cenu na 0. U menu nebo balíčku na oslavu s cenou hosté vidí celkovou částku, než rezervaci potvrdí." },
    { q: "Mohou hosté svou rezervaci zrušit?", a: "Ano. Hosté při rezervaci získají účet VaraaAi, kde mohou svou rezervaci vidět a zrušit." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
