import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mi-bi-ngua-mat/${name}.webp`;
const shot = (name: string) => `/wiki/noi-mi-bi-ngua-mat/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "silmat-kutisevat-ripsienpidennysten-jalkeen",
  lesson: "noi-mi-bi-ngua-mat",
  category: "salon",
  title: "Asiakkaan silmät kutisevat ripsienpidennysten jälkeen: mitä salonki tekee ensin",
  metaTitle: "Silmät kutisevat ripsienpidennysten jälkeen: ohje salongille",
  metaDescription:
    "Asiakkaan silmät kutisevat ripsienpidennysten jälkeen. Mitä kysyt, milloin hänen pitää mennä heti lääkäriin, mitä et saa luvata ja mitä kirjaat ylös.",
  keyword: "silmät kutisevat ripsienpidennysten jälkeen",
  keywords: ["ripsienpidennykset turvonneet silmät", "ripsiliiman testaus", "ripsiasiakkaan allergiat", "ripsiteknikon ohjeet asiakkaalle", "reaktio ripsienpidennyksistä"],
  excerpt: "Seitsemältä aamulla asiakas kirjoittaa, että silmät kutisevat. Ella sanoisi, että se menee ohi. Hanna pudistaa päätään: emme ole lääkäreitä.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-noi-mi-bi-ngua-mat"),
    alt: "Piirroskuva: vasemmalla huolestunut asiakas pitää puhelinta ja toista kättään ärtyneiden silmien lähellä, oikealla omistaja istuu pöydän ääressä",
  },
  takeaways: [
    "**Vastaa heti** ja kysy, punoittavatko silmät, ovatko ne turvonneet tai kipeät.",
    "**Turvotus, kipu, sumea näkö tai rähmiminen: heti lääkäriin.** Hengitysvaikeus on hätätilanne.",
    "Pyydä asiakasta olemaan hieromatta silmiä ja **irrottamatta ripsiä itse**.",
    "Älä nimeä syytä, älä suosittele lääkkeitä tai silmätippoja, äläkä lupaa, että vaiva menee ohi.",
    "Kirjaa päivä, liiman nimi ja asiakkaan kuvat. Lääkäri kertoo, saako ripset laittaa uudelleen.",
  ],
  intro: [
    "Kun asiakkaan silmät kutisevat ripsienpidennysten jälkeen, viesti tulee usein ennen kuin salonki on auki. Kello seitsemän aamulla Hannan puhelin soi: ”Sain eilen ripsenpidennykset. Silmät kutisevat kovasti.” Ella lukee ja säikähtää: ”Sanotaanko, että se menee ohi?” Hanna pudistaa päätään. Emme ole lääkäreitä. Älä arvaa, mikä se on.",
    "Tämä artikkeli kuuluu videoon ”Silmät kutisevat ripsien jälkeen: mitä teet ensin?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty. Artikkeli on kirjoitettu salonkiyrittäjälle, eikä se ole **lääketieteellinen ohje**. Jos omat silmäsi ovat turvonneet tai kipeät tai näet sumeasti, hakeudu ensin lääkäriin ja lue tämä myöhemmin.",
  ],
  sections: [
    {
      id: "miksi-ei-saa-arvata",
      title: "Miksi ei saa sanoa, että se menee ohi?",
      blocks: [
        { p: "Ella tarkoittaa hyvää. Hän ei kuitenkaan näe asiakkaan silmiä, eikä hän näkemälläkään tietäisi, mistä on kyse. Jos asiakas luottaa sanoihin ja jää kotiin odottamaan, lääkärikäynti voi viivästyä." },
        { p: "Näitä neljää lausetta kannattaa välttää:" },
        {
          table: {
            head: ["Älä sano", "Miksi", "Sano näin"],
            rows: [
              ["”Se menee ohi parissa päivässä.”", "Et voi tietää sitä", "”En osaa arvioida tätä, joten kysyn muutaman asian.”"],
              ["”Olet varmaan allerginen.”", "Sen toteaa lääkäri", "”Anna lääkärin katsoa silmiä.”"],
              ["”Kokeile näitä silmätippoja.”", "Salonki ei suosittele lääkkeitä", "”Kysy lääkäriltä tai apteekista ennen kuin käytät mitään.”"],
              ["”Noin käy kaikille.”", "Asiakas kokee, ettei häntä kuunnella", "”Kiitos, että kerroit heti.”"],
            ],
          },
        },
      ],
    },
    {
      id: "vastaa-heti",
      title: "Yksi: vastaa heti ja kysy",
      blocks: [
        { img: { src: shot("hoi-do-sung-dau"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä kohdasta: ”Vastaa heti. Punoitus? Turvotus? Kipu?”", caption: "Lyhyet kysymykset, joihin asiakas voi vastata saman tien." } },
        { p: "Vastaa, vaikka et tietäisi vielä kaikkea. Asiakasta pelottaa, ja hiljaisuus pahentaa sitä. Kysy, punoittavatko silmät, ovatko ne turvonneet tai kipeät ja näkeekö hän sumeasti. Vastauksista näet, miten kiireesti asiakas pitää ohjata lääkäriin. Tarkoitus ei ole selvittää, mikä vaiva on." },
        { note: "”Kiitos viestistä, ja olen pahoillani, että silmäsi vaivaavat. Punoittavatko ne, ovatko ne turvonneet tai kipeät? Näetkö sumeasti? Älä hiero silmiä äläkä irrota ripsiä itse. Jos sinulla on turvotusta tai kipua, näet sumeasti tai silmät rähmivät, mene heti lääkäriin.”", kind: "tip", title: "Ensimmäinen viesti, jonka voit kopioida" },
        { p: "Eikö kukaan vastaa puhelimeen aamuseitsemältä? Kirjoita jälkihoito-ohjeeseen ja salongin sivulle: jos silmät turpoavat, niihin sattuu tai näkö sumenee, mene heti lääkäriin äläkä odota, että salonki aukeaa." },
      ],
    },
    {
      id: "heti-laakariin",
      title: "Kaksi: milloin heti lääkäriin?",
      blocks: [
        { img: { src: shot("di-bac-si-ngay"), w: 900, h: 980, alt: "Videon kuva toisesta kohdasta: ”Turvotus, kipu, sumea näkö. Heti lääkäriin”", caption: "Yksikin näistä merkeistä riittää." } },
        { note: "Turvonneet tai kipeät silmät tai luomet, sumea näkö, rähmiminen: heti lääkäriin. Hengitysvaikeus tai kasvojen tai nielun turvotus: soita 112. Jos tilanne ei ole hätätapaus, Suomessa neuvoo Päivystysapu numerossa 116117. Muissa maissa käytä paikallisia numeroita.", kind: "warn", title: "Älä odota äläkä jatka viestittelyä" },
        { p: "Entä jos silmät vain kutisevat? Salonki ei silloinkaan päätä, mistä on kyse. Kehota asiakasta kysymään neuvoa lääkäriltä tai apteekista, kerro, minkä merkkien takia pitää lähteä heti, ja sovi, milloin kirjoitat uudelleen saman päivän aikana." },
        { p: "Jos asiakas epäröi, sano suoraan: ”Silmäsi ovat tärkeämmät kuin ripset.” Rahasta ehtii puhua myöhemmin." },
      ],
    },
    {
      id: "ala-irrota",
      title: "Kolme: ei hieromista eikä nyppimistä",
      blocks: [
        { p: "Kun silmä kutisee, sitä tekee mieli hieroa. Ärtynyt asiakas voi myös alkaa nyppiä ripsiä irti. Silloin omia ripsiä voi lähteä mukana ja luomi kipeytyä. Myöskään liimanpoistoainetta ei pidä käyttää kotona, koska sitä voi valua silmään." },
        { p: "Lääkäriltä kysytään, pitääkö ripset poistaa ja milloin. Jos lääkäri kehottaa poistamaan ne, ripsiteknikko tekee sen salongissa oikealla tavalla ja maksutta. Jos silmät ovat turvonneet tai kipeät, lääkäri katsoo ne ensin." },
      ],
    },
    {
      id: "kirjaa-kaikki",
      title: "Neljä: kirjaa kaikki samana päivänä",
      blocks: [
        { img: { src: shot("ghi-lai-ngay-ten-keo"), w: 900, h: 980, alt: "Videon kuva neljännestä kohdasta: ”Kirjoita kaikki ylös. Päivä, liima, kuvat”", caption: "Lääkäri voi kysyä, mitä liimaa käytettiin." } },
        { p: "Lääkäri voi kysyä, minkä aineiden kanssa asiakas on ollut kosketuksissa. Asiakas ei tiedä liiman nimeä, joten lähetä se hänelle ja säilytä tiedot itselläsi:" },
        {
          ul: [
            "Päivä ja kellonaika, tekijän nimi ja ripsien tyyppi.",
            "Liiman nimi, valmistaja, eränumero ja pullon avauspäivä.",
            "Muut käytetyt aineet: puhdistusaine, silmänalustyynyt, poistoaine.",
            "Milloin asiakas kirjoitti, mitä hän kertoi ja mitä kuvia hän lähetti.",
            "Mitä vastasit, ja mitä lääkäri neuvoi, jos asiakas haluaa kertoa siitä.",
          ],
        },
        { p: "Tiedot ovat yksityisiä. Kirjaa vain se, mitä palveluun tarvitaan, ja anna tiedot vain asiakasta hoitaville tekijöille. Älä jaa kuvia tiimin yhteisessä viestiryhmässä. EU:ssa terveystiedot ovat tietosuoja-asetuksen mukaan erityisen suojattuja." },
        { p: "Laita liimapullo sivuun, kunnes asia on selvitetty, ja kerro siitä myyjälle. Jos sinulla on vastuuvakuutus, tarkista, miten nopeasti vakuutusyhtiölle pitää ilmoittaa." },
      ],
    },
    {
      id: "kysy-vointia",
      title: "Kysy iltapäivällä vointia",
      blocks: [
        { p: "Videossa asiakas käy lääkärissä samana päivänä, ja iltapäivällä Ella kysyy, miten hän voi. Älä puhu tässä viestissä arvosteluista, maksuista tai seuraavasta ajasta." },
        { note: "”Hei, Ella täällä. Miten lääkärissä meni? Liiman nimi on edellisessä viestissäni. Jos tarvitset muita tietoja, kirjoita minulle. Pidä huolta itsestäsi, ripsillä ei ole kiire.”", kind: "tip", title: "Viesti iltapäivällä" },
        { p: "Saako ripset laittaa uudelleen? Sen kertoo lääkäri. Älä tarjoudu sitä ennen kokeilemaan toista liimaa, vaikka asiakas pyytäisi. Jos hän haluaa lukea aiheesta lisää, lähetä hänelle artikkeli [silmien kirvely ripsienpidennysten jälkeen](lesson:cay-mat-hay-di-ung)." },
      ],
    },
    {
      id: "ennen-ripsia",
      title: "Jatkossa: kysy, testaa, kirjaa",
      blocks: [
        { img: { src: shot("truoc-khi-noi-mi-hoi-gi"), w: 900, h: 980, alt: "Videon kuva ”Ennen ripsiä”: kysy allergioista, onko ollut kutinaa tai turvotusta; testaa liima ensin valmistajan ohjeen mukaan; kirjaa asiakastietoihin ja avaa ne ensi kerralla", caption: "Kolme asiaa ennen kuin asiakas käy makuulle." } },
        { p: "Ella tekee nyt kolme asiaa ennen jokaista ripsiaikaa. Hän kysyy, ovatko ripsiliima, meikit tai laastarit aiheuttaneet joskus kutinaa tai turvotusta. Hän testaa liiman juuri niin kuin valmistaja ohjeistaa. Lopuksi hän kirjaa kaiken." },
        { p: "Kerro asiakkaalle rehellisesti, ettei testi takaa mitään. Reaktio voi tulla myöhemmin, vaikka testissä ei näkyisi mitään. Kysy siksi joka kerta uudelleen, myös vakioasiakkailta. Jos asiakas on joskus saanut reaktion, älä laita ripsiä, vaan pyydä häntä keskustelemaan ensin lääkärin kanssa." },
        { p: "VaraaAissa jokaisella asiakkaalla on [profiili ja oma muistiinpano](lesson:khach-hang), jonka näkee vain salonki. Tiimin suojaamisesta kerrotaan artikkelissa [alan kemikaaliallergiat](lesson:di-ung-hoa-chat). Ensikertalaiselle voit lähettää ohjeen [mitä ei saa tehdä ennen ripsienpidennyksiä](lesson:truoc-khi-noi-mi)." },
      ],
    },
  ],
  howTo: {
    title: "Kun asiakas kirjoittaa kutisevista silmistä",
    id: "kun-asiakas-kirjoittaa",
    after: "ennen-ripsia",
    lead: "Tulosta ohje tiskille, niin jokainen puhelimeen vastaava voi toimia sen mukaan.",
    steps: [
      { name: "Vastaa heti", text: "Kiitä viestistä ja kysy punoituksesta, turvotuksesta, kivusta ja sumeasta näöstä." },
      { name: "Ohjaa lääkäriin", text: "Turvotus, kipu, sumea näkö tai rähmiminen: heti. Hengitysvaikeus: 112." },
      { name: "Anna kaksi ohjetta", text: "Älä hiero silmiä. Älä irrota ripsiä tai liuota liimaa kotona." },
      { name: "Lähetä liiman nimi ja kirjaa tiedot", text: "Asiakas voi näyttää sen lääkärille. Tallenna päivä, kellonaika ja kuvat asiakastietoihin." },
      { name: "Kysy vointia samana päivänä", text: "Kirjoita vielä kerran. Uudet ripset laitetaan vasta, kun lääkäri sanoo sen sopivan." },
    ],
  },
  faq: [
    { q: "Onko normaalia, että silmät kutisevat ripsienpidennysten jälkeen?", a: "Salonki tai tämä artikkeli ei voi arvioida sitä yksittäisen ihmisen kohdalla. Kysy lääkäriltä tai apteekista. Jos silmät ovat turvonneet tai kipeät, näkö on sumea tai silmät rähmivät, mene heti lääkäriin. Jos hengittäminen on vaikeaa, soita 112." },
    { q: "Saako ripsiteknikko suositella silmätippoja?", a: "Ei. Kerro, ettei salonki voi suositella lääkkeitä, ja ohjaa asiakas lääkärin tai apteekin puoleen. Anna mukaan käytetyn liiman nimi." },
    { q: "Pitääkö ripset poistaa heti?", a: "Jos silmät ovat turvonneet tai kipeät, lääkäri katsoo ne ensin. Kun lääkäri kehottaa poistamaan ripset, ripsiteknikko tekee sen oikealla tavalla. Asiakkaan ei pidä irrottaa niitä itse." },
    { q: "Sulkeeko liimatesti pois reaktion?", a: "Ei sulje. Testi kannattaa tehdä valmistajan ohjeen mukaan, mutta reaktio voi silti tulla myöhemmin. Kysy aiemmista reaktioista ennen jokaista käyntiä." },
  ],
  related: ["cay-mat-hay-di-ung", "truoc-khi-noi-mi", "di-ung-hoa-chat", "mong-co-dau-hieu-la"],
};

export default article;
