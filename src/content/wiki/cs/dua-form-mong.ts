import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dua-form-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-pilovat-nehty-do-tvaru",
  lesson: "dua-form-mong",
  category: "nail",
  title: "Jak pilovat nehty do tvaru: 10 kroků pro 7 tvarů, od čtverce po stiletto",
  metaTitle: "Jak pilovat nehty: 10 kroků pro všech 7 tvarů nehtů",
  metaDescription:
    "Jak pilovat nehty krok za krokem: nejdřív stejná délka, osa a zátěžové body, pilování čtverce, kulatého, oválu, mandle, baleríny a stiletta, pak kontrola.",
  keyword: "jak pilovat nehty",
  keywords: ["jak pilovat nehty do tvaru", "jak pilovat nehty do mandle", "jak pilovat nehty do kulata", "jak pilovat nehty na rukou", "pilování nehtů jedním směrem", "jak pilovat gelové nehty", "tvarování nehtů krok za krokem"],
  excerpt: "Celý postup tvarování nehtů: nejdřív délka, pak tvar, cesta pilníku pro sedm tvarů a kontroly, po kterých si všech deset nehtů odpovídá.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dua-form-mong-cho-khach-tai-salon"),
    alt: "Nehtová designérka se zrzavými vlasy v krémovém topu a černých rukavicích pilí nehty blonďaté klientce v salonu v pařížském stylu s lustrem",
  },
  takeaways: [
    "**Nejdřív délka, potom tvar:** než začnete tvarovat, musí mít všech deset nehtů stejnou délku.",
    "Každý tvar vychází ze dvou zátěžových bodů a osy nehtu: boční stěny jdou rovně ven a špička leží na ose.",
    "Přírodní nehty se pilují **jemným pilníkem jedním směrem** a lehkou rukou. Hrubší pilníky jsou jen na prodloužení.",
    "Prst klientky držte rovně a pilník veďte pod stejným úhlem z obou stran, jinak nehet vyjde nepozorovaně šikmý.",
    "Každý nehet zkontrolujte shora a od špičky, pak porovnejte všech deset a podívejte se na ně z pohledu klientky.",
  ],
  intro: [
    "Jak pilovat nehty správně? Nezačíná se u tvaru, ale u délky: nejdřív musí být všech deset nehtů stejně dlouhých a teprve pak pilník vede šikmé tahy a zaoblené rohy. Začátečníci to často dělají obráceně a skončí s deseti nehty v deseti trochu jiných tvarech.",
    "Článek vychází z lekce VaraaAi Academy „Tvarování nehtů: krok za krokem“ z kurzu Nehty. Projdete deset kroků včetně cesty pilníku pro sedm tvarů: čtverec, jemný čtverec (squoval), kulatý, oval, mandle, balerína (coffin) a stiletto. Nejdřív se podívejte na video k lekci, kde uvidíte, jak se drží pilník, a při cvičení se k jednotlivým krokům vracejte.",
  ],
  sections: [
    {
      id: "tri-veci-na-ktere-myslet-pri-tvarovani-nehtu",
      title: "Tři věci, na které myslet při tvarování nehtů",
      blocks: [
        { p: "Ať je tvar jakýkoli, přírodní nehet nebo prodloužení, tři věci zůstávají stejné od prvního nehtu po desátý." },
        {
          ol: [
            "**Všech deset nehtů stejně dlouhých.** Jen nehty stejné délky se dají zapilovat do stejného tvaru.",
            "**Špička na ose.** Oči držte při pilování na ose nehtu.",
            "**Žádné hluboké pilování do bočních koutků.** Tvar vzniká na špičce; boční stěny jdou od zátěžových bodů pořád rovně ven.",
          ],
        },
        { p: "Pokud ještě nevíte, který tvar se hodí k ruce a k přírodním nehtům klientky, přečtěte si nejdřív teoretický článek o [tvarech nehtů a jejich výběru](lesson:dua-form-mong-hieu-dung). Tento je o rukách, které drží pilník." },
      ],
    },
    {
      id: "co-si-pamatovat-u-jednotlivych-tvaru-nehtu",
      title: "Co si pamatovat u jednotlivých tvarů nehtů",
      blocks: [
        { p: "Cesty pilníku jsou v krocích výše. Tabulka shrnuje krátké připomínky, které stojí za to znát zpaměti, než začnete pracovat s klientkami." },
        {
          table: {
            head: ["Tvar", "Pamatujte", "Dělá se na"],
            rows: [
              ["Čtverec", "Nejlépe na krátkých až středních nehtech; čím je nehet delší, tím snáz se rohy lámou", "Přírodní nehty nebo prodloužení"],
              ["Jemný čtverec (squoval)", "Oba rohy zakulacené stejně", "Přírodní nehty nebo prodloužení"],
              ["Kulatý", "Jeden rovnoměrný oblouk na špičce, žádná rovná část; hodí se pro muže a lidi, kteří hodně pracují rukama", "Krátké přírodní nehty"],
              ["Oval", "Zaoblená špička přesně na ose; příliš hluboké pilování stran z něj udělá mandli", "Trochu delší nehty"],
              ["Mandle", "Krátká až střední je na přírodních nehtech nejkrásnější a nejtrvanlivější", "Pevné přírodní nehty nebo prodloužení"],
              ["Balerína (coffin)", "Obě zúžené strany stejně dlouhé, malý rovný konec uprostřed", "Potřebuje délku, obvykle prodloužení"],
              ["Stiletto", "Ostrá špička přesně uprostřed", "Jen prodloužení nebo velmi pevné přírodní nehty"],
            ],
          },
        },
        { note: "U prodloužení použijte hrubší pilník a u přírodního nehtu pracujte jemně. Jak postavit dlouhý nehet, který se pak pilníkem upraví do baleríny nebo stiletta, popisuje článek [gelové prodloužení na formách](lesson:noi-mong-form).", kind: "info", title: "Pilování prodloužení" },
      ],
    },
    {
      id: "caste-chyby-pri-pilovani-nehtu-a-jak-je-napravit",
      title: "Časté chyby při pilování nehtů a jak je napravit",
      blocks: [
        { p: "Šikmý nehet málokdy způsobí pilník. Obvykle za to může poloha prstu klientky, nebo to, že designérka mění úhel mezi levou a pravou stranou." },
        { img: { src: img("loi-mui-mong-lech-khoi-duong-giua"), alt: "Detail mléčně růžového nehtu pilovaného nerovnoměrně, jedna strana zastřižená rovně a druhá ještě plná, špička zřetelně mimo osu", caption: "Příklad chyby: jedna strana zapilovaná víc než druhá, takže špička se posunula mimo osu." } },
        {
          table: {
            head: ["Co vidíte", "Obvyklá příčina", "Řešení"],
            rows: [
              ["Nehet se naklání na jednu stranu", "Prst klientky je nakloněný, takže se s ním naklání i pilník", "Prst držte rovně a oči na ose nehtu"],
              ["Strany nejsou stejné", "Jiný úhel pilníku vlevo a vpravo", "Držte jeden úhel; po jedné straně zkontrolujte shora, než začnete druhou"],
              ["Deset nehtů, různé tvary", "Tvarování začalo dřív, než byly délky stejné", "Vraťte se a srovnejte délku, pak opravte tvar"],
              ["Špička se štěpí do vrstev", "Pilování sem a tam nebo příliš hrubý pilník na přírodním nehtu", "Pilujte jedním směrem jemným pilníkem"],
              ["Z ovalu se stala mandle", "Strany zapilované příliš hluboko", "Přestaňte dřív; představte si špičku jako užší konec vejce"],
              ["Nehet je slabý a láme se po stranách", "Hluboké pilování do bočních koutků", "Nechte boční stěny jít rovně od zátěžových bodů"],
            ],
          },
        },
        { note: "Stejný krok udělejte na všech pěti prstech, než půjdete dál: levou stranu všech pěti nehtů, pak pravou stranu všech pěti a teprve potom špičky. Ruka drží jeden úhel pilování a nehty vyjdou rovnoměrněji.", kind: "tip", title: "Trik, který používá mnoho designérek" },
      ],
    },
    {
      id: "hygiena-nastroju-a-kdy-nepilovat",
      title: "Hygiena nástrojů a kdy nepilovat",
      blocks: [
        { p: "Tvarování je šetrná služba, ale pořád jde o dotyk nástrojů s nehty a kůží klientky. Hygienická pravidla se nezmírňují." },
        {
          ul: [
            "Společné nástroje, například kleštičky na nehty, se po každé klientce čistí a dezinfikují, jak je v lekci [nástroje po každé klientce](lesson:ve-sinh-dung-cu).",
            "Pilníky a leštičky na jedno použití jsou pro každou klientku nové.",
            "Prach z prodloužení se odsává, nikdy se neodfukuje.",
            "Nehty s příznaky nemoci nebo zarudlá oteklá kůže kolem nich znamenají, že službu neprovádějte. Příznaky popisuje lekce [Kdy službu neprovádět](lesson:khi-nao-khong-lam).",
          ],
        },
        { note: "Tento článek je pomůcka pro výuku, ne povolení k činnosti. Pravidla hygieny a práce s nehty se v jednotlivých zemích liší, proto si ověřte ta, která platí tam, kde pracujete.", kind: "warn", title: "Pravidla se místo od místa liší" },
      ],
    },
    {
      id: "rada-pri-ulomenem-nehtu-a-zapsani-vybraneho-tvaru",
      title: "Rada při ulomeném nehtu a zapsání vybraného tvaru",
      blocks: [
        { img: { src: img("nho-dau-duong-sau-khi-dua-mong"), alt: "Nehtová designérka v černých rukavicích drží kapátko a kape zlatý olejíček na kůži u spodiny nehtu klientky, její ruka leží na polštářku" } },
        { p: "Rada před odchodem klientky je krátká: když se nehet ulomí nebo zachytává, nekousat ho a netrhat. Lehce ho zapilovat jemným pilníkem jedním směrem, nebo se vrátit do salonu." },
        { p: "Poslední úkol je zapsat si tvar a délku, které klientka zvolila. Ve VaraaAi je přidáte do [poznámek ke klientce](lesson:khach-hang) hned po návštěvě, takže se už nikdo nemusí ptát a kdo jí nehty dělá příště, udělá stejnou sadu. Pokud chce tvar udržet, objednejte ji na další návštěvu v [kalendáři rezervací](lesson:lich-hen), než odejde od pultu." },
      ],
    },
  ],
  howTo: {
    title: "Jak pilovat nehty, tvar po tvaru",
    id: "jak-pilovat-nehty-tvar-po-tvaru",
    after: "tri-veci-na-ktere-myslet-pri-tvarovani-nehtu",
    lead: "Deset kroků v pořadí podle videa k lekci. První čtyři jsou pro každý tvar stejné, čtyři uprostřed jsou cesta pilníku pro jednotlivé tvary a poslední dva jsou kontrola a dokončení.",
    supplies: [
      "Kleštičky na nehty, vyčištěné a vydezinfikované",
      "Jemný pilník na přírodní nehty, obvykle se zrnitostí 180 nebo vyšší",
      "Hrubší pilník, pokud pracujete na prodloužení",
      "Jemná leštička",
      "Měkký štěteček na prach a odsávání prachu při pilování prodloužení",
      "Olejíček na nehtovou kůžičku",
      "Obrázky tvarů nehtů, ze kterých si klientka vybere",
    ],
    steps: [
      {
        name: "Zkontrolujte nehty a domluvte tvar",
        text: "Umyjte a vydezinfikujte ruce sobě i klientce a pozorně si prohlédněte nehty i kůži kolem nich. Zeptejte se, jaký tvar a jakou délku si klientka přeje, a ukažte jí obrázky tvarů. Upřímně řekněte, který tvar se k jejím nehtům hodí, než začnete, protože zapilovaný nehet nedoroste na počkání.",
      },
      {
        name: "Sjednoťte délku všech deseti nehtů",
        text: "Nehty, které jsou příliš dlouhé, zastřihněte kleštičkami po troškách a nechte si trochu navíc na pilování. Nehet, který je jen lehce dlouhý, se zkrátí pilováním rovně přes špičku. Pokud se jeden nehet ulomil nakrátko, řídí se celková délka podle nejkratšího nehtu, nebo se tomu nehtu dá vlastní prodloužení.",
        image: { src: img("cat-bot-do-dai-mong-truoc-khi-dua"), alt: "Nehtová designérka v černých rukavicích zastřihuje kleštičkami špičku přírodního nehtu ukazováčku klientky, ruka klientky leží na krémovém polštářku", caption: "Střihejte po troškách a nechte si délku na pilování. Tvarovat se začíná, až když mají všech deset nehtů stejnou délku." },
      },
      {
        name: "Najděte osu a dva zátěžové body",
        text: "Podívejte se na nehet shora a pak od špičky. Najděte osu a pak dva zátěžové body, kde nehet na každé straně začíná opouštět nehtové lůžko. Odsud vychází každý tvar: boční stěny jdou od zátěžových bodů rovně ven a špička leží na ose.",
      },
      {
        name: "Držte pilník lehce a pilujte jedním směrem",
        text: "Pilník držte mírně nakloněný pod volným okrajem. Na přírodních nehtech používejte jemný pilník a pilujte jedním směrem, od strany ke středu; nepilujte sem a tam, protože se nehet zahřívá a špička se štěpí do vrstev. Prst klientky držte rovně: když se nakloní, nakloní se s ním pilník a nehet bude šikmý.",
        image: { src: img("dua-mong-mot-chieu-duoi-dau-mong"), alt: "Nehtová designérka drží pilník v mírném úhlu pod špičkou přírodního nehtu ukazováčku klientky, na její černé rukavici je trochu jemného bílého prachu" },
      },
      {
        name: "Pilování čtverce a jemného čtverce",
        text: "Čtverec: pilník držte v pravém úhlu k prstu a pilujte rovně přes špičku, pak boční stěny rovně a rovnoběžně. Přes rohy jen lehce přejeďte, abyste odstranili ostrost a nezachytávaly. U jemného čtverce (squoval) udělejte nejdřív úplně totéž a pak oba rohy ještě trochu zakulaťte několika krátkými tahy v oblouku.",
        image: { src: img("dua-mong-vuong-bo-goc"), alt: "Detail shora na mléčně růžový nehet ve tvaru jemného čtverce, špička je rovná a oba rohy jemně zakulacené", caption: "Jemný čtverec: špička zůstává rovná a oba rohy jsou zakulacené stejně." },
      },
      {
        name: "Pilování kulatého tvaru a oválu",
        text: "Kulatý tvar je pro krátké nehty: pilujte z jedné strany podél oblouku konečku prstu až do středu a pak stejně druhou stranu. Oval potřebuje trochu víc délky: obě strany se rovnoměrně zakulatí a setkají se v zaoblené špičce přesně na ose. Strany nezapilujte příliš hluboko, jinak se z ovalu stane mandle.",
        image: { src: img("dua-mong-o-van-dau-tron"), alt: "Detail mléčně růžového oválného nehtu na prstu klientky, obě strany se rovnoměrně zakulacují do široké zaoblené špičky ve tvaru vejce" },
      },
      {
        name: "Pilování mandle",
        text: "Boční stěny veďte od zátěžových bodů rovně, pak pilujte šikmo z každé strany ke středu, aby se nehet zužoval do měkké zaoblené špičky. Dokončete jednu stranu a před druhou se znovu podívejte shora, aby si obě strany odpovídaly. Na pevných přírodních nehtech je krátká až střední mandle nejkrásnější a nejtrvanlivější.",
        image: { src: img("dua-mong-hanh-nhan-mui-tron-mem"), alt: "Detail mléčně růžového nehtu ve tvaru mandle, obě strany se zužují do měkké zaoblené špičky uprostřed prstu", caption: "Mandle: měkká zaoblená špička přesně na ose." },
      },
      {
        name: "Pilování baleríny a stiletta",
        text: "Balerína (coffin): zúžte obě strany jako u mandle, ale přestaňte dřív, pak pilník držte v pravém úhlu a pilujte rovně přes špičku tak, aby uprostřed zůstal malý rovný konec. Stiletto: zúžte obě strany ještě strměji, až k ostré špičce přesně uprostřed. Balerína potřebuje délku a obvykle se dělá na prodloužení; stiletto jen na prodloužení nebo na velmi pevných přírodních nehtech.",
        image: { src: img("dua-mong-coffin-dau-bang"), alt: "Detail dlouhého mléčně růžového nehtu ve tvaru baleríny, strany se zužují a špička je zapilovaná do malé rovné hrany" },
      },
      {
        name: "Zkontrolujte souměrnost každého nehtu",
        text: "Shora zkontrolujte, jestli je špička vystředěná a obě strany stejné. Prst otočte a podívejte se od špičky, jestli jsou boční stěny vyvážené. Přiložte obě ruce vedle sebe a porovnejte všech deset nehtů, pak ruku klientky otočte a podívejte se na ni tak, jak ji uvidí ona sama. Cokoli nesedí, hned opravte několika lehkými tahy.",
      },
      {
        name: "Vyhlaďte okraj, odstraňte prach a naneste olejíček",
        text: "Jemnou leštičkou velmi lehce přejeďte pod okrajem špičky, abyste odstranili drobná vlákna. Prach smeťte měkkým štětečkem; prach z prodloužení se odsává, neodfukuje. Dokončete kapkou olejíčku na kůži kolem nehtů a jemnou masáží.",
        image: { src: img("mai-min-mep-dau-mong-bang-phao"), alt: "Nehtová designérka přitlačuje bílou leštičku k okraji nehtu na ukazováčku klientky, aby ho vyhladila, ruka klientky leží na krémovém polštářku" },
      },
    ],
  },
  faq: [
    {
      q: "Pilovat nehty jedním směrem, nebo sem a tam?",
      a: "Na přírodních nehtech pilujte jedním směrem, od strany ke středu, jemným pilníkem a lehkou rukou. Pilování sem a tam nehet zahřívá a způsobí, že se špička štěpí do vrstev.",
    },
    {
      q: "Má se nejdřív stříhat, nebo pilovat?",
      a: "Nejdřív délka, potom tvar. Nehty, které jsou příliš dlouhé, zastřihněte po troškách kleštičkami a nechte si délku na pilování; lehce dlouhé nehty se pilují rovně přes špičku. S tvarováním začněte, až mají všech deset nehtů stejnou délku.",
    },
    {
      q: "Jaký pilník použít na přírodní nehty?",
      a: "Čím vyšší číslo na pilníku, tím je pilník jemnější. Přírodní nehty potřebují jemný pilník, obvykle se zrnitostí 180 nebo vyšší. Hrubší pilníky jsou pro prodloužení z tvrdého gelu nebo akrylu.",
    },
    {
      q: "Jak pilovat nehty do jemného čtverce (squoval)?",
      a: "Začněte jako u čtverce: špička zapilovaná rovně přes nehet a boční stěny rovné a rovnoběžné. Pak oba rohy zakulaťte několika krátkými tahy v oblouku a dbejte na to, aby byly zakulacené stejně.",
    },
    {
      q: "Jak pilovat obě strany nehtu stejně?",
      a: "Prst klientky držte rovně, oči na ose nehtu a pilník pod stejným úhlem z obou stran. Po jedné straně se podívejte shora, než začnete druhou. Mnoho designérek dělá stejný krok na všech pěti prstech, než jde dál, aby si ruka držela jeden úhel.",
    },
    {
      q: "Co dělat, když se doma ulomí nehet?",
      a: "Ulomenou část nekousejte ani netrhejte. Lehce ji zapilujte jemným pilníkem jedním směrem, dokud nezachytává, nebo se vraťte do salonu a nechte tvar opravit.",
    },
  ],
  related: ["dua-form-mong-hieu-dung", "cham-soc-mong-co-ban", "son-gel", "noi-mong-form"],
};

export default article;
