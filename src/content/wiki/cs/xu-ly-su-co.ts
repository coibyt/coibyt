import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xu-ly-su-co/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "prvni-pomoc-v-salonu",
  lesson: "xu-ly-su-co",
  category: "safety",
  title: "První pomoc v salonu krásy: krvácející říznutí, přípravek v oku, popálení voskem a omdlení klienta",
  metaTitle: "První pomoc v salonu: říznutí, oko, popálení, omdlení",
  metaDescription:
    "První pomoc v salonu krásy: první minuta u krvácejícího říznutí, lepidla nebo chemikálie v oku, popálení horkým voskem či omdlení klienta a záznam o incidentu.",
  keyword: "první pomoc v salonu",
  keywords: [
    "popálení voskem",
    "lepidlo na řasy v oku co dělat",
    "první pomoc při popálení",
    "klientka omdlela při depilaci",
    "záznam o incidentu v salonu",
    "lékárnička do salonu",
    "říznutí kleštičkami na kůžičku",
  ],
  excerpt: "První minuta po nehodě v salonu: krvácející říznutí, přípravek v oku, popálenina, klient, který omdlí, nástroj, který vás píchne. A co dělat potom.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-mo-hop-so-cuu-trong-salon"),
    alt: "Blonďatá kosmetička v krémovém topu stojí u bílého kamenného pultu a otevírá bílou krabici první pomoci označenou zeleným křížem",
  },
  takeaways: [
    "Každý incident začíná stejně: **přestaňte pracovat**, **zachovejte klid** a pokud je ohrožen život, nejdřív volejte tísňové číslo (v EU 112).",
    "Krvácející říznutí: nové rukavice, čistá gáza přitlačená přímo na ránu a držená v klidu, dokud krvácení nepřestane.",
    "Přípravek v oku: ihned vyplachujte jemně tekoucí čistou vodou **nejméně 20 minut**, pak vyhledejte lékařskou pomoc a vezměte s sebou lahvičku.",
    "Popáleniny teplem: chladná tekoucí voda nejméně 10 minut, ideálně 20. Žádný led, žádné krémy, oleje ani zubní pasta.",
    "Potom klientovi řekněte pravdu, napište záznam o incidentu ještě týž den a doplňte lékárničku.",
  ],
  intro: [
    "První pomoc v salonu krásy nikdo nechce potřebovat, ale kdo v oboru zůstane dost dlouho, setká se s ní: říznutí, které krvácí, kapka chemikálie v oku, klient, který najednou zbledne a omdlí. V takové chvíli nikdo nemá čas otevírat knihu. Nejlépe to zvládnou ti, kdo si předem v hlavě nacvičili, co udělají v první minutě.",
    "Tento článek vychází z lekce „Incidenty: krvácení, alergické reakce, popáleniny“ z kurzu Hygiena a bezpečnost ve VaraaAi Academy, po jednotlivých druzích incidentů a s tím, co dělat, až se situace uklidní. Nenahrazuje kurz první pomoci. Každý salon by měl mít někoho vyškoleného v první pomoci.",
  ],
  sections: [
    {
      id: "tri-veci-ktere-jsou-pri-kazdem-incidentu-stejne",
      title: "Tři věci, které jsou při každém incidentu stejné",
      blocks: [
        {
          ol: [
            "**Přestaňte pracovat.** Nesnažte se dokončit ten nehet ani tu sadu řas.",
            "**Zachovejte klid.** Klient z vašeho obličeje čte, zda se má bát.",
            "**Pokud je ohrožen život, nejdřív volejte tísňové číslo.** V Evropské unii je společné číslo 112.",
          ],
        },
        { note: "Dušnost, oteklé rty nebo obličej, krvácení, které nepřestává, klient, který se neprobírá: v těchto případech volejte tísňovou pomoc ihned, nečekejte, zda to přejde. Pokyny pro první pomoc a pravidla pro hlášení incidentů se v jednotlivých zemích liší.", kind: "warn", title: "Kdy volat záchranku okamžitě" },
        { p: "Tísňové číslo a adresu salonu mějte napsané u recepce, aby je ten, kdo volá, mohl přečíst a nemusel si je pamatovat." },
      ],
    },
    {
      id: "riznete-klienta-do-kuze-a-krvaci",
      title: "Říznete klienta do kůže a krvácí",
      blocks: [
        { p: "Je to nejčastější incident, obvykle způsobený kleštičkami na kůžičku. Pořadí je nejdřív klient, potom vybavení." },
        {
          ol: [
            "Přestaňte a nasaďte si nové rukavice.",
            "Přitlačte čistou gázu přímo na říznutí a držte ji v klidu, dokud krvácení nepřestane. Neodlepujte ji, abyste se podívali.",
            "Ránu opláchněte čistou vodou, osušte ji poklepáním a zakryjte.",
            "Řekněte klientovi, aby ránu udržoval čistou a suchou a aby zašel k lékaři, pokud v následujících dnech oteče, zčervená nebo bude víc bolet.",
          ],
        },
        { img: { src: img("ep-gac-len-vet-cat-chay-mau-o-ngon-tay"), alt: "Nehtová designérka v černých rukavicích přitlačuje složený čtverec bílé gázy na bok špičky prstu klientky, vedle stojí otevřená krabice první pomoci", caption: "Přitlačte gázu přímo na říznutí a držte ji v klidu." } },
        { p: "Pokud tlak krvácení nezastaví, volejte tísňovou pomoc." },
        { h3: "Teprve potom vybavení" },
        {
          ul: [
            "Plocha, na které je krev, se vždy dezinfikuje.",
            "Nástroj, který způsobil říznutí, se nepoužívá, dokud není vyčištěn a sterilizován podle lekce [Nástroje po každé zákaznici](lesson:ve-sinh-dung-cu).",
            "Jednorázové čepele a jehly patří do nádoby na ostré předměty.",
          ],
        },
        { img: { src: img("khu-khuan-mat-ban-va-hop-dung-vat-sac-nhon"), alt: "Ruka v černé rukavici otírá kamenný stůl dezinfekčním ubrouskem, vedle stojí tácek s použitými kleštičkami a nádoba na ostré předměty" } },
      ],
    },
    {
      id: "lepidlo-na-rasy-barva-nebo-aceton-v-oku-co-delat",
      title: "Lepidlo na řasy, barva nebo aceton v oku: co dělat",
      blocks: [
        { p: "Když se do oka dostane lepidlo, barva, aceton nebo dezinfekce, nejdůležitější je vyplachovat ihned a dlouho. Otírat suchou vatou a pokračovat je špatná reakce." },
        {
          ol: [
            "Nechte jemně a nepřetržitě téct čistou vodu, která není horká, přes otevřené oko, nejméně 20 minut.",
            "Pokud klient nosí kontaktní čočky, požádejte ho, aby je vyndal, jestli to dokáže.",
            "Řekněte klientovi, ať si oko netře. Tření poškození zhoršuje.",
            "Ihned vyhledejte lékařskou pomoc a vezměte s sebou lahvičku s přípravkem, aby lékař mohl přečíst etiketu.",
          ],
        },
        { img: { src: img("rua-mat-khi-hoa-chat-ban-vao-mat"), alt: "Klientka v krémovém županu naklání hlavu nad umyvadlem, zatímco terapeutka v černých rukavicích jí lije jemný proud vody přes oko", caption: "Voda teče jemně přes otevřené oko, hlava je nakloněná, aby odtékala." } },
        { note: "U silné chemikálie vyplachujte dál a zároveň volejte tísňovou pomoc. Nečekejte, až vyplachování dokončíte.", kind: "warn" },
        { h3: "Když klient zareaguje na přípravek" },
        { p: "Pokud klient při službě cítí svědění, pálení, zarudnutí nebo otok, přestaňte, přípravek velmi jemně odstraňte a opláchněte velkým množstvím vody. Příznaky nebezpečí jsou dušnost, ochraptělý hlas, oteklé rty nebo obličej a závrať. Pokud je vidíte, ihned volejte tísňovou pomoc. Zeptejte se, zda klient nosí adrenalinový autoinjektor, pomozte mu do polohy, ve které se mu dýchá nejlépe, a zůstaňte s ním. Příčiny a prevence jsou v lekci [Alergie a chemie](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "popaleniny-horkym-voskem-chemicke-popaleniny-a-paleni-nehtu",
      title: "Popáleniny horkým voskem, chemické popáleniny a pálení nehtů pod lampou",
      blocks: [
        { p: "Popáleniny v salonu krásy mají tři zdroje: příliš horký vosk nebo nástroje, chemikálie, například odbarvovač nebo trvalá, které pálí pokožku hlavy, a nehty, které se pod gelovou lampou zahřívají." },
        { h3: "Popáleniny teplem: ihned chladná tekoucí voda" },
        { p: "Popálené místo držte pod chladnou tekoucí vodou. Současné pokyny první pomoci říkají nejméně 10 minut, ideálně 20. Stálý proud chladné vody odvádí teplo z kůže. Prsteny a náramky v blízkosti popáleniny sundejte, než místo oteče." },
        { img: { src: img("xa-nuoc-mat-len-vet-bong-sap-wax"), alt: "Ruka v černé rukavici podpírá klientovi předloktí pod chladným kohoutkem, voda stéká po malém červeném místě na vnitřní straně zápěstí" } },
        {
          table: {
            head: ["Dělejte", "Nedělejte"],
            rows: [
              ["Chladná tekoucí voda nejméně 10 minut, ideálně 20", "Přikládat led"],
              ["Sundat prsteny a náramky v blízkosti popáleniny, než oteče", "Nanášet krém, olej nebo zubní pastu"],
              ["Po vychlazení volně přiložit čistou potravinářskou fólii", "Propichovat puchýře nebo těsně obalit končetinu potravinářskou fólií"],
            ],
          },
        },
        { img: { src: img("che-vet-bong-bang-mang-boc-thuc-pham"), alt: "Terapeutka v černých rukavicích volně pokládá list průhledné potravinářské fólie na předloktí klienta, které leží na bílém ručníku", caption: "Fólie leží na popálenině volně a neomotává se kolem paže." } },
        { h3: "Kdy popálenina vyžaduje lékaře" },
        {
          ul: [
            "Popálenina s puchýři větší než dlaň samotného klienta.",
            "Hluboká popálenina.",
            "Popálenina na obličeji nebo přes kloub.",
            "Každá chemická popálenina.",
          ],
        },
        { h3: "Chemikálie na kůži a teplo pod lampou" },
        { p: "Při chemikálii na kůži oplachujte velkým množstvím vody dlouho, odstraňte ručník nebo oblečení, které jí nasáklo, a na kůži nic nenanášejte. Když klient řekne, že to pod gelovou lampou pálí, nechte ho ruku ihned vyndat. Pocit pálení je znamením, že vrstva gelu je příliš silná nebo že se nehet ztenčil." },
      ],
    },
    {
      id: "klient-omdli-pri-depilaci-nebo-pri-vstavani",
      title: "Klient omdlí při depilaci nebo při vstávání",
      blocks: [
        { p: "Omdlení je při depilaci časté, stejně jako když někdo vstane příliš rychle po dlouhém ležení a u klientů, kteří se bojí krve. Obvykle jsou varovné příznaky: klient řekne, že se mu motá hlava, zbledne nebo se orosí potem." },
        {
          ol: [
            "Ihned klienta položte, než upadne.",
            "Zvedněte mu nohy.",
            "Uvolněte límec a otevřete okno pro čerstvý vzduch.",
            "Když se probere, nechte ho ještě chvíli odpočívat vleže, pak se velmi pomalu posadí.",
          ],
        },
        { img: { src: img("khach-xiu-nam-ke-cao-hai-chan"), alt: "Klientka leží na zádech na rovném kosmetickém lehátku s oběma nohama zvednutými na dvou polštářích, vedle ní stojí terapeutka v krémovém topu a okno je otevřené" } },
        { p: "Většina lidí se probere za méně než minutu. Pokud klient není po minutě při vědomí, nedýchá normálně, má křeče nebo bolest na hrudi, volejte tísňovou pomoc." },
      ],
    },
    {
      id: "kdyz-vas-nastroj-pouzity-na-klientovi-pichne-nebo-rizne",
      title: "Když vás nástroj použitý na klientovi píchne nebo řízne",
      blocks: [
        { p: "Drobné píchnutí kleštičkami, které se právě použily na klientovi, není věc, nad kterou lze mávnout rukou. Některé infekce se šíří krví a preventivní léčba funguje jen tehdy, když začne brzy." },
        {
          ol: [
            "Nechte ránu jemně krvácet pod tekoucí vodou. Netlačte silně a nesajte ji.",
            "Umyjte mýdlem a velkým množstvím vody, pak zakryjte.",
            "Ihned to řekněte majiteli salonu.",
            "Ještě týž den kontaktujte lékaře nebo pracovní lékařství.",
          ],
        },
        { p: "Postříkat to alkoholem a zapomenout na to je špatná reakce. Zda můžete s ranou na ruce dál pracovat s klienty, řeší lekce [Kdy zákaznici neošetřovat](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "po-prvni-minute-uprimnost-zaznam-o-incidentu-a-lekarnicka",
      title: "Po první minutě: upřímnost, záznam o incidentu a lékárnička",
      blocks: [
        { h3: "Řekněte klientovi pravdu" },
        { p: "Vysvětlete, co se stalo, co jste udělali a čeho si má klient všímat. Omluvte se upřímně, bez obviňování a bez zatajování." },
        { h3: "Napište záznam o incidentu ještě týž den" },
        { p: "Záznam obsahuje datum a čas, kdo službu prováděl, co se stalo, přípravek a číslo jeho šarže, co jste udělali a co jste klientovi doporučili. Poté informujte majitele salonu, který posoudí, zda je třeba podle pravidel platných tam, kde pracujete, informovat pojišťovnu nebo úřad." },
        { img: { src: img("ghi-bien-ban-su-co-trong-ngay"), alt: "Ruka se zlatým perem píše do krémového zápisníku otevřeného na kamenném stole, vedle leží malá bílá krabice první pomoci" } },
        { p: "Ve VaraaAi poznamenejte do interních poznámek v profilu klienta, že došlo k incidentu a co jste doporučili; tyto poznámky vidí jen salon. Viz lekce [Kniha zákazníků](lesson:khach-hang). Úplný záznam o incidentu se uchovává tam, kde určí majitel." },
        { h3: "Co má obsahovat lékárnička v salonu" },
        {
          ul: [
            "Náplasti v několika velikostech, sterilní gáza, obinadla a lékařská páska.",
            "Oční polštářky.",
            "Jednorázové rukavice a nůžky.",
            "Fyziologický roztok na vyplachování očí a ran.",
            "Leták první pomoci.",
          ],
        },
        { img: { src: img("tui-so-cuu-cua-tiem-lam-dep"), alt: "Lékárnička rozložená na kameni: náplasti v několika velikostech, gáza, obinadlo, páska, oční polštářky, nůžky, rukavice a ampule s fyziologickým roztokem" } },
        { p: "Neukládejte do ní žádné tablety ani léky. Lékárničku mějte na místě, kde ji všichni najdou, pravidelně kontrolujte, zda se něco nespotřebovalo nebo neprošlo, a doplňte ji ihned po každém použití." },
        { h3: "Většině incidentů lze předejít" },
        {
          ul: [
            "Teplotu vosku vyzkoušejte na vlastním zápěstí, než se dotkne klienta.",
            "Při práci s chemikáliemi poblíž obličeje pečlivě chraňte oči klienta.",
            "Nespěchejte a při práci se nedívejte na telefon.",
          ],
        },
        { img: { src: img("thu-nhiet-do-sap-wax-len-co-tay"), alt: "Ruka v černé rukavici drží dřevěnou špachtli se zlatým voskem a přikládá ji na vnitřní stranu holého zápěstí vedle ohřívače vosku", caption: "Vosk vyzkoušejte na vlastním zápěstí před každým nanesením na klienta." } },
        { p: "Absolvujte kurz první pomoci a každých pár let ho obnovte. Bezpečná technika depilace má vlastní lekci, [Depilace voskem: krok za krokem](lesson:spa-waxing)." },
      ],
    },
  ],
  faq: [
    {
      q: "Co dělat, když klientovi říznu nehtovou kůžičku a krvácí?",
      a: "Přestaňte, nasaďte si nové rukavice, přitlačte čistou gázu přímo na říznutí a držte ji v klidu, dokud krvácení nepřestane. Pak opláchněte čistou vodou, osušte poklepáním a zakryjte. Každou plochu, na které je krev, vydezinfikujte a nástroj nechte vyčistit a sterilizovat, než se použije znovu. Pokud tlak krvácení nezastaví, volejte tísňovou pomoc.",
    },
    {
      q: "Co dělat, když se lepidlo na řasy dostane do oka?",
      a: "Vyplachujte ihned: nechte jemně a nepřetržitě téct čistou vodu, která není horká, přes otevřené oko nejméně 20 minut. Oko si netřete a pokud lze, vyndejte kontaktní čočky. Pak ihned vyhledejte lékařskou pomoc a vezměte s sebou lahvičku s lepidlem, aby lékař mohl přečíst etiketu.",
    },
    {
      q: "Patří na popálení horkým voskem led nebo zubní pasta?",
      a: "Ne. Popálení chlaďte pod chladnou tekoucí vodou nejméně 10 minut, ideálně 20. Žádný led, žádné krémy, oleje ani zubní pasta a nepropichujte puchýře. Po vychlazení zakryjte čistou potravinářskou fólií volně položenou navrch.",
    },
    {
      q: "Co znamená, když nehty pod gelovou lampou pálí?",
      a: "Je to znamení, že vrstva gelu je příliš silná nebo že se nehet ztenčil. Nechte klienta ihned vyndat ruku z lampy a příště nanášejte tenčí vrstvy.",
    },
    {
      q: "Jaká je první pomoc, když klient v salonu omdlí?",
      a: "Ihned ho položte, zvedněte mu nohy, uvolněte límec a vpusťte čerstvý vzduch. Většina lidí se probere za méně než minutu; nechte je odpočívat a pak ať se velmi pomalu posadí. Pokud nejsou po minutě při vědomí, nedýchají normálně, mají křeče nebo bolest na hrudi, volejte tísňovou pomoc.",
    },
    {
      q: "Má nehtová designérka jít k lékaři, když ji říznou kleštičky použité na klientce?",
      a: "Ano. Nechte ránu jemně krvácet pod tekoucí vodou, bez silného tlačení a bez sání, umyjte ji mýdlem a velkým množstvím vody a zakryjte. Řekněte to majiteli a ještě týž den kontaktujte lékaře nebo pracovní lékařství, protože ochrana před infekcemi přenášenými krví funguje jen tehdy, když začne brzy.",
    },
  ],
  related: ["di-ung-hoa-chat", "khi-nao-khong-lam", "ve-sinh-dung-cu", "ve-sinh-tiem"],
};

export default article;
