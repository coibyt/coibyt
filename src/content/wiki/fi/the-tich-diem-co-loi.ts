import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-tich-diem-co-loi/${name}.webp`;
const shot = (name: string) => `/wiki/the-tich-diem-co-loi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kannattaako-leimakortti-kynsisalongissa",
  lesson: "the-tich-diem-co-loi",
  category: "salon",
  title: "Kannattaako leimakortti? Näin paljon joka kuudes käynti ilmaiseksi maksaa",
  metaTitle: "Kannattaako leimakortti kynsisalongissa? Laske tästä",
  metaDescription:
    "Kannattaako leimakortti, jossa viiden käynnin jälkeen yksi on ilmainen? Se on lähes 17 %:n alennus. Katso lasku, kolme muutosta ja lauseet asiakkaille.",
  keyword: "kannattaako leimakortti",
  keywords: ["leimakortti kynsisalonkiin", "joka kuudes käynti ilmaiseksi", "kanta-asiakasetu kauneushoitola", "leimakortin palkinto", "vakioasiakkaan alennus"],
  excerpt: "Salongissa on enemmän väkeä, mutta rahaa ei ole enempää. Laske, mitä leimakorttisi maksaa, ja vaihda ilmaiset kynnet pieneen lahjaan.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-the-tich-diem-co-loi"),
    alt: "Piirroskuva salongin omistajasta: vasemmalla hän pitelee tyhjää kylttiä, oikealla hän istuu laskimen ääressä",
  },
  takeaways: [
    "Viisi käyntiä ja yksi ilmaiseksi on **lähes 17 prosentin alennus** vakioasiakkaalle.",
    "Vaihda ilmaiset kynnet **pieneen lahjaan, josta asiakas pitää**: käsihoito tai kuvio yhteen kynteen.",
    "Anna **selvä aikaraja**, esimerkiksi kuusi käyntiä kuudessa kuukaudessa.",
    "Merkitse käynnit **koneelle**, niin kortti ei voi hukkua.",
    "Videon esimerkissä lahjan kulu putoaa 50 eurosta 8 euroon asiakasta kohti.",
  ],
  intro: [
    "Kannattaako leimakortti, josta asiakas saa viiden käynnin jälkeen yhdet kynnet ilmaiseksi? Se on helppo selittää ja halpa painattaa, ja siksi Hannakin otti sen käyttöön. Kolmen kuukauden päästä salongissa on enemmän väkeä, mutta rahaa ei ole enempää.",
    "Tämä artikkeli kuuluu videoon ”Viisi käyntiä, yksi ilmaiseksi: kannattaako kortti?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna on keksitty hahmo ja luvut ovat esimerkkejä. Vertailutaulukot ja valmiit vastaukset vanhan kortin haltijoille on lisätty tähän.",
  ],
  sections: [
    {
      id: "todellinen-alennus",
      title: "Paljonko alennusta kortti oikeasti antaa",
      blocks: [
        { p: "Hanna laskee. Viisistä 50 euron kynsistä tulee 250 euroa. Kuudennet ovat ilmaiset, ja niiden arvo on 50 euroa." },
        { img: { src: shot("thu-2-trieu-tang-400k"), w: 900, h: 980, alt: "Videon kuva: myynti 250 €, ilmaiset 50 €, merkitty esimerkiksi", caption: "Viidestä käynnistä tulee rahaa, kuudennesta ei." } },
        { p: "Kuudet kynnet maksaisivat hinnaston mukaan 300 euroa, ja Hanna sai 250. Kun 50 jaetaan 300:lla, tulos on lähes 17 prosenttia. Moni jakaa viidellä ja saa 20 prosenttia, mutta tekijä tekee työn kuusi kertaa, joten oikea jakaja on kuusi." },
        { img: { src: shot("giam-gan-17-phan-tram"), w: 900, h: 980, alt: "Videon kuva ”Vakioasiakkaan alennus”: lähes 17 %", caption: "Ympärivuotinen ale niille, jotka maksavat jo täyden hinnan." } },
        { p: "Se, onko tämä liikaa, riippuu siitä, mitä sinulle jää yksistä kynsistä. Jos 50 eurosta jää 10 euroa, viidestä maksetusta käynnistä jää 50 euroa. Kuudes käynti vie silti tarvikkeita, työaikaa ja paikan. Oman lukusi saat artikkelin [mitä yhdestä kynsisetistä jää](lesson:loi-nhuan-mot-bo-mong) avulla." },
        {
          table: {
            head: ["Kortti", "Maksettuja käyntejä", "Käyntejä yhteensä", "Vastaa alennusta"],
            rows: [
              ["4 + 1 ilmainen", "4", "5", "20 %"],
              ["5 + 1 ilmainen", "5", "6", "lähes 17 %"],
              ["9 + 1 ilmainen", "9", "10", "10 %"],
              ["10 + 1 ilmainen", "10", "11", "noin 9 %"],
            ],
          },
        },
      ],
    },
    {
      id: "miksi-rahaa-ei-tule-lisaa",
      title: "Väkeä on enemmän, rahaa ei: tarkista kolme asiaa",
      blocks: [
        {
          ul: [
            "**Kuka täyttää kortin?** Usein juuri se, joka kävi joka kuukausi muutenkin. Hän käy edelleen, mutta yksi käynti kuudesta on nyt ilmainen.",
            "**Milloin ilmainen käynti käytetään?** Hiljaisena tiistaina se vie tarvikkeita ja aikaa. Täytenä lauantaina se vie paikan myös maksavalta asiakkaalta.",
            "**Kuka maksaa tekijälle?** Työ on sama. Jos palkka tai palkkio riippuu myynnistä, sovi heti alussa, miten ilmaiset käynnit lasketaan.",
          ],
        },
        { p: "Laske viime kuun ilmaiset käynnit ja katso, moniko niistä osui kiireisiin tunteihin. Kymmenen ilmaista käyntiä on hinnaston mukaan 500 euroa. Jos ne täyttivät tyhjiä tunteja, todellinen kulu on pienempi." },
      ],
    },
    {
      id: "kolme-muutosta",
      title: "Hannan kolme muutosta",
      blocks: [
        { h3: "1. Pieni lahja, josta asiakas pitää" },
        { p: "Käsihoito tai kuvio yhteen kynteen. Molemmat ovat nopeita, ja asiakas näkee tuloksen omassa kädessään. Anna hänen valita kahdesta, niin lahja tuntuu omalta." },
        { h3: "2. Selvä aikaraja" },
        { img: { src: shot("sau-lan-trong-sau-thang"), w: 900, h: 980, alt: "Videon kuva ”Selvä aikaraja”: 6 käyntiä 6 kuukaudessa", caption: "Yksi käynti kuukaudessa riittää." } },
        { p: "Kuusi käyntiä kuudessa kuukaudessa sopii asiakkaalle, joka käy kerran kuussa. Tarkista kalenterista, kuinka usein omat vakioasiakkaasi käyvät. Jos käyntien väli on viisi viikkoa, kuuteen käyntiin menee noin seitsemän kuukautta, ja raja tuottaa pettymyksen. Kerro raja jo korttia antaessasi. Voimassaoloa koskevat säännöt vaihtelevat maittain, joten tarkista ne ennen painattamista." },
        { h3: "3. Käynnit koneelle" },
        { p: "Hanna merkitsee käynnit puhelinnumeron mukaan. Kortti ei huku, eikä puuttuvasta leimasta tarvitse väitellä. Taulukkokin riittää: nimi, numero, käyntipäivät, viimeinen päivä ja tieto siitä, onko lahja annettu." },
      ],
    },
    {
      id: "vanha-ja-uusi-lahja",
      title: "Vanha lahja 50 euroa, uusi 8 euroa",
      blocks: [
        { img: { src: shot("tien-qua-truoc-va-bay-gio"), w: 900, h: 980, alt: "Videon kuva ”Lahja asiakasta kohti”: ennen 50 €, nyt 8 €, merkitty esimerkiksi", caption: "Sama kiitos, paljon pienempi kulu." } },
        { p: "Tältä ero näyttää, kun 20 vakioasiakasta saa korttinsa täyteen:" },
        {
          table: {
            head: ["20 täyttä korttia", "Ilmaiset kynnet", "Pieni lahja"],
            rows: [
              ["Lahja asiakasta kohti", "50 €", "8 €"],
              ["Lahjat yhteensä", "1 000 €", "160 €"],
              ["Maksettuja käyntejä asiakasta kohti", "5 (250 €)", "6 (300 €)"],
              ["Lahjan osuus siitä, mitä asiakas saa", "lähes 17 %", "noin 2,6 %"],
            ],
          },
        },
        { p: "Viimeinen luku on 8 jaettuna 308:lla eli kuusilla kynsillä ja lahjalla. Lahjoihin menee 840 euroa vähemmän, mutta älä laske summaa vielä voitoksi. Joku voi pitää uutta lahjaa pienempänä houkuttimena. Seuraa muutama kuukausi, moniko kortti täyttyy." },
        { p: "Hannan asiakas on silti iloinen: ”Saanko ensi kerralla kuvion yhteen kynteen?” Hän muistaa lahjan ja miettii jo seuraavaa käyntiä." },
      ],
    },
    {
      id: "vanhat-kortit",
      title: "Mitä teet vanhoille korteille",
      blocks: [
        { p: "Annettu kortti on lupaus. Anna asiakkaan täyttää se loppuun ja saada juuri se, mitä kortissa lukee. Uusi malli koskee vain uusia kortteja." },
        {
          table: {
            head: ["Asiakas sanoo", "Voit vastata"],
            rows: [
              ["”Käykö vanha korttini vielä?”", "”Totta kai, saat sen, mitä kortissa lukee. Sen jälkeen aloitetaan uusi.”"],
              ["”Miksi ei enää saa ilmaisia kynsiä?”", "”Vaihdoimme pieneen lahjaan, jotta hinnat pysyvät ennallaan. Kuudennella kerralla valitset käsihoidon tai kuvion yhteen kynteen.”"],
              ["”Myöhästyin viikolla.”", "”Saat lahjan vielä tällä kertaa. Ensi kerralla muistutan ennen viimeistä päivää.”"],
              ["”Hukkasin kortin.”", "”Ei haittaa, sano vain puhelinnumerosi. Käynnit ovat koneella.”"],
            ],
          },
        },
        { p: "VaraaAissa on [ilmainen QR-leimakortti](lesson:the-khach-quen). Valitset leimojen määrän ja kirjoitat palkinnon itse, esimerkiksi ”Kuvio yhteen kynteen”. Asiakas ei tarvitse sovellusta. Jos haluat mieluummin antaa prosenttialennuksen, katso hallintapaneelin [kanta-asiakasohjelma](lesson:the-tich-diem)." },
        { note: "Kortti antaa tyytyväiselle asiakkaalle yhden syyn lisää palata. Jos uudet asiakkaat käyvät vain kerran, aloita artikkelista [miten uusi asiakas saadaan palaamaan](lesson:khach-moi-khong-quay-lai).", kind: "info", title: "Mitä kortti ei korjaa" },
      ],
    },
  ],
  howTo: {
    title: "Uudista leimakortti viidessä vaiheessa",
    id: "uudista-leimakortti",
    after: "vanhat-kortit",
    lead: "Varaa yksi ilta, hinnasto ja viime kuukausien varaukset.",
    steps: [
      { name: "Laske nykyinen kortti", text: "Jaa 1 kaikkien käyntien määrällä, ilmainen mukaan lukien. Vertaa lukua siihen, mitä sinulle jää yksistä kynsistä." },
      { name: "Valitse pieni lahja", text: "Kysy parilta vakioasiakkaalta, mistä he ilahtuisivat. Laske tarvikkeet ja minuutit." },
      { name: "Päätä aikaraja", text: "Kerro tavallinen käyntiväli käyntien määrällä ja lisää muutama viikko." },
      { name: "Siirrä käynnit koneelle", text: "Syötä myös leimat, jotka asiakkailla jo on. Kukaan ei saa menettää yhtään käyntiä." },
      { name: "Kerro tekijöille", text: "Kaikki selittävät lahjan ja rajan samoin sanoin. Laske kolmen kuukauden päästä täydet kortit ja annetut lahjat." },
    ],
  },
  faq: [
    { q: "Montako prosenttia on joka kuudes käynti ilmaiseksi?", a: "Lähes 17 prosenttia. Asiakas saa kuusi käyntiä ja maksaa viidestä, joten yksi jaetaan kuudella. Viidellä jakamalla saa 20 prosenttia, ja se on väärin." },
    { q: "Pitääkö viisi plus yksi -kortista luopua?", a: "Ei välttämättä. Jos yksistä kynsistä jää sinulle hyvin ja kalenterissa on tyhjiä tunteja, kortti voi silti sopia. Laske ensin ja harkitse, että ilmainen käynti koskee vain hiljaisia päiviä." },
    { q: "Mikä on hyvä palkinto vakioasiakkaalle?", a: "Nopea ja sinulle edullinen asia, jonka asiakas näkee. Videossa se on käsihoito tai kuvio yhteen kynteen, ja esimerkissä se maksaa 8 euroa." },
    { q: "Kauanko leimakortin pitää olla voimassa?", a: "Niin kauan, että säännöllisesti käyvä asiakas ehtii sen täyttää. Esimerkissä raja on kuusi käyntiä kuudessa kuukaudessa. Tarkista voimassaoloa koskevat säännöt ja kerro päivä korttia antaessasi." },
  ],
  related: ["the-tich-diem", "the-khach-quen", "loi-nhuan-mot-bo-mong", "khach-moi-khong-quay-lai"],
};

export default article;
