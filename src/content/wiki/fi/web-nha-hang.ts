import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nha-hang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "ravintolan-ja-kahvilan-verkkosivut-poytavarauksella",
  lesson: "web-nha-hang",
  category: "website",
  title: "Ravintolan, kahvilan ja karaokebaarin verkkosivut: pöytävaraus seurueen koon mukaan, menut, huoneet ja juhlapaketit",
  metaTitle: "Ravintolan ja kahvilan verkkosivut pöytävarauksella",
  metaDescription:
    "Näin teet ravintolan, kahvilan tai karaokebaarin verkkosivut valmiista pohjasta: pöytävaraus seurueen koon ja ajan mukaan, isot seurueet pyyntönä ja huoneet.",
  keyword: "ravintolan verkkosivut",
  keywords: [
    "ravintolan pöytävaraus verkossa",
    "kahvilan verkkosivut",
    "karaokehuoneen varaus verkossa",
    "ilmainen pöytävarausjärjestelmä",
    "ravintolan verkkosivupohja",
    "pöytävaraukset omilta verkkosivuilta",
  ],
  excerpt: "Olive & Ember Bistro -pohja ravintoloille ja kahviloille sekä Echo Lounge -pohja karaokebaareille. Näin asetat pöytätyypit, asiakkaiden enimmäismäärän samaan aikaan, isot seurueet, jotka vahvistat itse, maistelumenun, karaokehuoneet ja synttäripaketit.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-nha-hang-olive-ember-bistro", 1200, 675),
    alt: "Olive and Ember Bistro -ravintolan verkkosivujen etusivu tietokoneella: lämmin ruskea sävy, ruokakuvia ja pöytävarauksen painike",
  },
  takeaways: [
    "**Olive & Ember Bistro** -pohja sopii ravintoloille, bistroille ja kahviloille. **Echo Lounge Karaoke** -pohja sopii karaokebaareille, loungeille ja baareille.",
    "Asiakas **varaa pöydän seurueen koon mukaan**: hän valitsee pöytätyypin, henkilömäärän, päivän ja vapaan ajan. Ajat ovat 30 minuutin välein aukioloaikojen sisällä.",
    "Jokaisella pöytätyypillä on **asiakkaiden enimmäismäärä samaan aikaan** ja **suurin suoraan netissä varattava seurue**. Isommat seurueet lähettävät pyynnön, jonka sinä vahvistat.",
    "Pidä pöytävarauksen **hintana 0**. Maistelumenulle tai juhlapaketille kannattaa laittaa hinta, jolloin asiakas näkee kokonaissumman ennen varausta.",
    "Karaokepohjassa on hinnasto **huoneille tunneittain** ja **synttäripaketeille**, ja huoneen varaaminen toimii kuten tavallinen ajanvaraus.",
  ],
  intro: [
    "Kun lähdetään illalliselle tai tavataan kavereita isommalla porukalla, halutaan olla varmoja pöydästä ennen kuin lähdetään kotoa. Jos ravintolaan soittaa ruuhka-aikaan eikä kukaan vastaa, asiakas valitsee toisen paikan. Ravintolan verkkosivut, joilla on pöytävaraus verkossa, ottavat varauksia vastaan silloinkin, kun keittiössä on kiireisintä, ja kertovat etukäteen, montako asiakasta illaksi on tulossa.",
    "Tässä artikkelissa käytämme kahta pohjaa VaraaAin [mallisivustojen](/website) kirjastosta: Hanoissa toimivaa Olive & Ember Bistroa ja Ho Chi Minh Cityssä toimivaa Echo Lounge Karaokea. Demojen hinnat ovat Vietnamin dongeina (VND), joten vaihda ne omiin hintoihisi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-nha-hang",
      title: "Valitse pohja: ravintola, kahvila vai karaoke",
      blocks: [
        { p: "**Olive & Ember Bistro** -pohjassa on lämminhenkinen etusivu, iso otsikko, **”Varaa”**-painike ja aukioloajat heti sivun yläosassa. Pohja sopii myös kahvilalle, perheravintolalle tai grilli- ja hot pot -ravintolalle. Vaihda vain kuvat, tekstit ja pöytätyypit." },
        { img: { ...img("trang-chu-website-nha-hang"), alt: "Olive and Ember Bistro -ravintolan etusivu puhelimessa: otsikko kauden ruoista ja lämpimistä illoista sekä pöytävarauksen painike", caption: "Olive & Ember Bistro -pohja ravintoloille ja kahviloille." } },
        { p: "**Echo Lounge Karaoke** -pohjassa on tumma tausta, neoninpinkit korostukset ja painike huoneen varaamiseen. Se sopii karaokebaarille, loungelle, cocktailbaarille ja paikalle, jossa on elävää musiikkia." },
        { img: { ...img("trang-chu-website-karaoke"), alt: "Echo Lounge -karaokebaarin etusivu: tumma tausta, iso otsikko siitä, että tänä iltana sinä olet laulaja, ja pinkki huoneen varauspainike", caption: "Echo Lounge Karaoke -pohja." } },
      ],
    },
    {
      id: "loai-ban",
      title: "Pöytätyypit: jokainen on oma pöytävarauspalvelunsa",
      blocks: [
        { p: "Ravintolapohjan **Pöytävaraukset**-ryhmässä on kolme pöytätyyppiä. Jokainen on palvelu, jossa **pöytävaraus** on päällä, ja jokaisella on kolme tärkeää lukua:" },
        {
          table: {
            head: ["Pöytätyyppi", "Asiakkaita enintään samaan aikaan", "Suurin netissä varattava seurue", "Pöytä varattuna"],
            rows: [
              ["Pöytä 2 - 4 hengelle", "40", "4", "120 min"],
              ["Iso pöytä (5 - 10 henkeä)", "20", "10", "150 min"],
              ["Kattoterassin pöytä", "16", "6", "120 min"],
            ],
          },
        },
        { img: { ...img("chon-loai-ban-dat-ban-online"), alt: "Ravintolan varaussivu, jonka pöytävarausryhmässä ovat pöytä 2 - 4 hengelle, iso pöytä 5 - 10 hengelle ja kattoterassin pöytä, kaikki ilmaisia, ja varauspainike", caption: "Asiakas valitsee ensin pöytätyypin." } },
        {
          ul: [
            "**Asiakkaita enintään samaan aikaan**: kuinka monta asiakasta tämä pöytätyyppi ottaa yhteensä samalle ajalle. Jos kattoterassilla on 16 paikkaa, kirjoita 16.",
            "**Suurin suoraan netissä varattava seurue**: tätä suurempi seurue ei voi varata suoraan, vaan lähettää pyynnön.",
            "**Pöytä varattuna**: kuinka pitkän ajan kuluttua pöytä vapautuu seuraaville asiakkaille. Tämä on palvelun kesto.",
          ],
        },
        { p: "Luvut asetetaan hallintasivun kohdassa **Pöytävaraukset**. Jos et näe sitä valikossa, mene kohtaan **Asetukset**, osioon **Varaukset ja ehdot** ja kohtaan **Lisätoiminnot**, ja ota **Pöytävaraukset** käyttöön." },
        { note: "Pidä pöytävarauksen hintana 0, jos et peri maksua etukäteen. Asiakas varaa paljon helpommin, kun näkee, että pöydän varaaminen on ilmaista.", kind: "tip", title: "Ilmainen pöytävaraus" },
      ],
    },
    {
      id: "khach-dat-ban",
      title: "Miten asiakas varaa pöydän",
      blocks: [
        { p: "Asiakas valitsee pöytätyypin ja napauttaa **”Jatka”**. Seuraavassa näkymässä on kolme osaa:" },
        {
          ol: [
            "**Henkilöä**: asiakas napauttaa 1, 2, 3, 4 ja niin edelleen aina suurimpaan netissä varattavaan seurueeseen asti. **”Isompi seurue”** -painike on tätä suuremmille ryhmille.",
            "**Päivä**: Tänään, Huomenna tai jokin myöhempi päivä.",
            "**Aika**: ajat, joihin tälle seurueelle vielä mahtuu, 30 minuutin välein aukioloaikojen sisällä. Jo täynnä olevat ajat eivät näy.",
          ],
        },
        { img: { ...img("chon-so-nguoi-ngay-gio-dat-ban"), alt: "Pöydän varausvaihe 2 - 4 hengen pöydälle: valittuna 2 henkilöä, lauantai 12. joulukuuta ja vapaat ajat kello 10.30 - 18.00", caption: "Valitse henkilömäärä, päivä ja sitten aika." } },
        { p: "Lopuksi asiakas kirjoittaa nimensä, sähköpostinsa, puhelinnumeronsa ja lisätiedot, kuten **juhlan aiheen, syöttötuolin tai allergiat**. Samalla hänelle luodaan VaraaAi-tili, jolta hän näkee ja voi perua varauksensa. Vahvistus tulee sähköpostiin heti." },
        { p: "Isompi seurue lähtee **pyyntönä**, ja asiakas näkee ilmoituksen, että ravintola vahvistaa sen pian. Sinä avaat kohdan **Pöytävaraukset**, etsit pyynnön, jonka tila on **Odottaa vahvistusta**, ja napautat **”Vahvista”** tai **”Hylkää”**. Asiakas saa sähköpostin, kun pöytä on vahvistettu." },
        { note: "Kaksi asiakasta voi napauttaa viimeistä vapaata aikaa samalla hetkellä. Jos aika ehti juuri täyttyä, jälkimmäistä pyydetään valitsemaan toinen aika. Et koskaan saa enempää asiakkaita kuin olet asettanut.", kind: "info", title: "Ei ylivarauksia" },
      ],
    },
    {
      id: "thuc-don-su-kien",
      title: "Maistelumenut, tapahtumat ja saapuneiden seuranta",
      blocks: [
        { p: "Pohjan **Menut ja tapahtumat** -ryhmässä on **keittiömestarin maistelumenu**, joka maksaa demossa 1 290 000 VND henkeä kohden: seitsemän ruokalajia, 180 minuuttia ja enintään 12 asiakasta samaan aikaan. Asiakas varaa sen samalla tavalla kuin pöydän ja näkee seurueensa kokonaishinnan ennen vahvistusta." },
        { img: { ...img("thuc-don-nem-thu-va-dat-ban"), alt: "Ravintolan palvelusivu, jossa ovat ilmaiset pöytätyypit ja toisen ryhmän otsikko Menut ja tapahtumat", caption: "Ilmaiset pöydät ja hinnoitellut menut samalla sivulla." } },
        { p: "Voit lisätä tapahtumia samalla tavalla: elävän musiikin illan, viikonlopun brunssin tai pikkujoulumenun. Jokainen tapahtuma on oma pöytävarauspalvelunsa omalla hinnallaan." },
        { p: "Hallintasivun kohdassa **Pöytävaraukset** näet päivän varaukset ja asiakkaiden kokonaismäärän, ja voit merkitä jokaisen varauksen tilaksi **Saapui**, **Ei saapunut** tai **Peruttu**. Jos haluat näyttää ruokalistan etukäteen, lisää annokset **Kauppa**-sivulle, jos myyt noutoruokaa, tai julkaise kuvat ruokalistasta **Uutisissa** ja Facebook-sivullasi." },
      ],
    },
    {
      id: "karaoke",
      title: "Karaoke ja lounge: huoneet tunneittain ja juhlapaketit",
      blocks: [
        { p: "Echo Lounge -pohjassa on kaksi ryhmää. **Karaokehuoneet**: tavallinen huone 2 tunniksi 400 000 VND enintään 6 hengelle, VIP-huone 2 tunniksi 900 000 VND enintään 15 hengelle ja synttäripaketti 2 500 000 VND 180 minuutiksi, johon kuuluvat VIP-huone, kakku ja koristelut. **Lounge ja baari**: lounge-pöydän varaus, cocktailmaistelu ja pöydät akustisiin iltoihin." },
        { img: { ...img("bang-gia-phong-karaoke"), alt: "Karaokehuoneiden hinnasto: tavallinen huone 2 tunniksi 400 000 VND, VIP-huone 2 tunniksi 900 000 VND ja synttäripaketti 2 500 000 VND", caption: "Karaokehuoneiden ja juhlapaketin hinnasto." } },
        { p: "Asiakas valitsee huoneen, päivän ja ajan aivan kuten missä tahansa ajanvarauksessa. Kerro jokaisen huoneen kuvauksessa, montako henkeä sinne mahtuu ja mitä hintaan sisältyy. Synttäripaketin kuvaukseen kannattaa kirjoittaa, mitä paikan päällä on valmiina ja mitä asiakas saa tuoda itse." },
        { p: "Tee **tarjouksia** hiljaisiin aikoihin, kuten arki-iltapäiviin. Jokaisessa tarjouksessa on lähtölaskenta ja oma linkki, jonka voit lähettää vanhoille asiakkaille. Lue lisää artikkelista [mallisivujen toiminnoista](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa ravintolallesi pöytävaraus verkossa",
    lead: "Siihen menee noin 20 minuuttia.",
    supplies: ["Kunkin alueen paikkamäärä", "Aukioloajat", "Kuvia ruoista ja tiloista"],
    steps: [
      { name: "Luo sivut pohjasta", text: "Valitse Olive & Ember Bistro (tai karaokeen Echo Lounge) ja napauta Käytä tätä pohjaa." },
      { name: "Ota pöytävaraukset käyttöön", text: "Mene kohtaan Asetukset, osioon Varaukset ja ehdot ja kohtaan Lisätoiminnot, ja ota Pöytävaraukset käyttöön, jos se ei ole vielä päällä." },
      { name: "Aseta pöytätyypit", text: "Jokainen alue on oma pöytätyyppinsä. Kirjoita asiakkaiden enimmäismäärä samaan aikaan, suurin netissä varattava seurue ja kuinka kauan pöytä on varattuna." },
      { name: "Lisää aukioloajat", text: "Varattavat ajat näkyvät vain aukioloaikojen sisällä, 30 minuutin välein." },
      { name: "Vaihda kuvat ja tekstit", text: "Vaihda ruoka- ja tilakuvat ja kirjoita esittely, jossa mainitset ravintolasi eri alueet." },
      { name: "Tee testivaraus", text: "Varaa pöytä kahdelle toisella puhelimella ja tarkista varaus kohdasta Pöytävaraukset." },
    ],
  },
  faq: [
    { q: "Ovatko ravintolan verkkosivut ilmaiset?", a: "Ovat. Sekä verkkosivut että pöytävaraus verkossa ovat ilmaisia. Uudet sivut saavat 30 päivän Pro-kokeilun." },
    { q: "Entä jos 15 hengen seurue haluaa varata?", a: "Jos seurue on suurempi kuin netissä suoraan varattava enimmäismäärä, asiakas napauttaa ”Isompi seurue” ja lähettää pyynnön. Sinä vahvistat tai hylkäät sen kohdassa Pöytävaraukset." },
    { q: "Voiko ravintolaan tulla ylivarauksia?", a: "Ei. Jokaiselle ajalle otetaan vain niin monta asiakasta, kuin olet pöytätyypille asettanut enimmäismääräksi." },
    { q: "Sopiiko tämä kahvilalle?", a: "Sopii. Käytä Olive & Ember -pohjaa ja nimeä pöytätyypit ja vaihda kuvat kahvilallesi sopiviksi." },
    { q: "Pitääkö asiakkaan maksaa pöytävarauksesta?", a: "Ei, jos jätät hinnaksi 0. Hinnoitellusta menusta tai juhlapaketista asiakas näkee kokonaissumman ennen varausta." },
    { q: "Voiko asiakas perua varauksensa?", a: "Voi. Asiakas saa varatessaan VaraaAi-tilin, jolta hän näkee ja voi perua oman varauksensa." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
