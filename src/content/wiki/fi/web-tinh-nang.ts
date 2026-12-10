import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 1200, h = 750) => ({ src: `/wiki/web-tinh-nang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "verkkosivupohjan-ominaisuudet-ajanvaraus-kauppa",
  lesson: "web-tinh-nang",
  category: "website",
  title: "Mitä verkkosivupohjassa on: ajanvaraus verkossa, hinnasto, kauppa, tarjoukset ja chat asiakkaille",
  metaTitle: "Verkkosivupohjan ominaisuudet: varaus, kauppa, tarjoukset",
  metaDescription:
    "Jokaisessa VaraaAin pohjassa on ajanvaraus verkossa, hinnasto, tuotekauppa, tarjoussivu laskurilla ja chat. Katso, mitä kukin sivu tekee ja miten sitä käytät.",
  keyword: "verkkosivupohjan ominaisuudet",
  keywords: [
    "verkkosivut ajanvarauksella",
    "verkkokauppa pienelle yritykselle",
    "tarjoussivu lähtölaskennalla",
    "palveluhinnasto verkkosivuilla",
    "kauneushoitolan verkkosivut puhelimessa",
  ],
  excerpt: "Jokaisessa pohjassa on valmiina seitsemän sivua: etusivu, palvelut, tarjoukset, kauppa, ajanvaraus, meistä ja yhteystiedot. Käymme läpi jokaisen sivun, mitä asiakas näkee ja mistä hallitset sitä.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("trang-chu-website-mau-flutter-lash", 1200, 750),
    alt: "Flutter Lash Studio -mallisivuston etusivu: iso otsikko, ripsienpidennyskuva ja vaaleanpunainen painike ripsiajan varaamiseen",
  },
  takeaways: [
    "Jokaisessa pohjassa on **7 sivua**: Etusivu, Palvelut, Tarjoukset, Kauppa, Ajanvaraus, Meistä ja Yhteystiedot.",
    "Asiakas **varaa ajan ympäri vuorokauden**: hän valitsee palvelun, tekijän, päivän ja vapaan ajan. Uusi varaus näkyy heti hallintapaneelissasi.",
    "**Kaupassa** on ostoskori ja tilaukset, **tarjoussivulla** alennushinnat ja lähtölaskenta.",
    "Sivut mukautuvat puhelimeen, ja **varauspainike** on aina näytön alareunassa.",
    "Kaikki tekstit, kuvat ja hinnat muokkaat itse. Verkkosivujen tekijää ei tarvita.",
  ],
  intro: [
    "Ennen pohjan valintaa moni yrittäjä haluaa tietää, mitä sivut tekevät esittelyn lisäksi. Tässä artikkelissa käydään läpi VaraaAin verkkosivupohjan ominaisuudet yksi kerrallaan: mitä asiakas näkee, mitä hän painaa ja minne hänen tilauksensa ja varauksensa päätyvät, jotta voit hoitaa ne.",
    "Artikkelin kuvat ovat Flutter Lash Studio -pohjasta, joka on kuviteltu ripsistudio Hanoissa. Muiden alojen pohjissa värit, kuvat ja palvelut ovat erilaiset, mutta sivut ja niiden käyttö ovat täsmälleen samat.",
  ],
  sections: [
    {
      id: "trang-chu",
      title: "Etusivu: ensivaikutelma ja reitti kaikille sivuille",
      blocks: [
        { p: "Etusivulle asiakas tulee ensimmäisenä, Googlesta, Facebookista tai lähettämästäsi linkistä. Yläosassa on iso otsikko, yksi esittelylause, kuva yrityksestä ja kaksi painiketta: **ajan varaaminen** ja **kaikki palvelut**. Niiden alla ovat aukioloajat sekä Instagram-, TikTok- ja Facebook-painikkeet." },
        { p: "Kun asiakas vierittää alas, hän näkee suosituimmat palveluryhmät, kuvat tiloista, tiimin, aiempien asiakkaiden arvostelut, voimassa olevat tarjoukset ja kartan reittiohjeineen. Yläpalkista pääsee kaikille seitsemälle sivulle, joten asiakas ei koskaan eksy." },
        { img: { ...img("website-mau-tren-dien-thoai", 540, 1169), alt: "Flutter Lash Studio -mallisivusto puhelimessa: otsikko, ripsiajan varauspainike ja näytön alareunaan kiinnitetty varauspainike", caption: "Puhelimessa varauspainike on aina näytön alareunassa." } },
        { note: "Otsikon kannattaa kertoa selvästi, mitä teet ja missä, esimerkiksi ”Luonnolliset ripsienpidennykset Kalliossa”. Asiakas ymmärtää heti, ja Google osaa näyttää yrityksesi oikeille hakijoille.", kind: "tip", title: "Kirjoita otsikko sekä asiakkaalle että Googlelle" },
      ],
    },
    {
      id: "trang-dich-vu",
      title: "Palvelut-sivu: selkeä hinnasto ja jokaisella palvelulla oma varauspainike",
      blocks: [
        { p: "Palvelut-sivu ryhmittelee palvelut, esimerkiksi ripsienpidennykset, ripsikestotaivutus ja kulmat. Jokaisella palvelulla on kuva, nimi, yhden rivin kuvaus, **kesto** ja **hinta**. Vieressä oleva **”Varaa”**-painike vie asiakkaan suoraan ajan valintaan, ja palvelu on jo valittuna." },
        { img: { ...img("bang-dich-vu-kem-gia-website-mau"), alt: "Mallisivuston palvelusivu, jossa ripsienpidennysten ryhmä ja jokaisella palvelulla kuva, kuvaus, kesto 90 tai 120 minuuttia, hinta ja varauspainike", caption: "Jokaisella palvelulla on kuva, kuvaus, kesto, hinta ja oma varauspainike." } },
        { p: "Jokaisella palvelulla voi olla 2–5 kuvaa. Asiakas napauttaa palvelua nähdäkseen isot kuvat ja pidemmän kuvauksen. Hinnan, keston ja kuvat vaihdat sekä lisäät tai poistat palveluita hallintapaneelin kohdassa **Palvelut**. Muutokset näkyvät sivuilla heti tallennuksen jälkeen." },
      ],
    },
    {
      id: "dat-lich-online",
      title: "Ajanvaraus verkossa: asiakas valitsee ajan itse, eikä sinun tarvitse vastata viesteihin",
      blocks: [
        { p: "Tämä on tärkein ominaisuus. **Ajanvaraus**-sivulla asiakas etenee neljässä vaiheessa:" },
        {
          ol: [
            "Hän valitsee yhden tai useamman palvelun, ja samaan varaukseen voi lisätä lisäpalveluita.",
            "Hän valitsee tekijän tai jättää valinnaksi ”Kuka tahansa”.",
            "Hän valitsee päivän ja vapaan ajan. Varatut ajat ja aukioloaikojen ulkopuoliset ajat eivät näy.",
            "Hän antaa nimen, puhelinnumeron ja lisätiedot ja vahvistaa varauksen. Asetuksista riippuen asiakas maksaa paikan päällä, tilisiirrolla tai ennakkomaksuna verkossa.",
          ],
        },
        { img: { ...img("dat-lich-online-tren-website-mau"), alt: "Mallisivuston ajanvaraussivu, jossa ripsipalveluiden luettelo, hinnat ja jokaisen palvelun kohdalla musta varauspainike", caption: "Ajanvarauksen ensimmäinen vaihe: palvelun valinta." } },
        { p: "Uusi varaus näkyy heti hallintapaneelissa ja VaraaAi-sovelluksessasi. Asiakas saa vahvistuksen ja muistutuksen ennen aikaa, joten varauksia unohtuu vähemmän. Jos asiakas haluaa siirtää tai perua ajan, hän tekee sen itse vahvistusviestin linkistä asettamasi aikarajan puitteissa." },
        { note: "Sivut näyttävät vapaat ajat aukioloaikojen ja kunkin työntekijän työvuorojen mukaan. Syötä työajat oikein ennen kuin lähetät linkin asiakkaille, muuten asiakas voi varata ajan, jolloin paikka on kiinni.", kind: "warn", title: "Syötä työajat ensin" },
        { p: "Työaikojen, asiakkaiden välisen tauon ja ennakkomaksun asetukset kerrotaan artikkelissa [salongin ajanvaraus verkossa](lesson:dat-lich-online)." },
      ],
    },
    {
      id: "cua-hang",
      title: "Tuotekauppa: lisämyyntiä ilman erillistä verkkokauppaa",
      blocks: [
        { p: "**Kauppa**-sivulla näkyvät myymäsi tuotteet: seerumit, hoitoöljyt ja kotihoitopakkaukset. Sivulla on hakukenttä, lajittelu, suodatus ryhmän mukaan ja **”Alennuksessa”**-merkki. Asiakas painaa ostoskorikuvaketta lisätäkseen tuotteen ja tekee tilauksen, ja hän valitsee noudon liikkeestä tai kotiinkuljetuksen." },
        { img: { ...img("cua-hang-san-pham-website-mau"), alt: "Mallisivuston kauppasivu, jossa tuotehaku, suodattimet ja kolme ripsienhoitotuotetta hintoineen ja ostoskoripainikkeineen", caption: "Kaupassa on haku, suodattimet ja ostoskori." } },
        { p: "Uusi tilaus näkyy hallintapaneelin kohdassa **Tilaukset**, ja mukana ovat asiakkaan nimi, puhelinnumero ja toimitustapa. Tuotteiden lisääminen ja tilausten käsittely kerrotaan artikkelissa [tuotteet ja tilaukset](lesson:san-pham-don-hang). Myös lahjakortteja voi myydä suoraan sivuilla." },
      ],
    },
    {
      id: "trang-uu-dai",
      title: "Tarjoussivu: määräaikaiset alennukset ja lähtölaskenta",
      blocks: [
        { p: "Jokainen tarjous on kortti, jossa on kuva, alennusprosentti, yliviivattu vanha hinta, uusi hinta ja **lähtölaskenta** tarjouksen päättymiseen. Asiakas painaa **”Katso tarjous”**, lukee ehdot ja varaa ajan tarjoushinnalla saman tien." },
        { img: { ...img("trang-uu-dai-website-mau"), alt: "Mallisivuston tarjoussivu, jossa kaksi korttia: ripsikestotaivutus 15 prosentin ja volyymiripset 20 prosentin alennuksella, vanha ja uusi hinta sekä lähtölaskenta", caption: "Tarjouksessa näkyy vanha hinta, uusi hinta ja jäljellä oleva aika." } },
        { p: "Jokaisella tarjouksella on oma linkki, joka sopii hyvin Facebook-mainokseen tai vanhoille asiakkaille lähetettäväksi. Kun tarjous päättyy, se katoaa sivuilta itsestään, eikä sinun tarvitse muistaa poistaa sitä." },
      ],
    },
    {
      id: "gioi-thieu-lien-he",
      title: "Meistä, yhteystiedot, arvostelut ja chat",
      blocks: [
        {
          ul: [
            "**Meistä**: yrityksen tarina, tiimi kuvineen ja kunkin osaamisalueineen sekä kuvat tiloista.",
            "**Yhteystiedot**: osoite, kartta, aukioloajat, puhelinnumero, jota napauttamalla soitetaan, ja sosiaalinen media.",
            "**Arvostelut**: palvelussa käyneitä asiakkaita pyydetään jättämään arvostelu, ja arvostelut näkyvät etusivulla.",
            "**Chat-painike**: pyöreä painike oikeassa alakulmassa. Asiakas lähettää kysymyksen, ja viesti tulee hallintapaneeliisi. Pro-paketissa on lisäksi AI-chat, joka vastaa hinnoista ja vapaista ajoista ja auttaa varaamaan, vaikka olisit kiireinen.",
            "**Kolme kieltä**: ulkomainen asiakas vaihtaa kieleksi englannin tai suomen.",
          ],
        },
        { p: "Sivut on myös valmiiksi tehty Googlea varten: jokaisella sivulla on oma otsikko ja kuvaus, kuvilla on kuvatekstit ja yrityksen tiedot on merkitty tavalla, jonka Google osaa lukea. Sinun ei tarvitse asentaa mitään lisää." },
      ],
    },
    {
      id: "quan-ly-o-dau",
      title: "Mistä hallitset kaikkea",
      blocks: [
        { p: "Kun kirjaudut sisään ja avaat omat sivusi, ylimpänä näkyy omistajan palkki. Sieltä pääset näihin:" },
        {
          table: {
            head: ["Mitä haluat tehdä", "Mistä"],
            rows: [
              ["Muokata sivujen tekstejä ja kuvia", "”Muokkaa sivuja” -painike, napauta kultaisella reunuksella merkittyä kohtaa"],
              ["Vaihtaa etusivun asettelua ja värimaailmaa", "Hallintapaneeli, kohta verkkosivujen ulkoasu"],
              ["Lisätä palveluita ja muuttaa hintoja", "Hallintapaneeli, kohta Palvelut"],
              ["Nähdä ja järjestellä varauksia", "Hallintapaneeli, kohta Varaukset, tai VaraaAi-sovellus"],
              ["Lisätä tuotteita ja käsitellä tilauksia", "Hallintapaneeli, kohdat Tuotteet ja Tilaukset"],
              ["Luoda tarjouksen", "Hallintapaneeli, kohta Tarjoukset"],
            ],
          },
        },
        { p: "Jos sinulla ei vielä ole sivuja, artikkeli [ilmainen verkkosivupohja](lesson:web-chon-mau) näyttää, miten ne luodaan 5 minuutissa. Asettelun ja värien muokkaus kerrotaan artikkelissa [salongin omat verkkosivut](lesson:website-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Tarkista sivut ennen kuin lähetät linkin asiakkaille",
    lead: "Tee tämä kerran sivujen luomisen jälkeen. Aikaa menee noin 10 minuuttia.",
    steps: [
      { name: "Avaa etusivu puhelimella", text: "Tarkista, että yrityksen nimi, otsikko, yläosan kuva ja puhelinnumero ovat jo omiasi." },
      { name: "Tarkista Palvelut-sivu", text: "Hintojen ja kestojen pitää olla oikein. Poista palvelut, joita et tee." },
      { name: "Tee testivaraus", text: "Varaa aika toisella puhelimella ja katso, näkyykö varaus hallintapaneelissa." },
      { name: "Katso Kauppa ja Tarjoukset", text: "Piilota pohjan tuotteet ja tarjoukset, joita et myy." },
      { name: "Lähetä linkki asiakkaille", text: "Liitä linkki Facebookiin, Instagramiin ja Google Mapsiin ja tulosta QR-koodi tiskille." },
    ],
  },
  faq: [
    { q: "Pitääkö asiakkaan ladata sovellus varatakseen ajan?", a: "Ei. Asiakas varaa suoraan sivuilla puhelimen selaimella, ja hänen tarvitsee antaa vain nimi ja puhelinnumero." },
    { q: "Voinko poistaa Kauppa- tai Tarjoukset-sivun käytöstä?", a: "Voit. Jos et myy tuotteita, piilota kaikki tuotteet, niin sivu ei näy valikossa." },
    { q: "Voiko ennakkomaksun ottaa verkossa?", a: "Voi, yrityksen maksuasetuksista riippuen. Valitset, maksaako asiakas paikan päällä, tilisiirrolla vai ennakkomaksuna." },
    { q: "Pystyvätkö ulkomaiset asiakkaat lukemaan sivuja?", a: "Pystyvät. Sivut ovat vietnamiksi, englanniksi ja suomeksi, ja asiakas vaihtaa kielen ylhäällä olevasta painikkeesta." },
    { q: "Saanko tiedon uudesta varauksesta?", a: "Saat. Uusi varaus näkyy heti hallintapaneelissa ja VaraaAi-sovelluksessa, ja saat ilmoituksen puhelimeen, jos olet ottanut ilmoitukset käyttöön." },
  ],
  related: ["web-chon-mau", "dat-lich-online", "san-pham-don-hang"],
};

export default article;
