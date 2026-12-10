import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-gym-yoga/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "kuntosalin-ja-joogastudion-verkkosivut",
  lesson: "web-gym-yoga",
  category: "website",
  title: "Kuntosalin, joogastudion, nyrkkeilysalin, tanssikoulun ja uimakoulun verkkosivut: tuntien varaus, ryhmätunnit rajatuilla paikoilla ja sarjakortit",
  metaTitle: "Kuntosalin ja joogastudion verkkosivut ajanvarauksella",
  metaDescription:
    "Näin teet kuntosalin, joogan, nyrkkeilyn, tanssin tai uimakoulun verkkosivut valmiista pohjasta: tuntien varaus, rajatut ryhmätunnit, jono ja sarjakortit.",
  keyword: "kuntosalin verkkosivut",
  keywords: [
    "joogastudion verkkosivut",
    "ryhmäliikuntatuntien varaus verkossa",
    "joogatuntien varausjärjestelmä",
    "personal trainerin verkkosivut",
    "tanssikoulun verkkosivut",
    "ryhmätuntien varaus",
  ],
  excerpt: "Viisi pohjaa liikunta-alalle: Still Flow Yoga, Iron Fist Boxing, Pulse Dance Studio, Blue Lane Swim School ja Forge Personal Training. Näin erotat ryhmätunnit yksityistunneista, rajaat paikat Ryhmätunnit-toiminnolla ja myyt 10 kerran sarjakortin.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-yoga-still-flow", 1200, 675),
    alt: "Still Flow Yoga -sivujen etusivu tietokoneella: isot kirjaimet, kuva joogaa tekevistä ihmisistä ja painike tunnin varaamiseen",
  },
  takeaways: [
    "Pohjia on **joogalle ja pilatekselle**, **nyrkkeilylle**, **tanssitunneille**, **uimakouluille** ja **personal trainereille**. Jokaisessa on oman lajinsa värit ja tyyli.",
    "Jaa palvelut **ryhmätunteihin** ja **yksityistunteihin**. Kerro jokaisen tunnin hinta ja kesto selvästi.",
    "Oletuksena asiakas **valitsee ohjaajan ja sitten ajan**, samaan tapaan kuin kampaamoon varatessa.",
    "Kiinteän aikataulun tunneille kannattaa ottaa käyttöön **Ryhmätunnit**: jokaisella tunnilla on **paikkamäärä**, asiakas näkee **montako paikkaa on jäljellä** ja pääsee **jonoon**, kun tunti on täynnä.",
    "Myy 10 kerran sarjakortti **monta kertaa käytettävänä lahjakorttina**, jonka QR-koodin luet jokaisella käyntikerralla.",
  ],
  intro: [
    "Uusi asiakas katsoo kuntosalin verkkosivut tai joogastudion sivun usein illalla, kun hän miettii, lähteäkö huomenna treenaamaan. Jos tuntien aikataulu, yhden kerran hinta ja varauspainike näkyvät heti, hän varaa saman tien. Jos pitää lähettää viesti ja odottaa vastausta, moni jättää asian sikseen.",
    "Tässä artikkelissa käytämme VaraaAin [mallisivustojen](/website) kirjaston pohjia: Hanoissa toimivaa Still Flow Yogaa, Ho Chi Minh Cityssä toimivia Iron Fist Boxingia, Pulse Dance Studiota ja Forge Personal Trainingia sekä Da Nangissa toimivaa Blue Lane Swim Schoolia. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-the-thao",
      title: "Valitse lajillesi sopiva pohja",
      blocks: [
        {
          table: {
            head: ["Pohja", "Sopii", "Etusivun tyyli"],
            rows: [
              ["Still Flow Yoga", "Jooga, pilates, meditaatio", "Rauhallinen, isot kirjaimet, sammaleenvihreä"],
              ["Iron Fist Boxing", "Nyrkkeily, potkunyrkkeily, kamppailulajit", "Voimakas, keltamusta, lihavoitu teksti"],
              ["Pulse Dance Studio", "Tanssitunnit, zumba, aerobic", "Tumma tausta, neonpinkki"],
              ["Blue Lane Swim School", "Uimakoulu, vesijumppa", "Veden sininen, valoisa"],
              ["Forge Personal Training", "Personal training, pienet salit", "Tumma, limetinvihreä, treenikuvat"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-yoga"), alt: "Still Flow Yoga -sivujen etusivu puhelimessa: iso nimi Still Flow Yoga, lause hidastamisesta, hengittämisestä ja liikkumisesta sekä tunnin varauspainike", caption: "Still Flow Yoga -pohja. Kuvassa vietnaminkielinen näkymä." } },
        { img: { ...img("trang-chu-website-phong-boxing"), alt: "Iron Fist Boxing -sivujen etusivu keltamustana: otsikko kovemmista lyönneistä ja vahvemmasta seisonnasta sekä tunnin varauspainike", caption: "Iron Fist Boxing -pohja." } },
        { p: "Vaihda etusivun otsikko kutsuksi, joka puhuttelee juuri sinun asiakkaitasi, esimerkiksi ”Aamujoogaa toimistotyöläisille” tai ”Opi uimaan 10 kerrassa, aikuisille”. Pääpainikkeessa voi lukea esimerkiksi ”Varaa tunti”." },
      ],
    },
    {
      id: "lop-nhom-kem-rieng",
      title: "Hinnasto: ryhmätunnit ja yksityistunnit",
      blocks: [
        { p: "Jokainen pohja jakaa palvelut kahteen ryhmään. Ryhmätunnit ovat edullisempia, yksityistunnit kalliimpia. Esimerkkinä joogapohja:" },
        {
          table: {
            head: ["Palvelu", "Hinta", "Kesto"],
            rows: [
              ["Vinyasa flow", "200 000 VND", "60 min"],
              ["Yin & äänikylpy", "250 000 VND", "75 min"],
              ["Jooga aloittelijoille", "180 000 VND", "60 min"],
              ["Ohjattu meditaatio", "100 000 VND", "30 min"],
              ["Reformer-pilates", "350 000 VND", "50 min"],
              ["Yksityistunti", "700 000 VND", "60 min"],
            ],
          },
        },
        { img: { ...img("lich-lop-yoga-pilates"), alt: "Joogan hinnasto puhelimessa: Vinyasa flow 200 000 VND, yin ja äänikylpy 250 000 VND sekä jooga aloittelijoille 180 000 VND", caption: "Kaksi ryhmää: jooga ja meditaatio sekä pilates." } },
        { p: "Nyrkkeilypohjassa on ryhmätuntien ryhmä (nyrkkeilyn alkeet, potkunyrkkeily, nyrkkeilykunto ja sparri) sekä yksityisvalmennuksen ryhmä (kahdenkeskinen pistarityöskentely ja arviointi ennen ottelua)." },
        { img: { ...img("lop-nhom-va-huan-luyen-rieng"), alt: "Iron Fist Boxing -sivujen palvelusivu: ryhmätunteina nyrkkeilyn alkeet 150 000 VND, potkunyrkkeily, nyrkkeilykunto ja sparri", caption: "Ryhmätunnit ja yksityisvalmennus." } },
        {
          ul: [
            "Kerro jokaisen tunnin kuvauksessa **taso** (aloittelijat, kaikki tasot, kokemusta vaativa) ja **mitä mukaan** (matto, hanskat, uima-asu).",
            "Lasten tunneille merkitse **ikäryhmä**, esimerkiksi ”Lasten uimakoulu (5–8-vuotiaat)”.",
            "Edullinen **arviointikäynti** on hyvä tapa aloittaa uudelle asiakkaalle. Forge-pohjassa kuntoarvio maksaa 150 000 VND.",
          ],
        },
      ],
    },
    {
      id: "dat-buoi-tap",
      title: "Asiakas varaa tunnin ohjaajalta",
      blocks: [
        { p: "Oletuksena jokainen palvelu varataan samalla tavalla kuin kampaamoaika. Asiakas valitsee palvelun, painaa **”Jatka”**, valitsee ohjaajan tai valinnan **”Kuka tahansa vapaana oleva”** ja sen jälkeen päivän ja ajan. Tämä sopii yksityistunneille ja kahdenkeskiseen personal trainingiin." },
        { img: { ...img("chon-huan-luyen-vien-dat-buoi-tap"), alt: "Vinyasa flow -tunnin varausvaihe: työntekijän valinnassa kuka tahansa vapaana oleva ja ohjaaja Phuong Linh, alla joulukuun kalenteri", caption: "Valitse ohjaaja ja sitten päivä." } },
        { p: "Lisää ohjaajat kohdassa **Henkilökunta**: kuva, nimi, lajit, joita hän ohjaa, ja työvuorot. Asiakkaat pysyvät usein saman ohjaajan tunneilla, joten hyvä kuva ja lyhyt esittely helpottavat valintaa." },
      ],
    },
    {
      id: "bat-lop-nhom",
      title: "Kiinteän aikataulun tunnit: rajaa paikat Ryhmätunnit-toiminnolla",
      blocks: [
        { p: "Maanantain, keskiviikon ja perjantain kello 7 joogatuntia 12 hengelle ei kannata varata kuin tavallista aikaa. Ota sen sijaan käyttöön **Ryhmätunnit**:" },
        {
          ol: [
            "Mene kohtaan **Asetukset**, avaa **Varaukset ja ehdot**, etsi **Lisätoiminnot** ja ota käyttöön **Ryhmätunnit**.",
            "Avaa hallintavalikosta **Ryhmätunnit**. Valitse **Ryhmätunti** jokaiselle palvelulle, jota opetat ryhmässä, esimerkiksi Vinyasa flow.",
            "Anna **Paikkoja per tunti**, esimerkiksi 12.",
            "Kohdassa **Viikkoaikataulu** paina **”Lisää tuntiaika”** jokaiselle tunnille: viikonpäivä, kellonaika ja ohjaaja. Paina lopuksi **”Tallenna”**.",
          ],
        },
        { p: "Kun asiakas avaa tunnin, hän näkee kohdan **”Valitse tunti”** ja seuraavan kahden viikon tunnit. Jokaisessa näkyy, montako paikkaa on vielä vapaana, esimerkiksi **”5 paikkaa jäljellä”**. Asiakas valitsee **Paikat** (tuleeko yksin vai ystävän kanssa), antaa tietonsa ja painaa **”Varaa paikka”**. Tunnilla voi myös lukea **”Maksu paikan päällä”**." },
        { p: "Täynnä olevassa tunnissa lukee **”Täynnä · Jono”**, ja asiakas painaa **”Liity jonoon”**. Kun joku peruu, kaikki jonossa olevat saavat heti sähköpostin, ja paikka menee nopeimmalle varaajalle." },
        { img: { ...img("trang-chu-website-lop-nhay"), alt: "Pulse Dance Studio -sivujen etusivu tummalla taustalla: neonpinkki otsikko valojen sammuttamisesta ja tanssimisesta sekä tunnin varauspainike", caption: "Tanssitunnit sopivat hyvin kiinteän aikataulun ryhmätunneiksi." } },
        { p: "**Ryhmätunnit**-sivun kohdasta **Seuraavat 7 päivää** näet, montako varausta kullakin tunnilla on ja ketkä ovat **Jonossa**. Palvelut, joille Ryhmätunti-valintaa ei ole tehty, varataan edelleen ohjaajalta tavalliseen tapaan." },
        { note: "Ryhmätunteja ei tarvita kaikkeen. Ne on tarkoitettu tunneille, joilla on kiinteä aika ja monta osallistujaa. Yksityistunnit, kahdenkeskinen personal training ja yksityiset uimatunnit varataan edelleen ohjaajalta.", kind: "tip", title: "Milloin Ryhmätunnit kannattaa ottaa käyttöön" },
      ],
    },
    {
      id: "goi-nhieu-buoi",
      title: "10 kerran sarjakortit, kokeilutunnit ja asiakkaiden paluu",
      blocks: [
        { p: "Forge-pohjassa on **10 kerran PT-paketti** hintaan 4 500 000 VND, eli 500 000 VND vähemmän kuin kymmenen yksittäistä kertaa. Verkossa sarjakortti myydään tekemällä **monta kertaa käytettävä lahjakortti**: liitä se palveluun, anna prosenttialennus, aseta käyttökerroiksi 10 ja voimassaoloajaksi 90 päivää. Asiakas ostaa kortin verkosta ja saa QR-koodillisen kortin, jonka luet joka käynnillä kerran." },
        { img: { ...img("trang-chu-website-personal-trainer"), alt: "Forge Personal Training -sivujen etusivu tummalla taustalla: treenikuva, otsikko oikeasta treenistä ja oikeista tuloksista sekä varauspainike", caption: "Forge Personal Training -pohja." } },
        {
          ul: [
            "**Kanta-asiakaskortti**: kun asiakas on käynyt tietyn määrän kertoja, hän saa yhden kerran ilmaiseksi.",
            "**Tarjous** uusille asiakkaille, esimerkiksi ensimmäinen kerta 50 % alennuksella tässä kuussa, lähtölaskennan kanssa.",
            "**Alennuskoodi** ystäväporukoille, jotka ilmoittautuvat yhdessä.",
          ],
        },
        { img: { ...img("trang-chu-website-hoc-boi"), alt: "Blue Lane Swim School -sivujen etusivu veden sinisenä: otsikko siitä, että kuka tahansa voi oppia uimaan, ja uimatunnin varauspainike", caption: "Blue Lane Swim School -pohja." } },
        { p: "Lahjakorttien, kanta-asiakaskorttien ja tarjousten asetukset neuvotaan artikkelissa [mallisivuston toiminnot](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa tuntien verkkovaraus liikuntapaikallesi",
    lead: "Tähän menee noin 30 minuuttia.",
    supplies: ["Luettelo tunneista ja kertahinnoista", "Viikoittainen tuntiaikataulu", "Ohjaajien nimet ja kuvat"],
    steps: [
      { name: "Tee sivut pohjasta", text: "Valitse lajiisi sopiva pohja: jooga, nyrkkeily, tanssi, uinti tai PT, ja paina Käytä tätä pohjaa." },
      { name: "Muokkaa hinnastoa", text: "Vaihda tuntien nimet, hinnat ja kestot ja kerro taso sekä mitä mukaan tarvitaan." },
      { name: "Lisää ohjaajat", text: "Mene kohtaan Henkilökunta ja lisää kuva, nimi, ohjattavat lajit ja työvuorot." },
      { name: "Ota Ryhmätunnit käyttöön", text: "Mene kohtaan Asetukset, Varaukset ja ehdot, Lisätoiminnot ja ota käyttöön Ryhmätunnit. Anna paikkamäärä ja viikkoaikataulu." },
      { name: "Tee sarjakortti", text: "Tee palvelulle 10 kertaa käytettävä lahjakortti, jolla on viimeinen käyttöpäivä." },
      { name: "Kokeile varausta", text: "Varaa paikka toisella puhelimella ja tarkista se Ryhmätunnit-sivulta." },
    ],
  },
  faq: [
    { q: "Ovatko kuntosalin verkkosivut ilmaiset?", a: "Kyllä. Verkkosivut, tuntien varaus ja ryhmätunnit ovat ilmaisia. Uusilla sivuilla on 30 päivän Pro-kokeilu." },
    { q: "Mitä tapahtuu, kun tunti on täynnä?", a: "Tunti näkyy täytenä, ja asiakas voi liittyä jonoon. Kun joku peruu, jonossa olevat saavat heti sähköpostin." },
    { q: "Voiko yksi henkilö varata paikan myös ystävälleen?", a: "Kyllä. Varausvaiheessa asiakas valitsee paikkojen määrän, kunhan tunnilla on niitä vielä tarpeeksi." },
    { q: "Miten myyn 10 kerran sarjakortin?", a: "Tee palvelulle 10 kertaa käytettävä lahjakortti, jossa on alennus ja viimeinen käyttöpäivä. Lue kortin QR-koodi aina, kun asiakas tulee." },
    { q: "Tarvitaanko Ryhmätunnit-toimintoa yksityistunneille?", a: "Ei. Yksityistunnit varataan ohjaajalta tavalliseen tapaan. Ryhmätunnit on tarkoitettu tunneille, joilla on kiinteä aika ja monta osallistujaa." },
    { q: "Voiko asiakas perua paikkansa?", a: "Kyllä. Varauksen yhteydessä luodaan VaraaAi-tili, jolla asiakas näkee varauksensa ja voi perua sen." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-spa"],
};

export default article;
