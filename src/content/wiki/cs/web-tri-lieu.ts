import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tri-lieu/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-akupunkturu-terapii-a-vyzivove-poradenstvi",
  lesson: "web-tri-lieu",
  category: "website",
  title: "Web pro akupunkturu, terapii, výživové poradenství, odběry doma nebo péči o maminky a miminka: online rezervace, která respektuje soukromí",
  metaTitle: "Web pro akupunkturu, terapii a výživu s rezervací",
  metaDescription:
    "Jak ze šablony vytvořit web pro akupunkturu, terapii nebo výživové poradenství: jasné ceny, online rezervace, odběry doma a ochrana zdravotních údajů.",
  keyword: "web pro akupunkturu",
  keywords: [
    "web terapeuta s online rezervací",
    "online objednání na akupunkturu",
    "web výživového poradce",
    "odběr krve doma objednání",
    "web pro péči o maminky a miminka",
    "web poradny",
  ],
  excerpt: "Pět šablon pro zdravotní a wellbeingové praxe: Harmony Acupuncture & Chiropractic, Calm Mind Counselling, Green Plate Nutrition, VitaCheck Home Lab a Little Bloom Mom & Baby. Jak stanovit ceny prvních sezení, přijímat návštěvy doma a proč se zdravotní otázky nikdy nepíšou do poznámky k rezervaci.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-cham-cuu-harmony", 1200, 675),
    alt: "Úvodní stránka webu Harmony Acupuncture & Chiropractic na notebooku v mechově zelené barvě se dřevěnou skříňkou na bylinné léky a tlačítkem pro rezervaci",
  },
  takeaways: [
    "K dispozici jsou šablony pro **akupunkturu a tradiční medicínu**, **poradenství**, **výživové poradenství**, **odběry doma** a **péči o maminky a miminka**.",
    "První návštěvu udělejte samostatnou službou s vlastní cenou a delším časem, například 60minutová první konzultace.",
    "U práce u klienta doma zapněte u služby **„At home“**. Klienti pak zadají **„Your address“**, datum a **„Arrival time“**.",
    "Web přijímá jen objednávky. Do poznámky k rezervaci nikdy nežádejte příznaky, anamnézu ani výsledky vyšetření.",
    "Zdravotní dokumentace, poznámky ze sezení a laboratorní výsledky patří do vlastního systému vaší praxe, ne na web.",
  ],
  intro: [
    "Lidé, kteří hledají akupunkturistu, poradce nebo výživového specialistu, o tom často přemýšleli delší dobu. Chtějí nejdřív vidět cenu, vědět, s kým se setkají, a rezervovat si čas, aniž by museli cizímu člověku volat a vysvětlovat něco osobního. Web pro akupunkturu, terapii nebo výživové poradenství s jasnými cenami, skutečnými fotografiemi odborníků a online rezervací dělá tento první krok mnohem snazší.",
    "Tento návod používá šablony z knihovny [šablon webu](/website) VaraaAi: Harmony Acupuncture & Chiropractic a Calm Mind Counselling v Hanoji, Green Plate Nutrition a VitaCheck Home Lab v Ho Či Minově Městě a Little Bloom Mom & Baby v Hai Phongu. Ceny v šablonách jsou ukázkové, uvedené ve VND, takže je nahraďte svými. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-podle-zpusobu-sve-prace",
      title: "Vyberte šablonu podle způsobu své práce",
      blocks: [
        { p: "Všech pět šablon má úvodní stránku, stránku služeb, sekci týmu a tlačítko pro rezervaci připevněné dole na obrazovce telefonu. Liší se obsaženými skupinami služeb a místem, kde se s klienty setkáváte:" },
        {
          table: {
            head: ["Šablona", "Vhodná pro", "Obsažené skupiny služeb", "Kde se scházíte"],
            rows: [
              ["Harmony Acupuncture & Chiropractic", "Akupunkturu, tradiční medicínu, chiropraxi", "Akupunktura a tradiční medicína; Chiropraxe", "Ve vaší praxi"],
              ["Calm Mind Counselling", "Poradce, psychology, kouče", "Individuální sezení; Páry a online", "Ve vaší praxi nebo přes video"],
              ["Green Plate Nutrition", "Výživové poradce, nutriční terapeuty", "Konzultace; Jídelníčky a kontroly", "Ve vaší praxi nebo online"],
              ["VitaCheck Home Lab", "Odběry vzorků, domácí ošetřovatelskou péči", "Laboratorní testy doma; Zdravotní prohlídky doma", "U klienta doma"],
              ["Little Bloom Mom & Baby", "Péči v těhotenství, po porodu a o miminka", "Pro maminky; Pro miminka; k tomu obchod", "Ve vašem salonu"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-cham-cuu"), alt: "Úvodní stránka Harmony Acupuncture & Chiropractic na telefonu s fotografií skříňky na bylinné léky a nadpisem o tom, že se zase můžete jemně hýbat", caption: "Šablona Harmony pro akupunkturu a tradiční medicínu." } },
        { p: "Texty, barvy, fotografie i služby kterékoli šablony můžete změnit, takže Harmony se hodí i pro fyzioterapeuta a Calm Mind pro životního kouče. Vyberte si atmosféru, kterou chcete: Harmony je hřejivá a přirozená, Calm Mind jemná a šeříková, Green Plate svěží a jasná, VitaCheck čistá jako laboratoř." },
      ],
    },
    {
      id: "ceny-akupunktury-a-poradenstvi-nechte-prvni-navstevu-zvlast",
      title: "Ceny akupunktury a poradenství: nechte první návštěvu zvlášť",
      blocks: [
        { p: "První návštěva vždy trvá déle: kladete otázky, kontrolujete pulz a držení těla a vysvětlujete plán léčby. Pokud má stejnou cenu a čas jako běžné sezení, celý váš den se zpozdí. Harmony ji rozděluje takto:" },
        {
          table: {
            head: ["Služba", "Cena", "Čas"],
            rows: [
              ["První konzultace a vyšetření pulzu", "400 000 VND", "60 min"],
              ["Akupunktura", "300 000 VND", "45 min"],
              ["Baňkování", "200 000 VND", "30 min"],
              ["Akupresura a masáž", "350 000 VND", "60 min"],
              ["První chiropraktická konzultace", "700 000 VND", "60 min"],
              ["Úprava páteře", "500 000 VND", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-cham-cuu-nan-chinh-xuong-khop"), alt: "Ceník akupunktury na telefonu s první konzultací za 400 000 dongů, akupunkturou za 300 000 dongů a baňkováním za 200 000 dongů", caption: "Každá služba má vlastní cenu, čas a tlačítko pro rezervaci." } },
        { img: { ...img("trang-chu-website-tham-van-tam-ly"), alt: "Úvodní stránka Calm Mind Counselling v jemné šeříkové barvě s nadpisem o klidném místě pro rozhovor a tlačítkem pro rezervaci bezplatného sezení", caption: "Šablona Calm Mind pro poradce." } },
        { p: "Calm Mind začíná bezplatným 30minutovým prvním rozhovorem, aby se s vámi klienti mohli seznámit dřív, než zaplatí. Potom následuje poradenství osobně za 700 000 VND, koučink při stresu a vyhoření a online poradenství přes video za 600 000 VND (vše 45 minut) a párová terapie za 1 000 000 VND na 60 minut." },
        { img: { ...img("bang-gia-tham-van-tam-ly-online"), alt: "Ceník poradenství s bezplatným prvním rozhovorem, poradenstvím osobně za 700 000 dongů a koučinkem při stresu za 600 000 dongů", caption: "Bezplatné první setkání snižuje bariéru pro nové klienty." } },
        {
          ul: [
            "U každé služby nastavte čas tak, aby zahrnoval úklid a krátkou přestávku mezi klienty.",
            "Každý odborník má fotografii a vlastní směny. Klienti vyberou osobu, kterou znají, nebo **„Kterýkoli dostupný zaměstnanec“**.",
            "Online sezení se rezervují stejně jako osobní. Odkaz na videohovor pošlete před sezením ze svého e-mailu nebo komunikační aplikace.",
            "Popisy služeb nechte krátké: co se bude dít, jak dlouho to potrvá, co si vzít na sebe nebo s sebou.",
          ],
        },
        { p: "Pro lékaře, zubaře a kliniky s více obory viz návod k [webu kliniky](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "vyzivove-poradenstvi-konzultace-jidelnicky-a-kontroly",
      title: "Výživové poradenství: konzultace, jídelníčky a kontroly",
      blocks: [
        { p: "Výživoví poradci obvykle pracují po etapách: první setkání, jídelníček a pak kontrola každých pár týdnů. Green Plate nabízí konzultaci za 600 000 VND (60 min), online konzultaci za 450 000 VND (45 min), sportovní výživu za 650 000 VND (60 min), osobní jídelníček na 4 týdny za 1 200 000 VND a kontrolu za 300 000 VND (obojí 30 min)." },
        { img: { ...img("trang-chu-website-tu-van-dinh-duong"), alt: "Úvodní stránka Green Plate Nutrition s nadpisem o dobrém jídle a dobrém životě a zeleným tlačítkem pro rezervaci konzultace", caption: "Šablona Green Plate pro výživové poradce." } },
        { p: "Jídelníček je nastavený na 30 minut, protože je to schůzka, na které ho předáváte a vysvětlujete. Jeho sestavení probíhá mimo schůzku. Aby se vám klienti vraceli:" },
        {
          ul: [
            "**Věrnostní karta**: po určitém počtu kontrol je další zdarma.",
            "**Dárkové poukazy** na jednu službu, se slevou v %, platností ve dnech a počtem použití. Každá karta má QR kód, který zkontrolujete v praxi.",
            "Připomínací e-maily se odesílají 24 hodin a 2 hodiny před schůzkou.",
          ],
        },
        { p: "Věrnostní karty, dárkové poukazy, akce s odpočítáváním a slevové kódy jsou vysvětleny v návodu k [funkcím šablony webu](lesson:web-tinh-nang)." },
      ],
    },
    {
      id: "odbery-a-osetrovatelska-pece-doma-klienti-zadaji-adresu",
      title: "Odběry a ošetřovatelská péče doma: klienti zadají adresu",
      blocks: [
        { p: "VitaCheck je jiný než ostatní: každá služba probíhá u klienta doma. Nabízí základní krevní test (450 000 VND), panel vitaminů a železa (650 000 VND), test štítné žlázy (350 000 VND), kompletní zdravotní prohlídku (1 890 000 VND), krevní tlak a EKG doma (400 000 VND) a domácí ošetřovatelskou péči (300 000 VND)." },
        { img: { ...img("trang-chu-website-xet-nghiem-tai-nha"), alt: "Úvodní stránka VitaCheck Home Lab s nadpisem o laboratorních testech bez front a tlačítkem pro rezervaci odběru vzorků", caption: "VitaCheck: zdravotní sestra přijede za klientem odebrat vzorky." } },
        { p: "Když klient otevře službu doma, krok rezervace se zeptá na **„Your address“**, potom na **„Date“** a **„Arrival time“**. Výběr personálu neexistuje, volné časy se řídí rozvrhem vašeho týmu jako obvykle. Na konci je pole **„Note (optional)“** a celková částka zní **„Total · pay when the job is done“**. Klient klepne na **„Book a home visit“**." },
        { img: { ...img("nhap-dia-chi-xet-nghiem-tai-nha"), alt: "Rezervace základního krevního testu doma za 450 000 dongů s polem pro adresu, výběrem data a časy příjezdu", caption: "Klient zadá adresu, datum a čas příjezdu." } },
        {
          ol: [
            "Přejděte do **„Nastavení“**, otevřete **„Booking & policies“**, najděte **„Extra features“** a zapněte **„At-home services“**.",
            "V menu nástěnky otevřete **„At-home services“** a u každé služby prováděné u klienta zapněte **„At home“**.",
            "**„Home visits (next 14 days)“** uvádí nadcházející návštěvy s adresou a tlačítkem **„Directions“**.",
          ],
        },
        { note: "Čas služby zahrnuje návštěvu, ne cestu. Pokud váš tým cestuje mezi domácnostmi daleko, nastavte čas o něco delší nebo v popisu uveďte oblasti, které pokrýváte.", kind: "tip", title: "Čas na cestu" },
        { p: "Úklid, opravy a kosmetika doma používají stejnou funkci, viz návod k [webu pro služby u zákazníka doma](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "maminky-a-miminka-sluzby-v-salonu-a-obchod",
      title: "Maminky a miminka: služby v salonu a obchod",
      blocks: [
        { p: "Little Bloom Mom & Baby v Hai Phongu pracuje ve vlastních prostorách, ne u klientů doma. Pro maminky nabízí masáž v těhotenství (450 000 VND, 60 min) a péči po porodu (650 000 VND, 90 min). Pro miminka nabízí koupání novorozence (200 000 VND, 45 min), kurz masáže miminek (250 000 VND, 60 min) a poradenství při výběru výbavičky (100 000 VND, 30 min)." },
        { img: { ...img("trang-chu-website-me-va-be"), alt: "Úvodní stránka Little Bloom Mom & Baby s maminkou držící miminko, tlačítkem do obchodu a tlačítkem pro rezervaci péče o maminku a miminko", caption: "Little Bloom přijímá rezervace a prodává výrobky pro miminka." } },
        {
          ul: [
            "Šablona má 12 produktů, proto úvodní stránka ukazuje tlačítko do obchodu a sekci obchodu. Obchod se zobrazí, jen když máte produkty.",
            "Pokud navštěvujete rodiny doma kvůli koupání novorozenců nebo péči po porodu, zapněte **„At home“** jen u těchto služeb.",
            "V popisu uveďte, od kterého měsíce těhotenství se masáž nabízí a co vzít s sebou pro miminko.",
          ],
        },
      ],
    },
    {
      id: "soukromi-web-rezervuje-terminy-nevede-zdravotni-dokumentaci",
      title: "Soukromí: web rezervuje termíny, nevede zdravotní dokumentaci",
      blocks: [
        { p: "Tohle je nejdůležitější část. Web VaraaAi je místo, kde klienti vyberou službu a čas a zanechají své jméno, e-mail a telefonní číslo. Není to zdravotní dokumentace, spis ze sezení ani místo pro předávání laboratorních výsledků." },
        { note: "Nepište do popisu služby věty typu „popište svoje příznaky v poznámce“ a nikdy nežádejte zdravotní anamnézu, léky, diagnózy ani výsledky vyšetření v poznámce k rezervaci. Tyto otázky pokládejte při sezení a odpovědi uchovávejte ve vlastním systému své praxe, kde je uvidí jen správní lidé.", kind: "warn", title: "Žádné zdravotní otázky v poznámce k rezervaci" },
        {
          ul: [
            "Poznámku používejte jen na praktické věci: patro, kód ke dveřím, jazyk, parkování.",
            "Pokud klient napíše do poznámky zdravotní údaje i přesto, nekopírujte je nikam. Zeptejte se znovu při sezení a zapište je do vlastních záznamů.",
            "Laboratorní výsledky posílejte tak, jak to už dělá vaše laboratoř, ne přes stránku rezervace.",
            "U poradenství dávejte službám neutrální názvy jako Individuální sezení, protože název služby se zobrazuje v potvrzovacích a připomínacích e-mailech.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Zprovozněte online rezervaci pro svou praxi",
    lead: "Zabere to asi 30 minut.",
    supplies: ["Ceny a délky sezení", "Skutečné fotografie vašich odborníků", "Seznam služeb prováděných u klientů doma, pokud nějaké jsou"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte nejbližší šablonu: akupunktura, poradenství, výživa, odběry doma nebo maminky a miminka, a klepněte na Use this template." },
      { name: "Upravte ceník", text: "Udělejte z první návštěvy samostatnou službu se správnou cenou a časem." },
      { name: "Přidejte svůj tým", text: "Přidejte odborníky nebo zdravotní sestry s fotografiemi a směnami." },
      { name: "V případě potřeby zapněte návštěvy doma", text: "Nastavení, Booking & policies, Extra features, At-home services. Potom zapněte At home u každé služby." },
      { name: "Zkontrolujte popisy", text: "Odstraňte každou větu, která žádá klienty, aby při rezervaci psali příznaky nebo zdravotní anamnézu." },
      { name: "Vyzkoušejte to", text: "Z jiného telefonu zarezervujte jedno sezení v praxi a jednu návštěvu doma." },
    ],
  },
  faq: [
    { q: "Je web pro akupunkturu nebo poradenství zdarma?", a: "Ano. Web i online rezervace jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Mohou si klienti rezervovat online videosezení?", a: "Ano. Vytvořte samostatnou službu, například Online poradenství (video). Klienti ji rezervují jako jakoukoli jinou a odkaz na video pošlete před sezením." },
    { q: "Mohu nabídnout bezplatné první setkání?", a: "Ano. Calm Mind má 30minutový první rozhovor za cenu 0." },
    { q: "Jak sestra ví, kam jet na odběr doma?", a: "Klient zadá adresu při rezervaci. Návštěvy s adresou a tlačítkem Directions vidíte v části At-home services." },
    { q: "Mají klienti při rezervaci psát zdravotní anamnézu?", a: "Ne. Web přijímá jen objednávky. Na zdraví se ptejte při sezení a údaje uchovávejte ve vlastním systému své praxe." },
    { q: "Dělá Little Bloom návštěvy doma?", a: "Šablona Little Bloom funguje ve vlastních prostorách. Pokud navštěvujete rodiny doma, zapněte At home jen u těchto služeb." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham", "web-tai-nha"],
};

export default article;
