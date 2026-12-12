import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/danh-gia-google/${name}.webp`;
const shot = (name: string) => `/wiki/danh-gia-google/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-ziskat-recenze-google",
  lesson: "danh-gia-google",
  category: "marketing",
  title: "Jak získat recenze Google pro salon: schvalujte recenze, odpovídejte klientům a zvěte spokojené klienty na Google",
  metaTitle: "Jak získat recenze Google pro salon, nehtové studio a spa",
  metaDescription:
    "Jak majitelé salonů spravují recenze ve VaraaAi: každou schválíte před zveřejněním, odpovíte hotovými šablonami a přidáte odkaz na Google Maps pro další recenze.",
  keyword: "jak získat recenze google",
  keywords: [
    "jak získat odkaz na recenze google",
    "jak získat více recenzí na google pro nehtové studio",
    "jak odpovídat na recenze zákazníků",
    "příklad odpovědi na pětihvězdičkovou recenzi",
    "jak odpovědět salonu na špatnou recenzi",
    "automatická žádost o recenzi po návštěvě",
    "schvalování recenzí před zveřejněním na stránce salonu",
  ],
  excerpt: "Po každé dokončené návštěvě dostane klient e-mail s prosbou o recenzi. Vy recenze schvalujete, zveřejňujete a odpovídáte šablonami a odkaz na Google Maps zve spokojené klienty i na Google.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-nu-cuoi-nhin-dien-thoai-trong-salon"),
    alt: "Mladá žena s blond bobem a krémovým svetrem se v salonu usmívá na telefon, nad displejem svítí ikona dárkové krabičky",
  },
  takeaways: [
    "Klienti po každé dokončené návštěvě **automaticky dostanou e-mail s prosbou o recenzi**. Nemusíte nic posílat.",
    "Nová recenze se na stránce salonu zobrazí **až po stisknutí „Publish“**.",
    "Zlaté tlačítko nad seznamem zveřejní najednou všechny čekající recenze se 4–5 hvězdičkami.",
    "Odpovězte jednou ze tří šablon, „Thank you“, „Appreciate it“ nebo „Apology“, upravte text a stiskněte „Post reply“.",
    "Přidejte **odkaz na Google Maps v „Nastavení“**, aby byli spokojení klienti zváni, aby vás ohodnotili i na Google.",
  ],
  intro: [
    "Nejméně namáhavá odpověď na otázku, jak získat recenze Google pro salon, je zařídit, aby se o ně žádalo po každé návštěvě, místo abyste si jen občas vzpomněli, že se klientky zeptáte osobně. Noví klienti si před výběrem salonu často čtou recenze, a tak má pár upřímných vět od lidí, kteří už u vás byli, větší váhu než cokoli, co napíšete sami o sobě.",
    "Tento návod vychází z lekce VaraaAi Academy „Recenze a Google“. Naučíte se schvalovat každou recenzi dřív, než se zobrazí na stránce salonu, odpovídat klientům hotovými šablonami a zapnout pozvánku, která spokojené klienty vybízí, aby vás ohodnotili i na Google.",
  ],
  sections: [
    {
      id: "odkud-recenze-pochazeji-automaticky-e-mail-s-zadosti-o-recen",
      title: "Odkud recenze pocházejí: automatický e-mail s žádostí o recenzi",
      blocks: [
        { p: "Nejtěžší na žádání o recenze je nezapomenout se zeptat. Stylistka už pracuje na další klientce a ta, která právě zaplatila, spěchá pryč. Ve VaraaAi si nikdo nemusí nic pamatovat: klienti po každé dokončené návštěvě automaticky dostanou e-mail s prosbou o recenzi." },
        { img: { src: shot("automatic-review-requests"), alt: "Stránka Reviews na tabletu s boxem Automatic review requests ve zlatém rámečku, pod ním panel Get more Google reviews s tlačítkem Open Settings", caption: "Box „Automatic review requests“: klienti dostanou e-mail po každé dokončené rezervaci, vy nemusíte nic dělat." } },
        { p: "V té větě jsou skryté dvě podmínky. Návštěva musí být v systému a musí být označená jako dokončená. Salon, který má kalendář v pořádku, jak ukazuje návod [správa rezervací](lesson:lich-hen), pošle žádost přesně těm, kdo opravdu přišli." },
        { p: "Co vidí klient, když vybírá hvězdičky a píše komentář, najdete v návodu [jak napsat recenzi salonu](lesson:viet-danh-gia)." },
      ],
    },
    {
      id: "stranka-recenze-prumerne-hodnoceni-cekajici-schvaleni-a-mira",
      title: "Stránka „Recenze“: průměrné hodnocení, čekající schválení a míra odpovědí",
      blocks: [
        { p: "Otevřete „Recenze“ a v horní části stránky uvidíte tři čísla. Hned pod nimi je průměrné hodnocení a počet recenzí na jednotlivých úrovních hvězdiček." },
        {
          table: {
            head: ["Údaj", "Co znamená", "Co s tím"],
            rows: [
              ["Průměrné hodnocení", "Průměrný počet hvězdiček z 5 napříč všemi recenzemi", "Sledujte spíš vývoj, než abyste se trápili kvůli jedné recenzi"],
              ["„Awaiting approval“", "Recenze, které klienti poslali a vy jste je zatím nezveřejnili ani neskryli", "Kontrolujte je pravidelně, aby se nové recenze brzy zobrazily"],
              ["„Response rate“", "Podíl recenzí, na které salon odpověděl", "Čím víc odpovídáte, tím víc roste"],
            ],
          },
        },
        { p: "Níže jsou filtry „All“, „Awaiting“, „Unanswered“, „Published“ a „Hidden“. „Awaiting“ a „Unanswered“ jsou váš seznam úkolů. K dispozici je také pole pro vyhledání jména klienta nebo slov v recenzi a dole na stránce část „Ratings by staff“." },
        { img: { src: shot("review-filters-all-awaiting-unanswered"), alt: "Řada filtrů All, Awaiting a Unanswered ve zlatém rámečku, pod ní vyhledávací pole, nabídky hodnocení a řazení a zlaté tlačítko pro zveřejnění", caption: "Světle zlatý box připomíná, že se nové recenze na stránce salonu zobrazí až po zveřejnění." } },
      ],
    },
    {
      id: "schvalujte-recenze-driv-nez-se-zobrazi-na-strance-salonu",
      title: "Schvalujte recenze dřív, než se zobrazí na stránce salonu",
      blocks: [
        { p: "Nová recenze se sama nezveřejní. Čeká se stavem „Awaiting“, dokud nerozhodnete. U každé recenze máte dvě možnosti: „Publish“ ji zveřejní, nebo „Hide“, pokud obsah není vhodný." },
        { p: "Když čeká několik dobrých recenzí, nemusíte je zveřejňovat jednu po druhé. Zlaté tlačítko nad seznamem zveřejní najednou všechny čekající recenze se 4–5 hvězdičkami a ukáže, kolik jich je." },
        { img: { src: shot("publish-pending-4-5-star-reviews-gold-button"), alt: "Zlaté tlačítko Publish 1 pending 4–5 star reviews ve zlatém rámečku nad pětihvězdičkovou recenzí od Nam, která stále čeká na schválení" } },
        { note: "„Hide“ je určeno pro nevhodný obsah. Kritická recenze s opravdovým důvodem je něco jiného: zveřejněná s klidnou a zdvořilou odpovědí ukáže novým klientům, jak salon řeší problém. Lidé čtou odpověď salonu stejně jako hvězdičky.", kind: "tip", title: "Neschovávejte každou stížnost" },
      ],
    },
    {
      id: "jak-odpovidat-na-recenze-zakazniku-tri-hotove-sablony",
      title: "Jak odpovídat na recenze zákazníků: tři hotové šablony",
      blocks: [
        { p: "Stiskněte „Reply“ pod recenzí a otevřou se „Reply templates“ se třemi možnostmi. Každá šablona ukazuje na obrazovce počet hvězdiček, pro který se hodí:" },
        {
          table: {
            head: ["Šablona", "Hodí se pro", "Co doplnit"],
            rows: [
              ["„Thank you (5★)“", "Recenzi s 5 hvězdičkami", "Zmiňte ošetření nebo jméno stylistky"],
              ["„Appreciate it (4★)“", "Recenzi se 4 hvězdičkami", "Napište, kterou připomínku jste vzali na vědomí"],
              ["„Apology (≤3★)“", "Recenzi se 3 hvězdičkami nebo méně", "Napište, co salon udělá jinak, a vyzvěte klienta, aby se ozval"],
            ],
          },
        },
        { p: "Šablona je jen začátek. Lekce radí jednu vybrat a upravit, protože stejná věta pod každou recenzí čtenářům prozradí, že je nikdo opravdu nečetl. K osobnímu tónu stačí jedna podrobnost z konkrétní návštěvy." },
        { img: { src: shot("salons-reply-under-customer-review"), alt: "Zveřejněná pětihvězdičková recenze od Nam s poděkováním salonu ve zlatém rámečku hned pod ní a pod tím tlačítko Edit reply", caption: "Odpověď salonu se zobrazí přímo pod recenzí klienta. Pod ní je „Edit reply“." } },
        { p: "Odpovídejte na dobré recenze stejně jako na kritické. Klient, který si udělal čas a napsal pár milých vět, se cítí ceněn, když salon odpoví. Když si klient stěžuje, zapište také do interních poznámek v [evidenci klientů](lesson:khach-hang), co se pokazilo, aby to příště věděl celý tým." },
      ],
    },
    {
      id: "ziskejte-vic-recenzi-na-google-maps-pridejte-odkaz-v-nastave",
      title: "Získejte víc recenzí na Google Maps: přidejte odkaz v Nastavení",
      blocks: [
        { p: "Recenze na stránce vašeho salonu ve VaraaAi pomáhají lidem, kteří vás už na VaraaAi našli. Recenze na Google pomáhají lidem, kteří salon hledají přes Google a Google Maps. Obojí funguje společně a lekce ukazuje, jak je propojit." },
        { p: "Stránka „Recenze“ má panel „Get more Google reviews“. Vybízí vás, abyste v Nastavení přidali odkaz na Google Maps a zvali klienty k hodnocení na Google, a obsahuje tlačítko „Open Settings“. Odkaz na Google Maps je webová adresa vašeho salonu na Google Maps. Jakmile ho přidáte, spokojení klienti jsou zváni, aby vás ohodnotili i na Google." },
        { img: { src: shot("get-more-google-reviews-open-settings"), alt: "Tmavý panel Get more Google reviews ve zlatém rámečku s tlačítkem Open Settings a pod ním box Automatic review requests", caption: "Stiskem „Open Settings“ se dostanete na místo, kde přidáte odkaz na Google Maps svého salonu." } },
        { p: "Google za to neplatíte nic. Potřebujete jen salon, který už je na Google Maps vidět. Pokud si nejste jisti, jak váš salon na Google právě vypadá, pomůže vám ho prohlédnout [bezplatná kontrola salonu: web, Google a Facebook](lesson:kiem-tra-salon)." },
        { note: "Běžnou práci udělá e-mail. Slovo u pultu, když klient právě skončil a je s výsledkem spokojený, má přesto svůj účinek, například: „Jste-li spokojeni, brzy vám přijde e-mail. Pár vět by pro nás hodně znamenalo.“", kind: "tip", title: "Zmiňte to i osobně" },
      ],
    },
    {
      id: "bezne-situace-pri-sprave-recenzi",
      title: "Běžné situace při správě recenzí",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Klient říká, že recenzi napsal, ale na vaší stránce není", "Otevřete filtr „Awaiting“ a stiskněte „Publish“. Recenze se zobrazí až po zveřejnění"],
              ["Čeká několik dobrých recenzí", "Stiskněte zlaté tlačítko a zveřejníte najednou všechny čekající recenze se 4–5 hvězdičkami"],
              ["Dostanete nízké hodnocení", "Pozorně si recenzi přečtěte, stiskněte „Reply“, zvolte šablonu „Apology“ a upravte ji podle toho, co se stalo"],
              ["Odpověď jste zveřejnili, ale chcete ji přepsat", "Stiskněte „Edit reply“ pod odpovědí salonu"],
              ["Chcete víc recenzí na Google", "Stiskněte „Open Settings“ v panelu „Get more Google reviews“ a přidejte odkaz na Google Maps"],
            ],
          },
        },
        { p: "Nezodpovězená zpráva se snadno změní v nízké hodnocení. Návod [zprávy a AI asistent](lesson:tin-nhan-ai) ukazuje, jak klienti vždy dostanou odpověď, i když máte plné ruce práce." },
      ],
    },
  ],
  howTo: {
    title: "Jak schvalovat recenze, odpovídat na ně a získávat recenze Google pro salon krok za krokem",
    id: "jak-schvalovat-recenze-odpovidat-na-ne-a-ziskavat-recenze-go",
    after: "stranka-recenze-prumerne-hodnoceni-cekajici-schvaleni-a-mira",
    lead: "Šest kroků následuje video k lekci v pořadí, od otevření stránky „Recenze“ po propojení s Google.",
    steps: [
      {
        name: "Otevřete „Recenze“",
        text: "V administraci salonu stiskněte „Recenze“. Nahoře uvidíte „Response rate“, číslo „Awaiting approval“ a recenze za posledních 30 dní, níže průměrné hodnocení. Číslo „Awaiting approval“ říká, kolik recenzí čeká na vás.",
        image: { src: shot("reviews-overview-response-rate-awaiting-approval"), alt: "Tři boxy Response rate, Awaiting approval a Last 30 days ve zlatém rámečku nad průměrným hodnocením 5,0 z 5 s rozdělením hvězdiček" },
      },
      {
        name: "Vyfiltrujte čekající recenze",
        text: "Stiskněte filtr „Awaiting“, aby se zobrazily jen dosud nezveřejněné recenze. Další filtry jsou „Unanswered“, „Published“ a „Hidden“. Každou recenzi si přečtěte, než rozhodnete, co s ní.",
      },
      {
        name: "Stiskněte „Publish“ nebo „Hide“",
        text: "U každé recenze stiskněte „Publish“, aby se zveřejnila na stránce salonu, nebo „Hide“, pokud obsah není vhodný. Nová recenze se na stránce salonu objeví, až když ji zveřejníte.",
        image: { src: shot("publish-button-awaiting-review"), alt: "Pětihvězdičková recenze od Nam označená Awaiting ve zlatém rámečku, na spodním okraji tlačítka Reply, Publish a Hide" },
      },
      {
        name: "Zveřejněte najednou všechny čekající recenze se 4–5 hvězdičkami",
        text: "Když čeká několik dobrých recenzí, stiskněte zlaté tlačítko nad seznamem. Zveřejní najednou všechny čekající recenze se 4 a 5 hvězdičkami, takže se zvlášť podíváte jen na nižší hodnocení.",
      },
      {
        name: "Stiskněte „Reply“, vyberte šablonu a stiskněte „Post reply“",
        text: "Pod recenzí stiskněte „Reply“. Vyberte šablonu, „Thank you“, „Appreciate it“ nebo „Apology“, a upravte ji pro daného klienta. Pak stiskněte „Post reply“. Vaše odpověď se zobrazí přímo pod recenzí klienta.",
        image: { src: shot("reply-templates-thank-you-appreciate-apology"), alt: "Reply templates Thank you (5★), Appreciate it (4★) a Apology (≤3★), poděkování v textovém poli a zlaté tlačítko Post reply" },
      },
      {
        name: "Přidejte odkaz na Google Maps v „Nastavení“",
        text: "V panelu „Get more Google reviews“ stiskněte „Open Settings“ a přidejte odkaz na Google Maps svého salonu. Od té chvíle jsou spokojení klienti zváni, aby vás ohodnotili i na Google, vedle automatického e-mailu s žádostí o recenzi po každé dokončené návštěvě.",
      },
    ],
  },
  faq: [
    {
      q: "Jak získat recenze Google pro můj salon?",
      a: "Přidejte odkaz na Google Maps svého salonu v „Nastavení“. Na stránce „Recenze“ má panel „Get more Google reviews“ tlačítko „Open Settings“, které vás tam zavede. Jakmile je odkaz přidán, spokojení klienti jsou zváni, aby vás ohodnotili i na Google.",
    },
    {
      q: "Musím žádost o recenzi posílat každému klientovi sám?",
      a: "Ne. Klienti po každé dokončené návštěvě automaticky dostanou e-mail s prosbou o recenzi. Nemusíte dělat nic.",
    },
    {
      q: "Zobrazují se recenze klientů na stránce salonu automaticky?",
      a: "Ne. Nová recenze se na stránce salonu zobrazí až po stisknutí „Publish“. Každou recenzi před zveřejněním schvalujete a pokud obsah není vhodný, můžete stisknout „Hide“.",
    },
    {
      q: "Má salon odpovídat i na pětihvězdičkové recenze?",
      a: "Ano. Odpovídání i na dobré recenze dává klientům pocit, že si jich vážíte. Stiskněte „Reply“, zvolte šablonu „Thank you“, upravte ji a stiskněte „Post reply“.",
    },
    {
      q: "Jak má salon odpovědět na špatnou recenzi?",
      a: "Stiskněte „Reply“ a zvolte šablonu „Apology“, která je určená pro recenze se 3 hvězdičkami nebo méně. Upravte ji podle toho, co se s daným klientem skutečně stalo, a stiskněte „Post reply“. Vaše odpověď se zobrazí přímo pod recenzí.",
    },
    {
      q: "Jak zveřejním několik dobrých recenzí najednou?",
      a: "Stiskněte zlaté tlačítko nad seznamem recenzí. Zveřejní najednou všechny recenze se 4–5 hvězdičkami, které čekají na schválení.",
    },
  ],
  related: ["tin-nhan-ai", "khach-hang", "viet-danh-gia", "kiem-tra-salon"],
};

export default article;
