import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-lich-online/${name}.webp`;
const shot = (name: string) => `/wiki/dat-lich-online/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "online-rezervace-do-salonu",
  lesson: "dat-lich-online",
  category: "booking",
  title: "Jak se objednat do salonu online: najděte salon a rezervujte za minutu",
  metaTitle: "Online rezervace do salonu: nehty, vlasy, řasy, spa",
  metaDescription:
    "Jak se online objednat na nehty, střih, prodloužení řas nebo spa na VaraaAi: najděte salon v okolí, vyberte službu, zaměstnance a volný čas a potvrďte rezervaci.",
  keyword: "online rezervace do salonu",
  keywords: ["objednání na nehty online", "objednání ke kadeřnici online", "online rezervace spa procedury", "salony v mém okolí", "objednání na prodloužení řas online", "jak rezervovat na VaraaAi"],
  excerpt: "Vyhledejte salony podle služby a místa, vyberte, kdo vás obslouží, zvolte volné datum a čas a potvrďte. Bez telefonování, klidně o půlnoci.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-den-salon-sau-khi-dat-lich-online"),
    alt: "Žena v krémovém trenčkotu je vítána recepční u přepážky elegantního kosmetického salonu",
  },
  takeaways: [
    "Rezervace na VaraaAi je pro zákazníky **zdarma** a zabere asi minutu.",
    "Vidíte **skutečné volné časy** salonu rozdělené na dopoledne, odpoledne a večer, takže není třeba volat a ptát se.",
    "Ještě nemáte účet? Rezervovat můžete i tak: zadejte jméno, telefonní číslo, e-mail a heslo a účet se vytvoří během rezervace.",
    "Obvyklá možnost platby je **„Platba v salonu“**: platíte po ošetření, hotově nebo kartou.",
    "Když se něco stane, můžete rezervaci sami zrušit v „Moje rezervace“, pokud ještě neuplynula lhůta pro zrušení stanovená salonem.",
  ],
  intro: [
    "Online rezervace do salonu vám ušetří telefonát s dotazem, zda nemá někdo zítra volno. Otevřete telefon, uvidíte, které salony mají čas, kolik služba stojí a kdo ji udělá, a místo si podržíte asi za minutu, i když má salon přes noc zavřeno.",
    "Tento návod krok za krokem ukazuje, jak se na VaraaAi objednat na nehty, střih, prodloužení řas nebo spa podle první zákaznické lekce VaraaAi Academy „Find a salon and book online“. Video níže bylo natočeno na skutečných obrazovkách, takže se můžete dívat a zároveň postupovat.",
  ],
  sections: [
    {
      id: "co-potrebujete-pred-rezervaci",
      title: "Co potřebujete před rezervací",
      blocks: [
        { p: "Skoro nic. Telefon nebo počítač s připojením k internetu a představu o službě, kterou chcete. Rezervace je zdarma a nic instalovat nemusíte, i když si můžete [nainstalovat aplikaci VaraaAi](/app), pokud ji chcete otevírat rovnou z plochy." },
        { p: "Pokud máte slevový kód nebo dárkovou kartu od salonu, mějte kód po ruce, protože se zadává v kroku s údaji." },
      ],
    },
    {
      id: "jak-cist-stranku-salonu-nez-se-rozhodnete",
      title: "Jak číst stránku salonu, než se rozhodnete",
      blocks: [
        { p: "Výsledky vyhledávání ukazují odpovídající salony s jejich **hodnocením** a **nejnižší cenou**. Mezi zobrazením „Seznam“ a „Mapa“ můžete přepínat a vybrat místo blízko domova nebo práce." },
        { p: "Když salon otevřete, uvidíte jeho adresu, telefonní číslo a tři záložky:" },
        {
          ul: [
            "**Služby:** u každé služby je uvedeno, jak dlouho trvá a kolik stojí.",
            "**Recenze:** komentáře zákazníků, kteří si skutečně rezervovali a přišli.",
            "**Otevírací doba:** dny a hodiny, kdy salon pracuje.",
          ],
        },
        { img: { src: shot("salon-page-services-reviews-opening-hours"), alt: "Stránka salonu na telefonu s tlačítky Book now a Chat with salon a záložkami Služby, Recenze a Otevírací doba", caption: "Stránka salonu: nahoře „Book now“, pod ním tři záložky." } },
        { note: "Než vyberete čas, podívejte se, jak dlouho služba trvá. Prodloužení řas nebo barvení může trvat déle, než čekáte, a proto nechte dost místa před dalším závazkem.", kind: "tip", title: "Malá rada" },
      ],
    },
    {
      id: "po-rezervaci-zkontrolovat-zmenit-nebo-zrusit",
      title: "Po rezervaci: zkontrolovat, změnit nebo zrušit",
      blocks: [
        { p: "Jakmile obrazovka rezervaci potvrdí, je na cestě i potvrzovací e-mail. Tlačítkem „View my bookings“ si kdykoli zobrazíte datum, čas, službu a adresu salonu." },
        { p: "Když se něco stane, můžete rezervaci sami zrušit v „Moje rezervace“, pokud jste ještě v termínu stanoveném salonem pro zrušení. Každý salon si lhůtu určuje ve svých storno podmínkách, které jste přijali v potvrzovacím kroku. Včasné zrušení umožní salonu nabídnout ten čas někomu jinému." },
        { p: "Další lekce Academy to probírá podrobně: [Zobrazení a zrušení rezervace](lesson:lich-hen-cua-toi). Pokud se chcete salonu před návštěvou na něco zeptat, můžete [napsat salonu](lesson:chat-voi-salon) přímo na VaraaAi." },
      ],
    },
    {
      id: "bezne-situace-pri-rezervaci",
      title: "Běžné situace při rezervaci",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["V den, který jste zvolili, se nezobrazují žádné časy", "Salon je ten den plně obsazený nebo zavřený. Zvolte jiný den, nebo vyberte „Kterýkoli dostupný zaměstnanec“, abyste viděli volné časy všech"],
              ["Chcete při jedné návštěvě dvě služby", "Zaškrtněte každou službu v seznamu a stiskněte „Continue“"],
              ["Nezáleží vám na tom, kdo službu udělá", "Nechte vybráno „Kterýkoli dostupný zaměstnanec“ a salon přidělí toho, kdo je volný"],
              ["Už máte účet", "Stiskněte „Přihlásit se“, abyste údaje nemuseli psát znovu"],
              ["Chcete salonu něco sdělit", "Napište to do pole „Poznámka pro salon (nepovinné)“ v kroku s údaji"],
            ],
          },
        },
      ],
    },
    {
      id: "vlastnite-salon",
      title: "Vlastníte salon?",
      blocks: [
        { p: "Všechno, co zákazník vidí v tomto návodu, uvidí i vaši zákazníci, jakmile bude mít váš salon na VaraaAi rezervační stránku: služby, ceny, skutečné volné časy a tlačítko pro rezervaci, které funguje nonstop. Registrace je pro majitele salonů zdarma. Viz lekce [Registrace a aktivace salonu](lesson:dang-ky-salon) nebo stránka [VaraaAi pro salony](/business)." },
      ],
    },
  ],
  howTo: {
    title: "Jak si rezervovat kosmetický termín na VaraaAi",
    id: "jak-si-rezervovat-kosmeticky-termin-na-varaaai",
    after: "jak-cist-stranku-salonu-nez-se-rozhodnete",
    lead: "Sedm kroků odpovídá obrazovkám v pořadí, jak jdou za sebou. Názvy v uvozovkách jsou popisky, které uvidíte na stránce.",
    steps: [
      {
        name: "Hledejte podle služby a místa",
        text: "Otevřete [varaaai.com](/). Do pole „Služba nebo salon“ napište službu, kterou potřebujete, například nehty. Do pole „Místo“ napište své město, nebo stiskněte „V okolí“, aby se hledalo kolem vaší polohy, a potom stiskněte „Hledat“. Můžete také sjet níže a vybrat z „Procházet podle kategorie“.",
        image: { src: shot("search-salon-by-service-and-area"), alt: "Úvodní stránka VaraaAi na telefonu s polem Služba nebo salon, polem Místo, tlačítkem V okolí a tlačítkem Hledat" },
      },
      {
        name: "Vyberte salon z výsledků",
        text: "Výsledky si zobrazte jako „Seznam“ nebo na „Mapě“. Každý salon ukazuje své hodnocení a nejnižší cenu. Klepnutím na salon, který se vám líbí, otevřete jeho stránku.",
        image: { src: shot("salon-search-results-list-and-map"), alt: "Obrazovka s výsledky vyhledávání se čtyřmi salony ve Finsku, přepínačem Seznam a Mapa a kartou salonu s hodnocením a cenou od" },
      },
      {
        name: "Vyberte službu",
        text: "V záložce „Služby“ stiskněte „Book“ u služby, kterou chcete. Při více službách za jednu návštěvu zaškrtněte každou a stiskněte „Continue“.",
        image: { src: shot("choose-service-and-press-book"), alt: "Seznam služeb salonu na telefonu, u každé služby délka v minutách, cena a tlačítko Book" },
      },
      {
        name: "Vyberte, kdo službu udělá",
        text: "V části „Vybrat zaměstnance“ vyberte osobu, kterou znáte, nebo nechte „Kterýkoli dostupný zaměstnanec“, pokud vám je to jedno.",
        image: { src: shot("choose-staff-any-available"), alt: "Obrazovka Vybrat zaměstnance s možností Kterýkoli dostupný zaměstnanec zvýrazněnou vedle dvou jmenovaných zaměstnanců a kalendářem Vybrat datum pod ní" },
      },
      {
        name: "Zvolte volné datum a čas",
        text: "V části „Vybrat datum“ klepněte na požadovaný den. „Vybrat čas“ pak ukáže volné časy rozdělené na dopoledne, odpoledne a večer. Klepněte na ten, který vám vyhovuje.",
        image: { src: shot("select-free-time-slot"), alt: "Obrazovka Vybrat čas s volnými dopoledními časy v mřížce, jedním zvýrazněným časem a odpoledními časy začínajícími pod ním" },
      },
      {
        name: "Zadejte své údaje a způsob platby",
        text: "Ještě nemáte účet: vyplňte „Celé jméno“, „Telefonní číslo“, „E-mail“ a „Heslo“; účet se vám vytvoří. Už ho máte: stiskněte „Přihlásit se“. V části „Vyberte způsob platby“ je obvyklou volbou „Platba v salonu“. Pokud máte slevový kód nebo dárkovou kartu, napište kód do pole „Discount code“ a stiskněte „Apply“.",
        image: { src: shot("pay-at-the-salon-and-discount-code"), alt: "Krok s platbou, možnost Platba v salonu, pole Poznámka pro salon a pole Discount code s tlačítkem Apply" },
      },
      {
        name: "Zkontrolujte a potvrďte",
        text: "Zkontrolujte „Your appointment“: správnou službu, datum, čas a cenu. Zaškrtněte políčko „I accept the Cancellation Policy and VaraaAi Terms of Use“ a stiskněte „Potvrdit rezervaci“. Když obrazovka rezervaci potvrdí, máte místo podržené.",
        image: { src: shot("confirm-booking-summary"), alt: "Shrnutí Your appointment s datem, časem, zaměstnancem a cenou splatnou v salonu, zaškrtávacím políčkem souhlasu a tlačítkem Potvrdit rezervaci (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Stojí něco rezervace na VaraaAi?",
      a: "Ne. Rezervace je pro zákazníky zcela zdarma. Salonu platíte jen za službu a s „Platba v salonu“ platíte po ošetření, hotově nebo kartou.",
    },
    {
      q: "Mohu rezervovat i mimo otevírací dobu salonu?",
      a: "Ano. Rezervační stránka funguje dnem i nocí, takže můžete rezervovat i o půlnoci. Vybrat lze jen časy, které má salon v rámci pracovní doby ještě volné.",
    },
    {
      q: "Mohu rezervovat bez účtu?",
      a: "Ano. V kroku s údaji zadáte celé jméno, telefonní číslo, e-mail a heslo. Účet se vytvoří během rezervace a příště se jednoduše přihlásíte.",
    },
    {
      q: "Jak poznám, že rezervace proběhla?",
      a: "Po stisknutí „Potvrdit rezervaci“ obrazovka rezervaci potvrdí a dostanete potvrzovací e-mail. Termín uvidíte také v „Moje rezervace“.",
    },
    {
      q: "Jak zruším rezervaci v salonu?",
      a: "Otevřete „Moje rezervace“ a termín tam zrušte. Můžete to udělat sami, pokud jste v termínu stanoveném ve storno podmínkách salonu.",
    },
    {
      q: "Kam zadám slevový kód nebo dárkovou kartu?",
      a: "V kroku s údaji, hned pod způsobem platby, je pole „Discount code“. Přijímá slevové kódy i kódy dárkových karet. Kód napište a před potvrzením rezervace stiskněte „Apply“.",
    },
  ],
  related: ["lich-hen-cua-toi", "tai-khoan", "cai-app", "the-qua-tang"],
};

export default article;
