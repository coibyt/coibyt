import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hoa-hong-ban-san-pham/${name}.webp`;
const shot = (name: string) => `/wiki/hoa-hong-ban-san-pham/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "myyntipalkkio-kampaamossa",
  lesson: "hoa-hong-ban-san-pham",
  category: "salon",
  title: "Myyntipalkkio kampaamossa ja salongissa: yhden pullon laskelma ja neljä sääntöä",
  metaTitle: "Myyntipalkkio kampaamossa: näin jaat sen reilusti",
  metaDescription:
    "Myyntipalkkio kampaamossa ilman riitaa: yhden 20 euron shampoopullon laskelma, neljä selkeää sääntöä, prosenttien vertailu ja malli myyntikirjasta.",
  keyword: "myyntipalkkio kampaamossa",
  keywords: ["provisio tuotemyynnistä", "shampoon myynti kampaamossa", "tuotemyynnin kate salongissa", "palkkion jakaminen kahdelle", "kampaajan myyntiprovisio"],
  excerpt: "Leo sanoo myyneensä kaikki. Ella sanoo suositelleensa ensin. Hanna laskee yhden pullon koko tiimin edessä ja tekee neljä sääntöä.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-hoa-hong-ban-san-pham"),
    alt: "Piirroskuva: vasemmalla kampaaja näyttää asiakkaalle shampoopulloa pienen hyllyn vieressä, oikealla omistaja pitää laskinta",
  },
  takeaways: [
    "Laske **yksi pullo** koko tiimin edessä: hinta 20 €, ostohinta 12 €, palkkio 2 €, salongille jää 6 € ennen muita kuluja.",
    "Laske palkkio **prosenttina hinnasta**, niin jokainen osaa laskea sen itse.",
    "**Palkkion saa se, joka neuvoi asiakasta.** Jos neuvojia oli kaksi, palkkio puolitetaan ja siitä sovitaan samana päivänä.",
    "Jos tuote palautetaan, palkkio perutaan.",
    "Jos asiakas ei tarvitse tuotetta, **älä tyrkytä**.",
  ],
  intro: [
    "Myyntipalkkio kampaamossa voi aiheuttaa riidan jo ensimmäisellä viikolla. Hannan uudessa salongissa on shampoohylly, ja siitä myydään viikossa kymmenen pulloa. Leo sanoo: ”Minä ne myin.” Ella sanoo: ”Minä suosittelin ensin.” Hanna ottaa yhden pullon ja laskee sen koko tiimin edessä.",
    "Tämä artikkeli kuuluu videoon ”Tiimi myy tuotteita: miten myyntipalkkio jaetaan?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty, ja hinnat ovat verottomia esimerkkejä. Prosenttien vertailu, myyntikirjan malli ja mallilause on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "yhden-pullon-laskelma",
      title: "Yhden pullon laskelma",
      blocks: [
        { img: { src: shot("tinh-mot-chai-dau-goi"), w: 900, h: 980, alt: "Videon kuva ”1 pullo shampoota”: hinta ilman arvonlisäveroa 20 €, ostohinta tukkuun 12 €, palkkio 10 % hinnasta 2 €, salongille jää 6 € ennen muita kuluja, merkitty esimerkiksi", caption: "Kun tiimi näkee luvut, kahden euron palkkio on helppo ymmärtää." } },
        { p: "Moni ajattelee, että 20 euron pullosta jää salongille 20 euroa. Paperilla se näyttää toiselta:" },
        {
          table: {
            head: ["Erä", "Summa", "Jäljellä"],
            rows: [
              ["Veroton hinta", "20 €", "20 €"],
              ["Ostohinta tukusta", "12 €", "8 €"],
              ["Palkkio, 10 % hinnasta", "2 €", "6 €"],
            ],
          },
        },
        { p: "Kuudella eurolla katetaan vielä rikkoutuneet ja vanhentuneet pullot, hylly ja korttimaksujen kulut. Palkkiosta voi tulla myös työnantajan sivukuluja, jolloin salongille jää vähemmän." },
        { p: "Vero tulee päälle. Suomessa kuluttajalle näytettävään hintaan sisältyy arvonlisävero. Yleinen verokanta on 25,5 prosenttia vuonna 2026, joten hyllyssä lukisi 20 × 1,255 = 25,10 euroa. Laske palkkio verottomasta hinnasta ja kerro se myös tiimille." },
      ],
    },
    {
      id: "montako-prosenttia",
      title: "Montako prosenttia palkkion pitäisi olla?",
      blocks: [
        { p: "Kymmenen prosenttia on Hannan valinta, ei yleinen sääntö. Kokeile samalla pullolla eri prosentteja ja katso, mitä salonkisi kestää:" },
        {
          table: {
            head: ["Palkkio", "Tekijä saa", "Salongille jää pullosta", "Salongille jää 32 pullosta"],
            rows: [
              ["5 %", "1 €", "7 €", "224 €"],
              ["10 %", "2 €", "6 €", "192 €"],
              ["15 %", "3 €", "5 €", "160 €"],
              ["20 %", "4 €", "4 €", "128 €"],
            ],
          },
        },
        { p: "Ostohinta ratkaisee paljon. Jos tuote maksaa sinulle 16 euroa ja myyt sen 20 eurolla, 20 prosentin palkkion jälkeen ei jää mitään. Käy tuotteet läpi yksi kerrallaan ja valitse prosentti, jonka myös pienikatteisin tuote kestää." },
        { p: "Myös alennukset syövät katetta. Jos annat 20 prosentin alennuksen, pullo maksaa 16 euroa. Ostohinta on edelleen 12 euroa ja palkkio 1,60 euroa, joten kuuden euron sijasta jää 2,40 euroa." },
      ],
    },
    {
      id: "kuka-saa-palkkion",
      title: "Kuka saa palkkion: neuvoja vai maksun ottaja?",
      blocks: [
        { img: { src: shot("ai-tu-van-nay-huong"), w: 900, h: 980, alt: "Videon kuva toisesta säännöstä: ”Neuvoja saa palkkion. Ei maksun ottaja”", caption: "Maksun ottaminen ei ole vielä myyntityötä." } },
        { p: "Hannan neljä sääntöä lukee minuutissa:" },
        {
          ol: [
            "**Palkkio lasketaan hinnasta.** Jos se laskettaisiin voitosta, tiimin pitäisi luottaa omistajan lukuihin. Hinnasta jokainen osaa laskea sen itse.",
            "**Palkkion saa se, joka neuvoi asiakasta.** Pelkkä maksun ottaminen ei riitä.",
            "**Jos neuvojia oli kaksi, palkkio puolitetaan.** Kumpikin saa euron pulloa kohti. Sopikaa siitä samana päivänä.",
            "**Jos tuote palautetaan, palkkio perutaan.** Silloin pulloa ei ole oikeastaan myyty.",
          ],
        },
        { p: "Entä ensimmäisen viikon kymmenen pulloa? Silloin sääntöjä ei vielä ollut. Rauhallisinta on puolittaa kaikki: 10 × 2 € = 20 €, eli 10 euroa kummallekin. Sen jälkeen noudatetaan uusia sääntöjä, eikä vanhaan enää palata." },
      ],
    },
    {
      id: "kaksi-neuvojaa",
      title: "Kaksi neuvojaa: sopikaa samana päivänä",
      blocks: [
        { img: { src: shot("hai-nguoi-chia-doi"), w: 900, h: 980, alt: "Videon kuva kolmannesta säännöstä: ”Kaksi neuvojaa: puoliksi. Sovi samana päivänä”", caption: "Kolmen viikon päästä jokainen muistaa asian eri tavalla." } },
        { p: "Ella kertoo asiakkaalle, että värjätyille hiuksille sopii mieto shampoo. Tunnin päästä Leo ottaa pullon hyllystä ja antaa asiakkaan tuoksutella sitä. Molemmat auttoivat. Kun sen kirjaa heti, aikaa kuluu kymmenen sekuntia." },
        { p: "Pidä tiskillä vihkoa tai taulukkoa, johon jokainen pullo saa oman rivin:" },
        {
          table: {
            head: ["Päivä", "Tuote", "Hinta", "Kuka neuvoi", "Palkkio"],
            rows: [
              ["3.3.", "Shampoo", "20 €", "Leo", "2 €"],
              ["3.3.", "Shampoo", "20 €", "Leo ja Ella", "1 € ja 1 €"],
              ["5.3.", "Shampoo, palautettu", "−20 €", "Leo", "−2 €"],
            ],
          },
        },
        { p: "Merkitse palautus uudeksi miinusriviksi ja jätä vanha rivi paikalleen. Jos edellisen kuukauden palkat on jo maksettu, kysy kirjanpitäjältä, miten korjaus tehdään, sillä palkkio on palkkaa." },
        { p: "Pidä myytävät pullot erillään pesupaikan pulloista. VaraaAissa omat tarvikkeet kuuluvat [varastoon](lesson:kho-hang), ja asiakkaille myytävät ovat kohdassa [tuotteet ja tilaukset](lesson:san-pham-don-hang)." },
      ],
    },
    {
      id: "ala-tyrkyta",
      title: "Tärkein sääntö: älä tyrkytä",
      blocks: [
        { p: "Palkkio voi houkutella yrittämään liikaa. Jos asiakas tulee leikkaukseen ja kuulee shampoosta kolme kertaa, hän miettii seuraavaa käyntiä kahdesti. Mainitse tuote kerran, kun asiakas kysyy tai kun siihen on oikea syy." },
        { note: "”Hiuksesi on juuri värjätty, ja pidän tästä, koska se on mieto. Mitä käytät kotona? Jos sitä on vielä jäljellä, käytä se ensin loppuun.”", kind: "tip", title: "Neuvo ilman painostusta" },
        { p: "Viimeisen lauseen takia kauppa voi jäädä tänään tekemättä. Asiakas muistaa kuitenkin, että puhuit suoraan. Jos suositteleminen tuntuu tiimistä kiusalliselta, lukekaa artikkeli [lisäpalvelun tarjoaminen](lesson:moi-them-dich-vu)." },
        { p: "Älä aseta viikkotavoitteita, sillä silloin myydään helposti luvun takia. Älä myöskään anna kenenkään luvata shampoosta liikaa. Jos asiakkaan päänahka on kipeä tai kutisee tai hiuksia lähtee paljon, kehota häntä käymään lääkärissä ja jätä pullo hyllyyn." },
      ],
    },
    {
      id: "kuun-lopussa",
      title: "Kuun lopussa katsotaan kirjaa yhdessä",
      blocks: [
        { img: { src: shot("hoa-hong-cuoi-thang"), w: 900, h: 980, alt: "Videon kuva ”Palkkiot kuun lopussa”: Leo 20 pulloa kertaa 2 € on 40 €, Ella 12 pulloa kertaa 2 € on 24 €, merkitty esimerkiksi", caption: "Jokainen voi tarkistaa laskun itse." } },
        { p: "Leo: 20 pulloa × 2 € = 40 €. Ella: 12 × 2 € = 24 €. Yhteensä pulloja on 32 ja palkkioita 64 euroa. Salongille jää 32 × 6 € = 192 euroa ennen muita kuluja." },
        { p: "Älä kiitä vain sitä, joka myi eniten. Leo pesee hiuksia koko päivän, joten shampoosta tulee luontevasti puhetta. Ellan asiakkaat kysyvät todennäköisemmin käsivoiteesta tai kynsinauhaöljystä." },
        { note: "Palkkio on osa palkkaa. Verot, sivukulut ja työsuhteen säännöt riippuvat maasta. Kirjoita sääntö paperille, liitä se työsopimukseen ja kysy kirjanpitäjältä ennen ensimmäistä maksua. Suomessa tarkista myös alan työehtosopimus.", kind: "warn", title: "Sovi kirjallisesti" },
        { p: "Palveluista maksettava palkka on eri asia. Siitä kerrotaan artikkelissa [kuukausipalkka, provisio vai vuokratuoli](lesson:luong-an-chia-thue-ghe)." },
      ],
    },
  ],
  howTo: {
    title: "Sopikaa palkkiosta yhdessä palaverissa",
    id: "sopikaa-palkkiosta",
    after: "kuun-lopussa",
    lead: "Tarvitset yhden pullon, paperin ja puoli tuntia.",
    steps: [
      { name: "Laske yksi pullo", text: "Kirjoita hinta, ostohinta, palkkio ja salongin osuus niin, että kaikki näkevät." },
      { name: "Valitse yksi prosentti", text: "Kokeile sitä pienikatteisimpaan tuotteeseen. Jos se kestää, muutkin kestävät." },
      { name: "Lukekaa neljä sääntöä", text: "Palkkio hinnasta, neuvoja saa sen, kaksi puolittaa, palautus peruu." },
      { name: "Laita myyntikirja tiskille", text: "Yksi rivi pulloa kohti, heti kun asiakas ostaa." },
      { name: "Tarkista ja kirjoita ylös", text: "Kysy kirjanpitäjältä veroista ja työsuhteen säännöistä. Anna jokaiselle oma kappale." },
    ],
  },
  faq: [
    { q: "Paljonko myyntipalkkio kampaamossa yleensä on?", a: "Emme anna tässä yleistä lukua. Hannan esimerkissä se on 10 prosenttia hinnasta. Kokeile omaa prosenttiasi tuotteeseen, jonka ostohinta on korkein, ja katso, mitä verojen jälkeen jää." },
    { q: "Lasketaanko palkkio hinnasta vai voitosta?", a: "Hinnasta laskettuna jokainen näkee palkkionsa itse. Voitosta laskettuna salonki on paremmin turvassa pienikatteisten tuotteiden kanssa, mutta silloin ostohinnat pitää näyttää tiimille." },
    { q: "Saako vastaanottovirkailija palkkion?", a: "Hannan säännöillä ei pelkästä maksun ottamisesta. Jos hän on itse neuvonut asiakasta, hän saa palkkion kuten muutkin." },
    { q: "Mitä palkkiolle tapahtuu, kun tuote palautetaan?", a: "Sen pullon palkkio perutaan ja kirjaan tehdään miinusrivi. Jos palkka on jo maksettu, kysy kirjanpitäjältä ennen korjausta, sillä säännöt riippuvat maasta." },
  ],
  related: ["moi-them-dich-vu", "luong-an-chia-thue-ghe", "san-pham-don-hang", "combo-van-co-loi"],
};

export default article;
