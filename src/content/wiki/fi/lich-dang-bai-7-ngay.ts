import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lich-dang-bai-7-ngay/${name}.webp`;
const shot = (name: string) => `/wiki/lich-dang-bai-7-ngay/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "somekalenteri-kynsisalongille",
  lesson: "lich-dang-bai-7-ngay",
  category: "marketing",
  title: "Somekalenteri kynsisalongille: seitsemän päivää ja joka päivälle valmis idea",
  metaTitle: "Somekalenteri kynsisalongille: 7 päivän ideat",
  metaDescription:
    "Somekalenteri kynsisalongille maanantaista sunnuntaihin: idea joka päivälle, valmiit esimerkkitekstit ja ohje, jolla koko viikko syntyy yhdessä tunnissa.",
  keyword: "somekalenteri kynsisalongille",
  keywords: ["mitä julkaista somessa", "some-ideat kauneushoitolalle", "kynsisalongin Instagram", "julkaisuideat yritykselle", "somepostaukset etukäteen"],
  excerpt: "Kello on yhdeksän illalla, eikä julkaisuideaa löydy. Anna joka viikonpäivälle oma aihe, tee koko viikko tunnissa ja kerro aina lopuksi, missä ajan voi varata.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-lich-dang-bai-7-ngay"),
    alt: "Piirroskuva kynsisalongista: vasemmalla omistaja pitää puhelinta, oikealla poninhäntäinen tekijä kuvaa asiakkaan kynsiä",
  },
  takeaways: [
    "Anna jokaiselle viikonpäivälle **yksi pysyvä idea**. Illalla ei tarvitse enää miettiä.",
    "Kuvaa ja kirjoita **koko viikko kerralla** hiljaisena hetkenä. Siihen menee noin tunti.",
    "Tarkista vapaat ajat kalenterista juuri ennen julkaisua.",
    "Päätä joka julkaisu **yhteen riviin: missä ajan voi varata**.",
    "Kysy lupa, jos kuvassa on asiakkaan käsi tai kasvot tai työkaveri.",
  ],
  intro: [
    "Somekalenteri kynsisalongille kuulostaa isommalta kuin se on. Se on lista, jossa on seitsemän ideaa. Hanna tarvitsee sitä yhdeksältä illalla, kun hän pitää puhelinta kädessään eikä keksi mitään. Hän jättää julkaisun väliin, ja sivu on hiljaa kaksi viikkoa. Uusi asiakas voi jo epäillä, onko salonki edes auki.",
    "Tämä artikkeli kuuluu videoon ”Mitä julkaista tänään? 7 päivän julkaisulista salongille” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja. Esimerkkitekstit ja tunnin aikataulu on lisätty tähän. Muokkaa tekstejä, kunnes ne kuulostavat sinulta.",
  ],
  sections: [
    {
      id: "seitseman-ideaa",
      title: "Seitsemän päivää, seitsemän ideaa",
      blocks: [
        { p: "Lina sanoo sen näin: ”Kun joka päivälle on valmis idea, ei tarvitse miettiä.” Aiheet valitaan kerran, ja illalla riittää napin painallus." },
        {
          table: {
            head: ["Päivä", "Idea", "Esimerkkiteksti"],
            rows: [
              ["Maanantai", "Juuri valmistuneet kynnet", "”Maitoinen roosa, lyhyet kynnet. Sopii, jos naputat päivät näppäimistöä.”"],
              ["Tiistai", "Viikon vapaat ajat", "”Vapaana vielä keskiviikko kello 14 ja torstai kello 10.”"],
              ["Keskiviikko", "Vinkki, jolla kynnet kestävät", "”Tiskaa hanskat kädessä. Kuuma vesi ja pesuaine rasittavat kynsiä.”"],
              ["Torstai", "Salongin tekijä", "”Tässä on Lina. Hän rakastaa pieniä kukkia ja keittää vahvaa kahvia.”"],
              ["Perjantai", "Ennen ja jälkeen", "”Yksi lohjennut kulma, nyt korjattu. Pyyhkäise ja katso.”"],
              ["Lauantai", "Kulissien takana", "”Kello kahdeksan: pöydät pyyhitty, välineet valmiina, kahvi tippuu.”"],
              ["Sunnuntai", "Kysymys asiakkaille", "”Tummanpunaista vai kultaglitteriä juhliin?”"],
            ],
          },
        },
        { p: "Lue teksti ääneen. Jos et sanoisi niin asiakkaalle, kirjoita se uudestaan." },
      ],
    },
    {
      id: "maanantaista-torstaihin",
      title: "Maanantaista torstaihin: näytä, mitä teette joka päivä",
      blocks: [
        { p: "Maanantaihin tarvitset yhden hyvän kuvan. Jos kuvaatte yhdet kynnet päivässä, kuten osassa [kynsikuvat puhelimella](lesson:chup-anh-mong-dien-thoai), kuva on jo kansiossa. Kerro, kenelle kynnet sopivat tai kauanko niihin meni." },
        { p: "Tiistain julkaisu auttaa täyttämään tyhjiä aikoja. Mainitse kaksi tai kolme tarkkaa aikaa." },
        { img: { src: shot("thu-ba-gio-trong"), w: 900, h: 980, alt: "Videon kuva ”Tiistai: vapaat ajat tällä viikolla”", caption: "Tiistai: oikeat päivät ja kellonajat." } },
        { p: "Muista, että eilen vapaa aika voi olla tänään varattu. Katso [ajanvarauskalenteri](lesson:lich-hen) juuri ennen julkaisua ja päivitä teksti, kun aika menee. Jos samat tunnit ovat tyhjiä joka viikko, lue myös artikkeli [vilkkaista ja hiljaisista kuukausista](lesson:thang-dong-thang-vang)." },
        { p: "Keskiviikon vinkit saat asiakkaiden kysymyksistä: miksi geeliä ei saa repiä irti, milloin öljytä kynsinauhat, mitä tehdä katkenneelle kynnelle. Yksi kysymys on yksi julkaisu. Torstaina esittelet työkaverin, kun olet ensin kysynyt häneltä. Jos hän ei halua kasvojaan kuvaan, kuvaa kädet työssä." },
      ],
    },
    {
      id: "viikonloppu",
      title: "Perjantaista sunnuntaihin: katsottavaa ja juteltavaa",
      blocks: [
        { img: { src: shot("cuoi-tuan"), w: 900, h: 980, alt: "Videon kuva ”Viikonloppu”: perjantai ennen ja jälkeen, lauantai kulissien takana, sunnuntai kysy asiakkailta", caption: "Kolme kevyempää julkaisua." } },
        {
          ul: [
            "**Perjantai, ennen ja jälkeen.** Ota molemmat kuvat samassa paikassa, samassa valossa ja samasta kulmasta. Pyydä asiakkaalta lupa äläkä arvostele vanhoja kynsiä.",
            "**Lauantai, kulissien takana.** Järjestetty lakkahylly, puhtaat välineet, yhteinen lounas. Tarkista, ettei taustalla näy asiakkaan kasvoja, nimiä tai puhelinnumeroita.",
            "**Sunnuntai, kysymys.** Kysy jotain, mihin voi vastata parilla sanalla: lyhyet vai pitkät, kiiltävä vai matta. Vastaa niille, jotka kommentoivat.",
          ],
        },
        { p: "Sunnuntain vastauksista saat idean maanantaille. Jos moni valitsee matan, aloita viikko mattapintaisilla kynsillä." },
      ],
    },
    {
      id: "koko-viikko-tunnissa",
      title: "Koko viikko valmiiksi tunnissa",
      blocks: [
        { p: "Maanantaina Hannan salongissa on hiljaista. Silloin hän kuvaa ja kirjoittaa koko viikon. Aikaa kuluu tunti, eli kahdeksan tai yhdeksän minuuttia julkaisua kohti." },
        { img: { src: shot("chuan-bi-mot-lan"), w: 900, h: 980, alt: "Videon kuva, jossa lukee ”Tee kerralla koko viikko”", caption: "Yksi tunti, koko viikko." } },
        { p: "Tunnin voi jakaa esimerkiksi näin:" },
        {
          table: {
            head: ["Minuutit", "Tehtävä"],
            rows: [
              ["0–10", "Valitse maanantain ja perjantain kuvat ja tarkista, että lupa on kysytty"],
              ["10–25", "Ota puuttuvat kuvat: työkaveri, salongin nurkka, öljyä kynsinauhalle"],
              ["25–50", "Kirjoita seitsemän lyhyttä tekstiä, kaksi tai kolme lausetta kuhunkin"],
              ["50–60", "Lisää varausrivi ja tallenna luonnoksiksi tai ajasta julkaisut"],
            ],
          },
        },
        { p: "Facebookin ja Instagramin yritystileillä julkaisut voi ajastaa. Jos se tuntuu hankalalta, säilytä tekstit puhelimen muistiossa ja kopioi yksi päivässä. Aloita kellonajasta, jolloin asiakkaat yleensä viestittävät teille." },
        { note: "Kiireisellä viikolla riittävät maanantai, tiistai ja perjantai. Kolme julkaisua viikossa on helpompi pitää yllä kuin kymmenen peräkkäin ja sitten hiljaisuus.", kind: "tip", title: "Jos seitsemän on liikaa" },
      ],
    },
    {
      id: "missa-varataan",
      title: "Joka julkaisun loppuun: missä ajan voi varata",
      blocks: [
        { p: "Asiakas ihastuu kuvaan, mutta puhelinnumeroa pitäisi lähteä etsimään. Moni jättää sen tekemättä. Laita siksi sama viimeinen rivi joka julkaisuun, myös vinkkeihin ja kysymyksiin." },
        { img: { src: shot("cuoi-moi-bai"), w: 900, h: 980, alt: "Videon kuva ”Jokaisen lopussa: missä varataan”", caption: "Sama rivi joka kerta." } },
        {
          ul: [
            "”Katso vapaat ajat ja varaa tästä: (varauslinkki).”",
            "”Varauslinkki on profiilissamme. Se toimii myös keskiyöllä.”",
            "”Osoite ja vapaat ajat: (linkki). Jos jokin mietityttää, laita viestiä.”",
          ],
        },
        { p: "Instagramin kuvatekstissä linkkiä ei voi painaa. Pidä se profiilissa ja ohjaa asiakas sinne. VaraaAista salonki saa ilmaisen [varauslinkin](lesson:chia-se-link), josta asiakas valitsee palvelun, tekijän ja vapaan ajan. Artikkeli [ajanvarauksesta viesteillä](lesson:mat-khach-vi-dat-lich-tin-nhan) kertoo, mitä tapahtuu, kun viesti tulee kesken työn." },
        { p: "Älä arvioi tulosta pelkistä tykkäyksistä. Kysy uusilta asiakkailta, mistä he löysivät teidät, ja kirjaa vastaukset. Neljässä viikossa julkaisuja on 28, ja näet jo, mistä niistä puhutaan." },
      ],
    },
  ],
  howTo: {
    title: "Aloita ensimmäinen viikko",
    id: "ensimmainen-viikko",
    after: "missa-varataan",
    steps: [
      { name: "Tallenna lista", text: "Kopioi seitsemän ideaa ja laita lista paikkaan, jossa koko salonki näkee sen." },
      { name: "Varaa tunti", text: "Etsi kalenterista viikon hiljaisin hetki ja pidä se aina tähän." },
      { name: "Kuvaa ja kirjoita", text: "Yksi kuva ja kaksi tai kolme lausetta julkaisua kohti. Kysy lupa kaikilta, jotka näkyvät kuvissa." },
      { name: "Lisää varausrivi", text: "Liitä sama lause ja sama linkki kaikkiin seitsemään." },
      { name: "Julkaise ja vastaa", text: "Tarkista tiistain vapaat ajat samana päivänä. Käytä illalla muutama minuutti kommentteihin." },
    ],
  },
  faq: [
    { q: "Kuinka usein kynsisalongin kannattaa julkaista?", a: "Video ehdottaa, että kokeilet kaikkia seitsemää päivää, yksi idea päivässä. Jos se on liikaa, valitse kolme päivää ja pidä niistä kiinni." },
    { q: "Mitä kirjoitan kynsikuvan alle?", a: "Kerro väri, kenelle kynnet sopivat tai kauanko niihin meni. Kaksi tai kolme lausetta riittää. Lisää loppuun, missä ajan voi varata." },
    { q: "Voiko samoja ideoita käyttää joka viikko?", a: "Voi. Idea pysyy, kuva ja tarina vaihtuvat. Maanantaina on aina uudet kynnet, ja torstaina voi olla vuorossa toinen tekijä." },
    { q: "Tuoko päivittäinen julkaiseminen uusia asiakkaita?", a: "Sitä ei voi luvata. Se näyttää, että salonki on auki ja toiminnassa. Kysy uusilta asiakkailta, mistä he löysivät teidät, niin näet, mikä toimii teillä." },
  ],
  related: ["chup-anh-mong-dien-thoai", "chia-se-link", "thang-dong-thang-vang", "quang-cao-500-nghin"],
};

export default article;
