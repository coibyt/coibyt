import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hai-tho-gian-nhau/${name}.webp`;
const shot = (name: string) => `/wiki/hai-tho-gian-nhau/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "riita-tyopaikalla-salongissa",
  lesson: "hai-tho-gian-nhau",
  category: "salon",
  title: "Riita työpaikalla: mitä teet, kun kaksi tekijää riitelee asiakkaiden kuullen",
  metaTitle: "Riita työpaikalla: 3 askelta salongin omistajalle",
  metaDescription:
    "Riita työpaikalla asiakkaiden kuullen? Vie tekijät erilleen, kuuntele kumpaakin viisi minuuttia ja sopikaa uusi sääntö. Mukana valmiit lauseet ja säännöt.",
  keyword: "riita työpaikalla",
  keywords: ["työntekijät riitelevät", "ristiriidat salongissa", "lainaamisen säännöt työpaikalla", "salongin pelisäännöt", "työkaverin kanssa riitaa"],
  excerpt: "”Kuka otti minun viilakoneeni?” ja koko salonki hiljenee. Älä tuomaroi heti. Kolme askelta ja lainaamisen säännöt auttavat, ettei sama toistu.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-hai-tho-gian-nhau"),
    alt: "Piirroskuva: vasemmalla kaksi tekijää on vihaisia toisilleen, oikealla samat tekijät nauravat yhdessä juoman äärellä",
  },
  takeaways: [
    "**Älä kysy asiakkaiden kuullen, kumpi on oikeassa.** Vie tekijät ensin erilleen.",
    "Pyydä asiakkailta anteeksi yhdellä lauseella. Syytä ei tarvitse kertoa.",
    "Kuuntele kumpaakin erikseen, **viisi minuuttia kerrallaan**, ilman keskeytyksiä.",
    "Istukaa kolmestaan alas ja sopikaa yksi uusi sääntö. Vanhoja ei kaivella.",
    "Nimi laitteeseen, kysy ennen lainaamista, palauta heti.",
  ],
  intro: [
    "Riita työpaikalla syttyy harvoin hiljaisena hetkenä. Salongissa se alkaa silloin, kun joka tuolissa istuu asiakas, kaikki ovat väsyneitä, kaksi tekijää tarvitsee samaa laitetta ja omistajalla on kädet täynnä töitä.",
    "Tämä artikkeli kuuluu videoon ”Kaksi tekijää riitelee asiakkaiden kuullen: 3 askelta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja Mia ovat keksittyjä hahmoja ja hinnat ovat esimerkkejä. Valmiit lauseet ja tarkemmat säännöt on lisätty tähän, jotta voit muokata niitä omaan salonkiisi.",
  ],
  sections: [
    {
      id: "asiakkaiden-kuullen",
      title: "Asiakkaiden kuullen: älä kysy, kumpi on oikeassa",
      blocks: [
        { p: "Salonki on täynnä, kun Lina huutaa: ”Kuka otti minun viilakoneeni?” Mia vastaa: ”Minähän vain lainasin sitä hetken!” Kolme asiakasta istuu vieressä. Koko salonki hiljenee." },
        { p: "Omistajan tekisi mieli ratkaista asia heti tai esittää, ettei kuullut mitään. Jos ratkaiset sen siinä, toinen nolataan asiakkaiden edessä. Jos olet hiljaa, huono tunnelma kestää iltaan asti. Hanna ei kysy, kumpi on oikeassa. Ei täällä, eikä juuri nyt." },
        {
          table: {
            head: ["Näin tulee helposti sanottua", "Sano mieluummin", "Miksi"],
            rows: [
              ["”Lopettakaa heti!”", "”Lina, tulisitko auttamaan takahuoneeseen?”", "Ketään ei nuhdella asiakkaiden edessä"],
              ["”Mia, miksi otit sen?”", "”Kuulin teitä molempia. Juttelen kohta kummankin kanssa.”", "Et tiedä vielä koko tarinaa"],
              ["”Anteeksi, nuo ovat aina tuollaisia.”", "”Anteeksi häly. Saisiko olla lasi vettä?”", "Yksityiskohdat eivät kuulu asiakkaalle"],
            ],
          },
        },
      ],
    },
    {
      id: "kolme-askelta",
      title: "Kolme askelta, kun kaksi tekijää riitelee",
      blocks: [
        { h3: "Askel 1: vie heidät erilleen" },
        { p: "Hanna pyytää Linan takahuoneeseen arkisella syyllä. Jos Linalla on työ kesken, odota sopivaa kohtaa tai jatka itse hetki hänen puolestaan. Pyydä sitten asiakkailta anteeksi yhdellä lauseella." },
        { h3: "Askel 2: kuuntele kumpaakin erikseen" },
        { p: "Viisi minuuttia kummallekin, yhteensä kymmenen. Kolme kysymystä riittää: ”Mitä tapahtui?”, ”Onko näin käynyt ennen?” ja ”Miten haluaisit, että toimimme huomisesta alkaen?” Älä sano ”mutta hän kertoi, että…”. Silloin alat väitellä toisen puolesta." },
        { img: { src: shot("nghe-tung-nguoi"), w: 900, h: 980, alt: "Videon kuva toisesta askeleesta: kuuntele kumpaakin, 5 minuuttia kummallekin", caption: "Viisi minuuttia Linalle ja viisi Mialle." } },
        { p: "Selviää, ettei kyse ollut koneesta. Mia oli lainannut sitä eikä palauttanut, jo kolme kertaa. Lainaaminen ei haitannut Linaa. Häntä harmitti, että konetta piti joka kerta etsiä. Hän ei ollut sanonut siitä, koska ei halunnut vaikuttaa hankalalta." },
        { img: { src: shot("muon-khong-tra"), w: 900, h: 980, alt: "Videon kuva: kyse ei ollut koneesta, ei palautettu, 3 kertaa", caption: "Oikea syy alkoi jo ensimmäisestä kerrasta." } },
        { p: "Mia ei ehkä tiennyt tästä mitään. Siksi kannattaa kysyä, onko näin käynyt ennen. Vastaus vie molemmat siihen asiaan, joka pitää korjata." },
        { h3: "Askel 3: istukaa alas ja sopikaa yksi sääntö" },
        { p: "Valitse rauhallinen hetki samana päivänä tai seuraavana aamuna. Puhu siitä, miten toimitaan tästä eteenpäin: ”Olen kuunnellut teitä molempia, enkä ala tuomariksi. Huomisesta alkaen lainaamme tavaroita näin. Onko tässä jotain, mikä ei toimi?” Anna kummankin muokata sääntöä. Sääntöä on helpompi noudattaa, kun on itse ollut tekemässä sitä." },
      ],
    },
    {
      id: "lainaamisen-saannot",
      title: "Lainaamisen säännöt salonkiin",
      blocks: [
        { p: "Hannan säännöissä on kolme riviä, jotta kaikki muistavat ne:" },
        { img: { src: shot("luat-muon-do"), w: 900, h: 980, alt: "Videon kuva lainaamisen säännöistä: nimi laitteeseen, kukin pitää omansa; kysy ennen lainaamista, yksi kysymys riittää; palauta heti, pyyhi puhtaaksi ensin", caption: "Kolme riviä välinekaapin viereen." } },
        {
          table: {
            head: ["Sääntö", "Käytännössä", "Voit lisätä"],
            rows: [
              ["Nimi laitteeseen", "Kukin pitää omansa", "Irronnut tarra vaihdetaan samana päivänä"],
              ["Kysy ennen lainaamista", "Yksi kysymys riittää", "Jos toisella on asiakas, odota tai ota yhteinen kone"],
              ["Palauta heti", "Pyyhi puhtaaksi ensin", "Suoraan käteen tai omalle paikalleen"],
            ],
          },
        },
        { note: "Pyyhkiminen on kohteliasta työkaveria kohtaan. Asiakkaiden välillä se ei riitä. Viilakoneen terät ja ihoon koskevat välineet pitää puhdistaa ja desinfioida tai vaihtaa uusiin, olipa kone kenen tahansa. Lue [välineiden puhdistuksesta ja desinfioinnista](lesson:ve-sinh-dung-cu).", kind: "warn", title: "Yhteiset välineet ja hygienia" },
        { p: "Joskus viiden minuutin kuuntelu paljastaa, että riita koskee asiakkaita: kuka saa helpot ja kuka vaikeat. Silloin tarvitset [säännöt asiakkaiden jakamiseen](lesson:chia-khach-cho-tho)." },
      ],
    },
    {
      id: "yhteinen-kone",
      title: "Kannattaako 40 euron yhteinen kone?",
      blocks: [
        { p: "Hanna ostaa yhden yhteisen koneen, joka maksaa tässä esimerkissä 40 euroa. Yhteinenkin laite tarvitsee oman paikan ja yhden ihmisen, joka lataa ja puhdistaa sen illalla." },
        { img: { src: shot("may-dung-chung"), w: 900, h: 980, alt: "Videon kuva: yhteinen kone, 40 €, merkitty esimerkiksi", caption: "Pieni ostos poistaa päivittäisen pulmakohdan." } },
        { p: "Vertaa sitä tyhjään tuoliin. Jos tekijällä on viisi asiakasta päivässä ja kynnet maksavat 60 euroa, myynti on 5 × 60 = 300 euroa päivässä. Yksi päivä ilman tekijää maksaa enemmän kuin seitsemän tällaista konetta. Sen päälle tulevat [työpaikkailmoitus](lesson:dang-tin-tuyen-tho-nail), haastattelut ja perehdytys. Laske sama omilla hinnoillasi." },
        { p: "Älä silti osta tavaraa vain siksi, ettei tarvitsisi puhua. Jos Mia jättää lainaamansa tavarat yhä palauttamatta, seuraava riita syntyy viilasta tai leikkureista." },
      ],
    },
    {
      id: "seuraavana-paivana",
      title: "Seuraavana päivänä ja sen jälkeen",
      blocks: [
        { p: "Seuraavana päivänä Mia tuo Linalle kupin teetä, ja he ovat taas sovussa. Hanna ei käskenyt ketään pyytämään anteeksi, eikä hän palaa asiaan." },
        { p: "Aina ei käy näin helposti. Kysy viikon päästä kummaltakin erikseen: ”Miten välineiden kanssa on mennyt?” Jos joku rikkoo sääntöä, puhu hänelle kahden kesken samana päivänä ja vain siitä yhdestä asiasta." },
        { ul: [
          "Ensimmäinen kerta: muistuta kahden kesken ja kysy, miksi sääntöä on vaikea noudattaa.",
          "Toinen kerta: istukaa alas, kerro selvästi, mitä odotat, ja sovi päivä, jolloin katsotte asiaa uudelleen.",
          "Jos sama jatkuu: toimi työsopimuksen ja oman maasi työlainsäädännön mukaan ja kirjaa asiat ylös.",
        ] },
        { note: "Nämä askeleet sopivat arjen kiistoihin. Loukkaukset, jatkuva kiusaaminen, häirintä ja väkivalta pitää lopettaa heti, kirjata ylös ja selvittää kunnolla. Työnantajan velvollisuudet vaihtelevat maittain. Suomessa voit kysyä neuvoa työsuojeluviranomaiselta.", kind: "warn", title: "Kun kyse ei ole enää pikkuriidasta" },
        { p: "Kokenut tekijä voi sietää asioita pitkään hiljaa ja irtisanoutua sitten. On onni, että viilakone tuli puheeksi jo nyt. Jos joku on muuttunut hyvin hiljaiseksi, lue myös, [miten saat hyvän tekijän jäämään](lesson:tho-gioi-muon-nghi)." },
      ],
    },
  ],
  howTo: {
    title: "Riidasta uuteen sääntöön",
    id: "riidasta-saantoon",
    after: "kolme-askelta",
    lead: "Aikaa menee yhteensä alle tunti, jaettuna päivän mittaan.",
    steps: [
      { name: "Heti: erilleen", text: "Pyydä toinen takahuoneeseen jonkin tehtävän takia. Käytä tavallista ääntäsi." },
      { name: "Minuutin päästä: anteeksipyyntö", text: "”Anteeksi häly.” Tarjoa vettä ja palaa työhön." },
      { name: "Kun kädet ovat vapaat: kuuntele", text: "Viisi minuuttia kummallekin paikassa, jossa asiakkaat eivät kuule. Kirjoita kummastakin yksi rivi." },
      { name: "Illalla tai aamulla: sopikaa", text: "Kolme ihmistä, viisitoista minuuttia ja yksi sääntö tähän yhteen asiaan." },
      { name: "Seuraavana päivänä: kerro kaikille", text: "Laita sääntö seinälle. Se koskee kaikkia. Älä kerro, kuka riiteli kenen kanssa." },
    ],
  },
  faq: [
    { q: "Mitä teen ensin, kun työntekijät riitelevät asiakkaiden kuullen?", a: "Vie heidät erilleen arkisella pyynnöllä ja pyydä asiakkailta lyhyesti anteeksi. Selvitä vasta kahden kesken, mitä tapahtui." },
    { q: "Pitääkö riitelijät pakottaa pyytämään anteeksi?", a: "Ei pidä. Pakotettu anteeksipyyntö voi vain lisätä harmia. Sopikaa, miten toimitte huomisesta alkaen, ja anna heidän sopia välinsä omaan tahtiinsa." },
    { q: "Entä jos toinen on selvästi väärässä?", a: "Kerro se hänelle kahden kesken ja pysy siinä, mitä tapahtui: ”Lainasit konetta kolme kertaa etkä palauttanut sitä.” Kun istutte kolmestaan, puhukaa uudesta säännöstä." },
    { q: "Mitä vastaan asiakkaalle, joka kysyy riidasta?", a: "”Välineet menivät vähän sekaisin, asia on jo hoidossa.” Jatka sitten hänen kynsistään. Älä mainitse nimiä äläkä syyttele." },
  ],
  related: ["chia-khach-cho-tho", "tho-gioi-muon-nghi", "tuan-dau-cua-tho-moi", "nhan-vien"],
};

export default article;
