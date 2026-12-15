import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-ten-tiem/${name}.webp`;
const shot = (name: string) => `/wiki/dat-ten-tiem/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-nimi-nelja-testia",
  lesson: "dat-ten-tiem",
  category: "salon",
  title: "Salongin nimi: neljä testiä ja tarkistukset ennen kuin tilaat kyltin",
  metaTitle: "Salongin nimi: neljä testiä ennen kyltin tilaamista",
  metaDescription:
    "Millainen salongin nimi jää mieleen ja löytyy netistä? Neljä testiä: puhelin, haku, uudet palvelut ja viisi vuotta. Näin tarkistat myös, onko nimi vapaa.",
  keyword: "salongin nimi",
  keywords: ["kynsisalongin nimi", "kampaamon nimi ideoita", "yrityksen nimen tarkistus", "onko yrityksen nimi vapaa", "salongin nimen vaihtaminen"],
  excerpt: "Kynsiprinsessa, Byutii Stailz vai Hanna 2? Hanna kokeilee jokaista nimeä neljällä tavalla ja huomaa, että vakioasiakkaat ovat keksineet nimen jo kauan sitten.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-dat-ten-tiem"),
    alt: "Piirroskuva: vasemmalla salongin nelihenkinen tiimi hurraa, oikealla salonkiyrittäjällä on puhelin kädessä",
  },
  takeaways: [
    "Sano nimi **puhelimessa**. Jos se kirjoitetaan väärin, asiakaskin hakee väärällä nimellä.",
    "Etsi nimeä netistä ja kartalta. **Onko se jo jollakin lähistöllä?**",
    "Kynsistä kertova nimi jää ahtaaksi, kun tarjolla on myös hiuksia ja ripsiä.",
    "Kysy itseltäsi, pidätkö nimestä vielä **viiden vuoden päästä**.",
    "Tarkista yritysrekisteri, tavaramerkit, verkko-osoite ja some **ennen kyltin tilaamista**.",
  ],
  intro: [
    "Salongin nimi herättää mielipiteitä koko tiimissä. Mia ehdottaa Kynsiprinsessaa. Ella haluaa nimeksi Byutii Stailz. Lina vitsailee: ”Hanna Kaksi, koska tämä on toinen salonkisi.” Kaikkia naurattaa, mutta Hannalla on vielä kaksi kysymystä. Muistaako asiakas nimen, ja löytääkö hän sen?",
    "Tämä artikkeli kuuluu videoon ”Salongin nimi: neljä testiä ennen kylttiä” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Tarinan hahmot ja kaikki salonkien nimet on keksitty. Vertailutaulukko, tarkistuslista ja ohjeet nimen vaihtamiseen on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "nimien-keksiminen",
      title: "Anna koko tiimin keksiä nimiä",
      blocks: [
        { img: { src: shot("ca-nhom-nghi-ten"), w: 900, h: 980, alt: "Videon kuva ”Tiimi keksii nimiä”: Mian Kynsiprinsessa, Ellan Byutii Stailz ja Linan Hanna 2", caption: "Ensin kerätään, vasta sitten arvioidaan." } },
        { p: "Tiimin kannattaa olla mukana, sillä he sanovat nimen asiakkaille joka päivä. Jokainen kirjoittaa viisi nimeä, eikä ketään vielä arvostella. Jos ideoita ei tule, kokeilkaa näitä suuntia:" },
        { ul: [
          "Ihminen: miksi vakioasiakkaat kutsuvat sinua jo nyt?",
          "Paikka: katu, kaupunginosa, puu oven edessä.",
          "Tunnelma: rauhallinen, lämmin, valoisa.",
          "Lyhyt sana, joka toimii useammalla kielellä, jos asiakkaasi puhuvat eri kieliä.",
          "Salongin oma tarina, jonka voi kertoa yhdellä lauseella.",
        ] },
        { p: "Valitkaa kolme tai neljä nimeä testattavaksi. Sano heti alussa, että yrittäjä päättää lopuksi. Silloin kukaan ei pahoita mieltään myöhemmin." },
      ],
    },
    {
      id: "puhelintesti",
      title: "Testi 1: sano nimi puhelimessa",
      blocks: [
        { img: { src: shot("doc-ten-qua-dien-thoai"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä testistä: ”Sano se puhelimessa. Kirjoitetaanko oikein?”", caption: "Soita ihmiselle, joka ei ole nähnyt nimeä." } },
        { p: "Soita kolmelle tutulle, sano nimi kerran ja pyydä heitä lähettämään viestinä, mitä he kuulivat. Älä tavaa. Jos kaikki kirjoittavat oikein, nimi pääsee jatkoon. Jos kaksi kolmesta erehtyy, mieti uudestaan. Ystävältään salongista kuullut asiakas on samassa tilanteessa: hän kuulee nimen kerran ja hakee sitä kotona." },
        { p: "Erikoinen kirjoitusasu kompastuu yleensä tähän. Byutii Stailz kuullaan ja kirjoitetaan ”Beauty Styles”, ja hakutuloksiin tulee muita salonkeja." },
      ],
    },
    {
      id: "kolme-muuta-testia",
      title: "Testit 2, 3 ja 4: varattu, liian ahdas vai pian vanhentunut?",
      blocks: [
        { p: "**Hae nimeä.** Kirjoita hakuun nimi ja kaupunki, katso sitten kartta ja some. Jos lähellä on samanniminen tai melkein samanniminen salonki, hylkää nimi. Muuten heidän pettynyt asiakkaansa voi jättää arvostelun sinun sivullesi." },
        { p: "**Ajattele uusia palveluja.** Hannan toisessa salongissa tehdään kynsiä, hiuksia ja ripsiä. Pelkistä kynsistä kertova nimi saa hiusasiakkaan luulemaan, että hän on väärässä paikassa. Vaikka et vielä suunnittelisi [uutta palvelua](lesson:them-dich-vu-moi), kyltti on seinässä vuosia." },
        { p: "**Hyppää viisi vuotta eteenpäin.** Muodikas nimi vanhenee nopeasti. Kuvittele vastaavasi sillä puhelimeen kaksikymmentä kertaa päivässä. Jos se nolottaa jo nyt, vastaus on selvä." },
      ],
    },
    {
      id: "testin-tulos",
      title: "Tulos: kolme hauskaa nimeä, eikä yksikään kelpaa",
      blocks: [
        { img: { src: shot("ket-qua-bon-phep-thu"), w: 900, h: 980, alt: "Videon kuva ”Testin tulos”: Kynsiprinsessa, hiusasiakas epäröi ovella; Byutii Stailz, kukaan ei osaa kirjoittaa sitä; Hanna 2, missä on Hanna 1?", caption: "Jokainen nimi kaatuu eri syystä." } },
        { p: "Tässä ovat tarinan tulokset rinnakkain. Viimeisessä sarakkeessa on nimi, jonka Hanna löysi lopuksi." },
        {
          table: {
            head: ["Testi", "Kynsiprinsessa", "Byutii Stailz", "Hanna 2", "Hannan luona"],
            rows: [
              ["Kirjoitetaan oikein", "Kyllä", "Ei onnistu keneltäkään", "”Kaksi” vai ”2”?", "Kyllä"],
              ["Sopii hiuksiin ja ripsiin", "Ei", "Kyllä", "Kyllä", "Kyllä"],
              ["Mitä asiakas ajattelee", "Väärä paikka hiuksille", "Miten tuo kirjoitetaan?", "Missä on Hanna 1?", "Niinhän minä aina sanon"],
            ],
          },
        },
        { p: "Hanna 2 on hauska, jos tuntee tarinan. Muille siitä jää kysymys, johon tiimi joutuisi vastaamaan joka päivä." },
        { p: "Sitten Hanna muistaa, mitä vakioasiakkaat sanovat: ”Mennään Hannan luo.” He olivat jo valinneet nimen, ja siitä syntyi Hannan luona. Lue omia vanhoja viestejäsi ja arvostelujasi. Millä nimellä sinun salonkiasi kutsutaan?" },
        { note: "Omassa nimessä on myös huono puoli. Asiakas voi odottaa juuri sinua, ja salongin myyminen voi olla hankalampaa. Hanna hyväksyy tämän, sillä jokainen kävijä on Hannan luona, teki kynnet kuka tahansa. Aiheesta kerrotaan lisää artikkelissa [kaikki haluavat omistajan tuoliin](lesson:khach-chi-chon-chu-tiem).", kind: "info", title: "Oma nimi salongin nimenä" },
      ],
    },
    {
      id: "onko-nimi-vapaa",
      title: "Onko nimi vapaa? Tarkista ennen kyltin tilaamista",
      blocks: [
        { img: { src: shot("ten-con-trong-khong"), w: 900, h: 980, alt: "Videon kuva ”Onko nimi vapaa?”: yritysrekisteri, tarkista ennen kylttiä; verkko-osoite, kokeile hakea; some, sama nimi on helppo muistaa", caption: "Kolme paikkaa ja yksi iltapäivä." } },
        { p: "Vaikka nimi miellyttäisi, sitä ei välttämättä saa käyttää. Hanna tarkistaa kolme paikkaa ennen kuin maksaa kenellekään. Lisää listalle tavaramerkit, sillä nimi voi kuulua jollekin, vaikka sitä ei näkyisi yritysrekisterissä." },
        {
          table: {
            head: ["Missä", "Mitä teet"],
            rows: [
              ["Yritysrekisteri", "Hae nimeä [PRH:n](https://www.prh.fi) nimihaulla ja [YTJ:stä](https://www.ytj.fi). Muualla kuin Suomessa kysy oman maasi rekisteristä"],
              ["Tavaramerkit", "Hae nimeä PRH:n ja EU:n tavaramerkkitiedoista. Kysy asiantuntijalta, jos löydät jotain samankaltaista"],
              ["Verkko-osoite", "Kokeile osoitetta väliviivalla ja ilman. Vältä osoitetta, joka eroaa toisesta salongista yhdellä kirjaimella"],
              ["Some", "Etsi samaa nimeä kaikista kanavista, joita käytät, ja varaa tunnukset samana päivänä"],
            ],
          },
        },
        { p: "Vapaa verkko-osoite ei tarkoita, että nimeä saa käyttää. Se voi silti olla jonkun rekisteröimä toiminimi tai tavaramerkki. Jos löydät samankaltaisen nimen, kysy neuvoa ennen kuin painatat mitään." },
        { p: "Kun olet varma, kirjoita nimi kaikkialla samalla tavalla: kylttiin, karttaan, someen ja VaraaAin [salonkiprofiiliin](lesson:ho-so-salon). Silloin asiakkaan on helpompi [löytää salonki Googlesta](lesson:tiem-vang-tim-tren-google)." },
      ],
    },
    {
      id: "nimen-vaihtaminen",
      title: "Entä jos avoinna olevan salongin nimi pitää vaihtaa?",
      blocks: [
        { p: "Vaihda nimi vain, jos vanhasta on oikeaa haittaa: asiakkaat päätyvät muualle, nimi on jo jollakin toisella tai palvelut ovat muuttuneet täysin. Kerro muutoksesta muutamaa viikkoa ennen ja pidä molemmat nimet jonkin aikaa esillä." },
        { note: "”Hei! Ensi kuusta alkaen nimemme on Hannan luona. Osoite, tiimi ja puhelinnumero pysyvät ennallaan, ja varauksesi on tallessa.”", kind: "tip", title: "Viesti vakioasiakkaille" },
        { p: "Toiselle salongille voi antaa saman nimen ja lisätä perään kaupunginosan. Asiakas näkee, että kuulutte yhteen, kunhan osoite on selvästi esillä. VaraaAissa jokaisella [toimipisteellä](lesson:chi-nhanh) on oma varaussivu ja osoite." },
      ],
    },
  ],
  howTo: {
    title: "Valitse nimi kolmessa päivässä",
    id: "kolmessa-paivassa",
    after: "nimen-vaihtaminen",
    lead: "Soita kylttitekijälle vasta, kun kaikki viisi kohtaa on tehty.",
    steps: [
      { name: "Päivä 1: kerää", text: "Jokainen kirjoittaa viisi nimeä. Katso vanhoista viesteistä, miksi asiakkaat kutsuvat salonkia. Jätä jäljelle kolme tai neljä." },
      { name: "Päivä 2: soita kolmelle", text: "Sano nimi kerran ja pyydä se viestinä takaisin. Hae sitten netistä ja kartalta." },
      { name: "Päivän 2 ilta: kaksi kysymystä", text: "Sopiiko nimi, jos palveluja tulee lisää? Pidätkö siitä viiden vuoden päästä?" },
      { name: "Päivä 3: tarkista, onko nimi vapaa", text: "Yritysrekisteri, tavaramerkit, verkko-osoite ja some. Kysy, jos jokin on liian lähellä." },
      { name: "Päätä kirjoitusasu", text: "Kirjoita muistiin isot kirjaimet, välit ja merkit ja lähetä kylttitekijälle täsmälleen sama teksti." },
    ],
  },
  faq: [
    { q: "Millainen on hyvä nimi salongille?", a: "Sen osaa kirjoittaa kerran kuultuaan, kukaan lähistöllä ei käytä sitä, ja se sopii, vaikka palveluja tulee lisää. Asiakkaiden jo käyttämä nimi on hyvä lähtökohta." },
    { q: "Pitääkö nimessä olla sana ”kynnet”?", a: "Se kertoo heti, mitä teette, mutta haittaa, jos lisäätte myöhemmin hiukset tai ripset. Voit pitää nimen yleisenä ja kirjoittaa palvelut pienemmälle riville sen alle." },
    { q: "Mistä näen, onko yrityksen nimi vapaa Suomessa?", a: "Hae nimeä PRH:n ja YTJ:n palveluista ja tarkista myös tavaramerkit. Epäselvässä tapauksessa kysy PRH:sta tai asiantuntijalta ennen kuin tilaat kyltin." },
    { q: "Verkko-osoite on vapaa. Saanko käyttää nimeä?", a: "Et välttämättä. Verkko-osoite, toiminimi ja tavaramerkki ovat eri asioita, joten tarkista kaikki kolme." },
    { q: "Kannattaako salonki nimetä itsensä mukaan?", a: "Se toimii, jos asiakkaat puhuvat salongista jo niin. Mieti kuitenkin, haluavatko kaikki silloin juuri sinut ja aiotko joskus myydä salongin." },
  ],
  related: ["gia-tiem-moi", "them-dich-vu-moi", "tiem-vang-tim-tren-google", "ho-so-salon"],
};

export default article;
