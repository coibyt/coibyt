import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giai-phau-mong-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "vrstvy-gelove-manikury",
  lesson: "giai-phau-mong-gel",
  category: "tips",
  title: "Vrstvy gelové manikúry: 6 vrstev gelové sady a k čemu která slouží",
  metaTitle: "Vrstvy gelové manikúry: 6 vrstev a k čemu slouží",
  metaDescription:
    "Vrstvy gelové manikúry: příprava, primer, báze, stavební gel, barva a top. K čemu která slouží, proč se každá vrstva vytvrzuje a jak prodloužit trvanlivost gelu.",
  keyword: "vrstvy gelové manikúry",
  keywords: ["vrstvy gelových nehtů popořadě", "k čemu je primer na nehty", "k čemu je podkladový gel", "potřebuji stavební gel", "vrchní gel top coat", "proč dvě vrstvy gelové barvy"],
  excerpt: "Gelová manikúra, která vydrží týdny, má šest vrstev a ta první není vůbec lak. K čemu která vrstva slouží, od přípravy po top, a proč vynechání jedné způsobí odlupování gelu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bo-mong-gel-hong-nude-ben-lo-dau-duong"),
    alt: "Ruka položená na šalvějově zeleném lněném ubrusu s lesklými růžově nahými gelovými nehty v zaobleném čtvercovém tvaru, vedle malé lahvičky olejíčku na nehty se zlatým víčkem",
  },
  takeaways: [
    "Celá gelová manikúra má šest vrstev: **příprava, primer, báze, stavební gel, barva a top**, každá má svůj úkol.",
    "První vrstvou je **příprava**, ještě před jakýmkoli lakem: odsunutá nehtová kůžička, očištěný a lehce zmatněný nehet. Právě tady se rozhoduje o většině odlupování.",
    "**Stavební gel** dodává tloušťku a jemné klenutí, aby byl nehet pevnější; používá se u tenkých nebo slabých nehtů nebo když chcete větší pevnost.",
    "Barva se nanáší ve **dvou tenkých vrstvách**, každá se vytvrzuje v lampě, protože jedna silná vrstva se vrásní a vytvrdne nerovnoměrně.",
    "**Top** zapečetí barvu, dodá lesk a odolnost proti škrábancům. Potom většinu práce odvede každodenní olejíček na nehtovou kůžičku.",
  ],
  intro: [
    "Zvenčí vypadají vrstvy gelové manikúry jako jedna lesklá barva. Pod ní je ale řada tenkých vrstev, z nichž každá se vytvrzuje zvlášť. Když se gelová sada po pár dnech odlepí u nehtové kůžičky, bývá příčina obvykle v některé z dolních vrstev, ne v lahvičce s barvou. Jakmile víte, k čemu která vrstva slouží, snadno pochopíte, proč pečlivá nehtová designérka žádný krok nevynechá a proč dobrá gelová manikúra chvíli trvá.",
    "Tento článek vychází z lekce „Anatomie gelové manikúry: 6 vrstev a k čemu která slouží“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, krátkých videí pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete vědět, co se děje v každém kroku, když sedíte u manikúrního stolu, a na co se zeptat, pokud se vám gel odlupuje.",
  ],
  sections: [
    {
      id: "sest-vrstev-gelove-manikury",
      title: "Šest vrstev gelové manikúry",
      blocks: [
        { p: "Od přírodního nehtu nahoru má kompletní gelová sada šest vrstev. První dvě nehet připravují, další čtyři jsou gel a každá gelová vrstva se vytvrzuje v lampě, než se nanese další." },
        {
          table: {
            head: ["Vrstva", "K čemu slouží", "Vytvrzuje se v lampě"],
            rows: [
              ["1. Příprava", "Odsune nehtovou kůžičku, očistí a lehce zmatní nehet", "Ne"],
              ["2. Primer", "Pomáhá gelu přilnout k přírodnímu nehtu, aby se okraje méně odlupovaly", "Podle značky, většina schne na vzduchu"],
              ["3. Báze", "Tenká vrstva, která nehet chrání a brání tomu, aby ho barva zabarvila", "Ano"],
              ["4. Stavební gel", "Dodává tloušťku a klenutí pro pevnější nehet", "Ano"],
              ["5. Barva", "Dvě tenké vrstvy pro rovnoměrnou a trvanlivou barvu", "Ano, každá vrstva"],
              ["6. Top", "Zapečetí barvu, dodá lesk, odolává škrábancům", "Ano"],
            ],
          },
        },
        { note: "Ne každá sada potřebuje všech šest vrstev. Pokud jsou vaše nehty krátké a zdravé a chcete jen barvu, může designérka stavební gel vynechat. Některé gelové systémy mají bázi, která přilne dostatečně dobře i bez primeru. Rozhodne designérka podle vašich nehtů a pokynů výrobce.", kind: "info", title: "Šest vrstev je plná verze" },
      ],
    },
    {
      id: "vrstva-1-priprava-krok-ktery-rozhoduje-o-trvanlivosti-gelu",
      title: "Vrstva 1, příprava: krok, který rozhoduje o trvanlivosti gelu",
      blocks: [
        { p: "První vrstva není lak. Designérka odsune nehtovou kůžičku, odstraní tenkou průhlednou kůži přilepenou na nehtové ploténce a lehce zmatní povrch, aby už nebyl lesklý. Potom se nehet otře od prachu a přirozených olejů." },
        { img: { src: img("day-da-va-lam-sach-mat-mong-truoc-khi-son-gel"), alt: "Nehtová designérka v černých rukavicích kovovým nástrojem jemně odsouvá klientce nehtovou kůžičku, vedle ruky na šalvějově zeleném ručníku leží pilník a leštící blok", caption: "Příprava: nehtová kůžička, očištění a lehké zmatnění před nanesením gelu." } },
        { p: "Gel drží na čistém, suchém a lehce zdrsněném nehtu. Na kůži ani na olej nedrží. Stačí tenký proužek nehtové kůžičky u báze a okraj se na tomto místě za pár dní odlepí." },
        { p: "Existují dva hlavní způsoby, jak upravit okolí nehtové kůžičky: namáčení a střihání kleštičkami, nebo suchá práce s elektrickou bruskou a malým nástavcem. Porovnává je článek [ruská nebo klasická manikúra](lesson:russian-vs-classic)." },
      ],
    },
    {
      id: "vrstvy-2-a-3-primer-a-baze-prilnavost-a-ochrana",
      title: "Vrstvy 2 a 3, primer a báze: přilnavost a ochrana",
      blocks: [
        { h3: "Primer: spojnice mezi nehtem a gelem" },
        { p: "Primer je velmi tenká tekutina, která se nanáší jen na nehtovou ploténku, nikdy na kůži. Pomáhá gelu přilnout k přírodnímu nehtu, zejména po stranách a na volném okraji, kde se gel odlupuje nejdřív. U mastných nehtů nebo nehtů, kterým se gel snadno odlupuje, je rozdíl znát." },
        { h3: "Báze: tenký základ" },
        { p: "Báze je první gelová vrstva. Je tenká a průhledná, přilne k nehtu a dává vrstvám nad sebou oporu. Také brání pigmentu proniknout do přírodního nehtu, takže sytá barva po sundání gelu nenechá žlutou skvrnu." },
        { note: "Pečlivá designérka vede bázi také přes volný okraj a zapečetí tak špičku nehtu. Tento drobný krok ztěžuje vodě a mýdlu zatékání pod gel.", kind: "tip", title: "Zapečetění volného okraje" },
      ],
    },
    {
      id: "vrstva-4-stavebni-gel-tloustka-a-klenuti",
      title: "Vrstva 4, stavební gel: tloušťka a klenutí",
      blocks: [
        { p: "Stavební gel je hustší gel, který se nanese v kuličce a nechá se rozlít do tvaru. Designérka vytvoří mírně vyšší bod zhruba uprostřed nehtu, který se nazývá apex. Toto klenutí rozkládá tlak, takže nehet lépe zvládá psaní na klávesnici, otevírání konzerv a každodenní nárazy." },
        { img: { src: img("dap-builder-gel-tao-do-cong-cho-mong"), alt: "Nehtová designérka v černých rukavicích štětcem nanáší na nehet klientky mléčně růžový stavební gel, na bílém stole leží kleštičky na nehtovou kůžičku", caption: "Stavební gel dává nehtu tloušťku a klenutí pro větší pevnost." } },
        { p: "Stavební gel je volitelný. Designérky ho obvykle přidávají, když jsou přírodní nehty tenké, měkké nebo se rády lámou, nebo když je chcete o něco delší. Pokud se rozhodujete mezi obyčejným gel lakem a strukturovaným gelem, přečtěte si [co je stavební gel](lesson:builder-gel-hieu-dung) a [BIAB nebo gel lak](lesson:gel-biab-bot-gelx)." },
      ],
    },
    {
      id: "vrstvy-5-a-6-barva-a-top-rovnomerne-leskle-a-odolne",
      title: "Vrstvy 5 a 6, barva a top: rovnoměrné, lesklé a odolné",
      blocks: [
        { h3: "Barva: dvě tenké vrstvy, ne jedna silná" },
        { p: "Gelová barva se nanáší ve dvou tenkých vrstvách a po každé následuje vytvrzení. Jedna silná vrstva vypadá rychleji, ale má sklon se vrásnit a gel nejblíže k nehtu nemusí úplně vytvrdnout, i když povrch už ano. Dvě tenké vrstvy dají rovnoměrnou barvu bez šmouh a vydrží déle." },
        { img: { src: img("ho-den-led-tung-lop-mau-gel"), alt: "Ruka klientky s růžově nahými nehty uvnitř zářící bílé LED lampy, zatímco ruka designérky v průhledné rukavici podpírá prsty", caption: "Každá vrstva barvy se vytvrzuje zvlášť." } },
        { p: "Dobu vytvrzování určuje výrobce gelu pro typ lampy, pro který je určen. Správná doba stačí; delší vytvrzování nezpůsobí, že gel vydrží déle. O lampách a kůži rukou se píše v článku [gelové lampy a vaše ruce](lesson:den-uv-da-tay)." },
        { h3: "Top: všechno zapečetí" },
        { p: "Top je vnější vrstva. Zapečetí barvu, dá sklovitý lesk a pomáhá povrchu odolávat škrábancům z každodenního používání. Některé topy po vytvrzení nechávají mírně lepivou vrstvu, kterou designérka setře; topy bez lepivé vrstvy to nepotřebují." },
        { img: { src: img("phu-top-coat-bong-khoa-mau-gel"), alt: "Nehtová designérka v černých rukavicích nanáší štětcem průhledný top na růžově nahé gelové nehty, jejichž povrch odráží světlo", caption: "Top zapečetí barvu a dodá lesk." } },
      ],
    },
    {
      id: "potom-jak-udrzet-vsech-sest-vrstev-na-miste",
      title: "Potom: jak udržet všech šest vrstev na místě",
      blocks: [
        { p: "Správně nanést vrstvy je úkol designérky. Váš podíl je pár drobných návyků:" },
        {
          ul: [
            "Každý den používejte olejíček na nehtovou kůžičku, zvlášť po umytí rukou.",
            "Na mytí nádobí a úklid s chemií noste rukavice.",
            "Nepoužívejte nehty jako nástroj na otevírání víček ani odlepování etiket.",
            "Když se okraj odlepí, neodlupujte ho. Co to s přírodním nehtem dělá, vysvětluje článek [odloupnutí gelu](lesson:tu-cay-son-gel).",
          ],
        },
        { p: "Gelová sada se všemi vrstvami správně provedenými obvykle vydrží zhruba 2–3 týdny, podle vašich nehtů a toho, co vaše ruce dělají každý den. Pokud se vám odlepí dřív, může důvod napovědět článek [proč se gelové nehty odlupují](lesson:5-thoi-quen-gel-bong). Jakmile nehty dorostou, nechte gel [řádně sundat](lesson:thao-gel) nebo doplnit." },
        { p: "Chcete kompletní šestivrstvou gelovou sadu s pečlivou přípravou? Můžete se [rezervovat v salonu Moja Beauty](/b/moja-beauty) na VaraaAi a říct designérce, pokud se vám nehty rády odlupují nebo lámou." },
      ],
    },
  ],
  faq: [
    {
      q: "Kolik vrstev má gelová manikúra?",
      a: "Celá gelová manikúra má šest vrstev: přípravu, primer, bázi, stavební gel, barvu a top. Podle vašich nehtů se stavební gel může vynechat a některé gelové systémy primer nepotřebují.",
    },
    {
      q: "K čemu je primer na nehty?",
      a: "Primer je velmi tenká tekutina, která pomáhá gelu přilnout k přírodnímu nehtu a snižuje odlupování na okrajích. Nejvíc pomáhá u mastných nehtů nebo nehtů, kterým se gel snadno odlupuje. Některé gelové systémy ho nepotřebují; designérka se řídí pokyny výrobce.",
    },
    {
      q: "K čemu je báze?",
      a: "Báze je první, tenká gelová vrstva. Dává následujícím vrstvám, k čemu se přichytit, chrání přírodní nehet a brání tomu, aby ho barva zabarvila.",
    },
    {
      q: "Potřebuji stavební gel?",
      a: "Ne vždy. Stavební gel se hodí, když jsou vaše nehty tenké, měkké nebo se snadno lámou, nebo když je chcete delší a pevnější. U krátkých zdravých nehtů často stačí obyčejný gel lak.",
    },
    {
      q: "Proč dvě tenké vrstvy barvy místo jedné silné?",
      a: "Silná vrstva má sklon se vrásnit a u nehtu nemusí úplně vytvrdnout. Dvě tenké vrstvy, každá vytvrzená v lampě, dají rovnoměrnější barvu a vydrží déle.",
    },
    {
      q: "Jak dlouho vydrží gelová manikúra?",
      a: "Správně vrstvená gelová sada obvykle vydrží zhruba 2–3 týdny. Jak dlouho vydrží ta vaše, závisí na nehtech, přípravě a na tom, co vaše ruce dělají každý den.",
    },
  ],
  related: ["son-gel", "builder-gel-hieu-dung", "5-thoi-quen-gel-bong", "russian-vs-classic", "den-uv-da-tay"],
};

export default article;
