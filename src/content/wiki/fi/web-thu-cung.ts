import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thu-cung/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "lemmikkipalveluiden-verkkosivut",
  lesson: "web-thu-cung",
  category: "website",
  title: "Trimmaamon, eläinlääkärin, lemmikkihoitolan ja koirakoulun verkkosivut: trimmausajat verkosta ja lemmikin yöpyminen",
  metaTitle: "Lemmikkipalveluiden verkkosivut ajanvarauksella",
  metaDescription:
    "Näin teet trimmaamon, eläinlääkärin tai lemmikkihoitolan verkkosivut valmiista pohjasta: hinnat painon mukaan, trimmausajat verkosta ja rajatut hoitopaikat.",
  keyword: "lemmikkipalveluiden verkkosivut",
  keywords: [
    "lemmikkihoitolan verkkosivut",
    "trimmausajan varaus verkossa",
    "eläinlääkärin verkkosivut",
    "koiran ja kissan hoitopaikka yöksi",
    "koirakoulun verkkosivut",
    "lemmikkikaupan ohjelmisto",
  ],
  excerpt: "Viisi pohjaa lemmikkialalle: Happy Paws Pet Spa, Kind Paws Vet, Cozy Tails Pet Hotel, Good Boy Dog School ja Paw Market. Näin hinnoittelet painon mukaan ja otat Lemmikkihoitola-toiminnon käyttöön, jotta yöhoitoon on rajattu määrä paikkoja.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-spa-thu-cung-happy-paws", 1200, 675),
    alt: "Happy Paws Pet Spa -sivujen etusivu tietokoneella kermanvaalean ja oranssin sävyissä: kuvia koirista ja kissoista sekä varauspainike",
  },
  takeaways: [
    "Pohjia on **trimmaamoille**, **eläinlääkäreille**, **lemmikkihoitoloille**, **koirakouluille** ja **lemmikkikaupoille**.",
    "Jaa pesun ja trimmauksen hinnat **painon** ja **rodun** mukaan, sillä iso koira vie paljon enemmän aikaa kuin pieni.",
    "Yöhoitoa varten ota käyttöön **Lemmikkihoitola**: asiakas valitsee **Lemmikit**, **Tuontipäivä**n ja **Hakupäivä**n. Hinta on lemmikkiä ja yötä kohden.",
    "Jokaiselle yölle asetetaan enimmäismäärä lemmikkejä. Täyttä yötä asiakas ei voi valita, joten et koskaan ota enempää kuin mahtuu.",
    "Omistaja kertoo kohdassa **Lemmikistä** nimen, rodun, iän, ruokinnan ja lääkkeet, ja luet tiedot ennen kuin lemmikki saapuu.",
  ],
  intro: [
    "Koiran tai kissan omistajalle lemmikki on perheenjäsen. Ennen kuin hän jättää sen kenenkään hoitoon, hän katsoo tarkkaan kuvat, hinnat ja sen, miten eläimistä huolehditaan. Hyvät lemmikkipalveluiden verkkosivut, joilla on selkeät hinnat painon mukaan, oikeat kuvat ja ajanvaraus, rauhoittavat omistajaa. Samalla sinä tiedät etukäteen, montako lemmikkiä päivälle on tulossa ja kuinka isoja ne ovat.",
    "Tässä artikkelissa käytämme VaraaAin [mallisivustojen](/website) kirjaston pohjia: Ho Chi Minh Cityssä toimivia Happy Paws Pet Spaa ja Kind Paws Vetiä sekä Hanoissa toimivia Cozy Tails Pet Hotelia, Good Boy Dog Schoolia ja Paw Marketia. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-thu-cung",
      title: "Valitse palveluusi sopiva pohja",
      blocks: [
        {
          table: {
            head: ["Pohja", "Sopii", "Valmiit palveluryhmät"],
            rows: [
              ["Happy Paws Pet Spa", "Trimmaamo, pesut, turkinhoito", "Pesu ja harjaus, Trimmaus, Lisäpalvelut"],
              ["Kind Paws Vet", "Eläinlääkäriasema", "Tarkastukset ja rokotukset, Hoito ja lääkitys"],
              ["Cozy Tails Pet Hotel", "Lemmikkihoitola, koirien päivähoito", "Yöpyminen, Hoito ja pesu"],
              ["Good Boy Dog School", "Koirakoulu", "Ryhmäkurssit, Yksityisohjaus"],
              ["Paw Market", "Lemmikkikauppa, jossa on trimmaus", "Trimmaus ja turkinhoito sekä kauppa"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa-thu-cung"), alt: "Happy Paws Pet Spa -sivujen etusivu puhelimessa: otsikko raikkaista, pörröisistä ja iloisista lemmikeistä sekä varauspainike", caption: "Happy Paws Pet Spa -pohja. Kuvassa vietnaminkielinen näkymä." } },
        { img: { ...img("trang-chu-website-phong-kham-thu-y"), alt: "Kind Paws Vet -sivujen etusivu: kuvassa eläinlääkäri halaa kullanväristä koiraa", caption: "Kind Paws -pohja eläinlääkäriasemalle." } },
        { p: "Vaihda etusivun otsikko sellaiseksi, joka puhuttelee lähialueesi omistajia, ja pidä pääpainikkeen teksti lyhyenä, esimerkiksi ”Varaa trimmaus” tai ”Varaa tarkastus”." },
      ],
    },
    {
      id: "bang-gia-thu-cung",
      title: "Trimmaamon hinnasto: painon ja rodun mukaan",
      blocks: [
        { p: "Viisikiloisen ja 25-kiloisen koiran pesu ovat aivan eri työt. Happy Paws -pohjassa ne on erotettu selvästi:" },
        {
          table: {
            head: ["Palvelu", "Hinta", "Kesto"],
            rows: [
              ["Pienen koiran pesu (alle 10 kg)", "250 000 VND", "60 min"],
              ["Ison koiran pesu (yli 10 kg)", "400 000 VND", "90 min"],
              ["Kissan pesu ja harjaus", "300 000 VND", "60 min"],
              ["Kokotrimmaus, pieni koira", "450 000 VND", "120 min"],
              ["Rotukohtainen trimmaus", "600 000 VND", "150 min"],
              ["Kynsien leikkuu", "60 000 VND", "15 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-tam-cat-tia-long"), alt: "Trimmaamon hinnasto: pienen alle 10 kg koiran pesu 250 000 VND, ison koiran pesu 400 000 VND sekä takkujen selvitys ja karvanpoisto 300 000 VND", caption: "Pesun hinnat painon mukaan." } },
        {
          ul: [
            "Aseta **kesto** ryhmän suurimman lemmikin mukaan, niin päivä ei mene liian tiukaksi.",
            "Laita pienet palvelut, kuten kynsien leikkuu ja hampaiden puhdistus, lisäpalveluiden ryhmään. Asiakas lisää ne varatessaan pesun.",
            "Pohjassa on pennun tutustumiskäynti hintaan 150 000 VND, 30 minuuttia: pentu tottuu föönin ääneen ennen ensimmäistä oikeaa pesua.",
            "Lisää trimmaajat kohdassa **Henkilökunta**, jotta asiakas voi valita ihmisen, jonka lemmikki jo tuntee.",
          ],
        },
        { p: "Eläinlääkäriasema jakaa hinnastonsa tarkastuksiin ja rokotuksiin (yleistarkastus 200 000 VND, pentupaketti koirille ja kissoille, vuosirokotukset) sekä hoitoon (hammaskiven poisto, ihon ja korvien tutkimus, ikääntyvän lemmikin tarkastus). Hintojen merkitseminen ja eläinlääkärin valinta toimivat samoin kuin artikkelissa [klinikan verkkosivut](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "khach-san-thu-cung",
      title: "Yöhoito: ota Lemmikkihoitola käyttöön",
      blocks: [
        { p: "Yöhoito ei ole sama asia kuin kellonaikaan sidottu varaus. Asiakas valitsee aikavälin, ja joka yö sinulla on vain tietty määrä häkkejä tai huoneita. Näin otat sen käyttöön:" },
        {
          ol: [
            "Mene kohtaan **Asetukset**, avaa **Varaukset ja ehdot**, etsi **Lisätoiminnot** ja ota käyttöön **Lemmikkihoitola**.",
            "Avaa hallintavalikosta **Lemmikkihoitola**. Valitse **Yöpyminen** palvelulle, jota käytät yöhoitoon.",
            "Anna **Lemmikkejä per yö**, esimerkiksi 8. Palvelun hinta on yhden lemmikin yhden yön hinta, ja se näkyy muodossa **/ lemmikki / yö**. Paina **”Tallenna”**.",
          ],
        },
        { p: "Asiakas avaa palvelun ja valitsee ensin kohdasta **Lemmikit** montako lemmikkiä tuo, sitten **Tuontipäivä**n ja **Hakupäivä**n. Jokaisen päivän kohdalla näkyy vapaiden paikkojen määrä, esimerkiksi **”8 vapaana”**, ja täysi päivä näkyy merkinnällä **Täynnä**. Loppusumma lasketaan valmiiksi lemmikkien ja öiden määrästä, ja sen kohdalla lukee **Yhteensä · maksu paikan päällä**. Tuonti ja nouto ovat oletuksena noin kello 12, tai omistajan kanssa sovittuna aikana." },
        { img: { ...img("chon-ngay-gui-don-thu-cung"), alt: "Lemmikin yöhoidon varausvaihe: valittavana 1, 2 tai 3 lemmikkiä ja tuontipäivän kalenteri, jossa joka päivä 8 paikkaa vapaana", caption: "Valitse lemmikkien määrä ja sitten päivät." } },
        { p: "Asiakas täyttää kohdan **Lemmikistä (nimi, rotu, ikä, ruoka, lääkkeet…)** ja painaa **”Varaa hoito”**. **Lemmikkihoitola**-sivun kohdasta **Tänä päivänä** näet, mitkä lemmikit **Saapuu**, mitkä ovat **Hoidossa** ja mitkä **Lähtee kotiin** tänään." },
        { img: { ...img("trang-chu-website-khach-san-thu-cung"), alt: "Cozy Tails Pet Hotel -sivujen etusivu: otsikko siitä, että lemmikkikin saa lomaa omistajan matkoilla, ja huoneen varauspainike", caption: "Cozy Tails Pet Hotel -pohja." } },
        { note: "Kesälomien ja joulun alla omistajat varaavat hoitopaikat hyvin aikaisin. Muistuta etusivulla tai somessa varaamaan ajoissa, ja harkitse paikkamäärän nostamista, jos saat lisää hoitajia.", kind: "tip", title: "Sesonki" },
      ],
    },
    {
      id: "huan-luyen-cho",
      title: "Koirakoulu ja asiakkaiden paluu",
      blocks: [
        { p: "**Good Boy** -pohjassa on ryhmäkursseja (pentukoulu, arjen tottelevaisuus, agility) ja yksityisohjausta (yksityistunti 600 000 VND, käytösneuvonta 900 000 VND). Jos ryhmäkurssit pidetään kiinteän aikataulun mukaan, ota käyttöön **Ryhmätunnit** paikkojen rajaamiseksi. Siitä kerrotaan artikkelissa [kuntosalin ja joogastudion verkkosivut](lesson:web-gym-yoga)." },
        { img: { ...img("trang-chu-website-huan-luyen-cho"), alt: "Good Boy Dog School -sivujen etusivu: otsikko iloisista koirista ja iloisista omistajista sekä oranssi kurssin varauspainike", caption: "Good Boy -pohja koirakoululle." } },
        {
          ul: [
            "**Kanta-asiakaskortti**: kymmenen pesun jälkeen seuraava on ilmainen.",
            "**Kauppa**: myy ruokaa, shampoota ja leluja suoraan sivuilla. Kauppa näkyy vasta, kun olet lisännyt tuotteita.",
            "**Lahjakortti**, esimerkiksi viiden pesun paketti vakioasiakkaille.",
            "Muistutussähköposti ennen varattua aikaa vähentää unohtuneita käyntejä.",
          ],
        },
        { p: "Kanta-asiakaskorttien, kaupan ja lahjakorttien asetukset neuvotaan artikkelissa [mallisivuston toiminnot](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa ajanvaraus verkossa lemmikkipalvelullesi",
    lead: "Tähän menee noin 30 minuuttia.",
    supplies: ["Hinnasto painon mukaan", "Montako lemmikkiä voit ottaa hoitoon yössä", "Oikeita kuvia hoitamistasi lemmikeistä"],
    steps: [
      { name: "Tee sivut pohjasta", text: "Valitse yrityksellesi sopiva pohja: trimmaamo, eläinlääkäri, lemmikkihoitola tai koirakoulu, ja paina Käytä tätä pohjaa." },
      { name: "Muokkaa hinnastoa", text: "Jaa hinnat painon ja rodun mukaan ja merkitse jokaiselle palvelulle oikea kesto." },
      { name: "Lisää henkilökunta", text: "Mene kohtaan Henkilökunta ja lisää trimmaajat tai eläinlääkärit kuvineen ja työvuoroineen." },
      { name: "Ota Lemmikkihoitola käyttöön", text: "Jos otat lemmikkejä yöksi: Asetukset, Varaukset ja ehdot, Lisätoiminnot. Valitse Yöpyminen ja anna lemmikkien määrä per yö." },
      { name: "Vaihda kuvat", text: "Käytä oikeita kuvia lemmikeistä pesun tai trimmauksen jälkeen." },
      { name: "Kokeile varausta", text: "Varaa toisella puhelimella yksi pesu ja yksi kahden yön hoito." },
    ],
  },
  faq: [
    { q: "Ovatko lemmikkipalveluiden verkkosivut ilmaiset?", a: "Kyllä. Verkkosivut, ajanvaraus ja yöhoidon varaukset ovat ilmaisia. Uusilla sivuilla on 30 päivän Pro-kokeilu." },
    { q: "Miten yöhoito hinnoitellaan?", a: "Palvelun hinta on yhden lemmikin yhden yön hinta. Loppusumma lasketaan lemmikkien ja öiden määrästä, ja se maksetaan paikan päällä." },
    { q: "Voiko hoitoon tulla enemmän lemmikkejä kuin on paikkoja?", a: "Ei. Kun yölle on varattu asettamasi määrä lemmikkejä, se näkyy täytenä eikä asiakas voi valita sitä." },
    { q: "Voiko asiakas tuoda kaksi lemmikkiä kerralla?", a: "Kyllä. Asiakas valitsee lemmikkien määrän, kunhan jokaisena hoitoyönä on vielä tarpeeksi paikkoja." },
    { q: "Mistä tiedän, mitä lemmikki syö tai mille se on allerginen?", a: "Omistaja kirjoittaa sen varatessaan kohtaan Lemmikistä: nimi, rotu, ikä, ruoka ja lääkkeet. Luet tiedot ennen kuin lemmikki saapuu." },
    { q: "Mikä pohja sopii eläinlääkärille?", a: "Kind Paws Vet -pohja, jossa on valmiina tarkastukset, rokotukset ja hoidot. Asiakas valitsee eläinlääkärin varatessaan." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
