import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tai-nha/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "kotisiivouksen-ja-korjauspalvelun-verkkosivut",
  lesson: "web-tai-nha",
  category: "website",
  title: "Kotisiivouksen ja korjauspalvelun verkkosivut: asiakas antaa osoitteensa ja varaa ajan, jolloin tulet paikalle",
  metaTitle: "Kotisiivouksen ja korjauspalvelun verkkosivut ajanvarauksella",
  metaDescription:
    "Näin teet kotisiivouksen tai korjauspalvelun verkkosivut valmiista pohjasta: asiakas antaa osoitteen ja saapumisajan, ja saat reittiohjeet jokaiseen kohteeseen.",
  keyword: "kotisiivouksen verkkosivut",
  keywords: [
    "korjauspalvelun ajanvaraus",
    "ilmalämpöpumpun huolto ajanvaraus",
    "kodin huoltopalvelun verkkosivut",
    "siivousyrityksen ohjelmisto",
    "asentaja kotiin varaus",
    "sohvanpesun verkkosivut",
  ],
  excerpt: "Kaksi pohjaa asiakkaan kotona tehtäviin palveluihin: Sparkle Home Cleaning (siivous, sohvanpesu) ja CoolFix Home (ilmastointi, putki- ja sähkötyöt). Asiakas antaa osoitteen varatessaan, ja näet kotikäynnit reittiohjepainikkeen kanssa.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-don-dep-nha-sparkle-home", 1200, 675),
    alt: "Sparkle Home Cleaning -sivujen etusivu tietokoneella: otsikko puhtaasta kodista, siivooja imuroimassa ja varauspainike",
  },
  takeaways: [
    "Pohjia on **siivoukseen, suursiivoukseen ja sohvanpesuun** (Sparkle Home Cleaning) sekä **ilmastointiin, putki- ja sähkötöihin** (CoolFix Home).",
    "Merkitse **Kotona** jokaiselle palvelulle, joka tehdään asiakkaan luona. Varatessaan asiakas kirjoittaa ensin **Osoitteesi** ja valitsee sitten päivän ja ajan.",
    "Asiakas valitsee **Saapumisaika**, ei tekijää. Järjestelmä antaa työn sille, joka on silloin vapaana.",
    "Listassa **Kotikäynnit (seuraavat 14 päivää)** näet nimen, puhelinnumeron, osoitteen ja **Reittiohjeet**-painikkeen Google Mapsiin.",
    "Matka-aikaa ei lasketa automaattisesti. Lisää se kenttään **Siivousaika jälkeen (minuuttia)** ja kerro palvelualueesi sivuilla.",
  ],
  intro: [
    "Siivoojaa tai ilmastointiasentajaa tilaava asiakas kysyy kolme asiaa: paljonko se maksaa, milloin pääsette ja tuletteko meidän alueelle. Hyvät kotisiivouksen verkkosivut vastaavat kaikkiin puhelimella: selkeät hinnat, oikeat vapaat ajat ja osoitekenttä varauksessa. Sinulta jää pois puhelut, osoitteiden kyseleminen ja töiden kirjaaminen vihkoon.",
    "Käytämme VaraaAin [mallisivustojen](/website) kirjaston kahta Ho Chi Minh Cityn pohjaa: Sparkle Home Cleaning ja CoolFix Home Technicians. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-tai-nha",
      title: "Valitse pohja työn mukaan",
      blocks: [
        {
          table: {
            head: ["Pohja", "Sopii", "Valmiit palveluryhmät"],
            rows: [
              ["Sparkle Home Cleaning", "Tuntisiivous, suursiivous, sohvan- ja matonpesu", "Säännöllinen siivous, Suursiivous, Sohvat & matot"],
              ["CoolFix Home", "Ilmastointi-, putki- ja kodinkoneasentajat", "Ilmastointi, Putki- ja sähkötyöt"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-don-dep-nha"), alt: "Sparkle Home Cleaning -sivujen etusivu puhelimella: iso otsikko puhtaasta kodista ja vihreä varauspainike", caption: "Sparkle Home Cleaning -pohja." } },
        { img: { ...img("trang-chu-website-sua-may-lanh"), alt: "CoolFix Home Technicians -etusivu, jossa sinipukuinen asentaja puhdistaa seinällä olevaa ilmastointilaitetta", caption: "CoolFix Home -pohja asentajille." } },
        { p: "Molemmissa on etusivu, hinnasto, tarjoukset, verkkokauppa ja ajanvaraus sekä kolme työntekijää ja kuusi tuotetta: Sparklella pesuaineita ja mikrokuituliinoja, CoolFixilla suodattimia, LED-lamppuja ja vedensuodattimia. Vaihda tilalle omat tuotteesi tai poista kaikki, jolloin kauppa katoaa valikosta." },
      ],
    },
    {
      id: "bang-gia-tai-nha",
      title: "Hinnat tunneittain tai työn mukaan",
      blocks: [
        { p: "Siivous myy hyvin tuntihinnalla, koska asiakas tietää heti hinnan. Sparklella on 2 tunnin siivous (300 000 VND, 120 min), 3 tunnin siivous (420 000 VND), pyykit ja viikkaus (150 000 VND), suursiivous (1 200 000 VND, 300 min), muuttosiivous (1 600 000 VND) ja sohvanpesu (600 000 VND)." },
        { img: { ...img("bang-gia-don-nha-theo-gio"), alt: "Säännöllisen siivouksen hinnasto puhelimella: 2 tunnin siivous 300 000 VND, 3 tunnin siivous 420 000 VND ja pyykit 150 000 VND", caption: "Siivous tuntihinnalla, jokaisessa Varaa-painike." } },
        { p: "Asentaja hinnoittelee työn mukaan. CoolFixilla ilmastointilaitteen puhdistus maksaa 200 000 VND (60 min), kaasun täyttö ja tarkastus 350 000 VND, korjauskäynti 250 000 VND ja lämminvesivaraajan asennus 400 000 VND." },
        { img: { ...img("bang-gia-ve-sinh-sua-may-lanh"), alt: "CoolFixin ilmastointihinnat: puhdistus 200 000 VND, kaasun täyttö ja tarkastus 350 000 VND, korjaus kotona 250 000 VND", caption: "Ilmastointityöt hinnoiteltu työkohtaisesti." } },
        {
          ul: [
            "Korjauksissa sivun hinta on käynti ja työ. Kerro kuvauksessa, että osat laskutetaan erikseen.",
            "Aseta **kesto** vaikeimman tapauksen mukaan, ettei seuraava käynti myöhästy.",
            "Jos kodit ovat hyvin eri kokoisia, tee erilliset palvelut: yksiö, rivitalo, omakotitalo.",
          ],
        },
      ],
    },
    {
      id: "khach-nhap-dia-chi",
      title: "Näin asiakas varaa ja antaa osoitteen",
      blocks: [
        { p: "Asiakas painaa palvelun vieressä **Varaa**. Kotikäynnin varaussivu eroaa tavallisesta kahdella tavalla: osoite kysytään ensin, eikä tekijää valita." },
        {
          ol: [
            "**Osoitteesi**: katuosoite, postinumero ja kaupunki. Ohje kehottaa lisäämään kerroksen tai ovikoodin. Osoitteessa on oltava 5–300 merkkiä.",
            "**Päivä**: **Tänään**, **Huomenna** tai mikä tahansa päivä seuraavien 21 päivän ajalta. Täydestä päivästä tulee ilmoitus, että valitse toinen päivä.",
            "**Saapumisaika**: yksi painike jokaista vapaata aikaa kohden. Vaikka kaksi tekijää olisi vapaana kello 9, painikkeita on yksi.",
          ],
        },
        { img: { ...img("nhap-dia-chi-dat-lich-tai-nha"), alt: "Kahden tunnin siivouksen varaus, jossa osoitekenttä on täytetty ja sen alla päivän ja saapumisajan valinta", caption: "Osoite ennen päivää ja aikaa." } },
        { img: { ...img("chon-gio-tho-den-tong-tien"), alt: "Saapumisajan valinta: huominen päivä valittuna ja aikaruudukko kello 07.00 alkaen vartin välein", caption: "Asiakas valitsee, milloin asentaja saapuu." } },
        { p: "Kun aika on valittu, esiin tulee **Lisätiedot (vapaaehtoinen)**. Siihen asiakas kirjoittaa esimerkiksi “makuuhuoneen laite vuotaa” tai “meillä on koira”. Kirjautumaton asiakas täyttää **Tietosi**: nimen, sähköpostin, puhelimen ja salasanan, ja VaraaAi-tili luodaan samalla, jotta hän näkee ja voi perua varauksen." },
        { img: { ...img("ghi-chu-thong-tin-khach-dat-tai-nha"), alt: "Lisätiedot-kenttä, jossa kerrotaan vuotavasta ilmastointilaitteesta, ja alla nimi, sähköposti, puhelin ja salasana", caption: "Hyvä lisätieto tarkoittaa oikeat työkalut mukaan." } },
        { p: "Lopussa on **Yhteensä · maksu työn jälkeen** ja painike **Varaa kotikäynti**. Kotikäynneistä ei peritä ennakkomaksua verkossa." },
        { note: "Esittelypohjat eivät ota vastaan oikeita varauksia. Voit klikata aikavalintaan asti nähdäksesi, mitä asiakas näkee, mutta varauksia varten tarvitset omat sivut.", kind: "info", title: "Kokeile pohjaa" },
      ],
    },
    {
      id: "chu-cai-dat-tai-nha",
      title: "Yrittäjän asetukset: Kotona päälle ja käynnit osoitteineen",
      blocks: [
        {
          ol: [
            "Luo palvelut tavalliseen tapaan kohdassa **Palvelut**.",
            "Avaa valikosta **Kotikäynnit**. Jos sitä ei ole, mene kohtaan **Asetukset**, avaa **Varaukset ja ehdot**, etsi **Lisätoiminnot** ja ota käyttöön **Kotikäynnit**.",
            "Merkitse **Kotona** jokaiselle palvelulle, joka tehdään asiakkaan luona. Valinta tallentuu heti.",
          ],
        },
        { p: "Samassa yrityksessä voi olla molempia: kynsistudio voi merkitä Kotona vain palvelulle “Kynnet kotona”, ja muut palvelut varataan kuten ennenkin tekijän valinnalla." },
        { p: "Kun varauksia tulee, sivulla näkyy **Kotikäynnit (seuraavat 14 päivää)**: aika, asiakkaan nimi ja puhelin, palvelu, tekijä ja osoite sekä **Reittiohjeet**-painike Google Mapsiin. Osoite kirjoitetaan myös varauksen lisätietojen alkuun, joten se näkyy tavallisessa kalenterissa." },
        { note: "Järjestelmä ei tarkista, missä asiakas asuu, eikä lisää matka-aikaa. Kerro palvelualueesi etusivulla ja palvelukuvauksissa, ja soita asiakkaalle, jos osoite on liian kaukana.", kind: "warn", title: "Palvelualue" },
      ],
    },
    {
      id: "thoi-gian-di-chuyen",
      title: "Matka-aika, työvuorot ja kanta-asiakkaat",
      blocks: [
        { p: "Vapaat ajat tulevat työntekijöiden vuoroista. Jätä aikaa siirtymiselle: avaa palvelu ja kirjoita minuutit kenttään **Siivousaika jälkeen (minuuttia)**, esimerkiksi 30. Asiakas näkee yhä 60 minuuttia, mutta tekijä pysyy varattuna 30 minuuttia pidempään." },
        {
          ul: [
            "Tarjoa **kanta-asiakaskortti** säännöllisiin siivouksiin, esimerkiksi joka kymmenes ilmaiseksi.",
            "Tee kesällä ilmastointihuollosta **tarjous** lähtölaskennalla tai anna vanhoille asiakkaille **alennuskoodi**.",
            "Myy suursiivouksesta **lahjakortti** tupaantuliaislahjaksi.",
          ],
        },
        { p: "Ohjeet näiden käyttöönottoon löydät artikkelista [mallisivuston toiminnot](lesson:web-tinh-nang). Jos asiakkaat tuovat työn sinulle, lue [autokorjaamon ja autopesulan verkkosivut](lesson:web-sua-xe)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa kotikäyntien ajanvaraus verkossa",
    lead: "Vie noin 30 minuuttia.",
    supplies: ["Hinnasto", "Palvelualueet", "Työntekijöiden vuorot"],
    steps: [
      { name: "Luo sivut", text: "Valitse Sparkle Home Cleaning tai CoolFix Home ja paina Käytä tätä pohjaa." },
      { name: "Muokkaa hinnat", text: "Vaihda nimet, hinnat ja kestot omiksi ja kerro, jos osat laskutetaan erikseen." },
      { name: "Ota Kotona käyttöön", text: "Avaa Kotikäynnit ja merkitse Kotona jokaiselle asiakkaan luona tehtävälle palvelulle." },
      { name: "Lisää matka-aika", text: "Kirjoita siirtymän minuutit jokaisen palvelun kenttään Siivousaika jälkeen." },
      { name: "Lisää tiimi", text: "Lisää työntekijät kuvineen ja oikeine vuoroineen." },
      { name: "Testaa", text: "Avaa palvelu puhelimella ja tarkista, että osoitekenttä näkyy." },
    ],
  },
  faq: [
    { q: "Ovatko kotipalvelun verkkosivut ilmaiset?", a: "Ovat. Sivut ja kotikäyntien varaus ovat ilmaisia. Uudet sivut saavat 30 päivän Pro-kokeilun." },
    { q: "Mihin asiakas kirjoittaa osoitteen?", a: "Kenttään Osoitteesi varaussivun alussa. Ilman osoitetta varauspainike ei toimi." },
    { q: "Voiko asiakas valita tekijän?", a: "Ei. Hän valitsee saapumisajan, ja järjestelmä antaa työn vapaalle tekijälle. Näet tekijän kotikäyntilistassa ja kalenterissa." },
    { q: "Voinko rajata palvelualueen?", a: "Ei automaattisesti. Kerro alueesi sivuilla ja soita asiakkaalle, jos osoite on liian kaukana." },
    { q: "Miten asiakas maksaa?", a: "Kun työ on tehty. Varaussivu kertoo sen, eikä ennakkomaksua peritä." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-sua-xe", "web-tri-lieu"],
};

export default article;
