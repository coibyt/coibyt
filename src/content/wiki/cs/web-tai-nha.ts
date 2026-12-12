import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tai-nha/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-uklid-domacnosti-a-opravy-u-zakaznika",
  lesson: "web-tai-nha",
  category: "website",
  title: "Web pro úklid domácností a opravy u zákazníka doma: klienti zadají adresu a rezervují si čas, kdy k nim přijedete",
  metaTitle: "Web pro úklid domácností a opravy s online rezervací",
  metaDescription:
    "Jak ze šablony vytvořit web pro úklid domácností nebo domácí opravy: klienti zadají adresu a vyberou čas příjezdu a vy dostanete navigaci ke každé zakázce.",
  keyword: "web pro úklid domácností",
  keywords: [
    "web pro opravy v domácnosti s rezervací",
    "online rezervace čištění klimatizace",
    "web pro údržbáře",
    "software pro úklidovou firmu",
    "objednání technika domů",
    "web pro čištění sedacích souprav",
  ],
  excerpt: "Dvě šablony pro služby u klienta doma: Sparkle Home Cleaning (úklid, čištění sedacích souprav) a CoolFix Home (klimatizace, instalatérství a elektřina). Klienti při rezervaci zadají adresu a vy vidíte každou návštěvu u zákazníka s tlačítkem Directions.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-don-dep-nha-sparkle-home", 1200, 675),
    alt: "Úvodní stránka webu Sparkle Home Cleaning na notebooku s nadpisem o návratu do svěžího domova, uklízečkou s vysavačem a tlačítkem pro rezervaci",
  },
  takeaways: [
    "K dispozici jsou šablony pro **úklid, generální úklid a čištění sedacích souprav** (Sparkle Home Cleaning) a pro **klimatizace, instalatérství a elektřinu** (CoolFix Home).",
    "U každé služby prováděné u klienta zaškrtněte **„At home“**. Při rezervaci klient nejdřív napíše **„Your address“**, potom zvolí datum a čas.",
    "Klienti vybírají **„Arrival time“**, ne pracovníka. Systém zakázku přidělí tomu, kdo je v daný čas volný.",
    "V seznamu **„Home visits (next 14 days)“** vidíte jméno, telefon a adresu každého klienta a tlačítko **„Directions“**, které otevře Mapy Google.",
    "Čas na cestu se nepočítá automaticky. Přidejte ho do pole **„Čas na úklid poté (minuty)“** a uveďte na webu oblast, kterou pokrýváte.",
  ],
  intro: [
    "Lidé, kteří si objednávají uklízečku nebo technika klimatizací, se ptají na tři věci: kolik to stojí, kdy můžete přijet a jestli pokrýváte jejich oblast. Web pro úklid domácností odpoví na všechny tři v klientově telefonu: jasné ceny, skutečné volné časy a políčko pro adresu v rezervaci. Trávíte méně času telefonáty, sháněním adres a zapisováním zakázek do bloku.",
    "Tento návod používá dvě šablony z Ho Či Minova Města z knihovny [šablon webu](/website) VaraaAi: Sparkle Home Cleaning a CoolFix Home Technicians. Ceny v šablonách jsou ukázkové, uvedené ve VND, takže je nahraďte svými. Pokud ještě nemáte web, přečtěte si nejdřív návod [jak vybrat bezplatnou šablonu webu](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "vyberte-sablonu-pro-svuj-druh-prace",
      title: "Vyberte šablonu pro svůj druh práce",
      blocks: [
        {
          table: {
            head: ["Šablona", "Vhodná pro", "Obsažené skupiny služeb"],
            rows: [
              ["Sparkle Home Cleaning", "Úklid po hodinách, generální úklid, čištění sedacích souprav a koberců", "Pravidelný úklid; Generální úklid; Sedačky a koberce"],
              ["CoolFix Home", "Techniky klimatizací, instalatéry a opraváře spotřebičů", "Klimatizace; Instalatérství a elektřina"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-don-dep-nha"), alt: "Úvodní stránka Sparkle Home Cleaning na telefonu s velkým nadpisem o čistém, svěžím domově a zeleným tlačítkem pro rezervaci", caption: "Šablona Sparkle Home Cleaning." } },
        { img: { ...img("trang-chu-website-sua-may-lanh"), alt: "Úvodní stránka CoolFix Home Technicians s technikem v modré uniformě, který čistí nástěnnou klimatizaci", caption: "Šablona CoolFix Home pro techniky." } },
        { p: "Obě šablony obsahují úvodní stránku, ceník, akční nabídky, obchod a rezervace, k tomu tři členy týmu a šest produktů (čisticí prostředky a utěrky z mikrovlákna u Sparkle, filtry do klimatizací, LED žárovky a vodní filtry u CoolFix). Nahraďte je tím, co skutečně prodáváte, nebo všechny produkty odstraňte a obchod z menu zmizí." },
      ],
    },
    {
      id: "ceny-za-hodinu-nebo-za-zakazku",
      title: "Ceny: za hodinu nebo za zakázku",
      blocks: [
        { p: "Úklid se dobře prodává po hodinách, protože klient hned zná cenu. Sparkle nabízí 2hodinový úklid (300 000 VND, 120 min), 3hodinový úklid (420 000 VND), praní a skládání prádla (150 000 VND), generální úklid (1 200 000 VND, 300 min), úklid při stěhování (1 600 000 VND) a čištění sedačky (600 000 VND)." },
        { img: { ...img("bang-gia-don-nha-theo-gio"), alt: "Ceník pravidelného úklidu na telefonu: 2hodinový úklid 300 000 VND, 3hodinový úklid 420 000 VND, praní a skládání prádla 150 000 VND", caption: "Úklid prodávaný po hodinách, u každého tlačítko Book." } },
        { p: "Technici prodávají za zakázku. CoolFix uvádí čištění klimatizace za 200 000 VND na 60 minut, doplnění plynu s kontrolou za 350 000 VND, opravu u zákazníka doma za 250 000 VND a instalaci ohřívače vody za 400 000 VND." },
        { img: { ...img("bang-gia-ve-sinh-sua-may-lanh"), alt: "Ceny CoolFix za práce na klimatizacích: čištění 200 000 VND, doplnění plynu s kontrolou 350 000 VND, oprava u zákazníka doma 250 000 VND", caption: "Práce na klimatizacích oceněné za zakázku." } },
        {
          ul: [
            "U oprav je cena na webu za výjezd a práci. V popisu uveďte, že díly se platí zvlášť.",
            "Nastavte **dobu trvání** tak, aby pokryla nejtěžší případ, jinak váš tým bude na další zakázku chodit pozdě.",
            "Pokud se domácnosti velikostí hodně liší, vytvořte samostatné služby: malý byt, dům, velký dům.",
          ],
        },
      ],
    },
    {
      id: "jak-klienti-rezervuji-a-zadavaji-adresu",
      title: "Jak klienti rezervují a zadávají adresu",
      blocks: [
        { p: "Klient klepne na **„Book“** u služby. Stránka rezervace u klienta doma se od běžné liší ve dvou věcech: adresa je na prvním místě a nevybírá se pracovník." },
        {
          ol: [
            "**„Your address“**: ulice, číslo, PSČ, město. Nápověda pod polem říká, že v případě potřeby je třeba přidat patro nebo kód ke dveřím. Musí mít 5 až 300 znaků.",
            "**„Date“**: **„Dnes“**, **„Tomorrow“** nebo libovolný den v následujících 21 dnech. Plný den zobrazí zprávu, že má klient zvolit jiný.",
            "**„Arrival time“**: jedno tlačítko pro každý volný čas. Pokud jsou v 9:00 volní dva pracovníci, zobrazí se stále jen jedno tlačítko 9:00.",
          ],
        },
        { img: { ...img("nhap-dia-chi-dat-lich-tai-nha"), alt: "Rezervace 2hodinového úklidu s vyplněným polem adresy a pod ním částmi s datem a časem příjezdu", caption: "Adresa je před datem a časem." } },
        { img: { ...img("chon-gio-tho-den-tong-tien"), alt: "Výběr času příjezdu s vybraným dnem Tomorrow a mřížkou časů od 07:00 po 15 minutách", caption: "Klient vybere, kdy technik přijede." } },
        { p: "Po výběru času se zobrazí pole **„Note (optional)“**. Sem klient napíše „v ložnici teče klimatizace“, „máme psa“ nebo „parkujte v suterénu“. Klienti, kteří nejsou přihlášení, vyplní **„Your details“**: jméno, e-mail, telefon a heslo, a zároveň se jim vytvoří účet VaraaAi, aby mohli rezervaci zobrazit a zrušit." },
        { img: { ...img("ghi-chu-thong-tin-khach-dat-tai-nha"), alt: "Pole pro poznámku s popisem protékající klimatizace v ložnici a pod ním pole se jménem, e-mailem, telefonem a heslem", caption: "Dobrá poznámka znamená, že technik přiveze správné nářadí." } },
        { p: "Dole je **„Total · pay when the job is done“** a tlačítko **„Book a home visit“**. U návštěv u zákazníka doma se online záloha nevybírá." },
        { note: "Ukázkové šablony nepřijímají skutečné rezervace. Můžete proklikat až ke kroku s časem, abyste viděli, co vidí klienti, ale rezervace dostanete až na vlastním webu.", kind: "info", title: "Vyzkoušení ukázky" },
      ],
    },
    {
      id: "nastaveni-majitele-zapnete-at-home-a-sledujte-navstevy-s-adr",
      title: "Nastavení majitele: zapněte At home a sledujte návštěvy s adresami",
      blocks: [
        {
          ol: [
            "Vytvořte služby jako obvykle v části **„Služby“**.",
            "V menu nástěnky otevřete **„At-home services“**. Pokud tam není, přejděte do **„Nastavení“**, otevřete **„Booking & policies“**, najděte **„Extra features“** a zapněte **„At-home services“**.",
            "U každé služby prováděné u klienta zaškrtněte **„At home“**. Uloží se hned po zaškrtnutí.",
          ],
        },
        { p: "Podnik může kombinovat obojí: nehtový salon může zaškrtnout At home jen u „Nehty u zákazníka doma“ a všechny ostatní služby se rezervují jako dřív s výběrem pracovníka." },
        { p: "Jakmile přicházejí rezervace, stránka ukazuje **„Home visits (next 14 days)“**: čas, jméno a telefon klienta, službu, přiděleného pracovníka a adresu s tlačítkem **„Directions“** do Map Google. Adresa je napsaná také na začátku poznámky k rezervaci, takže ji vidíte i v běžném kalendáři." },
        { note: "Systém nekontroluje, kde klient bydlí, a nepřidává čas na cestu. Oblasti, které pokrýváte, uveďte na úvodní stránce a v popisech služeb a pokud je adresa příliš daleko, zavolejte klientovi.", kind: "warn", title: "Oblast působení" },
      ],
    },
    {
      id: "cas-na-cestu-smeny-a-stali-klienti",
      title: "Čas na cestu, směny a stálí klienti",
      blocks: [
        { p: "Volné časy se řídí směnami jednotlivých členů týmu. Chcete-li nechat čas na cestu, otevřete službu a zadejte minuty do pole **„Čas na úklid poté (minuty)“**, například 30. Klienti stále vidí 60 minut, ale pracovník zůstane blokovaný o 30 minut déle." },
        {
          ul: [
            "Nabídněte **věrnostní kartu** pro pravidelný úklid, například desátý úklid zdarma.",
            "Uspořádejte letní **akční nabídku** na čištění klimatizací s odpočítáváním času, nebo **slevový kód** pro dřívější klienty.",
            "Prodávejte **dárkové poukazy** na generální úklid jako dárek k nastěhování.",
          ],
        },
        { p: "Jak je nastavit, najdete v návodu [Funkce šablony webu](lesson:web-tinh-nang). Pokud klienti přinášejí práci k vám, přečtěte si návod k [webu pro autoservis a myčku](lesson:web-sua-xe)." },
      ],
    },
  ],
  howTo: {
    title: "Zprovozněte online rezervaci pro návštěvy u zákazníka doma",
    lead: "Zabere to asi 30 minut.",
    supplies: ["Váš ceník", "Oblasti, které pokrýváte", "Směny jednotlivých pracovníků"],
    steps: [
      { name: "Vytvořte web", text: "Vyberte Sparkle Home Cleaning nebo CoolFix Home a klepněte na Use this template." },
      { name: "Upravte ceny", text: "Změňte názvy, ceny a doby trvání podle své práce a uveďte, kdy se díly platí zvlášť." },
      { name: "Zapněte At home", text: "Otevřete At-home services a zaškrtněte At home u každé služby prováděné u klienta." },
      { name: "Přidejte čas na cestu", text: "U každé služby zadejte minuty na cestu do pole Čas na úklid poté." },
      { name: "Přidejte svůj tým", text: "Přidejte pracovníky s fotografiemi a skutečnými směnami." },
      { name: "Vyzkoušejte to", text: "Otevřete službu v telefonu a zkontrolujte, že je tam pole pro adresu." },
    ],
  },
  faq: [
    { q: "Je web pro služby u zákazníka doma zdarma?", a: "Ano. Web i rezervace služeb u zákazníka doma jsou zdarma. Nové weby dostanou 30denní zkušební verzi Pro." },
    { q: "Kde klient zadá adresu?", a: "V poli Your address nahoře na stránce rezervace. Bez něj zůstane tlačítko pro rezervaci vypnuté." },
    { q: "Mohou si klienti vybrat pracovníka?", a: "Ne. Vyberou si čas příjezdu a systém přidělí někoho volného. Kdo pojede, vidíte v seznamu návštěv u zákazníků a v kalendáři." },
    { q: "Mohu omezit oblast, kterou pokrývám?", a: "Automaticky ne. Uveďte oblasti, které pokrýváte, na webu a pokud je adresa příliš daleko, zavolejte klientovi." },
    { q: "Jak klienti platí?", a: "Po dokončení práce. Říká to stránka rezervace a online záloha se nevybírá." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-sua-xe", "web-tri-lieu"],
};

export default article;
