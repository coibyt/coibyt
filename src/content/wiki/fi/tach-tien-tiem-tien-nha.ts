import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tach-tien-tiem-tien-nha/${name}.webp`;
const shot = (name: string) => `/wiki/tach-tien-tiem-tien-nha/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "yrityksen-rahat-ja-omat-rahat-salongissa",
  lesson: "tach-tien-tiem-tien-nha",
  category: "salon",
  title: "Yrityksen rahat ja omat rahat erilleen: kolme askelta salonkiyrittäjälle",
  metaTitle: "Yrityksen rahat ja omat rahat erilleen salongissa",
  metaDescription:
    "Yrityksen rahat ja omat rahat samassa lompakossa? Erota ne kolmella askeleella: oma tili, kiinteä palkka itselle ja kodin menot siitä. Mukana laskuesimerkit.",
  keyword: "yrityksen rahat ja omat rahat",
  keywords: ["salonkiyrittäjän palkka", "oma tili yritykselle", "paljonko yrittäjä maksaa itselleen", "salongin rahankäyttö", "asiakkaita on mutta rahaa ei"],
  excerpt: "Salongissa riittää asiakkaita, mutta vuokrapäivänä puuttuu 250 euroa. Hanna erottaa salongin rahat ruokarahoista, ja kolmen kuukauden päästä hän tietää, paljonko salonki tuottaa.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tach-tien-tiem-tien-nha"),
    alt: "Piirroskuva kynsisalongin omistajasta: vasemmalla hän miettii, oikealla hän laskee laskimella",
  },
  takeaways: [
    "Kun salongin rahat ja ruokarahat ovat samassa lompakossa, **et näe, tuliko voittoa vai tappiota**.",
    "Avaa salongille **oma tili** ja ohjaa sinne kaikki asiakkaiden maksut.",
    "Maksa itsellesi **sama summa samana päivänä** joka kuukausi.",
    "Kodin menot maksetaan omasta palkasta. Jos lipsahtaa, kirjaa se ja maksa takaisin.",
    "Jaa tuleva raha heti neljään osaan: vuokra ja sähkö, palkat, tarvikkeet, säästö.",
  ],
  intro: [
    "Yrityksen rahat ja omat rahat ovat Hannalla samassa lompakossa. Illalla hän laittaa sinne päivän myynnin, aamulla hän maksaa siitä ruokaostokset. Kuun lopussa hän ei tiedä, tekikö salonki voittoa vai tappiota. Vuokrapäivänä puuttuu 250 euroa, vaikka asiakkaita riittää.",
    "Tämä artikkeli kuuluu videoon ”Salongin rahat ja omat rahat erilleen: 3 askelta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna on keksitty hahmo ja luvut ovat esimerkkejä. Oman palkan laskutapa ja lipsahdusten kirjaaminen on lisätty tähän.",
  ],
  sections: [
    {
      id: "mihin-raha-meni",
      title: "Asiakkaita riittää, mihin 250 euroa meni?",
      blocks: [
        { p: "Kukaan ei vienyt rahoja. Ne menivät pienissä erissä. Kun lompakosta maksaa ruokaa 12,50 eurolla kahtenakymmenenä aamuna, summa on 250 euroa. Niin pientä ostosta harva kirjaa mihinkään." },
        { p: "Lompakosta näkee vain, paljonko rahaa on. Siitä ei näe, että osa on ensi viikon vuokraa, osa Linan palkkaa ja osa geelitilausta. Täysi lompakko näyttää voitolta. Ohut näyttää huonolta kuukaudelta, vaikka olisit juuri maksanut lapsen luokkaretken." },
        { p: "Mittaa ensin. Kirjaa seitsemän päivän ajan jokainen kerta, kun maksat kodin menoja salongin rahoilla. Kerro summa neljällä, niin tiedät suunnilleen, paljonko kuukaudessa katoaa." },
      ],
    },
    {
      id: "kolme-askelta",
      title: "Hannan kolme askelta",
      blocks: [
        { h3: "Askel 1: oma tili salongille" },
        { p: "Kaikki asiakkaiden maksut menevät samalle tilille: kortit, tilisiirrot ja käteinen. Laske käteinen päivän päätteeksi, kirjaa summa ja vie rahat tilille sovittuina päivinä. Myös salongin laskut maksetaan tältä tililtä." },
        { img: { src: shot("tai-khoan-rieng"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä askeleesta ”Oma tili salongille”: maksut vain sinne", caption: "Askel 1: kaikki maksut yhteen paikkaan." } },
        { p: "Yritysmuodosta riippuu, millainen tili tarvitaan. Kysy pankilta tai kirjanpitäjältä ennen kuin avaat sen." },
        { h3: "Askel 2: maksa itsellesi" },
        { p: "Valitse kiinteä summa ja kiinteä päivä. Siirrä raha salongin tililtä omalle tilillesi. Moni muistaa tekijöiden palkkapäivän mutta ei omaansa, ja silloin rahaa otetaan aina, kun jotain tarvitaan." },
        { img: { src: shot("tra-luong-cho-minh"), w: 900, h: 980, alt: "Videon kuva toisesta askeleesta ”Maksa itsellesi”: sama summa, sama päivä", caption: "Askel 2: omistajallakin on palkkapäivä." } },
        { p: "Puhumme tässä palkasta, mutta kirjanpidossa siirrolla voi olla toinen nimi. Se riippuu yritysmuodosta, ja niin riippuu verotuskin. Kirjanpitäjä osaa sanoa, miten juuri sinun yrityksessäsi toimitaan. Tapa on silti kaikille sama." },
        { h3: "Askel 3: kodin menot omasta palkasta" },
        { p: "Ruoka, harrastukset ja vapaa-aika maksetaan omalta tililtä. Salongista ei oteta lisää. Jätä salongin kortti salonkiin, niin asiaa ei tarvitse miettiä kaupan kassalla." },
      ],
    },
    {
      id: "paljonko-itselle",
      title: "Paljonko yrittäjä voi maksaa itselleen?",
      blocks: [
        { p: "Video ei anna summaa, koska jokainen salonki on erilainen. Varovainen tapa on katsoa kolme viime kuukautta, vähentää myynnistä kaikki salongin kulut ja lähteä liikkeelle **heikoimmasta kuukaudesta**. Esimerkki:" },
        {
          table: {
            head: ["Kuukausi", "Jäi kulujen jälkeen", "Huomio"],
            rows: [
              ["1. kuukausi", "2 400 €", "Vilkas"],
              ["2. kuukausi", "1 500 €", "Heikoin, aloita tästä"],
              ["3. kuukausi", "1 900 €", "Tavallinen"],
            ],
          },
        },
        { p: "Kun lähtökohta on 1 500 euroa, voit maksaa itsellesi 1 200 ja säästää 300. Vilkkaana kuukautena maksat silti saman 1 200 euroa, ja toiset 1 200 jäävät salonkiin. Näin oma palkkasi pysyy samana heikkonakin kuukautena. Tarkista summa kolmen tai kuuden kuukauden välein." },
        { p: "Jos summalla ei tule toimeen, se on hyvä tietää ajoissa. Katso silloin hintoja ja kuluja, esimerkiksi laskemalla, [paljonko yksistä kynsistä jää](lesson:loi-nhuan-mot-bo-mong). Lompakosta ottaminen siirtää ongelman vain seuraavaan vuokrapäivään." },
      ],
    },
    {
      id: "jaa-neljaan-osaan",
      title: "Jaa raha neljään osaan heti, kun se tulee",
      blocks: [
        { p: "Kun tili on erillään, Hanna jakaa rahat saman tien. Jokaisella osalla on oma tehtävänsä, joten vuokrapäivänä ei tarvitse enää etsiä rahaa." },
        { img: { src: shot("chia-tien-bon-phan"), w: 900, h: 980, alt: "Videon kuva ”Jaa 4 osaan”: vuokra ja sähkö ajallaan, palkat ja myös oma palkka, tarvikkeet ostoslistan mukaan, säästöön hiljaista kuuta varten", caption: "Oma palkka kuuluu samaan osaan kuin muiden palkat." } },
        { p: "Tässä on esimerkkiviikko, jonka myynti on 3 000 euroa ilman arvonlisäveroa. Vaihda tilalle luvut omista laskuistasi:" },
        {
          table: {
            head: ["Osa", "Esimerkki", "Mihin"],
            rows: [
              ["Vuokra ja sähkö", "600 €", "Neljässä viikossa 2 400 €, maksu ajallaan"],
              ["Palkat", "1 700 €", "Tekijät ja sinä"],
              ["Tarvikkeet", "300 €", "Vain se, mikä on listalla"],
              ["Säästö", "400 €", "Hiljaiset kuut, korjaukset, tulovero"],
            ],
          },
        },
        { p: "Arvonlisävero ei ole salongin omaa rahaa, joten siirrä se syrjään ennen jakamista. Yleinen arvonlisävero on Suomessa 25,5 prosenttia vuonna 2026. Jos asiakkaat maksavat 1 000 euroa, siitä on veroa noin 203 euroa (1 000 × 25,5 ÷ 125,5), ennen kuin ostojen verot vähennetään. Tarkista oma tilanteesi osoitteesta vero.fi tai kirjanpitäjältä. Lisää aiheesta on artikkelissa [salongin veroista](lesson:thue-tiem-nail-chuan-bi), ja säästön määrästä kertoo [vilkas ja hiljainen kuukausi](lesson:thang-dong-thang-vang)." },
        { p: "VaraaAin [myynti työntekijöittäin](lesson:doanh-thu-nhan-vien) näyttää, paljonko rahaa tuli. Vertaa lukua tiliin kerran viikossa. Neljän päivän takaisen eron muistaa vielä, neljän viikon takaista ei." },
      ],
    },
    {
      id: "kun-lipsahtaa",
      title: "Mitä teet, kun lipsahtaa?",
      blocks: [
        { p: "Ensimmäisenä kuukautena Hanna ottaa salongin rahaa kaksi kertaa. Hän ei luovuta eikä peittele sitä. Hän kirjaa summat ja maksaa ne takaisin." },
        { img: { src: shot("lo-lay-hai-lan"), w: 900, h: 980, alt: "Videon kuva ”2 lipsahdusta”: kirjaa ja maksa takaisin", caption: "Kaksi lipsahdusta, molemmat maksettu takaisin." } },
        { p: "Kirjaa neljä asiaa: päivä, summa, syy ja milloin maksoit takaisin. Esimerkiksi kuudes päivä 40 euroa ruokaan ja seitsemästoista päivä 60 euroa auton varaosaan. Palkkapäivänä siirrät itsellesi 1 100 euroa etkä 1 200, ja asia on kunnossa." },
        { p: "Jos näin käy joka kuukausi, katso syitä. Joko oma palkka on liian pieni kodin menoihin nähden, tai kodin menot pitää käydä läpi." },
        { note: "”Tästä kuusta lähtien saan palkan 30. päivä, ja sillä hoidetaan kodin menot. Jos se ei riitä, jutellaan. Salongin rahoja ei oteta.” Tapa toimii vain, jos koko perhe tietää siitä.", kind: "tip", title: "Kerro myös kotona" },
        { p: "Kolmen kuukauden päästä Hanna katsoo tiliä ja tietää, paljonko salonki tuottaa. Vuokra, palkat ja tarvikkeet on maksettu, ja loput ovat salongin. Nyt hän voi päättää uudesta tuolista tai tekijästä oikean luvun perusteella." },
      ],
    },
  ],
  howTo: {
    title: "Erota rahat tässä kuussa",
    id: "erota-rahat",
    after: "kun-lipsahtaa",
    steps: [
      { name: "Seuraa viikon ajan", text: "Kirjaa jokainen kerta, kun salongin raha menee kodin menoihin." },
      { name: "Avaa tili", text: "Kysy, mikä tili sopii yritysmuotoosi. Vaihda uusi tilinumero laskuihin ja maksupäätteeseen." },
      { name: "Valitse palkka ja palkkapäivä", text: "Lähde kolmen viime kuukauden heikoimmasta ja tee automaattinen siirto." },
      { name: "Jaa kerran viikossa", text: "Sama päivä joka viikko, neljä osaa, oikeiden laskujen mukaan." },
      { name: "Tarkista kolmen kuukauden päästä", text: "Katso, paljonko jää, kun kaikki on maksettu. Säädä palkkaa ja säästöä." },
    ],
  },
  faq: [
    { q: "Tarvitsenko oman tilin, jos työskentelen yksin?", a: "Siitä on hyötyä, ja yksin se on helppoa, koska kukaan muu ei käsittele rahoja. Kysy pankilta tai kirjanpitäjältä, vaatiiko yritysmuotosi yritystilin." },
    { q: "Mitä teen käteisellä?", a: "Pidä se lukollisessa laatikossa, laske päivän päätteeksi ja kirjaa summa. Vie rahat tilille sovittuina päivinä. Älä kuljeta niitä omassa lompakossa." },
    { q: "Entä jos hiljaisena kuukautena raha ei riitä omaan palkkaan?", a: "Ota se säästöstä, sillä säästö on olemassa juuri sitä varten. Jos näin käy monta kuukautta peräkkäin, tarkista hinnat, kulut ja asiakkaiden määrä." },
    { q: "Maksetaanko omasta palkasta veroa?", a: "Se riippuu yritysmuodosta. Kysy Verohallinnolta tai kirjanpitäjältä, miten itsellesi siirtämäsi raha kirjataan ja ilmoitetaan." },
  ],
  related: ["thang-dong-thang-vang", "loi-nhuan-mot-bo-mong", "thue-tiem-nail-chuan-bi", "doanh-thu-nhan-vien"],
};

export default article;
