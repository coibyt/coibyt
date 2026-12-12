import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cay-mat-hay-di-ung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "paleni-oci-po-prodlouzeni-ras",
  lesson: "cay-mat-hay-di-ung",
  category: "tips",
  title: "Pálení očí po prodloužení řas: výpary lepidla, nebo alergie na lepidlo na řasy?",
  metaTitle: "Pálení očí po prodloužení řas: výpary, nebo alergie?",
  metaDescription:
    "Pálení očí po prodloužení řas bývá z výparů lepidla a týž den ustoupí. Alergie se projeví za 1–2 dny svědícími, oteklými, zarudlými víčky. Jak je rozlišit.",
  keyword: "pálení očí po prodloužení řas",
  keywords: ["alergie na lepidlo na řasy", "příznaky alergie na prodloužení řas", "oteklá víčka po prodloužení řas", "výpary lepidla na řasy", "test snášenlivosti prodloužení řas", "svědění očí po prodloužení řas"],
  excerpt: "Pálení a slzení očí hned po návštěvě bývá z výparů lepidla. Svědící, oteklá, zarudlá víčka za den nebo dva ukazují na alergii. Jak je rozlišit a co dělat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"),
    alt: "Mladá žena s čerstvě nalepenými prodlouženými řasami se v světlém salonu usmívá a kapesníkem otírá koutek mírně zarudlého, slzícího oka",
  },
  takeaways: [
    "**Výpary lepidla** obvykle způsobují pálení a slzení očí během návštěvy nebo hned po ní a týž den to ustoupí.",
    "**Alergie na lepidlo** se obvykle projeví později, asi za 1–2 dny: svědící, oteklá, zarudlá víčka, která sama neustoupí.",
    "Pokud vás na lehátku pálí oči, mějte je zavřené a hned to řekněte stylistce. Neotevírejte je a netřete si je.",
    "Pokud máte podezření na alergii, kontaktujte salon, aby řasy sundal, a zeptejte se lékaře. Otok, bolest nebo rozmazané vidění znamenají okamžitou návštěvu lékaře.",
    "Před první celou sadou si nechte udělat test snášenlivosti s několika řasami a počkejte 24–48 hodin.",
  ],
  intro: [
    "Pálení očí po prodloužení řas potká v nějakém okamžiku spoustu lidí a většinou je neškodné: lepidlo při tvrdnutí uvolňuje trochu výparů, oči chvíli slzí a je po všem. Alergie na lepidlo na řasy je něco jiného. Přichází později, vypadá jinak a vyžaduje jinou reakci. Když víte, co je co, ušetříte si starosti zbytečně, ale také nepřejdete něco, co pozornost zaslouží.",
    "Tento článek vychází z lekce „Pálení od výparů lepidla, nebo alergie na lepidlo na řasy? Jak to poznat“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Není to lékařská rada. Má vám pomoci posoudit, kdy to přečkat, kdy volat salon a kdy navštívit lékaře.",
  ],
  sections: [
    {
      id: "proc-vas-po-prodlouzeni-ras-mohou-palit-oci",
      title: "Proč vás po prodloužení řas mohou pálit oči",
      blocks: [
        { p: "Lepidlo na řasy rychle tuhne, protože reaguje s vlhkostí ve vzduchu, a při tuhnutí uvolňuje malé množství výparů. Ležíte se zavřenýma očima, ale když se víčka byť jen trochu rozevřou, výpary se dostanou dovnitř a oči pálí a slzí. To je podráždění: přímá reakce oka na výpary, imunitní systém se do toho nezapojuje." },
        { p: "Alergie funguje jinak. Imunitní systém se naučí reagovat na složku lepidla a to obvykle chvíli trvá, neděje se to hned. Někteří lidé nosí prodloužení roky bez problémů a pak začnou reagovat, takže dobrá zkušenost naposledy není zárukou pro příště." },
        { note: "Stylistky používají podložky pod oči a lepidlo drží dál od kůže. Oči se přesto liší v citlivosti, takže mírné pálení se může objevit i při pečlivé práci.", kind: "info", title: "Mírné pálení není znamením nedbalé práce" },
      ],
    },
    {
      id: "vypary-lepidla-nebo-alergie-jak-to-poznat",
      title: "Výpary lepidla, nebo alergie: jak to poznat",
      blocks: [
        { p: "Rozlišíte to čtyřmi otázkami: kdy to začalo, jak to vypadá, jak dlouho to trvá a co s tím dělat." },
        {
          table: {
            head: ["", "Pálení od výparů lepidla", "Alergie na lepidlo"],
            rows: [
              ["Kdy", "Během návštěvy nebo hned po ní", "Obvykle za 1–2 dny"],
              ["Příznaky", "Pálení, slzící oči, možná trochu zarudnutí", "Svědící, oteklá, zarudlá víčka"],
              ["Jak dlouho", "Obvykle týž den ustoupí", "Sama nepřejde, příště může být horší"],
              ["Co dělat", "Mějte oči zavřené, řekněte to stylistce", "Salon řasy sundá, zeptejte se lékaře"],
            ],
          },
        },
        { h3: "Pálení od výparů: přijde brzy, rychle odejde" },
        { p: "Cítíte to vleže nebo právě když se posadíte a otevřete oči. Tečou slzy a bělmo může být trochu narůžovělé. Za pár hodin se obvykle cítíte lépe a večer je to většinou pryč." },
        { img: { src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"), alt: "Detail ženy s novými prodlouženými řasami, oči má slzící a trochu narůžovělé a přitlačuje bílý kapesník ke koutku jednoho oka", caption: "Pálení a slzy hned po návštěvě obvykle pocházejí z výparů lepidla." } },
        { h3: "Alergie: přijde pozdě, neustoupí" },
        { p: "Návštěva proběhne dobře, ale další ráno nebo za dva dny začnou víčka svědit, otékat a rudnout. Reakce je na víčkách a kolem linie řas, nejde jen o slzící oči. Neodezní tak, jak odeznívá pálení od výparů, a pokud pokračujete se stejným lepidlem, příští reakce může být silnější." },
        { img: { src: img("mi-mat-sung-do-mot-hai-ngay-sau-khi-noi-mi"), alt: "Žena s prodlouženými řasami s mírně oteklými narůžovělými horními víčky se u okna s ustaraným výrazem dívá do kamery a drží si látku u tváře", caption: "Svědící, oteklá, zarudlá víčka za den nebo dva ukazují na alergii." } },
      ],
    },
    {
      id: "kdyz-vas-na-lehatku-pali-oci",
      title: "Když vás na lehátku pálí oči",
      blocks: [
        { ol: [
          "Mějte oči zavřené. Při koukání se dovnitř dostane víc výparů.",
          "Hned to řekněte stylistce, nahlas nebo zvednutím ruky. Může na chvíli přestat, aby se výpary vyvětraly, a pak pokračovat.",
          "Netřete si oči, ani během návštěvy, ani po ní. Tření obtíže zhoršuje a tahá za čerstvé řasy.",
        ] },
        { p: "Říct to není nepříjemnost. Stylistka to potřebuje vědět, aby se mohla přizpůsobit, a kdo leží v pohodlí, leží klidněji, takže je výsledek lepší. Co před návštěvou vynechat, aby byla pohodlná, najdete v článku [co nedělat před prodloužením řas](lesson:truoc-khi-noi-mi)." },
      ],
    },
    {
      id: "kdyz-mate-podezreni-na-alergii-na-lepidlo-na-rasy",
      title: "Když máte podezření na alergii na lepidlo na řasy",
      blocks: [
        { p: "Pokud jsou víčka den nebo dva po návštěvě svědící, oteklá nebo zarudlá, kontaktujte salon. Prodloužení sundá vhodným odstraňovačem, což je mnohem šetrnější než odtrhávání doma. Zároveň se kvůli očím zeptejte lékaře." },
        { p: "Potom si nedomlouvejte další doplnění, jako by se nic nestalo. Řekněte salonu, co jste prožívali, a než si prodloužení řas necháte udělat znovu, poraďte se s lékařem." },
        { note: "Pokud je oko silně oteklé, bolí nebo je rozmazané vidění, nečekejte: okamžitě navštivte lékaře.", kind: "warn", title: "Kdy ihned k lékaři" },
        { p: "Širší pohled na alergie při kosmetických službách, od gel laku po barvu na vlasy, najdete v článku [alergie na gelové nehty, lepidlo na řasy a barvu na vlasy](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "prevence-test-snasenlivosti-pred-prvni-sadou",
      title: "Prevence: test snášenlivosti před první sadou",
      blocks: [
        { p: "Před první sadou je bezpečným začátkem test snášenlivosti. Stylistka nalepí pár umělých řas ve vnějším koutku, vy jdete domů a čekáte 24 až 48 hodin. Pokud na víčkách nevznikne svědění, otok ani zarudnutí, přijdete na celou sadu." },
        { img: { src: img("thu-keo-vai-soi-mi-o-duoi-mat-truoc-lan-dau"), alt: "Ruce v rukavicích se dvěma pinzetami nalepují několik umělých řas ve vnějším koutku zavřeného oka klientky s bílou podložkou pod okem", caption: "Test snášenlivosti: jen pár řas ve vnějším koutku, pak 24–48 hodin před celou sadou." } },
        { ul: [
          "Stojí vás to jednu krátkou návštěvu navíc, ale pokud zareagujete, jde o hrstku řas, ne o celou sadu.",
          "Čistý test snášenlivosti je dobré znamení, ne doživotní záruka; alergie se mohou rozvinout později.",
          "Pokud jste už dříve reagovali na lepidlo, kosmetiku nebo barvu, zmiňte to při konzultaci.",
        ] },
        { p: "První celá sada nějakou dobu trvá a kde se čas ztrácí, vysvětluje článek [jak dlouho trvá prodloužení řas](lesson:noi-mi-lan-dau-2-tieng). Test snášenlivosti před první sadou si domluvíte v salonu nebo si ho ve VaraaAi [rezervujete v salonu Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Je normální, že mě po prodloužení řas pálí oči?",
      a: "Pálení a slzení během návštěvy nebo hned po ní obvykle pochází z výparů lepidla a týž den obvykle ustoupí. Pokud je oko oteklé, bolí nebo je rozmazané vidění, okamžitě navštivte lékaře.",
    },
    {
      q: "Jak poznám, že mám alergii na lepidlo na řasy?",
      a: "Alergie se obvykle projeví později, asi za den nebo dva po návštěvě, svědícími, oteklými, zarudlými víčky, která sama neustoupí. Pokud na ni máte podezření, kontaktujte salon, aby řasy sundal, a zeptejte se lékaře.",
    },
    {
      q: "Jak dlouho trvá pálení od výparů lepidla na řasy?",
      a: "Obvykle jen po zbytek dne. Pokud jsou oči nepříjemné i další den, nebo víčka začnou svědit a otékat, už to nevypadá na pálení od výparů a měli byste kontaktovat salon.",
    },
    {
      q: "Můžu prodloužení při reakci sundat doma?",
      a: "Lepší je je netrhat, protože s nimi můžete vytrhnout přírodní řasy. Kontaktujte salon, aby prodloužení sundal vhodným odstraňovačem, a kvůli očím se zeptejte lékaře.",
    },
    {
      q: "Co je test snášenlivosti řas?",
      a: "Stylistka nalepí pár umělých řas ve vnějším koutku a vy čekáte 24 až 48 hodin. Pokud se neobjeví svědění, otok ani zarudnutí, pokračujete celou sadou. Před první sadou se to vyplatí.",
    },
    {
      q: "Minulá sada byla v pořádku. Může se u mě alergie ještě rozvinout?",
      a: "Ano. Alergie se mohou objevit po opakovaném kontaktu, proto po každé návštěvě sledujte víčka a pokud svědí, otékají nebo rudnou, řekněte to salonu.",
    },
  ],
  related: ["di-ung-hoa-chat", "truoc-khi-noi-mi", "noi-mi-lan-dau-2-tieng", "cham-soc-sau-lam-mi"],
};

export default article;
