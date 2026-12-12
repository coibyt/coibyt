import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lich-hen-cua-toi/${name}.webp`;
const shot = (name: string) => `/wiki/lich-hen-cua-toi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "zrusit-rezervaci-v-salonu",
  lesson: "lich-hen-cua-toi",
  category: "booking",
  title: "Jak zrušit rezervaci v salonu online a zkontrolovat své rezervace na VaraaAi",
  metaTitle: "Jak zrušit rezervaci v salonu online | VaraaAi",
  metaDescription:
    "Jak zkontrolovat a zrušit termín v salonu v Moje rezervace na VaraaAi: podrobnosti rezervace, storno podmínky salonu a co dělat, když už je pozdě.",
  keyword: "zrušit rezervaci v salonu",
  keywords: [
    "jak zrušit kosmetický termín",
    "zkontrolovat rezervaci v salonu",
    "zrušit termín na nehty",
    "storno podmínky salonu",
    "přesunout termín v salonu",
    "Moje rezervace VaraaAi",
  ],
  excerpt: "V „Moje rezervace“ zkontrolujete čas termínu a adresu salonu a můžete jej sami zrušit v rámci lhůty stanovené salonem, bez telefonování.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-xem-lai-lich-hen-lam-dep-tren-dien-thoai"),
    alt: "Blondýnka v švestkovém šátku sedí u okna a soustředěně se dívá do telefonu, na stole šálek kávy",
  },
  takeaways: [
    "Všechny vaše rezervace jsou v **„Moje rezervace“**, které otevřete klepnutím na své jméno nahoře.",
    "Stiskem „View booking details“ uvidíte zaměstnance, čas a **adresu a telefonní číslo** salonu.",
    "Zrušení: stiskněte „Zrušit rezervaci“, přečtěte si „Cancellation policy“ a stiskněte „Confirm cancellation“.",
    "Každý salon má svou vlastní **lhůtu pro samostatné zrušení**, například až 24 hodin před termínem. Poté kontaktujte salon přímo.",
    "Zrušená rezervace se změní na „Zrušeno“. Včasné zrušení dává salonu čas nabídnout místo někomu jinému.",
  ],
  intro: [
    "Když se něco stane a potřebujete zrušit rezervaci v salonu, nebo si jen chcete ověřit, na kdy a kam jste objednaní, nemusíte volat do salonu a čekat, až to někdo zvedne. Na VaraaAi obojí zvládnete sami v „Moje rezervace“.",
    "Tento návod vychází z lekce VaraaAi Academy „See and cancel a booking“. Dozvíte se, kde najdete své rezervace, jak číst podrobnosti rezervace, jak správně zrušit v rámci lhůty salonu a co dělat, když tato lhůta už uplynula.",
  ],
  sections: [
    {
      id: "co-vam-rika-moje-rezervace",
      title: "Co vám říká „Moje rezervace“",
      blocks: [
        { p: "Je to seznam všech rezervací, které jste ve svém účtu vytvořili. Každá rezervace je samostatná karta a samotná karta vám dá to podstatné, aniž byste cokoli dalšího otevírali." },
        {
          table: {
            head: ["Chcete vědět", "Kde se podívat"],
            rows: [
              ["Který salon a která služba", "První dva řádky karty: název salonu a služba"],
              ["Datum a čas", "Řádek hned pod službou"],
              ["Cena", "Částka vlevo dole na kartě"],
              ["Zda ji salon přijal", "Štítek stavu, například „Potvrzeno“"],
              ["Kdo službu udělá, kde salon je, na jaké číslo volat", "Stiskněte „View booking details“"],
            ],
          },
        },
        { img: { src: shot("leave-a-review-button-after-visit"), alt: "Seznam Moje rezervace s kartami rezervací zobrazujícími ceny, štítky Potvrzeno a Zrušeno, tlačítka View booking details a zvýrazněné tlačítko Napsat recenzi", caption: "Každá rezervace je karta s cenou, stavem a tlačítky akcí." } },
        { p: "K zobrazení této sekce musíte být přihlášeni. Pokud jste v kroku s údaji při první rezervaci zadali e-mail a heslo, váš účet už existuje. Pokud si nejste jisti, jak se přihlásit, nebo jste zapomněli heslo, přečtěte si, jak [vytvořit účet a přihlásit se](lesson:tai-khoan)." },
      ],
    },
    {
      id: "lhuta-pro-samostatne-zruseni-a-storno-podminky-salonu",
      title: "Lhůta pro samostatné zrušení a storno podmínky salonu",
      blocks: [
        { p: "VaraaAi nestanovuje jednu lhůtu pro zrušení pro všechny salony. Každý salon si ji píše do svých storno podmínek a tyto podmínky vidíte dvakrát: při potvrzení rezervace a při stisknutí „Zrušit rezervaci“. Ve videu k lekci podmínky ukázkového salonu uvádějí, že termín můžete zdarma zrušit nebo přesunout až 24 hodin před začátkem a že pozdější zrušení nebo nedostavení se může být zpoplatněno." },
        { p: "Lhůta má praktický důvod. Termín, který se uvolní na poslední chvíli, salon téměř nedokáže znovu obsadit a člověk, který měl práci udělat, zbytečně čeká. Čím dřív zrušíte, tím spíš ten čas získá jiný zákazník, který ho potřebuje." },
        { note: "Pokud lhůta pro samostatné zrušení uplynula, kontaktujte salon přímo. Salon vám rezervaci může zrušit nebo přesunout. Jeho telefonní číslo najdete hned v „View booking details“.", kind: "warn", title: "Po uplynutí lhůty" },
      ],
    },
    {
      id: "chcete-misto-zruseni-zmenit-cas",
      title: "Chcete místo zrušení změnit čas?",
      blocks: [
        { p: "Lekce se týká dvou věcí, které zákazník v této sekci dělá: kontroly a zrušení. Přesunutí rezervace na jiný čas udělá za vás salon. Chcete-li tedy jiný čas, nejjednodušší je salonu napsat, kdy byste raději přišli." },
        {
          ul: [
            "**Zavolat:** telefonní číslo salonu je v „View booking details“.",
            "**Napsat zprávu:** otevřete stránku salonu a použijte [chat se salonem](lesson:chat-voi-salon); salon odpoví ve stejném chatu.",
            "**Rezervovat znovu sami:** pokud jste ještě v rámci lhůty pro samostatné zrušení, zrušte starou rezervaci a [vytvořte novou](lesson:dat-lich-online) na lepší čas.",
          ],
        },
        { note: "Když rezervujete znovu sami, zkontrolujte, že salon má v den, který chcete, ještě volno, a teprve potom zrušte starou rezervaci. Když napřed zrušíte a pak zjistíte, že je den plný, přijdete o obojí.", kind: "tip", title: "Ze zkušenosti" },
      ],
    },
    {
      id: "bezne-situace-s-rezervaci-kterou-jste-vytvorili",
      title: "Běžné situace s rezervací, kterou jste vytvořili",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Zapomněli jste čas termínu", "Otevřete „Moje rezervace“: datum a čas jsou na kartě"],
              ["Nepamatujete si adresu salonu", "Stiskněte „View booking details“: adresa a telefonní číslo jsou v okně s podrobnostmi"],
              ["Omylem jste stiskli „Zrušit rezervaci“", "Na obrazovce s podmínkami stiskněte místo „Confirm cancellation“ tlačítko „Keep booking“. Nic se nezmění"],
              ["Lhůta pro samostatné zrušení uplynula", "Kontaktujte salon přímo a požádejte ho, aby rezervaci zrušil nebo přesunul"],
              ["Zrušili jste, ale nakonec chcete jít", "Vytvořte novou rezervaci na stránce salonu"],
              ["V seznamu se nezobrazují žádné rezervace", "Zkontrolujte, že jste přihlášeni k účtu, který jste při rezervaci použili"],
            ],
          },
        },
      ],
    },
    {
      id: "po-navsteve-vratte-se-napsat-recenzi",
      title: "Po návštěvě: vraťte se napsat recenzi",
      blocks: [
        { p: "„Moje rezervace“ se hodí i po ošetření. Na kartě rezervace je tlačítko „Napsat recenzi“. Stiskněte ho, dejte hvězdičky a napište pár řádků o tom, jak návštěva proběhla. Lekce [napsat recenzi po návštěvě](lesson:viet-danh-gia) ukazuje, jak na to." },
        { p: "Pokud chodíte pravidelně do stejného salonu, zeptejte se na [věrnostní kartu](lesson:the-thanh-vien): každá návštěva přidá bod a plná karta přinese slevu. Abyste se k rezervacím dostali rychleji, můžete si také [nainstalovat aplikaci VaraaAi](/app) na plochu telefonu." },
      ],
    },
  ],
  howTo: {
    title: "Postup, jak zkontrolovat a zrušit termín v salonu na VaraaAi",
    id: "postup-jak-zkontrolovat-a-zrusit-termin-v-salonu-na-varaaai",
    after: "co-vam-rika-moje-rezervace",
    lead: "První tři kroky slouží ke kontrole rezervace, poslední tři ke zrušení. Pokud potřebujete jen čas, skončete po třetím kroku.",
    steps: [
      {
        name: "Otevřete „Moje rezervace“",
        text: "Přihlaste se na VaraaAi. Klepněte nahoře na stránce na své jméno a z nabídky, která se otevře, zvolte „Moje rezervace“. Vaše rezervace se zobrazí jako samostatné karty.",
        image: { src: shot("open-my-bookings-from-account-menu"), alt: "Stránka Moje rezervace na tabletu s tlačítkem účtu zvýrazněným v pravém horním rohu a dvěma kartami rezervací pod ním" },
      },
      {
        name: "Přečtěte si kartu rezervace",
        text: "Každá karta ukazuje salon, službu, datum a čas, cenu a stav, například „Potvrzeno“. Než cokoli stisknete, najděte tu správnou rezervaci, zvlášť pokud máte v jednom salonu rezervací víc.",
        image: { src: shot("booking-card-salon-service-time-price"), alt: "Karta rezervace zvýrazněná zlatou barvou s salonem, relaxační masáží, datem a časem, cenou 70 eur a štítkem Potvrzeno" },
      },
      {
        name: "Stiskněte „View booking details“",
        text: "Otevře se okno s podrobnostmi se jménem zaměstnance, časem a adresou a telefonním číslem salonu. Tady vezmete adresu pro navigaci nebo číslo, když potřebujete volat.",
        image: { src: shot("view-booking-details-staff-address-phone"), alt: "Okno s podrobnostmi rezervace se salonem, službou, zaměstnankyní Emmou, časem, adresou, telefonním číslem a cenou" },
      },
      {
        name: "Stiskněte „Zrušit rezervaci“",
        text: "Pokud potřebujete zrušit, tlačítko „Zrušit rezervaci“ je dole v tom okně. Jeho stisknutí rezervaci hned nezruší: nejdřív se zobrazí podmínky salonu.",
        image: { src: shot("press-cancel-booking"), alt: "Okno s podrobnostmi rezervace na VaraaAi s červeně orámovaným tlačítkem Zrušit rezervaci zvýrazněným zlatou barvou dole" },
      },
      {
        name: "Přečtěte si „Cancellation policy“ a stiskněte „Confirm cancellation“",
        text: "„Cancellation policy“ říká, do kdy můžete zrušit sami, například až 24 hodin před termínem. Až si ji přečtete, zrušíte stisknutím „Confirm cancellation“. Pokud si to rozmyslíte, stiskněte „Keep booking“.",
        image: { src: shot("cancellation-policy-confirm-cancellation"), alt: "Text storno podmínek salonu s červeným tlačítkem Confirm cancellation zvýrazněným a možností Keep booking vedle něj (anglické zobrazení)" },
      },
      {
        name: "Zkontrolujte stav „Zrušeno“",
        text: "V seznamu má zrušená rezervace nyní štítek „Zrušeno“ místo „Potvrzeno“. Když ho vidíte, zrušení je hotové a čas je pro salon opět volný.",
        image: { src: shot("booking-status-cancelled"), alt: "Seznam Moje rezervace s rezervací relaxační masáže zvýrazněnou zlatou barvou a jejím štítkem stavu, který nyní ukazuje Zrušeno" },
      },
    ],
  },
  faq: [
    {
      q: "Kde na VaraaAi zruším rezervaci v salonu?",
      a: "Přihlaste se, klepněte nahoře na své jméno a zvolte „Moje rezervace“. U rezervace, kterou chcete zrušit, stiskněte „View booking details“, potom „Zrušit rezervaci“, přečtěte si storno podmínky a stiskněte „Confirm cancellation“.",
    },
    {
      q: "Jak dlouho předem mohu zrušit?",
      a: "Záleží na salonu. Každý salon si lhůtu pro samostatné zrušení určuje ve své „Cancellation policy“, kterou uvidíte po stisknutí „Zrušit rezervaci“. V příkladu z lekce můžete zrušit sami až 24 hodin před termínem.",
    },
    {
      q: "Co když lhůta pro zrušení uplynula?",
      a: "Kontaktujte salon přímo. Salon vám rezervaci může zrušit nebo přesunout. Jeho telefonní číslo je u dané rezervace v „View booking details“.",
    },
    {
      q: "Jak změním čas termínu?",
      a: "Požádejte salon telefonicky nebo zprávou o přesunutí rezervace. Pokud jste ještě v rámci lhůty pro samostatné zrušení, můžete také starou rezervaci zrušit a vytvořit novou na jiný čas.",
    },
    {
      q: "Jak poznám, že se zrušení povedlo?",
      a: "Po stisknutí „Confirm cancellation“ se rezervace v seznamu změní na „Zrušeno“. Pokud na kartě stále stojí „Potvrzeno“, rezervace zrušena nebyla.",
    },
    {
      q: "Kde vidím adresu a telefonní číslo salonu, kam mám rezervaci?",
      a: "V „Moje rezervace“ stiskněte u rezervace „View booking details“. Okno s podrobnostmi ukazuje zaměstnance, čas a adresu a telefonní číslo salonu.",
    },
  ],
  related: ["chat-voi-salon", "viet-danh-gia", "dat-lich-online", "tai-khoan"],
};

export default article;
