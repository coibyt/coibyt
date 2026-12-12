import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chia-khach-cho-tho/${name}.webp`;
const shot = (name: string) => `/wiki/chia-khach-cho-tho/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "asiakkaiden-jakaminen-tekijoille",
  lesson: "chia-khach-cho-tho",
  category: "salon",
  title: "Asiakkaiden jakaminen tekijöille: kolme reilua sääntöä kynsisalonkiin",
  metaTitle: "Asiakkaiden jakaminen tekijöille: 3 sääntöä salonkiin",
  metaDescription:
    "Näin asiakkaiden jakaminen tekijöille sujuu: toivottu tekijä saa asiakkaansa, muut jaetaan vuorotellen ja vaativat kynnet ovat kaksi vuoroa. Lue vinkit.",
  keyword: "asiakkaiden jakaminen tekijöille",
  keywords: ["kynsisalongin säännöt", "uusi kynsiteknikko ilman asiakkaita", "vuorolista salonkiin", "asiakkaat ilman ajanvarausta", "työn jakaminen salongissa"],
  excerpt: "Yksi tekee koko päivän tauotta, toinen istuu ja odottaa. Kolme sääntöä seinällä ja yksinkertainen vuorolista jakavat asiakkaat niin, ettei kenenkään tarvitse arvailla.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-chia-khach-cho-tho"),
    alt: "Piirroskuva kynsisalongista: vasemmalla kaksi tekijää, oikealla omistaja viininpunaisessa paidassa ja kullanvärisessä esiliinassa näyttää kahta sormea",
  },
  takeaways: [
    "Laske ensin **yhden viikon** asiakkaat tekijöittäin. Muuta vasta sitten jotain.",
    "Jos asiakas toivoo tiettyä tekijää, hän saa hänet. Muut asiakkaat jaetaan vuorotellen.",
    "Vaativat kynnet (pidennykset, koristelu) ovat **kaksi vuoroa**, tavallinen geelilakkaus **yksi**.",
    "Uusi tekijä aloittaa helpoista, ja kokenut tarkistaa jäljen ennen kuin asiakas lähtee.",
    "Laita säännöt seinälle ja laske uudelleen kuukauden päästä.",
  ],
  intro: [
    "Asiakkaiden jakaminen tekijöille jää monessa salongissa sopimatta. Silloin kokenein tekee melkein kaikki, uusin pyyhkii pöytäänsä kolmatta kertaa, ja lopulta kumpikin on tyytymätön.",
    "Tämä artikkeli kuuluu videoon ”Näin jaat asiakkaat tekijöille reilusti” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja Mia ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Vuorolista ja valmiit lauseet on lisätty tähän, jotta voit käyttää niitä omassa salongissasi.",
  ],
  sections: [
    {
      id: "laske-yksi-viikko",
      title: "Laske ensin yksi viikko",
      blocks: [
        { p: "Hannan salongissa on uusi tekijä, juuri valmistunut Mia. Asiakkaita tulee, mutta Lina tekee heistä melkein kaikki. Mia sanoo: ”Minulla ei ole asiakkaita.” Lina sanoo: ”Kaikki vaikeat tulevat minulle.” Valitukset kuulostavat vastakkaisilta, mutta syy on sama: jakamisesta ei ole sovittu." },
        { p: "Hanna laskee yhden viikon. Linalla oli 30 asiakasta ja Mialla 6. Kun asiakkaita oli yhteensä 36, Lina teki noin 83 prosenttia ja Mia noin 17. Kuuden työpäivän viikossa se on viisi asiakasta päivässä Linalle ja yksi Mialle." },
        { img: { src: shot("dem-khach-mot-tuan"), w: 900, h: 980, alt: "Videon kuva, otsikkona ”Laske 1 viikko”: Linalla 30 asiakasta, Mialla 6, merkitty esimerkiksi", caption: "Viikko ennen sääntöjä: 30 ja 6." } },
        { p: "Voit laskea saman paperilla. Tee jokaiselle tekijälle oma sarake ja vedä viiva jokaisesta asiakkaasta. Merkitse V, kun kynnet olivat vaativat, ja T, kun asiakas toivoi juuri tätä tekijää. Viikon päästä näet, keneltä puuttuu asiakkaita ja kenelle kasautuvat vaikeat työt." },
        { note: "Jos palkka riippuu myynnistä, asiakkaiden jakaminen vaikuttaa myös ansioihin. Suomessa ei ole lakisääteistä minimipalkkaa, vaan vähimmäispalkat tulevat työehtosopimuksista. Tarkista oma tilanteesi kirjanpitäjältä tai viranomaiselta ennen kuin muutat palkkaukseen vaikuttavia asioita.", kind: "info", title: "Kun jako vaikuttaa palkkaan" },
      ],
    },
    {
      id: "kolme-saantoa",
      title: "Kolme sääntöä seinälle",
      blocks: [
        { h3: "Sääntö 1: toivottu tekijä saa asiakkaansa" },
        { p: "Jos asiakas pyytää Linaa, Lina tekee kynnet. Asiakas on valinnut hänet syystä, ja Lina on ansainnut sen luottamuksen. Vakioasiakkaita ei siirretä toiselle vain siksi, että luvut tasoittuisivat." },
        { img: { src: shot("khach-hen-dich-danh"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä säännöstä: ”Toivottu tekijä” ja sen alla ”Kenet toivoo, sen saa”", caption: "Sääntö 1: kenet toivoo, sen saa." } },
        { h3: "Sääntö 2: muut vuorotellen" },
        { p: "Kun asiakas ei toivo ketään erityisesti, hänet ottaa se, jonka vuoro on. Enää ei ratkaise, kuka ehtii tervehtiä ensin tai kenen nimen omistaja huutaa tottumuksesta." },
        { h3: "Sääntö 3: vaativat kynnet ovat kaksi vuoroa" },
        { p: "Pidennykset käsin maalatuilla koristeilla ovat eri työ kuin geelilakkaus. Jos lasket vain asiakkaita, taitavin tekijä jää aina alakynteen. Kaksi vuoroa vastaa suoraan siihen, mistä Lina valitti." },
        { img: { src: shot("tinh-luot-theo-do-kho"), w: 900, h: 980, alt: "Videon kuva ”Vaativuus ratkaisee”: pidennykset ja koristelu ovat 2 vuoroa, tavallinen geelilakkaus 1 vuoro", caption: "Sääntö 3: vaativuus ratkaisee vuorojen määrän." } },
      ],
    },
    {
      id: "vuorolista",
      title: "Esimerkki yhden päivän vuorolistasta",
      blocks: [
        { p: "Helpoin tapa on tämä: seuraavan asiakkaan ottaa se, jolla on **vähemmän vuoroja**. Tasatilanteessa mennään listan järjestyksessä. Taulukossa on esimerkkipäivä, jossa on vain asiakkaita ilman toivetta. Lina on listalla ensimmäisenä." },
        {
          table: {
            head: ["Asiakas", "Työ", "Tekijä", "Linan vuorot", "Mian vuorot"],
            rows: [
              ["1", "Geelilakkaus", "Lina", "1", "0"],
              ["2", "Geelilakkaus", "Mia", "1", "1"],
              ["3", "Pidennykset, koristelu", "Lina", "3", "1"],
              ["4", "Geelilakkaus", "Mia", "3", "2"],
              ["5", "Geelilakkaus", "Mia", "3", "3"],
              ["6", "Geelilakkaus", "Lina", "4", "3"],
            ],
          },
        },
        { p: "Kumpikin teki kolme asiakasta. Linalle tuli neljä vuoroa, koska yksi töistä oli vaativa. Voit jatkaa laskua seuraavaan päivään tai pyyhkiä taulun joka aamu ja vaihtaa aloittajaa. Valitse toinen ja kerro se kaikille." },
        { p: "Lasketaanko toivotut asiakkaat vuoroiksi? Video ei ota siihen kantaa. Jos lasketaan, uusi tekijä saa enemmän asiakkaita ilman toivetta. Jos ei lasketa, vakioasiakkaiden hankkiminen palkitsee tekijän, mutta uusi odottaa pidempään. Kirjoita päätös seinälle muiden sääntöjen viereen." },
      ],
    },
    {
      id: "uusi-tekija",
      title: "Uusi tekijä aloittaa helpoista",
      blocks: [
        { p: "Vuorottelu ei tarkoita, että Mia saa heti pitkät pidennykset. Hän aloittaa helpoista kynsistä, ja Lina tarkistaa jäljen ennen kuin asiakas lähtee. Jos Mian vuorolle osuu liian vaikea työ, Lina ottaa sen ja Mia saa seuraavan asiakkaan." },
        { p: "Tarkistukseen riittää pari minuuttia:" },
        { ul: ["Reunat ovat siistit, eikä iholla ole geeliä tai lakkaa.", "Kaikki kymmenen kynttä ovat samaa muotoa ja pituutta.", "Pinnassa ei ole kohoumia, kuoppia tai tahmeita kohtia.", "Asiakkaalla ei ole toivetta, jota hän ei kehtaa sanoa."] },
        { note: "”Mia tekee tänään kyntesi, ja Lina vilkaisee ne vielä lopuksi.” Kun sanot tämän heti alussa, tarkistus ei tule asiakkaalle yllätyksenä.", kind: "tip", title: "Näin kerrot asiakkaalle" },
      ],
    },
    {
      id: "kuukauden-paasta",
      title: "Kuukauden päästä: 24 ja 14",
      blocks: [
        { p: "Tarinassa Linalla on kuukauden päästä 24 asiakasta viikossa ja Mialla 14. Yhteensä 38 asiakkaasta se on noin 63 ja 37 prosenttia. Jako ei ole tasan, eikä sen tarvitsekaan olla. Linalla on yhä vakioasiakkaansa ja vaativat työt, mutta kuusi asiakasta vähemmän viikossa. Mia saa kahdeksan asiakasta lisää ja oppii." },
        { img: { src: shot("mot-thang-sau-chia-khach"), w: 900, h: 980, alt: "Videon kuva ”1 kk myöhemmin, viikossa”: Linalla 24 asiakasta, Mialla 14, merkitty esimerkiksi", caption: "Kuukausi sääntöjen kanssa: 24 ja 14." } },
        { p: "Sinun lukusi ovat erilaiset. Laske ne molemmilla kerroilla samalla tavalla. VaraaAissa jokaisella tekijällä on oma sarake [ajanvarauskalenterissa](lesson:lich-hen), joten näet heti, kuka on vapaana. [Tekijäkohtainen myynti](lesson:doanh-thu-nhan-vien) kertoo, paljonko kukin toi salonkiin. Vuoroja ohjelma ei jaa puolestasi. Kun [lisäät uuden tekijän](lesson:nhan-vien), valitse hänelle vain ne palvelut, jotka hän jo osaa. Silloin kukaan ei varaa häneltä netissä liian vaikeaa työtä." },
      ],
    },
  ],
  howTo: {
    title: "Ota säännöt käyttöön kuukaudessa",
    id: "saannot-kayttoon",
    after: "kuukauden-paasta",
    steps: [
      { name: "Laske viikko", text: "Kirjaa asiakkaat tekijöittäin, vaativat työt ja toiveet. Älä muuta vielä mitään." },
      { name: "Pidä kymmenen minuutin palaveri", text: "Näytä luvut ja sano: ”Tämä ei ole kenenkään vika, meillä ei vain ole ollut sääntöjä. Kokeillaan näitä kolmea kuukausi maanantaista alkaen.”" },
      { name: "Laita säännöt seinälle", text: "Kirjoita kolme sääntöä, lista vaativista töistä ja se, lasketaanko toivotut asiakkaat vuoroiksi." },
      { name: "Merkitse vuorot heti", text: "Pieni valkotaulu tiskillä riittää. Asiakkaan ottanut tekijä merkitsee vuoronsa saman tien." },
      { name: "Laske uudelleen ja korjaa", text: "Toista lasku kuukauden päästä ja kysy tekijöiltä, mikä vielä hiertää. Kerro muutoksista kaikille yhtä aikaa." },
    ],
  },
  faq: [
    { q: "Miten asiakkaat jaetaan reilusti salongissa?", a: "Toivottu tekijä saa asiakkaansa, ja muut jaetaan vuorotellen. Tavallinen työ on yksi vuoro ja vaativa kaksi. Seuraavan asiakkaan ottaa se, jolla on vähemmän vuoroja." },
    { q: "Mitä teen, jos kaikki haluavat saman tekijän?", a: "Nimeltä toivottu tekijä tekee asiakkaan. Jos asiakas kysyy vain, kuka on hyvä, esittele vuorossa oleva tekijä ja kerro, missä hän on taitava. Asiakas saa silti valita itse." },
    { q: "Miten uusi kynsiteknikko saa asiakkaita?", a: "Ota hänet mukaan vuorotteluun helpoilla töillä ja anna kokeneen tarkistaa jälki. Esittele hänet asiakkaille nimeltä, niin he osaavat toivoa häntä ensi kerralla." },
    { q: "Mitkä kynnet ovat vaativat?", a: "Videossa vaativia ovat pidennykset ja koristelu, ja geelilakkaus on tavallinen työ. Tee oma lista yhdessä tekijöiden kanssa, esimerkiksi työhön kuluvan ajan mukaan, ja laita se sääntöjen viereen." },
  ],
  related: ["khach-chi-chon-chu-tiem", "tho-gioi-muon-nghi", "nhan-vien", "doanh-thu-nhan-vien"],
};

export default article;
