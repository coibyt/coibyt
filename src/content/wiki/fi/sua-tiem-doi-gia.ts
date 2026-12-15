import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/sua-tiem-doi-gia/${name}.webp`;
const shot = (name: string) => `/wiki/sua-tiem-doi-gia/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-remontti-ja-kustannukset",
  lesson: "sua-tiem-doi-gia",
  category: "salon",
  title: "Salongin remontti ja kustannukset: neljä sääntöä, joilla hinta ei karkaa",
  metaTitle: "Salongin remontti: 4 sääntöä, joilla hinta pysyy",
  metaDescription:
    "Salongin remontti venyy helposti yli budjetin. Neljä sääntöä: hinta joka työlle, lupa ennen lisätyötä, maksu vaiheittain ja raha yllätyksille. Malli mukana.",
  keyword: "salongin remontti",
  keywords: ["liiketilan remontin hinta", "salongin remontin kustannukset", "remonttitarjous liiketilaan", "lisätyöt remontissa", "kampaamon remontti"],
  excerpt: "Remonttimies sanoo noin 8 000 euroa. Kahden viikon päästä summa on 11 000 eikä mikään ole valmista. Hanna pitää päivän tauon, tekee neljä sääntöä ja järjestää työt uudestaan.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-sua-tiem-doi-gia"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä puhuu paperi kädessä keltakypäräisen remonttimiehen kanssa, oikealla yrittäjä istuu laskujen ääressä",
  },
  takeaways: [
    "”Noin” ei ole tarjous. Pyydä **hinta jokaisesta työstä** kirjallisena.",
    "Kuule lisätyön hinta ensin ja **anna lupa ennen kuin työ alkaa**.",
    "Maksa, **kun vaihe on valmis**. Pidä viimeinen erä itselläsi, kunnes kaikki on tarkistettu.",
    "Jätä rahaa yllätyksille. Hanna jättää 10 prosenttia.",
    "Sähkö ja vesi ensin, sitten maali ja peilit. Koristehyllyt ehtivät myöhemminkin.",
  ],
  intro: [
    "Salongin remontti kallistuu harvoin yhden ison asian takia. Hinta nousee pikkuhiljaa: yksi pistorasia, yksi peili ja yksi hylly kerrallaan. Hannalle luvattiin ”noin kahdeksantuhatta”. Kahden viikon päästä summa oli yksitoistatuhatta euroa, eikä mikään ollut valmista.",
    "Tämä artikkeli kuuluu videoon ”Salongin remontti kallistuu: neljä sääntöä” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna on keksitty hahmo ja summat ovat esimerkkejä. Mallitarjous, viesti remonttimiehelle ja maksusuunnitelma on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "mihin-raha-meni",
      title: "8 000 eurosta 11 000 euroon: mihin raha meni?",
      blocks: [
        { img: { src: shot("tien-sua-tang-len"), w: 900, h: 980, alt: "Videon kuva: ”8 000 → 11 000 € eikä valmista”, merkitty esimerkiksi", caption: "Kaksi viikkoa ja 3 000 euroa lisää." } },
        { p: "Hanna ei tilannut mitään suurta. Hän vain kysyi kerran päivässä: ”Voisitko tehdä vielä tämän?” Remonttimies teki, mutta kumpikaan ei puhunut hinnasta. Näin 3 000 euroa voi kertyä. Rivit on keksitty esimerkiksi:" },
        {
          table: {
            head: ["Lisätyö", "Lasku", "Summa"],
            rows: [
              ["Neljä pistorasiaa", "4 × 150 €", "600 €"],
              ["Kolme valopeiliä", "3 × 300 €", "900 €"],
              ["Puiset koristehyllyt", "Koko sarja", "1 500 €"],
              ["Yhteensä", "600 + 900 + 1 500", "3 000 €"],
            ],
          },
        },
        { p: "Jokainen rivi kuulostaa yksinään kohtuulliselta. Yhdessä ne ovat yli kolmanneksen alkuperäisestä hinnasta. Jos Hanna olisi nähnyt summan paperilla heti, hyllyt olisivat luultavasti jääneet odottamaan." },
      ],
    },
    {
      id: "hinta-joka-tyolle",
      title: "Sääntö 1: hinta jokaisesta työstä erikseen",
      blocks: [
        { img: { src: shot("bao-gia-tung-mon"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä säännöstä: ”Hinta joka työlle. Ei noin-hintoja”", caption: "Voit karsia vain sen, minkä näet." } },
        { p: "Pyöreä summa ei kerro, mitä siihen sisältyy. Et myöskään voi verrata kahta tekijää, jos toinen laskee mukaan jätteiden viennin ja toinen ei. Pyydä tarjous riveittäin:" },
        {
          table: {
            head: ["Työ", "Mitä tarjouksessa lukee", "Esimerkki"],
            rows: [
              ["Sähkö", "Pistorasioiden määrä ja paikat, valot, imurien virta", "1 800 €"],
              ["Vesi", "Pesupaikka, käsienpesuallas, viemäri", "1 400 €"],
              ["Maalaus", "Kerrokset, maalin tyyppi, seinien paikkaus", "1 200 €"],
              ["Peilit ja valaisimet", "Koko, kuka ostaa, kuka asentaa", "1 600 €"],
              ["Tiski ja pöydät", "Tehdäänkö uudet vai kootaanko valmiit", "1 200 €"],
              ["Siivous ja jätteet", "Montako kuormaa ja minne", "800 €"],
              ["Yhteensä", "Sisältyykö arvonlisävero", "8 000 €"],
            ],
          },
        },
        { p: "Tarkista, onko vero mukana. Kysy myös, mitä hintaan ei kuulu. Yllätykset löytyvät yleensä siitä vastauksesta." },
      ],
    },
    {
      id: "lupa-ja-maksu",
      title: "Säännöt 2 ja 3: lupa ennen työtä, maksu vaiheittain",
      blocks: [
        { p: "Kaikkia lisätöitä ei voi välttää. Jos seinän takaa löytyy huono putki, se on vaihdettava. Hanna ei kiellä lisätöitä, mutta hän haluaa kuulla hinnan ja viivästyksen ensin. Vastauksen hän antaa kirjallisesti." },
        { note: "”Hei! Jos jokin työ ei kuulu tarjoukseen, laita minulle viesti: mitä tehdään, mitä se maksaa ja montako päivää se vie lisää. Kun vastaan kyllä, voit aloittaa. Odotathan vastaustani ennen sitä.”", kind: "tip", title: "Viesti remonttimiehelle" },
        { p: "Kerro säännöstä myös perheelle ja tiimille. Ystävällinen ”tähän sopisi hylly” voi päätyä laskulle, joten luvan antaa vain yksi ihminen." },
        { p: "Maksamisessa toimii sama ajatus. Jos kaikki on maksettu ensimmäisenä päivänä, et voi enää vaikuttaa tahtiin. Mallitarjouksen voisi jakaa näin:" },
        {
          table: {
            head: ["Vaihe", "Valmis tarkoittaa", "Maksu"],
            rows: [
              ["Sähkö ja vesi", "Valot palavat, vesi tulee, mikään ei vuoda", "3 200 €"],
              ["Maalaus", "Kuiva, tasainen, ei läikkiä", "1 200 €"],
              ["Peilit, valaisimet, tiski, pöydät", "Kiinnitetty ja kokeiltu", "2 800 €"],
              ["Siivous ja pienet korjaukset", "Tila on käyty yhdessä läpi", "800 €"],
            ],
          },
        },
        { p: "Summa on edelleen 8 000 euroa. Tekijä voi pyytää ennakkoa materiaaleihin. Se sopii, kun kirjaatte, paljonko maksetaan, mihin raha menee ja mistä erästä se vähennetään. Säilytä kuitit." },
      ],
    },
    {
      id: "rahaa-yllatyksille",
      title: "Sääntö 4: kymmenen prosenttia sivuun",
      blocks: [
        { img: { src: shot("de-rieng-muoi-phan-tram"), w: 900, h: 980, alt: "Videon kuva neljännestä säännöstä: ”Rahaa yllätyksille, 10 % sivuun”, merkitty esimerkiksi", caption: "Kymmenen prosenttia on Hannan oma valinta." } },
        { p: "Kymmenen prosenttia 8 000 eurosta on 800 euroa. Hannalla pitäisi siis olla 8 800 euroa valmiina ennen aloitusta. Vanha talo voi vaatia enemmän. Kysy arviota ihmiseltä, joka on käynyt paikalla." },
        { p: "800 euroa ei olisi riittänyt 3 000 euron lisätöihin, eikä sen kuulukaan riittää. Se on varattu asioille, joita kukaan ei voinut nähdä, kuten huonolle putkelle. Peilit ja hyllyt ovat toiveita, ja niihin käytetään sääntöä kaksi. Uuden salongin koko budjetti on artikkelissa [mitä salongin avaaminen maksaa](lesson:mo-tiem-can-bao-nhieu-tien)." },
      ],
    },
    {
      id: "mika-ensin",
      title: "Mikä tehdään ensin ja mikä voi odottaa?",
      blocks: [
        { img: { src: shot("viec-nao-lam-truoc"), w: 900, h: 980, alt: "Videon kuva ”Mikä ensin?”: sähkö ja vesi, ilman niitä ei voi avata, ensin; maali ja peilit, valmiiksi tällä viikolla, sitten; koristehyllyt, kun asiakkaita on, ensi kuussa", caption: "Kysy jokaisesta työstä: voimmeko avata ilman tätä?" } },
        { p: "Hanna järjestää työt yhdellä kysymyksellä: voimmeko ottaa asiakkaita ilman tätä? Ilman sähköä ja vettä ei voi. Maalaamattoman seinän asiakas huomaa heti. Puuttuvaa hyllyä ei kaipaa kukaan." },
        { p: "Oikea järjestys säästää myös turhalta työltä. Johdot vedetään ennen maalausta. Piirrä [työpisteiden paikat](lesson:xep-cho-lam-trong-tiem) paperille ennen kuin sähkömies tulee, jotta pistorasiat osuvat pöytien kohdalle." },
        { p: "Jätä sähkö-, vesi- ja rakennetyöt ammattilaisille, joilla on niihin pätevyys. Osa muutoksista vaatii vuokranantajan suostumuksen tai luvan, joten kysy ennen kuin kukaan poraa. Katso [vuokrasopimuksesta](lesson:hop-dong-thue-mat-bang), kuka maksaa mitäkin ja pitääkö tila palauttaa ennalleen, kun muutat pois." },
      ],
    },
    {
      id: "valmista-11500-eurolla",
      title: "Lopulta 11 500 euroa ja ajoissa valmis",
      blocks: [
        { p: "Loppusumma oli 11 500 euroa. Se on 3 500 euroa enemmän kuin ”noin kahdeksantuhatta”, koska säännöt tulivat myöhässä. Kasvu kuitenkin hidastui: ennen sääntöjä hinta nousi 3 000 euroa, niiden jälkeen enää 500 euroa." },
        { p: "Myös aikataulu on rahaa. Jos vuokra on esimerkiksi 1 500 euroa kuussa, yksi päivä maksaa noin 50 euroa. Kymmenen päivän viivästys on 500 euroa vuokraa ilman yhtään asiakasta. Siksi lisätyön päivät ovat yhtä tärkeä tieto kuin sen hinta." },
        { p: "Avaa varauskalenteri vasta, kun sähkö ja vesi toimivat ja tiedät tilan luovutuspäivän. Aseta sitten [aukioloajat](lesson:gio-mo-cua) VaraaAihin, niin asiakas voi valita vain päiviä, jolloin olette oikeasti auki." },
      ],
    },
  ],
  howTo: {
    title: "Viisi vaihetta ennen remontin alkua",
    id: "ennen-remonttia",
    after: "valmista-11500-eurolla",
    lead: "Onko remontti jo kesken? Pyydä päivän tauko, kuten Hanna teki.",
    steps: [
      { name: "Listaa työt", text: "Tee kolme saraketta: pakko olla ennen avaamista, valmiiksi avajaisviikolla, ensi kuussa." },
      { name: "Pyydä tarjous riveittäin", text: "Lähetä sama lista kahdelle tai kolmelle tekijälle, niin voit verrata rivejä." },
      { name: "Sovi lisätöistä", text: "Mitä, paljonko ja montako päivää. Yksi ihminen antaa luvan kirjallisesti." },
      { name: "Jaa maksu eriin", text: "Kirjoita joka vaiheesta, mitä ”valmis” tarkoittaa, ja jätä viimeinen erä loppuun." },
      { name: "Siirrä yllätysraha sivuun", text: "Pidä se toisella tilillä, jottei se vaihdu huomaamatta peiliin." },
    ],
  },
  faq: [
    { q: "Paljonko salongin remontti maksaa?", a: "Hinta riippuu tilasta, työpisteiden määrästä ja siitä, paljonko sähköä ja vesipisteitä tarvitaan lisää. Tarinan 11 500 euroa on esimerkki. Pyydä omaan tilaasi kaksi tai kolme eriteltyä tarjousta." },
    { q: "Pitääkö remonttimiehelle maksaa ennakkoa?", a: "Ennakko materiaaleihin on tavallinen pyyntö. Kirjatkaa summa, käyttötarkoitus ja erä, josta se vähennetään. Älä maksa koko työtä ennen kuin se on valmis." },
    { q: "Budjetti on jo ylittynyt. Mitä teen?", a: "Pidä päivän tauko. Listaa valmiit, keskeneräiset ja aloittamattomat työt. Pyydä hinta jokaisesta jäljellä olevasta ja jätä pois se, mitä ette tarvitse avaamiseen." },
    { q: "Paljonko yllätyksiin kannattaa varata?", a: "Hanna varaa 10 prosenttia, ja se on hänen oma valintansa. Vanhassa talossa tai putkitöissä summa voi olla suurempi. Kysy paikalla käyneeltä ammattilaiselta." },
    { q: "Saako vuokratilaa remontoida?", a: "Lue vuokrasopimus ja kysy vuokranantajalta kirjallisesti ennen aloitusta. Seinät, putket, sähköt ja kyltti voivat vaatia suostumuksen tai luvan." },
  ],
  related: ["xep-cho-lam-trong-tiem", "mo-tiem-can-bao-nhieu-tien", "hop-dong-thue-mat-bang", "sang-lai-tiem-cu"],
};

export default article;
