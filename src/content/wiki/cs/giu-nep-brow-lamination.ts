import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giu-nep-brow-lamination/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "pece-po-laminaci-oboci",
  lesson: "giu-nep-brow-lamination",
  category: "tips",
  title: "Péče po laminaci obočí: 5 kroků, jak udržet obočí ve tvaru 6 týdnů",
  metaTitle: "Péče po laminaci obočí: tvar vydrží až 6 týdnů",
  metaDescription:
    "Péče po laminaci obočí: prvních 24 hodin v suchu, každé ráno pročesat, každý večer ošetřit a první týden se vyhnout sauně, plavání, peelingům a retinolu.",
  keyword: "péče po laminaci obočí",
  keywords: [
    "můžu si po laminaci obočí umýt obličej",
    "jak často se dá dělat laminace obočí",
    "jak udržet laminaci obočí",
    "olejíček na obočí po laminaci",
    "sauna po laminaci obočí",
    "laminace obočí splaskla",
  ],
  excerpt: "Jak dlouho laminované obočí drží tvar, hodně závisí na prvních 24 hodinách a prvním týdnu. Pět věcí, které si zapamatovat, od udržování v suchu po pročesávání a ošetřování.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-thu-gian-mat-nham-long-may-gon"),
    alt: "Klientka s bílou čelenkou odpočívá na ošetřovacím křesle se zavřenýma očima a upraveným obočím, za ní oblouková okna a orchideje",
  },
  takeaways: [
    "**Prvních 24 hodin udržujte obočí zcela v suchu**: žádné mytí, žádné pocení, žádný make-up na obočí.",
    "**Každé ráno** pročešte chloupky čistým kartáčkem na obočí nahoru do tvaru. Zabere to pár vteřin.",
    "**Každý večer** naneste trochu olejíčku nebo séra na obočí, protože laminační roztok chloupky vysušuje.",
    "**První týden** se vyhněte sauně, plavání, exfoliačním peelingům a retinolovým krémům v okolí obočí.",
    "**Opakujte po 6–8 týdnech**, ne dřív, aby si chloupky obočí odpočinuly.",
  ],
  intro: [
    "Péče po laminaci obočí rozhoduje o tom, zda vám obočí udrží tvar celých šest týdnů, nebo splaskne po pár dnech. Když odcházíte ze salonu, chloupky jsou přetvarované a zafixované, ale první hodiny se tvar ještě usazuje. Voda, pot a pár zdánlivě nevinných návyků v péči o pleť ho mohou předčasně shodit, nebo nechat chloupky suché a rozcuchané.",
    "Tento článek vychází z lekce „Jak udržet laminaci obočí krásnou 6 týdnů“ z kurzu Moja Beauty v VaraaAi Academy, krátkých videí pro zákaznice salonu Moja Beauty v Helsinkách. Dostanete krátký seznam, kterého se držet: co dělat prvních 24 hodin, co dělat každé ráno a večer, čemu se první týden vyhnout a kdy se objednat znovu.",
  ],
  sections: [
    {
      id: "proc-laminace-oboci-potrebuje-peci",
      title: "Proč laminace obočí potřebuje péči",
      blocks: [
        { p: "Laminace obočí přetvaruje chloupky obočí a pak je pročeše do úhledného směru. Stejně jako u lash liftingu první roztok změkčí vnitřní strukturu chloupku, aby přijal nový tvar, a druhý tento tvar zafixuje. Tyto dvě skutečnosti vysvětlují téměř všechny rady níže." },
        {
          ul: [
            "**Tvar potřebuje čas, aby se usadil.** Při zvlhčení obočí příliš brzy, v prvních 24 hodinách, se tvar snadno shodí.",
            "**Roztok chloupky obočí vysušuje.** Suché chloupky vypadají rozcuchaně a matně, proto je třeba je každý den ošetřovat.",
          ],
        },
        { p: "Pokud jste ošetření ještě neměli a rozhodujete se mezi laminací, barvením obočí a permanentním make-upem, přečtěte si nejdřív [co je laminace obočí](lesson:brow-lami-tint-phun)." },
      ],
    },
    {
      id: "cemu-se-prvni-tyden-vyhnout",
      title: "Čemu se první týden vyhnout",
      blocks: [
        {
          table: {
            head: ["Vyhněte se", "Na jak dlouho", "Proč"],
            rows: [
              ["Mytí nebo namáčení obočí", "Prvních 24 hodin", "Tvar se usazuje a při dřívějším zvlhčení splaskne"],
              ["Silné pocení", "Prvních 24 hodin", "Vlhkost tvar shodí"],
              ["Make-up na obočí", "Prvních 24 hodin", "Chloupků se nesmíte dotýkat ani je třít"],
              ["Sauna, plavání", "První týden", "Horko a voda tvar oslabují"],
              ["Peelingy, retinolový krém na obočí", "První týden", "Pokožka právě přišla do kontaktu s roztokem"],
            ],
          },
        },
        { img: { src: img("khach-hoi-ve-kem-retinol-dang-dung"), alt: "Klientka v županu sedící na lehátku ve spa podává terapeutce tubu krému, v místnosti jsou bílé orchideje", caption: "Používáte retinolový krém nebo exfoliační přípravek? První týden ho držte mimo oblast obočí." } },
        { note: "Pokud máte v plánu pot na tréninku, saunu nebo plavání, objednejte laminaci tak, aby prvních 24 hodin bylo volných a první týden bez sauny a bazénu.", kind: "tip", title: "Naplánujte si rezervaci" },
      ],
    },
    {
      id: "laminace-oboci-splaskla-nebo-oboci-je-suche-co-delat",
      title: "Laminace obočí splaskla nebo obočí je suché: co dělat",
      blocks: [
        { p: "Pokud se vám obočí první den namočilo, tvar nemusí být tak úhledný jako při odchodu. Nespěchejte hned na další ošetření. Dál chloupky každé ráno pročesávejte do tvaru a každý večer je ošetřujte a pokud tvar nedrží, zeptejte se své stylistky." },
        { p: "Neopakujte laminaci dřív než za šest až osm týdnů. Roztok už chloupky vysušil a další ošetření příliš brzy je může nechat suché, křehké a lámavé, a pak nezbývá než počkat, až dorostou nové." },
        { note: "Pokud oblast obočí zůstane po ošetření červená, svědivá, oteklá nebo pálí, řekněte to salonu a obraťte se na lékaře. Na tuto pokožku nenanášejte další neznámé přípravky. Viz také [alergie na gelové nehty, lepidlo na řasy a reakce na barvu na vlasy](lesson:di-ung-hoa-chat).", kind: "warn", title: "Když pokožka zareaguje" },
        { img: { src: img("chuyen-vien-dan-do-khach-sau-lieu-trinh"), alt: "Terapeutka spa v krémovém topu s deskami v ruce se usmívá a radí klientce v čelence a županu, která sedí v křesle, jak o obočí pečovat", caption: "Před odchodem pozorně poslouchejte pokyny k péči, zvlášť který olejíček používat." } },
      ],
    },
    {
      id: "jak-casto-se-da-delat-laminace-oboci",
      title: "Jak často se dá dělat laminace obočí?",
      blocks: [
        { p: "Tvar obvykle vydrží zhruba šest až osm týdnů. Potom vyrostou nové chloupky obočí, které laminované nejsou, a obočí se postupně vrací do původního stavu. To je chvíle k opakování, ne dřív, aby měly chloupky obočí mezi dvěma ošetřeními roztokem čas odpočinout si." },
        { img: { src: img("ghi-ngay-lam-de-hen-lan-sau"), alt: "Terapeutka spa sedí u mramorového stolu u obloukového okna a píše poznámky na tabletu, za ní ošetřovací lehátko a lahvičky esenciálních olejů", caption: "Zapsané datum ošetření pomáhá vám i salonu vědět, kdy je na řadě další." } },
        { p: "Nejjednodušší je objednat se na další termín hned po tomto ošetření. Na VaraaAi najdete své rezervace v sekci [moje termíny](lesson:lich-hen-cua-toi), kde je můžete zkontrolovat nebo změnit, kdykoli potřebujete." },
      ],
    },
    {
      id: "chcete-laminaci-oboci-vyzkouset",
      title: "Chcete laminaci obočí vyzkoušet?",
      blocks: [
        { p: "Můžete [napsat salonu](lesson:chat-voi-salon) a zeptat se, zda se laminace pro vaše obočí hodí, a pak se [objednat online](lesson:dat-lich-online): vyberete službu, vyberete čas, hotovo. Tato lekce pochází ze salonu Moja Beauty v Helsinkách, kde se můžete rezervovat na [rezervační stránce salonu Moja Beauty](/b/moja-beauty). Studené počasí vysušuje také řasy a obočí a pár dalších užitečných návyků najdete v článku [jak chránit řasy a nehty před vysycháním v zimě](lesson:mi-mong-mua-dong)." },
      ],
    },
  ],
  howTo: {
    title: "Péče po laminaci obočí krok za krokem",
    id: "pece-po-laminaci-oboci-krok-za-krokem",
    after: "proc-laminace-oboci-potrebuje-peci",
    lead: "Pět věcí v pořadí, v jakém přicházejí, od odchodu ze salonu po další termín.",
    steps: [
      {
        name: "Prvních 24 hodin udržujte obočí v suchu",
        text: "Neumývejte obočí, nenechte po něm stékat pot a nepoužívejte make-up na obočí. Právě teď se tvar usazuje a při dřívějším zvlhčení splaskne. Když si myjete obličej, obočí vynechejte a pleť kolem něj jemně osušte poklepáváním.",
      },
      {
        name: "Každé ráno pročešte chloupky nahoru do tvaru",
        text: "Čistým kartáčkem na obočí pročešte chloupky nahoru ve směru, který nastavila vaše stylistka. Za pár vteřin je obočí upravené, bez gelu a tužky. Česejte lehce a netahejte, jinak chloupky změní směr.",
        image: { src: img("chai-soi-len-theo-mot-nep-sau-khi-uon"), alt: "Stylistka v černých rukavicích kovovým nástrojem pročesává každou řasu nahoru na silikonový štítek, nad ním je vidět klientčino husté, upravené obočí" },
      },
      {
        name: "Každý večer obočí ošetřete",
        text: "Naneste trochu olejíčku nebo séra na obočí. Laminační roztok chloupky vysušuje a pravidelné ošetřování jim pomáhá znovu zjemnět a získat lesk. Stačí malé množství; přebytek setřete, aby vám nezatekl do očí.",
      },
      {
        name: "První týden se vyhněte teplu a silným přípravkům",
        text: "První týden žádná sauna, žádné plavání, žádné peelingy a žádný retinolový krém v oblasti obočí. Teplo, voda i tyto přípravky mohou tvar oslabit nebo podráždit pleť kolem obočí.",
      },
      {
        name: "Opakujte po 6–8 týdnech",
        text: "Další ošetření si objednejte za šest až osm týdnů, až dorostou nové chloupky obočí. Nechoďte dřív, aby si chloupky mezi dvěma laminacemi odpočinuly.",
      },
    ],
  },
  faq: [
    {
      q: "Můžu si po laminaci obočí umýt obličej?",
      a: "Prvních 24 hodin udržujte oblast obočí zcela v suchu: žádné mytí obočí, žádné pocení, žádný make-up na obočí. Zbytek obličeje můžete očistit, ale vodu držte od obočí dál, protože při zvlhčení příliš brzy tvar splaskne.",
    },
    {
      q: "Jak dlouho laminace obočí vydrží?",
      a: "Tvar obvykle vydrží zhruba šest až osm týdnů. Když obočí prvních 24 hodin udržíte v suchu, každé ráno ho pročešete a každý večer ošetříte, pomůže mu to vypadat dobře po celou tu dobu.",
    },
    {
      q: "Jak často se dá dělat laminace obočí?",
      a: "Každých šest až osm týdnů. Nechoďte dřív, aby si chloupky obočí odpočinuly, protože roztok je vysušuje a příliš brzké opakování je může nechat suché a křehké.",
    },
    {
      q: "Můžu po laminaci obočí do sauny?",
      a: "První týden po ošetření se vyhněte sauně a plavání. Teplo a voda mohou tvar oslabit dřív, než se stihl usadit.",
    },
    {
      q: "Co si po laminaci dát na obočí?",
      a: "Každý večer naneste trochu olejíčku nebo séra na obočí. Laminační roztok chloupky vysušuje a pravidelné ošetřování je udržuje měkké a lesklé. Zeptejte se své stylistky, který přípravek se k vašemu obočí hodí.",
    },
    {
      q: "Můžu po laminaci obočí používat retinol?",
      a: "První týden držte retinolové krémy a exfoliační peelingy mimo oblast obočí. Na zbytku obličeje můžete pokračovat ve své obvyklé péči o pleť, ale tyto přípravky nenanášejte na obočí.",
    },
  ],
  related: ["brow-lami-tint-phun", "mi-mong-mua-dong", "cham-soc-sau-lam-mi", "lash-lift-hieu-dung"],
};

export default article;
