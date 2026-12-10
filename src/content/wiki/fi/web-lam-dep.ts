import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-lam-dep/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "ripsi-kulmakarva-ja-meikkistudion-verkkosivut",
  lesson: "web-lam-dep",
  category: "website",
  title: "Ripsistudion, kulma- ja huulipigmentoinnin, ihonhoitolan, vahaus- ja laserstudion, häämeikkaajan ja tatuointistudion verkkosivut: huollot, konsultaatiot ja käsirahat",
  metaTitle: "Ripsi-, kulma- ja meikkistudion verkkosivut ajanvarauksella",
  metaDescription:
    "Näin teet ripsistudion, kulmapigmentoinnin, ihonhoidon, vahauksen, häämeikin tai tatuointistudion sivut pohjasta: hinnasto, huollot, konsultaatio, käsiraha.",
  keyword: "ripsistudion verkkosivut",
  keywords: [
    "kestopigmentoinnin verkkosivut",
    "häämeikkaajan verkkosivut",
    "ripsienpidennysten varaus verkossa",
    "tatuointistudion verkkosivut",
    "vahausstudion verkkosivut",
    "ihonhoitolan verkkosivut",
  ],
  excerpt: "Kuusi pohjaa kauneusalan erikoisosaajille: Flutter Lash Studio, Lumi Brow & Lip Studio, Glow Lab Beauty, Silk Wax & Laser, Rose Bridal Makeup ja Black Lotus Tattoo. Näin hinnoittelet huollot, tarjoat konsultaation ensin, pyydät käsirahan pitkistä palveluista ja kirjoitat jälkihoito-ohjeet.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-tiem-mi-flutter-lash", 1200, 675),
    alt: "Flutter Lash Studion etusivu tietokoneella: iso otsikko, kolme kuvaa ripsienpidennyksistä ja painike ripsiajan varaamiseen",
  },
  takeaways: [
    "Pohjia on **ripsistudioille**, **kulma- ja huulipigmentointiin**, **ihonhoitoon**, **vahaukseen ja laserkarvanpoistoon**, **häämeikkiin** ja **tatuointistudioille**.",
    "Lisää **huolto** hinnastoon omana palvelunaan ja kerro nimessä, milloin se tehdään, esimerkiksi ripsihuolto 2 tai 3 viikon päästä.",
    "Pigmentoinnissa, tatuoinneissa ja laserissa asiakas varaa ensin lyhyen **konsultaation**, edullisen tai ilmaisen.",
    "Pitkiin tai kalliisiin palveluihin, kuten kulmiin, hääpäivän meikkiin tai koko päivän tatuointiin, kannattaa asettaa **käsiraha** palvelukohtaisesti.",
    "Kirjoita valmistautumis- ja jälkihoito-ohjeet **kuvaukseen** ja näytä oikeat tulokset **palvelun kuvissa**.",
  ],
  intro: [
    "Ripsistudion verkkosivuja, kulmastudiota tai häämeikkaajaa etsivä asiakas tietää yleensä, mitä haluaa. Hän tarkistaa kolme asiaa: miltä lopputulos näyttää, mitä se maksaa ja milloin on vapaata. Kun ripsistudion verkkosivut vastaavat näihin ja niissä on varauspainike, varauksia tulee myös keskellä yötä.",
    "Tässä artikkelissa käytämme kuutta pohjaa VaraaAin [mallisivustojen](/website) kirjastosta: Flutter Lash Studio ja Lumi Brow & Lip Studio Hanoissa, Glow Lab Beauty ja Rose Bridal Makeup Ho Chi Minh Cityssä, Silk Wax & Laser Da Nangissa ja Black Lotus Tattoo Hanoissa. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-lam-dep",
      title: "Valitse ammattiisi sopiva pohja",
      blocks: [
        { p: "Kaikissa kuudessa pohjassa on etusivu, hinnasto, varaussivu, esittely ja yhteystiedot. Ne eroavat väreiltään, fonteiltaan ja etusivun teksteiltään, jotka on kirjoitettu kunkin alan asiakkaiden kielellä." },
        {
          table: {
            head: ["Pohja", "Sopii", "Etusivun tyyli"],
            rows: [
              ["Flutter Lash Studio", "Ripsienpidennykset, ripsikestotaivutus, kulmien laminointi", "Puuterinpunainen, pehmeä kursiivi"],
              ["Lumi Brow & Lip Studio", "Kestopigmentointi, microblading, huulet", "Ruskea ja kerma, vahva, pelkistetty"],
              ["Glow Lab Beauty", "Ihoanalyysi, kasvohoidot, kosmetiikkakauppa", "Kaupan kuva, osto- ja varauspainike"],
              ["Silk Wax & Laser", "Vahaus, sokerointi, laserkarvanpoisto", "Vaalea beige, rauhallinen"],
              ["Rose Bridal Makeup", "Häämeikki, juhlameikki, meikkikurssit", "Isot kirjaimet, kultainen kursiivi"],
              ["Black Lotus Tattoo", "Tatuoinnit, lävistykset", "Musta, pronssinkulta, suuraakkoset"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-mi"), alt: "Flutter Lash Studion etusivu puhelimessa: otsikko kauniista ripsistä heti herätessä ja painike ripsiajan varaamiseen", caption: "Flutter Lash Studio -pohja ripsistudiolle." } },
        { img: { ...img("trang-chu-website-phun-xam-chan-may"), alt: "Lumi Brow & Lip Studion etusivu: otsikko kauniista kulmista heti herätessä ja painike konsultaation varaamiseen", caption: "Lumi Brow & Lip: pääpainike varaa konsultaation." } },
        { p: "Katso kunkin pohjan pääpainiketta. Ripsistudio varaa ripsiajan, kulmastudio ja tatuointistudio konsultaation ja hääpohja koemeikin. Pääpainikkeen kannattaa olla se ensimmäinen askel, jonka asiakkaasi oikeasti ottavat. Kirjoita otsikko omin sanoin ja lisää alueesi nimi, esimerkiksi ”Luonnolliset ripsienpidennykset Kalliossa”." },
      ],
    },
    {
      id: "bang-gia-dam-lai",
      title: "Hinnasto, jossa huollot ja aikavälit näkyvät",
      blocks: [
        { p: "Ripsi- ja kulma-ala elää kanta-asiakkaista. Älä piilota huoltoja viesteihin, vaan lisää ne hinnastoon omina palveluinaan ja kerro aikaväli nimessä. Flutter Lash Studio tekee näin:" },
        {
          table: {
            head: ["Palvelu", "Hinta", "Kesto"],
            rows: [
              ["Klassiset ripsienpidennykset", "350 000 VND", "90 min"],
              ["Hybridiripset", "450 000 VND", "105 min"],
              ["Volyymiripset", "550 000 VND", "120 min"],
              ["Ripsihuolto (2–3 viikkoa)", "250 000 VND", "60 min"],
              ["Kollageenikestotaivutus ja värjäys", "380 000 VND", "60 min"],
              ["Kulmien laminointi", "350 000 VND", "50 min"],
              ["Ripsien turvallinen poisto", "80 000 VND", "20 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-noi-mi-va-dam-mi"), alt: "Ripsihinnasto puhelimessa: klassiset 350 000 VND, hybridi 450 000 VND, volyymi 550 000 VND ja ripsihuolto", caption: "Ripsihuolto on samassa ryhmässä kuin pidennykset." } },
        { p: "Kun asiakas lukee ”huolto (2–3 viikkoa)”, hän tietää kysymättä, milloin tulla uudelleen. Lumi Brow & Lip tekee samoin konsultaatio- ja korjausryhmässään: vuosittainen värin päivitys 1 200 000 VND kuvauksella ”12–18 kuukauden välein”, ja microbladingin kuvauksessa kerrotaan, että 6 viikon jälkikäsittely kuuluu hintaan." },
        { img: { ...img("bang-gia-phun-xam-chan-may-moi"), alt: "Lumi Brow & Lip -hinnasto: microblading 3 500 000 VND, ombre-puuterikulmat 3 000 000 VND ja yhdistelmäkulmat", caption: "Jokaisen pigmentoinnin kesto on todellinen, 150–180 minuuttia." } },
        {
          ul: [
            "Merkitse palvelun **todellinen kesto**. Jos 150 minuutin kulmat on merkitty 60 minuutiksi, jokainen seuraava asiakas joutuu odottamaan.",
            "Jos tarvitset aikaa sängyn vaihtoon, neulojen vaihtoon tai desinfiointiin, täytä palveluun **”Siivousaika jälkeen (minuuttia)”**.",
            "Pienet lisät, kuten vanhojen ripsien poisto tai kulmien värjäys, voi tehdä **lisäpalveluiksi**, jotka asiakas valitsee varatessaan.",
            "Asiakas saa muistutussähköpostin ennen aikaa, joten unohduksia tulee vähemmän.",
          ],
        },
      ],
    },
    {
      id: "tu-van-truoc",
      title: "Ensin konsultaatio, sitten hoito",
      blocks: [
        { p: "Kestopigmentointi, tatuointi ja laser jännittävät asiakasta. Helpoin ratkaisu on lyhyt konsultaatio, jonka hän varaa verkosta kuten minkä tahansa palvelun. Kolmessa pohjassa se on valmiina:" },
        {
          table: {
            head: ["Pohja", "Konsultaatio", "Hinta", "Kesto"],
            rows: [
              ["Lumi Brow & Lip", "Konsultaatio ja värikoe", "200 000 VND (vähennetään hoidosta)", "30 min"],
              ["Silk Wax & Laser", "Konsultaatio ja lasertesti", "Maksuton", "20 min"],
              ["Black Lotus Tattoo", "Tatuointikonsultaatio", "Maksuton", "30 min"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-xam"), alt: "Black Lotus Tattoon musta etusivu: otsikko koko elämän kestävästä taideteoksesta ja painike konsultaation varaamiseen", caption: "Black Lotus Tattoo kutsuu ensin ilmaiseen konsultaatioon." } },
        { p: "Maksuttoman palvelun hinta näkyy nollana, ja asiakas valitsee silti ajan ja tekijän. Saat selkeän kalenterin, eikä sinun tarvitse vastata hintakyselyihin viesti kerrallaan. Varsinaisen hoitoajan sovitte konsultaation jälkeen paikan päällä." },
        { img: { ...img("trang-chu-website-wax-triet-long"), alt: "Silk Wax & Laserin beige etusivu: otsikko sileästä ihosta helposti ja varauspainike", caption: "Silk Wax & Laser tarjoaa maksuttoman lasertestin." } },
        { p: "Tatuointistudio voi hinnoitella koon ja ajan mukaan kuvan sijaan: alle 5 cm pieni tatuointi 800 000 VND, puolen päivän sessio 3 000 000 VND ja koko päivän sessio 6 000 000 VND. Asiakas saa käsityksen hinnasta, ja yksityiskohdat sovitaan konsultaatiossa." },
      ],
    },
    {
      id: "dat-lich-va-tien-coc",
      title: "Tekijän valinta ja käsiraha",
      blocks: [
        { p: "Kaikki näiden pohjien palvelut varataan tutulla tavalla. Asiakas valitsee palvelun, napauttaa **”Jatka”**, valitsee tekijän tai **”Kuka tahansa vapaana oleva”**, päivän ja ajan, kirjoittaa tietonsa ja napauttaa **”Vahvista varaus”**." },
        { img: { ...img("chon-chuyen-vien-dat-lich-noi-mi"), alt: "Klassisten ripsienpidennysten varausvaihe 350 000 VND: valittavana kuka tahansa vapaana oleva tai kaksi ripsiteknikkoa, alla päivän valinta", caption: "Asiakas valitsee tekijän ja sitten päivän." } },
        { p: "Ripsi- ja kulma-asiakkaat pysyvät saman tekijän luona. Lisää kohdassa **Henkilökunta** kuva, nimi ja selkeä titteli, kuten huulipigmentoija tai laserhoitaja. Valitse jokaisessa palvelussa, kuka sitä tekee, ettei kukaan varaa tekijää, joka ei tee kyseistä hoitoa." },
        { p: "Pitkät, kalliit tai kerran päivässä tehtävät palvelut kannattaa varmistaa käsirahalla: kulmat 3 500 000 VND, hääpäivän meikki 3 500 000 VND, koko päivän tatuointi 6 000 000 VND. Avaa palvelu kohdassa **Palvelut** ja täytä **”Käsiraha”**, joka on valinnainen. Kun asiakas maksaa verkossa, hän maksaa varatessa vain käsirahan ja loput studiolla. Jos hän valitsee maksun paikan päällä tai tilisiirrolla, hän näkee koko hinnan." },
        { note: "Pohjissa ei ole valmiiksi asetettuja käsirahoja. Päätä summa itse jokaiselle palvelulle ja kirjoita myös peruutusehdot, katso artikkeli [peruutus- ja maksuehdoista](lesson:thanh-toan-chinh-sach).", kind: "warn", title: "Käsiraha asetetaan itse" },
        { img: { ...img("trang-chu-website-trang-diem-co-dau"), alt: "Rose Bridal Makeupin etusivu: iso otsikko elämän kauneimmasta päivästä ja painike koemeikin varaamiseen", caption: "Rose Bridal Makeup: koemeikki ennen häitä." } },
        { p: "Rose Bridal Makeupissa on morsiusryhmä (koemeikki 800 000 VND, hääpäivän meikki 3 500 000 VND, kaasot ja morsiamen äiti 700 000 VND hengeltä) sekä juhla- ja kurssiryhmä. Ensin tehdään koemeikki, sitten morsian varaa hääpäivän saman meikkaajan kanssa. Jos teet meikit asiakkaan luona, katso artikkeli [kotikäyntipalveluiden verkkosivuista](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "anh-va-cham-soc-sau",
      title: "Tuloskuvat, jälkihoito ja tuotemyynti",
      blocks: [
        { p: "Ripsi-, kulma- ja huuliasiakkaat haluavat nähdä tulokset ennen varausta. Avaa palvelu ja lisää muutama kuva kohtaan **Palvelun kuvat**. Ensimmäinen on pääkuva hinnastossa ja varaussivulla, ja loput asiakas näkee pyyhkäisemällä. Käytä omia töitäsi samassa valossa ja kysy lupa ennen kuin julkaiset kuvan, jossa asiakkaan kasvot näkyvät." },
        { p: "**Kuvaus** näkyy palvelun nimen alla, kun asiakas valitsee sen. Pidä se lyhyenä ja hyödyllisenä:" },
        {
          ul: [
            "Ennen: ei kahvia ennen huulipigmentointia, ei auringonottoa 2 viikkoon ennen laseria.",
            "Jälkeen: ripset kuivina 24 tuntia, ei vettä eikä meikkiä kulmiin 7 päivään.",
            "Kuinka kauan tulos kestää, kuten Flutterin kestotaivutuksessa: 6–8 viikkoa.",
            "Kenelle hoito sopii, kuten tummien huulten neutralointi.",
          ],
        },
        { img: { ...img("trang-chu-website-cham-soc-da"), alt: "Glow Lab Beautyn etusivu: kuva kosmetiikkakaupasta, otsikko ihollesi sopivista tuotteista, ostospainike ja ihoanalyysin varauspainike", caption: "Glow Lab Beauty: ihoanalyysin varaus ja ihonhoitotuotteet." } },
        { p: "Glow Lab Beautyssa on kameralla tehtävä ihoanalyysi 99 000 VND ja kaupassa 12 tuotetta. Kun sinulla on tuotteita, kauppa ilmestyy sivujen valikkoon itsestään. Ripsistudio voi myydä ripsishampoota, kulmastudio jälkihoitovoidetta ja tatuointistudio tatuointivoidetta, jolloin asiakas ostaa juuri sen, mitä neuvoit käyttämään." },
        { p: "Jotta asiakas palaa ajallaan, käytä **kanta-asiakaskorttia** (ilmainen huolto tietyn käyntimäärän jälkeen), **tarjouksia** hääkauden laskurilla ja **lahjakortteja** syntymäpäiviin. Ohjeet ovat artikkelissa [mallisivujen toiminnoista](lesson:web-tinh-nang). Jos teet myös kynsiä, katso artikkeli [kynsistudion verkkosivuista](lesson:web-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa verkkoajanvaraus ripsi-, kulma- tai meikkistudiolle",
    lead: "Vie noin 30–45 minuuttia.",
    supplies: ["Hinnasto, palveluiden kestot ja huoltojen aikavälit", "Jokaisen tekijän nimi, kuva ja titteli", "Muutama oikea tuloskuva jokaisesta palvelusta"],
    steps: [
      { name: "Luo sivut pohjasta", text: "Valitse alallesi sopiva pohja, ripset, kulmat, iho, vahaus, häät tai tatuoinnit, ja ota se käyttöön." },
      { name: "Muokkaa hinnastoa", text: "Vaihda nimet, hinnat ja todelliset kestot. Lisää huolto aikavälin kera sekä konsultaatio." },
      { name: "Kirjoita kuvaukset ja lisää kuvat", text: "Kirjoita jokaiseen palveluun valmistautumis- ja jälkihoito-ohjeet ja lisää tuloskuvat." },
      { name: "Lisää tekijät", text: "Lisää kohdassa Henkilökunta kuvat, nimet ja tittelit ja valitse, kuka tekee mitäkin palvelua." },
      { name: "Aseta käsirahat", text: "Täytä pitkiin tai kalliisiin palveluihin Käsiraha ja kirjoita peruutusehdot." },
      { name: "Kokeile varausta", text: "Varaa toisella puhelimella nähdäksesi, mitä asiakas näkee, ja peru varaus sitten." },
    ],
  },
  faq: [
    { q: "Ovatko ripsistudion verkkosivut ilmaiset?", a: "Kyllä. Verkkosivut ja verkkoajanvaraus ovat ilmaisia. Uudet sivut saavat Pro-paketin 30 päivän kokeilun." },
    { q: "Miten saan asiakkaat palaamaan huoltoon?", a: "Lisää huolto omaksi palvelukseen ja kerro aikaväli nimessä. Asiakas saa muistutussähköpostin ennen aikaa, ja kanta-asiakaskortti antaa syyn palata." },
    { q: "Voinko pyytää käsirahan?", a: "Voit. Täytä Käsiraha jokaiseen palveluun. Kun asiakas maksaa verkossa, hän maksaa käsirahan varatessa ja loput studiolla." },
    { q: "Voiko asiakas varata ilmaisen konsultaation?", a: "Voi. Luo palvelu, jonka hinta on 0 ja kesto 20–30 minuuttia. Asiakas valitsee ajan ja tekijän kuten muissakin palveluissa." },
    { q: "Mihin ennen ja jälkeen -kuvat laitetaan?", a: "Jokaisen palvelun kohtaan Palvelun kuvat. Ensimmäinen on pääkuva, ja loput asiakas selaa varaussivulla." },
    { q: "Miten tatuointistudion kannattaa näyttää hinnat?", a: "Hinnoittele koon ja tuntien mukaan, esimerkiksi pieni, puoli päivää ja koko päivä, ja sovi yksityiskohdat konsultaatiossa." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nail", "web-spa"],
};

export default article;
