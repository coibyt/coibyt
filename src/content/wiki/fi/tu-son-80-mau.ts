import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tu-son-80-mau/${name}.webp`;
const shot = (name: string) => `/wiki/tu-son-80-mau/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "geelilakkojen-sailytys-kynsisalongissa",
  lesson: "tu-son-80-mau",
  category: "salon",
  title: "Geelilakkojen säilytys salongissa: 80 väriä kaapissa, 20 käytössä",
  metaTitle: "Geelilakkojen säilytys salongissa: kolme vaihetta",
  metaDescription:
    "Geelilakkojen säilytys kuntoon: tarkista joka pullo, pidä 20 käytetyintä väriä silmien korkeudella ja osta uusi väri vasta, kun yksi vanha on loppunut.",
  keyword: "geelilakkojen säilytys",
  keywords: ["montako geelilakkaa salonki tarvitsee", "vanhentunut geelilakka", "kynsilakan hävittäminen", "kynsisalongin varasto", "lakkakaapin järjestys"],
  excerpt: "Kaapissa on 80 väriä, mutta juuri asiakkaan toivoma on loppu. Hanna löytää hyllystä 720 euroa käyttämättömiä lakkoja ja järjestää kaapin kolmessa vaiheessa.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tu-son-80-mau"),
    alt: "Piirroskuva: vasemmalla salongin omistaja ihmettelee sekaista lakkakaappia, oikealla tekijällä on kirjoitusalusta ja avainnippu",
  },
  takeaways: [
    "Laske, mitä värejä **oikeasti käytetään**. Esimerkissä 80 väristä on käytössä vain 20.",
    "60 pulloa, 12 euroa kappale: **kaapissa makaa 720 euroa**.",
    "Paksu, erottunut tai vanhentunut lakka hävitetään oikein. Viemäriin sitä ei kaadeta.",
    "Pidä 20 käytetyintä väriä silmien korkeudella ja **jokaista kaksi pulloa**.",
    "Yksi loppuu, yksi ostetaan. Tarkista kaappi joka maanantai viidessä minuutissa.",
  ],
  intro: [
    "Geelilakkojen säilytys kuulostaa siivoamiselta, mutta kyse on myös rahasta. Hanna avaa kaapin ja näkee 80 väriä. Näyttäähän se hienolta. Sitten asiakas pyytää vaaleanpunaista, ja Lina joutuu sanomaan: ”Se on valitettavasti loppu.”",
    "Tämä artikkeli kuuluu videoon ”80 lakkaa, joista 20 käytössä: kaappi kuntoon 3 vaiheessa” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut esimerkkejä. Tarralaskenta, taulukko pullojen lajitteluun ja maanantain tarkistuslista on lisätty tähän.",
  ],
  sections: [
    {
      id: "laske-ensin",
      title: "Laske ensin, mitä värejä oikeasti käytät",
      blocks: [
        { p: "Hanna laskee. Kaksikymmentä väriä on jatkuvassa käytössä, kuusikymmentä vain seisoo hyllyssä. Neljästä pullosta kolme on siis turhan panttina." },
        { img: { src: shot("hai-muoi-mau-hay-dung"), w: 900, h: 980, alt: "Videon kuva: 20 väriä käytössä, 60 vain seisoo, merkitty esimerkiksi", caption: "Neljäsosa kaapista tekee melkein kaiken työn." } },
        { p: "Älä arvaa omaa lukuasi, sillä jokainen muistaa parhaiten omat suosikkinsa. Käytä pieniä pyöreitä tarroja. Liimaa kuukauden ajan korkkiin yksi tarra aina, kun pulloa käytetään. Eniten tarroja saaneet ovat salongin perusvärejä. Jos kuukauteen osuu juhlia, punaista ja glitteriä kuluu tavallista enemmän. Merkitse se muistiin." },
      ],
    },
    {
      id: "rahaa-hyllyssa",
      title: "720 euroa hyllyssä",
      blocks: [
        { img: { src: shot("sau-trieu-trong-tu"), w: 900, h: 980, alt: "Videon kuvassa lasku: 60 pulloa kertaa 12 euroa on 720 euroa", caption: "Maksettu, mutta ei kenenkään kynsillä." } },
        { p: "Lasku on lyhyt: 60 pulloa × 12 € = 720 €. Koko kaappi on maksanut 960 euroa, joten rahasta kolme neljäsosaa seisoo paikallaan. Jos jokaisesta perusväristä ostaisi varapullon, siihen riittäisi 20 pulloa eli 240 euroa." },
        { p: "Raha kuluu huomaamatta, koska kukaan ei osta kuuttakymmentä pulloa kerralla. Kaksi uutta sävyä kuussa on vuodessa 24 pulloa ja 288 euroa. Jos mikään vanha ei lähde kaapista, oikean värin löytäminen vain vaikeutuu." },
        { p: "Vanhoja rahoja et saa takaisin, mutta seuraavaan tilaukseen voit vaikuttaa. Tarvikkeet ovat osa [jokaisten kynsien kuluja](lesson:loi-nhuan-mot-bo-mong), joten turhien ostosten väheneminen näkyy suoraan." },
      ],
    },
    {
      id: "tarkista-joka-pullo",
      title: "Vaihe 1: tarkista joka pullo",
      blocks: [
        { img: { src: shot("xem-tung-chai"), w: 900, h: 980, alt: "Videon kuva ”Tarkista joka pullo”: paksua tai erottunutta, vanhentunutta", caption: "Kolme syytä luopua pullosta." } },
        { p: "Ota kaikki pois, pyyhi hyllyt ja katso pullot yksi kerrallaan. Etsi päiväys. Monessa pakkauksessa on myös avoimen purkin merkki ja kuukausien määrä. Se kertoo, kauanko tuote säilyy avaamisen jälkeen. Kirjoita tästä lähtien avauspäivä pullon pohjaan." },
        {
          table: {
            head: ["Mitä näet", "Mitä teet"],
            rows: [
              ["Päiväys kunnossa, lakka juoksevaa ja tasaista", "Säilytä, järjestä käytön mukaan"],
              ["Väri on laskeutunut, mutta sekoittuu pulloa pyörittämällä", "Säilytä, käytä ensin"],
              ["Paksua, venyvää tai pysyvästi erottunutta", "Hävitä"],
              ["Vanhentunutta, tai tuoksu on muuttunut", "Hävitä"],
              ["Ei etikettiä, avauspäivää ei tiedä kukaan", "Hävitä, koska turvallisuudesta ei ole tietoa"],
            ],
          },
        },
        { p: "Tuuleta huone äläkä haistele pulloa läheltä. Oudon hajun huomaa heti, kun korkki aukeaa. Älä ohenna paksua geeliä asetonilla tai poistoaineella. Ohennettu geeli ei ehkä kovetu kunnolla, ja vajaasti kovettunut geeli voi iholla aiheuttaa [allergian](lesson:di-ung-hoa-chat)." },
        { note: "Vanha lakka ja geeli voivat olla vaarallista jätettä. Älä kaada niitä viemäriin äläkä laita sekajätteeseen ennen kuin olet kysynyt. Katso tuotteen käyttöturvallisuustiedote ja oman alueesi jäteohjeet.", kind: "warn", title: "Hävitä oikein" },
      ],
    },
    {
      id: "kaksi-pulloa",
      title: "Vaihe 2: silmien korkeudelle, kaksi pulloa jokaista",
      blocks: [
        { img: { src: shot("hai-chai-moi-mau"), w: 900, h: 980, alt: "Videon kuva ”Käytetyimmät värit”: aina 2 pulloa", caption: "Yksi auki, yksi odottamassa." } },
        { p: "Laita 20 perusväriä silmien korkeudelle sävyn mukaan: vaaleanpunaiset, nudet, punaiset, tummat. Edessä on avattu pullo ja sen takana avaamaton." },
        { p: "Toinen pullo on samalla muistutus. Kun avaat sen, väri menee ostoslistalle. Jos toimitus kestää kauan tai yksi sävy on erityisen suosittu, pidä sitä kolme pulloa." },
        { p: "VaraaAin [varastossa](lesson:kho-hang) voit antaa jokaiselle tuotteelle minimin. Kun määrä laskee siihen, tuote siirtyy ostettavien listalle." },
      ],
    },
    {
      id: "yksi-loppuu-yksi-ostetaan",
      title: "Vaihe 3: yksi loppuu, yksi ostetaan",
      blocks: [
        { p: "Hannan sääntö on, että uusi väri ostetaan vasta, kun yksi vanha on loppu. Kun tukku esittelee uuden malliston ja kaikki ihastuvat, kysy: ”Minkä pullon tämä korvaa?” Jos kukaan ei osaa vastata, ostos voi odottaa." },
        { p: "Myyjälle voit sanoa: ”Kauniita sävyjä. Ostamme uutta vasta, kun jokin loppuu. Lähetätkö värikartan, niin katson sitä ensi kuussa uudestaan?”" },
        { h3: "Entä harvoin käytetyt värit?" },
        { p: "Hyvät mutta unohdetut pullot sopivat vuodenajan malleihin. Poltettua oranssia on vaikea kuvitella pullosta. Mallikynnessä, kermanvärin ja ohuen kultaviivan vieressä, se on helpompi valita. Ota esimerkiksi 12 pulloa ja tee niistä neljä mallia, kolme väriä jokaiseen." },
        { p: "Anna mallille nimi ja hinta [hinnastossa](lesson:bang-gia). Asiakas valitsee kuvasta, tekijä tietää oikeat pullot, ja lakat ehditään käyttää ennen kuin ne vanhenevat." },
      ],
    },
    {
      id: "maanantain-viisi-minuuttia",
      title: "Viisi minuuttia joka maanantai",
      blocks: [
        { p: "Järjestys ei pysy yllä itsestään. Siksi Lina tarkistaa kaapin joka maanantaiaamu viidessä minuutissa ja kirjaa, mikä on loppumassa. Tehtävä hoituu, kun sillä on yksi nimetty tekijä. Pienten töiden jakamisesta on lisää artikkelissa [mitä kannattaa delegoida](lesson:chu-tiem-giao-viec)." },
        { ul: [
          "Mitä perusväriä on jäljellä enää yksi pullo?",
          "Riittävätkö aluslakka, päällyslakka ja puhdistusaine ensi viikkoon?",
          "Mitä väriä asiakkaat pyysivät, mutta meillä ei ollut?",
          "Onko jokin pullo väärässä paikassa tai huonosti kiinni?",
        ] },
        { p: "Kolmas kysymys on paras ostosopas. Ja jos väri on loppu, ehdota jotain tilalle: ”Vaaleanpunaista tulee torstaina lisää. Minulla on kaksi hyvin samanlaista sävyä. Maalaanko ne mallikynteen, niin näet?”" },
      ],
    },
  ],
  howTo: {
    title: "Järjestä kaappi yhtenä hiljaisena iltapäivänä",
    id: "jarjesta-kaappi",
    after: "maanantain-viisi-minuuttia",
    supplies: ["Liinoja ja käsineet", "Kynä, joka kirjoittaa lasiin", "Pieniä pyöreitä tarroja", "Oma laatikko hävitettäville pulloille"],
    steps: [
      { name: "Tyhjennä kaappi", text: "Laske kaikki pullot ja kirjaa luku. Siihen voit verrata kolmen kuukauden päästä." },
      { name: "Poista huonot", text: "Tarkista päiväys, paksuus, erottuminen ja tuoksu. Pidä hävitettävät omassa laatikossa, kunnes tiedät, minne ne viedään." },
      { name: "Aseta perusvärit paikoilleen", text: "Silmien korkeudelle sävyn mukaan. Merkitse, mistä puuttuu toinen pullo." },
      { name: "Käytä loput", text: "Tee hyvistä mutta harvoin käytetyistä väreistä muutama vuodenajan malli." },
      { name: "Kirjoita sääntö näkyviin", text: "Oven sisäpuolelle ”Yksi loppuu, yksi ostetaan” ja sen nimi, joka tarkistaa kaapin maanantaisin." },
    ],
  },
  faq: [
    { q: "Montako geelilakkaa kynsisalonki tarvitsee?", a: "Yhtä oikeaa määrää ei ole. Hanna käyttää 80 väristä oikeasti 20:tä. Merkitse kuukauden ajan käytetyt pullot, aloita siitä määrästä ja lisää muutama vuodenajan sävy." },
    { q: "Vanheneeko geelilakka?", a: "Kyllä. Katso päiväys ja avoimen purkin merkki pakkauksesta. Jos lakka on paksua, pysyvästi erottunutta tai tuoksuu erilaiselta, älä käytä sitä, vaikka pullo olisi melkein täynnä." },
    { q: "Minne vanhat lakat viedään?", a: "Noudata oman alueesi jäteohjeita, sillä lakka ja geeli voivat olla vaarallista jätettä. Tietoa saat jätehuollosta ja tuotteen käyttöturvallisuustiedotteesta." },
    { q: "Mitä teen, jos asiakkaan toivomaa väriä ei ole?", a: "Näytä kaksi samantapaista sävyä mallikynnessä ja kirjaa toive. Jos moni kysyy samaa väriä, osta se ja anna jonkin harvoin käytetyn loppua." },
  ],
  related: ["kho-hang", "loi-nhuan-mot-bo-mong", "chu-tiem-giao-viec", "mua-may-gia-re"],
};

export default article;
