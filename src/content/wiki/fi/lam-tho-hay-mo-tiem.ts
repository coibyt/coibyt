import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lam-tho-hay-mo-tiem/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "oma-kynsistudio-vai-tyontekijaksi",
  lesson: "lam-tho-hay-mo-tiem",
  category: "salon",
  title: "Oma kynsistudio vai työntekijäksi? Raha, työajat ja kolme kysymystä",
  metaTitle: "Oma kynsistudio vai työntekijäksi? Kolme kysymystä",
  metaDescription:
    "Oma kynsistudio vai palkkatyö? Vertaa rahaa, työaikoja ja paineita, laske koko vuoden tulos ja vastaa kolmeen kysymykseen ennen kuin avaat oman salongin.",
  keyword: "oma kynsistudio",
  keywords: ["kynsistudion perustaminen", "kynsiteknikko yrittäjänä", "tuolin vuokraus salongissa", "vuokratuoli kampaamo kynsiteknikko", "paljonko rahaa salongin avaamiseen", "salonkiyrittäjän tulot"],
  excerpt: "Lina miettii oman salongin avaamista. Hanna piirtää taulukon ja kysyy kolme asiaa. Saman harjoituksen voit tehdä itse yhdessä illassa.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/lam-tho-hay-mo-tiem/minh-hoa-lam-tho-hay-mo-tiem.webp",
    alt: "Piirroskuva: vasemmalla poninhäntäinen kynsiteknikko pitelee kynsisivellintä, oikealla salongin omistaja on mietteissään",
  },
  takeaways: [
    "Työntekijän tulot ovat melko tasaiset, ja vuoron jälkeen pääsee kotiin. Omistaja päättää itse ja kantaa myös huonot kuukaudet.",
    "Esimerkissä työntekijä saa 2 300 euroa kuussa. Omistaja voi saada 4 000 tai jäädä 1 000 miinukselle.",
    "Kysy kolme asiaa: **onko puolen vuoden kulut säästössä, kestätkö kuukauden ilman tuloja, pidätkö johtamisesta**.",
    "Jos yksikin puuttuu, vuosi lisää työntekijänä ei ole hukkaan heitetty.",
    "Välimalli on **yhden tuolin vuokraaminen** valmiista salongista.",
  ],
  intro: [
    "Oma kynsistudio tulee monelle mieleen kiireisen viikon jälkeen, kun näkee, paljonko rahaa kassan läpi kulkee. Myös Lina kysyy Hannalta: ”Pitäisikö minun avata oma salonki?” Hanna ei vastaa heti. Hän ottaa paperin ja piirtää taulukon.",
    "Artikkeli kuuluu videoon ”Oma kynsistudio vai työntekijäksi? Kolme kysymystä”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat kuvitteellisia hahmoja ja luvut esimerkkejä. Artikkeli ei käske irtisanoutumaan eikä jäämään. Se antaa tavan laskea ja päättää itse.",
  ],
  sections: [
    {
      id: "tyontekija-ja-omistaja",
      title: "Työntekijä ja omistaja vierekkäin",
      blocks: [
        {
          table: {
            head: ["", "Työntekijä", "Omistaja"],
            rows: [
              ["Raha", "Noin 2 300 € kuussa, melko tasaisesti", "Voi saada 4 000 € tai jäädä 1 000 € miinukselle"],
              ["Työajat", "Vuoron jälkeen kotiin", "Laskut vielä kotona"],
              ["Paineet", "Kynnet", "Vuokra, tiimi, asiakkaat"],
              ["Mitä saa", "Keskittyä työhön", "Päättää itse"],
            ],
          },
        },
        { img: { src: img("so-tien-tho-va-chu"), alt: "Rahan vertailu: työntekijä melko tasaisesti 2 300 euroa, omistaja -1 000 eurosta 4 000 euroon kuussa, esimerkki", w: 900, h: 980 } },
        { h3: "Laske koko vuosi" },
        { p: "Yksi 4 000 euron kuukausi näyttää hienolta. Vuodessa työntekijä saa kuitenkin 2 300 × 12 = 27 600 euroa. Omistajan tulos riippuu siitä, montako hyvää kuukautta vuoteen mahtuu:" },
        {
          table: {
            head: ["Omistajan vuosi", "Lasku", "Yhteensä", "Verrattuna 27 600 euroon"],
            rows: [
              ["9 hyvää kuukautta, 3 huonoa", "9 × 4 000 − 3 × 1 000", "33 000 €", "5 400 € enemmän"],
              ["8 hyvää kuukautta, 4 huonoa", "8 × 4 000 − 4 × 1 000", "28 000 €", "400 € enemmän"],
              ["7 hyvää kuukautta, 5 huonoa", "7 × 4 000 − 5 × 1 000", "23 000 €", "4 600 € vähemmän"],
            ],
          },
        },
        { p: "Tämä on vain laskutoimitus videon kahdella luvulla, ja oikeassa vuodessa on paljon keskivertoja kuukausia. Se näyttää silti, kuinka pienestä ero on kiinni: yksi huono kuukausi ratkaisee, kumpi ansaitsi enemmän. Ylijäämällä pitää lisäksi maksaa takaisin alkuun sijoitetut rahat. Huomaa myös, että yrittäjän tuloa ja palkkaa verotetaan eri tavoin ja että yrittäjä hoitaa itse omat vakuutuksensa." },
      ],
    },
    {
      id: "tyoajat-ja-paineet",
      title: "Työajat ja paineet",
      blocks: [
        { p: "Kun työntekijän viimeinen asiakas lähtee, työpäivä on ohi. Omistaja vastaa illalla viesteihin, tilaa geelejä ja tekee laskut. Jos sinulla on pieniä lapsia tai toinen työ, kirjoita paperille, mistä ne tunnit löytyvät." },
        { img: { src: img("so-gio-giac"), alt: "Työaikojen vertailu: työntekijä lähtee vuoron jälkeen kotiin, omistajalla on laskut vielä kotona", w: 900, h: 980 } },
        { p: "Myös huolet muuttuvat. Tekijä miettii edessään olevia kynsiä. Omistaja miettii saman aamun aikana perjantaina erääntyvää vuokraa, sairastunutta tekijää ja asiakasta, joka haluaa korjauksen. Joillekin se sopii hyvin. Toinen viihtyy parhaiten sivellin kädessä, ja sekin on hyvä ammatti." },
        { img: { src: img("so-ap-luc"), alt: "Paineiden vertailu: työntekijä huolehtii kynsistä, omistaja vuokrasta, tiimistä ja asiakkaista", w: 900, h: 980 } },
        { note: "Kysy omistajalta, voisitko auttaa kuukauden ajan tilauksissa, työvuoroissa ja laskuissa. Huomaat pian, sopiiko se sinulle, etkä menetä mitään.", kind: "tip", title: "Kokeile ensin" },
      ],
    },
    {
      id: "kolme-kysymysta",
      title: "Hannan kolme kysymystä",
      blocks: [
        { img: { src: img("ba-cau-tu-hoi"), alt: "Kysy itseltäsi 3 asiaa: puolen vuoden kulut säästössä, kestätkö tappiokuukauden, pidätkö johtamisesta", w: 900, h: 980 } },
        { h3: "1. Onko sinulla puolen vuoden kulut säästössä?" },
        { p: "Laske mukaan vuokra, palkat ja materiaalit. Jos pienen salongin kulut olisivat esimerkiksi 4 000 euroa kuussa, puoli vuotta on 24 000 euroa. Takuuvuokra, kalusteet ja remontti tulevat vielä päälle. Jos säästät 500 euroa kuussa, summan kerääminen vie 48 kuukautta. Jos säästät 800 euroa, siihen menee 30 kuukautta." },
        { h3: "2. Kestätkö kuukauden ilman tuloja?" },
        { p: "Kotona on silti maksettava asuminen, ruoka ja lainat. Jos yksi palkaton kuukausi veisi sinut velkaan, kerää kodille oma puskuri ja pidä se erillään salongin rahoista." },
        { h3: "3. Pidätkö ihmisten johtamisesta?" },
        { p: "Johtaminen on opettamista, muistuttamista ja asioiden ratkomista. Mieti, milloin työkaverin jälki viimeksi ei riittänyt. Puhuitko hänelle, vai korjasitko kynnet itse hiljaa? Johtamista voi oppia, mutta siihen pitää olla halua." },
        { p: "Jos kaikkiin kolmeen vastaus on kyllä, jatka suunnittelua. Jos yksi puuttuu, odota vielä ja tee töitä juuri sen eteen." },
      ],
    },
    {
      id: "vuokraa-tuoli",
      title: "Välimalli: vuokraa tuoli",
      blocks: [
        { p: "Maksat yhdestä paikasta valmiissa salongissa, hankit omat asiakkaat ja päätät omat hintasi. Koko salongin huolet jäävät muille. Jos tuoli maksaa esimerkiksi 500 euroa kuussa ja yksistä kynsistä jää materiaalien jälkeen 45 euroa, tuolivuokraan tarvitaan 500 : 45 eli 12 asiakasta. Sen jälkeen tuleva raha menee omaan palkkaasi, veroihin ja vakuutuksiin." },
        { p: "Kirjatkaa sopimukseen käytännön asiat: kenelle asiakastiedot kuuluvat, kuka ostaa materiaalit, mitkä ovat aukioloajat ja kuinka pitkä irtisanomisaika on. Kolmea mallia vertaa artikkeli [palkka, provisio vai tuolivuokra](lesson:luong-an-chia-thue-ghe)." },
        { note: "Se, onko tuolin vuokraaja työntekijä vai yrittäjä, ratkaistaan kokonaisuuden perusteella (vero.fi). Sopimuksen nimi ei yksin riitä. Säännöt vaihtelevat maittain, joten kysy Verohallinnosta tai kirjanpitäjältä ennen allekirjoitusta, ja selvitä samalla luvat ja vakuutukset.", kind: "warn" },
      ],
    },
    {
      id: "kayta-vuosi-hyvin",
      title: "Jos päätät odottaa, käytä vuosi hyvin",
      blocks: [
        { p: "Lina miettii hetken: ”Tänä vuonna alan säästää.” Hanna hymyilee: ”Kun avaat oman salongin, tulen auttamaan.” Näin saat vuodesta kaiken irti:" },
        {
          ul: [
            "Siirrä sama summa säästöön joka palkkapäivänä.",
            "Merkitse oma myyntisi muistiin joka kuukausi. Jos salonki käyttää [tekijäkohtaista myyntiraporttia](lesson:doanh-thu-nhan-vien), luvut ovat jo valmiina.",
            "Opettele laskemaan, [paljonko yksistä kynsistä jää käteen](lesson:loi-nhuan-mot-bo-mong), kun vuokra ja palkat ovat mukana.",
            "Ota neljännesvuosittain hoitaaksesi yksi omistajan työ: tilaukset, työvuorot, reklamaatiot tai hinnoittelu.",
            "Kerro suunnitelmistasi avoimesti omistajalle, ja tarkista työsopimuksesi ennen kuin otat yhteyttä salongin asiakkaisiin.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Tee oma vertailutaulukko yhdessä illassa",
    id: "oma-taulukko",
    after: "kolme-kysymysta",
    lead: "Yksi paperi, kaksi saraketta ja omat oikeat lukusi.",
    steps: [
      { name: "Kirjoita 12 viime kuukauden tulot", text: "Laske palkat yhteen ja jaa kahdellatoista." },
      { name: "Listaa oman salongin kulut", text: "Kysy oikeita vuokria alueelta, jota suunnittelet. Lisää sähkö, materiaalit, palkat ja vakuutukset." },
      { name: "Laske, milloin kulut on katettu", text: "Jaa kuukauden kulut sillä, mitä yhdestä asiakkaasta jää. Näin saat tarvittavien asiakkaiden määrän." },
      { name: "Kokeile huonoa kuukautta", text: "Puolita asiakasmäärä ja laske uudelleen. Montako tällaista kuukautta säästösi kestävät?" },
      { name: "Vastaa kolmeen kysymykseen", text: "Kirjoita ”kyllä” tai ”ei vielä”. Lisää jokaisen ”ei vielä” -vastauksen viereen yksi tehtävä ja päivä, jolloin palaat asiaan." },
    ],
  },
  faq: [
    { q: "Paljonko rahaa tarvitsen oman kynsistudion avaamiseen?", a: "Videon neuvo on puolen vuoden kulut säästössä. Jos kulut ovat esimerkiksi 4 000 euroa kuussa, summa on 24 000 euroa. Päälle tulevat takuuvuokra, kalusteet ja remontti. Vuokrat vaihtelevat paljon, joten kysy oikeita hintoja." },
    { q: "Ansaitseeko salongin omistaja enemmän kuin työntekijä?", a: "Joinakin kuukausina kyllä. Esimerkissä omistaja voi saada yhtenä kuukautena 4 000 euroa ja jäädä toisena 1 000 miinukselle, kun työntekijä saa tasaisesti 2 300. Kahdeksalla hyvällä kuukaudella vuosi päättyy lähes tasan." },
    { q: "Onko tuolin vuokraaminen hyvä ensimmäinen askel?", a: "Voi olla. Pääset kokeilemaan omia asiakkaita ja hintoja paljon pienemmillä kuluilla. Tarkista sopimus ja selvitä, pidetäänkö sinua yrittäjänä vai työntekijänä, sillä se vaikuttaa veroihin ja vakuutuksiin." },
    { q: "Mitä jos olen hyvä tekijä mutta en halua johtaa?", a: "Jatka silloin työntekijänä tai vuokraa tuoli ja tee töitä yksin. Työntekijä saa keskittyä omaan työhönsä, ja tulot voivat kasvaa taidon ja vakioasiakkaiden myötä." },
    { q: "Milloin olen valmis avaamaan oman salongin?", a: "Kun vastaat kolme kertaa kyllä: puolen vuoden kulut ovat säästössä, kestät kuukauden ilman palkkaa ja pidät ihmisten johtamisesta. Sen jälkeen on tarkemman suunnitelman vuoro." },
  ],
  related: ["luong-an-chia-thue-ghe", "loi-nhuan-mot-bo-mong", "thang-dong-thang-vang", "tho-gioi-muon-nghi"],
};

export default article;
