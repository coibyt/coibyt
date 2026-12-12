import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ve-sinh-dung-cu/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "dezinfekce-nastroju",
  lesson: "ve-sinh-dung-cu",
  category: "safety",
  title: "Dezinfekce nástrojů: jak dezinfikovat a sterilizovat nástroje na nehty, řasy, vlasy a spa po každé klientce",
  metaTitle: "Dezinfekce nástrojů: čištění, dezinfekce, sterilizace",
  metaDescription:
    "Dezinfekce nástrojů v salonu po každé klientce: čištění, dezinfekce, sterilizace a skladování, který nástroj vyžaduje jakou úroveň a zkratky, které selhávají.",
  keyword: "dezinfekce nástrojů",
  keywords: ["sterilizace nástrojů manikúra", "sterilizace nástrojů pedikúra", "dezinfekce kosmetických nástrojů", "dezinfekce nástrojů v kadeřnictví", "dezinfekce nástrojů postup", "autokláv do nehtového studia"],
  excerpt: "Čištění, dezinfekce a sterilizace jsou tři různé úrovně. Tento průvodce ukazuje, který nástroj potřebuje kterou, a postup, který dodržet po každé klientce.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-cam-tui-dung-cu-da-tiet-trung"),
    alt: "Kosmetička v krémovém topu stojí u stanoviště na zpracování nástrojů a drží sterilizační sáček s kleštičkami na kůžičku uvnitř",
  },
  takeaways: [
    "Existují tři úrovně: **čištění**, **dezinfekce** a **sterilizace**. Vyšší úroveň nikdy nenahrazuje tu předchozí.",
    "Vždy nejdřív vydrhněte. Špína zbylá na nástroji chrání mikroby a dělá další dva kroky zbytečnými.",
    "Nástroje, které mohou propíchnout nebo říznout kůži nebo se dotýkají porušené kůže (kleštičky na kůžičku, čepele, jehly, extraktory, pedikúrní nástroje), se musí **sterilizovat teplem**.",
    "Jednorázové věci, například papírové pilníky, dřevěné tyčinky a kartáčky na řasy, jdou po jedné klientce do koše.",
    "Postříkání alkoholem a otření není řádná dezinfekce a namáčecí roztok nenahrazuje autokláv.",
  ],
  intro: [
    "Dezinfekce nástrojů na manikúru je něco, co řeší každá stylistka mnohokrát za den, a je to první práce, která se v rušném salonu odbývá. Stejně to platí pro pinzety na řasy, kadeřnické nůžky a extraktory ve spa. Ať jste jakkoli zruční, nástroje, které nejsou čisté, mohou klientovi přenést infekci.",
    "Tento článek vychází z lekce „Nástroje po každé zákaznici: postup krok za krokem“ z kurzu Hygiena a bezpečnost ve VaraaAi Academy. Naučíte se rozlišovat tři úrovně, budete vědět, který nástroj vyžaduje kterou, a budete mít pevný postup, kterého se po každé klientce držet.",
  ],
  sections: [
    {
      id: "jak-se-infekce-siri-v-kosmetickem-salonu",
      title: "Jak se infekce šíří v kosmetickém salonu",
      blocks: [
        { p: "Bakterie, houby a viry, včetně virů hepatitidy, se přenášejí od jedné klientky ke druhé třemi způsoby: přes **nástroje**, přes **ruce stylistky** a přes **plochy**, jako je stůl, opěrka rukou, lehátko a židle." },
        { p: "Riziko je nejvyšší, když se nástroj dotkne poškrábané nebo porušené kůže nebo sliznice, například v okolí očí při práci s řasami. K tomu, aby dovnitř pronikly choroboplodné zárodky, stačí malé říznutí kleštičkami na kůžičku. Proto úroveň zpracování, kterou každý nástroj potřebuje, závisí na tom, kde se klienta dotýká." },
      ],
    },
    {
      id: "cisteni-dezinfekce-a-sterilizace-jaky-je-rozdil",
      title: "Čištění, dezinfekce a sterilizace: jaký je rozdíl",
      blocks: [
        { p: "Tato tři slova se často používají, jako by znamenala totéž. Neznamenají." },
        {
          table: {
            head: ["Úroveň", "Co děláte", "Čeho dosáhnete"],
            rows: [
              ["1. Čištění", "Vydrhnout vodou, mýdlem a kartáčkem", "Odstraní viditelnou špínu. Vyžaduje se před oběma dalšími úrovněmi"],
              ["2. Dezinfekce", "Plně ponořit do dezinfekce na nástroje ve správné koncentraci po celou dobu působení", "Sníží počet mikroorganismů na bezpečnou úroveň, ale nemusí zabít spory"],
              ["3. Sterilizace", "Teplem, v autoklávu nebo horkovzdušném sterilizátoru", "Zabije všechny mikroorganismy, včetně spor"],
            ],
          },
        },
        { note: "Namáčecí roztok prodávaný jako „sterilizační“ nenahrazuje autokláv ani horkovzdušný sterilizátor.", kind: "warn", title: "Nevěřte etiketě na lahvi" },
      ],
    },
    {
      id: "ktere-nastroje-v-salonu-vyzaduji-kterou-uroven",
      title: "Které nástroje v salonu vyžadují kterou úroveň",
      blocks: [
        { p: "Snadno se to pamatuje takto: čím pravděpodobněji nástroj poruší kůži, tím vyšší úroveň potřebuje." },
        {
          table: {
            head: ["Skupina nástrojů", "Příklady", "Minimum po každé klientce"],
            rows: [
              ["Dotýká se klienta, neporuší kůži", "Hřebeny, kadeřnické nůžky, strojky, pinzety na řasy", "Vyčistit a vydezinfikovat"],
              ["Může propíchnout nebo říznout kůži, nebo se dotýká porušené kůže", "Kleštičky na kůžičku, čepele, jehly, extraktory komedonů, pedikúrní nástroje", "Vyčistit, pak sterilizovat"],
              ["Jednorázové", "Papírové pilníky, dřevěné tyčinky, kartáčky na řasy, vatové tyčinky", "Do koše, nikdy znovu nepoužívat"],
            ],
          },
        },
        { img: { src: img("phan-loai-dung-cu-ban-va-do-dung-mot-lan"), alt: "Ocelový tácek s použitými kleštičkami, zatlačovačem a nůžkami odloženými stranou, zatímco ruka v rukavici hází pilník a dřevěnou tyčinku do koše", caption: "Klientka právě vstala: jednorázové věci do koše, kovové nástroje na tácek pro použité." } },
      ],
    },
    {
      id: "ruce-a-plochy-dve-dalsi-cesty",
      title: "Ruce a plochy: dvě další cesty",
      blocks: [
        { p: "Čisté nástroje ve špinavých rukou nic nezaručí. Před každou klientkou a před nasazením rukavic si umyjte ruce mýdlem, osušte je a pak vydezinfikujte. Rukavice chrání jen krátce, proto je měňte často. V rukavicích se nedotýkejte telefonu, klik ani lampy; pokud ano, nasaďte si nový pár." },
        { p: "Po každé klientce otřete stůl, opěrku rukou, lehátko a židli a pak vydezinfikujte plochy, které se dotýkaly kůže klientky. Ručníky a papírové podložky jsou pro každého nové. Tato část má vlastní lekci: [Hygiena rukou, rukavice a ochranné pomůcky](lesson:rua-tay-gang-tay)." },
      ],
    },
    {
      id: "poznamky-pro-praci-s-vlasy-rasami-pedikurou-a-akrylem",
      title: "Poznámky pro práci s vlasy, řasami, pedikúrou a akrylem",
      blocks: [
        {
          ul: [
            "**Kadeřnictví:** jednorázový proužek na krk pod pláštěnkou. Hřebeny, nůžky a strojky se čistí a dezinfikují po každém klientovi.",
            "**Prodloužení řas:** pinzety se čistí a dezinfikují po každé klientce. Kartáčky na řasy a vatové tyčinky se použijí jednou.",
            "**Pedikúra:** jednorázová vložka do lázně pro nohy a pedikúrní nástroje odděleně od manikúrních.",
            "**Akrylové nehty:** odsávání prachu přímo u stolu.",
          ],
        },
        { img: { src: img("giay-quan-co-dung-mot-lan-o-tiem-toc"), alt: "Kadeřník obtáčí klientovi kolem krku bílý jednorázový proužek před pláštěnkou, na pultu stojí nádoba s namáčejícími se hřebeny", caption: "V kadeřnictví jednorázový proužek na krk brání tomu, aby se pláštěnka dotýkala kůže klienta přímo." } },
      ],
    },
    {
      id: "kdyz-klientce-omylem-zpusobite-krvaceni",
      title: "Když klientce omylem způsobíte krvácení",
      blocks: [
        {
          ol: [
            "Okamžitě přestaňte.",
            "Nasaďte si nové rukavice.",
            "Ránu vyčistěte, vydezinfikujte a zakryjte.",
            "Vydezinfikujte každou plochu, na které je krev.",
            "Nástroj hned pošlete ke zpracování; nepoužívá se, dokud není vyčištěn a sterilizován.",
          ],
        },
        { p: "Pokud kůže nebo nehty klienta už vykazují příznaky infekce, zdvořile odmítněte a doporučte mu nejdřív navštívit lékaře. Lekce [Kdy zákaznici neošetřovat](lesson:khi-nao-khong-lam) tyto případy popisuje podrobně a nehody v salonu řeší [Incidenty: krvácení, alergické reakce, popáleniny](lesson:xu-ly-su-co)." },
      ],
    },
    {
      id: "pravidla-se-lisi-podle-zeme-a-mesta",
      title: "Pravidla se liší podle země a města",
      blocks: [
        { p: "Každá země a každé město stanoví vlastní hygienické požadavky pro provozovny krásy. Ve Finsku například většina kosmetických provozoven nabízejících ošetření kůže musí nejméně 30 dní před otevřením oznámit zahájení obecnímu orgánu ochrany zdraví a vést vnitřní kontrolní plán. Příklady v tomto článku pocházejí z pokynů města Helsinky, uvedených na konci článku jako zdroj." },
        { p: "Než otevřete, zeptejte se zdravotního úřadu tam, kde pracujete, na přesné požadavky týkající se sterilizačního vybavení, záznamů a kontrol." },
        { note: "Čistota je nejlepší reklama, jakou salon může mít. Jakmile máte postup zavedený, zmiňte ho v popisu na [profilu svého salonu](lesson:ho-so-salon), aby si ho klienti mohli přečíst ještě před rezervací.", kind: "tip", title: "Ukažte klientům, jak pečlivě pracujete" },
      ],
    },
  ],
  howTo: {
    title: "Jak dezinfikovat a sterilizovat nástroje po každé klientce",
    id: "jak-dezinfikovat-a-sterilizovat-nastroje-po-kazde-klientce",
    after: "ktere-nastroje-v-salonu-vyzaduji-kterou-uroven",
    lead: "Tento postup dodržujte u každého kovového nástroje na opakované použití. Kroky sterilizace platí pro skupinu nástrojů, které mohou porušit kůži.",
    supplies: [
      "Samostatný tácek na použité nástroje",
      "Rukavice, kartáček a mýdlo",
      "Dezinfekce na nástroje a namáčecí nádoba s víkem",
      "Sterilizační sáčky s indikátorem",
      "Autokláv nebo horkovzdušný sterilizátor",
      "Suché, čisté místo na skladování bez prachu",
    ],
    steps: [
      {
        name: "Roztřiďte hned, jak klientka vstane",
        text: "Jednorázové věci patří do koše. Kovové nástroje jdou na samostatný tácek pro použité, nikdy se nemíchají s čistými.",
      },
      {
        name: "Čistěte pod tekoucí vodou",
        text: "V rukavicích každý nástroj úplně otevřete a vydrhněte kartáčkem a mýdlem pod tekoucí vodou, zvláštní pozornost věnujte kloubům a drážkám. Dělejte to hned, dokud špína nezaschne. Pak opláchněte čistou vodou a důkladně osušte.",
        image: { src: img("cha-rua-kem-cat-da-bang-ban-chai-duoi-voi-nuoc"), alt: "Ruka v černé rukavici kartáčkem drhne plně otevřené kleštičky na kůžičku pod tekoucí vodou", caption: "Kleštičky úplně otevřete, aby se kartáček dostal ke kloubu, kde se špína hromadí." },
      },
      {
        name: "Dezinfikujte po celou dobu působení",
        text: "Nástroje plně ponořte do dezinfekce určené pro nástroje. Namíchejte ji ve správné koncentraci a nechte nástroje ponořené po celou dobu uvedenou na etiketě, nikdy kratší. Roztok vyměňujte podle pokynů výrobce.",
        image: { src: img("ngam-dung-cu-trong-dung-dich-khu-khuan"), alt: "Průhledná plastová nádoba s modrou dezinfekcí a plně ponořenými kovovými nástroji, vedle stojí přesýpací hodiny" },
      },
      {
        name: "Zabalte nástroje do sáčku",
        text: "U nástrojů, které mohou propíchnout nebo říznout kůži: vložte čisté a suché nástroje do sterilizačního sáčku a zalepte ho. Nástroj, který je ještě mokrý nebo špinavý, do sáčku nepatří.",
        image: { src: img("cho-dung-cu-vao-tui-tiet-trung"), alt: "Ruka v rukavici zasouvá osušené kleštičky na kůžičku do průhledného sterilizačního sáčku" },
      },
      {
        name: "Spusťte autokláv nebo horkovzdušný sterilizátor",
        text: "Vložte sáčky do autoklávu nebo horkovzdušného sterilizátoru a spusťte správný program přístroje. Na sáčku je obvykle indikátorový proužek, který změní barvu a ukáže, že cyklus proběhl; pokud se nezměnil, spusťte dávku znovu.",
        image: { src: img("noi-hap-tiet-trung-dung-cu-nail"), alt: "Drátěný tácek se sáčky s nástroji se vkládá do sterilizačního autoklávu na kamenné pracovní desce" },
      },
      {
        name: "Sáček označte datem a uložte zvlášť",
        text: "Na sáček napište datum a uložte ho na suché, čisté místo bez prachu, odděleně od nesterilizovaných věcí.",
      },
      {
        name: "Sáček otevřete před klientem",
        text: "Sáček otevřete až na začátku práce, před očima klienta. Když vidí, že se otevírá, hned se uklidní.",
        image: { src: img("mo-tui-dung-cu-tiet-trung-truoc-mat-khach"), alt: "Nehtová designérka trhá sterilizační sáček před klientkou, která sedí u manikúrního stolku" },
      },
      {
        name: "Otřete a vydezinfikujte plochy",
        text: "Otřete stůl, opěrku rukou, lehátko a židli a vydezinfikujte plochy, které se dotýkaly kůže klienta. Připravte čerstvé ručníky a papír pro další osobu.",
      },
    ],
  },
  faq: [
    {
      q: "Jaký je rozdíl mezi dezinfekcí a sterilizací?",
      a: "Dezinfekce sníží počet mikroorganismů na bezpečnou úroveň, ale nemusí zabít spory. Sterilizace zabije všechny mikroorganismy, včetně spor, a provádí se teplem v autoklávu nebo horkovzdušném sterilizátoru. Obojí následuje až poté, co je nástroj vydrhnutý do čista.",
    },
    {
      q: "Stačí kleštičky na kůžičku postříkat alkoholem?",
      a: "Ne. Rychlé postříkání alkoholem a otření není řádná dezinfekce. Kleštičky na kůžičku mohou řezat kůži, proto se musí vydrhnout do čista, osušit a pak sterilizovat v autoklávu nebo horkovzdušném sterilizátoru.",
    },
    {
      q: "Proč se nástroje musí před dezinfekcí umýt?",
      a: "Protože špína zbylá na nástroji chrání mikroby, takže dezinfekce a sterilizace přestanou fungovat. Nástroje myjte hned po použití, dokud špína nestihne zaschnout.",
    },
    {
      q: "Dají se papírové pilníky a dřevěné tyčinky dezinfikovat a použít znovu?",
      a: "Ne. Jsou to jednorázové věci, které nelze řádně vyčistit, proto jdou po jedné klientce do koše.",
    },
    {
      q: "Co dělat, když malý salon nemá autokláv?",
      a: "Nástroje, které mohou propíchnout nebo říznout kůži, přesto potřebují sterilizaci teplem, v autoklávu nebo horkovzdušném sterilizátoru; namáčecí roztok ji nenahradí. Požadavky na vybavení se liší podle země a města, zeptejte se proto zdravotního úřadu tam, kde pracujete.",
    },
    {
      q: "Jak se mají skladovat sterilizované sáčky s nástroji?",
      a: "Na sáček napište datum a uložte ho na suché, čisté místo bez prachu, odděleně od nesterilizovaných věcí. Sáček otevřete až ve chvíli, kdy začínáte pracovat na klientovi.",
    },
  ],
  related: ["rua-tay-gang-tay", "ve-sinh-tiem", "khi-nao-khong-lam", "xu-ly-su-co"],
};

export default article;
