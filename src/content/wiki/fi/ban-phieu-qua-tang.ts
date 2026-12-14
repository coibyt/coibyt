import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ban-phieu-qua-tang/${name}.webp`;
const shot = (name: string) => `/wiki/ban-phieu-qua-tang/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "lahjakortit-kynsisalongissa",
  lesson: "ban-phieu-qua-tang",
  category: "salon",
  title: "Lahjakortit kynsisalongissa: milloin raha on oikeasti sinun?",
  metaTitle: "Lahjakortit kynsisalongissa: 3 sääntöä rahoille",
  metaDescription:
    "Lahjakortit kynsisalongissa tuovat joulukuussa rahaa ja tammikuussa työtä. Kolme sääntöä rahoille, malli seurantavihkoon ja lista siitä, mitä korttiin tulee.",
  keyword: "lahjakortit kynsisalongissa",
  keywords: ["lahjakortti kynsihoitoon", "lahjakortin myynti joulu", "lahjakorttien seuranta", "mitä lahjakorttiin kirjoitetaan", "lahjakortin voimassaolo salonki"],
  excerpt: "Kaksikymmentä lahjakorttia tuo joulukuussa 1 000 euroa ja tammikuussa kaksikymmentä jo maksanutta asiakasta. Kolme sääntöä auttaa molemmissa kuissa.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-ban-phieu-qua-tang"),
    alt: "Piirroskuva kynsisalongista: vasemmalla omistaja ojentaa asiakkaalle kullanvärisen lahjakuoren, oikealla hän istuu laskupinon ääressä",
  },
  takeaways: [
    "Myyty lahjakortti on **hoito, jonka olet asiakkaalle velkaa**. Raha ei ole vielä sinun.",
    "**Pidä lahjakorttien rahat erillään** ja käytä ne vasta, kun työ on tehty.",
    "Anna joka kortille **oma numero** ja kirjaa, paljonko siinä on jäljellä.",
    "Kirjoita korttiin **viimeinen käyttöpäivä** ja **numero ajanvaraukseen**.",
    "Kortin käyttäjä on usein uusi asiakas. Tarjoa hänelle heti seuraavaa aikaa.",
  ],
  intro: [
    "Lahjakortit kynsisalongissa tuntuvat vuoden helpoimmalta myynniltä. Asiakas maksaa, vie kuoren kotiin, eikä kenenkään tarvitse vielä tarttua viilaan. Työ tulee myöhemmin, ja silloin rahat on voitu jo käyttää.",
    "Tämä artikkeli kuuluu videoon ”Lahjakortit: raha on tilillä, saako sen käyttää?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna on keksitty hahmo ja luvut ovat esimerkkejä. Seurantavihkon malli, viikon tarkistuslasku ja valmiit lauseet on lisätty tähän.",
  ],
  sections: [
    {
      id: "hannan-kaksikymmenta-korttia",
      title: "Hannan kaksikymmentä korttia",
      blocks: [
        { p: "Juuri ennen joulua asiakas kysyy: ”Voinko ostaa äidille kynsihoidon lahjaksi?” Hanna kirjoittaa käsin 50 euron kortin. Muutkin näkevät sen ja haluavat samanlaisen. Kuukauden aikana kortteja menee 20." },
        { img: { src: shot("20-tam-10-trieu"), w: 900, h: 980, alt: "Videon kuva: 20 korttia on 1 000 €, kaikki meni tarvikkeisiin, merkitty esimerkiksi", caption: "20 × 50 € = 1 000 €, käytetty ennen ensimmäistäkään hoitoa." } },
        { p: "Hanna ostaa tarvikkeita koko summalla. Tammikuussa kaikki 20 tulevat yhtä aikaa. Tekijät työskentelevät koko päivän, mutta uutta rahaa ei tule. Jos yksi käynti kestää 90 minuuttia, työtä on 30 tuntia. Palkat, vuokra ja tarvikkeet maksetaan silti." },
        { p: "Korttien myyminen ei ollut virhe. Hanna vain käytti tammikuun rahat joulukuussa." },
      ],
    },
    {
      id: "kortti-on-velka",
      title: "Myyty kortti on velka asiakkaalle",
      blocks: [
        { img: { src: shot("phieu-la-tiem-dang-no"), w: 900, h: 980, alt: "Videon kuva: myyty lahjakortti on velka asiakkaalle", caption: "Tämän voi kirjoittaa vaikka rahalaatikon kanteen." } },
        { p: "Asiakas antaa 50 euroa, ja olet hänelle velkaa 50 euron hoidon. Kun hoito on tehty, velka on kuitattu ja raha on sinun. Siihen asti vain säilytät sitä." },
        { p: "Yksi lasku viikossa riittää: **käyttämättömät kortit × kortin arvo = raha, jonka pitää olla tallessa**. Jos kortteja on myyty 20 ja käytetty 6, jäljellä on 14. Tallessa pitää silloin olla 700 euroa." },
        {
          table: {
            head: ["Milloin", "Käyttämättä", "Pidä erillään", "Saat käyttää"],
            rows: [
              ["Heti myynnin jälkeen", "20", "1 000 €", "0 €"],
              ["6 asiakkaan jälkeen", "14", "700 €", "300 €"],
              ["15 asiakkaan jälkeen", "5", "250 €", "750 €"],
              ["20 asiakkaan jälkeen", "0", "0 €", "1 000 €"],
            ],
          },
        },
        { note: "Lahjakorttien kirjanpito, arvonlisävero ja voimassaolon säännöt vaihtelevat maittain ja riippuvat myös kortin tyypistä. Kysy Verohallinnosta (vero.fi) tai kirjanpitäjältäsi ennen myynnin aloittamista. Tämä artikkeli kertoo vain, miten rahat kannattaa pitää järjestyksessä.", kind: "warn", title: "Tarkista säännöt ensin" },
      ],
    },
    {
      id: "kolme-saantoa",
      title: "Hannan kolme sääntöä",
      blocks: [
        { h3: "1. Rahat erilleen" },
        { p: "Kirjekuori, laatikko tai toinen tili käy hyvin, kunhan rahat eivät sekoitu lakka- ja vuokrarahoihin. Siirrä päivän päätteeksi käytettyjen korttien summa salongin rahoihin. Jos [jaat tulot jo purkkeihin](lesson:thang-dong-thang-vang), lahjakortit saavat oman purkin." },
        { h3: "2. Joka kortille oma numero" },
        { img: { src: shot("moi-phieu-mot-ma"), w: 900, h: 980, alt: "Videon kuva ”Oma numero”: kortin numero ja jäljellä oleva summa", caption: "Numero estää käyttämästä korttia kahdesti, ja summa estää väärinkäsitykset." } },
        { p: "Aloita numerosta 001 ja kirjoita se samalla kertaa korttiin ja vihkoon. Kun asiakas tulee, etsi numero ennen kuin aloitat työn. Jos hoito maksaa 35 euroa ja kortti on 50 euron arvoinen, kirjaa jäljelle 15 euroa ja kerro se asiakkaalle." },
        {
          table: {
            head: ["Nro", "Myyty", "Arvo", "Viimeinen päivä", "Käytetty", "Jäljellä"],
            rows: [
              ["001", "10.12.", "50 €", "10.12. ensi vuonna", "8.1.", "0 €"],
              ["002", "10.12.", "50 €", "10.12. ensi vuonna", "9.1.", "15 €"],
              ["003", "12.12.", "50 €", "12.12. ensi vuonna", "", "50 €"],
            ],
          },
        },
        { p: "Päivämäärät ja vuoden voimassaolo ovat vain esimerkki siitä, miten vihkoa täytetään." },
        { h3: "3. Selvät tiedot korttiin" },
        { img: { src: shot("ghi-ro-tren-phieu"), w: 900, h: 980, alt: "Videon kuva ”Selvät tiedot kortissa”: viimeinen käyttöpäivä ja numero ajanvaraukseen", caption: "Kortin saaja ei ehkä ole koskaan kuullut salongistasi." } },
        {
          ul: [
            "Salongin nimi, osoite ja puhelinnumero ajanvaraukseen",
            "Kortin numero ja arvo",
            "Viimeinen käyttöpäivä kokonaan kirjoitettuna",
            "”Varaathan ajan etukäteen ja kerrot, että sinulla on lahjakortti.”",
            "Mitä tehdään käyttämättä jääneelle summalle, ja että kalliimmasta hoidosta voi maksaa erotuksen",
          ],
        },
      ],
    },
    {
      id: "jaa-kaynnit",
      title: "Näin kaikki eivät tule samalla viikolla",
      blocks: [
        { p: "Et voi päättää päivää, mutta voit ehdottaa sitä. Kysy ostajalta, milloin äiti yleensä pääsee, ja tarjoa aikaa saman tien. Näet kiireiset viikot etukäteen, eikä kortti unohdu laatikkoon." },
        {
          table: {
            head: ["Tilanne", "Voit sanoa"],
            rows: [
              ["Myyt kortin", "”Kortti on voimassa … asti. Tammikuun alussa on kiirettä, mutta kuun puolivälistä alkaen aikoja on enemmän.”"],
              ["Saaja soittaa", "”Kiva kuulla! Lukisitko minulle kortin numeron?”"],
              ["Hoito maksaa enemmän", "”Nämä kynnet ovat 60 euroa ja korttisi 50, joten maksettavaksi jää 10 euroa. Vai tehdäänkö jotain, mikä menee tasan kortilla?”"],
              ["Kortti on vanhenemassa", "”Korttisi on voimassa enää kuukauden. Keskiviikkoaamu olisi vapaana, sopisiko se?”"],
            ],
          },
        },
        { p: "Katso kalenteria ennen kuin teet lisää kortteja. Jokainen kortti on jo myyty aika, ja kaksikymmentä 90 minuutin käyntiä tarvitsee 30 vapaata tuntia." },
      ],
    },
    {
      id: "uusi-asiakas",
      title: "Kortin tuoja on uusi asiakas",
      blocks: [
        { p: "Asiakkaan äiti käy hoidossa ja varaa heti uuden ajan. Salonki sai uuden asiakkaan ilman mainosta. Se onnistuu vain, jos hän saa yhtä hyvää palvelua kuin paikan päällä maksava. Kysy, mistä hän pitää, kirjoita se muistiin ja ehdota seuraavaa aikaa ennen kuin hän lähtee. Lisää vinkkejä on artikkelissa [miten uusi asiakas saadaan palaamaan](lesson:khach-moi-khong-quay-lai)." },
        { p: "Jos et halua kirjoittaa kortteja käsin, voit [luoda ja lähettää lahjakortteja VaraaAissa](lesson:the-qua-tang-salon). Kortilla on oma koodi, QR-koodi, voimassaolo ja käyttökerrat. Tarkistat koodin, kun asiakas saapuu, ja kirjaat käyttökerran. Järjestelmä laskee käyttökertoja, joten jos myyt kortteja summalla ja sitä saa käyttää osissa, pidä jäljellä olevasta summasta kirjaa vihkossa. Rahat tarvitsevat oman paikkansa joka tapauksessa." },
      ],
    },
  ],
  howTo: {
    title: "Valmistaudu lahjakorttien myyntiin",
    id: "valmistaudu-myyntiin",
    after: "uusi-asiakas",
    lead: "Aloita kolme tai neljä viikkoa ennen juhlaa.",
    supplies: ["Tyhjiä kortteja", "Vihko, jossa on kuusi saraketta", "Kirjekuori, laatikko tai erillinen tili rahoille"],
    steps: [
      { name: "Kysy säännöistä", text: "Soita kirjanpitäjälle tai Verohallintoon: voimassaolo, kirjanpito ja se, milloin arvonlisävero maksetaan." },
      { name: "Päätä arvo ja määrä", text: "Valitse arvo suositun hoidon mukaan ja määrä juhlan jälkeisten vapaiden tuntien mukaan." },
      { name: "Numeroi kortit", text: "Kirjoita numerot kortteihin ja vihkoon ennen kuin myyt ensimmäisen." },
      { name: "Erota rahat joka päivä", text: "Laita ne sivuun samana iltana. Kuun lopussa ne on helposti jo käytetty." },
      { name: "Tarkista kerran viikossa", text: "Käyttämättömät kortit kertaa arvo on sama kuin tallessa oleva raha." },
    ],
  },
  faq: [
    { q: "Onko lahjakortin raha heti salongin tuloa?", a: "Hanna käyttää rahan vasta, kun työ on tehty. Se, milloin myynti kirjataan ja verotetaan, riippuu maasta ja kortin tyypistä. Kysy kirjanpitäjältä tai Verohallinnosta." },
    { q: "Kauanko lahjakortin pitää olla voimassa?", a: "Niin kauan, että saaja ehtii rauhassa varata ajan, ja paikallisten sääntöjen mukaan. Tarkista säännöt ennen kuin painatat kortit." },
    { q: "Mitä teen, jos asiakas hukkaa lahjakortin?", a: "Etsi vihkosta kortin numero tai ostajan nimi. Jos korttia ei ole käytetty, voit antaa uuden numeron ja vetää vanhan yli. Kirjoita tämä käytäntö myös korttiin." },
    { q: "Entä jos koko summaa ei käytetä?", a: "Kirjaa loppusumma vihkoon ja korttiin, niin asiakas voi käyttää sen ensi kerralla. Se, pitääkö erotus maksaa takaisin, riippuu säännöistä. Kerro käytäntö jo myydessäsi." },
  ],
  related: ["the-qua-tang-salon", "thang-dong-thang-vang", "khach-moi-khong-quay-lai", "tach-tien-tiem-tien-nha"],
};

export default article;
