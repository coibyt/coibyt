import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nghi-mot-tuan-tiem-van-chay/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salonkiyrittajan-loma",
  lesson: "nghi-mot-tuan-tiem-van-chay",
  category: "salon",
  title: "Salonkiyrittäjän loma: näin salonki pyörii viikon ilman sinua",
  metaTitle: "Salonkiyrittäjän loma: salonki pyörii viikon ilman sinua",
  metaDescription:
    "Salonkiyrittäjän loma onnistuu, kun viisi asiaa on kunnossa. Katso lista siitä, kuka päättää mistäkin, valmiit viestit ja neljän viikon valmistautuminen.",
  keyword: "salonkiyrittäjän loma",
  keywords: ["yrittäjän loma kauneushoitola", "töiden delegointi salongissa", "salongin ohjeet työntekijöille", "tyytymätön asiakas kynsihoitola", "salonki ilman omistajaa", "viikon loma yrittäjänä"],
  excerpt: "Hanna pitää viikon lomaa, ja myynti on silti 90 prosenttia tavallisesta viikosta. Tässä ovat viisi asiaa, jotka hän hoiti ensin.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/nghi-mot-tuan-tiem-van-chay/minh-hoa-nghi-mot-tuan-tiem-van-chay.webp",
    alt: "Piirroskuva: vasemmalla salongin omistaja lepää rantatuolissa, oikealla ovat hänen neljä tekijäänsä",
  },
  takeaways: [
    "Salonki pyörii ilman sinua, kun viisi asiaa on kunnossa: luottamus tiimiin, selvät hinnat, yksi kalenteri, nimetyt tehtävät ja säästöt.",
    "Nimeä **yksi henkilö, joka päättää** poissa ollessasi, ja kirjoita ylös, mistä hän saa päättää.",
    "Kun asiakas on tyytymätön: **pyydä anteeksi, korjaa, kirjaa ylös**.",
    "90 prosenttia tavallisen viikon myynnistä riittää hyvin.",
    "Se, mikä menee poissa ollessasi jumiin, kannattaa korjata ensin.",
  ],
  intro: [
    "Salonkiyrittäjän loma jää monelta pitämättä, koska kaikki on omistajan varassa. Niin oli Hannallakin: ensimmäisessä osassa salongissa oli viisi tuolia, ja kaikki halusivat vain hänet. Nyt hän on poissa kokonaisen viikon. Ensimmäisenä päivänä hän katsoo puhelinta parikymmentä kertaa, kunnes Lina kirjoittaa: ”Täällä on kaikki hyvin. Nauti lomasta!”",
    "Artikkeli kuuluu videoon ”Viikko lomaa: näin salonki pyörii ilman sinua”, joka on VaraaAi Academyn kurssin ”Salonkiyrittäjän muistikirja” ykköskauden viimeinen osa. Hahmot ovat kuvitteellisia ja luvut esimerkkejä. Samalla artikkeli ohjaa sinut takaisin niihin osiin, joita tarvitset juuri nyt.",
  ],
  sections: [
    {
      id: "viisi-asiaa",
      title: "Viisi asiaa, jotka Hanna hoiti ensin",
      blocks: [
        { p: "Mikään näistä ei synny yhdessä yössä. Arvioi oma salonkisi viimeisen sarakkeen kysymyksillä." },
        {
          table: {
            head: ["Mikä on kunnossa", "Osat", "Kysy itseltäsi"],
            rows: [
              ["1. Asiakkaat luottavat tiimiin", "1, 2, 3", "Kävisikö vakioasiakkaani toisella tekijällä?"],
              ["2. Hinnat ja ennakot ovat näkyvissä", "4, 9, 16", "Osaako uusi tekijä kertoa hinnan kysymättä minulta?"],
              ["3. Varaukset ovat yhdessä paikassa", "8", "Onko huomisen aikataulu omassa puhelimessani?"],
              ["4. Jokaisella työllä on tekijä", "11, 12", "Kuka avaa, kuka laskee kassan, kuka tilaa tuotteet?"],
              ["5. Säästössä on rahaa", "5, 18", "Pelkäisinkö vuokran puolesta yhden heikomman viikon jälkeen?"],
            ],
          },
        },
        { p: "**Luottamus** vie eniten aikaa. Jos asiakkaat haluavat vain sinut, he jäävät kotiin, kun sinä olet lomalla. Esittele tekijöitäsi jo kuukausia etukäteen. Neuvoja on artikkelissa [asiakkaat haluavat vain omistajan](lesson:khach-chi-chon-chu-tiem). Ehdota ennen lomaa jokaiselle vakioasiakkaalle tiettyä tekijää nimeltä." },
        { p: "**Hinnat ja ennakot** pitää kenen tahansa pystyä lukemaan tiskiltä. Hinnastossa ovat palvelun nimi, kesto ja hinta. Kirjoita [ennakkomaksun ehdot](lesson:dat-coc-giu-lich) parilla rivillä niin, että asiakas näkee ne ennen varausta." },
        { img: { src: img("lich-hen-o-mot-noi"), alt: "Kortti, jossa lukee Varaukset yhdessä paikassa ja viittaus osaan 8", w: 900, h: 980 } },
        { p: "**Varaukset** omissa viesteissäsi ovat ensimmäinen asia, joka lomalla takkuaa. VaraaAissa asiakas valitsee ajan itse kellon ympäri, ja koko tiimi katsoo samaa [kalenteria](lesson:lich-hen). Laita puhelimeesi automaattinen vastaus, jossa on varauslinkki." },
        { img: { src: img("viec-nao-cung-co-nguoi-lo"), alt: "Kortti, jossa lukee Joka työllä on tekijä ja viittaus osiin 11 ja 12", w: 900, h: 980 } },
        { p: "**Tehtäville** tarvitaan nimi ja lyhyt ohje. Jos ”kaikki huolehtivat”, työ jää usein tekemättä. Lisää aiheesta: [miten omistaja jakaa työt](lesson:chu-tiem-giao-viec)." },
        { p: "**Säästöt** pitävät mielen rauhallisena, vaikka viikko toisi vähemmän rahaa. Jos puskuri on pieni, lue [vilkkaista ja hiljaisista kuukausista](lesson:thang-dong-thang-vang) ennen kuin varaat matkan." },
      ],
    },
    {
      id: "tyytymaton-asiakas",
      title: "Keskiviikkona yksi asiakas on tyytymätön",
      blocks: [
        { p: "Jotain sattuu joka viikko, myös lomaviikolla. Lina pyytää anteeksi, korjaa kynnet ja kirjaa asian ylös. Hannalle ei tarvitse soittaa, koska Lina tietää saavansa päättää tästä itse." },
        { img: { src: img("khach-che-linh-lo"), alt: "Kortti, jossa lukee Tyytymätön? Lina hoitaa, ja vaiheet anteeksi, korjaus, muistiin", w: 900, h: 980, caption: "Kolme vaihetta riittää useimpiin pieniin pulmiin." } },
        { p: "Valmis lause tiimille: ”Olen pahoillani. Näytä, mitkä kynnet häiritsevät, niin korjaan ne heti. Jos sinulla on kiire, saat huomisaamun ensimmäisen ajan.” Kirjaa sen jälkeen asiakkaan nimi, päivä, vika ja se, mitä tehtiin." },
        {
          table: {
            head: ["Mitä tapahtuu", "Tiimi päättää itse", "Soita omistajalle"],
            rows: [
              ["Kynsi irtoaa, sävy on väärä", "Korjaus tai uudet kynnet maksutta", "Ei tarvitse"],
              ["Asiakas pyytää rahoja takaisin", "Sovittuun summaan asti, esimerkiksi yhden käynnin hinta", "Jos summa ylittyy"],
              ["Tekijä sairastuu", "Vuoron vaihto, viesti asiakkaille", "Jos salonki pitää sulkea"],
              ["Lamppu hajoaa, geeli loppuu", "Ostos sovittuun summaan asti", "Jos summa ylittyy"],
              ["Tapaturma, tulipalo, murto", "Ensin hätänumero 112", "**Heti**"],
            ],
          },
        },
        { p: "Rajat päätät sinä. Tarkista kuluttajaviranomaisen ohjeista, mitä hyvityksistä säädetään, ennen kuin kirjoitat omat ohjeesi." },
      ],
    },
    {
      id: "yhdeksankymmenta-prosenttia",
      title: "Riittääkö 90 prosenttia tavallisesta myynnistä?",
      blocks: [
        { p: "Viikonloppuna Hanna palaa. Myynti oli yhdeksän kymmenesosaa tavallisesta viikosta, ja hän hymyilee: ”Se riittää hyvin.”" },
        { img: { src: img("doanh-thu-tuan-nghi"), alt: "Viikon myynti oli 90 prosenttia tavallisesta viikosta, merkitty esimerkiksi", w: 900, h: 980 } },
        { p: "Laske lomalle hinta. Jos tavallisen viikon myynti on vaikkapa 4 000 euroa, lomaviikolla se on 3 600. Eroa on 400 euroa. Kun laitat kymmenen viikon ajan 40 euroa syrjään, ero on katettu jo ennen lähtöä. Sen jälkeen voit miettiä, onko viikon lepo sinulle 400 euron arvoinen." },
        { p: "Suuri osa erosta voi johtua omasta tyhjästä tuolistasi. Katso [myynti tekijöittäin](lesson:doanh-thu-nhan-vien): jos muiden myynti oli ennallaan, salongilla meni hyvin." },
        { note: "Älä valitse ensimmäiseksi lomaviikoksi vuoden kiireisintä aikaa. Tavallinen viikko paljastaa heikot kohdat uuvuttamatta tiimiä.", kind: "tip" },
      ],
    },
    {
      id: "viestit-ennen-lomaa",
      title: "Mitä sanot ennen lähtöä",
      blocks: [
        {
          ul: [
            "**Sijaiselle:** ”Sinä päätät kaikesta, mitä tällä paperilla on. Muista asioista laita viesti, katson puhelinta kello kuusi. Jos joku loukkaantuu tai syttyy tulipalo, soita ensin 112 ja sitten minulle.”",
            "**Tiimille:** ”Lina vastaa salongista sunnuntaihin asti. Kysykää ensin häneltä.”",
            "**Vakioasiakkaalle:** ”Hei Emma! Olen ensi viikon lomalla. Lina tekee kyntesi, ja muoto ja sävy ovat hänellä muistissa. Jos haluat toisen ajan, voit vaihtaa sen tästä: [varauslinkki].”",
            "**Automaattinen vastaus:** ”Olen lomalla sunnuntaihin asti. Varaa aika tästä: [linkki]. Kiireellisissä asioissa soita salonkiin.”",
          ],
        },
        { p: "Katso puhelinta kerran päivässä sovittuun aikaan. Jos vastaat jokaiseen viestiin, tiimi alkaa taas kysyä sinulta kaikesta." },
        { p: "Kun palaat, istu sijaisesi kanssa alas pariksikymmeneksi minuutiksi. Kysy, missä jumitti, mitä hän päätti itse ja mitä hän tarvitsee ensi kerralla. Kiitä kunnolla. Jos sovitte vastuusta korvauksen, maksa se ajallaan." },
      ],
    },
  ],
  howTo: {
    title: "Valmistaudu ensimmäiseen lomaviikkoon",
    id: "valmistaudu-lomaan",
    after: "viestit-ennen-lomaa",
    lead: "Aloita noin neljä viikkoa ennen lomaa.",
    steps: [
      { name: "Kirjoita ylös kaikki, mitä teet viikon aikana", text: "Ota mukaan pienetkin asiat: valot, roskat, viestit ja tilaukset. Tämän listan annat muille." },
      { name: "Merkitse jokaiselle työlle nimi", text: "Lisää lyhyt ohje tai kuvaa työ puhelimella videoksi." },
      { name: "Ole poissa yksi päivä", text: "Älä käy paikalla äläkä viestittele. Kysy illalla, mikä jäi jumiin, ja korjaa se." },
      { name: "Ole poissa kolme päivää", text: "Tällä kertaa sijainen laskee kassan ja hoitaa reklamaatiot." },
      { name: "Sulje oma kalenterisi ja lähde", text: "Poista omat aikasi varattavista, ohjaa vakioasiakkaat tutuille tekijöille ja kerro lomasi päivät kaikille." },
    ],
  },
  faq: [
    { q: "Miten salonkiyrittäjä voi pitää lomaa sulkematta salonkia?", a: "Laita viisi asiaa kuntoon: asiakkaat luottavat tiimiin, hinnat ovat näkyvissä, varaukset ovat yhdessä kalenterissa, jokaisella työllä on tekijä ja säästössä on rahaa. Kokeile ensin päivän ja sitten kolmen päivän poissaoloa." },
    { q: "Kenelle annan vastuun loman ajaksi?", a: "Valitse henkilö, jota muut kuuntelevat ja joka pysyy rauhallisena tyytymättömän asiakkaan kanssa. Hän ei välttämättä ole taitavin tekijä. Kirjoita ylös, mistä ja mihin summaan asti hän päättää ja saako hän siitä lisää palkkaa." },
    { q: "Onko normaalia, että myynti laskee omistajan loman aikana?", a: "Pieni lasku on ymmärrettävä, koska oma tuolisi on tyhjä. Esimerkissä myynti oli 90 prosenttia tavallisesta viikosta. Vertaa tekijöiden myyntiä, niin näet, muuttuiko jokin muu." },
    { q: "Kuinka usein lomalla kannattaa katsoa työviestejä?", a: "Useimmille riittää kerran päivässä sovittuun aikaan. Sopikaa, että todellisessa hätätilanteessa, kuten tapaturmassa tai tulipalossa, sinulle soitetaan milloin tahansa." },
    { q: "Entä jos teen töitä yksin?", a: "Silloin salonki on lomasi ajan kiinni. Sulje viikko kalenterista ajoissa, pyydä asiakkaita varaamaan aika ennen lomaa tai sen jälkeen ja säästä etukäteen yhden viikon kiinteät kulut." },
  ],
  related: ["chu-tiem-giao-viec", "khach-chi-chon-chu-tiem", "mat-khach-vi-dat-lich-tin-nhan", "thang-dong-thang-vang"],
};

export default article;
