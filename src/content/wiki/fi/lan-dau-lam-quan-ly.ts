import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lan-dau-lam-quan-ly/${name}.webp`;
const shot = (name: string) => `/wiki/lan-dau-lam-quan-ly/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "uusi-esihenkilo-ystava-alaisena-salongissa",
  lesson: "lan-dau-lam-quan-ly",
  category: "salon",
  title: "Uusi esihenkilö ja vanha ystävä: näin puhut myöhästymisestä salongissa",
  metaTitle: "Uusi esihenkilö: näin puhut ystävän myöhästymisestä",
  metaDescription:
    "Uusi esihenkilö huomauttaa ystävälleen koko tiimin edessä, ja ystävä suuttuu. Neljä askelta, valmis keskustelurunko ja taulukko siitä, kuka päättää mistäkin.",
  keyword: "uusi esihenkilö",
  keywords: ["ystävän esihenkilönä", "työntekijä myöhästelee", "myöhästymisestä puhuminen", "salongin esihenkilö", "vastuunjako salongissa"],
  excerpt: "Mia myöhästyy kolme kertaa Linan ensimmäisellä viikolla esihenkilönä. Lina huomauttaa kaikkien kuullen, ja Mia suuttuu. Hanna neuvoo, miten asian voi hoitaa uudelleen.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-lan-dau-lam-quan-ly"),
    alt: "Piirroskuva: vasemmalla poninhäntäinen tekijä pitää kädessään muistilevyä ja avaimia, oikealla kaksi tekijää on ärtyneitä toisilleen",
  },
  takeaways: [
    "Puhu asiasta **kahden kesken**.",
    "Kerro, **mitä tapahtui**: minä päivinä, ja kuka joutui odottamaan. Älä arvostele ihmistä.",
    "**Kysy ensin syytä** ja mieti ratkaisua vasta sitten.",
    "Sopikaa yhdestä tarkasta muutoksesta ja päivästä, jolloin katsotte asiaa uudelleen.",
    "Omistajan pitää kertoa **koko tiimille**, mistä esihenkilö päättää.",
  ],
  intro: [
    "Uusi esihenkilö joutuu usein ensimmäiseksi vaikean asian eteen: myöhästelijä on hänen oma ystävänsä. Lina johtaa nyt vanhaa salonkia, ja heti ensimmäisellä viikolla Mia myöhästyy kolme kertaa. Lina huomauttaa siitä koko tiimin edessä. Mia suuttuu: ”Noinko tiukka sinusta tuli?” Illalla Lina soittaa Hannalle: ”Hanna, menetin ystävän.”",
    "Tämä artikkeli kuuluu videoon ”Ensimmäistä kertaa esihenkilönä: kun ystävä myöhästelee” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja kellonajat ovat esimerkkejä. Artikkeli kertoo keskustelemisesta. Työaikaa, varoituksia ja irtisanomista koskevat laki ja sopimukset, jotka vaihtelevat maittain. Tarkista ne viranomaiselta tai asiantuntijalta.",
  ],
  sections: [
    {
      id: "miksi-mia-suuttui",
      title: "Lina oli oikeassa. Miksi Mia silti suuttui?",
      blocks: [
        { p: "Mia todella myöhästyi. Vika oli paikassa. Koko tiimin edessä hän ei enää kuullut sanaa ”myöhässä”, vaan tunsi vain häpeää. Ja sen aiheutti ihminen, jonka kanssa hän oli edellisenä päivänä syönyt lounasta." },
        { p: "Uusi esihenkilö valitsee helposti toisen kahdesta ääripäästä. Joko hän ei sano mitään, jolloin muutkin alkavat myöhästellä, tai hän on erityisen tiukka, jotta kaikki huomaisivat hänen asemansa. Hannan neuvo on niiden väliltä: puhu suoraan, puhu kahden kesken ja kuuntele." },
      ],
    },
    {
      id: "nelja-askelta",
      title: "Uudelleen, neljä askelta",
      blocks: [
        { h3: "1. Puhu kahden kesken" },
        { p: "Vain te kaksi, paikassa, jossa muut eivät kuule. Tiimin yhteinen viestiryhmä ei ole kahdenkeskinen paikka. ”Onko sinulla kymmenen minuuttia viimeisen asiakkaan jälkeen?” riittää. Jos ensimmäinen yritys meni pieleen, aloita pyytämällä anteeksi sitä." },
        { h3: "2. Puhu asiasta, älä ihmisestä" },
        { img: { src: shot("noi-viec-dung-noi-nguoi"), w: 900, h: 980, alt: "Videon kuva ”Asiasta, ei ihmisestä”: Linan viesti ”Myöhästyit 3 päivänä, asiakas odotti.”", caption: "Kaksi tosiasiaa, joista ei tarvitse kiistellä." } },
        { p: "”Myöhästyit kolmena päivänä. Asiakas joutui odottamaan.” Lauseissa ei sanota mitään siitä, millainen Mia on. Katso päivät kalenterista ennen keskustelua, jotta ne ovat varmasti oikein. Näitä voi harjoitella:" },
        {
          table: {
            head: ["Älä sano", "Sano mieluummin"],
            rows: [
              ["”Olet aina myöhässä.”", "”Myöhästyit tällä viikolla kolmena päivänä.”"],
              ["”Sinua ei kiinnosta tämä työ.”", "”Ensimmäinen asiakkaasi joutui odottamaan.”"],
              ["”Kaikki valittavat sinusta.”", "”Keskiviikkona laitoin työpisteesi valmiiksi puolestasi.”"],
              ["”Kyllä sinun pitäisi tietää.”", "”Miten aamut saataisiin toimimaan?”"],
            ],
          },
        },
        { h3: "3. Kysy ensin syytä" },
        { img: { src: shot("hoi-ly-do-truoc"), w: 900, h: 980, alt: "Videon kuva ”Kysy ensin syytä”: Mian viesti ”Vien aamuisin pikkuveljen kouluun.”", caption: "Asia, josta Mia ei ollut uskaltanut kertoa." } },
        { p: "”Onko aamuisin jotain, mikä tekee tulemisesta vaikeaa?” Odota sitten rauhassa. Mia sanoo hiljaa, että vie pikkuveljensä kouluun. Se on eri asia kuin nukkua pommiin, ja siihen tarvitaan eri ratkaisu. Pidä syy omana tietonasi. Tiimille riittää tieto uudesta työajasta." },
        { h3: "4. Etsi ratkaisu ja sovi siitä" },
        { img: { src: shot("tim-cach-roi-chot"), w: 900, h: 980, alt: "Videon kuva ”Etsi ratkaisu ja sovi”: aloitus klo 9.30", caption: "Sopimuksessa on tarkka kellonaika." } },
        { p: "Mia aloittaa puoli kymmeneltä ja lopettaa puoli tuntia myöhemmin. Tuntimäärä pysyy samana, illalla on joku sulkemassa, eikä Mian ensimmäinen asiakas enää odota. Kirjatkaa muutos ylös ja tarkistakaa, vaativatko työsopimus tai paikalliset säännöt jotain muutakin." },
        { p: "Muuta sitten kalenteri heti. VaraaAissa jokaisella [työntekijällä](lesson:nhan-vien) on omat työaikansa. Kun Mian päivä alkaa 9.30, kukaan ei voi varata häntä yhdeksäksi." },
      ],
    },
    {
      id: "keskustelun-runko",
      title: "Koko keskustelu kymmenessä minuutissa",
      blocks: [
        { p: "Lue runko kerran läpi ja puhu sitten omin sanoin:" },
        {
          ul: [
            "**Aloitus:** ”Sanoin asiasta eilen kaikkien kuullen. Anteeksi siitä. Minun olisi pitänyt puhua kahden kesken.”",
            "**Mitä tapahtui:** ”Myöhästyit tällä viikolla kolmena päivänä, ja ensimmäinen asiakas joutui odottamaan.”",
            "**Kysymys:** ”Onko aamuisin jotain, mikä tekee tulemisesta vaikeaa?” Kuuntele loppuun asti.",
            "**Ratkaisu:** ”Mihin aikaan pääsisit varmasti joka päivä?”",
            "**Sopimus:** ”Maanantaista alkaen aloitat 9.30 ja lopetat puoli tuntia myöhemmin. Katsotaan tätä uudelleen kahden viikon päästä.”",
            "**Lopetus:** ”Jos tulee este, laita minulle viesti ennen puoli yhdeksää, niin ilmoitan asiakkaalle.”",
          ],
        },
        { note: "Jos vain toinen on puhunut kymmenen minuuttia, se oli moite eikä keskustelu. Kysy enemmän kuin kerrot.", kind: "tip", title: "Näin huomaat eron" },
        { p: "Pitäkää kahden viikon päästä kiinni sovitusta päivästä. Jos kaikki sujuu, kiitä. Jos ei, puhukaa uudelleen kahden kesken, palatkaa sovittuun ja ottakaa Hanna mukaan. Asia voi silloin koskea jo työsopimusta, eikä Linan pidä hoitaa sitä yksin." },
      ],
    },
    {
      id: "omistajan-osuus",
      title: "Omistajan osuus: kerro, kuka päättää mistä",
      blocks: [
        { p: "Osa ongelmasta johtui siitä, ettei kukaan ollut kertonut Mialle. Vielä edellisellä viikolla Lina oli ystävä viereisessä pöydässä, ja nyt hän teki työvuorolistaa. Sen korjaaminen on Hannan tehtävä. Hän kertoo asian koko tiimille, kun Lina on paikalla:" },
        { note: "”Tästä viikosta alkaen Lina päättää työvuoroista ja vuoronvaihdoista. Ilmoittakaa vaihdosta hänelle päivää ennen. Palkoista ja hinnoista kysytään minulta. Jos kysytte minulta vuoroista, ohjaan teidät Linalle.”", kind: "info", title: "Näin Hanna sanoo tiimille" },
        { img: { src: shot("ai-quyet-viec-gi"), w: 900, h: 980, alt: "Videon kuva ”Kuka päättää mistä?”: työvuorot, lista joka viikolle: Lina; vuoronvaihdot, ilmoita päivää ennen: Lina; palkat ja hinnat, kysy ennen kuin lupaat: Hanna", caption: "Kolme riviä taukohuoneen seinälle." } },
        { p: "Kolme ensimmäistä riviä ovat videosta. Kaksi viimeistä on lisätty tähän, koska juuri nämä asiat tulevat vastaan, kun omistaja ei ole paikalla:" },
        {
          table: {
            head: ["Asia", "Kuka päättää", "Miten"],
            rows: [
              ["Työvuorot", "Lina", "Lista joka viikolle, kaikkien nähtävillä"],
              ["Vuoronvaihdot", "Lina", "Ilmoitus päivää ennen"],
              ["Palkat ja hinnat", "Hanna", "Lina kysyy ennen kuin lupaa mitään"],
              ["Tyytymätön asiakas, työn korjaus", "Lina", "Korjataan maksutta, kirjataan ylös ja kerrotaan illalla Hannalle"],
              ["Sama ongelma toisen kerran", "Lina ja Hanna", "Puhuvat ensin keskenään"],
            ],
          },
        },
        { p: "Hannan on myös pidettävä kiinni sanomastaan. Jos Mia soittaa hänelle vuoronvaihdosta, vastaus on: ”Kysy Linalta.” Jos Hanna antaa kerrankin luvan Linan ohi, koko tiimi oppii kiertämään Linan. Esihenkilön valinnasta kerrotaan artikkelissa [onko paras tekijä oikea valinta vetäjäksi](lesson:chon-nguoi-quan-ly)." },
      ],
    },
    {
      id: "yha-ystavia",
      title: "Yhä ystäviä työpäivän jälkeen",
      blocks: [
        { p: "Työpäivän jälkeen Lina ja Mia käyvät yhä yhdessä teellä. Kahden roolin erottaminen auttaa. Lina voisi sopia itsensä kanssa vaikka näistä:" },
        {
          ul: [
            "Ystävää koskevat samat säännöt kuin muita. Mia sai uuden työajan, koska siihen oli syy eivätkä asiakkaat kärsineet. Muiden pyynnöt arvioidaan samalla tavalla.",
            "Toisten palkoista ja yksityisasioista ei puhuta teepöydässä.",
            "Asiat otetaan puheeksi samalla viikolla, eikä niitä kerätä varastoon.",
          ],
        },
        { p: "Jos kaksi tekijää on riidoissa keskenään, esihenkilö on heidän välissään. Siihen löytyy ohjeet artikkelista [kun kaksi tekijää riitelee](lesson:hai-tho-gian-nhau)." },
      ],
    },
  ],
  howTo: {
    title: "Uuden esihenkilön ensimmäinen viikko",
    id: "ensimmainen-viikko",
    after: "yha-ystavia",
    steps: [
      { name: "Omistaja kertoo tiimille", text: "Kuka päättää työvuoroista, vaihdoista, palkoista ja hinnoista. Uusi esihenkilö on paikalla." },
      { name: "Taulukko seinälle", text: "Kolmesta viiteen riviä taukohuoneeseen." },
      { name: "Kymmenen minuuttia jokaisen kanssa", text: "Kysy, mitkä ajat ovat hankalia, mikä ärsyttää ja mitä hän tarvitsee sinulta." },
      { name: "Kirjaa tosiasiat", text: "Päivä, kellonaika ja se, miten asia näkyi asiakkaalle. Ota se puheeksi kahden kesken parin päivän sisällä." },
      { name: "Tapaa omistaja perjantaina", text: "Vartti riittää: mitä päätit, missä epäröit ja missä tarvitset apua." },
    ],
  },
  faq: [
    { q: "Miten uusi esihenkilö puhuu työntekijän myöhästymisestä?", a: "Kahden kesken. Kerro, minä päivinä hän myöhästyi ja miten se vaikutti asiakkaaseen, ja kysy sitten syytä. Sopikaa yhdestä tarkasta muutoksesta ja tarkistuspäivästä." },
    { q: "Entä jos ehdin jo sanoa asiasta kaikkien kuullen?", a: "Pyydä anteeksi tapaa, jolla sanoit sen, mutta älä peru itse asiaa. ”Oli väärin sanoa se muiden edessä. Haluaisin silti puhua aamuista.”" },
    { q: "Jos yksi saa uuden työajan, pyytävätkö muutkin?", a: "Ehkä. Arvioi jokainen pyyntö samalla tavalla: mikä on syy, onko salongissa tarpeeksi väkeä ja miten se vaikuttaa asiakkaisiin. Silloin osaat perustella myös kieltävän vastauksen." },
    { q: "Työntekijät soittavat omistajalle esihenkilön ohi. Mitä teen?", a: "Omistaja ohjaa heidät joka kerta takaisin esihenkilölle. Jos hän vastaa itse, esihenkilö on esihenkilö vain nimellisesti." },
    { q: "Voiko myöhästelyn takia vähentää palkkaa tai irtisanoa?", a: "Se riippuu laista, työehtosopimuksesta ja työsopimuksesta, eikä tämä artikkeli voi vastata siihen. Kysy työsuojeluviranomaiselta tai asiantuntijalta ennen kuin teet mitään." },
  ],
  related: ["chon-nguoi-quan-ly", "hai-tho-gian-nhau", "vang-mat-xem-gi-moi-toi", "chu-tiem-giao-viec"],
};

export default article;
