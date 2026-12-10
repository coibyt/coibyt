import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-phong-kham/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "klinikan-ja-hammaslaakarin-verkkosivut-ajanvarauksella",
  lesson: "web-phong-kham",
  category: "website",
  title: "Lääkäriaseman, hammasklinikan, ihoklinikan ja fysioterapian verkkosivut: selkeä hinnasto, lääkärin valinta ja ajanvaraus verkossa",
  metaTitle: "Klinikan ja hammaslääkärin verkkosivut ajanvarauksella",
  metaDescription:
    "Näin teet lääkäriaseman, hammasklinikan, ihoklinikan tai fysioterapian verkkosivut valmiista pohjasta: hinnasto, lääkärien esittely ja ajanvaraus verkossa.",
  keyword: "klinikan verkkosivut",
  keywords: [
    "hammaslääkärin verkkosivut",
    "lääkärin ajanvaraus verkossa",
    "lääkäriaseman verkkosivupohja",
    "klinikan ajanvarausjärjestelmä",
    "ihoklinikan verkkosivut",
    "fysioterapian verkkosivut",
  ],
  excerpt: "Neljä pohjaa terveysalalle: Bright Smile Dental (hammasklinikka), Nordlys-lääkärikeskus (yleislääkäri), Clarity Skin Clinic (ihotautien klinikka) ja Motion Physio (fysioterapia). Näin jaat palvelut erikoisaloittain, kerrot käyntien hinnat, esittelet lääkärit ja otat vastaan ajanvarauksia verkossa.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-nha-khoa-bright-smile-dental", 1200, 675),
    alt: "Bright Smile Dental -hammasklinikan verkkosivujen etusivu tietokoneella: turkoosi sävy, kuva vastaanotosta ja ajanvarauspainike",
  },
  takeaways: [
    "Pohjia on neljä: **Bright Smile Dental** (hammasklinikka), **Nordlys-lääkärikeskus** (yleislääkäri), **Clarity Skin Clinic** (ihotautien klinikka) ja **Motion Physio** (fysioterapia).",
    "Jaa palvelut **erikoisaloittain** tai **hoitoryhmittäin** ja merkitse jokaiselle käynnille hinta ja kesto, jotta ajat eivät mene päällekkäin.",
    "Potilas **valitsee lääkärin** tai vaihtoehdon ”Kuka tahansa vapaana oleva” ja sitten päivän ja ajan. Jokaiselta lääkäriltä näkyvät vain hänen omat vapaat aikansa.",
    "Pitkät hoidot, kuten implantit tai laminaatit, kannattaa aloittaa **edullisella konsultaatiokäynnillä**, ja itse hoito varataan sen jälkeen.",
    "Verkkosivut esittelevät klinikan ja ottavat vastaan varauksia. Ne **eivät** säilytä potilastietoja, joten älä kysy oireita tai terveystietoja varauksen lisätiedoissa.",
  ],
  intro: [
    "Potilas etsii klinikan yleensä Googlesta ja haluaa heti kolme vastausta: missä vastaanotto on, paljonko käynti maksaa ja onko tänään vapaita aikoja. Klinikan verkkosivut, joilla on selkeä hinnasto ja ajanvaraus verkossa, vastaavat kaikkiin kolmeen ja säästävät vastaanoton puheluilta, joissa kysytään vain vapaita aikoja.",
    "Tässä artikkelissa käytämme VaraaAin [mallisivustojen](/website) kirjaston terveysalan pohjia: Hanoissa toimivaa Bright Smile Dental -hammasklinikkaa, Da Nangissa toimivaa Nordlys-lääkärikeskusta sekä Ho Chi Minh Cityssä toimivia Clarity Skin Clinicia ja Motion Physiota. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-phong-kham",
      title: "Valitse klinikallesi sopiva pohja",
      blocks: [
        {
          table: {
            head: ["Pohja", "Sopii", "Valmiit palveluryhmät"],
            rows: [
              ["Bright Smile Dental", "Hammasklinikka, oikomishoito", "Tarkastus & puhdistus; Esteettinen hammashoito; Hoidot & implantit"],
              ["Nordlys-lääkärikeskus", "Yleislääkäri, perhelääkäri", "Yleislääkärin vastaanotto; Erikoislääkärit"],
              ["Clarity Skin Clinic", "Ihotautien klinikka, esteettinen lääketiede", "Vastaanotto & konsultaatio; Laser & nuorennus; Lääketieteellinen ihonhoito"],
              ["Motion Physio", "Fysioterapia, kuntoutus", "Fysioterapia; Kuntoutus"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-nha-khoa"), alt: "Bright Smile Dental -sivujen etusivu puhelimessa: otsikko terveistä hampaista ja itsevarmasta hymystä sekä ajanvarauspainike", caption: "Bright Smile Dental -pohja hammasklinikalle. Kuvassa vietnaminkielinen näkymä." } },
        { p: "Kaikissa neljässä pohjassa on vaaleat värit ja selkeä asettelu, joten klinikka näyttää heti ensimmäiseltä näytöltä siistiltä ja luotettavalta. Pääpainikkeessa lukee **”Varaa vastaanottoaika”** tai **”Varaa fysioterapia-aika”** eikä pelkkä ”Varaa”, joten potilas tietää tarkalleen, mitä painikkeesta tapahtuu." },
        { img: { ...img("trang-chu-website-phong-kham"), alt: "Nordlys-lääkärikeskuksen etusivu: merkinnät yleislääkäri ja erikoislääkärit, otsikko lääkäristä silloin kun tarvitset ja ajanvarauspainike", caption: "Nordlys-pohja yleislääkärin vastaanotolle." } },
      ],
    },
    {
      id: "bang-gia",
      title: "Hinnasto: jaa erikoisaloittain ja kerro hinta ja kesto",
      blocks: [
        { p: "Moni potilas ei kehtaa kysyä hintaa. Kun hinta näkyy suoraan sivuilla, aika on helpompi varata. Hammasklinikan pohjassa on valmiina nämä esimerkkihinnat, jotka vaihdat omiisi:" },
        {
          table: {
            head: ["Palvelu", "Hinta", "Kesto"],
            rows: [
              ["Hammastarkastus", "200 000 VND", "30 min"],
              ["Hammaskiven poisto ja kiillotus", "350 000 VND", "45 min"],
              ["Lapsen hammastarkastus", "150 000 VND", "30 min"],
              ["Hampaiden valkaisu vastaanotolla", "2 500 000 VND", "75 min"],
              ["Implanttikonsultaatio", "100 000 VND", "45 min"],
              ["Oikomishoidon kontrollikäynti", "300 000 VND", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nha-khoa"), alt: "Hammasklinikan hinnasto puhelimessa: hammastarkastus 200 000 VND, hammaskiven poisto 350 000 VND ja lapsen hammastarkastus 150 000 VND", caption: "Jokaisella palvelulla on kuva, kuvaus, hinta ja kesto." } },
        {
          ul: [
            "**Kesto** on aika, jonka hoitotuoli tai vastaanottohuone on varattuna. Kun kesto on oikein, ajat eivät mene päällekkäin.",
            "Kun hinta riippuu potilaan tilanteesta (implantit, oikomishoito, laminaatit), tarjoa edullinen **konsultaatiokäynti**. Lääkäri antaa tarkan kustannusarvion tutkimuksen jälkeen.",
            "Kerro kuvauksessa, mitä hintaan sisältyy, esimerkiksi ”sisältää röntgenkuvan” tai ”ei sisällä lääkkeitä”.",
          ],
        },
        { p: "Lääkärikeskus jakaa palvelut **erikoisaloittain**: korva-, nenä- ja kurkkutaudit, naistentaudit, lastentaudit ja silmätutkimus. Jokainen erikoisala on oma palvelunsa, ja se liitetään niihin lääkäreihin, jotka sitä oikeasti tekevät." },
        { img: { ...img("chuyen-khoa-phong-kham-tren-website"), alt: "Nordlys-lääkärikeskuksen palvelusivu: yleislääkärin vastaanotto 200 000 VND, terveystarkastuspaketti 1 200 000 VND ja erikoislääkärien ryhmä", caption: "Yleislääkärin vastaanotto ja erikoislääkärit." } },
      ],
    },
    {
      id: "bac-si",
      title: "Esittele lääkärit ja anna potilaan valita",
      blocks: [
        { p: "Potilas palaa mielellään saman lääkärin vastaanotolle, jolla kävi edellisellä kerralla. Lisää hallintapaneelin kohdassa **Työntekijät** jokainen lääkäri kuvan, tittelin (esimerkiksi ”Dr Tran Mai”), hänen tekemiensä palveluiden ja työaikojen kanssa. Lyhyt maininta lääkärin kokemuksesta auttaa uutta potilasta valitsemaan." },
        { img: { ...img("chon-bac-si-dat-lich-kham"), alt: "Hammastarkastuksen varaus: Valitse työntekijä -vaihe, jossa vaihtoehdot kuka tahansa vapaana oleva, Dr Tran Mai ja Dr Minh Khoi sekä joulukuun kalenteri", caption: "Potilas valitsee ensin lääkärin ja sitten päivän." } },
        {
          ol: [
            "Potilas valitsee palvelun ja painaa **”Jatka”**.",
            "Kohdassa **”Valitse työntekijä”** hän valitsee lääkärin tai vaihtoehdon **”Kuka tahansa vapaana oleva”**.",
            "Hän valitsee päivän kalenterista. Näkyvissä ovat vain ne ajat, jolloin kyseinen lääkäri on vapaana.",
            "Hän antaa nimensä, puhelinnumeronsa ja sähköpostinsa ja painaa **”Vahvista varaus”**. Potilas saa vahvistuksen sähköpostiin ja muistutuksen ennen vastaanottoaikaa.",
          ],
        },
        { note: "Käytä varauksen lisätietokenttää vain käytännön asioihin, kuten ”tarvitsen esteettömän sisäänkäynnin” tai ”tulen pienen lapsen kanssa”. Älä pyydä potilasta kertomaan oireistaan tai sairaushistoriastaan verkkosivujen kautta. Niistä kysytään vastaanotolla. Potilastiedot kuuluvat klinikan omaan potilastietojärjestelmään, eivät verkkosivuille.", kind: "warn", title: "Älä kysy terveystietoja verkkosivuilla" },
      ],
    },
    {
      id: "da-lieu-vat-ly-tri-lieu",
      title: "Ihoklinikka ja fysioterapia: usean käynnin hoitojaksot",
      blocks: [
        { p: "**Clarity Skin Clinic** -pohjassa on kolme ryhmää: **Vastaanotto & konsultaatio** (ihotautilääkärin vastaanotto 300 000 VND, aknen hoito, pigmenttimuutosten hoito), **Laser & nuorennus** (laser toning, mikroneulaus) ja **Lääketieteellinen ihonhoito** (kosteuttavat hoidot, jälkihoito). Laita **ihotautilääkärin vastaanotto** listan kärkeen, niin uusi potilas tietää, mistä aloittaa." },
        { p: "**Motion Physio** -pohjassa **ensikäynti** (60 minuuttia, 500 000 VND) ja **seurantakäynti** (45 minuuttia, 400 000 VND) ovat erillisiä palveluita. Ensikäynti on pidempi, koska siihen kuuluu tutkiminen ja arviointi. Lisää palveluita, kuten urheiluvammat, leikkauksen jälkeinen kuntoutus ja ikääntyneiden tasapainoharjoittelu." },
        { img: { ...img("trang-chu-website-vat-ly-tri-lieu"), alt: "Motion Physio -fysioterapiasivujen etusivu tummansinisellä taustalla: otsikko paluusta rakkaiden asioiden pariin ja ajanvarauspainike", caption: "Motion Physio -pohja fysioterapialle." } },
        { p: "Usean käynnin hoitojakson voi myydä monikäyttöisenä **lahjakorttina**, esimerkiksi viiden fysioterapiakäynnin sarjana 10 prosentin alennuksella. Potilas ostaa sen sivuilta ja saa kortin, jossa on QR-koodi, ja klinikka skannaa sen kerran jokaisella käynnillä. Käyttöönotto neuvotaan artikkelissa [mallisivuston ominaisuudet](lesson:web-tinh-nang)." },
        { p: "Ota käyttöön **jonotuslista**, niin kun joku peruu aikansa, jonossa olevat potilaat saavat tiedon vapautuneesta ajasta heti. Kiireisellä klinikalla tämä täyttää monta aikaa, jotka muuten jäisivät tyhjiksi." },
      ],
    },
  ],
  howTo: {
    title: "Näin otat klinikalla käyttöön ajanvarauksen verkossa",
    lead: "Aikaa kuluu noin 30 minuuttia.",
    supplies: ["Luettelo palveluista ja käyntien hinnoista", "Lääkärien nimet, kuvat ja työajat", "Aukioloajat"],
    steps: [
      { name: "Luo sivut pohjasta", text: "Valitse alallesi sopiva pohja: hammasklinikka, yleislääkäri, ihotautien klinikka tai fysioterapia, ja paina ”Käytä tätä pohjaa”." },
      { name: "Muokkaa hinnastoa", text: "Vaihda jokaisen palvelun nimi, hinta ja kesto. Jos hoidon hinta vaihtelee, tarjoa sen sijaan konsultaatiokäynti." },
      { name: "Lisää lääkärit", text: "Avaa Työntekijät ja lisää jokainen lääkäri kuvan, tittelin, palveluiden ja työvuorojen kanssa." },
      { name: "Syötä aukioloajat", text: "Verkossa näkyy vapaita aikoja vain aukioloaikoina ja lääkärien työvuoroissa." },
      { name: "Vaihda kuvat ja tekstit", text: "Käytä oman klinikkasi ja tiimisi kuvia ja kirjoita esittely, jossa mainitaan kaupunkisi." },
      { name: "Tee koevaraus", text: "Varaa aika toisella puhelimella ja tarkista, että varaus näkyy hallintapaneelissa ja vahvistussähköposti tulee perille." },
    ],
  },
  faq: [
    { q: "Ovatko klinikan verkkosivut ilmaiset?", a: "Ovat. Sivut ja ajanvaraus verkossa ovat molemmat ilmaisia. Uudet sivut saavat 30 päivän Pro-kokeilun." },
    { q: "Voiko verkkosivuilla säilyttää potilastietoja?", a: "Ei. Sivut on tarkoitettu klinikan esittelyyn ja ajanvaraukseen. Potilastiedot kuuluvat klinikan omaan potilastietojärjestelmään." },
    { q: "Voiko potilas valita lääkärin?", a: "Voi. Potilas valitsee lääkärin tai vaihtoehdon ”Kuka tahansa vapaana oleva”, ja näkyviin tulevat vain kyseisen lääkärin vapaat ajat." },
    { q: "Miten implanttien tai oikomishoidon hinta merkitään, kun jokainen tapaus on erilainen?", a: "Merkitse hinnastoon edullinen konsultaatiokäynti. Lääkäri antaa tarkan kustannusarvion tutkimuksen jälkeen." },
    { q: "Entä jos potilas peruu aikansa?", a: "Potilas voi perua ajan vahvistussähköpostin kautta. Jos jonotuslista on käytössä, jonossa olevat saavat tiedon vapautuneesta ajasta." },
    { q: "Muistutetaanko potilasta ennen vastaanottoa?", a: "Kyllä. Potilas saa vahvistuksen sähköpostiin varatessaan ja muistutusviestin ennen vastaanottoaikaa." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nha-hang"],
};

export default article;
