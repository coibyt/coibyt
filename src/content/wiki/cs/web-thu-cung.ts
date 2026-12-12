import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thu-cung/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-psi-salon-veterinu-a-hotel-pro-zvirata",
  lesson: "web-thu-cung",
  category: "website",
  title: "Web pro psí salon, veterinární kliniku, hotel pro zvířata nebo psí školu: objednání na střih a koupel a pobyty přes noc",
  metaTitle: "Web pro psí salon, veterinu a hotel pro zvířata s rezervací",
  metaDescription:
    "Jak ze šablony vytvořit web pro psí salon, veterinu nebo hotel pro zvířata: ceny podle váhy, online objednání ke střihu a pobyty přes noc s omezeným počtem míst.",
  keyword: "web pro psí salon",
  keywords: [
    "web hotelu pro zvířata",
    "online objednání do psího salonu",
    "web veterinární kliniky",
    "hlídání psů a koček přes noc",
    "web psí školy",
    "software pro zverimex",
  ],
  excerpt: "Pět šablon pro obor chovatelských služeb: Happy Paws Pet Spa, Kind Paws Vet, Cozy Tails Pet Hotel, Good Boy Dog School a Paw Market. Jak nastavit ceny podle váhy a zapnout „Pet hotel“ pro pobyty přes noc s pevným počtem míst.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-spa-thu-cung-happy-paws", 1200, 675),
    alt: "Úvodní stránka webu Happy Paws Pet Spa na notebooku v krémové a oranžové barvě s fotografiemi psů a koček a tlačítkem pro rezervaci spa",
  },
  takeaways: [
    "K dispozici jsou šablony pro **psí a kočičí salony**, **veterinární kliniky**, **hotely pro zvířata**, **výcvik psů** a **zverimexy**.",
    "Ceny koupele a střihu rozdělte podle **váhy** a **plemene**, protože velký pes zabere mnohem víc času než malý.",
    "Pro pobyty přes noc zapněte **„Pet hotel“**: klienti vyberou počet zvířat (**„Pets“**), datum příchodu (**„Drop-off“**) a datum vyzvednutí (**„Pick-up“**). Cena je za zvíře a noc.",
    "Každá noc má maximální počet zvířat. Když je noc plná, klienti ji nemohou vybrat, takže nikdy nepřijmete víc zvířat, než pojmete.",
    "Majitelé vyplní pole **„About your pet“** se jménem, plemenem, věkem, krmením a léky, takže si to můžete přečíst ještě před příchodem zvířete.",
  ],
  intro: [
    "Majitelé psů a koček berou své mazlíčky jako členy rodiny. Než zvíře někomu svěří, pozorně si prohlédnou fotografie, ceny i to, jak se o zvířata starají. Web pro psí salon s jasnými cenami podle váhy, skutečnými fotografiemi a online rezervací je uklidní a vám řekne předem, kolik zvířat dnes přijde a jak jsou velká.",
    "Tento návod používá šablony z knihovny [šablon webu](/website) VaraaAi: Happy Paws Pet Spa a Kind Paws Vet v Ho Či Minově Městě a Cozy Tails Pet Hotel, Good Boy Dog School a Paw Market v Hanoji. Ceny v šablonách jsou ukázkové, uvedené ve VND, takže je nahraďte svými. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-pro-svou-sluzbu",
      title: "Vyberte šablonu pro svou službu",
      blocks: [
        {
          table: {
            head: ["Šablona", "Vhodná pro", "Obsažené skupiny služeb"],
            rows: [
              ["Happy Paws Pet Spa", "Salony pro zvířata, koupele, střih", "Koupel a vyčesání; Střih; Doplňkové služby"],
              ["Kind Paws Vet", "Veterinární kliniky", "Prohlídky a očkování; Péče a léčba"],
              ["Cozy Tails Pet Hotel", "Hotely pro zvířata, psí školky", "Pobyty; Péče a koupel"],
              ["Good Boy Dog School", "Psí výcvikové školy", "Skupinové kurzy; Individuální výcvik"],
              ["Paw Market", "Zverimexy s koutkem pro střih", "Spa a střih a k tomu obchod"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa-thu-cung"), alt: "Úvodní stránka Happy Paws Pet Spa na telefonu s nadpisem o svěžích, načechraných a šťastných mazlíčcích a tlačítkem pro rezervaci spa", caption: "Šablona Happy Paws Pet Spa." } },
        { img: { ...img("trang-chu-website-phong-kham-thu-y"), alt: "Úvodní stránka Kind Paws Vet s fotografií veterináře, který objímá zlatě osrstěného psa", caption: "Šablona Kind Paws pro veterinární kliniky." } },
        { p: "Změňte nadpis úvodní stránky tak, aby oslovil majitele ve vašem okolí, a hlavní tlačítko nechte krátké a jasné, například „Book a grooming“ nebo „Book a check-up“." },
      ],
    },
    {
      id: "cenik-salonu-rozdelte-ho-podle-vahy-a-plemene",
      title: "Ceník salonu: rozdělte ho podle váhy a plemene",
      blocks: [
        { p: "Vykoupat psa o váze 5 kg a psa o váze 25 kg jsou dvě naprosto odlišné práce. Šablona Happy Paws je odděluje:" },
        {
          table: {
            head: ["Služba", "Cena", "Délka"],
            rows: [
              ["Koupel malého psa (do 10 kg)", "250 000 VND", "60 min"],
              ["Koupel velkého psa (nad 10 kg)", "400 000 VND", "90 min"],
              ["Koupel a vyčesání kočky", "300 000 VND", "60 min"],
              ["Kompletní střih, malý pes", "450 000 VND", "120 min"],
              ["Střih podle plemene", "600 000 VND", "150 min"],
              ["Zastřižení drápků", "60 000 VND", "15 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-tam-cat-tia-long"), alt: "Ceník salonu pro zvířata s koupelí malého psa do 10 kg za 250 000 VND, koupelí velkého psa za 400 000 VND a rozčesáním a vyčesáním podsady za 300 000 VND", caption: "Ceny koupele rozdělené podle váhy." } },
        {
          ul: [
            "Nastavte **délku** podle největšího zvířete v každé skupině, aby se váš den nenatěsnal.",
            "Drobné služby, například zastřižení drápků a čištění zubů, dejte do skupiny doplňkových služeb. Klienti je přidají při rezervaci koupele.",
            "Šablona má úvodní štěněcí spa za 150 000 VND na 30 minut: mladí psi si zvyknou na zvuk fénu před první skutečnou koupelí.",
            "Přidejte své groomery v části **„Personál“**, aby si klienti mohli vybrat osobu, kterou jejich zvíře už zná.",
          ],
        },
        { p: "Veterinární klinika dělí seznam na prohlídky a očkování (běžná prohlídka za 200 000 VND, balíček pro štěňata a koťata, každoroční očkování) a péči a léčbu (odstranění zubního kamene, kontrola kůže a uší, prohlídky starších zvířat). Nastavení cen a výběr veterináře probíhá stejně jako v návodu k [webu kliniky](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "pobyty-pres-noc-zapnete-pet-hotel",
      title: "Pobyty přes noc: zapněte Pet hotel",
      blocks: [
        { p: "Pobyt přes noc není jako časově omezená schůzka. Klient vybere rozmezí dat a v každé noci máte jen určitý počet kotců nebo pokojů. Takto to nastavíte:" },
        {
          ol: [
            "Přejděte do **„Nastavení“**, otevřete **„Booking & policies“**, najděte **„Extra features“** a zapněte **„Pet hotel“**.",
            "V menu administrace otevřete **„Pet hotel“**. U služby, kterou používáte pro hlídání přes noc, zaškrtněte **„Stay“**.",
            "Zadejte **„Pets per night“**, například 8. Cena služby je cena za jedno zvíře na jednu noc, zobrazená jako **/ pet / night**. Klepněte na **„Uložit“**.",
          ],
        },
        { p: "Klient otevře službu, vybere počet zvířat (**„Pets“**), potom datum **„Drop-off“** a **„Pick-up“**. U každého dne se zobrazuje, kolik míst zbývá, například **„8 left“**, a den bez volného místa ukazuje **„Full“**. Celkovou částku systém spočítá jako počet zvířat krát počet nocí a označí **„Total · pay on site“**. Příchod a vyzvednutí jsou ve výchozím nastavení kolem 12:00 nebo v čase, na kterém se majitel s vámi domluví." },
        { img: { ...img("chon-ngay-gui-don-thu-cung"), alt: "Krok pobytu zvířete přes noc s výběrem 1, 2 nebo 3 zvířat a kalendářem příchodu, v němž je každý den 8 volných míst", caption: "Vyberte počet zvířat, potom data." } },
        { p: "Klient vyplní **„About your pet (name, breed, age, food, medicine…)“** a klepne na **„Book the stay“**. V části **„Pet hotel“** zobrazení **„On this day“** ukazuje, která zvířata dnes **„Arriving“**, která **„Staying“** a která **„Going home“**." },
        { img: { ...img("trang-chu-website-khach-san-thu-cung"), alt: "Úvodní stránka Cozy Tails Pet Hotel s nadpisem o tom, že vaše zvíře má prázdniny také, když cestujete, a tlačítkem pro rezervaci pokoje", caption: "Šablona Cozy Tails Pet Hotel." } },
        { note: "Kolem hlavních svátků majitelé rezervují pobyty velmi brzy. Připomeňte jim na úvodní stránce nebo na sociálních sítích, ať si rezervují včas, a zvažte zvýšení počtu zvířat na noc, pokud máte další lidi, kteří se o ně postarají.", kind: "tip", title: "Hlavní sezóna" },
      ],
    },
    {
      id: "vycvik-psu-a-udrzeni-klientu",
      title: "Výcvik psů a udržení klientů",
      blocks: [
        { p: "Šablona **Good Boy** má skupinové kurzy (škola pro štěňata, základní poslušnost, agility) a individuální výcvik (individuální lekce za 600 000 VND, konzultace k chování za 900 000 VND). Pokud vaše skupinové kurzy běží podle pevného rozvrhu, zapněte **„Group classes“** a omezte počet míst, jak vysvětluje návod k [webu pro posilovny a jógu](lesson:web-gym-yoga)." },
        { img: { ...img("trang-chu-website-huan-luyen-cho"), alt: "Úvodní stránka Good Boy Dog School s nadpisem o šťastných psech a šťastných majitelích a oranžovým tlačítkem pro rezervaci kurzu", caption: "Šablona Good Boy pro psí výcvikové školy." } },
        {
          ul: [
            "**Věrnostní karta**: po 10 koupelích je další zdarma.",
            "**Obchod**: prodávejte krmivo, šampon a hračky přímo na webu. Obchod se zobrazí, až když přidáte produkty.",
            "**Dárkový poukaz** na balíček 5 koupelí pro vaše stálé klienty.",
            "Připomínací e-maily před každou schůzkou znamenají, že méně klientů zapomene přijít.",
          ],
        },
        { p: "Jak nastavit věrnostní karty, obchod a dárkové poukazy, vysvětluje návod k [funkcím šablony webu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Zprovozněte online rezervaci pro své chovatelské služby",
    lead: "Zabere to asi 30 minut.",
    supplies: ["Ceník rozdělený podle váhy", "Počet zvířat, která můžete přes noc ubytovat", "Skutečné fotografie zvířat, o která jste se starali"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "Vyberte šablonu, která odpovídá vašemu podnikání: salon, veterina, hotel pro zvířata nebo výcvik psů, a klepněte na Use this template." },
      { name: "Upravte ceník", text: "Rozdělte ceny podle váhy a plemene a nastavte pro každou službu správnou délku." },
      { name: "Přidejte personál", text: "Přejděte do části Personál a přidejte své groomery nebo veterináře s fotografií a směnami." },
      { name: "Zapněte Pet hotel", text: "Pokud přijímáte pobyty přes noc: přejděte do Nastavení, Booking & policies, Extra features. Zaškrtněte Stay a zadejte počet zvířat na noc." },
      { name: "Změňte fotografie", text: "Použijte skutečné fotografie zvířat po koupeli nebo střihu." },
      { name: "Vyzkoušejte testovací rezervaci", text: "Z jiného telefonu zarezervujte jednu koupel a jeden 2noční pobyt." },
    ],
  },
  faq: [
    { q: "Je web pro psí salon zdarma?", a: "Ano. Web, rezervace i pobyty přes noc jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Jak se účtují pobyty přes noc?", a: "Cena služby platí za jedno zvíře na jednu noc. Celkovou částku, počet zvířat krát počet nocí, systém spočítá klientovi a platí se na místě." },
    { q: "Mohu skončit s víc zvířaty, než mám kotců?", a: "Ne. Když noc dosáhne počtu zvířat, který jste nastavili, zobrazí se jako plná a klienti ji nemohou vybrat." },
    { q: "Může klient ubytovat dvě zvířata najednou?", a: "Ano. Klient vybere počet zvířat, pokud má každá noc pobytu dost volných míst." },
    { q: "Jak zjistím, co zvíře žere nebo na co je alergické?", a: "Majitel to napíše při rezervaci do pole About your pet: jméno, plemeno, věk, krmení a léky. Přečtete si to ještě před příchodem zvířete." },
    { q: "Která šablona se hodí pro veterinární kliniku?", a: "Šablona Kind Paws Vet se skupinami pro prohlídky, očkování a léčbu. Klienti si při rezervaci vyberou veterináře." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
