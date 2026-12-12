import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/builder-gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-je-stavebni-gel-na-nehty-biab",
  lesson: "builder-gel-hieu-dung",
  category: "nail",
  title: "Co je stavební gel na nehty (BIAB)? Jak se liší od gel laku, komu se hodí a proč potřebuje apex",
  metaTitle: "Co je stavební gel na nehty (BIAB)? Rozdíly, apex, doplnění",
  metaDescription:
    "Co je stavební gel na nehty (BIAB), čím se liší od gel laku, soak-off a tvrdý gel, komu se hodí, apex, proč se u kůžičky odlupuje a kdy doplnit.",
  keyword: "stavební gel na nehty",
  keywords: ["co je stavební gel", "stavební gel v lahvičce", "stavební gel nebo gel lak", "škodí stavební gel nehtům", "proč se stavební gel odlupuje", "jak často doplňovat stavební gel", "co je rubber base"],
  excerpt: "Stavební gel (BIAB) je hustý gel, který vytvoří nosnou konstrukci nad přírodním nehtem. Čím se liší od gel laku, komu se hodí, jaká má být stavba a proč se odlupuje.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bo-mong-builder-gel-hong-sua-tu-nhien"),
    alt: "Obě ruce klientky položené na krémovém polštářku, deset krátkých nehtů pokrytých lesklým přirozeným mléčně růžovým stavebním gelem",
  },
  takeaways: [
    "Gel lak je nátěr, **stavební gel je kostra**: hustý gel, který se sám vyrovná a vytvrdne ve vrstvu, jež podpírá přírodní nehet.",
    "Stavební gel se hodí na tenké, měkké nehty, které se snadno lámou. **Nezrychluje růst nehtů** a neléčí je.",
    "Vrstva je tenká u kůžičky, tenká u špičky a nejsilnější v **apexu**, který leží nad zátěžovou oblastí.",
    "Odlupování u kůžičky má obvykle původ ve spěchané přípravě, v gelu na kůži, v tlusté hraně na okraji nebo ve vrstvě bez apexu.",
    "Obvyklé je **doplnění každé 3–4 týdny**, při kterém se apex znovu vytvoří. Pokud stará vrstva stále dobře drží, nemusí se sundávat celá.",
  ],
  intro: [
    "Co je stavební gel na nehty a proč ho chce každá klientka se slabými nehty? Je to hustý gel, často zvaný BIAB, zkratka z anglického „builder in a bottle“ (stavební gel v lahvičce). Nanesený na přírodní nehet vytvoří konstrukci, díky které je nehet pevný a přitom vypadá přirozeně. Stejná služba, provedená bez pochopení toho, jak funguje, se odlupuje, nehty se lámou a klientka se nevrátí.",
    "Článek vychází z lekce VaraaAi Academy „Stavební gel: pochopte ho pro pevné a krásné nehty“ z kurzu Nehty. Na konci rozeznáte stavební gel od gel laku, budete vědět, kterým klientkám se hodí a které by měly počkat, pochopíte, proč musí mít gel tvar, a dokážete klientce vysvětlit, proč jsou pravidelná doplnění důležitá.",
  ],
  sections: [
    {
      id: "stavebni-gel-na-nehty-biab-a-gel-lak-v-cem-je-rozdil",
      title: "Stavební gel na nehty (BIAB) a gel lak: v čem je rozdíl",
      blocks: [
        { p: "Oba se vytvrzují v lampě a oba jsou v lahvičce, takže klientky často předpokládají, že je to totéž. Mají ale jinou práci. Gel lak je řídký a tenký a slouží hlavně k barvě. Je pružný a ohýbá se s nehtem, ale nehet nijak nevyztuží. Stavební gel je mnohem hustší, jako med. Položený na nehet sám rozteče do roviny, čemuž designérky říkají samovyrovnávací. Po vytvrzení v lampě se z něj stane konstrukce, která podpírá přírodní nehet." },
        { img: { src: img("builder-gel-dac-sanh-nhu-mat-ong"), alt: "Ruka v rukavici zvedá štětec z lahvičky, hustý čirý růžový stavební gel pomalu stéká zpět do hrdla v silném proudu", caption: "Stavební gel je hustý a teče pomalu. Právě ta hustota umožňuje designérce vrstvě dát tvar." } },
        {
          table: {
            head: ["Srovnání", "Gel lak", "Stavební gel"],
            rows: [
              ["Konzistence", "Řídký a tenký", "Hustý jako med, sám se vyrovnává"],
              ["Hlavní úkol", "Barva", "Konstrukce, která podpírá přírodní nehet"],
              ["Po vytvrzení", "Pružný, ohýbá se s nehtem, nehet nevyztuží", "Tuhá vrstva, která brání ohýbání nehtu"],
              ["Tloušťka a teplo", "Tenká vrstva", "Silnější vrstva; klientky v prvních vteřinách často cítí teplo"],
            ],
          },
        },
        { p: "Nejkratší způsob, jak si to zapamatovat: lak je nátěr, stavební gel je kostra. Jedna sada může mít obojí, konstrukci dole a barvu navrchu. Pokud si u barevné části ještě nejste jistí, přečtěte si nejdřív [co je gel lak a proč drží](lesson:gel-hieu-dung)." },
      ],
    },
    {
      id: "dve-skupiny-stavebnich-gelu-soak-off-a-tvrdy-gel",
      title: "Dvě skupiny stavebních gelů: soak-off a tvrdý gel",
      blocks: [
        { p: "Než otevřete novou lahvičku, zjistěte, do které skupiny patří, protože se sundávají úplně jinak." },
        {
          table: {
            head: ["Skupina", "Co zahrnuje", "Sundání"],
            rows: [
              ["Soak-off", "Většina stavebních gelů v lahvičce prodávaných jako BIAB, plus husté báze a rubber base", "Rozpouští se v acetonu"],
              ["Tvrdý gel", "Stavební gel, který se v acetonu nerozpouští", "Sbrušuje se"],
            ],
          },
        },
        { img: { src: img("tho-nail-doc-huong-dan-tren-chai-gel"), alt: "Nehtová designérka v krémovém topu stojí u kamenné police s lahvičkami gelu a drží malou lahvičku, aby si přečetla etiketu na zadní straně" } },
        { note: "Tři věci si přečtěte v pokynech výrobce, než produkt použijete: jak se sundává, jak dlouho se vytvrzuje a v jaké lampě. Údaje jedné značky nikdy nepřenášejte na lahvičku jiné značky.", kind: "info", title: "Čtěte pokyny výrobce" },
        { p: "Jak každý typ sundat bez ztenčení přírodního nehtu, je popsáno v lekci [jak řádně sundat gel](lesson:thao-gel)." },
      ],
    },
    {
      id: "komu-se-stavebni-gel-hodi-a-kdo-by-mel-pockat",
      title: "Komu se stavební gel hodí a kdo by měl počkat",
      blocks: [
        { p: "Nejlepší kandidátka má tenké, měkké nehty, které se snadno ohýbají, na špičce se třepí do vrstev a lámou se, jakmile trochu povyrostou. Konstrukce zabrání tomu, aby se nehet každý den ohýbal, takže si klientka může nechat délku vlastních nehtů." },
        { img: { src: img("mong-mong-tach-lop-o-dau-mong"), alt: "Detail tenkého přírodního nehtu, jehož špička se rozštěpila do vrstev a odlupuje se v čirých šupinkách", caption: "Tenké nehty, které se na špičce odlupují: právě ty konstrukce ze stavebního gelu chrání nejlépe." } },
        { note: "Stavební gel nezrychluje růst nehtů a neléčí je. Chrání je, aby se nelámaly, zatímco rostou. Neslibujte klientce, že jí gel nehty zlepší.", kind: "warn", title: "Buďte přesní v tom, co gel dělá" },
        { p: "Jsou tři případy, kdy službu nedělejte, nebo zatím ne:" },
        {
          ul: [
            "**Nehty, které patří k lékaři.** Nehet odlepený od lůžka, změněný na barvu nebo ztluštělý, nebo kůže kolem nehtu oteklá, zarudlá či s hnisem. Neošetřujte a doporučte klientce lékaře.",
            "**Klientka, která už na gel reagovala.** Příznaky jsou svědění, zarudnutí nebo puchýře kolem nehtů po dřívějších sadách.",
            "**Nehty ukousané až na doraz.** Gel musí přilnout k přírodnímu nehtu. Když je nehtu velmi málo, není čeho se držet a gel skončí těsně u kůže. U těchto klientek je často lepší nejdřív nehty chvíli ošetřovat, než povyrostou, a stavbu udělat až potom.",
          ],
        },
        { img: { src: img("mong-can-sat-chua-nen-lam-builder-gel"), alt: "Dvě ruce položené na krémovém ručníku, nehty ukousané docela nakrátko s rozedranými okraji a suchou kůží kolem" } },
        { p: "Jak poznat příznaky, kdy je třeba říct ne, je v lekci [Kdy službu neprovádět](lesson:khi-nao-khong-lam) v kurzu Hygiena a bezpečnost." },
      ],
    },
    {
      id: "co-je-apex-a-jak-ma-byt-vrstva-stavebniho-gelu-postavena",
      title: "Co je apex a jak má být vrstva stavebního gelu postavená",
      blocks: [
        { p: "Dobrá sada se stavebním gelem není stejně tlustá jako prkno. Má tvar: tenká přímo u kůžičky, tenká na špičce a nejsilnější v jednom bodě, kterému se říká **apex**." },
        { p: "Důvod je v tom, jak nehet snáší zátěž. Klientka denně píše na klávesnici, otevírá víčka a zapíná knoflíky. Nehet se tlačí nahoru a má tendenci se lámat na jednom místě: tam, kde opouští nehtové lůžko a začíná volný okraj. To je zátěžová oblast. Apex leží přímo nad ní, jen o kousek za ní. Gel je tam nejsilnější a funguje jako nosný trám, takže se nehet neohýbá. Úplně plochá vrstva dělá pravý opak: nehet se každý den dál ohýbá nahoru a dolů a gel se postupně zvedá." },
        { img: { src: img("diem-apex-builder-gel-nhin-tu-canh-ben"), alt: "Prst viděný z boku, čirý růžový stavební gel tvoří měkkou křivku, která je nejvyšší zhruba uprostřed nehtu", caption: "Pohled z boku: tenká u kůžičky i u špičky, nejvyšší v apexu." } },
        { p: "Když se na nehet podíváte zepředu, od špičky, má křivku jako písmeno C. Gel musí tuto C-křivku sledovat rovnoměrně na obou stranách. Podél bočních stěn zůstává gel štíhlý a úhledný, rovně podél okraje nehtu, nikdy se nevyboulí a nesteče na kůži." },
        { img: { src: img("do-cong-chu-c-nhin-tu-dau-mong"), alt: "Špička prstu mířící přímo na objektiv, volný okraj pokrytý gelem má na obou stranách stejný oblouk ve tvaru C" } },
        { note: "Zvykněte si kontrolovat každý nehet ze tří pohledů: shora, z boku a zepředu. Jen shora je plochou vrstvu nebo vrstvu, která se na jednu stranu naklání, velmi těžké poznat.", kind: "tip", title: "Tři pohledy" },
      ],
    },
    {
      id: "proc-se-stavebni-gel-po-tydnu-u-kuzicky-odlupuje",
      title: "Proč se stavební gel po týdnu u kůžičky odlupuje",
      blocks: [
        { p: "Klientka, která se po týdnu vrátí s odlepeným gelem u kůžičky, je jeden z nejčastějších problémů této služby. Obvykle jde o jednu ze čtyř příčin." },
        {
          table: {
            head: ["Příčina", "Co se stane", "Jak tomu předejít"],
            rows: [
              ["Spěchaná příprava", "Na nehtu je olej, vlhkost nebo lesk, případně na plotýnce zůstal tenký film kůžičky, takže gel nemůže přilnout", "Pracujte nasucho, film odstraňte, setřete lesk, odmastěte a nedotýkejte se nehtu prsty"],
              ["Gel se dotýká kůže", "Gel steče do koutků nebo na kůžičku; kůže roste a gel zvedá", "Nechte mezi gelem a kůží mezeru tenkou jako vlas"],
              ["Příliš tlusté okraje", "Na okraji vznikne hrana, která od lehkého zachycení odskočí", "Držte gel tenký u kůžičky i podél bočních stěn"],
              ["Žádný apex", "Nehet se každý den ohýbá, dokud to gel nevydrží", "Vytvořte nejvyšší bod nad zátěžovou oblastí"],
            ],
          },
        },
        { img: { src: img("loi-gel-tran-vao-da-o-chan-mong"), alt: "Detail červeného gelového nehtu, kde gel přesáhl nehet na kůži u kůžičky i v koutcích", caption: "Tento obrázek ukazuje chybu: gel zaplavil kůži u kůžičky. Taková vrstva se s růstem kůže zvedá a nevytvrzený gel na kůži může vést i k alergii." } },
      ],
    },
    {
      id: "paleni-stavebniho-gelu-v-lampe-a-riziko-alergie-na-gel",
      title: "Pálení stavebního gelu v lampě a riziko alergie na gel",
      blocks: [
        { p: "Gel při vytvrzování uvolňuje teplo, a čím je vrstva tlustší, tím víc. Stavební gel je tlustší než gel lak, takže klientky v prvních vteřinách často cítí pálení. Mnoho lamp má režim s nízkým teplem a někteří výrobci doporučují krátké předvytvrzení na několik vteřin, aby gel ztuhl před plným vytvrzením. Řiďte se pokyny značky, kterou používáte." },
        { img: { src: img("den-led-ho-builder-gel"), alt: "Bílá kopulovitá LED lampa na nehty na kamenném stole, žárovky uvnitř svítí fialovomodře" } },
        {
          ul: [
            "Když klientka cítí teplo, nechte ji ruku na pár vteřin vytáhnout, pak ji vraťte a vytvrzujte po celou dobu. Klientku nikdy nenuťte bolest snášet: příliš velké teplo může poškodit nehtové lůžko.",
            "Pracujte ve dvou středních vrstvách místo jedné velmi tlusté. Tenčí vrstva se méně zahřívá a vytvrdí se rovnoměrněji.",
            "Vytvrzování nepřerušujte v půlce. Nedovytvrzený gel se snadno odlupuje a spíš způsobí alergii.",
          ],
        },
        { h3: "Tři pravidla k alergii" },
        {
          ol: [
            "Nevytvrzený gel se nikdy nedotkne kůže klientky ani vaší.",
            "Gel se musí vytvrdit úplně: lampa typu, který značka doporučuje, po celou dobu a bez příliš tlustých vrstev.",
            "Prach z pilování se odsává, nikdy se neodfukuje, protože i prach z nedovytvrzeného gelu může způsobit alergii.",
          ],
        },
        { note: "V EU musí nehtové produkty obsahující HEMA nést označení „pouze pro profesionální použití“ a „může vyvolat alergickou reakci“ ([nařízení (EU) 2020/1682](https://eur-lex.europa.eu/eli/reg/2020/1682/oj/eng)). Nehtové produkty obsahující TPO jsou zakázané, takže zkontrolujte zásoby ve svém salonu. Pravidla se v jednotlivých zemích liší, proto si ověřte ta, která platí tam, kde pracujete.", kind: "warn", title: "Pravidla pro složení" },
        { p: "Víc je v lekci [Alergie a chemické látky](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "jak-casto-potrebuje-stavebni-gel-doplnit-a-co-rict-klientce",
      title: "Jak často potřebuje stavební gel doplnit a co říct klientce",
      blocks: [
        { p: "Jak nehet roste, gel se pomalu posouvá ke špičce a bere s sebou apex. Konstrukce se posune dopředu, nehet je nahoře těžký a snáz se láme a odlupuje. Proto se klientka obvykle vrací každé 3–4 týdny na doplnění: designérka starou vrstvu zbrousí tenčí, překryje novou narostlou část u kůžičky a znovu vytvoří apex na správném místě." },
        { img: { src: img("builder-gel-moc-ra-can-dam-lai"), alt: "Detail narostlého nehtu se stavebním gelem, u kůžičky je vidět pás holého přírodního nehtu bez gelu", caption: "Po několika týdnech je u kůžičky vidět narostlá část a apex se posunul ke špičce." } },
        { p: "Pokud stará vrstva stále dobře drží, můžete dělat mnoho doplnění, aniž byste ji celou sundávali. Přírodní nehet se tak ušetří dalšího a dalšího sundávání." },
        { p: "Zbytek je upřímný rozhovor s klientkou. Stačí jedna věta: „Tahle vrstva chrání vaše nehty, aby se nelámaly a mohly povyrůst. Růst nezrychlí.“ Pak dodejte:" },
        {
          ul: [
            "Když se gel odlepuje, neloupejte ho ani nepáčte. Vraťte se do salonu.",
            "Na mytí nádobí a úklid noste rukavice.",
            "Každý den si na kůži kolem nehtů naneste olejíček na nehtovou kůžičku.",
          ],
        },
        { p: "Klientka, která tomu rozumí, pomáhá o své nehty pečovat. Až bude teorie jasná, přejděte k praktickému článku [jak nanést stavební gel na přírodní nehty](lesson:builder-gel) a projděte si ho krok za krokem." },
      ],
    },
    {
      id: "doplneni-stavebniho-gelu-v-kalendari-rezervaci-vaseho-salonu",
      title: "Doplnění stavebního gelu v kalendáři rezervací vašeho salonu",
      blocks: [
        { p: "Stavební gel stojí na pravidelných doplněních, proto by ho salon měl nabízet jako samostatnou službu. Ve VaraaAi [přidáte službu](lesson:dich-vu) „Doplnění stavebního gelu“ s dobou, kterou ve vašem salonu skutečně trvá, a další doplnění zapíšete do [kalendáře rezervací](lesson:lich-hen), ještě než klientka odejde. Klientka, která už má datum, málokdy nechá gel přerůst a doma na něm dloubá." },
      ],
    },
  ],
  faq: [
    {
      q: "Je stavební gel na nehty to samé co BIAB?",
      a: "BIAB, zkratka z „builder in a bottle“, je to, čemu mnoho salonů říká stavební gel v lahvičce. Většina stavebních gelů v lahvičce je soak-off, stejná skupina jako husté báze a rubber base. Existuje i tvrdý gel, který se v acetonu nerozpouští a musí se sbrousit.",
    },
    {
      q: "Jaký je rozdíl mezi stavebním gelem a gel lakem?",
      a: "Gel lak je tenký a řídký, slouží hlavně k barvě a nehet nijak nevyztuží. Stavební gel je mnohem hustší, sám se vyrovnává a vytvrdne v konstrukci, která podpírá přírodní nehet. Gel lak se dá nanést navrch na vrstvu stavebního gelu.",
    },
    {
      q: "Zrychlí stavební gel růst nehtů, nebo je zpevní?",
      a: "Ne. Stavební gel nezrychluje růst nehtů a neléčí je. Chrání nehet před ohýbáním a lámáním, zatímco roste, díky čemuž si klientka může nechat délku přírodních nehtů.",
    },
    {
      q: "Kde má být apex stavebního gelu?",
      a: "Apex je místo, kde je gel nejsilnější. Leží nad zátěžovou oblastí, tedy tam, kde nehet opouští nehtové lůžko a začíná volný okraj, těsně za tímto bodem. Oblast u kůžičky a špička zůstávají tenké.",
    },
    {
      q: "Proč stavební gel v lampě pálí?",
      a: "Gel při vytvrzování uvolňuje teplo, u tlustších vrstev víc, a stavební gel je tlustší než gel lak. Když pálí, klientka ruku na pár vteřin vytáhne, pak ji vrátí a vytvrzování dokončí. Pomůže i režim s nízkým teplem nebo krátké předvytvrzení, pokud ho značka doporučuje, a dvě střední vrstvy místo jedné tlusté.",
    },
    {
      q: "Jak často se má stavební gel doplňovat?",
      a: "Obvykle každé 3–4 týdny. Jak nehet roste, apex se posouvá ke špičce, nehet je nahoře těžký a snáz se láme nebo odlupuje. Při doplnění se stará vrstva zbrousí tenčí, překryje se narostlá část a znovu se vytvoří apex. Pokud stará vrstva stále dobře drží, nemusí se sundávat celá.",
    },
  ],
  related: ["builder-gel", "gel-hieu-dung", "thao-gel-hieu-dung", "fill-mong-hieu-dung"],
};

export default article;
