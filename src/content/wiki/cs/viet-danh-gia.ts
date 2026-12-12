import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/viet-danh-gia/${name}.webp`;
const shot = (name: string) => `/wiki/viet-danh-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-napsat-recenzi-salonu",
  lesson: "viet-danh-gia",
  category: "booking",
  title: "Jak napsat recenzi salonu po ošetření: hvězdičky a pár upřímných slov na VaraaAi",
  metaTitle: "Jak napsat recenzi salonu po návštěvě | VaraaAi",
  metaDescription:
    "Jak napsat recenzi salonu na VaraaAi: otevřete ji z e-mailu s pozvánkou nebo z Moje rezervace, dejte 1 až 5 hvězdiček, připište pár řádků a odešlete. Co psát.",
  keyword: "jak napsat recenzi salonu",
  keywords: [
    "recenze nehtového studia",
    "recenze kadeřnictví",
    "ohodnotit salon",
    "napsat recenzi spa",
    "recenze po kosmetickém ošetření",
    "jsou recenze na VaraaAi pravé",
  ],
  excerpt: "Dejte hvězdičky a pár slov o návštěvě z e-mailu s pozvánkou k recenzi nebo z „Moje rezervace“. Zabere to asi půl minuty.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-lam-cho-khach-truoc-khi-khach-viet-danh-gia"),
    alt: "Řasová stylistka v krémové uniformě aplikuje prodloužení řas klientce ležící na ošetřovacím lehátku v elegantním salonu s kruhovým světlem",
  },
  takeaways: [
    "Existují dva způsoby, jak se dostat k recenzi: tlačítko „Napsat recenzi“ v **e-mailu s pozvánkou k recenzi**, nebo tlačítko „Napsat recenzi“ u rezervace v „Moje rezervace“.",
    "V části „Kvalita služby“ zvolte **1 až 5 hvězdiček**, napište pár řádků a stiskněte „Odeslat recenzi“.",
    "Celé to zabere asi **půl minuty**.",
    "Recenzi salonu mohou napsat jen zákazníci, kteří se v něm **rezervovali**.",
    "Vaše recenze se zobrazí na stránce salonu, až ji salon přečte a zveřejní.",
  ],
  intro: [
    "Vědět, jak napsat recenzi salonu stručně a užitečně, je malá dovednost, která pomáhá oběma stranám: salon se dozví, co dělá dobře a co zlepšit, a zákazníci po vás mají při výběru víc informací. Na VaraaAi to po každém termínu zabere asi půl minuty.",
    "Tento návod vychází z lekce VaraaAi Academy „Leave a review after your visit“. Dozvíte se, kde otevřít okno pro recenzi, jak hodnotit a odeslat, co napsat a kdy se vaše recenze objeví na stránce salonu.",
  ],
  sections: [
    {
      id: "proc-po-kosmetickem-osetreni-napsat-recenzi",
      title: "Proč po kosmetickém ošetření napsat recenzi",
      blocks: [
        { p: "Stylistky málokdy slyší upřímnou zpětnou vazbu. Spokojená klientka obvykle poděkuje a odejde; nespokojená se tiše už nevrátí. Pár řádků v recenzi je nejjednodušší způsob, jak se salon dozví, co funguje a co je třeba upravit." },
        { p: "Pro toho, kdo salon hledá, jsou recenze první, co čte. Výsledky vyhledávání na VaraaAi ukazují hodnocení každého salonu a každá stránka salonu má vlastní záložku „Recenze“. To, co napíšete dnes, pomůže někomu jinému příští týden při rozhodování." },
        { note: "Na VaraaAi mohou recenzi salonu napsat jen zákazníci, kteří se v něm rezervovali. Lidé, kteří nikdy nerezervovali, ne. Proto všechny recenze, které na stránce salonu čtete, pocházejí od skutečných zákazníků.", kind: "info", title: "Kdo může napsat recenzi" },
      ],
    },
    {
      id: "co-do-recenze-salonu-napsat",
      title: "Co do recenze salonu napsat",
      blocks: [
        { p: "Textové pole potřebuje jen pár vět. Ve videu k lekci zákaznice píše, že práce byla krásná a pečlivá, personál příjemný a určitě se vrátí. Taková krátká recenze stačí. Pokud chcete, aby vaše pomohla čtenářům víc, přidejte jeden nebo dva konkrétní detaily." },
        {
          table: {
            head: ["Stojí za zmínku", "Proč to pomáhá"],
            rows: [
              ["Služba, kterou jste měli", "Čtenáři vědí, zda máte na mysli gel lak, prodloužení řas nebo střih"],
              ["Dovednost a péče", "To zajímá nové zákazníky nejvíc a z fotek se to těžko posuzuje"],
              ["Přístup a rady", "Ukazuje, zda salon naslouchá a jasně vysvětluje"],
              ["Dochvilnost, nebo čekání", "Pomáhá zaneprázdněným lidem naplánovat den"],
              ["Cokoli, s čím jste nebyli spokojeni, konkrétně", "Salon přesně ví, co opravit, a čtenáři vidí férovou recenzi"],
            ],
          },
        },
        { note: "Hvězdičky by měly odpovídat slovům. Pět hvězdiček a text plný stížností, nebo jedna hvězdička bez vysvětlení, dělá recenzi těžko uvěřitelnou. Ohodnoťte kvalitu služby tak, jak jste ji upřímně vnímali, a pár větami řekněte proč.", kind: "tip", title: "Hvězdičky a slova by si měly odpovídat" },
        { p: "Když něco nebylo v pořádku, stále stojí za to napsat to, klidně a držet se toho, co se stalo. U věcí, které salon umí rychle napravit, například když se nehet brzy odlupuje, můžete salonu nejdřív [napsat zprávu](lesson:chat-voi-salon), aby měl příležitost to opravit." },
      ],
    },
    {
      id: "po-odeslani-kdy-se-recenze-objevi-na-strance-salonu",
      title: "Po odeslání: kdy se recenze objeví na stránce salonu",
      blocks: [
        { img: { src: shot("thanks-for-your-review"), alt: "Okno s textem Thanks for your review s pěti oranžovými hvězdičkami a černým tlačítkem OK zobrazené nad seznamem Moje rezervace (anglické zobrazení)", caption: "„Děkujeme za vaši recenzi!“ potvrzuje, že recenze byla odeslána." } },
        { p: "Recenze se nezveřejní ve chvíli, kdy stisknete odeslat. Salon si ji nejdřív přečte a pak ji zveřejní na své stránce. Po zveřejnění jsou hodnocení a počet recenzí hned pod názvem salonu, kde je vidí každý návštěvník stránky." },
        { img: { src: shot("rating-shown-on-salon-page"), alt: "Stránka salonu Lumi Beauty Paris na VaraaAi s hodnocením 5,0 a počtem recenzí zvýrazněnými zlatou barvou těsně pod názvem salonu", caption: "Hodnocení se objeví hned pod názvem salonu." } },
        { p: "Pokud svou recenzi na stránce ještě nevidíte, stále čeká, až ji salon přečte a zveřejní. Posílat ji znovu nemusíte." },
      ],
    },
    {
      id: "bezne-situace-pri-psani-recenze",
      title: "Běžné situace při psaní recenze",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Nedostali jste e-mail s pozvánkou", "Nemusíte na něj čekat. Přihlaste se, otevřete „Moje rezervace“, najděte svou rezervaci a stiskněte „Napsat recenzi“"],
              ["Chcete ohodnotit salon, v němž jste přes VaraaAi nikdy nerezervovali", "To není možné. Recenzi mohou napsat jen zákazníci, kteří se v tomto salonu rezervovali"],
              ["Nevíte, co napsat", "Nejdřív dejte hvězdičky, pak napište dvě věty: jakou službu jste měli a co si z návštěvy nejvíc pamatujete"],
              ["Odeslali jste, ale na stránce salonu to není", "Recenze se zobrazí, až je salon přečte a zveřejní"],
            ],
          },
        },
      ],
    },
    {
      id: "jak-vyuzit-cizi-recenze-pri-vyberu-salonu",
      title: "Jak využít cizí recenze při výběru salonu",
      blocks: [
        { p: "Z cizích recenzí těžíte i vy. Když [hledáte salon](/search), podívejte se na hodnocení ve výsledcích, pak otevřete stránku salonu a přečtěte si jeho „Recenze“, než se [objednáte do salonu online](lesson:dat-lich-online). Salon s několika konkrétními komentáři přesně k té službě, kterou chcete, je lepším znamením než samotné skóre." },
        { p: "Po termínu se všechno vrací k [Moje rezervace](lesson:lich-hen-cua-toi): uvidíte tam své minulé rezervace a tlačítko „Napsat recenzi“ stisknete hned." },
        { note: "Salony čtou recenze, zveřejňují je na své stránce a odpovídají zákazníkům na své nástěnce. Viz lekce [Recenze a Google](lesson:danh-gia-google).", kind: "info", title: "Vlastníte salon?" },
      ],
    },
  ],
  howTo: {
    title: "Postup, jak napsat recenzi salonu na VaraaAi",
    id: "postup-jak-napsat-recenzi-salonu-na-varaaai",
    after: "proc-po-kosmetickem-osetreni-napsat-recenzi",
    lead: "Pět krátkých kroků, které zvládnete v telefonu hned po odchodu ze salonu.",
    steps: [
      {
        name: "Otevřete rezervaci z e-mailu nebo z „Moje rezervace“",
        text: "Po každém termínu vám VaraaAi pošle e-mail s pozvánkou k recenzi; stiskněte tlačítko v tom e-mailu. Nebo se sami přihlaste, klepněte nahoře na své jméno a zvolte „Moje rezervace“.",
        image: { src: shot("open-my-bookings"), alt: "Stránka Moje rezervace na tabletu s nadpisem Moje rezervace zvýrazněným zlatou barvou a kartami rezervací pod ním" },
      },
      {
        name: "Stiskněte „Napsat recenzi“ u rezervace",
        text: "Najděte rezervaci návštěvy, kterou chcete ohodnotit, a stiskněte její tlačítko „Napsat recenzi“. Otevře se malé okno „Ohodnoťte svou zkušenost“.",
        image: { src: shot("press-leave-a-review-on-booking"), alt: "Karta rezervace relaxační masáže v Moje rezervace s tlačítkem Napsat recenzi zvýrazněným zlatou barvou" },
      },
      {
        name: "Zvolte hvězdičky v části „Kvalita služby“",
        text: "Na řádku „Kvalita služby“ klepněte na hvězdičku odpovídající vašemu hodnocení, od 1 do 5.",
        image: { src: shot("choose-stars-service-quality"), alt: "Okno Ohodnoťte svou zkušenost s řadou pěti hvězdiček pod Kvalita služby zvýrazněnou zlatou barvou" },
      },
      {
        name: "Napište pár řádků",
        text: "Klepněte na pole „Podělte se o svou zkušenost...“ pod hvězdičkami a napište pár řádků o návštěvě: co jste měli udělané a co vás potěšilo nebo ne. Nemusí to být dlouhé; stačí konkrétně.",
        image: { src: shot("write-share-your-experience"), alt: "Okno recenze na VaraaAi s textovým polem zvýrazněným zlatou barvou, v němž jsou dvě věty chválící pečlivou práci a příjemný personál" },
      },
      {
        name: "Stiskněte „Odeslat recenzi“ a zkontrolujte poděkování",
        text: "Ještě jednou si přečtěte své hvězdičky a text, pak dole v okně stiskněte „Odeslat recenzi“. Obrazovka ukáže „Děkujeme za vaši recenzi!“ s vašimi hvězdičkami; stiskem „OK“ ji zavřete. Salon pak vaši recenzi přečte a zveřejní na své stránce.",
        image: { src: shot("press-submit-review"), alt: "Okno recenze s pěti hvězdičkami a vyplněným komentářem a černým tlačítkem Odeslat recenzi zvýrazněným zlatou barvou" },
      },
    ],
  },
  faq: [
    {
      q: "Kdo může na VaraaAi ohodnotit salon?",
      a: "Jen zákazníci, kteří se v tom salonu rezervovali. Lidé, kteří nikdy nerezervovali, recenzi napsat nemohou, a proto recenze na VaraaAi pocházejí od skutečných zákazníků.",
    },
    {
      q: "Kde napíšu recenzi salonu?",
      a: "Dvěma způsoby. Stiskněte tlačítko v e-mailu s pozvánkou k recenzi, který VaraaAi pošle po termínu, nebo otevřete „Moje rezervace“, najděte svou rezervaci a stiskněte „Napsat recenzi“.",
    },
    {
      q: "Jak dlouho psaní recenze trvá?",
      a: "Asi půl minuty. V části „Kvalita služby“ zvolíte 1 až 5 hvězdiček, napíšete pár řádků a stisknete „Odeslat recenzi“.",
    },
    {
      q: "Objeví se moje recenze na stránce salonu hned?",
      a: "Ne hned. Salon si recenzi nejdřív přečte a pak ji zveřejní na své stránce. Po zveřejnění se hodnocení a počet recenzí objeví pod názvem salonu.",
    },
    {
      q: "Co když mi nepřišel e-mail s pozvánkou k recenzi?",
      a: "Recenzi můžete napsat i bez něj. Přihlaste se, klepněte nahoře na své jméno, otevřete „Moje rezervace“, najděte svou rezervaci a stiskněte „Napsat recenzi“.",
    },
    {
      q: "Mohu recenzím na VaraaAi věřit?",
      a: "Každá recenze je vázaná na zákazníka, který se v salonu rezervoval, protože lidé, kteří nikdy nerezervovali, ji napsat nemohou. To je rozdíl oproti webům, kde může komentář napsat kdokoli.",
    },
  ],
  related: ["lich-hen-cua-toi", "chat-voi-salon", "dat-lich-online", "the-thanh-vien"],
};

export default article;
