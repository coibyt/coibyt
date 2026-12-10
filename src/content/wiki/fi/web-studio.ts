import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-studio/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "valokuvastudion-tyopajan-ja-konsultin-verkkosivut",
  lesson: "web-studio",
  category: "website",
  title: "Valokuvastudion, keramiikka- ja kynttiläpajan sekä opiskelukonsultin verkkosivut: kuvauspaketit käsirahalla, rajatut paikat ja ensimmäinen konsultaatio",
  metaTitle: "Valokuvastudion, työpajan ja konsultin verkkosivut",
  metaDescription:
    "Näin teet valokuvastudion, keramiikka- tai kynttiläpajan tai opiskelukonsultin sivut valmiista pohjasta: kuvauspaketit käsirahalla ja rajatut paikat.",
  keyword: "valokuvastudion verkkosivut",
  keywords: [
    "keramiikkapajan verkkosivut",
    "valokuvauksen ajanvaraus verkossa",
    "opiskelukonsultin verkkosivut",
    "kynttilätyöpajan varaus",
    "studion vuokraus tunneittain",
    "konsultaation varaus verkossa",
  ],
  excerpt: "Kolme pohjaa studioille, käsityöpajoille ja konsulteille: Lumen Photo Studio, Clay & Wick Workshop ja Nordic Pathway Study & Visa. Näin rakennat kuvauspaketit, perit käsirahan, järjestät työpajat rajatuilla paikoilla ja otat vastaan ensimmäiset konsultaatiot.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-studio-anh-lumen", 1200, 675),
    alt: "Lumen Photo Studion etusivu tietokoneella: tumma tausta, iso otsikko, kuvaaja työssään ja painike kuvausajan varaamiseen",
  },
  takeaways: [
    "Pohjia on **valokuvastudioille**, **käsityöpajoille** (keramiikka, kynttilät, kukat, maalaus, leivonta) ja **konsulteille** (opiskelu ulkomailla, viisumit, oleskeluluvat).",
    "Valokuvastudio myy **kuvauspaketteja**, joissa hinta, kesto ja muokattujen kuvien määrä näkyvät selvästi. Isompiin paketteihin kannattaa lisätä **Käsiraha**.",
    "Kiinteän aikataulun työpajoille sopivat **Ryhmätunnit**: jokaisella kerralla on paikkamäärä ja **jono**, kun paikat loppuvat.",
    "Konsultin kannattaa tarjota edullinen tai ilmainen **ensimmäinen konsultaatio**. Se on ovi kalliimpiin paketteihin.",
    "Vedokset, albumit, kynttilät, mukit ja oppaat myydään **Kauppa**-sivulla, joka näkyy vasta, kun lisäät tuotteita.",
  ],
  intro: [
    "Kun asiakas etsii valokuvastudion verkkosivut, keramiikkakurssia tai opiskelukonsulttia, hän vertailee yleensä useampaa paikkaa kerralla. Hän haluaa kolme vastausta nopeasti: mitä se maksaa, mitä hintaan sisältyy ja mitkä päivät ovat vapaana. Sivu, joka vastaa kaikkiin kolmeen ja jossa on varauspainike, saa asiakkaan. Sivu, jossa lukee \"kysy hintaa viestillä\", jää usein väliin.",
    "Tässä artikkelissa käytämme kolmea pohjaa VaraaAin [mallisivustojen](/website) kirjastosta: Hanoissa toimivia Lumen Photo Studiota ja Nordic Pathway Study & Visaa sekä Hoi Anissa toimivaa Clay & Wick Workshopia. Pohjien hinnat ovat Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "valitse-pohja",
      title: "Valitse yritykseesi sopiva pohja",
      blocks: [
        {
          table: {
            head: ["Pohja", "Sopii", "Tyyli"],
            rows: [
              ["Lumen Photo Studio", "Muotokuvat, perhekuvat, passikuvat, tuotekuvat", "Musta tausta, iso teksti, kulta"],
              ["Clay & Wick Workshop", "Keramiikka, kynttilät, kukat, maalaus, leivonta", "Terrakotan sävyt, kädet dreijalla"],
              ["Nordic Pathway Study & Visa", "Opiskelu ulkomailla, viisumit, luvat, yrityskonsultointi", "Laivastonsininen, selkeä, asiallinen"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-studio-anh"), alt: "Lumen Photo Studion etusivu puhelimessa: iso otsikko kehystämisen arvoisista kuvista ja painike kuvausajan varaamiseen", caption: "Lumen Photo Studio -pohja." } },
        { img: { ...img("trang-chu-website-workshop-gom-nen"), alt: "Clay & Wick Workshopin etusivu puhelimessa: iso kuva käsistä, jotka muotoilevat savea dreijalla", caption: "Clay & Wick Workshop -pohja." } },
        { img: { ...img("trang-chu-website-tu-van-du-hoc"), alt: "Nordic Pathwayn etusivu puhelimessa: laivastonsininen tausta, otsikko tiestä opiskelemaan Eurooppaan ja painike konsultaation varaamiseen", caption: "Nordic Pathway Study & Visa -pohja." } },
        { p: "Kirjoita otsikko uudelleen lupaukseksi omille asiakkaillesi, esimerkiksi \"Rennot perhekuvat, tiedostot viidessä päivässä\" tai \"Kaksi tuntia dreijalla, kaksi mukia kotiin\". Pääpainikkeen pitää kertoa tarkasti, mitä seuraavaksi tapahtuu, kuten kuvausajan tai konsultaation varaus." },
      ],
    },
    {
      id: "valokuvastudio",
      title: "Valokuvastudio: paketit, käsiraha ja tilavuokra",
      blocks: [
        { p: "Lumen jakaa palvelut kolmeen ryhmään: muotokuvat, yrityskuvat ja passikuvat sekä tuotekuvat ja studion vuokraus. Jokaisessa paketissa näkyvät hinta, kesto ja mitä asiakas saa: tunnin muotokuvaus maksaa 1 500 000 VND ja sisältää kaksi asua ja 10 muokattua kuvaa, perhekuvaus 2 500 000 VND enintään kuudelle hengelle, passikuvat 100 000 VND ja puolen päivän yrityskuvaus 8 000 000 VND." },
        { img: { ...img("bang-gia-goi-chup-anh"), alt: "Lumen Photo Studion hinnasto puhelimessa: muotokuvaus, perhekuvaus ja pariskuntakuvaus, jokaisessa hinta ja kesto", caption: "Jokaisessa paketissa kerrotaan muokattujen kuvien määrä." } },
        { p: "Asiakas valitsee paketin, painaa **”Jatka”**, valitsee kuvaajan tai valinnan **”Kuka tahansa vapaana oleva”** ja sen jälkeen päivän ja ajan. Laske paketin kestoon mukaan vaatteiden vaihto ja meikki, jotta varaukset eivät mene päällekkäin." },
        { h3: "Peri käsiraha isommista kuvauksista" },
        { p: "Perhe- tai yrityskuvaus vie ison osan päivästä, ja myöhäinen peruutus maksaa sinulle koko ajan. Kun lisäät tai muokkaat palvelua, kirjoita summa kohtaan **Käsiraha**. Verkossa maksava asiakas maksaa ensin käsirahan ja loput studiolla. Pankkitiedot ovat kohdassa **Asetukset**, **Maksut ja laskutus**. Edullisiin palveluihin, kuten passikuviin, käsirahaa ei tarvita." },
        { h3: "Vuokraa studiotiloja tunneittain" },
        { p: "Pohjassa studion tunnin vuokra varataan kuten mikä tahansa palvelu. Jos sinulla on useampi tila ja haluat asiakkaan valitsevan vapaan, mene kohtaan **Asetukset**, **Varaukset ja ehdot**, **Lisätoiminnot** ja ota käyttöön **Kentät & tilat**, ja lisää sitten jokainen tila. Tilassa on yksi varaus kerrallaan. Asetukset tehdään samoin kuin urheilukentille, katso [urheilukenttien varaussivusto](lesson:web-san-the-thao)." },
        { h3: "Myy vedoksia ja albumeja" },
        { p: "Kun lisäät tuotteita, valikkoon ilmestyy **Kauppa**-sivu. Lumen myy kehystettyjä vedoksia, pellavakantisia albumeja, canvas-tauluja, minivedossarjoja ja puisen muistolaatikon. Lähetä kaupan linkki valmiiden kuvien mukana, koska silloin asiakas tilaa vedoksia todennäköisimmin." },
        { img: { ...img("cua-hang-anh-in-album-studio"), alt: "Lumen Photo Studion kauppasivu: hakukenttä, vedosten ja albumien suodatin, kehystetty muotokuva ja pellavakantinen albumi", caption: "Vedokset ja albumit Kauppa-sivulla." } },
      ],
    },
    {
      id: "tyopajat",
      title: "Keramiikka-, kynttilä- ja kukkapajat rajatuilla paikoilla",
      blocks: [
        { p: "Clay & Wick käyttää samalla sivulla kahta varaustapaa. Dreijakokemus (450 000 VND), pariskuntien keramiikkatreffit (800 000 VND) ja kakun koristelu varataan kellonaikana ohjaajan kanssa, koska dreijan ääreen mahtuu yksi ihminen tai yksi pari. Kynttiläpaja (400 000 VND) ja vesivärimaalaus aloittelijoille (350 000 VND) ovat ryhmätunteja, joissa on 8 paikkaa kerralla." },
        { img: { ...img("bang-gia-workshop-lam-gom-nen"), alt: "Clay & Wick Workshopin hinnasto puhelimessa: dreijakokemus, pariskuntien keramiikkatreffit ja keramiikan maalaus hintoineen", caption: "Keramiikkaryhmä Clay & Wick -pohjassa." } },
        {
          ol: [
            "Mene kohtaan **Asetukset**, avaa **Varaukset ja ehdot**, etsi **Lisätoiminnot** ja ota käyttöön **Ryhmätunnit**.",
            "Avaa hallintavalikosta **Ryhmätunnit** ja valitse **Ryhmätunti** työpajalle, esimerkiksi kynttiläpajalle.",
            "Anna **Paikkoja per tunti**. Laske pöydät tai työvälinesarjat, älä huoneen kokoa.",
            "Kohdassa **Viikkoaikataulu** paina **”Lisää tuntiaika”** jokaiselle kerralle: päivä, aika ja ohjaaja. Paina lopuksi **”Tallenna”**.",
          ],
        },
        { p: "Asiakas näkee kohdan **”Valitse tunti”**, tulevat kerrat, ohjaajan ja jäljellä olevat paikat. Hän valitsee **Paikat**, antaa tietonsa ja painaa **”Varaa paikka”**. Täydessä kerrassa lukee **”Täynnä · Jono”**, ja **”Liity jonoon”** tarkoittaa, että asiakas saa sähköpostin heti, kun joku peruu." },
        { img: { ...img("chon-buoi-workshop-lam-nen-con-cho"), alt: "Kynttiläpajan tuntivalinta 400 000 dongin hinnalla: lauantai kello 14.00 ja keskiviikko kello 18.00, kummassakin 8 paikkaa jäljellä", caption: "Asiakas näkee heti, missä on vielä tilaa." } },
        { note: "Yksityiset syntymäpäivät tai tiimijuhlat, kuten 3 500 000 VND:n ryhmäjuhla enintään 12 hengelle, kannattaa pitää tavallisena kellonaikavarauksena. Ryhmä varaa koko kerran eikä jaa sitä tuntemattomien kanssa.", kind: "tip", title: "Yksityiset ryhmäjuhlat" },
        { p: "Kerro kuvauksessa, mitä osallistuja vie kotiin, milloin työn voi noutaa (lasitettu ja poltettu keramiikka valmistuu yleensä noin viikossa), tarvitaanko kokemusta ja lähetätkö töitä matkailijoille." },
      ],
    },
    {
      id: "konsultit",
      title: "Opiskelu-, viisumi- ja yrityskonsultit",
      blocks: [
        { p: "Nordic Pathwayn hinnat alkavat 300 000 VND:n ensimmäisestä konsultaatiosta ja ulottuvat 25 000 000 VND:n yliopistohakupakettiin. Välissä ovat oleskelulupahakemus, viisumihaastattelun harjoittelu ja tuki perille muutossa. Kun hintahaarukka on näin laaja, järjestys ratkaisee." },
        { img: { ...img("bang-gia-tu-van-du-hoc-visa"), alt: "Nordic Pathwayn hinnasto puhelimessa: ensimmäinen konsultaatio, yliopistohakupaketti ja apurahahakemuksen valmennus hintoineen", caption: "Ensimmäinen konsultaatio on listan kärjessä." } },
        {
          ul: [
            "Nosta **ensimmäinen konsultaatio** ylimmäksi ja pidä se edullisena tai ilmaisena. Kukaan ei osta isoa pakettia tuntemattomalta.",
            "Isoissa paketeissa varattu aika on ensimmäinen tapaaminen, ei koko työ. Kerro vaiheet kuvauksessa.",
            "Lisää jokainen konsultti kohdassa **Henkilökunta** ja kerro hänen erikoisalansa, kuten opiskeluviisumit tai perhevierailut.",
            "Tilitoimistot, lakimiehet ja yrityskonsultit voivat käyttää samaa pohjaa ryhmillä kuten yrityksen perustaminen tai verot.",
          ],
        },
        { note: "Sivusto ei luo videotapaamisen linkkiä. Jos tapaat asiakkaita Zoomissa tai Google Meetissä, kirjoita palvelun kuvaukseen \"paikan päällä tai verkossa\" ja lähetä linkki varauksen jälkeen.", kind: "info", title: "Konsultaatio verkossa" },
      ],
    },
    {
      id: "asiakkaat-takaisin",
      title: "Lahjakortit, tarjoukset ja muistutukset",
      blocks: [
        {
          ul: [
            "**Lahjakortti** kuvaukseen tai työpajaan on suosittu syntymäpäivä- ja hääpäivälahja. Se liittyy palveluun, sillä on voimassaoloaika ja QR-koodi, jonka luet paikan päällä.",
            "**Tarjoukset** lähtölaskennalla, esimerkiksi perhekuvat ennen juhlapyhiä tai kauden kynttiläpaja.",
            "**Alennuskoodit** yhteistyökouluille, yrityksille tai matkaryhmille.",
            "**Muistutussähköpostit** 24 tuntia ja 2 tuntia ennen varausta vähentävät pitkien kuvausten peruuntumisia.",
          ],
        },
        { p: "Toimintojen käyttöönotto kerrotaan artikkelissa [verkkosivupohjan ominaisuudet](lesson:web-tinh-nang). Jos opetat monen viikon kursseja, katso myös [koulutuskeskuksen verkkosivut](lesson:web-dao-tao)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa ajanvaraus studiolle, työpajalle tai konsultille",
    lead: "Työ vie noin 30–45 minuuttia.",
    supplies: ["Paketit, hinnat ja kestot", "Työpajojen viikkoaikataulu ja paikat", "Henkilökunnan nimet ja kuvat", "Parhaat kuvasi"],
    steps: [
      { name: "Tee sivut pohjasta", text: "Valitse Lumen valokuvastudiolle, Clay & Wick työpajoille tai Nordic Pathway konsultoinnille ja paina Käytä tätä pohjaa." },
      { name: "Muokkaa hinnastoa", text: "Vaihda pakettien nimet, hinnat ja kestot ja kerro, mitä asiakas saa." },
      { name: "Lisää käsiraha", text: "Kirjoita Käsiraha isompiin paketteihin ja tarkista pankkitiedot kohdassa Maksut ja laskutus." },
      { name: "Ota Ryhmätunnit käyttöön", text: "Mene kohtaan Asetukset, Varaukset ja ehdot, Lisätoiminnot ja ota käyttöön Ryhmätunnit. Anna paikkamäärä ja viikkoaikataulu." },
      { name: "Lisää tuotteet", text: "Lisää vedokset, kynttilät, mukit tai kirjat, niin Kauppa tulee näkyviin. Piilota pohjan tuotteet, joita et myy." },
      { name: "Kokeile varausta", text: "Tee varaus toisella puhelimella ja tarkista vahvistussähköposti." },
    ],
  },
  faq: [
    { q: "Ovatko valokuvastudion verkkosivut ilmaiset?", a: "Kyllä. Sivut, ajanvaraus, ryhmätunnit ja kauppa ovat ilmaisia. Uusilla sivuilla on 30 päivän Pro-kokeilu." },
    { q: "Miten käsiraha toimii?", a: "Kirjoita summa kohtaan Käsiraha, kun lisäät tai muokkaat palvelua. Verkossa maksava asiakas maksaa ensin käsirahan ja loput paikan päällä." },
    { q: "Mitä tapahtuu, kun työpaja on täynnä?", a: "Kerta näkyy täytenä ja asiakas voi liittyä jonoon. Kun joku peruu, jonossa olevat saavat sähköpostin." },
    { q: "Voiko ensimmäinen konsultaatio olla ilmainen?", a: "Voi. Aseta hinnaksi 0 tai pidä se pienenä. Asiakas valitsee silti konsultin, päivän ja ajan." },
    { q: "Luoko sivusto Zoom- tai Google Meet -linkin?", a: "Ei. Mainitse verkkotapaaminen kuvauksessa ja lähetä linkki varauksen jälkeen." },
    { q: "En myy tuotteita. Näkyykö Kauppa silti?", a: "Ei. Kauppa-sivu näkyy vain, kun sinulla on tuotteita. Piilota pohjan tuotteet, niin sivu poistuu valikosta." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-dao-tao", "web-thoi-trang"],
};

export default article;
