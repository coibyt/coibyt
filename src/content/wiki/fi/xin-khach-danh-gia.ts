import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xin-khach-danh-gia/${name}.webp`;
const shot = (name: string) => `/wiki/xin-khach-danh-gia/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "miten-pyytaa-arvostelu-asiakkaalta",
  lesson: "xin-khach-danh-gia",
  category: "marketing",
  title: "Miten pyytää arvostelu asiakkaalta: oikea hetki, lyhyt lause ja koodi tiskillä",
  metaTitle: "Miten pyytää arvostelu asiakkaalta luontevasti?",
  metaDescription:
    "Miten pyytää arvostelu asiakkaalta ilman noloa oloa? Valitse oikea hetki, sano yksi lyhyt lause ja laita koodi tiskille. Mukana valmiit lauseet ja viesti.",
  keyword: "miten pyytää arvostelu",
  keywords: ["Google-arvostelun pyytäminen", "arvostelupyyntö viesti malli", "QR-koodi arvosteluun", "saako arvostelusta antaa alennusta", "lisää arvosteluja kynsisalongille"],
  excerpt: "Kaikki kehuvat kynsiä lähtiessään, mutta netissä on vain neljä arvostelua. Kolme asiaa, jotka helpottavat pyytämistä, lauseet ujolle tekijälle ja kolme vältettävää keinoa.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-xin-khach-danh-gia"),
    alt: "Piirroskuva kynsisalongista: vasemmalla ujo tekijä seisoo omistajan vieressä, oikealla tyytyväinen asiakas pitää puhelinta",
  },
  takeaways: [
    "Pyydä silloin, kun asiakas **katsoo kynsiään ja hymyilee**.",
    "Käytä **yhtä lyhyttä lausetta**: ”Kirjoittaisitko meille pari sanaa?”",
    "Tee siitä helppoa: **koodi tiskillä** tai linkki viestissä.",
    "**Älä osta, palkitse tai kirjoita arvosteluja itse.** Google ja muut alustat kieltävät palkkiota vastaan annetut arvostelut.",
    "Pyydä **kaikilta samalla tavalla**, kolmelta asiakkaalta päivässä.",
  ],
  intro: [
    "Miten pyytää arvostelu niin, ettei se tunnu kummaltakaan kiusalliselta? Hannan salongissa jokainen asiakas kehuu kynsiään lähtiessään, mutta netissä arvosteluja on vain neljä. Linaa ujostuttaa: ”On noloa pyytää.” Siksi kukaan ei pyydä, eikä uudella asiakkaalla ole juuri mitään luettavaa.",
    "Tämä artikkeli kuuluu videoon ”Näin pyydät asiakkaalta arvostelun luontevasti” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Valmiit lauseet, viesti ja laskelma on lisätty tähän.",
  ],
  sections: [
    {
      id: "tyytyvainen-unohtaa",
      title: "Tyytyväinen asiakas unohtaa, joten muistuta",
      blocks: [
        { p: "Harmistuneella on syy istua alas ja kirjoittaa. Tyytyväinen hakee lapset, laittaa ruokaa ja unohtaa. Näin hyvälläkin salongilla voi olla vain neljä arvostelua." },
        { p: "Sano ujolle tekijälle näin: asiakas kehui sinua jo ääneen. Pyydät häntä vain toistamaan sen paikassa, jossa muutkin näkevät sen. Jos hän ei halua, hymyile ja toivota tervetulleeksi uudestaan." },
        { p: "Se, joka ei ole vielä käynyt teillä, kuulee mielellään jonkun kokemuksen. Osassa [etsi salonkisi Googlesta](lesson:tiem-vang-tim-tren-google) näet, mitä hän löytää." },
      ],
    },
    {
      id: "kolme-asiaa",
      title: "Oikea hetki, lyhyt lause ja helppo tapa",
      blocks: [
        { h3: "Oikea hetki" },
        { p: "On hetki, jolloin asiakas levittää sormensa, kääntelee kättään ja hymyilee. Pyydä silloin. Kun hän jo etsii lompakkoa tai pukee takkia, hetki on mennyt. Jos hän ei hymyile, kysy miksi ja korjaa kynnet ensin." },
        { h3: "Lyhyt lause" },
        { img: { src: shot("noi-ngan"), w: 900, h: 980, alt: "Videon kuva ”Sano lyhyesti”, Lina sanoo: Kirjoittaisitko meille pari sanaa?", caption: "Yksi lause riittää." } },
        { p: "Älä puhu tähdistä. Pyydä asiakasta kirjoittamaan, mitä hän oikeasti ajattelee. Jokainen tekijä voi valita itselleen sopivan lauseen:" },
        {
          table: {
            head: ["Milloin", "Voit sanoa"],
            rows: [
              ["Asiakas ihailee kynsiään", "”Kirjoittaisitko meille pari sanaa? Ihan niin kuin itse ajattelet.”"],
              ["Hän kehui juuri", "”Kiva kuulla! Voisitko kirjoittaa saman nettiin?”"],
              ["Tiskillä", "”Tästä koodista pääset arvosteluihin. Sitten kun ehdit.”"],
              ["Hänellä on kiire", "”Mene vain! Lähetänkö linkin, niin voit katsoa illalla?”"],
              ["Hän ei halua", "”Ei haittaa yhtään. Nähdään kolmen viikon päästä.”"],
            ],
          },
        },
        { h3: "Helppo tapa" },
        { p: "Jos asiakas joutuu etsimään salongin nimellä ja valitsemaan kolmesta samannäköisestä, hän luovuttaa. Laita tiskille koodi, joka avaa arvostelun suoraan." },
        { img: { src: shot("quet-ma-o-quay"), w: 900, h: 980, alt: "Videon kuva ”Tee siitä helppoa: koodi tiskillä”", caption: "Koodi tiskillä, puhelimen ulottuvilla." } },
        { p: "Googlen yritysprofiilissa on kohta arvostelujen pyytämiseen. Siitä saat linkin, jonka voit kopioida. Tee linkistä QR-koodi, tulosta se ja kokeile kahdella puhelimella. Jos käytät VaraaAita, asiakas saa käynnin jälkeen myös sähköpostin, jossa häntä pyydetään arvostelemaan salonki sen omalla sivulla. Voit lisätä myös Google Maps -linkin. Lue lisää: [arvostelut ja Google](lesson:danh-gia-google)." },
        { note: "”Hei, täällä Lina salongista. Kiitos käynnistä tänään! Jos ehdit, kirjoittaisitko meille pari sanaa täällä: (linkki). Jos kynsissä on jotain korjattavaa, kerro, niin hoidan asian.”", kind: "tip", title: "Viesti samalle päivälle" },
        { p: "Lähetä viesti vain niille, jotka ovat antaneet luvan viesteihin, ja vain kerran. Jos vastausta ei tule, anna asian olla." },
      ],
    },
    {
      id: "ala-tee-nain",
      title: "Kolme keinoa, joita kannattaa välttää",
      blocks: [
        { img: { src: shot("ba-viec-dung-lam"), w: 900, h: 980, alt: "Videon kuva ”Älä tee näin”: ostetut arvostelut, asiakas huomaa; lahja tähdistä, voidaan poistaa; itse kirjoitetut, luottamus menee", caption: "Nopeat keinot käyvät kalliiksi." } },
        {
          ul: [
            "**Ostetut arvostelut.** Kaksikymmentä samanlaista kehua yhdessä päivässä näyttää oudolta, ja alusta voi poistaa ne.",
            "**Lahja viidestä tähdestä.** Google ja muut arvostelualustat kieltävät arvostelut, jotka annetaan palkkiota vastaan. Myös kahden euron alennus ”mistä tahansa arvostelusta” on palkkio.",
            "**Itse kirjoitetut** tai sukulaisilta pyydetyt. Jos yksi paljastuu, aitojakin aletaan epäillä.",
          ],
        },
        { p: "Kiitä sanoin ja vastaa jokaiseen arvosteluun. Säästä lahjat muuhun, esimerkiksi asiakkaalle, joka [suosittelee teitä ystävälleen](lesson:khach-gioi-thieu-ban). Se lahja annetaan ystävän tuomisesta, eikä sillä ole mitään tekemistä arvostelun kanssa." },
        { h3: "Pyydä kaikilta samalla tavalla" },
        { p: "Joskus asiakkaalta kysytään ensin, oliko hän tyytyväinen, ja linkki annetaan vain tyytyväisille. Älä tee niin. Hannan salongissa kaikki asiakkaat kuulevat saman lauseen ja saavat saman koodin. Jos joku antaa huonon arvosanan, vastaa rauhallisesti. Ohjeet ovat osassa [yhden tähden arvostelu](lesson:tra-loi-danh-gia-1-sao). Sivu, jolla on yksi moite ja asiallinen vastaus, tuntuu aidolta." },
      ],
    },
    {
      id: "kolme-paivassa",
      title: "Kolme pyyntöä päivässä: mitä siitä kertyy",
      blocks: [
        { p: "Aseta tavoite pyynnöille. Niihin voit itse vaikuttaa, kirjoittamisesta päättää asiakas. Hannan salonki pyytää kolmelta päivässä." },
        { img: { src: shot("30-danh-gia-that"), w: 900, h: 980, alt: "Videon kuva: 3 pyyntöä päivässä, 30 aitoa arvostelua, esimerkki", caption: "Esimerkki: neljästä kolmeenkymmeneen kahdessa kuukaudessa." } },
        { p: "Esimerkissä salongilla on kahden kuukauden päästä 30 aitoa arvostelua. Jos työpäiviä on 26 kuukaudessa, lasku menee näin:" },
        {
          table: {
            head: ["Vaihe", "Esimerkkiluku"],
            rows: [
              ["Pyyntöjä yhteensä", "3 asiakasta × 52 päivää = 156"],
              ["Arvosteluja alussa", "4"],
              ["Arvosteluja kahden kuukauden päästä", "30, eli 26 uutta"],
              ["Toisin sanoen", "Yksi arvostelu kuutta pyyntöä kohti"],
            ],
          },
        },
        { p: "Viisi peräkkäistä asiakasta, jotka eivät kirjoita, on siis aivan tavallista. Kun Lina näkee tämän, hän ei enää ota sitä itseensä. Omat lukusi ovat erilaiset, joten kirjaa joka viikko pyynnöt ja uudet arvostelut." },
        { p: "Jos tekijöitä on kolme, jokainen pyytää yhdeltä asiakkaalta päivässä. Lukekaa viikon lopuksi uudet arvostelut ääneen. Oman nimen kuuleminen piristää ketä tahansa." },
      ],
    },
  ],
  howTo: {
    title: "Aloita tällä viikolla",
    id: "aloita-talla-viikolla",
    after: "kolme-paivassa",
    steps: [
      { name: "Hae linkki", text: "Kopioi salongin arvostelulinkki ja kokeile sitä jonkun toisen puhelimella." },
      { name: "Tulosta koodi", text: "Laita se tiskille ja kirjoita viereen esimerkiksi ”Kerro, mitä pidit”." },
      { name: "Harjoitelkaa yksi lause", text: "Jokainen valitsee oman versionsa ja sanoo sen ääneen pari kertaa ennen avaamista." },
      { name: "Pyydä kolmelta päivässä", text: "Keneltä tahansa, ei vain kehujilta. Merkitse jokainen pyyntö vihkoon." },
      { name: "Vastaa arvosteluihin", text: "Rivi tai kaksi riittää. Mainitse jokin asia juuri siitä käynnistä." },
    ],
  },
  faq: [
    { q: "Milloin arvostelua kannattaa pyytää?", a: "Silloin, kun asiakas katsoo valmiita kynsiään ja hymyilee, ennen kuin hän menee maksamaan. Jos hänellä on kiire, tarjoudu lähettämään linkki samana päivänä." },
    { q: "Saako arvostelusta antaa alennusta?", a: "Ei. Google ja muut arvostelualustat kieltävät palkkiota vastaan annetut arvostelut, oli arvosana mikä tahansa. Ne voidaan poistaa, ja muutkin arvostelut menettävät uskottavuutensa." },
    { q: "Pyydänkö vain niiltä, jotka ovat tyytyväisiä?", a: "Et. Pyydä kaikilta samoilla sanoilla ja samalla linkillä. Silloin sivu on totuudenmukainen, ja saat itsekin tietää, mitä voi parantaa." },
    { q: "Miten pyydän arvostelua viestillä?", a: "Kiitä käynnistä, pyydä paria sanaa, lisää linkki ja kehota kertomaan, jos jokin on vialla. Lähetä viesti kerran ja vain asiakkaalle, joka on antanut siihen luvan." },
  ],
  related: ["tra-loi-danh-gia-1-sao", "danh-gia-google", "khach-gioi-thieu-ban", "tiem-vang-tim-tren-google"],
};

export default article;
