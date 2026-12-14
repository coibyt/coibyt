import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hop-dong-thue-mat-bang/${name}.webp`;
const shot = (name: string) => `/wiki/hop-dong-thue-mat-bang/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "liiketilan-vuokrasopimus-salongille",
  lesson: "hop-dong-thue-mat-bang",
  category: "salon",
  title: "Liiketilan vuokrasopimus salongille: viisi kohtaa ennen allekirjoitusta",
  metaTitle: "Liiketilan vuokrasopimus: 5 kohtaa salonkiyrittäjälle",
  metaDescription:
    "Liiketilan vuokrasopimus kannattaa lukea kotona. Katso viisi kohtaa: kesto, korotus, takuumaksu, korjaukset ja irtisanominen. Mukana kysymykset valmiina.",
  keyword: "liiketilan vuokrasopimus",
  keywords: ["liiketilan vuokraaminen salongille", "liiketilan vuokrankorotus", "liiketilan takuumaksu", "kuka maksaa korjaukset liiketilassa", "liiketilan irtisanomisaika"],
  excerpt: "”Jatketaan samalla tavalla”, sanoo vuokranantaja, ja Hanna on jo allekirjoittamassa. Sitten hän vie sopimuksen kotiin, lukee viisi kohtaa ja pyytää yhden lisäyksen.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-hop-dong-thue-mat-bang"),
    alt: "Piirroskuva: vasemmalla salongin omistaja ja iäkkäämpi vuokranantaja avainnippuineen katsovat sopimusta, oikealla omistaja lukee pöytänsä ääressä",
  },
  takeaways: [
    "Älä allekirjoita heti. **Pyydä sopimus kotiin yhdeksi illaksi.**",
    "Lue tarkasti viisi kohtaa: **kesto, korotus, takuumaksu, korjaukset ja irtisanominen**.",
    "Korotukselle tarvitaan yläraja. Videon esimerkissä se on 5 prosenttia vuodessa.",
    "Suullinen lupaus **kirjoitetaan paperille, ja molemmat allekirjoittavat**.",
    "Jos sopimus on pitkä tai epäselvä, pyydä asiantuntijaa lukemaan se ensin.",
  ],
  intro: [
    "Liiketilan vuokrasopimus on monelle salongille kallein paperi, ja silti se allekirjoitetaan usein hetkessä. Hannan sopimus päättyy pian. ”Jatketaan samalla tavalla”, vuokranantaja sanoo hymyillen. Hannalla on jo kynä kädessä, kun hän pysähtyy ja pyytää saada lukea sopimuksen kotona.",
    "Tämä artikkeli kuuluu videoon ”Liiketilan vuokrasopimus: 5 kohtaa ennen allekirjoitusta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä ja luvut esimerkkejä. Teksti on yleistä tietoa, ei oikeudellista neuvontaa. Säännöt vaihtelevat maittain. Älä oleta, että asunnon vuokraamisen säännöt pätevät liiketilaan.",
  ],
  sections: [
    {
      id: "samalla-tavalla",
      title: "Samalla tavalla? Vie sopimus kotiin ja tarkista",
      blocks: [
        { p: "Harva muistaa, mitä vanhassa sopimuksessa luki. Uusi voi olla täysin sama. Voi myös olla, että vuokra on ennallaan mutta korjauksista kertova rivi on muuttunut. Kenelläkään ei tarvitse olla pahoja aikeita, ja silti sinun pitää tietää, mitä allekirjoitat. Salonki elää sopimuksen kanssa vuosia." },
        { p: "Aikaa voi pyytää ystävällisesti: ”Kiitos. Luen tämän illalla rauhassa ja tulen huomenna käymään.” Jos joku vaatii allekirjoitusta heti, sekin kertoo jotain." },
        { p: "Laita kotona vanha ja uusi sopimus vierekkäin ja merkitse jokainen ero. Jos et ymmärrä jotakin lausetta, kirjoita siitä kysymys. Älä arvaa." },
      ],
    },
    {
      id: "viisi-kohtaa",
      title: "Viisi kohtaa, jotka Hanna lukee",
      blocks: [
        {
          table: {
            head: ["Kohta", "Mitä etsit", "Kysy, jos sitä ei ole"],
            rows: [
              ["1. Kesto", "Milloin sopimus päättyy, ja voiko sitä jatkaa?", "”Saanko jatkaa sopimusta ensimmäisenä?”"],
              ["2. Korotus", "Milloin vuokra nousee ja enintään paljonko?", "”Mikä on suurin korotus vuodessa?”"],
              ["3. Takuumaksu", "Paljonko, milloin se palautetaan ja mitä siitä voi vähentää?", "”Kuinka pian saan sen takaisin, kun lähden?”"],
              ["4. Korjaukset", "Kuka maksaa putket, sähköt, katon ja ilmanvaihdon?", "”Jos seinän sisällä vuotaa putki, kuka maksaa?”"],
              ["5. Lopetus", "Mikä on irtisanomisaika, ja mitä lähteminen maksaa?", "”Montako kuukautta ennen minun pitää ilmoittaa?”"],
            ],
          },
        },
        { h3: "Kesto ja jatkaminen" },
        { p: "Kynsisalonki sijoittaa tilaan rahaa: vesipisteet, pölynpoisto, valot, kyltti. Oletetaan, että ne maksavat 6 000 euroa. Kahden vuoden sopimuksessa se on 250 euroa kuussa, neljässä vuodessa 125 euroa. Siksi jatkamisesta kannattaa kysyä heti alussa." },
        { h3: "Lopetus ennen aikojaan" },
        { p: "Kukaan ei avaa salonkia sulkeakseen sen, mutta sairaus tai muutto voi muuttaa suunnitelmat. Jos irtisanomisaika on kolme kuukautta ja vuokra 1 500 euroa, tarvitset siihen 4 500 euroa. Kysy myös, saatko etsiä tilalle uuden vuokralaisen." },
      ],
    },
    {
      id: "vuokran-korotus",
      title: "Vuokran korotus: milloin ja enintään paljonko?",
      blocks: [
        { img: { src: shot("tang-gia-khi-nao"), w: 900, h: 980, alt: "Videon kuva toisesta kohdasta ”Vuokran korotus”: milloin ja paljonko?", caption: "Ilman ylärajaa et voi suunnitella." } },
        { p: "Lause ”vuokraa voidaan tarkistaa” ei auta laskemisessa. Tässä on kaksi eri korotusta, kun vuokra on esimerkiksi 1 500 euroa kuussa:" },
        {
          table: {
            head: ["Vuosi", "Enintään 5 %", "10 %"],
            rows: [
              ["1. vuosi", "1 500 €", "1 500 €"],
              ["2. vuosi", "1 575 €", "1 650 €"],
              ["3. vuosi", "Noin 1 654 €", "1 815 €"],
            ],
          },
        },
        { p: "Toisena ja kolmantena vuonna 10 prosentin korotus maksaa yhteensä noin 2 835 euroa enemmän. Eron tekee yksi rivi sopimuksessa. Samalla kasvaa vuokran osuus jokaisissa kynsissä. Sen voit laskea artikkelin [paljonko yksistä kynsistä jää](lesson:loi-nhuan-mot-bo-mong) avulla." },
      ],
    },
    {
      id: "takuumaksu-ja-korjaukset",
      title: "Takuumaksu ja korjaukset",
      blocks: [
        { img: { src: shot("tien-coc-tra-lai"), w: 900, h: 980, alt: "Videon kuva kolmannesta kohdasta ”Takuumaksu”: milloin takaisin?", caption: "Kysy summan lisäksi myös päivä." } },
        { p: "Takuumaksusta tulee helposti riitaa, kun vuokralainen lähtee. Sopimuksessa pitäisi lukea summa, palautuspäivä ja se, mitä siitä saa vähentää. Sinun tehtäväsi on kerätä todisteet. Kun saat avaimet, kuvaa seinät, lattia, katto, altaat ja pistorasiat ja lähetä kuvat vuokranantajalle. Ennen kuin poraat tai maalaat, kysy, pitääkö tila palauttaa entiselleen." },
        { img: { src: shot("ai-tra-tien-sua"), w: 900, h: 980, alt: "Videon kuva neljännestä kohdasta ”Korjaukset”: kuka maksaa?", caption: "Jos putki hajoaa lauantaina, kuka soittaa putkimiehen?" } },
        { p: "Salonki käyttää paljon vettä ja sähköä, joten tämä kohta on sille tärkeämpi kuin vaatekaupalle. Voit ehdottaa esimerkiksi, että vuokranantaja vastaa rakennuksesta eli katosta, seinien sisällä olevista putkista ja pääsähköistä ja sinä vastaat siitä, mitä olet itse asentanut. Ratkaisevaa on silti se, mitä sopimuksessa lukee. Kysy vielä, mitä vuokralle tapahtuu, jos vika sulkee salongin useaksi päiväksi." },
      ],
    },
    {
      id: "puhu-vuokranantajalle",
      title: "Näin pyydät muutosta ystävällisesti",
      blocks: [
        { p: "Seuraavana päivänä Hanna kysyy: ”Korotus enintään viisi prosenttia vuodessa. Voimmeko kirjata sen?” Vuokranantaja suostuu. Aina se ei mene näin helposti, mutta kysymättä Hanna ei olisi saanut mitään." },
        { img: { src: shot("xin-ghi-muc-tang"), w: 900, h: 980, alt: "Videon kuvassa Hannan viestit: korotus enintään 5 % vuodessa, voimmeko kirjata sen?", caption: "Yksi selvä luku ja ystävällinen kysymys." } },
        { ul: [
          "**Pyydä yhtä tai kahta tärkeintä asiaa**, älä kymmentä.",
          "**Kerro syy**: ”Minun pitää tietää vuokra etukäteen, jotta voin maksaa palkat ajallaan.”",
          "**Tarjoa jotain**: pidempi sopimus, maksu aina samana päivänä, siistinä pidetty tila.",
          "**Jos vastaus on ei, jatka**: ”Mikä sinulle sopisi?”",
        ] },
        { p: "Kirjoittakaa sovittu asia paperille ja allekirjoittakaa molemmat. Vuokranantajasi voi pitää joka lupauksensa, mutta kolmen vuoden päästä vastassa voi olla joku muu. Lähetä yhteenveto, kun odotat uutta versiota:" },
        { note: "”Kiitos tapaamisesta. Varmistan vielä, että ymmärsin oikein: vuokra nousee enintään 5 % vuodessa, sinä vastaat seinien sisällä olevista putkista, ja minä ilmoitan kolme kuukautta ennen, jos lähden. Lisätäänkö nämä sopimukseen ennen kuin allekirjoitamme?”", kind: "tip", title: "Viesti tapaamisen jälkeen" },
        { p: "Viestin avulla molemmat muistavat asian samalla tavalla. Se ei korvaa allekirjoitettua sopimusta." },
      ],
    },
    {
      id: "milloin-asiantuntija",
      title: "Milloin kannattaa kysyä asiantuntijalta?",
      blocks: [
        { p: "Pyydä apua ennen allekirjoitusta, jos sopimus on pitkä, kestää monta vuotta, vaatii henkilökohtaisen takauksen tai on kielellä, jota et lue sujuvasti. Sama koskee lausetta, jota et ymmärrä vielä kolmannellakaan lukukerralla. Vertaa palkkiota siihen, mihin sitoudut: 1 500 euroa kuussa on kolmessa vuodessa 54 000 euroa, vaikka vuokra ei nousisi lainkaan." },
        { p: "Ota mukaan sopimus, kysymyksesi ja [salongin kuukausikulut](lesson:tach-tien-tiem-tien-nha). Kerää myös [puskuri hiljaisia kuukausia varten](lesson:thang-dong-thang-vang), sillä vuokra ei laske, vaikka asiakkaita olisi vähemmän." },
      ],
    },
  ],
  howTo: {
    title: "Luonnoksesta allekirjoitukseen",
    id: "ennen-allekirjoitusta",
    after: "milloin-asiantuntija",
    steps: [
      { name: "Pyydä kopio", text: "Pyydä myös liitteet ja pohjapiirros. Sopikaa päivä, jolloin vastaat." },
      { name: "Etsi viisi kohtaa", text: "Kesto, korotus, takuumaksu, korjaukset, irtisanominen. Alleviivaa jokaisen vastaus." },
      { name: "Kirjoita kysymykset", text: "Yksi lyhyt kysymys jokaisesta asiasta, joka puuttuu tai on epäselvä." },
      { name: "Keskustele ja tarkistuta", text: "Puhu ensin vuokranantajan kanssa. Jos sopimus on pitkä tai vaikea, anna asiantuntijan lukea uusi versio." },
      { name: "Allekirjoita ja tallenna", text: "Molemmat allekirjoittavat ja saavat oman kappaleen. Merkitse kalenteriin päättymispäivä ja viimeinen irtisanomispäivä." },
    ],
  },
  faq: [
    { q: "Kuinka pitkä liiketilan vuokrasopimuksen pitäisi olla?", a: "Se riippuu siitä, paljonko sijoitat tilaan ja kuinka varma olet. Lyhyestä on helpompi lähteä, pitkä antaa varmuutta. Yksi vaihtoehto on kohtuullinen kesto ja sopimukseen kirjattu oikeus jatkaa." },
    { q: "Paljonko liiketilan vuokra saa nousta?", a: "Yhtä lukua ei ole. Videon 5 prosenttia on esimerkki. Kysy lähialueen yrittäjiltä, tarkista säännöt ja pyydä sopimukseen yläraja." },
    { q: "Kuka maksaa, jos putki hajoaa?", a: "Sen ratkaisevat sopimus ja laki. Jos sopimuksessa ei puhuta asiasta, sopikaa siitä ja kirjatkaa se ennen allekirjoitusta." },
    { q: "Riittääkö vuokranantajan suullinen lupaus?", a: "Suullista lupausta on vaikea todistaa. Kirjoittakaa se paperille, lisätkää päivämäärä ja allekirjoittakaa molemmat." },
    { q: "Voiko liiketilan vuokrasopimuksen irtisanoa ennen aikojaan?", a: "Katso, mitä sopimus sanoo irtisanomisajasta ja ilmoitustavasta. Jos aikaisempaa lopetusta ei sallita, kysy asiantuntijalta ennen kuin lopetat vuokran maksamisen." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "thang-dong-thang-vang", "tach-tien-tiem-tien-nha", "tiem-moi-mo-ben-canh"],
};

export default article;
