import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-gioi-thieu-ban/${name}.webp`;
const shot = (name: string) => `/wiki/khach-gioi-thieu-ban/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kiitos-suosittelusta-asiakkaalle",
  lesson: "khach-gioi-thieu-ban",
  category: "marketing",
  title: "Kiitos suosittelusta: yksi kysymys, viesti samana päivänä ja pieni lahja molemmille",
  metaTitle: "Kiitos suosittelusta: näin kiität asiakasta",
  metaDescription:
    "Kiitos suosittelusta unohtuu helposti kiireessä. Kysy uudelta asiakkaalta, kuka suositteli, kiitä samana päivänä ja anna molemmille pieni lahja. Viestimallit.",
  keyword: "kiitos suosittelusta",
  keywords: ["asiakas suositteli ystävälle", "suosittelulahja asiakkaalle", "kiitosviesti asiakkaalle malli", "mistä asiakkaat löytävät salongin", "puskaradio kynsisalonki"],
  excerpt: "Laura suositteli salonkia ystävälleen, eikä kukaan kiittänyt. Kolme tapaa, joilla se ei enää unohdu, sekä valmiit viestit, lahjaideat ja lahjojen hinta.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-khach-gioi-thieu-ban"),
    alt: "Piirroskuva kynsisalongista: vasemmalla asiakas näyttää kynsiään ystävälleen, oikealla omistaja antaa asiakkaalle lahjakuoren",
  },
  takeaways: [
    "Kysy **jokaiselta uudelta asiakkaalta**: ”Kuka suositteli meitä?” Kirjaa nimi muistiin.",
    "Lähetä **kiitos samana päivänä**.",
    "Anna **molemmille** jotain pientä, minkä ehdit tehdä käynnin aikana.",
    "**Älä lupaa isoja alennuksia.** Pelkän rahan takia suositteleminen ei kestä.",
    "Lahja on kiitos ystävän tuomisesta, ei koskaan nettiarvostelusta.",
  ],
  intro: [
    "Kiitos suosittelusta on lyhyt viesti, joka jää usein lähettämättä. Uusi asiakas tulee sisään ja sanoo: ”Laura suositteli teitä.” Hanna hymyilee, tekee kauniit kynnet ja unohtaa asian. Laura ei kuule siitä mitään.",
    "Tämä artikkeli kuuluu videoon ”Asiakas suositteli ystävälle: näin kiität oikein” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja Laura ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Viestimallit, lahjataulukko ja hankalat tilanteet on lisätty tähän.",
  ],
  sections: [
    {
      id: "miksi-kiittaa",
      title: "Mitä Laura huomaa",
      blocks: [
        { p: "Laura esitteli kynsiään, lähetti osoitteen ja neuvoi ystävää kysymään Linaa. Sitten ei kuulunut mitään. Laura ei valita. Mutta kun joku seuraavan kerran kysyy, missä hän käy, into voi olla jo pienempi." },
        { p: "Ystävän suosittelema asiakas luottaa salonkiin jo valmiiksi. Hän on kuullut työn jäljestä, hinnoista ja pysäköinnistä. Mainontaankaan ei kulunut rahaa. Osassa [60 euroa mainontaan](lesson:quang-cao-500-nghin) yksi uusi asiakas maksoi esimerkissä 10 euroa. Pidä luku mielessä." },
      ],
    },
    {
      id: "kysy-kuka-suositteli",
      title: "Yksi: kysy, kuka suositteli",
      blocks: [
        { p: "Moni ei kerro sitä, ellei kysytä. Lina kysyy viilatessaan kynsiä, aivan tavallisena jutteluna." },
        { img: { src: shot("hoi-khach-moi"), w: 900, h: 980, alt: "Videon kuva ”Kysy uudelta asiakkaalta”, Lina kysyy: Kuka suositteli meitä?", caption: "Sama kysymys jokaiselle uudelle asiakkaalle." } },
        { p: "Kirjaa vastaus heti. VaraaAissa avaat [asiakasluettelon](lesson:khach-hang) ja lisäät uudelle asiakkaalle sisäisen muistiinpanon, esimerkiksi ”Laura suositteli, 14.12.”. Lauran kohdalle kirjoitat: ”suositteli ystävälle, lahja vielä antamatta”. Vain salonki näkee nämä." },
        { p: "Jos asiakas löysi teidät muuten, sekin on hyvä tietää. Tee paperille neljä saraketta: ystävät, Google, some ja ohikulkijat. Pian näet, mikä niistä täyttyy." },
      ],
    },
    {
      id: "viesti-samana-paivana",
      title: "Kaksi: kiitä samana päivänä",
      blocks: [
        { img: { src: shot("cam-on-trong-ngay"), w: 900, h: 980, alt: "Videon kuva ”Kiitä heti, samana päivänä”", caption: "Kiitä, kun asia on vielä tuore." } },
        { p: "Kolmen viikon päästä kiitos tuntuu rutiinilta. Samana päivänä se tuntuu henkilökohtaiselta. Mainitse ystävä ja pieni lahja, ja allekirjoita omalla nimelläsi." },
        { note: "”Hei Laura! Ystäväsi kävi tänään meillä. Iso kiitos, että suosittelit meitä! Kun tulet seuraavan kerran, saat meiltä käsihoidon. Terveisin Hanna”", kind: "tip", title: "Suosittelijalle" },
        { note: "”Kiitos, että kävit tänään! Jos kynsissä on jotain korjattavaa, kerro minulle. Ehkä tulette ensi kerralla Lauran kanssa yhdessä? Terveisin Hanna”", kind: "tip", title: "Uudelle asiakkaalle" },
        { p: "Ole hienotunteinen. Älä kerro Lauralle, mitä ystävälle tehtiin, paljonko hän maksoi tai mistä hän puhui. Lähetä viestejä vain niille, jotka ovat antaneet siihen luvan. Jos lupaa ei ole, kiitä Lauraa kasvokkain seuraavalla käynnillä." },
      ],
    },
    {
      id: "lahja-molemmille",
      title: "Kolme: pieni lahja molemmille",
      blocks: [
        { p: "Jos vain Laura saa jotain, voi näyttää siltä, että hän toi ystävänsä palkkion takia. Kun molemmat saavat, heillä on yhteinen mukava asia, josta jutella." },
        { img: { src: shot("qua-nho-cho-hai-nguoi"), w: 900, h: 980, alt: "Videon kuva ”Pieni ja mukava lahja”: Laura saa käsihoidon, 8 €, ja Lauran ystävä kuvion yhteen kynteen, 4 €, esimerkki", caption: "Lahjat, jotka ehtii antaa käynnin aikana." } },
        { p: "Lauran käsihoito maksaa hinnastossa 8 euroa ja kuvio 4 euroa, yhteensä 12 euroa. Paperilla se on vähän enemmän kuin mainoksen 10 euroa. Todellisuudessa kulut ovat hieman voidetta, vähän lakkaa ja tekijän aikaa. **Maksa tekijälle näistäkin minuuteista** niin kuin muustakin työstä." },
        {
          table: {
            head: ["Lahja", "Miksi se toimii", "Huomaa"],
            rows: [
              ["Lyhyt käsihoito", "Tuntuu hemmottelulta, eikä mitään tarvitse ostaa", "Kysy allergioista ja tuoksuista"],
              ["Kuvio yhteen kynteen", "Nopea, ja uusi asiakas näkee taitosi", "Pidä kuvio yksinkertaisena, jotta aikataulu pitää"],
              ["Pieni pullo kynsinauhaöljyä", "Asiakas käyttää sitä kotona ja muistaa teidät", "Pullot pitää ostaa, joten laske määrä etukäteen"],
              ["Lisäleimoja kanta-asiakaskorttiin", "Kortti muistaa puolestasi", "Selitä asia yhdellä lauseella"],
            ],
          },
        },
        { h3: "Miksi ei isoa alennusta?" },
        { p: "”Tuo ystävä, saat 50 prosenttia pois” houkuttelee niitä, jotka haluavat juuri sen alennuksen. Kun tarjous loppuu, käynnitkin loppuvat. Pienen lahjan voit antaa joka kuukausi." },
        { p: "Pidä arvostelut erillään. Älä lisää viestiin: ”Muistathan antaa viisi tähteä.” Esimerkiksi Google kieltää arvostelut, jotka annetaan palkkiota vastaan. Osa [arvostelun pyytämisestä](lesson:xin-khach-danh-gia) kertoo, miten se tehdään oikein." },
      ],
    },
    {
      id: "kolme-kuukautta-myohemmin",
      title: "Kolme kuukautta myöhemmin: neljä kymmenestä",
      blocks: [
        { img: { src: shot("muoi-khach-bon-nguoi"), w: 900, h: 980, alt: "Videon kuva: 10 uudesta asiakkaasta 4 tulee ystävän kautta, esimerkki", caption: "Hannan esimerkki kolmen kuukauden jälkeen." } },
        { p: "Esimerkissä neljä kymmenestä uudesta asiakkaasta tulee ystävän kautta. Näiden neljän lahjat ovat 4 × 12 euroa eli 48 euroa hinnaston mukaan. Teillä luku on toinen. Sen saa selville vain kysymällä ja laskemalla kerran kuussa." },
        { p: "Jos käytät VaraaAin kanta-asiakaskorttia, jokaisessa kortissa on valmiiksi oma kutsulinkki. Kun ystävä varaa sen kautta ja käy ensimmäisen kerran, suosittelija saa 2 lisäleimaa. Lue lisää [suositteluohjelmasta](lesson:khach-dan-khach). Lähetä silti myös oma viesti." },
        {
          table: {
            head: ["Hankala tilanne", "Yksinkertainen ratkaisu"],
            rows: [
              ["Kaksi asiakasta kertoo suositelleensa", "Kysy uudelta, kumpi mainitsi teidät ensin. Jos se on epäselvää, kiitä molempia"],
              ["Uusi asiakas ei muista nimeä", "”Ei haittaa, kerro, jos tulee mieleen.” Kirjaa päivämäärä"],
              ["Ystävä varasi ajan mutta ei tullut", "Kiitä Lauraa sanoin. Säästä lahja siihen, kun ystävä käy"],
              ["Yksi asiakas on tuonut viisi ystävää", "Kiitä joka kerta ja kysy, mistä hän ilahtuisi"],
            ],
          },
        },
        { p: "Ystävän kautta tullutkin voi jäädä yhteen käyntiin. Tarjoa seuraavaa aikaa jo maksun yhteydessä, kuten osassa [miksi uusi asiakas ei palaa](lesson:khach-moi-khong-quay-lai)." },
      ],
    },
  ],
  howTo: {
    title: "Kysymyksestä lahjaan",
    id: "kiitoksen-vaiheet",
    after: "kolme-kuukautta-myohemmin",
    steps: [
      { name: "Valitse kaksi lahjaa", text: "Yksi suosittelijalle, yksi ystävälle. Pieniä ja nopeita, sellaisia, joihin on varaa joka kuukausi." },
      { name: "Sopikaa kysymyksestä", text: "Kaikki kysyvät jokaiselta uudelta asiakkaalta: ”Kuka suositteli meitä?”" },
      { name: "Kirjaa heti", text: "Lisää molemmille muistiinpano: päivämäärä ja onko lahja annettu." },
      { name: "Lähetä viestit ennen sulkemista", text: "Käy läpi päivän uudet asiakkaat ja kiitä niitä, jotka suosittelivat." },
      { name: "Laske kerran kuussa", text: "Montako uutta asiakasta tuli ja moniko heistä ystävän kautta. Kerro luku koko salongille." },
    ],
  },
  faq: [
    { q: "Mikä on hyvä suosittelulahja kynsisalongissa?", a: "Jotain pientä, minkä ehtii tehdä käynnin aikana. Videossa suosittelija saa käsihoidon ja ystävä kuvion yhteen kynteen." },
    { q: "Milloin lahja annetaan?", a: "Lähetä kiitos samana päivänä. Ystävä saa lahjansa ensimmäisellä käynnillä. Suosittelija saa omansa seuraavalla käynnillään, kun ystävä on todella käynyt." },
    { q: "Pitäisikö suosittelijalle antaa alennusta?", a: "Video neuvoo, ettei isoja alennuksia kannata luvata, koska pelkän rahan takia suositteleminen ei kestä. Pieni hoito on salongille kevyempi ja tuntuu lämpimämmältä." },
    { q: "Pitääkö asiakaslahjat kirjata?", a: "Lahjoja ja alennuksia koskevat säännöt vaihtelevat maittain. Kirjaa, mitä annoit ja milloin, ja kysy kirjanpitäjältä, miten ne käsitellään." },
  ],
  related: ["khach-dan-khach", "xin-khach-danh-gia", "quang-cao-500-nghin", "khach-moi-khong-quay-lai"],
};

export default article;
