import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/rua-mi-noi-tai-nha/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-umyvat-prodlouzene-rasy",
  lesson: "rua-mi-noi-tai-nha",
  category: "tips",
  title: "Jak umývat prodloužené řasy doma: 3 kroky k čistým řasám, o které nepřijdete",
  metaTitle: "Jak umývat prodloužené řasy doma: 3 šetrné kroky",
  metaDescription:
    "Jak umývat prodloužené řasy: bez olejových odličovačů, bezolejový šampon, jemné čištění kartáčkem asi 15 sekund na oko, opláchnutí studenou vodou a osušení.",
  keyword: "jak umývat prodloužené řasy",
  keywords: ["jak čistit prodloužené řasy doma", "musí se prodloužené řasy mýt", "šampon na prodloužené řasy", "olejový odličovač a prodloužené řasy", "jak sušit prodloužené řasy", "jak často mýt prodloužené řasy"],
  excerpt: "Prodloužené řasy je třeba mýt každý den, ale špatné mytí způsobí, že rychle vypadají. Tři kroky pro mytí doma a proč se vyhnout olejovým odličovačům.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chai-lai-mi-noi-sau-khi-rua-trong-phong-tam"),
    alt: "Blondýnka v krémovém hedvábném županu stojí v mramorové koupelně a před zrcadlem si malým kartáčkem pročesává prodloužené řasy",
  },
  takeaways: [
    "Prodloužené řasy je třeba **mýt každý den**: prach, kožní maz a make-up se hromadí u báze, řasy jsou špinavé a lepidlo se pomalu oslabuje.",
    "**Vyhněte se olejovým odličovačům a krémům** v okolí očí: olej rozpouští lepidlo a prodloužení odpadnou mnohem dřív.",
    "Používejte **bezolejový šampon na řasy** a měkký kartáček a čistěte ve směru růstu řas, asi **15 sekund na oko**.",
    "Žádné drhnutí, žádné tahání. Opláchněte studenou vodou, osušte poklepáváním papírovým kapesníkem a použijte vysoušeč vlasů na studený vzduch, držený daleko od obličeje.",
    "Po oschnutí řasy pročešte zpět do tvaru.",
  ],
  intro: [
    "Jak umývat prodloužené řasy není těžké, ale je to dost jiné než mytí obličeje. Prodloužené řasy je třeba mýt každý den, aby báze řas zůstala čistá; když je umyjete špatně, silně je drhnete nebo použijete olejový odličovač, rychle vypadají. Celý postup má tři kroky a zabere jen pár minut.",
    "Tento článek vychází z lekce „Jak doma umývat prodloužené řasy“ z kurzu Moja Beauty v VaraaAi Academy, krátkých videí pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete umět prodloužené řasy doma umýt tak, abyste o ně nepřišli, a budete vědět, proč se musí olejové odličovače vyřadit.",
  ],
  sections: [
    {
      id: "musi-se-prodlouzene-rasy-myt",
      title: "Musí se prodloužené řasy mýt?",
      blocks: [
        { p: "Ano, a každý den. U báze řas se hromadí prach, kožní maz a make-up, přesně tam, kde je spoj s lepidlem. Když tam zůstanou, ta špína způsobuje nepříjemný pocit na linii řas a lepidlo pomalu oslabuje. Čisté řasy také stojí nadýchaně a rovnoměrně, špinavé se slepují." },
        { p: "Mnoho lidí se bojí, že jim od vody prodloužení vypadnou, a proto je nemyjí. Ve skutečnosti čistá voda problém není, kromě prvních 24 hodin po návštěvě, kdy se lepidlo ještě usazuje. Prodloužení vypadávají kvůli oleji a tření." },
      ],
    },
    {
      id: "proc-se-u-prodlouzenych-ras-vyhnout-olejovym-odlicovacum",
      title: "Proč se u prodloužených řas vyhnout olejovým odličovačům",
      blocks: [
        { p: "Olej rozpouští lepidlo na řasy. Když kolem očí používáte odličovací olej, odličovací mléko na olejové bázi nebo bohatý oční krém, lepidlo u báze řas se pokaždé trochu oslabí a prodloužení odpadnou mnohem dřív, než by měla. Proto také stylistka v salonu odstraňuje prodloužení profesionálním odstraňovačem a nepoužívá u očí olej." },
        {
          table: {
            head: ["Přípravek v okolí očí", "S prodlouženými řasami"],
            rows: [
              ["Odličovací olej, odličovací balzám", "Nepoužívat"],
              ["Oční krém, pleťová péče na olejové bázi", "Nepoužívat"],
              ["Bezolejový šampon na řasy", "Používat každý den"],
              ["Čistá studená voda", "Používat k opláchnutí"],
            ],
          },
        },
        { note: "Než použijete přípravek v okolí očí, přečtěte si etiketu. Pokud nevíte jistě, zda něco obsahuje olej, přineste to na další doplnění a zeptejte se své stylistky.", kind: "tip", title: "Když máte pochybnosti" },
      ],
    },
    {
      id: "po-myti-suseni-a-procesani",
      title: "Po mytí: sušení a pročesání",
      blocks: [
        { p: "Sušení je krok, který lidé nejčastěji uspěchají. Netřete oči ručníkem: tření prodloužení překrucuje a tahá za ně. Stačí okolí očí poklepat papírovým kapesníkem a zbytek nechat dokončit proudem studeného vzduchu." },
        { img: { src: img("lam-kho-mi-bang-luong-gio-mat-de-xa-mat"), alt: "Ruka v černé rukavici drží malý krémový ventilátorek, který jemně foukne vzduch na řasy klientky ležící se zavřenýma očima, ventilátorek je daleko od jejího obličeje", caption: "V salonu stylistka řasy suší malým ventilátorkem. Doma udělá totéž vysoušeč vlasů na studený vzduch, držený daleko od obličeje." } },
        { p: "Když jsou řasy suché, pročešte je čistým kartáčkem od báze ke špičce. Prodloužení se oddělí, zamíří správným směrem a linka řas vypadá, jako byste právě odešli ze salonu." },
        { img: { src: img("hang-mi-noi-sach-va-deu-sau-khi-chai"), alt: "Detail zavřeného oka klientky s čistou, nadýchanou a rovnoměrnou linkou černých prodloužení na bílé podložce", caption: "Čisté, suché a dobře pročesané řasy zůstávají nadýchané, ne slepené." } },
      ],
    },
    {
      id: "caste-chyby-pri-myti-prodlouzenych-ras",
      title: "Časté chyby při mytí prodloužených řas",
      blocks: [
        {
          table: {
            head: ["Chyba", "Co se stane", "Udělejte raději"],
            rows: [
              ["Používání odličovacího oleje", "Lepidlo změkne, řasy předčasně vypadnou", "Bezolejový šampon na řasy"],
              ["Drhnutí prsty", "Řasy se překroutí a vytrhnou", "Měkký kartáček ve směru růstu"],
              ["Tření ručníkem", "Řasy se překroutí a vytáhnou", "Poklepání papírovým kapesníkem"],
              ["Horký vzduch, vysoušeč blízko obličeje", "Horko přímo u očí", "Studený vzduch, daleko od obličeje"],
              ["Žádné pročesání po mytí", "Řasy uschnou slepené a pokřivené", "Pročesat od báze ke špičce"],
              ["Nemýt ze strachu, že řasy vypadnou", "Špinavá linka řas, slabší lepidlo", "Jemně mýt každý den"],
            ],
          },
        },
        { p: "Správné mytí nezastaví veškeré vypadávání řas: přírodní řasy dál vypadávají několik denně v rámci svého cyklu a prodloužení odcházejí s nimi. Vysvětluje to lekce [proč je normální ztrácet 2–5 řas denně](lesson:chu-ky-rung-mi)." },
      ],
    },
    {
      id: "co-potrebujete-a-kdy-rasy-doplnit",
      title: "Co potřebujete a kdy řasy doplnit",
      blocks: [
        { p: "Potřebujete jen tři věci: lahvičku bezolejového šamponu na řasy, měkký kartáček na čištění řas a čistý kartáček na pročesávání." },
        { img: { src: img("chai-mi-bang-choi-sach-tu-chan-ra-ngon"), alt: "Ruka v černé rukavici pročesává černým kartáčkem řasy klientky ležící se zavřenýma očima, pod okem bílá podložka" } },
        { p: "Správné mytí řas udrží sadu hezkou až do doplnění, obvykle po dvou až třech týdnech. Co si zapamatovat v první den, najdete v článku [péče o řasy po prodloužení nebo lash liftingu](lesson:cham-soc-sau-lam-mi); proč olej a tahání škodí vašim přírodním řasám, si přečtěte v článku [škodí prodloužení řas přírodním řasám](lesson:noi-mi-co-hai-mi-that)." },
        { p: "Potřebujete šampon na řasy nebo čisticí kartáček? Zeptejte se v salonu Moja Beauty při další návštěvě. Doplnění se rezervují na VaraaAi na [stránce salonu Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  howTo: {
    title: "Jak doma umývat prodloužené řasy: 3 kroky",
    id: "jak-doma-umyvat-prodlouzene-rasy-3-kroky",
    after: "proc-se-u-prodlouzenych-ras-vyhnout-olejovym-odlicovacum",
    lead: "Myjte každý den, od druhého dne po návštěvě. Čištění kartáčkem zabere jen asi patnáct sekund na oko.",
    supplies: [
      "Bezolejový šampon na řasy",
      "Měkký kartáček na čištění řas",
      "Studená voda",
      "Papírové kapesníky",
      "Vysoušeč vlasů se studeným vzduchem",
      "Čistý kartáček na pročesávání",
    ],
    steps: [
      {
        name: "Navlhčete řasy a přidejte pěnu",
        text: "Řasy lehce navlhčete vodou, pak naberte trochu bezolejového šamponu na řasy. Jemná pěna se dostane k bázi řas a zvedne prach, kožní maz a make-up bez jakéhokoli drhnutí.",
        image: { src: img("co-mem-phu-bot-rua-mi-chai-nhe-chan-mi"), alt: "Měkký kartáček pokrytý bílou pěnou jemně přejíždí po linii řas zavřeného oka klientky, drží ho ruka v černé rukavici" },
      },
      {
        name: "Jemně čistěte měkkým kartáčkem",
        text: "Jemně čistěte měkkým kartáčkem ve směru růstu řas, od báze ke špičce. Žádné drhnutí a žádné tahání; stačí asi patnáct sekund na oko. Po celou dobu mějte oči zavřené, aby se pěna nedostala do nich.",
      },
      {
        name: "Opláchněte, osušte poklepáním, dosušte studeným vzduchem",
        text: "Pěnu opláchněte studenou vodou, pak okolí očí osušte papírovým kapesníkem poklepáváním, bez tření. Sušte vysoušečem na studený vzduch, drženým daleko od obličeje, dokud nejsou řasy úplně suché. Potom je pročešte zpět do tvaru.",
        image: { src: img("xa-mi-bang-nuoc-sach-va-tham-bang-khan-giay"), alt: "Malá bílá mačkací lahvička splachuje jemným proudem vody řasy klientky se zavřenýma očima, druhá ruka drží pod okem papírový kapesník" },
      },
    ],
  },
  faq: [
    {
      q: "Musí se prodloužené řasy mýt každý den?",
      a: "Ano. U báze řas se každý den hromadí prach, kožní maz a make-up, přesně tam, kde je spoj s lepidlem. Jemné mytí bezolejovou pěnou udržuje linku řas čistou a pomáhá prodloužením vydržet déle.",
    },
    {
      q: "Můžu s prodlouženými řasami používat odličovací olej?",
      a: "Nejlepší je nepoužívat. Olej rozpouští lepidlo na řasy, takže prodloužení odpadnou mnohem dřív. V okolí očí používejte bezolejové přípravky.",
    },
    {
      q: "Jak dlouho trvá umýt prodloužené řasy?",
      a: "Samotné čištění kartáčkem trvá jen asi patnáct sekund na oko. S navlhčením, opláchnutím a dosušením studeným vzduchem zabere celý postup jen pár minut.",
    },
    {
      q: "Kdy můžu po návštěvě prodloužené řasy poprvé umýt?",
      a: "Prvních 24 hodin udržujte řasy v suchu, aby se lepidlo mohlo usadit. Od dalšího dne je myjte každý den ve třech krocích.",
    },
    {
      q: "Můžu prodloužené řasy sušit vysoušečem vlasů?",
      a: "Ano, na studený vzduch a drženým daleko od obličeje. Předtím okolí očí osušte poklepáním papírovým kapesníkem, ne třením ručníku.",
    },
    {
      q: "Kde koupit šampon na řasy?",
      a: "Nejjednodušší je zeptat se v salonu, kde vám řasy prodloužili. V Moja Beauty se můžete při návštěvě zeptat na šampon na řasy a čisticí kartáček.",
    },
  ],
  related: ["cham-soc-sau-lam-mi", "noi-mi-co-hai-mi-that", "chu-ky-rung-mi", "mi-classic"],
};

export default article;
