import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-3-thang-khong-toi/${name}.webp`;
const shot = (name: string) => `/wiki/khach-3-thang-khong-toi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "viesti-vanhalle-asiakkaalle-salonki",
  lesson: "khach-3-thang-khong-toi",
  category: "salon",
  title: "Viesti vanhalle asiakkaalle: mitä kirjoittaa, kun hän ei ole käynyt kuukausiin",
  metaTitle: "Viesti vanhalle asiakkaalle: mallit salongille",
  metaDescription:
    "Viesti vanhalle asiakkaalle, joka ei ole käynyt kolmeen kuukauteen: kenelle kirjoitat ensin, hyvän viestin kolme osaa, valmiit mallit ja milloin lopetat.",
  keyword: "viesti vanhalle asiakkaalle",
  keywords: ["asiakas ei ole käynyt pitkään aikaan", "vanhat asiakkaat takaisin salonkiin", "viestimalli asiakkaalle kampaamo", "asiakkaiden aktivointi kauneushoitola", "miten saan asiakkaan palaamaan"],
  excerpt: "Kolme kuukautta poissa ollut asiakas voi olla vain kiireinen. Oma nimi, yksi tarkka aika ja helppo tapa kieltäytyä toimivat paremmin kuin alennusmainos.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-khach-3-thang-khong-toi"),
    alt: "Piirroskuva salongin omistajasta: vasemmalla hän istuu pöydän ääressä asiakaslista edessään, oikealla hän kirjoittaa viestiä puhelimella",
  },
  takeaways: [
    "Kolmen kuukauden tauko ei todista, että asiakas on vaihtanut salonkia. Hänellä on voinut olla **kiire, ja asia on unohtunut**.",
    "Suodata lista ja **kirjoita ensin kymmenelle tutuimmalle**.",
    "Hyvässä viestissä on kolme osaa: **nimi ja muisto, yksi tarkka aika, helppo tapa kieltäytyä**.",
    "Jos vastausta ei tule, anna olla. **Yksi viesti riittää.**",
    "Kirjoita vain niille, jotka ovat antaneet luvan viesteihin, ja lopeta heti, jos joku pyytää.",
  ],
  intro: [
    "Viesti vanhalle asiakkaalle jää helposti kirjoittamatta. Mitä kolmen kuukauden jälkeen voi sanoa kuulostamatta epätoivoiselta? Niinpä viesti joko unohtuu kokonaan tai siitä tulee ”50 prosentin alennus!”, joka lähtee kaikille.",
    "Tämä artikkeli kuuluu videoon ”Kolme kuukautta poissa: mitä asiakkaalle kirjoittaa?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja Laura ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Viestimallit ja tulosten laskeminen on lisätty tähän, jotta voit käyttää niitä heti.",
  ],
  sections: [
    {
      id: "vaihtoiko-vai-kiire",
      title: "Vaihtoiko hän salonkia, vai onko hänellä vain kiire?",
      blocks: [
        { p: "Hanna avaa asiakasrekisterin. Laura ei ole käynyt kolmeen kuukauteen. Lina sanoo: ”Hän vaihtoi varmaan salonkia.” Voi olla. Mutta voi myös olla, että hänellä oli kiire ja asia unohtui: vauva, uudet työvuorot, pitkä matka. Pitkän tauon jälkeen joku voi jopa vähän nolostella soittamista." },
        { p: "Listasta sitä ei näe, mutta ystävällinen viesti voi kertoa sen. Jos asiakas vain unohti, hänen on nyt helppo palata. Jos jokin jäi harmittamaan, hän saa tilaisuuden sanoa sen." },
        { note: "Katso ensin, miten viimeinen käynti sujui. Jos kynnet irtosivat tai asiakas lähti pettyneenä, kysy siitä äläkä kutsu häntä vielä mihinkään. Apua saat artikkelista [kun kynnet irtoavat](lesson:mong-bong-loi-tai-ai).", kind: "tip", title: "Muista viimeinen käynti" },
      ],
    },
    {
      id: "valitse-kymmenen",
      title: "Suodata lista ja valitse kymmenen",
      blocks: [
        { p: "Kolmekymmentä asiakasta ei ole käynyt pitkään aikaan. Hanna valitsee kymmenen tutuinta, koska heille hän osaa kirjoittaa jotain aitoa." },
        { img: { src: shot("loc-so-khach"), w: 900, h: 980, alt: "Videon kuva ”Asiakaslista”: yli 3 kuukauteen ei ole käynyt 30, viesti ensin 10 tutuimmalle asiakkaalle, merkitty esimerkiksi", caption: "Listalla on kolmekymmentä, viestejä lähtee aluksi kymmenen." } },
        {
          ol: [
            "Aloita asiakkaista, jotka kävivät usein ja lähtivät tyytyväisinä.",
            "Valitse ne, joista sinä tai joku tekijöistä muistaa jotain.",
            "Jätä listalle vain ne, jotka ovat antaneet luvan viesteihin.",
            "Poista muualle muuttaneet, viestit kieltäneet ja ne, joilla on jo aika varattuna.",
          ],
        },
        { p: "VaraaAin [asiakasrekisterissä](lesson:khach-hang) on valmis ryhmä ”Eivät ole palanneet”. Asiakkaan sivulla näkyvät aiemmat käynnit ja oma muistiinpanosi. Paperisella kalenterilla se onnistuu niin, että selaat neljä kuukautta taaksepäin ja vedät yli ne, jotka ovat käyneet sen jälkeen." },
        { note: "Varausta varten annettu puhelinnumero ei vielä ole lupa lähettää kutsuja. Suostumusta ja yksityisyyttä koskevat säännöt vaihtelevat maittain. EU:ssa niitä ovat GDPR ja sähköisen viestinnän säännöt. Kirjoita vain luvan antaneille ja kerro aina, miten viestit voi lopettaa.", kind: "warn", title: "Lupa ensin" },
      ],
    },
    {
      id: "viestin-kolme-osaa",
      title: "Hyvän viestin kolme osaa",
      blocks: [
        { p: "Viestiä ”50 prosentin alennus!” ei kannata lähettää. Se näyttää massamainokselta, ja vakioasiakas alkaa miettiä, miksi hän on maksanut täyden hinnan. Siitä, mitä puolen hinnan alennus tekee kassalle, kertoo artikkeli [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi)." },
        { h3: "1. Nimi ja yksi muisto" },
        { img: { src: shot("goi-ten-nho-chuyen"), w: 900, h: 980, alt: "Videon kuva ”Nimi ja yksi muisto”: Hannan viestissä lukee Hei Laura, joko vauva nukkuu yöt?", caption: "Lause, jonka voi lähettää vain yhdelle ihmiselle." } },
        { p: "”Hei Laura, joko vauva nukkuu yöt?” Tätä ei voi lähettää kenellekään muulle, joten Laura tietää, että viesti on hänelle. Mainitse vain asioita, joista asiakas on itse mielellään kertonut. Sairaudet, raha-asiat ja perheen vaikeudet eivät kuulu viestiin." },
        { h3: "2. Yksi tietty aika" },
        { img: { src: shot("moi-mot-gio-cu-the"), w: 900, h: 980, alt: "Videon kuva ”Yksi tietty aika”: Hannan viestissä lukee Keskiviikkona klo 10 on vapaata", caption: "Vastaukseksi riittää kyllä tai ei." } },
        { p: "”Keskiviikkona klo 10 on vapaata.” Siihen on helpompi vastata kuin viestiin ”tule käymään, kun ehdit”. Valitse aika, joka sopii asiakkaan vanhoihin tapoihin, ja varmista, että se on oikeasti vapaana." },
        { h3: "3. Ei on helppo sanoa" },
        { p: "”Jos nyt on kiire, joskus toiste.” Tämä lause ottaa paineen pois. Kun asiakas ei tunne oloaan ahdistelluksi, hän vastaa herkemmin, vaikka vastaus olisi ei." },
        { p: "Kokonaisena: ”Hei Laura, joko vauva nukkuu yöt? Keskiviikkona klo 10 olisi vapaata, jos haluat laittaa kynnet kuntoon. Jos nyt on kiire, joskus toiste. Terveisin Hanna salongilta.”" },
      ],
    },
    {
      id: "viestimallit",
      title: "Viestimalleja eri asiakkaille",
      blocks: [
        { p: "Vaihda nimi, muisto ja aika. Jos ensimmäinen lause sopisi kenelle tahansa, kirjoita se uudestaan." },
        {
          table: {
            head: ["Asiakas", "Voit kirjoittaa"],
            rows: [
              ["Valitsee aina saman sävyn", "”Hei Anna, sain juuri maitoisen roosan, joka muistuttaa sinun väriäsi. Torstaina klo 14 on vapaata, jos haluat kokeilla. Ei haittaa, jos ei sovi.”"],
              ["Käy aina samalla tekijällä", "”Hei Maria, Lina kyseli sinua. Hänellä on vapaata perjantaina klo 9. Varaanko sen sinulle? Toinenkin kerta käy.”"],
              ["Kertoi tulevasta juhlasta", "”Hei Sara, eivätkö siskosi häät ole tässä kuussa? Voin varata sinulle ajan ennen niitä. Jos kaikki on jo valmiina, ihanaa juhlapäivää!”"],
              ["Viimeinen käynti meni huonosti", "”Hei Emma, minua harmittaa vieläkin, että kynnet irtosivat niin pian. Miten kynsiesi kävi sen jälkeen? Kuulisin mielelläni, jos ehdit vastata.”"],
              ["Vastaa, että on kiire", "”Totta kai. Laita viestiä, kun sinulle sopii.”"],
              ["On vaihtanut salonkia", "”Kiitos, kun kerroit. Jos olisimme voineet tehdä jotain paremmin, kuulen siitä mielelläni. Olet aina tervetullut.”"],
            ],
          },
        },
        { p: "Lähetä viestit yksitellen, työaikana ja salongin omasta numerosta. Kymmenen viestiä vie puoli tuntia, jos yhteen menee kolme minuuttia. Koko ryhmälle sopii paremmin [sähköposti](lesson:email-marketing). Säästä itse kirjoitetut viestit tutuimmille." },
      ],
    },
    {
      id: "laske-ja-lopeta",
      title: "Laske vastaukset ja tiedä, milloin lopetat",
      blocks: [
        { img: { src: shot("nhan-muoi-nguoi-bon-nguoi-hen"), w: 900, h: 980, alt: "Videon kuva ”10 viestiä”: 6 vastasi 2 päivässä, 4 varasi ajan samassa kuussa, merkitty esimerkiksi", caption: "Näin kävi tarinassa. Sinun lukusi ovat toiset." } },
        { p: "Esimerkissä kymmenestä viestistä tulee kuusi vastausta ja neljä varausta. Jos yhdet kynnet maksavat 50 euroa, se on 200 euroa. Sinä voit saada kaksi varausta tai et yhtään. Kirjaa joka kerta kolme lukua: lähetetyt, vastanneet ja varanneet." },
        { p: "Jos vastausta ei tule, anna olla. Älä kysy ”näitkö viestini?” äläkä muistuta joka viikko. Lisää asiakkaan tietoihin rivi ”Viesti 14.12., ei vastausta”, niin kukaan muu ei kirjoita samasta asiasta. Hän voi palata vielä puolen vuoden päästä, kunhan et ole ärsyttänyt häntä." },
        { p: "Helpointa on, jos lista ei pääse kasvamaan. Kun tarjoat seuraavaa aikaa jo kassalla, kuten artikkelissa [miten uusi asiakas saadaan palaamaan](lesson:khach-moi-khong-quay-lai), siihen kuluu yksi kysymys." },
      ],
    },
  ],
  howTo: {
    title: "Yksi hiljainen aamu, kymmenen viestiä",
    id: "kymmenen-viestia",
    after: "laske-ja-lopeta",
    lead: "Kerran kuukaudessa riittää hyvin.",
    steps: [
      { name: "Suodata lista", text: "Etsi asiakkaat, jotka eivät ole käyneet yli kolmeen kuukauteen ja joilla ei ole aikaa varattuna." },
      { name: "Valitse kymmenen", text: "Tutuimmat, tyytyväisinä lähteneet ja luvan antaneet. Kysy tekijöiltä, mitä he muistavat asiakkaista." },
      { name: "Katso vapaat ajat", text: "Kirjoita ylös kymmenen aikaa, jotka ovat oikeasti vapaina tällä ja ensi viikolla. Yksi jokaiselle." },
      { name: "Kirjoita viestit", text: "Nimi ja muisto, yksi aika, helppo ei. Lue viesti ääneen ennen kuin lähetät sen." },
      { name: "Kirjaa tulos", text: "Kuka vastasi, kuka varasi ja kuka pyysi lopettamaan. Muut saavat olla rauhassa." },
    ],
  },
  faq: [
    { q: "Milloin vanhalle asiakkaalle kannattaa kirjoittaa?", a: "Videossa raja on kolme kuukautta. Katso asiakkaan omaa rytmiä: jos hän kävi ennen kolmen viikon välein, voit kysyä kuulumisia jo kahdeksan viikon jälkeen." },
    { q: "Pitääkö viestiin laittaa alennus?", a: "Ei ensimmäiseen viestiin. Se, joka unohti tai oli kiireinen, ei lähtenyt hinnan takia. Jos haluat antaa jotain, kuvio yhteen kynteen maksaa sinulle paljon vähemmän kuin puolet hinnasta." },
    { q: "Voinko lähettää toisen viestin, jos hän ei vastaa?", a: "Älä lähetä. Yksi viesti riittää. Kirjaa päivä muistiin, niin kukaan muukaan salongista ei kirjoita hänelle uudestaan." },
    { q: "Tarvitsenko luvan viestin lähettämiseen?", a: "Kirjoita vain niille, jotka ovat suostuneet saamaan viestejä. Tarkista maasi säännöt. Jos joku pyytää lopettamaan, poista hänet listalta saman päivän aikana." },
  ],
  related: ["khach-hang", "khach-moi-khong-quay-lai", "email-marketing", "giam-gia-50-co-loi"],
};

export default article;
