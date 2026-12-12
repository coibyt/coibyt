import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/loi-nhuan-mot-bo-mong/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsisalongin-kannattavuus-mita-jaa-omistajalle",
  lesson: "loi-nhuan-mot-bo-mong",
  category: "salon",
  title: "Kynsisalongin kannattavuus: mitä 60 euron kynsistä jää omistajalle",
  metaTitle: "Kynsisalongin kannattavuus: mitä 60 eurosta jää omistajalle",
  metaDescription:
    "Kynsisalongin kannattavuus yksistä 60 euron kynsistä laskettuna: palkka, vuokra, tarvikkeet, arvonlisävero ja muut kulut sekä hiljaisen kuukauden vaikutus.",
  keyword: "kynsisalongin kannattavuus",
  keywords: ["paljonko kynsisalongin omistaja tienaa", "kynsisalongin kulut", "kynsien hinnan laskeminen", "kynsiteknikon palkka ja sivukulut", "kynsisalongin perustaminen kannattaako", "hiljainen kuukausi salongissa"],
  excerpt: "Asiakas maksaa 60 €, ja esimerkissä omistajalle jää 5 €. Kaikki kulut yhdessä taulukossa, hiljaisen kuukauden vaikutus ja ohje oman salongin laskelmaan.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/loi-nhuan-mot-bo-mong/minh-hoa-loi-nhuan-mot-bo-mong.webp",
    alt: "Piirros: omistaja istuu illalla laskuja täynnä olevan pöydän ääressä vasemmalla, sinineuleinen asiakas oikealla",
  },
  takeaways: [
    "Videon esimerkissä 60 euron kynsistä kertyy 55 euroa kuluja. **Omistajalle jää 5 €, noin 8 prosenttia.**",
    "Palkan jälkeen salongille jää 36 €, mutta siitä 31 € menee vuokraan, arvonlisäveroon, tarvikkeisiin ja muihin kuluihin.",
    "Vuokra, vastaanotto ja ohjelmat maksavat hiljaisena kuukautena saman verran. **Silloin yhden asiakkaan osuus kuluista kasvaa.**",
    "Jos palkka maksetaan tunneista, jo pieni asiakasmäärän lasku voi viedä katteen kokonaan.",
    "Kun näytät tiimille rauhassa yhden laskelman, kaikki ymmärtävät salonkia paremmin.",
  ],
  intro: [
    "Kynsisalongin kannattavuus arvioidaan usein hinnaston perusteella. Asiakas maksaa 60 euroa, joten omistajan luullaan tienaavan hyvin. Niin luulevat tekijätkin. Videossa Lina kysyy Hannalta: ”Sinulle jää yli puolet, taidat tienata hyvin?” Samana iltana Hanna laskee joka euron.",
    "Artikkeli liittyy videoon ”Asiakas maksaa 60 €: paljonko jää omistajalle?”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä. Luvut ovat esimerkki viiden tuolin salongista vilkkaana kuukautena. Omat lukusi ovat erilaiset, mutta laskutapa on sama.",
  ],
  sections: [
    {
      id: "ensin-palkka",
      title: "Ensin sen osuus, joka teki kynnet",
      blocks: [
        { p: "Lina tekee kynnet. Hänen palkkansa ja sivukulut ovat yhteensä 24 €. Jäljelle jää 36 €, ja sitä Lina tarkoittaa sanoessaan ”yli puolet”. Salongin laskut ovat kuitenkin vielä maksamatta." },
        { img: { src: img("tho-nhan-160k"), alt: "Yhdet kynnet, yksi laskelma: palkka ja sivukulut 24 € asiakkaan maksamasta hinnasta, esimerkkinä 5 tuolia ja vilkas kuukausi", caption: "Palkka on yksistä kynsistä suurin yksittäinen kulu.", w: 900, h: 980 } },
        { p: "Se, miten maksat tekijöille, muuttaa tätä riviä paljon. Kurssin seuraavassa osassa verrataan [kuukausipalkkaa, provisiota ja vuokratuolia](lesson:luong-an-chia-thue-ghe). Suomessa ei ole lakisääteistä minimipalkkaa, vaan vähimmäispalkat tulevat työehtosopimuksista. Tarkista oman alasi tilanne kirjanpitäjältä tai viranomaiselta." },
      ],
    },
    {
      id: "seitseman-muuta-kulua",
      title: "Seitsemän muuta kulua, joita harva näkee",
      blocks: [
        { p: "Vuokraa tulee joka asiakkaalle 6 €. Lakat, geelit, pyyhkeet ja välineet maksavat 4 €. Sähkö, vesi ja lämmitys maksavat 2 €." },
        { img: { src: img("mat-bang-vat-tu-dien-nuoc"), alt: "Yhdet kynnet, yksi laskelma: lakat, geelit ja välineet 4 €, sähkö, vesi ja lämmitys 2 €, niiden vieressä palkka 24 € ja vuokra 6 €", caption: "Palkka, vuokra, tarvikkeet ja energia: tähän mennessä 36 €.", w: 900, h: 980 } },
        { p: "Sitten tulevat arvonlisävero 12 €, vastaanotto 3 €, ohjelmat ja mainonta 2 € sekä korjaukset ja peruutukset 2 €. Pienet erät maksetaan eri päivinä, joten ne unohtuvat helposti." },
        { img: { src: img("du-tam-khoan-chi-phi"), alt: "Yhdet kynnet ja kaikki kahdeksan kulua: palkka 24, vuokra 6, aineet 4, energia 2, arvonlisävero 12, vastaanotto 3, ohjelmat ja mainonta 2, korjaukset ja peruutukset 2", caption: "Kaikki kahdeksan kulua yksissä 60 euron kynsissä.", w: 900, h: 980 } },
        {
          table: {
            head: ["Kulu", "Summa", "Osuus 60 eurosta", "Pieneneekö hiljaisena kuukautena?"],
            rows: [
              ["Palkka ja sivukulut", "24 €", "40 %", "Vain, jos palkka riippuu työstä"],
              ["Arvonlisävero", "12 €", "20 %", "Kyllä, myynnin mukana"],
              ["Vuokra", "6 €", "10 %", "Ei"],
              ["Lakat, geelit, pyyhkeet, välineet", "4 €", "6,7 %", "Kyllä"],
              ["Vastaanotto", "3 €", "5 %", "Ei"],
              ["Sähkö, vesi, lämmitys", "2 €", "3,3 %", "Osittain"],
              ["Ohjelmat ja mainonta", "2 €", "3,3 %", "Ei"],
              ["Korjaukset ja peruutukset", "2 €", "3,3 %", "Vaihtelee"],
              ["**Kulut yhteensä**", "**55 €**", "**91,7 %**", ""],
              ["**Omistajalle jää**", "**5 €**", "**8,3 %**", ""],
            ],
          },
        },
        { note: "Suomen yleinen arvonlisäverokanta on 25,5 prosenttia vuonna 2026 ([vero.fi](https://www.vero.fi)). Kun hinta 60 € sisältää veron, veron osuus on 60 − 60 ÷ 1,255 eli noin 12,19 €. Videossa se on pyöristetty 12 euroon. Ostojen arvonlisävero käsitellään kirjanpidossa erikseen, joten pyydä tarkat luvut kirjanpitäjältä.", kind: "info", title: "Mistä 12 euroa tulee" },
      ],
    },
    {
      id: "mita-jaa",
      title: "Omistajalle jää 5 €, kun kalenteri on täynnä",
      blocks: [
        { img: { src: img("chu-con-lai-60k"), alt: "Omistajalle jää 5 €, 8 %: kulut 55 €, omistaja 5 €, merkitty esimerkiksi", caption: "Noin kahdeksan prosenttia, ja vain vilkkaana kuukautena.", w: 900, h: 980 } },
        { p: "Jos tällaisia käyntejä on kuussa 400, jäljelle jää 2 000 €. Siitä omistaja maksaa vielä kulut, jotka puuttuvat taulukosta: lainanlyhennykset, uuden lampun ja omat tuntinsa tilausten, viestien ja kirjanpidon parissa." },
        { p: "Entä jos asiakkaita on vähemmän? Täydessä salongissa vuokra, vastaanotto ja ohjelmat ovat 11 € asiakasta kohti. Hiljaisena kuukautena samat laskut jaetaan pienemmälle joukolle. Viimeisessä sarakkeessa tekijöillä on kiinteät tunnit, joten palkkakaan ei pienene." },
        {
          table: {
            head: ["Asiakkaita vilkkaaseen kuukauteen verrattuna", "Jää, kun palkka riippuu työstä", "Jää, kun palkka on kiinteä"],
            rows: [
              ["100 %", "5,00 €", "5,00 €"],
              ["90 %", "noin 3,80 €", "noin 1,10 €"],
              ["80 %", "noin 2,25 €", "−3,75 €"],
              ["70 %", "noin 0,30 €", "−10 €"],
              ["60 %", "−2,30 €", "−18,30 €"],
            ],
          },
        },
        { p: "Kun palkka on kiinteä, tämän esimerkkisalongin kate on nollassa, jos noin joka kahdeksas asiakas jää pois. Siksi tyhjä aika tai saapumatta jäänyt asiakas maksaa enemmän kuin miltä näyttää. Aiheesta lisää: [ennakkomaksu](lesson:dat-coc-giu-lich) ja [hiljaiset ja vilkkaat kuukaudet](lesson:thang-dong-thang-vang)." },
      ],
    },
    {
      id: "mista-parantaa",
      title: "Mistä katetta voi parantaa",
      blocks: [
        {
          ul: [
            "**Hinta:** jos hinta nousee 60 eurosta 66 euroon, arvonlisävero vie lisästä noin 1,20 €. Jos muut kulut pysyvät ennallaan, omistajalle jää noin 9,80 € viiden euron sijasta. Jos tekijä saa 40 prosenttia hinnasta, jää noin 7,40 €. Miten kerrot asiakkaille: [hinnankorotus kynsisalongissa](lesson:tang-gia-lam-nail).",
            "**Tyhjät ajat:** jokainen lisäasiakas hiljaisena tuntina pienentää vuokran osuutta asiakasta kohti.",
            "**Tarvikkeet:** tarkista varasto kerran kuussa ja jätä ostamatta sävyt, joita kukaan ei valitse.",
            "**Korjaukset ja peruutukset:** selvitä, miksi geeli irtoaa, lähetä muistutukset ja kirjoita selvät peruutusehdot.",
          ],
        },
        { p: "Aloita oikeista luvuista. VaraaAin [myynti työntekijöittäin](lesson:doanh-thu-nhan-vien) näyttää, paljonko kukin toi salongille valitulla jaksolla. Kalenterista näet, montako käyntiä toteutui." },
      ],
    },
    {
      id: "puhu-tekijoille",
      title: "Näin puhut rahasta tekijöiden kanssa",
      blocks: [
        { p: "Lina katsoo laskelmaa, on hetken hiljaa ja sanoo: ”En tiennyt, että kannat noin paljon.” Hanna ei valittanut eikä moittinut kysymyksestä. Omistaja ei kaipaa sääliä. Riittää, että tekijät ymmärtävät, niin salonkia pidetään pystyssä yhdessä." },
        { note: "”Hyvä kysymys. Näytän, mihin yksien kynsien 60 euroa menee. Tämä on sinun osuutesi, tämä arvonlisävero, tämä vuokra ja geelit. Täytenä kuukautena jää tämän verran. Näytän tämän, koska haluaisin miettiä kanssasi, miten hiljaiset tunnit saadaan täyteen.”", kind: "tip", title: "Näin voit aloittaa keskustelun" },
        { p: "Näytä laskelma yksistä kynsistä. Kenenkään ei tarvitse nähdä toisen palkkaa tai koko kirjanpitoa. Älä käytä taulukkoa palkankorotuspyynnön torjumiseen, sillä se ansaitsee oman vastauksensa." },
      ],
    },
  ],
  howTo: {
    title: "Laske oman salonkisi kulut asiakasta kohti puolessa tunnissa",
    id: "oma-laskelma",
    after: "mista-parantaa",
    lead: "Käytä jo päättynyttä kuukautta ja oikeita laskuja.",
    supplies: ["Kuukauden laskut: vuokra, sähkö, vesi ja tarvikkeet", "Palkkatiedot tai provisiot", "Toteutuneiden käyntien määrä"],
    steps: [
      { name: "Laske käynnit", text: "Avaa kalenteri ja laske toteutuneet käynnit. Jos palvelujen kestot vaihtelevat paljon, laske käyntien sijasta tunnit." },
      { name: "Laske yhteen kiinteät kulut", text: "Vuokra, vastaanotto, ohjelmat, mainonta ja vakuutukset. Jaa summa käyntien määrällä." },
      { name: "Lisää käyntikohtaiset kulut", text: "Palkka, tarvikkeet ja arvonlisävero. Jaa kuukauden tarvikeostokset käyntien määrällä." },
      { name: "Ota mukaan korjaukset ja peruutukset", text: "Arvioi menetetyt tunnit, muuta ne euroiksi ja jaa kaikille käynneille." },
      { name: "Vähennä hinnasta ja kokeile hiljaista kuukautta", text: "Katso, mitä hinnasta jää. Laske sitten sama 80 ja 60 prosentilla käynneistä, niin näet, minkä verran salonki kestää." },
    ],
  },
  faq: [
    { q: "Paljonko 60 euron kynsistä jää omistajalle?", a: "Videon esimerkissä 5 € eli noin 8 prosenttia, kun kulut ovat 55 €. Kyse on viiden tuolin esimerkkisalongin vilkkaasta kuukaudesta, joten tee sama laskelma omilla laskuillasi." },
    { q: "Onko 8 prosenttia tavallinen kate kynsisalongissa?", a: "Video ei väitä niin. Se on yhden esimerkin tulos. Vuokra, palkkamalli, vero ja hintataso voivat muuttaa sitä paljon kumpaankin suuntaan." },
    { q: "Miksi salonki on täynnä, mutta rahaa ei jää?", a: "Tavallisia syitä ovat vuosia samana pysynyt hinta, toistuvat alennukset ja tyhjät välit asiakkaiden välissä. Kun jaat yksien kynsien hinnan kuluihin, näet, mistä on kyse." },
    { q: "Kannattaako kulut näyttää tekijöille?", a: "Yksien kynsien laskelma kannattaa näyttää. Pidä keskustelu rauhallisena ja jätä muiden palkat pois." },
    { q: "Kuinka usein laskelma pitää tehdä uudelleen?", a: "Katso käynnit ja kiinteät kulut kerran kuussa. Tee koko laskelma uudelleen, kun vuokra, palkat tai tarvikkeiden hinnat muuttuvat, ja tarkista samalla omat hintasi." },
  ],
  related: ["tang-gia-lam-nail", "luong-an-chia-thue-ghe", "thang-dong-thang-vang", "doanh-thu-nhan-vien"],
};

export default article;
