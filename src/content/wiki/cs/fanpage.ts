import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fanpage/${name}.webp`;
const shot = (name: string) => `/wiki/fanpage/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "prispevek-s-nabidkou-pro-salon",
  lesson: "fanpage",
  category: "marketing",
  title: "Příspěvek s nabídkou pro salon: jak na fanouškovské stránce VaraaAi informovat stálé klienty o akcích a nové práci",
  metaTitle: "Příspěvek s nabídkou pro salon: akce na stránce VaraaAi",
  metaDescription:
    "Jak majitelé salonů přidávají příspěvky na fanouškovskou stránku VaraaAi: text, štítek, tlačítko Rezervovat nyní, fotky, plánování a připnutí příspěvku.",
  keyword: "příspěvek s nabídkou pro salon",
  keywords: [
    "fanouškovská stránka salonu ve VaraaAi",
    "jak zveřejnit nabídku nehtového studia",
    "jak informovat stálé klienty o akci v salonu",
    "naplánovat příspěvek salonu",
    "připnout příspěvek nahoru",
    "co přidávat na stránku nehtového, kadeřnického nebo kosmetického salonu",
    "tlačítko rezervovat pod příspěvkem",
  ],
  excerpt: "Napište text, vyberte štítek, přidejte tlačítko „Rezervovat nyní“ a fotku, a zveřejněte. Klienti, kteří salon sledují, příspěvek hned uvidí ve svém přehledu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-quen-gap-nhau-tai-khu-cho-cua-salon"),
    alt: "Dvě ženy se smějí a vítají se objetím ve slunné čekárně salonu, za nimi sedí na fialových židlích dvě další klientky s hrnky kávy",
  },
  takeaways: [
    "Každý salon ve VaraaAi má **vlastní fanouškovskou stránku**. Klienti, kteří salon sledují, uvidí nové příspěvky hned ve svém přehledu.",
    "Fanouškovská stránka je veřejná: kromě sledujících si příspěvky na stránce vašeho salonu může přečíst kdokoli.",
    "Pod nabídku přidejte tlačítko **„Rezervovat nyní“**, aby klienti jedním klepnutím přešli rovnou na vaši rezervační stránku.",
    "**„Schedule“** zveřejní příspěvek ve zvolený den a čas. **„Pin to top“** je pro důležité příspěvky.",
    "Po zveřejnění stiskněte „View fanpage“ a uvidíte stránku očima klientů, nebo „Copy link“ a můžete ji sdílet.",
  ],
  intro: [
    "Napsat příspěvek s nabídkou pro salon zní jednoduše, ale skutečná otázka je, jestli se dostane k těm správným lidem. Máte nové stylingy nebo víkendovou akci a nejvíc to potřebují vědět klienti, kteří už u vás byli. Ve VaraaAi má každý salon vlastní fanouškovskou stránku právě pro tento účel: přidáte příspěvek a klienti, kteří salon sledují, ho hned uvidí ve svém přehledu.",
    "Tento návod vychází z lekce VaraaAi Academy „Fanouškovská stránka: příspěvek pro sledující“. Naučíte se přidat příspěvek se štítkem, fotkou a rezervačním tlačítkem, vědět, kdy plánovat a kdy připínat, a prohlédnout si fanouškovskou stránku salonu přesně tak, jak ji vidí klienti.",
  ],
  sections: [
    {
      id: "co-je-fanouskovska-stranka-salonu-ve-varaaai-a-kdo-vase-pris",
      title: "Co je fanouškovská stránka salonu ve VaraaAi a kdo vaše příspěvky vidí",
      blocks: [
        { p: "Fanouškovská stránka je zpravodajský kanál vašeho salonu ve VaraaAi. Řádek nahoře na stránce v administraci to shrnuje: zveřejňujte nabídky, novou práci a novinky. Vaše příspěvky mohou číst dvě skupiny lidí:" },
        {
          ul: [
            "**Klienti, kteří salon sledují.** Nové příspěvky se jim zobrazí hned v přehledu, aniž by je museli hledat.",
            "**Každý, kdo otevře fanouškovskou stránku vašeho salonu.** Stránka je veřejná, takže příspěvky si přečtou i lidé, kteří vás nesledují.",
          ],
        },
        { p: "Hlavní hodnota je v první skupině. Většina vašich sledujících jsou klienti, kteří už salon navštívili, tedy lidé, kteří se nejpravděpodobněji vrátí, když se dozvědí o novince. Jak klienti salon sledují a čtou svůj přehled, popisuje návod [sledování salonu kvůli nabídkám](lesson:theo-doi-salon)." },
        { img: { src: shot("salon-fanpage-as-customers-see-it"), alt: "Fanouškovská stránka Lumi Beauty Paris tak, jak ji vidí klienti, s úvodní fotkou salonu, kulatým logem, počtem příspěvků a sledujících a tlačítky Following a Book ve zlatém rámečku", caption: "Fanouškovská stránka, kterou klienti vidí: název salonu, počet příspěvků a sledujících a hned pod tím tlačítko „Book“." } },
        { p: "Nahoře na stránce „Fanouškovská stránka“ v administraci jsou čtyři čísla: „Posts“, „Followers“, „Likes“ a „Comments“. Říkají vám, kolik lidí váš další příspěvek dostane." },
      ],
    },
    {
      id: "co-si-rozmyslet-pred-prispevkem-pro-nehtovy-kadernicky-nebo",
      title: "Co si rozmyslet před příspěvkem pro nehtový, kadeřnický nebo kosmetický salon",
      blocks: [
        { p: "Zveřejnění je rychlé, když už jste si promysleli tyto čtyři věci:" },
        {
          ul: [
            "**O čem příspěvek je.** Jeden příspěvek by měl nést jednu novinku: nabídku, nový styl nebo oznámení.",
            "**Jaká fotka nebo video k němu patří.** Jeden příspěvek může obsahovat několik fotek. Skutečné fotky vašeho salonu a skutečné práce vašeho týmu jsou přesvědčivější než obrázky z internetu.",
            "**Co mají klienti udělat po přečtení.** Rezervovat se, prohlédnout si produkty nebo zavolat. Odpověď rozhoduje, které tlačítko přijde pod příspěvek.",
            "**Zveřejnit hned, nebo později.** Má-li příspěvek vyjít v jinou dobu, použijte „Schedule“.",
          ],
        },
        { note: "Tlačítko „Rezervovat nyní“ vede klienty na rezervační stránku vašeho salonu. Zkontrolujte, že služba z příspěvku je v [nabídce služeb salonu](lesson:dich-vu) se správným názvem a cenou, aby ji klienti po příchodu hned našli.", kind: "info", title: "Než přidáte rezervační tlačítko" },
      ],
    },
    {
      id: "jak-vybrat-spravny-stitek-a-tlacitko-prispevku",
      title: "Jak vybrat správný štítek a tlačítko příspěvku",
      blocks: [
        { p: "„Label“ klientům řekne, o jaký příspěvek jde, ještě než si přečtou text. U zveřejněného příspěvku se štítek zobrazí těsně nad textem. K dispozici jsou čtyři štítky a volba „No label“:" },
        {
          table: {
            head: ["Štítek", "Doporučené použití"],
            rows: [
              ["„Offer“", "Časově omezené akce, slevy, dárek k ošetření"],
              ["„New work“", "Fotky nehtů, vlasů nebo řas, které váš tým právě udělal"],
              ["„News“", "Změna otevírací doby, dny volna, nová služba"],
              ["„Beauty tip“", "Rady k péči po ošetření"],
            ],
          },
        },
        { img: { src: shot("choose-post-label-offer-new-work"), alt: "Volby štítku No label, Offer, vybraný New work, News a Beauty tip ve zlatém rámečku a pod nimi volby tlačítka" } },
        { p: "„Button“ je to, co má klient udělat dál. K dispozici jsou tři tlačítka a volba „None“:" },
        {
          table: {
            head: ["Tlačítko", "Nejlépe se hodí pro"],
            rows: [
              ["„Rezervovat nyní“", "Nabídky a novou práci. Klienti klepnou a přejdou rovnou na vaši rezervační stránku"],
              ["„Shop products“", "Příspěvky o produktech, které salon prodává"],
              ["„Call now“", "Příspěvky, u kterých klienti potřebují mluvit přímo se salonem"],
              ["„None“", "Oznámení, u kterých klienti nemusejí nic dělat"],
            ],
          },
        },
        { img: { src: shot("button-under-post-book-now"), alt: "Volby tlačítka None, vybrané Book now, Shop products a Call now ve zlatém rámečku a pod nimi Photos, Video, Schedule, Pin to top a Post" } },
        { note: "Pod nabídku přidejte tlačítko „Rezervovat nyní“, aby se klienti mohli objednat jedním klepnutím. U nabídky bez tlačítka musejí klienti rezervační stránku hledat sami a mnozí to odloží a zapomenou.", kind: "tip", title: "Nabídka vždy potřebuje tlačítko" },
      ],
    },
    {
      id: "naplanovani-prispevku-a-jeho-pripnuti-nahoru-na-fanouskovske",
      title: "Naplánování příspěvku a jeho připnutí nahoru na fanouškovské stránce",
      blocks: [
        { p: "Dvě malá tlačítka vedle „Photos“ a „Video“ řeší dva různé problémy." },
        { h3: "„Schedule“: napište, když máte čas, zveřejněte, když na tom záleží" },
        { p: "Stiskněte „Schedule“, zvolte datum a čas a příspěvek se v tu chvíli zveřejní. Majitelé salonů mívají volné ruce často až na konci dne, po zavíračce. Příspěvek můžete napsat tehdy a naplánovat na další den, místo abyste si uprostřed rušné směny museli vzpomenout vzít do ruky telefon." },
        { h3: "„Pin to top“: důležitý příspěvek držte na prvním místě" },
        { p: "Každý nový příspěvek odsouvá starší dolů. U důležitého příspěvku, například nabídky, která platí celý měsíc, stiskněte „Pin to top“, aby ho lidé po otevření fanouškovské stránky viděli jako první." },
        { img: { src: shot("schedule-and-pin-to-top"), alt: "Pole pro psaní příspěvku s tlačítkem Schedule ve zlatém rámečku vedle Photos 1/6, Video a Pin to top a pod tím tlačítko Post", caption: "Řada tlačítek pod polem pro psaní: „Photos“, „Video“, „Schedule“, „Pin to top“ a tlačítko „Post“." } },
      ],
    },
    {
      id: "jak-napsat-nabidku-nehtoveho-salonu-ktera-prinese-rezervace",
      title: "Jak napsat nabídku nehtového salonu, která přinese rezervace",
      blocks: [
        { p: "Ukázkový příspěvek ve videu k lekci je stručný vzor: prosincová nabídka se slevou 15 % na všechny gelové služby při online rezervaci do 20. dne, zakončená větou „See you at Lumi Beauty Paris“. Těch 15 % je jen příklad z videa, ale stavbu stojí za to okopírovat." },
        {
          table: {
            head: ["Příspěvek musí odpovědět", "V příkladu z videa"],
            rows: [
              ["Co je nabídka", "Procentuální sleva"],
              ["Na jakou službu", "Na každou gelovou službu"],
              ["Za jaké podmínky", "Při online rezervaci"],
              ["Do kdy", "Do 20. dne"],
            ],
          },
        },
        { p: "Příspěvek, který tyto čtyři body pokrývá, klientům ušetří dotazy ve zprávách. Přidejte štítek „Offer“, fotku a tlačítko „Rezervovat nyní“." },
        { img: { src: shot("december-offer-post-with-book-now"), alt: "Příspěvek Lumi Beauty Paris s textem prosincové nabídky, fotkou klientky odpočívající ve spa a tlačítkem Book now pod ním" } },
        { p: "Fanouškovská stránka osloví klienty, kteří už salon sledují. K ostatním potřebujete další kanály, například [odkaz na rezervaci salonu](lesson:chia-se-link) nebo [e-mailový marketing](lesson:email-marketing)." },
      ],
    },
    {
      id: "po-zverejneni-prohlednete-si-stranku-sdilejte-odkaz-a-bezne",
      title: "Po zveřejnění: prohlédněte si stránku, sdílejte odkaz a běžné situace",
      blocks: [
        { p: "Příspěvek se na fanouškovské stránce salonu zobrazí hned, s fotkou a tlačítkem, které jste vybrali. Klienti ho mohou olajkovat, komentovat a sdílet a čtyři čísla nahoře na stránce „Fanouškovská stránka“ se podle toho změní." },
        { img: { src: shot("like-comment-share-on-post"), alt: "Spodní část příspěvku s fotkou ze spa, tlačítkem Book now a tlačítky Like, Comment a Share ve zlatém rámečku" } },
        { p: "Stiskem „View fanpage“ uvidíte stránku přesně tak, jak ji vidí klienti. Stiskem „Copy link“ získáte adresu fanouškovské stránky, kterou můžete poslat klientům ve zprávě nebo přidat na sociální sítě salonu. Kdo odkaz otevře, může číst příspěvky, protože stránka je veřejná." },
        { img: { src: shot("view-fanpage-and-copy-link"), alt: "Horní část stránky Fanpage v administraci s tlačítky View fanpage a Copy link ve zlatém rámečku nad čítačem Posts s hodnotou 1", caption: "Po prvním příspěvku ukazuje čítač „Posts“ nahoře na stránce „Fanouškovská stránka“ hodnotu 1." } },
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Chcete, aby příspěvek vyšel zítra", "Stiskněte „Schedule“ a zvolte datum a čas"],
              ["Novější příspěvky odsouvají nabídku dolů", "U nabídky stiskněte „Pin to top“"],
              ["Klienti příspěvek čtou, ale neobjednávají se", "Pod „Button“ zvolte „Rezervovat nyní“"],
              ["Chcete vědět, jak klienti vidí fanouškovskou stránku", "Stiskněte „View fanpage“"],
              ["Stránka má málo sledujících", "Stiskněte „Copy link“ a pošlete odkaz na stránku stálým klientům"],
            ],
          },
        },
        { p: "Chcete-li i úplnou úvodní stránku se službami, týmem a recenzemi, přečtěte si návod [bezplatný web salonu](lesson:website-salon). „Vstupní stránka“ je v administraci hned vedle „Fanouškovské stránky“." },
      ],
    },
  ],
  howTo: {
    title: "Jak zveřejnit příspěvek s nabídkou salonu na fanouškovské stránce VaraaAi",
    id: "jak-zverejnit-prispevek-s-nabidkou-salonu-na-fanouskovske-st",
    after: "co-si-rozmyslet-pred-prispevkem-pro-nehtovy-kadernicky-nebo",
    lead: "Těchto sedm kroků sleduje video k lekci, od pole pro psaní po kontrolu stránky.",
    steps: [
      {
        name: "Otevřete „Fanouškovská stránka“",
        text: "V administraci klepněte na „Fanouškovská stránka“. Nahoře jsou vaše příspěvky, sledující, lajky a komentáře. Pole pro psaní příspěvku je hned pod tím.",
        image: { src: shot("posts-followers-likes-comments"), alt: "Horní část stránky Fanpage se čtyřmi čítači Posts, Followers, Likes a Comments ve zlatém rámečku a pod nimi pole pro psaní příspěvku" },
      },
      {
        name: "Napište text do pole",
        text: "Do pole, které se ptá, co je dnes v salonu nového, napište příspěvek. Buďte struční a hlavní novinku uveďte v první větě: jaká je nabídka, na jakou službu a do kdy. Klienti, kteří listují přehledem, čtou jen první řádky.",
        image: { src: shot("write-salon-post-text"), alt: "Pole pro psaní příspěvku ve zlatém rámečku s textem New this week: soft almond nails in our winter colours a pod ním fotka a volby Label" },
      },
      {
        name: "Vyberte „Label“",
        text: "Klepněte na jeden ze čtyř štítků: „Offer“, „New work“, „News“ nebo „Beauty tip“. Štítek se zobrazí nad textem příspěvku a pomáhá klientům poznat druh novinky ještě před čtením.",
      },
      {
        name: "Vyberte „Button“",
        text: "Vyberte tlačítko, na které klienti po přečtení klepnou: „Rezervovat nyní“, „Shop products“ nebo „Call now“. U nabídky zvolte „Rezervovat nyní“, aby klienti přešli rovnou na vaši rezervační stránku.",
      },
      {
        name: "Klepněte na „Photos“ nebo „Video“ a přidejte obrázky",
        text: "Klepněte na „Photos“ nebo „Video“ a vyberte soubor. Jeden příspěvek může obsahovat několik fotek; ve videu k lekci ukazuje čítač vedle „Photos“ po první fotce 1/6. Přidané fotky se zobrazí přímo pod textem, takže je můžete zkontrolovat.",
        image: { src: shot("photo-added-to-salon-post"), alt: "Právě přidaná fotka ze spa v příspěvku ve zlatém rámečku pod textem a pod ní volby Label a Button" },
      },
      {
        name: "Podle potřeby klepněte na „Schedule“ nebo „Pin to top“",
        text: "Chcete-li příspěvek zveřejnit v jinou dobu, klepněte na „Schedule“ a zvolte datum a čas. U důležitého příspěvku klepněte na „Pin to top“. Obojí je nepovinné a běžné příspěvky mohou tento krok přeskočit.",
      },
      {
        name: "Klepněte na „Post“ a potom na „View fanpage“",
        text: "Klepněte na „Post“. Příspěvek se hned zobrazí na fanouškovské stránce salonu, s fotkou a tlačítkem „Rezervovat nyní“. Potom klepněte na „View fanpage“ a uvidíte stránku očima klientů, nebo na „Copy link“ a pošlete jim ji.",
        image: { src: shot("post-button-on-fanpage"), alt: "Černé tlačítko Post dole v poli pro psaní ve zlatém rámečku a nad ním tlačítka Photos, Video, Schedule a Pin to top" },
      },
    ],
  },
  faq: [
    {
      q: "Kdo vidí příspěvky na fanouškovské stránce salonu ve VaraaAi?",
      a: "Klienti, kteří salon sledují, vidí nové příspěvky hned ve svém přehledu. Fanouškovská stránka je zároveň veřejným kanálem salonu, takže příspěvky na ní může číst kdokoli.",
    },
    {
      q: "Jak naplánuji příspěvek na zítřek?",
      a: "V poli pro psaní klepněte na „Schedule“ a zvolte datum a čas. Příspěvek se v tu chvíli zveřejní, aniž byste museli aplikaci znovu otevírat.",
    },
    {
      q: "Které tlačítko pod příspěvkem pomáhá klientům nejrychleji se objednat?",
      a: "Tlačítko „Rezervovat nyní“. Klienti na něj klepnou a přejdou rovnou na rezervační stránku vašeho salonu, proto patří pod každou nabídku.",
    },
    {
      q: "Jaké štítky může mít příspěvek na fanouškovské stránce?",
      a: "Jsou čtyři štítky: „Offer“, „New work“, „News“ a „Beauty tip“. Můžete zvolit i „No label“, pokud příspěvek nezapadá do žádného z nich.",
    },
    {
      q: "Kdy mám použít „Pin to top“?",
      a: "U důležitého příspěvku, který chcete, aby klienti viděli jako první, například u právě platné nabídky. Před zveřejněním klepněte v poli pro psaní na „Pin to top“.",
    },
    {
      q: "Jak pošlu fanouškovskou stránku salonu klientům?",
      a: "V části „Fanouškovská stránka“ v administraci klepněte na „Copy link“ a získáte adresu stránky, kterou pošlete klientům. Než ji sdílíte, můžete klepnout i na „View fanpage“ a prohlédnout si ji očima klientů.",
    },
  ],
  related: ["website-salon", "chia-se-link", "email-marketing", "theo-doi-salon"],
};

export default article;
