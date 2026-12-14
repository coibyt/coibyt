import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nam-con-so-moi-tuan/${name}.webp`;
const shot = (name: string) => `/wiki/nam-con-so-moi-tuan/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsisalongin-tunnusluvut-viikossa",
  lesson: "nam-con-so-moi-tuan",
  category: "salon",
  title: "Kynsisalongin tunnusluvut: viisi lukua joka maanantai kymmenessä minuutissa",
  metaTitle: "Kynsisalongin tunnusluvut: 5 lukua joka maanantai",
  metaDescription:
    "Kynsisalongin tunnusluvut ilman vaikeita termejä: asiakkaat, myynti, seuraavat ajat, tyhjät tunnit ja peruutukset. Mukana mallitaulukko ja korjausvinkit.",
  keyword: "kynsisalongin tunnusluvut",
  keywords: ["salongin lukujen seuranta", "salongin viikkoraportti", "uudelleenvaraus kampaamo", "tyhjät ajat kalenterissa", "kauneushoitolan myynnin seuranta"],
  excerpt: "”Miten salongilla menee?” ”Kai ihan hyvin.” Viisi lukua yhdellä rivillä joka maanantai antaa oikean vastauksen ja yhden asian, jota korjata tällä viikolla.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-nam-con-so-moi-tuan"),
    alt: "Piirroskuva salongin omistajasta: vasemmalla hän istuu laskimen ääressä, oikealla hän näyttää kahta sormea",
  },
  takeaways: [
    "Viisi lukua: **asiakkaat, myynti, varatut seuraavat ajat, tyhjät tunnit, peruneet ja tulematta jääneet**.",
    "Joka **maanantai kymmenen minuuttia** ja yksi rivi vihkoon.",
    "Yksi viikko ei kerro vielä paljon. **Vertaa edellisiin viikkoihin.**",
    "Kun jokin luku huononee, **korjaa sillä viikolla vain se**.",
    "Jos et tiedä jotakin luvuista, ala laskea sitä nyt. Arviokin riittää aluksi.",
  ],
  intro: [
    "Kynsisalongin tunnusluvut kuulostavat ketjuliikkeen asialta. Pienelle salongille riittää kuitenkin viisi lukua, ja ne löytyvät kalenterista ja kassasta. Ilman niitä käy kuten Hannalle. Ystävä kysyy, miten salongilla menee, ja Hanna vastaa: ”Kai ihan hyvin.”",
    "Tämä artikkeli kuuluu videoon ”Viisi lukua, jotka katsot joka maanantai” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna on keksitty hahmo ja luvut ovat esimerkkejä. Laskelmat, neljän viikon taulukko ja korjausvinkit on lisätty tähän.",
  ],
  sections: [
    {
      id: "viisi-lukua",
      title: "Viisi lukua ja viisi kysymystä",
      blocks: [
        {
          table: {
            head: ["Luku", "Esimerkkiviikko", "Mihin se vastaa", "Mistä sen saa"],
            rows: [
              ["Asiakkaat", "62", "Oliko vilkasta?", "Tehdyt käynnit kalenterista"],
              ["Myynti", "3 100 €", "Toiko vilkkaus rahaa?", "Päivän summat kassasta"],
              ["Seuraava aika varattu", "25", "Onko tulevilla viikoilla asiakkaita?", "Merkintä kassalla"],
              ["Tyhjät tunnit", "18", "Paljonko tilaa on jäljellä?", "Tekijöiden tunnit miinus varatut tunnit"],
              ["Perui tai ei tullut", "5", "Mitä menetettiin viime hetkellä?", "Merkintä kalenterissa"],
            ],
          },
        },
        { h3: "Asiakkaat ja myynti kulkevat yhdessä" },
        { img: { src: shot("tien-thu-tuan-nay"), w: 900, h: 980, alt: "Videon kuva ”Myynti”: viikossa 3 100 €, merkitty esimerkiksi", caption: "3 100 € jaettuna 62 asiakkaalla on 50 € asiakasta kohti." } },
        { p: "Kun 3 100 euroa jaetaan 62 asiakkaalla, saadaan 50 euroa asiakasta kohti. Jos asiakkaita on enemmän mutta tämä luku laskee, viikolla on ehkä annettu paljon alennuksia tai myyty lähinnä edullisimpia hoitoja. Myynti ei myöskään ole voittoa. Artikkeli [mitä yhdestä kynsisetistä jää](lesson:loi-nhuan-mot-bo-mong) näyttää, mitä kulujen jälkeen jää." },
        { h3: "Seuraava aika: luku, joka katsoo eteenpäin" },
        { img: { src: shot("hen-lan-sau-25-tren-62"), w: 900, h: 980, alt: "Videon kuva ”Seuraava aika varattu”: 25 asiakasta 62:sta, merkitty esimerkiksi", caption: "Noin neljällä kymmenestä on lähtiessään jo uusi aika." } },
        { p: "25 asiakasta 62:sta on noin 40 prosenttia. Muut neljä lukua kertovat menneestä viikosta. Tämä vihjaa, miten täysiä tulevat viikot ovat, ja sen parantaminen vaatii vain yhden kysymyksen kassalla." },
        { h3: "Tyhjät tunnit: kirjaa myös päivä" },
        { img: { src: shot("gio-trong-chieu-thu-ba"), w: 900, h: 980, alt: "Videon kuva ”Tyhjät tunnit”: 18 tuntia, usein tiistaisin, merkitty esimerkiksi", caption: "Kun tiedät milloin, tiedät myös, kenelle aikaa tarjota." } },
        { p: "Jos 18 tyhjää tuntia osuu enimmäkseen tiistaihin, niille on helpompi tehdä jotain kuin pitkin viikkoa oleville aukoille. Jos kynsiin menee 90 minuuttia, 18 tuntiin mahtuu 12 asiakasta eli 600 euroa, kun hinta on 50 euroa. Kukaan ei täytä jokaista aukkoa. Luku kertoo vain, missä työ kannattaa parhaiten." },
        { h3: "Perui tai ei tullut" },
        { p: "Viisi 50 euron aikaa on 250 euroa, jos kukaan muu ei ehdi tilalle. Laske ajoissa peruneet ja ilmoittamatta pois jääneet erikseen. Ajoissa perutun ajan voit vielä tarjota jollekin toiselle." },
      ],
    },
    {
      id: "yksi-rivi-viikossa",
      title: "Yksi rivi viikossa",
      blocks: [
        { img: { src: shot("bang-nam-con-so"), w: 900, h: 980, alt: "Videon kuva viiden luvun taulukosta: asiakkaat 62, myynti 3 100 €, seuraava aika 25, tyhjät tunnit 18, perui tai ei tullut 5, merkitty esimerkiksi", caption: "Seuraavia aikoja saa olla paljon, tyhjiä tunteja ja peruutuksia vähän." } },
        { p: "Vihko riittää hyvin. Alla viikko 1 on Hannan viikko. Muut kolme ovat keksittyjä, jotta näet, miten taulukkoa luetaan:" },
        {
          table: {
            head: ["Viikko", "Asiakkaat", "Myynti", "Seuraava aika", "Tyhjät tunnit", "Perui, ei tullut"],
            rows: [
              ["1", "62", "3 100 €", "25", "18", "5"],
              ["2", "60", "3 000 €", "31", "19", "4"],
              ["3", "64", "3 200 €", "33", "16", "5"],
              ["4", "66", "3 300 €", "34", "14", "9"],
            ],
          },
        },
        { p: "Lue taulukkoa sarake kerrallaan ylhäältä alas. Seuraavien aikojen määrä kasvaa ja tyhjät tunnit vähenevät, joten jokin toimii. Viikolla 4 viimeinen luku kuitenkin hyppää viidestä yhdeksään. Pelkkää myyntiä katsomalla viikko näyttäisi kuun parhaalta, ja peruutukset jäisivät huomaamatta." },
        { note: "Yhden huonon viikon syynä voi olla arkipyhä, lumimyrsky tai tekijän flunssa. Kirjoita rivin viereen yksi sana ja katso kolmea tai neljää viikkoa yhdessä.", kind: "tip", title: "Katso useampaa viikkoa" },
      ],
    },
    {
      id: "korjaa-yksi-luku",
      title: "Korjaa yksi luku kerrallaan",
      blocks: [
        { p: "Jos muutat viittä asiaa yhtä aikaa, et tiedä, mikä niistä auttoi. Valitse yksi luku, kokeile yhtä asiaa ja katso tulosta seuraavana maanantaina." },
        {
          table: {
            head: ["Mikä huononi", "Kokeile tätä", "Lue lisää"],
            rows: [
              ["Asiakkaat", "Kirjoita kymmenelle tutulle, jotka eivät ole käyneet aikoihin", "[Viesti vanhalle asiakkaalle](lesson:khach-3-thang-khong-toi)"],
              ["Myynti asiakasta kohti", "Kysy kynsistä ja tarjoa yhtä lisäpalvelua", "[Lisämyynti painostamatta](lesson:moi-them-dich-vu)"],
              ["Seuraava aika", "Kysy jokaiselta kassalla ja ehdota päivää", "[Uusi asiakas palaamaan](lesson:khach-moi-khong-quay-lai)"],
              ["Tyhjät tunnit", "Tarjoa hiljaisia aikoja joustaville asiakkaille tai harjoitelkaa silloin", "[Vilkkaat ja hiljaiset kuut](lesson:thang-dong-thang-vang)"],
              ["Perui, ei tullut", "Muistuta päivää ennen ja tarkista ennakkomaksun sääntö", "[Ennakkomaksu](lesson:dat-coc-giu-lich)"],
            ],
          },
        },
        { p: "Jos kaksi lukua huononee, aloita helpommasta. Seuraavan ajan kysyminen on usein kevyin alku, koska koko salonki voi aloittaa sen jo tänään." },
        { note: "Luvut kuuluvat koko salongille, joten älä tee niistä tekijöiden paremmuuslistaa. Pitkiä ja tarkkoja töitä tekevällä on vähemmän asiakkaita, ja uudella tekijällä on enemmän aukkoja. Puhu jokaisen kanssa kahden kesken.", kind: "warn", title: "Älä aseta tekijöitä järjestykseen" },
      ],
    },
    {
      id: "mista-luvut-saa",
      title: "Mistä luvut saa",
      blocks: [
        { p: "Paperikalenterissa riittää viiva jokaisesta tehdystä käynnistä, ympyrä niistä, jotka varasivat uuden ajan, ja rasti peruutuksista. Maanantaina vain lasket merkit. Tyhjät tunnit saat, kun vähennät tekijöiden työtunneista varatut tunnit." },
        { p: "Jos varaukset ovat VaraaAissa, [Yleiskatsaus](lesson:tong-quan) näyttää kuukauden myynnin, varaukset ja uudet asiakkaat ja vertaa niitä viime kuun samaan jaksoon. [Myynti tekijöittäin](lesson:doanh-thu-nhan-vien) kattaa valitsemasi ajanjakson. Merkitse tulematta jääneet kalenteriin, niin voit laskea ne myöhemmin. Kirjoita rivi silti itse. Kynä kädessä huomaat asioita, jotka ruudulla menevät helposti ohi." },
        { p: "Jos jokin ruutu jää ensimmäisellä viikolla tyhjäksi, kirjoita siihen ”en tiedä”. Laske tällä viikolla juuri se." },
      ],
    },
  ],
  howTo: {
    title: "Maanantain kymmenen minuuttia",
    id: "maanantain-kymmenen-minuuttia",
    after: "mista-luvut-saa",
    lead: "Tee tämä ennen kuin avaat ovet, kahvikupin kanssa.",
    supplies: ["Viime viikon kalenteri", "Viime viikon kassasummat", "Sivu, jossa on kuusi saraketta"],
    steps: [
      { name: "Kolme minuuttia: laske", text: "Käyneet asiakkaat, varatut seuraavat ajat sekä peruneet ja tulematta jääneet." },
      { name: "Kaksi minuuttia: myynti", text: "Laske viikon summa ja jaa se asiakkaiden määrällä." },
      { name: "Kaksi minuuttia: tyhjät tunnit", text: "Laske kaikkien tekijöiden aukot yhteen ja kirjaa hiljaisin päivä." },
      { name: "Yksi minuutti: kirjoita rivi", text: "Viisi lukua ja yksi sana, jos viikossa oli jotain poikkeavaa." },
      { name: "Kaksi minuuttia: valitse yksi asia", text: "Vertaa viime viikkoon, valitse yksi luku ja kerro tekijöille, mitä kokeilette." },
    ],
  },
  faq: [
    { q: "Mitä lukuja pienen salongin kannattaa seurata?", a: "Aloita viidestä: asiakkaat, myynti, varatut seuraavat ajat, tyhjät tunnit sekä peruutukset ja tulematta jääneet. Myynti asiakasta kohti on hyvä kuudes luku, kun tapa on vakiintunut." },
    { q: "Moniko asiakas varaa heti seuraavan ajan?", a: "Kaikille salongeille sopivaa lukua ei ole. Videon esimerkissä se on 25 asiakasta 62:sta eli noin 40 prosenttia. Vertaa omaan viime kuuhusi ja yritä parantaa siitä." },
    { q: "Miksi joka viikko eikä kerran kuussa?", a: "Kuukaudessa ongelma ehtii kasvaa. Viikon luvut vievät kymmenen minuuttia, ja muutos näkyy ajoissa. Voitto on helpompi laskea kuukausittain, koska vuokra ja palkat maksetaan kuukausittain." },
    { q: "Työskentelen yksin. Onko tästä hyötyä?", a: "On, ja se käy vielä nopeammin. Kun kalentereita on vain yksi, seuraa tarkimmin tyhjiä tunteja ja tulematta jääneitä." },
  ],
  related: ["tong-quan", "doanh-thu-nhan-vien", "khach-3-thang-khong-toi", "thang-dong-thang-vang"],
};

export default article;
