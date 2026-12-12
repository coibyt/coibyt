import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chat-voi-salon/${name}.webp`;
const shot = (name: string) => `/wiki/chat-voi-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "napsat-salonu-online",
  lesson: "chat-voi-salon",
  category: "booking",
  title: "Jak napsat salonu online na VaraaAi: zeptejte se na ceny a volné termíny bez telefonování",
  metaTitle: "Napsat salonu online: ceny a volné termíny | VaraaAi",
  metaDescription:
    "Jak napsat salonu na VaraaAi: stiskněte Chat with salon, napište dotaz, přiložte fotku vysněného vzhledu, přečtěte si odpověď a najděte všechny chaty ve Zprávách.",
  keyword: "napsat salonu online",
  keywords: [
    "chat se salonem",
    "zeptat se nehtového studia na cenu",
    "má salon volný termín",
    "poslat salonu fotku designu nehtů",
    "najít starší zprávy se salonem",
    "zprávy VaraaAi",
  ],
  excerpt: "Na stránce salonu stiskněte „Chat with salon“, zeptejte se na ceny nebo volné termíny, přiložte fotku vysněného vzhledu a odpovědi najdete ve „Zprávách“.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-nhan-tin-cho-salon-lam-dep-tren-dien-thoai"),
    alt: "Mladá žena s dlouhými vlnitými vlasy v krémovém svetru sedí na pohovce u okna a s úsměvem píše na telefonu",
  },
  takeaways: [
    "Tlačítko **„Chat with salon“** je na stránce každého salonu, hned vedle „Book now“.",
    "Napište dotaz do pole „Type a message...“ a stiskněte odeslat. Salon odpoví ve stejném okně chatu.",
    "Můžete **přiložit fotku**, třeba designu nehtů, který se vám líbí, aby vám salon mohl přesněji poradit a říct cenu.",
    "Každá konverzace se uchovává ve **„Zprávách“**: otevřete je klepnutím na své jméno nahoře.",
    "Chat slouží k dotazům. Chcete-li si termín podržet, stejně stiskněte „Book now“ a vyberte čas jako obvykle.",
  ],
  intro: [
    "Mnoho otázek před kosmetickou návštěvou nestojí za telefonát: je v sobotu odpoledne volno, kolik stojí tenhle design nehtů, musím si napřed nechat sundat starý gel. Na VaraaAi můžete salonu napsat online přímo na jeho stránce, přiložit fotku vysněného vzhledu a odpověď si přečíst, kdy se vám to hodí.",
    "Tento návod vychází z lekce VaraaAi Academy „Chat with the salon“. Dozvíte se, kde je tlačítko chatu, jak napsat zprávu, na kterou salon může hned odpovědět, a kde najdete dřívější konverzace ve „Zprávách“.",
  ],
  sections: [
    {
      id: "kdy-salonu-radeji-napsat-nez-zavolat",
      title: "Kdy salonu raději napsat než zavolat",
      blocks: [
        { p: "Telefonování má dvě nevýhody. Stylistka, která zrovna pracuje s klientem, telefon těžko zvedne, a hlasem nemůžete ukázat, jaký vzhled chcete. Zpráva řeší obojí: salon odpoví, až bude mít volné ruce, a jeden obrázek řekne víc než několik vět." },
        { p: "Lekce uvádí, na co se zákazníci ptají nejčastěji:" },
        {
          ul: [
            "**Volné termíny:** zda vás salon může vzít v den a v čas, který máte na mysli.",
            "**Ceny:** kolik stojí konkrétní design, střih nebo ošetření.",
            "**Poznámky před návštěvou:** cokoli, co má salon vědět před termínem.",
          ],
        },
        { note: "Než začnete, přihlaste se. „Zprávy“, kde se konverzace uchovávají, jsou součástí vašeho účtu. Pokud účet ještě nemáte, přečtěte si, jak [vytvořit účet a přihlásit se](lesson:tai-khoan); trvá to asi minutu a je to zdarma.", kind: "info", title: "Než začnete" },
      ],
    },
    {
      id: "jak-napsat-zpravu-na-kterou-salon-muze-hned-odpovedet",
      title: "Jak napsat zprávu, na kterou salon může hned odpovědět",
      blocks: [
        { p: "Zpráva typu „kolik to stojí?“ bez obrázku obvykle vyvolá tři nebo čtyři doplňující otázky ze salonu. Ušetříte čas oběma stranám, když podstatné údaje uvedete hned v první zprávě." },
        {
          table: {
            head: ["Chcete se zeptat", "Uveďte"],
            rows: [
              ["Zda je volný termín", "Službu, den a přibližně kdy můžete přijít"],
              ["Na cenu designu nehtů", "Fotku designu a svých současných nehtů: přírodní, nebo se starým gelem či akrylem, který je třeba odstranit"],
              ["Na cenu střihu nebo barvení", "Fotku účesu, který se vám líbí, i svých současných vlasů, a zda byly už odbarvované nebo barvené"],
              ["Na prodloužení řas nebo lash lifting", "Fotku vzhledu, který se vám líbí, a zda máte ještě staré prodloužení"],
              ["Poznámky před návštěvou", "Co by salon měl vědět: citlivá pleť nebo oči, přijdete s malým dítětem, musíte skončit do určité hodiny"],
            ],
          },
        },
        { note: "Přiložit obrázek vzhledu, který chcete, je hlavní rada z lekce. Dva lidé si pod stejným názvem, třeba „kočičí oko na nehtech“ nebo „sestřihané vrstvy“, mohou představit něco úplně jiného, ale fotku lze číst jen jedním způsobem. S obrázkem vám salon poradí a řekne cenu přesněji.", kind: "tip", title: "Jedna fotka místo mnoha slov" },
      ],
    },
    {
      id: "zpravy-misto-kde-jsou-ulozene-vase-konverzace-se-salony",
      title: "Zprávy: místo, kde jsou uložené vaše konverzace se salony",
      blocks: [
        { p: "Nemusíte se kvůli odpovědi vracet na stránku každého salonu. Klepněte nahoře na své jméno a zvolte „Zprávy“: najdete tam všechny konverzace se všemi salony, jeden řádek na salon s poslední zprávou." },
        { img: { src: shot("inbox-conversations-with-salons"), alt: "Stránka Inbox na VaraaAi s konverzací se salonem Lumi Beauty Paris zvýrazněnou zlatou barvou a poslední zprávou o rezervaci na sobotu ve 14 hodin (anglické zobrazení)", caption: "Každý salon, kterému jste napsali, je jeden řádek ve „Zprávách“." } },
        { p: "Zprávy se nejvíc hodí v den návštěvy. Otevřete konverzaci znovu a máte cenu, kterou salon sdělil, čas, který navrhl, i fotku, kterou jste poslali, připravenou ukázat stylistce." },
      ],
    },
    {
      id: "chat-poznamka-k-rezervaci-nebo-telefonat-co-kdy-pouzit",
      title: "Chat, poznámka k rezervaci nebo telefonát: co kdy použít",
      blocks: [
        {
          table: {
            head: ["Situace", "Nejlepší způsob"],
            rows: [
              ["Ještě nevíte, zda rezervovat; chcete se napřed zeptat na cenu nebo termíny", "Na stránce salonu stiskněte „Chat with salon“"],
              ["Vybrali jste službu a čas a chcete jen přidat řádek", "Napište ho do pole „Poznámka pro salon (nepovinné)“ v kroku s údaji při rezervaci"],
              ["Chcete, aby salon před cenovou nabídkou viděl design", "Použijte chat a přiložte fotku"],
              ["Něco naléhavého v den termínu, například zpoždění", "Zavolejte na číslo uvedené na stránce salonu nebo v „View booking details“"],
              ["Lhůta pro vlastní zrušení už uplynula a potřebujete termín zrušit nebo přesunout", "Kontaktujte salon přímo, telefonem nebo zprávou"],
            ],
          },
        },
        { p: "Jak rychle salon odpoví, závisí na salonu a na tom, jak je vytížený. Když jde o minuty, bezpečnější je pořád telefon." },
      ],
    },
    {
      id: "az-salon-odpovi",
      title: "Až salon odpoví",
      blocks: [
        { p: "Zpráva vám termín nedrží. Když salon napíše, že má volno, zavřete chat a hned vedle stiskněte „Book now“, kde vyberete službu, zaměstnance, datum a čas, jak je popsáno v návodu [online rezervace do salonu](lesson:dat-lich-online). Rezervace se pak objeví v [Moje rezervace](lesson:lich-hen-cua-toi), kde ji můžete zkontrolovat nebo sami zrušit." },
        { p: "Pokud je to salon, kam se chcete vracet, [sledujte salon](lesson:theo-doi-salon), aby se jeho nabídky a novinky objevovaly ve vašich novinkách." },
        { note: "Salony odpovídají zákazníkům v sekci zpráv na své nástěnce, s uloženými odpověďmi a AI asistentem, který umí odpovědět, když jsou pryč. Viz lekce [Zprávy a AI asistent](lesson:tin-nhan-ai).", kind: "info", title: "Vlastníte salon?" },
      ],
    },
  ],
  howTo: {
    title: "Postup, jak napsat salonu na VaraaAi",
    id: "postup-jak-napsat-salonu-na-varaaai",
    after: "kdy-salonu-radeji-napsat-nez-zavolat",
    lead: "Šest kroků, z nichž přiložení fotky je volitelné. Názvy tlačítek v uvozovkách jsou to, co vidíte na obrazovce.",
    steps: [
      {
        name: "Otevřete stránku salonu a stiskněte „Chat with salon“",
        text: "Najděte salon na [stránce vyhledávání](/search) a otevřete jeho stránku. Pod názvem salonu, adresou a telefonním číslem je řada tlačítek: „Chat with salon“ je hned vedle „Book now“. Stiskněte ho a otevře se okno chatu.",
        image: { src: shot("chat-with-salon-button-next-to-book-now"), alt: "Stránka salonu Lumi Beauty Paris na VaraaAi s tlačítkem Chat with salon zvýrazněným zlatou barvou vedle černého tlačítka Book now (anglické zobrazení)" },
      },
      {
        name: "Napište dotaz do pole „Type a message...“",
        text: "Napište dotaz co nejpřesněji: jakou službu, který den, zhruba v kolik hodin. Ve videu k lekci se zákaznice ptá, zda je v sobotu odpoledne volno na gelovou manikúru.",
        image: { src: shot("type-your-question-in-message-box"), alt: "Okno chatu na stránce salonu s polem pro zprávu zvýrazněným zlatou barvou a rozepsaným dotazem na rezervaci lash liftingu" },
      },
      {
        name: "Přiložte fotku, pokud pomůže",
        text: "Tlačítko pro přiložení fotky je nalevo od pole pro zprávu. Pošlete jím design nehtů, účes nebo vzhled řas, který se vám líbí. S obrázkem salon řekne cenu přesněji a nemusíte nic popisovat slovy.",
        image: { src: shot("attach-photo-button-chat"), alt: "Okno chatu s tlačítkem ve tvaru kancelářské sponky pro přiložení souboru zvýrazněným zlatou barvou nalevo od pole pro zprávu" },
      },
      {
        name: "Stiskněte odeslat",
        text: "Tlačítko odeslat je kulaté tlačítko se šipkou napravo od pole pro zprávu. Stiskněte ho jednou a zpráva se objeví v chatu.",
        image: { src: shot("press-send-message-to-salon"), alt: "Okno chatu na VaraaAi s kulatým tlačítkem odeslat se šipkou zvýrazněným zlatou barvou napravo od pole pro zprávu" },
      },
      {
        name: "Přečtěte si odpověď salonu",
        text: "Když salon odpoví, odpověď se hned objeví v chatu pod vaší zprávou. Pokud něco zůstalo nejasné, jednoduše se zeptejte znovu ve stejném okně.",
        image: { src: shot("salon-reply-in-chat-window"), alt: "Chat se salonem Lumi Beauty Paris s odpovědí, že zákaznice se může objednat na sobotu ve 14 hodin, zvýrazněnou zlatou barvou" },
      },
      {
        name: "Najděte ji znovu ve „Zprávách“",
        text: "Chcete-li si ji přečíst později, klepněte nahoře na stránce na své jméno a zvolte „Zprávy“. Stiskem řádku salonu znovu otevřete celou konverzaci.",
        image: { src: shot("open-inbox-page"), alt: "Stránka Inbox na VaraaAi s nadpisem Inbox zvýrazněným zlatou barvou a seznamem konverzací pod ním (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Kde je tlačítko „Chat with salon“?",
      a: "Na stránce každého salonu na VaraaAi, hned vedle tlačítka „Book now“. Každý salon má své vlastní tlačítko chatu, takže otevřete stránku salonu, na který se chcete zeptat, a stiskněte ho tam.",
    },
    {
      q: "Stojí něco, když na VaraaAi napíšu salonu?",
      a: "Ne. VaraaAi je pro zákazníky zdarma, včetně hledání salonů, rezervací a zpráv salonům.",
    },
    {
      q: "Mohu salonu poslat fotku vzhledu, který chci?",
      a: "Ano. Nalevo od pole „Type a message...“ je tlačítko pro přiložení fotky. Obrázek designu nehtů, účesu nebo vzhledu řas pomůže salonu přesněji poradit a říct cenu.",
    },
    {
      q: "Kde najdu své starší zprávy se salonem?",
      a: "Klepněte nahoře na stránce na své jméno a zvolte „Zprávy“. Najdete tam všechny své konverzace se salony.",
    },
    {
      q: "Když se zprávou doptám na volný termín, musím potom ještě rezervovat?",
      a: "Ano. Zprávy slouží jen k dotazům a upřesnění podrobností. Chcete-li si místo podržet, stiskněte na stránce salonu „Book now“, vyberte službu a volné datum a čas a potvrďte.",
    },
    {
      q: "Kde uvidím odpověď salonu?",
      a: "Odpověď se objeví přímo v otevřeném okně chatu. Pokud jste stránku opustili, otevřete „Zprávy“ ve svém účtu a přečtěte si ji tam.",
    },
  ],
  related: ["lich-hen-cua-toi", "viet-danh-gia", "dat-lich-online", "theo-doi-salon"],
};

export default article;
