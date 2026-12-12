import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khi-nao-khong-lam/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "kontraindikace-kosmetickych-procedur",
  lesson: "khi-nao-khong-lam",
  category: "safety",
  title: "Kontraindikace kosmetických procedur: kdy nedělat nehty, řasy, vlasy ani depilaci a jak odmítnout",
  metaTitle: "Kontraindikace kosmetických procedur: kdy odmítnout",
  metaDescription:
    "Kontraindikace kosmetických procedur: příznaky na nehtech, očích, pokožce hlavy a kůži, při kterých přestaňte, na co se ptát před službou a jak slušně odmítnout.",
  keyword: "kontraindikace kosmetických procedur",
  keywords: [
    "kontraindikace depilace",
    "gelové nehty při plísni nehtů",
    "prodloužení řas při zánětu spojivek",
    "depilace voskem a isotretinoin",
    "pedikúra u diabetiků",
    "jak slušně odmítnout klientku",
    "vši u kadeřníka",
  ],
  excerpt: "Vědět, kdy nepracovat, patří k řemeslu. Příznaky na nehtech, očích, pokožce hlavy a kůži, kdy má přednost lékař, a jak říct ne laskavě.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-xem-tay-khach-truoc-khi-lam"),
    alt: "Kosmetička v krémovém topu sedí u konzultačního stolku a před začátkem zvedá obě ruce klientky, aby si je zblízka prohlédla",
  },
  takeaways: [
    "Před každou službou udělejte dvě věci: **podívejte se** při dobrém světle, dokud je kůže i nehty čisté, a **zeptejte se** na pár krátkých otázek o alergiích, lécích, cukrovce, nedávné operaci nebo infekci.",
    "**Kosmetické profesionálky a profesionálové nediagnostikují.** Popište, co vidíte, doporučte lékaře nebo lékárníka a tím skončete.",
    "Změněná barva, ztluštělé, drolící se nebo odchlípené nehty; oteklá červená kůže nebo hnis; zarudlé, lepkavé oči; rány na pokožce hlavy nebo vši; spálená nebo porušená kůže: na tom místě nepracujte.",
    "Klientka nebo klient, kteří užívají isotretinoin nebo ho přestali užívat před méně než zhruba šesti měsíci, se nedepilují voskem.",
    "Když si nejste jistí, zda pokračovat, odpověď je **ne**.",
  ],
  intro: [
    "Kontraindikace kosmetických procedur se do hloubky učí zřídka, protože jdou proti každému instinktu pracovníka ve službách. Klientka dorazila, salon potřebuje zakázku a věta „je mi líto, dnes vám to udělat nemohu“ se říká těžko. Tmavý lak přes nazelenalý nehet ale nic nevyléčí. Problém jen skryje, dokud se nezhorší, a pak se klientka vrátí a vinu dá salonu.",
    "Tento článek vychází z lekce „Kdy zákaznici neošetřovat“ z kurzu Hygiena a bezpečnost ve VaraaAi Academy. Dozvíte se, na co se před každou službou dívat a ptát, které příznaky na nehtech, očích, pokožce hlavy a kůži znamenají, že musíte přestat, jak odmítnout a zachovat klientce důstojnost a kdy by neměl pracovat sám profesionál. Nenahrazuje lékařskou radu.",
  ],
  sections: [
    {
      id: "na-co-se-divat-a-na-co-se-ptat-pred-kazdou-sluzbou",
      title: "Na co se dívat a na co se ptát před každou službou",
      blocks: [
        { p: "Kontrola probíhá dřív, než vezmete do ruky nástroj. Dívejte se při dobrém světle, dokud jsou kůže a nehty ještě čisté, bez laku a bez čehokoli naneseného. Starý lak nebo vrstva make-upu skryje přesně to, co potřebujete vidět." },
        { p: "Pak položte pár krátkých otázek a odpovědi zapište na konzultační kartu:" },
        {
          ul: [
            "Máte nějaké alergie?",
            "Užíváte nějaké léky nebo se léčíte s kůží či očima?",
            "Máte cukrovku?",
            "Podstoupili jste v poslední době operaci nebo jste prodělali nějakou infekci?",
          ],
        },
        { img: { src: img("hoi-khach-va-ghi-phieu-tu-van"), alt: "Kosmetička píše na malou kartu na kamenném stolku a při tom si povídá s blonďatou klientkou, která sedí naproti", caption: "Pár krátkých otázek před službou, zapsaných na konzultační kartu." } },
        { note: "Ptejte se i stálých klientek a klientů znovu. Zdraví se v čase mění: kdo loni neužíval žádné léky, může se letos léčit.", kind: "tip", title: "Nevynechávejte stálé klientky" },
      ],
    },
    {
      id: "kosmeticke-profesionalky-nediagnostikuji-popiste-co-vidite",
      title: "Kosmetické profesionálky nediagnostikují: popište, co vidíte",
      blocks: [
        { p: "Kosmetička není lékařka a nepojmenovává nemoci. Nikdy neříkejte „máte plíseň“. Řekněte, co vidíte: „Vidím, že tento nehet změnil barvu a ztloustl. Myslím, že by se na něj měl nejdřív podívat lékař nebo lékárník.“" },
        { p: "Důvod je praktický: okem si nikdo nemůže být jistý. Ztluštělý nažloutlý nehet může být plíseň, může to být lupénka, anebo prostě následek let v těsných botách. Některé z toho se přenáší a jiné ne. Rozlišit to je práce zdravotníka. Naším úkolem je všimnout si, že něco není v pořádku, a včas přestat." },
        { p: "Pojmenovat nesprávnou nemoc může klientku zbytečně zranit nebo vyděsit. Popsat, co vidíte, je vždycky přesné a urazit se na tom je mnohem těžší." },
      ],
    },
    {
      id: "kontraindikace-u-nehtu-kdy-nenanaset-gel-ani-nedelat-manikur",
      title: "Kontraindikace u nehtů: kdy nenanášet gel ani nedělat manikúru",
      blocks: [
        { p: "Pokud vidíte kterýkoli z těchto příznaků, na tom nehtu ani na tom místě kůže nepracujte:" },
        {
          ul: [
            "Zelené, žluté nebo hnědé zbarvení.",
            "Ztluštělý, křehký, drolící se nehet.",
            "Nehtová ploténka odchlípená od nehtového lůžka.",
            "Oteklá, červená, bolestivá kůže kolem nehtu nebo hnis.",
            "Bradavice.",
            "Otevřené rány.",
          ],
        },
        { img: { src: img("mong-tay-nga-xanh-khong-nen-son-gel"), alt: "Detail špičky prstu podepřené rukou v černé rukavici, na přírodním nehtu je vidět nazelenale žlutě zbarvená plocha", caption: "Takto zbarvený nehet se lakem nepřekrývá; doporučte klientce, ať ho nechá prohlédnout lékaři nebo lékárníkovi." } },
        { img: { src: img("da-quanh-mong-sung-do"), alt: "Detail špičky prstu položeného na krémovém ručníku, kůže po straně a u kořene nehtu je mírně oteklá, růžovočervená a lesklejší než na sousedním prstu" } },
        { p: "Ostatní nehty, pokud jsou zdravé, udělat můžete. Nástroje použité ten den je třeba zpracovat velmi pečlivě, protože jinak přenesou choroboplodné zárodky na další klientku. Postup je v lekci [Nástroje po každé zákaznici](lesson:ve-sinh-dung-cu)." },
        { h3: "Nohy klienta s cukrovkou" },
        { p: "Tady je potřeba zvláštní péče. Nohy lidí s cukrovkou mohou mít sníženou citlivost, takže klient nemusí poznat příliš horkou vodu nebo malé říznutí a rány se hojí velmi pomalu." },
        {
          ul: [
            "Jen vlažná voda, žádné dlouhé namáčení.",
            "Žádné čepele, žádné řezání kůže.",
            "Pokud má noha vřed nebo ránu, neošetřujte ji. Doporučte lékaře nebo podiatra.",
          ],
        },
        { img: { src: img("kiem-tra-ban-chan-truoc-khi-lam-mong-chan"), alt: "Pedikérka v černých rukavicích sedí na nízké stoličce a před začátkem zvedá klientce bosou nohu, aby si prohlédla chodidlo", caption: "Zkontrolujte chodidlo a prostory mezi prsty dřív, než noha půjde do lázně." } },
      ],
    },
    {
      id: "oci-pokozka-hlavy-a-kuze-kdy-prestat-s-rasami-vlasy-nebo-dep",
      title: "Oči, pokožka hlavy a kůže: kdy přestat s řasami, vlasy nebo depilací",
      blocks: [
        { h3: "Řasy a obočí" },
        {
          ul: [
            "Oči zarudlé, svědivé, slzící nebo lepkavé.",
            "Ječné zrno nebo okraje víček oteklé, zarudlé či zaschlé.",
            "Drobné tečky přilepené ke kořenům řas a silné svědění řas.",
            "Po operaci očí nebo očním zánětu: počkejte, až lékař dá souhlas.",
            "Klientka, která reagovala na lepidlo na řasy nebo na barvu: ten přípravek už ne.",
          ],
        },
        { img: { src: img("mat-do-co-leo-khong-noi-mi"), alt: "Detail tváře ženy, jedno oko zarudlé a mírně slzící, horní víčko oteklé a růžové s drobnou bulkou na řasové linii" } },
        { p: "Reakce na lepidlo a barvu jsou podrobně vysvětleny v lekci [Alergie a chemie](lesson:di-ung-hoa-chat)." },
        { h3: "Vlasy a pokožka hlavy" },
        {
          ul: [
            "Vši a hnidy přilepené na vlasech.",
            "Rány nebo otevřené oděrky na pokožce hlavy.",
            "Kulaté, zarudlé, šupinaté skvrny.",
            "Silné nebo ložiskové vypadávání vlasů bez zjevné příčiny.",
          ],
        },
        { p: "Pokud najdete vši, nepanikařte a neříkejte to nahlas. Přestaňte, řekněte to klientce v soukromí a doporučte návštěvu lékárny. Potom vyperte ručníky a důkladně znovu zpracujte hřebeny, nůžky a pláštěnku." },
        { img: { src: img("kiem-tra-da-dau-truoc-khi-lam-toc"), alt: "Kadeřnice v černé zástěře a rukavicích rozděluje ocasem hřebenu vlasy klientky, která sedí zády, a prohlíží si pokožku hlavy", caption: "Rozdělte vlasy a prohlédněte pokožku hlavy, dokud jsou ještě suché, před mytím a mícháním barvy." } },
        { h3: "Kůže, spa a depilace" },
        {
          ul: [
            "Spálená kůže.",
            "Porušená nebo infikovaná kůže.",
            "Opar na rtech.",
            "Vyrážky, které mohou být nakažlivé.",
          ],
        },
        { p: "Před depilací voskem je jedna otázka, kterou kladete vždy: užívá klientka nějaký lék na akné nebo krém s retinoidem? Tablety na akné isotretinoin způsobují, že je kůže tenká a křehká, a vosk může strhnout vrstvu kůže. Pokud je klientka užívá nebo je přestala užívat před méně než zhruba šesti měsíci, voskem nedepilujte; pokud to vyhovuje, můžete nabídnout šetrnější metodu, například vytrhávání pinzetou. U krémů se řiďte pokyny značky vosku a radou lékaře, který je předepsal." },
        { img: { src: img("hoi-ve-kem-retinoid-truoc-khi-wax"), alt: "Klientka v krémovém županu sedí na kraji kosmetického lehátka a před depilací podává terapeutce k prohlédnutí bílou tubu s krémem" } },
      ],
    },
    {
      id: "jak-klientku-slusne-odmitnout-a-zachovat-ji-dustojnost",
      title: "Jak klientku slušně odmítnout a zachovat jí důstojnost",
      blocks: [
        { p: "Slova jsou v této lekci nejtěžší. Klientka si váš postoj z té půlminuty bude pamatovat dlouho." },
        {
          table: {
            head: ["Dělejte", "Vyhněte se"],
            rows: [
              ["Mluvte v soukromí a tiše, mimo doslech ostatních klientek", "Vysvětlování nahlas, aby to slyšel celý salon"],
              ["Mluvte o bezpečí klientky", "Mluvit o vlastním strachu"],
              ["Nabídněte jinou cestu: ostatní nehty, jinou službu nebo nový termín, až lékař řekne, že je to v pořádku", "Říct ne a nechat klientku odejít s prázdnou"],
              ["Zachovejte normální výraz a odstup", "Dívat se znechuceně, ustoupit, nasadit si další rukavice"],
            ],
          },
        },
        { img: { src: img("tu-choi-khach-noi-rieng-noi-nho"), alt: "Kosmetička sedí těsně vedle klientky v tichém koutě salonu, naklání se k ní a tiše mluví, jednu ruku lehce položenou na klientčině paži", caption: "Soukromý kout, tichý hlas a nabídka nového termínu." } },
        { note: "Jedna věta, která funguje vždycky: „Chci, abyste vypadali dobře a byli v bezpečí, a proto bych tuto část dnes raději vynechali.“", kind: "tip", title: "Věta, kterou můžete použít" },
        { p: "Některé klientky budou trvat na svém: „To je v pořádku, jen to udělejte, je to moje odpovědnost.“ Přesto to neděláte. Takový slib červené oko nevyčistí ani ránu nezahojí. Řekněte jemně znovu: „Říkám ne, protože mi na vás záleží.“" },
        { p: "Odmítnutí ve správnou chvíli klientky neodpuzuje. Lidé, kterým se řekne pravda a kterým se zachová důstojnost, se obvykle vracejí a věří vám víc než dřív. Přijít o jednu rezervaci dnes je lepší než přijít o dobré jméno celého salonu." },
      ],
    },
    {
      id: "zapiste-to-a-klientku-znovu-objednejte",
      title: "Zapište to a klientku znovu objednejte",
      blocks: [
        { p: "Po odmítnutí zapište do záznamu klientky tři věci: datum, co jste viděli a co jste doporučili. Pište jen to, co jste viděli, nikdy název nemoci. Jde o zdravotní údaj, takže ho zapisujte jen se souhlasem klientky a držte ho v přísné důvěrnosti." },
        { p: "Ve VaraaAi je na to místo interní poznámky v profilu klientky, které vidí jen salon; viz lekce [Kniha zákazníků](lesson:khach-hang). Klientku také hned znovu objednejte v [kalendáři](lesson:lich-hen), aby viděla, že nebyla odmítnuta nadobro, jen přesunuta na bezpečnější den." },
      ],
    },
    {
      id: "kdy-by-nemel-pracovat-sam-profesional",
      title: "Kdy by neměl pracovat sám profesionál",
      blocks: [
        { p: "Pravidlo zastavení platí oběma směry. Zdrojem infekce může být i profesionál." },
        {
          table: {
            head: ["Váš stav", "Co dělat"],
            rows: [
              ["Malé čisté říznutí na ruce", "Voděodolná náplast, pak rukavice"],
              ["Rána na ruce, která je oteklá, zarudlá nebo hnisá", "Nedotýkejte se klientů a navštivte lékaře"],
              ["Horečka, průjem, zvracení, zánět spojivek nebo jiné nakažlivé onemocnění", "Zůstaňte doma"],
            ],
          },
        },
        { img: { src: img("tho-dan-bang-kin-nuoc-len-vet-xuoc-o-tay"), alt: "Kosmetička v krémovém topu si lepí náplast na vlastní špičku prstu, vedle ní leží krabice černých nitrilových rukavic" } },
        { p: "Majitelé salonů by měli zaměstnancům jasně říct, že nemocenská není provinění. Jeden pracovník, který pracuje nemocný, může za jediný den nakazit mnoho klientů. Jak správně nosit a měnit rukavice, je v lekci [Hygiena rukou, rukavice a ochranné pomůcky](lesson:rua-tay-gang-tay)." },
        { note: "Pravidla, kdy je nutné službu odmítnout, se v jednotlivých zemích liší. Tento článek nenahrazuje radu lékaře.", kind: "warn", title: "Upozornění" },
      ],
    },
  ],
  faq: [
    {
      q: "Můžu mít gelové nehty při plísni nehtů?",
      a: "Nehtová designérka nepozná, zda má nehet plíseň, protože okem si nikdo nemůže být jistý. Nehet, který je zelený, žlutý nebo hnědý, ztluštělý, drolící se nebo odchlípený od lůžka, by ale gel dostat neměl. Lak nic nevyléčí a problém jen skryje, dokud se nezhorší. Nechte ho nejdřív prohlédnout lékaři nebo lékárníkovi.",
    },
    {
      q: "Můžu si nechat prodloužit řasy při zánětu spojivek nebo ječném zrnu?",
      a: "Ne. Zarudlé, svědivé, slzící nebo lepkavé oči, ječné zrno nebo oteklé, zarudlé, zaschlé okraje víček jsou příznaky, že je třeba přestat. Po očním zánětu nebo operaci očí počkejte s prodloužením řas, dokud lékař nedá souhlas.",
    },
    {
      q: "Je možná depilace voskem při užívání isotretinoinu?",
      a: "Ne. Isotretinoin způsobuje, že je kůže tenká a křehká, a vosk může strhnout vrstvu kůže. Žádná depilace voskem během léčby ani zhruba šest měsíců po jejím ukončení. U krémů s retinoidy se řiďte pokyny značky vosku a radou lékaře, který je předepsal.",
    },
    {
      q: "Může mít člověk s cukrovkou pedikúru v salonu?",
      a: "Ano, pokud na noze není vřed ani rána, ale vyžaduje to zvláštní péči: jen vlažná voda, žádné dlouhé namáčení, žádné čepele a žádné řezání kůže. Nohy postižené cukrovkou mohou mít sníženou citlivost a drobné rány se hojí pomalu. S vředem nebo ránou se neošetřuje; klient má navštívit lékaře nebo podiatra.",
    },
    {
      q: "Co má udělat kadeřnice, když najde vši?",
      a: "Přestat, nepanikařit a neříkat to nahlas. Říct to klientovi v soukromí a doporučit návštěvu lékárny. Potom vyprat ručníky a důkladně znovu zpracovat hřebeny, nůžky a pláštěnku, než se použijí u někoho dalšího.",
    },
    {
      q: "Pokračovat, když klientka řekne „jen to udělejte, je to moje odpovědnost“?",
      a: "Ne. Takový slib červené oko nevyčistí ani ránu nezahojí. Jemně zopakujte, že odmítáte kvůli bezpečí klientky, a nabídněte jinou cestu: práci na zdravých místech, jinou službu nebo nový termín.",
    },
  ],
  related: ["di-ung-hoa-chat", "xu-ly-su-co", "ve-sinh-dung-cu", "rua-tay-gang-tay"],
};

export default article;
