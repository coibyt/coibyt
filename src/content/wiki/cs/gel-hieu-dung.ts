import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-je-gel-lak",
  lesson: "gel-hieu-dung",
  category: "nail",
  title: "Co je gel lak? Proč vydrží 2–3 týdny, proč se odlupuje a zda poškozuje nehty",
  metaTitle: "Co je gel lak? Jak dlouho vydrží a proč se odlupuje",
  metaDescription:
    "Co je gel lak, jak drží na nehtu, proč potřebuje lampu a tenké vrstvy, jak dlouho vydrží, tři druhy odlupování a jejich příčiny, alergie a TPO.",
  keyword: "co je gel lak",
  keywords: [
    "jak dlouho vydrží gel lak",
    "jak funguje gel lak",
    "gel lak na nehty",
    "škodí gel lak nehtům",
    "gel lak pálí v lampě",
    "lepivá vrstva po vytvrzení gelu",
    "TPO v gel laku",
  ],
  excerpt: "Gel do nehtu nevsakuje, jen se drží jeho povrchu. Když to pochopíte, pochopíte, proč gel drží, proč se odlupuje a jak zabránit poškození nehtů.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("thay-day-nail-giang-ve-son-gel-cho-tho-tre"),
    alt: "Šedovlasá lektorka nehtů v lněné zástěře sedí u kamenného stolu a něco vysvětluje dvěma mladým manikérkám v krémových topech",
  },
  takeaways: [
    "Gel **do nehtu nevsakuje**; jen se drží povrchu nehtové plotýnky. Ten povrch musí být bez odumřelé kůže, bez mastnoty a suchý.",
    "Gel se vytvrdí jen v lampě, kterou předepisuje jeho výrobce, po celou dobu a jen když je vrstva dost tenká, aby světlo proniklo.",
    "Správně provedený gel lak vypadá dobře **2–3 týdny**. Když ho necháte déle, nehet dorůstá a snáz se láme a odchlipuje.",
    "Kde se gel odlupuje, prozradí proč: u nehtové kůžičky zbyla na plotýnce kůže, na špičce nebyl zapečetěn volný okraj, po celých plochách je příčinou mastnota, vlhkost nebo nedovytvrzený gel.",
    "Nehtům i lidem škodí silné broušení, strhávání gelu a nevytvrzený gel na kůži.",
  ],
  intro: [
    "Co je gel lak, že z jedné lahvičky vydrží jedné manikérce nehty tři týdny, zatímco druhá vidí, jak se gel odlupuje už po třech dnech? Stručná odpověď: gel lak je lak na nehty, který neschne na vzduchu. Vytvrdí se až ve správné lampě a drží se povrchu nehtu, nevsakuje do něj. Zda drží, nebo se odlupuje, i zda zůstane bezpečný, nebo způsobí alergii, vyplývá z těchto dvou skutečností.",
    "Tento článek vychází z lekce „Gel lak: porozumět mu, aby déle držel“ z kurzu Nehty ve VaraaAi Academy, což je teoretická polovina tématu gel laku. Neučí práci se štětcem. Vysvětluje, proč se každý krok dělá právě tak, abyste dokázali odvodit, co se pokazilo, když má klientka se sadou potíže. Praktický postup najdete v článku [Postup na gel lak](lesson:son-gel).",
  ],
  sections: [
    {
      id: "anatomie-nehtu-ceho-se-gel-lak-vlastne-drzi",
      title: "Anatomie nehtu: čeho se gel lak vlastně drží",
      blocks: [
        { p: "Tvrdá část, kterou lakujeme, je **nehtová plotýnka**. Skládá se z keratinu v mnoha tenkých vrstvách. Nehet roste z **matrixu**, který je ukrytý pod kůží na kořeni nehtu. Příliš silné pilování nebo tlačení v této oblasti může způsobit, že nehet dorůstá s rýhami, někdy trvale." },
        { img: { src: img("cau-tao-mong-tay-mat-cat-dau-ngon"), alt: "Ilustrace konečku prstu v podélném řezu: nehtová plotýnka nahoře, kořen nehtu ukrytý pod záhybem kůže, uprostřed kost", caption: "Nehtová plotýnka je část, kterou vidíte. Matrix, kde nehet vzniká, je ukrytý pod záhybem kůže na kořeni." } },
        { p: "Na kořeni nehtu jsou dva druhy kůže, které začátečnice často zaměňují:" },
        {
          table: {
            head: ["Kůže", "K čemu slouží", "Co dělá manikérka"],
            rows: [
              ["Živý záhyb nad kořenem nehtu", "Uzavírá matrix, aby dovnitř nepronikly bakterie", "Nikdy se nestříhá"],
              ["Tenká průhledná blanka přilepená na nehtové plotýnce", "Odumřelá kůže, už nic nechrání", "Před lakováním se odstraní"],
            ],
          },
        },
        { h3: "Tři podmínky, aby gel držel" },
        { p: "Protože se gel drží jen povrchu, musí nehtová plotýnka splňovat tři podmínky:" },
        {
          ul: [
            "**Bez odumřelé kůže.** Pokud zůstane tenká blanka, gel se lepí na kůži místo na nehet a za pár dní se odlepí.",
            "**Bez mastnoty.** Mastnota z kůže rukou způsobí, že gel sklouzne.",
            "**Suchá.** Nehtová plotýnka nasákne vodou jako houba: nabobtná a při vysychání se zase smrští. Gel se s ní smrštit nemůže.",
          ],
        },
        { img: { src: img("ngam-tay-trong-nuoc-truoc-khi-son-gel"), alt: "Konečky prstů klientky namočené v bílé porcelánové misce s teplou vodou a okvětními lístky růží, vedle na kamenném stole leží krémový ručník", caption: "Při odmáčení nehet nasákne vodou a nabobtná. Mnoho dobrých manikérek ho před gel lakem vynechává." } },
        { p: "Proto mnoho dobrých manikérek před gel lakem pracuje nasucho, bez odmáčení. A protože gel potřebuje jen povrch, kterého se může držet, broušení slouží jen k odstranění lesku. Silné broušení nezpůsobí, že gel drží lépe. Jen ztenčí nehet a klientka pak příště pocítí pálení v lampě." },
      ],
    },
    {
      id: "proc-gel-lak-potrebuje-lampu-a-tenke-vrstvy",
      title: "Proč gel lak potřebuje lampu a tenké vrstvy",
      blocks: [
        { p: "Gel obsahuje látku zvanou fotoiniciátor. Když se setká se správným druhem světla, spustí reakci, která z gelu udělá z tekutiny pevnou hmotu. V oboru říkáme, že se gel vytvrdil." },
        { p: "Každý výrobce vyvíjí svůj gel pro určitou lampu a určitý čas. S lampou jiného výrobce nebo se starou, zeslábnutou lampou může být povrch na dotek tvrdý, zatímco gel pod ním ještě není zcela vytvrzený. Nedovytvrzený gel se snadno odlupuje a patří k hlavním příčinám alergie." },
        { img: { src: img("den-led-ho-gel-va-den-cu"), alt: "Bílá kopulovitá LED lampa na gel září fialově modře na kamenném stole, za ní stará zežloutlá lampa", caption: "Stará zeslábnutá lampa ještě svítí, ale gel už nemusí vytvrdit skrz naskrz." } },
        { h3: "Silné vrstvy se svraští" },
        { p: "Světlo neprojde celou tlustou vrstvou gelu, zvlášť když je tmavý. Vrchní část se vytvrdí první, smrští se a svraští ještě tekutou vrstvu pod sebou. Dvě tenké vrstvy jsou vždy lepší než jedna silná." },
        { img: { src: img("son-gel-bi-nhan-do-son-qua-day"), alt: "Detail tmavě červeného gelového nehtu se svraštělým, zvlněným povrchem, zespodu podepřeného rukou v černé rukavici", caption: "Příliš silná vrstva: povrch se svraštil a gel pod ním není vytvrzený." } },
        { h3: "Když klientka cítí v lampě pálení" },
        { p: "Při vytvrzování gel vyzařuje teplo. Pokud klientka řekne, že to v lampě pálí, neříkejte jí, ať to vydrží. Nechte ji ruku na pár vteřin vyndat a pak ji vložit zpět a příště natřete tenčí vrstvu." },
        { h3: "Lepivá vrstva po vytvrzení není vadný gel" },
        { p: "Po vytvrzení na povrchu často zůstává lepivá vrstva. Je to velmi tenký film gelu, který se nemůže vytvrdit, protože je ve styku se vzduchem. Pořád je to nevytvrzený gel, proto se otírá cleanerem a nesmí se dostat na kůži klientky ani na vaši." },
      ],
    },
    {
      id: "jak-dlouho-vydrzi-gel-lak-a-proc-se-odlupuje",
      title: "Jak dlouho vydrží gel lak a proč se odlupuje",
      blocks: [
        { p: "Správně provedený gel lak vypadá dobře dva až tři týdny a toto číslo je třeba klientkám říkat upřímně od začátku. Když ho necháte déle, nehet dorůstá, posune se místo zátěže a sada se snáz láme a odlupuje." },
        { p: "Pokud se gel odlupuje brzy, po několika dnech, nespěchejte s výměnou značky ani s vinou klientky. Podívejte se, kde se odlepil. Každý druh odlupování ukazuje na jinou příčinu." },
        {
          table: {
            head: ["Kde se odlupuje", "Obvyklá příčina"],
            rows: [
              ["U nehtové kůžičky", "Na nehtové plotýnce zůstala tenká blanka kůže"],
              ["Na špičce", "Volný okraj nebyl zapečetěn, nebo se nehty používaly jako nástroj k páčení či otevírání"],
              ["V celých plochách", "Mastnota nebo vlhkost na nehtové plotýnce, nebo nedovytvrzený gel"],
            ],
          },
        },
        { img: { src: img("son-gel-bong-o-chan-mong"), alt: "Detail červeného gelového nehtu, jehož okraj u nehtové kůžičky se uvolnil a odlepuje se od nehtové plotýnky", caption: "Odlupování u nehtové kůžičky: nejčastěji zbylá kůže na nehtové plotýnce." } },
        { img: { src: img("son-gel-bong-o-dau-mong"), alt: "Detail tmavě červeného gelového nehtu s odlomeným kouskem v rohu špičky, zespodu vidět přirozený nehet", caption: "Odlupování na špičce: nezapečetěný volný okraj, nebo nehet použitý k páčení." } },
        { note: "Každý druh odlupování je připomínka opravit správný krok. Manikérka s krásnou prací štětcem se může setkávat s klientkami, které se stále vracejí s odlupováním u nehtové kůžičky, měnit značky gelu i lampy bez úspěchu a vyřeší to, až když se znovu podívá, jak odstraňuje tenkou blanku kůže.", kind: "tip", title: "Přečtěte si sadu, než začnete měnit přípravky" },
        { img: { src: img("khach-quay-lai-vi-son-gel-bi-bong"), alt: "Klientka v tmavě zelené košili ukazuje na jeden červený gelový nehet na své ruce mladé manikérce" } },
      ],
    },
    {
      id: "skodi-gel-lak-nehtum-ztenceni-alergie-a-tpo",
      title: "Škodí gel lak nehtům? Ztenčení, alergie a TPO",
      blocks: [
        { p: "Plně vytvrzený gel prostě sedí na nehtu. Rizika vznikají způsobem nanášení a odstraňování a je třeba znát tři z nich." },
        { h3: "Nehty ztenčené silným broušením a strháváním" },
        { p: "Silné broušení při každé návštěvě odebírá vrstvy nehtové plotýnky. Strhávání gelu doma je ještě horší: odtrhne se sebou vrstvy přirozeného nehtu. Nehet je tenčí, další sada drží hůř a klientka usoudí, že manikérka není moc dobrá. Gel je třeba odstraňovat správně; viz [Odstranění gelu: porozumět mu, aby nehet přežil](lesson:thao-gel-hieu-dung)." },
        { img: { src: img("khach-tu-cay-son-gel-bang-tay"), alt: "Detail dvou rukou ženy, nehet jedné ruky podlamuje červený gel lak na nehtu druhé ruky", caption: "Co nedělat: při strhávání gelu se s ním odtrhnou i vrstvy přirozeného nehtu." } },
        { h3: "Alergie na gel přichází pomalu" },
        { p: "Alergie na gel se neobjeví hned. Přichází po mnoha měsících, někdy letech kontaktu. Zpočátku se objeví svědění kolem nehtů, zarudlá kůže, drobné puchýřky a někdy se nehet odlučuje od lůžka. Jakmile je člověk alergický, je to většinou na celý život a některé manikérky musely obor opustit, protože se už gelu nesmějí dotknout. Dermatologové také upozorňují, že tato alergie může později způsobit potíže při zubním ošetření nebo náhradě kloubu, protože tyto materiály patří do stejné rodiny jako gel." },
        { p: "Pravidlo prevence je krátké: **nevytvrzený gel se nikdy nesmí dotknout kůže**." },
        {
          ul: [
            "Noste nitrilové rukavice a měňte je, když se na ně dostane gel.",
            "Rukojeti štětců a hrdla lahviček otírejte do čista.",
            "Přebytečný gel nikdy neotírejte prstem.",
            "Pokud se gel dostane na kůži klientky, očistěte ho před vytvrzením.",
            "Vytvrzujte vždy po celou dobu.",
          ],
        },
        { img: { src: img("gel-tran-ra-da-quanh-mong"), alt: "Detail čerstvě natřeného, ještě mokrého červeného gelového nehtu, z něhož gel zatéká na kůži u kořene a podél obou boků", caption: "Chyba, které se vyhněte: gel na kůži. Očistěte ho, než ruka půjde do lampy." } },
        { note: "Pokud vy nebo klientka pocítíte svědění, zarudnutí nebo puchýře kolem nehtů, přerušte kontakt s gelem a navštivte dermatologa. Příznaky a prevenci podrobněji popisuje článek [Alergie a chemické látky](lesson:di-ung-hoa-chat).", kind: "warn", title: "Při příznacích alergie" },
        { h3: "TPO a odkud je váš gel" },
        { p: "V Evropské unii je fotoiniciátor zvaný TPO v nehtových přípravcích zakázaný od 1. září 2025. Salony ho nesmějí dál používat, ani zásoby koupené dříve, proto zkontrolujte složení na každé lahvičce gelu, kterou máte. Gel kupujte od dodavatelů v Evropě, s jasným označením a seznamem složek. U levných produktů neznámého původu nesete riziko vy i vaše klientky." },
      ],
    },
    {
      id: "ctyri-zvyky-pri-praci-s-klientkami-na-gel-lak",
      title: "Čtyři zvyky při práci s klientkami na gel lak",
      blocks: [
        {
          ol: [
            "**Podívejte se a zeptejte se před začátkem.** Změněné barvy, ztluštělé nebo drolící se nehty či zarudlá a oteklá kůže: žádná služba a doporučení navštívit lékaře. Odmítnutí jedné klientky dnes chrání pověst celého salonu. Viz [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam).",
            "**Mluvte upřímně o tom, jak dlouho to vydrží.** Gel vypadá dobře dva až tři týdny, pak je třeba ho odstranit a udělat znovu.",
            "**Řekněte klientkám, ať ho nestrhávají.** Vysvětlete, že strhávání odtrhne vrstvy přirozeného nehtu a další sada bude držet hůř.",
            "**Když se klientka vrátí s odlupováním, neobviňujte ji hned.** Podívejte se, kde se odlepil, a opravte tento krok.",
          ],
        },
        { p: "Tyto rady se dodržují snadněji, když má salon zavedený postup. Ve VaraaAi [přidáte službu gel lak](lesson:dich-vu) s dostatkem času na pořádnou přípravu nehtů a do [knihy klientek](lesson:khach-hang) si zapíšete, co si o nehtech každé klientky pamatovat, aby další návštěva nezačínala od nuly." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je gel lak a čím se liší od běžného laku na nehty?",
      a: "Gel lak je lak na nehty, který obsahuje fotoiniciátor. Neschne na vzduchu; vytvrdí se jen v lampě, kterou předepisuje jeho výrobce, po celou dobu. Drží se povrchu nehtové plotýnky a nevsakuje do ní a při správném provedení vypadá dobře dva až tři týdny.",
    },
    {
      q: "Kolik týdnů vydrží gel lak?",
      a: "Správně nanesený gel lak vypadá dobře 2–3 týdny. Potom už nehet dorostl a místo zátěže se posunulo, takže se snáz láme a odlupuje a je čas ho odstranit a udělat znovu. Pokud se gel odlupuje už po několika dnech, příčina bývá v přípravě nehtů nebo v nedovytvrzeném gelu.",
    },
    {
      q: "Proč se gel lak odlupuje u nehtové kůžičky, na špičce nebo v celých plochách?",
      a: "Odlupování u nehtové kůžičky většinou znamená, že na nehtové plotýnce zůstala tenká blanka kůže. Odlupování na špičce většinou znamená, že volný okraj nebyl zapečetěn nebo se nehty používaly k páčení a otevírání. Odlupování v celých plochách bývá způsobeno mastnotou nebo vlhkostí na nehtu, nebo nedovytvrzeným gelem.",
    },
    {
      q: "Škodí gel lak nehtům?",
      a: "Rizika vznikají hlavně způsobem nanášení a odstraňování. Silné broušení nehet ztenčí, strhávání gelu odtrhne se sebou vrstvy přirozeného nehtu a opakovaný kontakt nevytvrzeného gelu s kůží může vést k alergii. Pokud pocítíte svědění, zarudnutí nebo puchýře kolem nehtů, přerušte kontakt s gelem a navštivte dermatologa.",
    },
    {
      q: "Proč gel lak pálí v lampě?",
      a: "Gel při vytvrzování vyzařuje teplo. Čím silnější vrstva, tím víc hřeje, a nehet zbroušený do tenka to cítí víc. Když to pálí, vyndejte ruku na pár vteřin, vložte ji zpět a příště natřete tenčí vrstvy.",
    },
    {
      q: "Je lepivá vrstva po vytvrzení gelu nevytvrzený gel?",
      a: "Není to vadný gel. Lepivá vrstva je velmi tenký film gelu, který se nemůže vytvrdit, protože je ve styku se vzduchem. Pořád je to nevytvrzený gel, proto se otírá cleanerem a nesmí se dostat na kůži.",
    },
  ],
  related: ["son-gel", "thao-gel-hieu-dung", "thao-gel", "builder-gel-hieu-dung"],
};

export default article;
