import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-tre-hen/${name}.webp`;
const shot = (name: string) => `/wiki/khach-tre-hen/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "asiakas-myohassa-kynsisalongissa",
  lesson: "khach-tre-hen",
  category: "salon",
  title: "Asiakas myöhässä kynsisalongissa: kaksi vaihtoehtoa ja yksi selvä sääntö",
  metaTitle: "Asiakas myöhässä: mitä sanot ja mitä vielä ehtii?",
  metaDescription:
    "Asiakas myöhässä 20 minuuttia, ja seuraava on jo tulossa? Tarjoa kaksi vaihtoehtoa. Mukana valmiit lauseet, myöhästymissääntö ja ohje omien rajojen laskuun.",
  keyword: "asiakas myöhässä",
  keywords: ["myöhästyminen ajanvarauksesta", "salongin säännöt asiakkaille", "asiakas myöhästyy kynsihoidosta", "myöhästymissääntö salonkiin", "viesti kun salonki on myöhässä"],
  excerpt: "Asiakas tulee 20 minuuttia myöhässä, ja seuraava on jo matkalla. Tarjoa kaksi vaihtoehtoa, anna hänen valita ja kirjoita sääntö, jota koko salonki noudattaa.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-tre-hen"),
    alt: "Piirroskuva kynsisalongista: vasemmalla asiakas kiiruhtaa sisään myöhässä, oikealla poninhäntäinen tekijä näyttää peukkua",
  },
  takeaways: [
    "Laske ensin, **montako minuuttia** on aikaa ennen seuraavaa asiakasta. Lupaa vasta sitten.",
    "Tarjoa **kaksi vaihtoehtoa**: yksinkertaisemmat kynnet nyt tai samat kynnet toisena aikana.",
    "Älä moiti. Asiakas on tyytyväisempi, kun hän saa valita itse.",
    "Esimerkkisääntö: alle 10 minuuttia kaikki tehdään, 10–25 minuuttia yksinkertaisemmat, sen jälkeen uusi aika.",
    "Näytä sääntö jo varatessa. Jos salonki on myöhässä, kerro ajoissa ja pyydä anteeksi.",
  ],
  intro: [
    "Kun asiakas on myöhässä, tekijä joutuu valitsemaan kahden huonon vaihtoehdon väliltä. Jos hän tekee kaiken, seuraava asiakas odottaa. Jos hän kieltäytyy, juuri ovesta juossut asiakas pettyy ja tuoli jää tyhjäksi.",
    "Tämä artikkeli kuuluu videoon ”Asiakas 20 minuuttia myöhässä: tehdäänkö vai siirretäänkö?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Rajojen laskutapa ja valmiit viestit on lisätty tähän, jotta voit käyttää niitä omassa salongissasi.",
  ],
  sections: [
    {
      id: "paljonko-aikaa-on",
      title: "Laske ensin, paljonko aikaa on jäljellä",
      blocks: [
        { p: "Asiakkaan aika on kahdelta, mutta hän tulee 20 yli. ”Kamala ruuhka! Ehtisitkö silti tehdä kynnet?” Varattuihin kynsiin menee 90 minuuttia. Linan seuraava asiakas tulee puoli neljältä, joten aikaa on enää 70 minuuttia. Siitä puuttuu 20." },
        { img: { src: shot("con-70-phut"), w: 900, h: 980, alt: "Videon kuva ”Linan aika”: kynsiin menee 90 minuuttia, aikaa on 70 minuuttia, merkitty esimerkiksi", caption: "Tarvitaan 90 minuuttia, jäljellä on 70." } },
        { p: "Jos Lina tekee silti kaiken, hän on valmis kymmentä vaille neljä. Ajoissa tullut seuraava asiakas odottaa 20 minuuttia, ja sama viive voi siirtyä asiakkaalta toiselle iltaan asti." },
        { p: "Opeta kaikille sama lasku: **seuraavan asiakkaan aika miinus kello nyt, miinus muutama minuutti siivoukseen**. Valitse sitten työ, joka mahtuu siihen. Tätä varten täytyy tietää, kauanko työt oikeasti kestävät. Ota siis tällä viikolla aikaa muutamasta suosituimmasta." },
      ],
    },
    {
      id: "kaksi-vaihtoehtoa",
      title: "Tarjoa kaksi vaihtoehtoa, asiakas päättää",
      blocks: [
        { p: "Hanna neuvoo, ettei Linan tarvitse vastata ”kyllä” tai ”ei”. Hän tarjoaa kaksi asiaa, jotka salonki pystyy tekemään hyvin, ja asiakas valitsee." },
        { h3: "Vaihtoehto 1: yksinkertaisemmat kynnet heti" },
        { p: "Yksivärinen geelilakkaus vie 60 minuuttia. Kun aloitetaan 14.20, kynnet ovat valmiit 15.20. Pöydän pyyhkimiseen ja välineiden vaihtoon jää kymmenen minuuttia." },
        { img: { src: shot("lam-gon-ngay-bay-gio"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä vaihtoehdosta ”Yksinkertaiset, heti nyt”: yksivärinen geelilakkaus, 60 minuuttia, ehtii juuri ajoissa", caption: "Vaihtoehto 1: valmista ajoissa." } },
        { p: "Yksinkertaisempi tarkoittaa, että **työtä on vähemmän**: ei koristelua, ei kiviä, yksi väri. Pohjatöitä ja kovetusaikaa ei lyhennetä. Hätäiset pohjatyöt näkyvät usein irtoiluna, ja vajaasti kovettunut geeli voi iholle joutuessaan aiheuttaa allergian." },
        { h3: "Vaihtoehto 2: samat kynnet, uusi aika" },
        { p: "Joku on odottanut juuri näitä kynsiä koko viikon. Tarjoa silloin tarkkaa aikaa, esimerkiksi tänään viideltä tai huomenaamulla yhdeksältä. Molempiin mahtuu koko 90 minuuttia. ”Laita viestiä, kun sopii” jää helposti siihen." },
        { img: { src: shot("giu-bo-doi-gio"), w: 900, h: 980, alt: "Videon kuva toisesta vaihtoehdosta ”Samat kynnet, uusi aika”: tänään 17.00 tai huomenaamulla 9.00, molemmissa koko 90 minuuttia", caption: "Vaihtoehto 2: koko 90 minuuttia, mutta myöhemmin." } },
        { p: "Vapaat ajat pitää nähdä heti. VaraaAissa jokaisella tekijällä on oma sarake [ajanvarauskalenterissa](lesson:lich-hen), joten Lina näkee, onko kello viisi vapaana, ja siirtää ajan saman tien." },
      ],
    },
    {
      id: "valmiit-lauseet",
      title: "Mitä sanot, kun asiakas on myöhässä",
      blocks: [
        { p: "Lina kysyy: ”Tehdäänkö nyt yksinkertaiset, vai siirretäänkö viiteen, niin ehditään rauhassa?” Kukaan ei moiti ketään. Asiakas valitsee yksinkertaiset ja lähtee ajoissa." },
        {
          table: {
            head: ["Tilanne", "Voit sanoa"],
            rows: [
              ["Asiakas on juuri juossut sisään", "”Istu hetki ja vedä henkeä. Katson kellon, niin mietitään.”"],
              ["Hän haluaa silti kaiken", "”Joutuisin kiirehtimään, eikä jälki olisi silloin hyvä. Sopisiko kello viisi?”"],
              ["Hän viestittää ruuhkasta", "”Ei hätää, aja rauhassa. Jos olet täällä 14.10, ehdimme tehdä kaiken. Sen jälkeen teemme yksinkertaisemmat.”"],
              ["Aika ei riitä kumpaankaan", "”En ehdi enää tehdä hyvää jälkeä. Vapaana on tänään kello 17 tai huomenna kello 9. Kumpi sopii?”"],
              ["Vakioasiakas on aina myöhässä", "”Varataanko sinulle päivän viimeinen aika? Silloin pieni myöhästyminen ei haittaa.”"],
            ],
          },
        },
        { note: "Mainitse kello yhden kerran ja siirry sitten väreihin. Asiakas tietää jo olevansa myöhässä.", kind: "tip", title: "Kerta riittää" },
      ],
    },
    {
      id: "myohastymissaanto",
      title: "Sääntö: 10 minuuttia ja 25 minuuttia",
      blocks: [
        { p: "Jos jokainen tekijä päättää itse, asiakas ihmettelee ennen pitkää, miksi 15 minuuttia kävi viimeksi mutta ei tänään. Siksi Hanna tekee koko salongille kolme rajaa." },
        { img: { src: shot("luat-di-tre"), w: 900, h: 980, alt: "Videon kuva ”Myöhästymisen sääntö”: alle 10 minuuttia kaikki tehdään, 10–25 minuuttia yksinkertaisemmat kynnet, yli 25 minuuttia uusi aika", caption: "Kolme rajaa ja sama vastaus kaikilta." } },
        { p: "Luvut 10 ja 25 ovat esimerkkejä. Näin ne syntyvät, kun varattu työ kestää 90 minuuttia:" },
        {
          table: {
            head: ["Myöhässä", "Aikaa jäljellä", "Mitä ehtii"],
            rows: [
              ["10 min", "80 min", "Kaikki, mutta työ menee 10 minuuttia yli. Asiakkaiden välissä pitää olla taukoa"],
              ["20 min", "70 min", "60 minuutin työ ja 10 minuuttia siivoukseen"],
              ["25 min", "65 min", "60 minuutin työ ja 5 minuuttia siivoukseen"],
              ["30 min", "60 min", "Työ mahtuisi, mutta siivoukseen ei jää aikaa. Varataan uusi aika"],
            ],
          },
        },
        { p: "Yläraja on siis koko työ (90) miinus yksinkertainen työ (60) miinus siivous (5). Alaraja riippuu siitä, paljonko asiakkaiden välissä on taukoa. Jos ajat ovat aivan peräkkäin, käytä viittä minuuttia tai lisää siivousaika, kun [syötät palvelut](lesson:dich-vu)." },
        { p: "Veloita siitä työstä, jonka teit, hinnaston mukaan. Myöhästymismaksu ja ennakkomaksun pitäminen ovat eri asia, ja säännöt vaihtelevat maittain. Tarkista ne ensin. Aiheesta kertoo lisää artikkeli [ennakkomaksusta](lesson:dat-coc-giu-lich)." },
      ],
    },
    {
      id: "kerro-etukateen",
      title: "Kerro etukäteen ja pidä itsekin kiinni ajasta",
      blocks: [
        { p: "Sääntö näkyy ajanvarauksessa ja muistutusviestissä. Kun sen on lukenut etukäteen, se on helpompi hyväksyä. Lyhyt teksti riittää:" },
        { note: "”Odotamme sinua enintään 25 minuuttia. Jos myöhästyt alle 10 minuuttia, teemme kaiken. Jos myöhästyt 10–25 minuuttia, teemme yksinkertaisemmat kynnet. Sen jälkeen etsimme uuden ajan. Jos olet ruuhkassa, laita meille viesti.”", kind: "tip", title: "Teksti, jonka voit kopioida" },
        { p: "VaraaAissa voit lisätä tämän [peruutuskäytäntöön](lesson:thanh-toan-chinh-sach). Asiakas näkee sen heti varauksen jälkeen ja vahvistussähköpostissa." },
        { p: "Sama koskee salonkia. Jos olette myöhässä, kerro siitä ennen kuin seuraava asiakas lähtee kotoa: ”Olemme pahoillamme, aikataulumme on 15 minuuttia myöhässä. Pääsetkö 15.45, vai haluatko toisen ajan?” Hänkin saa kaksi vaihtoehtoa." },
      ],
    },
  ],
  howTo: {
    title: "Ota sääntö käyttöön viikossa",
    id: "ota-kayttoon",
    after: "kerro-etukateen",
    steps: [
      { name: "Ota aikaa", text: "Kirjaa, kauanko suosituin työ kestää ja kauanko kestää yksinkertaisin työ, josta olet vielä ylpeä." },
      { name: "Valitse kaksi rajaa", text: "Ensimmäinen riippuu asiakkaiden välisestä tauosta. Toinen on koko työ miinus yksinkertainen työ miinus siivous." },
      { name: "Harjoitelkaa kysymys", text: "Kirjoita kahden vaihtoehdon kysymys paperille. Jokainen tekijä sanoo sen ääneen pari kertaa." },
      { name: "Julkaise sääntö", text: "Käytä samaa tekstiä varaussivulla, vahvistuksessa ja viesteissä." },
      { name: "Tarkista kuukauden päästä", text: "Laske myöhästyneet, yksinkertaistetut työt ja siirretyt ajat. Muuta rajoja tarvittaessa ja kerro siitä kaikille." },
    ],
  },
  faq: [
    { q: "Kauanko myöhästynyttä asiakasta pitää odottaa?", a: "Yhtä oikeaa lukua ei ole. Videon esimerkissä raja on 25 minuuttia, koska sen jälkeen yksinkertaisempikaan työ ei mahdu. Vähennä koko työn kestosta yksinkertaisen työn kesto ja siivous, niin saat oman rajasi." },
    { q: "Mitä teen, jos asiakas myöhästyy 20 minuuttia?", a: "Katso, montako minuuttia on seuraavaan asiakkaaseen. Tarjoa työtä, joka mahtuu siihen, tai samaa työtä toisena aikana. Asiakas valitsee." },
    { q: "Voiko myöhästymisestä periä maksun?", a: "Videossa maksua ei käytetä. Jos haluat periä sellaisen, asiakkaan pitää tietää siitä jo varatessaan. Tarkista ensin, mitä kuluttajansuojaa koskevat säännöt sanovat." },
    { q: "Entä jos myöhästyneen jälkeen ei ole ketään?", a: "Silloin voit tehdä kaiken, jos tekijä pääsee jäämään. Sano esimerkiksi: ”Tänään kävi tuuri, seuraava aika on vapaa.” Näin asiakas ymmärtää, että se oli poikkeus." },
  ],
  related: ["dat-coc-giu-lich", "mat-khach-vi-dat-lich-tin-nhan", "lich-hen", "thanh-toan-chinh-sach"],
};

export default article;
