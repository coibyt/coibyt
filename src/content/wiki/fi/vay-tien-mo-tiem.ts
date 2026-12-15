import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vay-tien-mo-tiem/${name}.webp`;
const shot = (name: string) => `/wiki/vay-tien-mo-tiem/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "laina-salongin-perustamiseen",
  lesson: "vay-tien-mo-tiem",
  category: "salon",
  title: "Laina salongin perustamiseen: laske ensin, paljonko jaksat maksaa kuussa",
  metaTitle: "Laina salongin perustamiseen: paljonko kuussa?",
  metaDescription:
    "Laina salongin perustamiseen lasketaan hiljaisimman kuukauden mukaan. Kolme vaihetta, kahden lainan vertailu ja kysymykset, jotka otat mukaan neuvotteluun.",
  keyword: "laina salongin perustamiseen",
  keywords: ["yrityslaina salongille", "lainan kuukausierä", "paljonko lainaa yritykselle", "lainan kokonaiskustannukset", "mitä kysyä ennen lainaa"],
  excerpt: "Pankista saisi 20 000 euroa. Hanna katsoo hiljaisinta kuukautta, huomaa jaksavansa maksaa noin 400 euroa kuussa ja lainaa 6 000 euroa. Laskut ovat tässä mallina.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-vay-tien-mo-tiem"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä ja neuvoja kannettavan tietokoneen ääressä, oikealla yrittäjä miettii",
  },
  takeaways: [
    "Pankki päättää, paljonko saat lainata. Vain sinä tiedät, **paljonko jaksat maksaa takaisin**.",
    "Laske **hiljaisimman kuukauden** mukaan, sillä erä pitää maksaa silloinkin.",
    "Hanna maksaa enintään kolmasosan siitä, mitä hiljaisimmasta kuukaudesta jää yli. Se on hänen oma rajansa. Valitse itse omasi.",
    "Kysy **koko summa korkoineen ja kuluineen**. Esimerkissä 6 000 euron laina maksaa 6 840 euroa.",
    "Anna talouden ammattilaisen lukea paperit ennen allekirjoitusta.",
  ],
  intro: [
    "Kun haet lainaa salongin perustamiseen, on mukava kuulla: ”Voitte saada kaksikymmentätuhatta.” Hannan rahat eivät aivan riitä toiseen salonkiin, joten hän huokaisee helpotuksesta. Lina ilahtuu vielä enemmän: ”Ota kaikki, niin ei tarvitse murehtia!” Illalla Hanna laskee rauhassa ja päätyy paljon pienempään summaan.",
    "Tämä artikkeli kuuluu videoon ”Laina salongille: paljonko jaksat maksaa kuussa?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä ja summat esimerkkejä. Teksti on yleistä tietoa eikä taloudellista neuvontaa. Lainaehdot vaihtelevat, joten keskustele kirjanpitäjän tai talousneuvojan kanssa ennen allekirjoitusta.",
  ],
  sections: [
    {
      id: "saada-vai-maksaa",
      title: "Paljonko saat lainata ja paljonko jaksat maksaa?",
      blocks: [
        { p: "Lainanantaja katsoo papereita, tuloja ja omaisuutta ja kertoo summan. Hän ei näe, miten hiljaista helmikuussa on, eikä tiedä, että vedenlämmitin on hajoamassa. Ne asiat sinun pitää ottaa itse huomioon." },
        { p: "Varmuuden vuoksi otettu ylimääräinen raha maksaa myös. Siitä menee korkoa, vaikka se vain odottaisi tilillä, ja tilillä odottava raha kuluu helposti. Selvitä siksi ensin, paljonko puuttuu. Artikkelissa [paljonko salongin perustaminen maksaa](lesson:mo-tiem-can-bao-nhieu-tien) Hanna tarvitsee 32 000 euroa ja hänellä on 30 000." },
      ],
    },
    {
      id: "hiljaisin-kuukausi",
      title: "Vaihe 1: katso hiljaisinta kuukautta",
      blocks: [
        { img: { src: shot("thang-vang-nhat"), w: 900, h: 980, alt: "Videon kuva: ”Hiljaisin kuukausi, yli jäi 1 200 €”, merkitty esimerkiksi", caption: "Erä on sama myös hiljaisena kuukautena." } },
        { p: "Joulukuussa lainan lyhentäminen on helppoa. Hanna avaa viime vuoden kirjanpidon ja etsii heikoimman kuukauden. Kun vuokra, palkat ja aineet oli maksettu, vanhasta salongista jäi 1 200 euroa." },
        { p: "Tarvitset omat lukusi kahdeltatoista kuukaudelta. Jos niitä ei ole, aloita nyt: [viisi lukua viikossa](lesson:nam-con-so-moi-tuan) riittää alkuun. Jos elät salongin voitolla, vähennä ensin kotiin menevä osuus." },
      ],
    },
    {
      id: "yksi-kolmasosa",
      title: "Vaihe 2: maksa siitä vain osa",
      blocks: [
        { img: { src: shot("chi-tra-mot-phan-ba"), w: 900, h: 980, alt: "Videon kuva: ”Vain yksi kolmasosa, 400 € kuussa”, merkitty esimerkiksi", caption: "Kolmasosa on raja, jonka Hanna valitsi itselleen." } },
        { p: "Hanna uskaltaa maksaa kolmasosan: 1 200 jaettuna kolmella on 400 euroa kuussa. Loput jäävät rikkoutuneen laitteen, sairastuneen tekijän tai vielä hiljaisemman kuukauden varalle. Kolmasosa on Hannan oma nyrkkisääntö tässä tarinassa eikä mikään virallinen raja. Jos sinulla ei ole puskuria, valitse pienempi osuus." },
        { p: "Kokeile lukua myös huonommalla kuukaudella. Jos ensi vuoden hiljaisimmasta kuukaudesta jää vain 900 euroa, 380 euron erän jälkeen käteen jää 520. Tiukkaa, mutta uutta lainaa ei tarvita." },
      ],
    },
    {
      id: "kysy-koko-summa",
      title: "Vaihe 3: kysy, paljonko maksat yhteensä",
      blocks: [
        { p: "”Vain 380 euroa kuussa” kuulostaa kevyeltä. Kysy seuraavaksi, montako kuukautta maksat ja paljonko siitä tulee yhteensä. Hannan laina näyttää tältä:" },
        { img: { src: shot("khoan-vay-cua-chi-thu"), w: 900, h: 980, alt: "Taulukko Hannan lainasta: laina 6 000 €, ei 20 000 €; kuukausierä 380 €, 18 kuukautta; maksaa yhteensä korkoineen ja kuluineen 6 840 €; esimerkki", caption: "380 × 18 = 6 840 euroa." } },
        { p: "380 × 18 = 6 840 euroa, joten 6 000 euron lainaaminen maksaa 840 euroa. Kun tiedät koko summan, voit vertailla tarjouksia. Tässä vieressä on toinen laina, sekin esimerkki:" },
        {
          table: {
            head: ["", "Laina A (Hannan)", "Laina B (lisäesimerkki)"],
            rows: [
              ["Lainan määrä", "6 000 €", "6 000 €"],
              ["Kuukausierä", "380 €", "290 €"],
              ["Kuukausia", "18", "26"],
              ["Maksat yhteensä", "6 840 €", "7 540 €"],
              ["Lainan hinta", "840 €", "1 540 €"],
            ],
          },
        },
        { p: "Laina B on 90 euroa kevyempi kuussa, mutta lopulta 700 euroa kalliimpi. Se voi silti sopia sinulle, jos hiljaisin kuukautesi kestää enintään 300 euron erän. Muista vain, että maksat kevyemmistä kuukausista 700 euroa." },
        { img: { src: shot("hoi-tong-so-tien"), w: 900, h: 980, alt: "Videon kuva: ”Kysy koko summa: laina ja kulut”", caption: "Kysy samalla kaikista kuluista." } },
      ],
    },
    {
      id: "jos-ottaisi-kaiken",
      title: "Entä jos Hanna olisi ottanut koko 20 000 euroa?",
      blocks: [
        { p: "Lasketaan samassa suhteessa: 20 000 jaettuna 6 000:lla ja kerrottuna 380:llä on noin 1 267 euroa kuussa. Hiljaisimmasta kuukaudesta jää 1 200. Silloin Hanna maksaisi osan erästä omasta pussistaan, vaikka salonki tuotti voittoa. Pidempi laina-aika pienentäisi erää, mutta koko summa kasvaisi." },
        { p: "Kun hän lainaa 6 000 euroa, rahaa on 30 000 + 6 000 = 36 000. Avaamiseen ja kolmeen hiljaiseen kuukauteen menee 32 000, joten yllätyksiin jää 4 000. Muista, että lyhennykset alkavat jo silloin, kun uudessa salongissa on hiljaista: kolmessa kuussa 3 × 380 = 1 140 euroa. Hanna aikoo maksaa ne vanhan salongin voitosta. Jos tämä on ensimmäinen salonkisi, lisää erät kuukauden kuluihin." },
        { note: "Laina salongin avaamiseen on eri asia kuin laina, jolla maksetaan jatkuvasti tappiollisen salongin palkkoja. Jälkimmäinen vain siirtää ongelmaa. Katso ensin hintoja, aukioloaikoja ja vuokraa.", kind: "warn", title: "Pysähdy hetkeksi" },
      ],
    },
    {
      id: "kysymykset-mukaan",
      title: "Kysymykset, jotka otat mukaan neuvotteluun",
      blocks: [
        { p: "Kopioi lista puhelimeesi ja kirjoita vastaukset heti ylös:" },
        {
          ul: [
            "”Paljonko maksan yhteensä korkoineen ja kaikkine kuluineen?”",
            "”Onko korko kiinteä vai voiko se muuttua? Mikä erä olisi, jos korko nousee?”",
            "”Maksaako lainan maksaminen etuajassa jotain?”",
            "”Mitä tapahtuu, jos maksu myöhästyy kuukauden, ja kenelle silloin soitan?”",
            "”Mitä vakuuksia tarvitaan? Jos salonki suljetaan, mistä vastaan itse?”",
            "”Saanko sopimuksen kotiin luettavaksi?”",
          ],
        },
        { p: "Vakuuksista kysyminen tuntuu monesta kiusalliselta, joten aloita siitä. Myös perheeltä saatu laina kirjataan paperille: paljonko, minä päivänä maksetaan ja mitä tehdään, jos maksu viivästyy. Jos lainan antaja haluaakin osuuden voitosta, kyse on [yhteisestä yrityksestä](lesson:hun-von-voi-ban), ja siitä sovitaan eri tavalla." },
        { p: "Ota mukaan vuoden tulot ja menot. Jos käytät VaraaAita, näet myynnin kohdasta [myynti tekijöittäin](lesson:doanh-thu-nhan-vien). Menoista tarvitset oman kirjanpitosi." },
      ],
    },
  ],
  howTo: {
    title: "Laske oma kuukausieräsi kymmenessä minuutissa",
    id: "laske-oma-era",
    after: "kysy-koko-summa",
    lead: "Ota esiin viimeisten kahdentoista kuukauden tulot ja menot.",
    steps: [
      { name: "Etsi heikoin kuukausi", text: "Vähennä myynnistä kaikki kulut, myös kotiin menevä raha. Ympyröi kuukausi, josta jäi vähiten." },
      { name: "Valitse osuus", text: "Hanna käyttää kolmasosaa. Valitse summa, jonka kanssa nukut hyvin myös sinä kuukautena." },
      { name: "Kerro kuukausilla", text: "Kuukausierä kertaa kuukausien määrä, ja päälle kulut. Se on lainan todellinen hinta." },
      { name: "Kokeile huonompaa kuukautta", text: "Vähennä heikoimmasta kuukaudesta neljäsosa ja katso, riittävätkö rahat vielä erään." },
    ],
  },
  faq: [
    { q: "Paljonko lainaa salongin avaamiseen kannattaa ottaa?", a: "Puuttuva summa ja pieni vara, kunhan hiljaisin kuukausi kestää erän. Hannalta puuttuu 2 000 euroa, hän lainaa 6 000 ja maksaa 380 euroa kuussa. Käy omat lukusi läpi kirjanpitäjän kanssa." },
    { q: "Tämä on ensimmäinen salonkini. Mistä tiedän hiljaisimman kuukauden?", a: "Lähde nykyisistä tuloistasi. Oleta, ettei salonki tuota voittoa ensimmäisinä kuukausina, ja mieti, mistä jokainen erä maksetaan. Jos et osaa vastata, lainaa vähemmän tai odota vielä." },
    { q: "Onko pienempi kuukausierä aina parempi?", a: "Ei aina. Pieni erä tarkoittaa usein pidempää aikaa, jolloin koko summa voi kasvaa. Vertaa kokonaissummia, kun lainan määrä on sama." },
    { q: "Keneltä kysyn neuvoa ennen allekirjoitusta?", a: "Kirjanpitäjältä tai neuvojalta, joka ei itse hyödy lainasta. Ota mukaan sopimus ja vuoden tulot ja menot." },
  ],
  related: ["mo-tiem-can-bao-nhieu-tien", "hun-von-voi-ban", "thang-dong-thang-vang", "nam-con-so-moi-tuan"],
};

export default article;
