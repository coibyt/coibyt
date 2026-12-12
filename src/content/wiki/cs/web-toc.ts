import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-toc/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-kadernictvi-a-barbershopu-s-online-rezervaci",
  lesson: "web-toc",
  category: "website",
  title: "Web kadeřnictví a barbershopu: ceny střihů a barvení, kombinace služeb, výběr kadeřníka a online rezervace",
  metaTitle: "Web kadeřnictví a barbershopu s online rezervací",
  metaDescription:
    "Jak z hotové šablony vytvořit web kadeřnictví nebo barbershopu: ceny střihu, barvení a trvalé, kombinace střih plus vousy, váš tým a online rezervace.",
  keyword: "web kadeřnictví",
  keywords: [
    "web barbershopu",
    "ceník kadeřnictví online",
    "objednání na střih online",
    "šablona webu pro kadeřnictví",
    "web kadeřnictví s výběrem kadeřníka",
    "kombinace střih a úprava vousů",
  ],
  excerpt: "Dvě šablony pro vlasové podniky: Velvet Hair Atelier pro kadeřnictví a Iron & Oak Barbers pro barbershopy. Jak nastavit ceník, zadat časy barvení, vytvořit kombinace a představit kadeřníky, aby si klienti rezervovali správnou osobu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-salon-toc-velvet-hair-atelier", 1200, 675),
    alt: "Úvodní stránka webu kadeřnictví Velvet Hair Atelier na notebooku, s tmavým pozadím, zlatým písmem a kadeřnicí při práci",
  },
  takeaways: [
    "K dispozici jsou dvě šablony pro vlasy: **Velvet Hair Atelier** (kadeřnictví, barvení, narovnávání, líčení) a **Iron & Oak Barbers** (pánské střihy, vousy, holení).",
    "Vlasové služby se hodně liší délkou, od 20minutového zastřižení ofiny po 180minutový balayage. **Zadejte skutečnou délku**, aby se rezervace nikdy nepřekrývaly.",
    "Vytvořte **kombinace**, například střih plus úprava vousů nebo otec se synem, aby klienti rezervovali celý balíček najednou.",
    "Klienti kadeřnictví obvykle zůstávají u **jednoho kadeřníka**. Stránka About a fotografie kadeřníků jim pomáhají rezervovat správnou osobu.",
    "Ceny barvení a narovnávání závisejí na délce vlasů: uveďte **cenu od** a vysvětlete ji v popisu, aby nikoho nic nepřekvapilo.",
  ],
  intro: [
    "Lidé, kteří hledají kadeřnictví online, se obvykle ptají na tři věci: umí to tady styl, který chci, kolik to stojí a je volný dobrý kadeřník, když můžu přijít? Dobrý web kadeřnictví ukazuje vaše schopnosti na fotografiích, uvádí jasné ceny a nechá klienty vybrat si kadeřníka i čas. Jako majitel dostanete mnohem méně zpráv s dotazy na ceny a volné časy.",
    "Tento návod používá dvě šablony z knihovny [šablon webu](/website) VaraaAi: Velvet Hair Atelier v Da Nangu pro kadeřnictví a Iron & Oak Barbers v Hanoji pro barbershopy. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-kadernictvi-nebo-barbershop",
      title: "Vyberte šablonu: kadeřnictví, nebo barbershop",
      blocks: [
        { p: "Obě šablony se liší atmosférou a seznamem služeb. Vyberte tu, která je nejblíž vašim klientům, a budete muset měnit méně." },
        {
          table: {
            head: ["", "Velvet Hair Atelier", "Iron & Oak Barbers"],
            rows: [
              ["Vhodná pro", "Kadeřnictví a salony, které dělají i obočí, řasy a líčení", "Pánská kadeřnictví, barbershopy"],
              ["Barvy", "Tmavé pozadí, zlaté písmo, elegantní", "Tmavé pozadí, červenooranžová, výrazná"],
              ["Skupiny služeb", "Střih a styling; Narovnávání, barvení a líčení; Obočí a řasy", "Střihy; Vousy a holení; Kombinace"],
              ["Hlavní tlačítko", "Book now", "Book a chair"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-salon-toc"), alt: "Úvodní stránka kadeřnictví Velvet Hair Atelier na telefonu s nadpisem o krásných vlasech jako výpovědi a zlatým tlačítkem Book now", caption: "Šablona Velvet Hair Atelier pro kadeřnictví." } },
        { img: { ...img("trang-chu-website-barbershop"), alt: "Úvodní stránka barbershopu Iron and Oak Barbers s nadpisem o čistých, ostrých střizích a červenooranžovým tlačítkem Book a chair", caption: "Šablona Iron & Oak Barbers pro pánské vlasy." } },
        { p: "Barvy a písma můžete později změnit v části **„Website design“**, takže šablonu nevybírejte jen podle barev. Vyberte ji podle skupin služeb." },
      ],
    },
    {
      id: "ceny-strihu-barveni-a-trvale-spravna-cena-a-delka",
      title: "Ceny střihů, barvení a trvalé: správná cena a délka",
      blocks: [
        { p: "V šabloně Velvet stojí dámský střih se stylingem 250 000 VND na 60 minut, ofina a rychlé zastřižení 80 000 VND na 20 minut, módní barvení 750 000 VND na 120 minut a balayage s melírem 1 600 000 VND na 180 minut. Tato čísla změňte na své ceny v části **„Služby“** ve své administraci." },
        { img: { ...img("bang-gia-cat-nhuom-toc"), alt: "Ceník kadeřnictví na webu s dámským střihem a stylingem za 250 000 VND, pánským střihem za 150 000 VND a střihem ofiny za 80 000 VND, s délkami a tlačítkem Book", caption: "Skupina Cut & Style v šabloně Velvet." } },
        {
          ul: [
            "**Délka**: zadejte celý čas od chvíle, kdy klient usedne, do chvíle, kdy vstane, včetně mytí, čekání na působení barvy a foukané. Web podle tohoto čísla drží křeslo pro kadeřníka volné.",
            "**Ceny závislé na vlasech**: zadejte nejnižší cenu a do popisu napište „Cena pro vlasy po ramena, delší vlasy se nacení v salonu“.",
            "**Krátký popis**: jasně uveďte, zda je v ceně mytí, foukaná nebo regenerační péče.",
            "**Fotografie před a po**: u barvení a narovnávání přesvědčí fotografie před a po víc než jakákoli slova.",
          ],
        },
        { note: "Dlouhé služby, jako balayage nebo objemové narovnávání, zabírají křeslo půl dne. Můžete zapnout **zálohu** jen pro tyto služby, aby klient, který si rezervuje a nepřijde, nestál kadeřníka celé odpoledne.", kind: "tip", title: "Záloha u dlouhých služeb" },
      ],
    },
    {
      id: "kombinace-pro-barbershopy-strih-vousy-otec-se-synem",
      title: "Kombinace pro barbershopy: střih, vousy, otec se synem",
      blocks: [
        { p: "Muži rádi rezervují celý balíček najednou. Šablona Iron & Oak má vlastní skupinu **Combos**: střih plus vousy za 260 000 VND na 75 minut, kompletní balíček pro gentlemana za 350 000 VND na 90 minut a otec se synem za 240 000 VND na 60 minut." },
        { img: { ...img("combo-cat-toc-cao-rau"), alt: "Skupina služeb 03, Combos, na webu barbershopu se střihem plus vousy za 260 000 VND na 75 minut a tlačítkem Book", caption: "Skupina Combos umožňuje klientům rezervovat celý balíček najednou." } },
        { p: "Kombinace je běžná služba, jejíž délka je součtem jejích částí. Cenu kombinace nastavte o něco pod součet jednotlivých cen, aby klienti viděli úsporu. Kromě kombinací mohou klienti stále vybrat v jedné rezervaci několik jednotlivých služeb, jak ukazuje návod k [webu nehtového salonu](lesson:web-nail)." },
        { p: "Barbershopy často přijímají klienty bez objednání. Web chodící zákazníky nenahradí, ale klienti, kteří se objednají předem, nemusejí čekat, a vy dopředu víte, které časy budou rušné, a můžete naplánovat své holiče." },
      ],
    },
    {
      id: "predstavte-sve-kaderniky-aby-klienti-rezervovali-spravnou-os",
      title: "Představte své kadeřníky, aby klienti rezervovali správnou osobu",
      blocks: [
        { p: "U vlasů klienti následují spíš kadeřníka než salon. Stránka **About** v šabloně obsahuje příběh salonu, fotografie prostoru a tým. Každý kadeřník má fotografii, jméno a specializaci, například „specialista na balayage“ nebo „specialista na fade“." },
        { img: { ...img("doi-ngu-tho-toc-tren-website"), alt: "Stránka About kadeřnictví Velvet s fotografií kadeřnických křesel a příběhem vlasového studia, které není továrnou na vlasy", caption: "Stránka About: příběh, prostor a tým." } },
        { p: "Při rezervaci klienti vyberou fotografii svého stálého kadeřníka nebo zvolí **„Kterýkoli dostupný zaměstnanec“**. Přiřaďte každému kadeřníkovi správné služby: ten, kdo dělá jen pánské střihy, se klientovi nezobrazí, když si vybere balayage. Jak přidat kadeřníky, přiřadit služby a zadat směny, je v návodu [Personál](lesson:nhan-vien)." },
        { p: "Pokud vedoucí kadeřník účtuje víc než nový, vytvořte dvě samostatné služby, například „Střih a styling, vedoucí kadeřník“ a „Střih a styling“, a přiřaďte každou správným lidem." },
      ],
    },
    {
      id: "ziskejte-klienty-zpet",
      title: "Získejte klienty zpět",
      blocks: [
        { p: "Muži se vracejí na střih každé 3 až 5 týdnů a klienti na barvení každé 2 až 3 měsíce. Váš web a administrace už mají nástroje, které udržují váš salon v jejich paměti:" },
        {
          ul: [
            "**Věrnostní karty**: například po 6 střizích je další zdarma. Viz návod [Věrnostní karty](lesson:the-tich-diem).",
            "**Recenze**: klienti, kteří byli na střihu, jsou vyzváni k recenzi, která se zobrazí na úvodní stránce. Viz návod [Recenze na Googlu](lesson:danh-gia-google).",
            "**Shop**: stylingový vosk, šampon, olej na vousy. Klienti si předem objednají a vyzvednou ho, až přijdou na střih.",
            "**Offers**: slevy pro klidné hodiny, například úterní dopoledne.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Vytvořte web kadeřnictví z hotové šablony",
    lead: "V telefonu to zabere asi 30 minut.",
    supplies: ["Váš současný ceník", "Fotografie před a po od klientů, kteří souhlasili", "Fotografii a specializaci každého kadeřníka"],
    steps: [
      { name: "Vyberte šablonu", text: "Kadeřnictví vybírají Velvet Hair Atelier, barbershopy Iron & Oak Barbers, potom klepněte na Use this template." },
      { name: "Upravte ceník", text: "Změňte cenu a délku každé služby, smažte služby, které nenabízíte, a u barvení a narovnávání použijte ceny od." },
      { name: "Vytvořte kombinace", text: "Přidejte své nejoblíbenější kombinace s délkou rovnou součtu jejich částí." },
      { name: "Přidejte kadeřníky", text: "U každého kadeřníka přidejte fotografii, jméno a specializaci a přiřaďte mu služby a směny." },
      { name: "Nahraďte fotografie", text: "Fotografie barvení a narovnávání nahraďte fotografiemi před a po z vašeho salonu." },
      { name: "Vyzkoušejte testovací rezervaci", text: "Z jiného telefonu si rezervujte termín u konkrétního kadeřníka a zkontrolujte, že se zobrazí ve vaší administraci." },
    ],
  },
  faq: [
    { q: "Je web kadeřnictví zdarma?", a: "Ano. Web, online rezervace i správa schůzek jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Jak uvést ceny barvení, které závisejí na délce vlasů?", a: "Zadejte nejnižší cenu a v popisu uveďte, že delší vlasy se nacení v salonu." },
    { q: "Mohou si klienti vybrat kadeřníka?", a: "Ano. Klienti vyberou svého stálého kadeřníka nebo zvolí „Kterýkoli dostupný zaměstnanec“." },
    { q: "Může barbershop použít šablonu pro kadeřnictví?", a: "Ano, ale šablona Iron & Oak Barbers už má skupiny pro vousy, holení a kombinace, takže budete měnit méně." },
    { q: "Co když můj salon dělá vlasy i řasy a obočí?", a: "Šablona Velvet už má skupinu Brows & Lashes. Nechte ji a změňte ceny na své." },
    { q: "Zobrazuje web otevírací dobu?", a: "Ano. Otevírací doba se zobrazuje na úvodní stránce a na stránce Contact, s jasným upozorněním, zda máte právě otevřeno, nebo zavřeno." },
  ],
  related: ["web-chon-mau", "web-nail", "nhan-vien"],
};

export default article;
