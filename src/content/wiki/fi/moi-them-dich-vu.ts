import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/moi-them-dich-vu/${name}.webp`;
const shot = (name: string) => `/wiki/moi-them-dich-vu/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "lisamyynti-kynsisalongissa",
  lesson: "moi-them-dich-vu",
  category: "salon",
  title: "Lisämyynti kynsisalongissa: näin tarjoat lisäpalvelua painostamatta",
  metaTitle: "Lisämyynti kynsisalongissa ilman painostusta",
  metaDescription:
    "Lisämyynti kynsisalongissa kolmessa vaiheessa: kysy ensin, tarjoa yhtä asiaa, kerro hinta ja pysähdy. Mukana valmiit lauseet tekijöille ja laskuesimerkki.",
  keyword: "lisämyynti kynsisalongissa",
  keywords: ["lisäpalvelut kynsihoitoon", "miten tarjota lisäpalvelua asiakkaalle", "lisämyynti kauneushoitolassa", "kynsiteknikon myyntilauseet", "keskiostoksen kasvattaminen salongissa"],
  excerpt: "Kolme tarjousta kerralla tuntuu tyrkyttämiseltä. Jos et tarjoa mitään, asiakas ei tiedä palvelusta. Näin tarjoat yhtä asiaa oikealla hetkellä.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-moi-them-dich-vu"),
    alt: "Piirroskuva kynsisalongista: vasemmalla poninhäntäinen tekijä näyttää peukkua, oikealla asiakas istuu odottamassa",
  },
  takeaways: [
    "**Kysy ensin** jotain asiakkaan kynsistä. Tarjoa vasta sitten.",
    "Tarjoa **vain yhtä asiaa**, joka sopii siihen, mitä asiakas juuri kertoi.",
    "Kerro hinta samassa lauseessa ja **pysähdy**.",
    "Jos asiakas sanoo ei, hymyile ja jatka työtä. Älä kysy uudestaan samalla käynnillä.",
    "Videon esimerkki: 10 asiakasta, joista 4 kokeilee 6 euron öljyhoitoa. Se on 24 euroa lisää päivässä.",
  ],
  intro: [
    "Lisämyynti kynsisalongissa kaatuu harvoin itse palveluun. Useammin se kaatuu tapaan, jolla sitä tarjotaan. Yksi tekijä luettelee koko hinnaston, toinen ei sano mitään, koska ei halua tyrkyttää. Kummassakin tapauksessa asiakas lähtee kotiin ilman palvelua, josta hän olisi ehkä pitänyt.",
    "Tämä artikkeli kuuluu videoon ”Tarjoa lisäpalvelua ilman painostusta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Kysymystaulukko, lauseet ja laskelmat on lisätty tähän, jotta voit käyttää niitä omassa salongissasi.",
  ],
  sections: [
    {
      id: "miksi-kolme-tarjousta-ei-toimi",
      title: "Miksi kolmeen tarjoukseen saa yhden vastauksen",
      blocks: [
        { p: "Asiakas istuu alas, ja Lina tarjoaa heti käsinaamiota, jalkakylpyä ja timantteja. Asiakas hymyilee vaivaantuneena: ”Ei kiitos, sama kuin ennen.” Palveluissa ei ole mitään vikaa. Lina vain tarjosi niitä ennen kuin tiesi, mitä asiakas tarvitsee." },
        { p: "Asiakkaan tuolissa kolme tarjousta tarkoittaa kolmea päätöstä ja kolmea hintaa, joita hän ei vielä tiedä. Helpoin tapa päästä tilanteesta on sanoa ”sama kuin ennen”." },
        { img: { src: shot("moi-nhieu-hay-khong-moi"), w: 900, h: 980, alt: "Videon kuva kahdesta tavasta: liikaa tarjoamista on painostusta, ja jos ei tarjoa mitään, asiakas ei tiedä", caption: "Kummallakin tavalla asiakas jää ilman sitä, mistä olisi voinut pitää." } },
        { p: "Vaikeneminenkaan ei auta. Harva lukee hinnastoa loppuun asti, ja vakioasiakas voi käydä vuoden tietämättä, että teillä saa kynsiin öljyhoidon." },
      ],
    },
    {
      id: "kolme-vaihetta",
      title: "Hannan kolme vaihetta",
      blocks: [
        { h3: "1. Kysy ensin" },
        { p: "”Ovatko kyntesi lohkeilleet viime aikoina?” Tähän on helppo vastata, koska mitään ei vielä myydä. Vastauksesta kuulet, mitä kannattaa tarjota ja kannattaako tänään tarjota mitään." },
        { img: { src: shot("hoi-truoc-mot-cau"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä vaiheesta ”Kysy ensin”: Linan puhekuplassa lukee Ovatko kyntesi lohkeilleet?", caption: "Ensin kysymys kynsistä, vasta sitten palvelu." } },
        { h3: "2. Tarjoa yhtä sopivaa asiaa" },
        { p: "Jos kynnet ovat kuivat, tarjoa hoitavaa öljyä. Jos lauantaina on häät, tarjoa kuviota yhteen kynteen. Jos mieleesi tulee kolme hyvää ideaa, valitse se, joka on lähimpänä asiakkaan sanoja. Muut ehtivät myöhemminkin." },
        { h3: "3. Kerro hinta ja pysähdy" },
        { p: "Lina sanoo: ”Kyntesi ovat vähän kuivat. Hoitava öljy maksaa 6 euroa. Haluatko kokeilla?” Lauseissa on syy, palvelu, hinta ja kysymys. Sen jälkeen Lina jatkaa työtään ja odottaa. Jos hiljaisuuden täyttää sanomalla ”se on tosi halpa” tai ”kaikki ottavat sen”, tarjous alkaa tuntua painostukselta." },
        { img: { src: shot("cau-moi-co-gia"), w: 900, h: 980, alt: "Videon kuva Linan kahdesta lauseesta: Kyntesi ovat vähän kuivat ja Hoitava öljy on 6 €. Haluatko?", caption: "Yksi syy, yksi palvelu, yksi hinta." } },
        { note: "Kerro hinta aina ennen kuin aloitat. Jos kuusi euroa tulee esiin vasta kassalla, asiakas varoo seuraavaakin tarjousta.", kind: "warn", title: "Ei yllätyksiä kassalla" },
      ],
    },
    {
      id: "kysymykset-ja-tarjoukset",
      title: "Mitä kysyt ja mitä tarjoat",
      blocks: [
        { p: "Taulukon rivit ovat esimerkkejä. Vaihda tilalle omat palvelusi ja hintasi ja ripusta lista taukotilan seinälle." },
        {
          table: {
            head: ["Kysyt tai huomaat", "Asiakas vastaa", "Voit sanoa"],
            rows: [
              ["”Ovatko kyntesi lohkeilleet?”", "”Joo, kärjet halkeilevat.”", "”Meillä on hoitava öljy, 6 euroa. Haluatko kokeilla?”"],
              ["”Onko jotain juhlaa tulossa?”", "”Lauantaina on häät.”", "”Tehdäänkö yhteen kynteen kuvio? Se maksaa …”"],
              ["”Onko ollut pitkä päivä?”", "”Seisoin aamuseitsemästä asti.”", "”Minulla on vartti aikaa. Haluaisitko jalkakylvyn? Se maksaa …”"],
              ["Asiakkaan kädet ovat kuivat", "”Talvella ne ovat aina tällaiset.”", "”Meillä on käsinaamio, se maksaa … Lisätäänkö se?”"],
              ["Vastaukset ovat lyhyitä", "”Ihan hyvin menee.”", "”Hyvä, tehdään sama kuin ennen.” Tänään et tarjoa mitään."],
            ],
          },
        },
        { p: "Viimeinen rivi on yhtä tärkeä kuin muut. Kun asiakas huomaa, ettet tarjoa joka kerta jotain, hän luottaa sinuun enemmän silloin, kun tarjoat." },
        { note: "Jos iho on punainen, turvonnut tai kipeä tai kynsi on vaihtanut väriä ilman selvää syytä, älä myy hoitoa. Lopeta ja lue [varoitusmerkeistä asiakkaan kynsissä](lesson:mong-co-dau-hieu-la). Älä myöskään lupaa, että öljy parantaa kynnet.", kind: "warn", title: "Milloin ei pidä tarjota" },
      ],
    },
    {
      id: "asiakas-sanoo-ei",
      title: "Kun asiakas sanoo ei",
      blocks: [
        { p: "Lina hymyilee eikä kysy uudestaan. ”Selvä juttu” riittää, ja sitten jatketaan siitä, mistä puhuttiin. Älä kysy syytä äläkä laske hintaa siinä paikassa. Silloin ensimmäinen hinta alkaa näyttää ylihinnalta. Jos asiakas pyytää alennusta itse kynsistä, lue [miten alennuspyyntöön vastataan](lesson:khach-xin-bot-gia)." },
        { p: "Kirjoita jälkikäteen yksi rivi muistiin. VaraaAin [asiakasrekisterissä](lesson:khach-hang) jokaisella asiakkaalla on oma muistiinpano, jonka näkee vain salonki. ”Kysytty öljystä, ei kiinnosta” säästää seuraavaa tekijää kysymästä samaa. ”Kokeili öljyä, tykkäsi” antaa hyvän alun seuraavalle käynnille: ”Miltä kynnet tuntuivat öljyn jälkeen?”" },
      ],
    },
    {
      id: "paljonko-siita-tulee",
      title: "Paljonko yksi pieni lisäpalvelu tuo",
      blocks: [
        { p: "Videossa neljä asiakasta kymmenestä kokeilee 6 euron öljyä. Se on 24 euroa lisää päivässä." },
        { img: { src: shot("muoi-khach-bon-nguoi-thu"), w: 900, h: 980, alt: "Videon kuva: 10 asiakasta, 4 kokeilee, plus 24 € päivässä, merkitty esimerkiksi", caption: "4 × 6 € = 24 €. Luku on esimerkki, ei tavoite." } },
        { p: "Omassa salongissasi luku voi hyvin olla pienempi. Tässä sama lasku, kun asiakkaita on kymmenen päivässä ja työpäiviä 26 kuukaudessa:" },
        {
          table: {
            head: ["Moniko kymmenestä kokeilee", "Lisää päivässä", "Lisää kuukaudessa"],
            rows: [
              ["1", "6 €", "156 €"],
              ["2", "12 €", "312 €"],
              ["4", "24 €", "624 €"],
            ],
          },
        },
        { p: "Luvut ovat myyntiä, eivät voittoa. Jos 6 euron hintaan sisältyy Suomen yleinen arvonlisävero 25,5 %, jäljelle jää noin 4,78 euroa ennen tarvikkeita ja työaikaa. Aikakin maksaa: jos hoito kestää viisi minuuttia, neljä hoitoa vie 20 minuuttia päivässä. Täytenä päivänä seuraava asiakas voi joutua odottamaan. Loput laskusta löydät artikkelista [mitä yhdestä kynsisetistä jää](lesson:loi-nhuan-mot-bo-mong)." },
        { p: "Lisää palvelut [hinnastoosi](lesson:dich-vu) hinnan ja keston kanssa. VaraaAissa asiakas näkee ne jo aikaa varatessaan, ja jokainen tekijä kertoo saman hinnan." },
      ],
    },
  ],
  howTo: {
    title: "Harjoitelkaa yhdessä viikon ajan",
    id: "harjoitelkaa-viikko",
    after: "paljonko-siita-tulee",
    lead: "Aloittakaa yhdestä palvelusta. Se on helppo muistaa ja helppo laskea.",
    steps: [
      { name: "Valitse yksi palvelu", text: "Nopea ja edullinen palvelu, jota asiakkaat usein tarvitsevat. Laske ensin tarvikkeet ja minuutit." },
      { name: "Kirjoita kaksi lausetta", text: "Yksi kysymys ja yksi tarjous, jossa on hinta. Jokainen tekijä muokkaa ne omaan suuhunsa sopiviksi." },
      { name: "Harjoitelkaa kieltäytymistä", text: "Yksi esittää asiakasta ja sanoo ei. Toinen hymyilee, sanoo ”selvä juttu” ja vaihtaa aihetta." },
      { name: "Laske viikon ajan", text: "Kirjaa kaksi lukua: monelleko tarjottiin ja moniko kokeili. Älä vertaile tekijöitä toisiinsa." },
      { name: "Jutelkaa kymmenen minuuttia", text: "Pitäkää lause, joka toimi. Jos kukaan ei halunnut palvelua, vaihtakaa palvelu tai kysymys." },
    ],
  },
  faq: [
    { q: "Milloin lisäpalvelua kannattaa tarjota?", a: "Silloin, kun katsot asiakkaan kynsiä ja olette jo hetken jutelleet. Kysymys tuntuu silloin luontevalta. Heti ovella on liian aikaista, ja päällyslakan jälkeen öljyhoito on jo myöhässä." },
    { q: "Mitä teen, jos tekijät eivät halua myydä?", a: "Aloittakaa pelkästä kysymyksestä ilman tarjousta. Lisätkää muutaman päivän päästä yksi lause. Sano selvästi, että ei on hyväksyttävä vastaus eikä siitä moitita ketään." },
    { q: "Kannattaako lisämyynnille asettaa tavoitteita?", a: "Ole varovainen. Tavoite houkuttelee tarjoamaan kaikkea kerralla, ja juuri siitä asiakkaat eivät pidä. Laskekaa aluksi vain oppiaksenne. Jos haluat maksaa palkkion, sovi siitä kirjallisesti ja tarkista, mitä alan työehtosopimus sanoo." },
    { q: "Voinko tarjota samaa palvelua seuraavalla kerralla?", a: "Älä tarjoa uudestaan sitä, mistä asiakas kieltäytyi. Kysy silti kynsistä. Jos hän kertoo jotain uutta, voit tarjota jotain muuta, joka sopii siihen." },
  ],
  related: ["khach-xin-bot-gia", "loi-nhuan-mot-bo-mong", "dich-vu", "the-tich-diem-co-loi"],
};

export default article;
