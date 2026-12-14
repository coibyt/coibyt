import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thue-tiem-nail-chuan-bi/${name}.webp`;
const shot = (name: string) => `/wiki/thue-tiem-nail-chuan-bi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-kirjanpito-ja-verot",
  lesson: "thue-tiem-nail-chuan-bi",
  category: "salon",
  title: "Salongin kirjanpito ja verot: neljä tapaa, joilla määräpäivä ei yllätä",
  metaTitle: "Salongin kirjanpito ja verot: 4 tapaa yrittäjälle",
  metaDescription:
    "Salongin kirjanpito kuntoon neljällä tavalla: kirjaa tulot ja menot, kuvaa kuitit, siirrä verorahat sivuun ja merkitse määräpäivä. Mukana malli ja kysymykset.",
  keyword: "salongin kirjanpito",
  keywords: ["kynsisalongin verotus", "kuittien säilytys yrittäjä", "verorahat erilleen", "kysymykset kirjanpitäjälle", "tulojen ja menojen kirjaaminen"],
  excerpt: "Veroilmoituksen määräpäivä lähestyy, eikä Hanna löydä kuitteja. Neljä pientä tapaa auttaa. Mukana on malli päivän kirjauksista ja kysymyslista kirjanpitäjälle.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-thue-tiem-nail-chuan-bi"),
    alt: "Piirroskuva: vasemmalla kynsisalongin omistaja laskujen peittämän pöydän ääressä, oikealla omistaja ja kirjanpitäjä katsovat kannettavaa",
  },
  takeaways: [
    "Veroissa vaikeinta on se, että **kirjanpito puuttuu** ja koko vuosi pitää arvata.",
    "Kirjaa tulot ja menot **joka päivä**.",
    "**Kuvaa kuitti heti** ja tallenna se yhteen kansioon kuukauden mukaan.",
    "Siirrä verorahaa erilleen vähän joka viikko. Laita määräpäivästä muistutus kaksi viikkoa ennen.",
    "Säännöt muuttuvat. Kysy Verohallinnolta tai kirjanpitäjältä, älä luota huhuihin.",
  ],
  intro: [
    "Salongin kirjanpito tulee monelle mieleen vasta, kun veroilmoituksen määräpäivä lähestyy. Hanna etsii kuitteja koko illan laatikoista, laukuista ja auton takakontista, eikä löydä niitä. Lina katsoo hetken ja kysyy: ”Miksi ne eivät ole yhdessä paikassa?”",
    "Tämä artikkeli kuuluu videoon ”Salongin verot: 4 tapaa, jotka helpottavat määräpäivää” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä ja luvut esimerkkejä. Teksti on yleistä tietoa muistiinpanojen pitämisestä, ei veroneuvontaa. Verot ja määräpäivät riippuvat maasta ja yritysmuodosta.",
  ],
  sections: [
    {
      id: "kirjanpito-puuttuu",
      title: "Vaikeinta on, kun kirjanpito puuttuu",
      blocks: [
        { p: "Veroilmoitukseen saa ohjeet, ja neuvoa voi kysyä. Kukaan muu ei silti muista, mitä lamppu maksoi maaliskuussa tai oliko 130 euron tilisiirto lakkoja vai syntymäpäivälahja." },
        { p: "Puuttuvat kuitit vievät iltoja, kun selaat tiliotetta rivi riviltä. Ne voivat viedä myös rahaa: jos menoa ei pysty osoittamaan, sitä ei välttämättä hyväksytä yrityksen kuluksi. Kysy kirjanpitäjältä, mitä tositteita tarvitaan." },
        { p: "Siksi Hanna ei aloita verolaeista. Hän ottaa käyttöön neljä tapaa, joista jokainen vie muutaman minuutin." },
      ],
    },
    {
      id: "kirjaa-joka-paiva",
      title: "Tapa 1: kirjaa tulot ja menot joka päivä",
      blocks: [
        { img: { src: shot("ghi-tien-vo-tien-ra"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä tavasta ”Kirjaa joka päivä”: tulot ja menot", caption: "Muutama rivi illalla, kun päivä on vielä muistissa." } },
        { p: "Voit käyttää vihkoa, taulukkoa tai ohjelmaa. Tärkeintä on, että avaat sen joka päivä. Yhden päivän malli:" },
        {
          table: {
            head: ["Mitä", "Tulo", "Meno", "Tosite"],
            rows: [
              ["Käteinen asiakkailta", "120 €", "", "Kassan laskenta illalla"],
              ["Korttimaksut", "340 €", "", "Maksupäätteen raportti"],
              ["Geeliä ja pyyhkeitä", "", "45 €", "Kuva kuitista"],
              ["Yhteensä", "460 €", "45 €", "Erotus 415 €"],
            ],
          },
        },
        { p: "Viimeinen sarake on tärkein. Jokaisen rivin takana pitää olla paperi, kuva tai tiliotteen rivi, jotta osaat vastata kysymykseen vielä puolen vuoden päästä." },
        { p: "VaraaAissa kunkin ajan maksut näkyvät kohdassa [myynti työntekijöittäin](lesson:doanh-thu-nhan-vien), ja voit [viedä ne Exceliin](lesson:xuat-excel) kirjanpitäjää varten. Vuokran, tarvikkeet ja muut menot kirjaat itse. Työ helpottuu paljon, kun [salongin rahat ja omat rahat](lesson:tach-tien-tiem-tien-nha) ovat eri tileillä." },
      ],
    },
    {
      id: "kuvaa-kuitti",
      title: "Tapa 2: kuvaa kuitti heti",
      blocks: [
        { img: { src: shot("chup-hoa-don-ngay"), w: 900, h: 980, alt: "Videon kuva toisesta tavasta ”Kuvaa kuitti heti”: yksi kansio, kuukausittain", caption: "Ota kuva ennen kuin kuitti menee laukkuun." } },
        { p: "Heti tarkoittaa, että seisot vielä kassalla. Kuittien teksti haalistuu, ja takin taskusta ne päätyvät pesukoneeseen. Kuvassa pitää näkyä myyjä, päivä, tuotteet ja loppusumma." },
        { ul: [
          "Yksi kansio vuodelle ja sen sisällä kaksitoista kansiota, yksi joka kuukaudelle.",
          "Nimeä kuvat aina samalla tavalla: **päivä, kauppa, summa**, esimerkiksi ”03-14 kynsitukku 45”.",
          "Tallenna sähköpostiin tulevat kuitit samaan paikkaan.",
          "Myös vuokra, sähkö, vakuutus ja ohjelmat ovat menoja. Säilytä niidenkin laskut.",
          "Jos ostat samalla kertaa kotiin ja salonkiin, pyydä kaksi kuittia.",
        ] },
        { note: "Älä heitä paperikuittia vielä pois. Säilytysaika ja se, riittääkö kuva, riippuvat säännöistä. Kysy kerran kirjanpitäjältä ja kirjoita vastaus kirjanpitovihkon ensimmäiselle sivulle.", kind: "warn", title: "Säilytä paperi, kunnes olet kysynyt" },
      ],
    },
    {
      id: "verorahat-erilleen",
      title: "Tapa 3: verorahat erilleen, vähän joka viikko",
      blocks: [
        { img: { src: shot("de-rieng-tien-thue"), w: 900, h: 980, alt: "Videon kuva kolmannesta tavasta ”Verorahat erilleen”: vähän joka viikko", caption: "Pieni summa viikossa yhden ison laskun sijaan." } },
        { p: "Vero tuntuu raskaalta, kun se tulee kerralla. Jos salonki on ollut auki vuoden, jaa viime vuoden verot 52:lla. Jos summa oli 5 200 euroa, viikossa siirretään 100 euroa. Onko asiakkaita tänä vuonna enemmän? Silloin vero voi olla suurempi, joten lisää vähän varaa ja tarkista neljännesvuosittain." },
        { p: "Jos salonki on uusi, pyydä kirjanpitäjältä arvio. Toisen salongin prosentti ei välttämättä sovi sinulle." },
        { p: "Arvonlisävero kannattaa pitää mielessä erikseen. Yleinen arvonlisävero on Suomessa 25,5 prosenttia vuonna 2026. Sadan euron kynsistä veroa on noin 20 euroa (100 × 25,5 ÷ 125,5 = 20,32), ennen kuin ostojen verot vähennetään. Tarkista oma tilanteesi osoitteesta vero.fi." },
        { p: "Pidä rahat omalla tilillä, jonka nimi on ”Verot”, äläkä lainaa niitä uuteen tuoliin. [Hiljaisen kuukauden säästö](lesson:thang-dong-thang-vang) on sinun rahaasi. Tämä raha ei ole." },
      ],
    },
    {
      id: "maarapaiva-kalenteriin",
      title: "Tapa 4: määräpäivä kalenteriin",
      blocks: [
        { img: { src: shot("nhac-truoc-hai-tuan"), w: 900, h: 980, alt: "Videon kuva neljännestä tavasta ”Määräpäivä kalenteriin”: muistutus 2 viikkoa ennen", caption: "Kahdessa viikossa ehtii pyytää puuttuvan kuitin." } },
        { p: "Vuodessa voi olla monta määräpäivää. Kysy oman yrityksesi päivät Verohallinnolta tai kirjanpitäjältä ja merkitse ne kaikki kerralla. Tee jokaisesta kaksi muistutusta: kaksi viikkoa ennen, jotta ehdit koota paperit, ja kolme päivää ennen, jotta ehdit lähettää ilmoituksen." },
        { p: "Jos kuitti puuttuu, pyydä kopio: ”Hei, ostin teiltä geeliä 14.3. Summa oli 45 euroa. Voisitteko lähettää kuitista kopion kirjanpitoa varten? Kiitos.”" },
      ],
    },
    {
      id: "kysy-oikealta",
      title: "Kysy oikealta ihmiseltä, älä luota huhuihin",
      blocks: [
        { p: "Yrittäjien ryhmissä vastataan usein hyvin varmasti: ”Ei sitä tarvitse ilmoittaa.” Kirjoittaja voi asua toisessa maassa, hänellä voi olla toinen yritysmuoto tai hän muistaa vanhan säännön. Sinä vastaat omasta ilmoituksestasi." },
        { p: "Yksi tapaaminen kirjanpitäjän kanssa helpottaa koko vuotta. Ota mukaan kolmen viime kuukauden kirjaukset ja kysy:" },
        { ol: [
          "Mitkä verot ilmoitan, ja milloin kunkin määräpäivä on?",
          "Mitkä menot saan vähentää, ja millainen tosite niistä tarvitaan?",
          "Kauanko kuitteja säilytetään, ja riittääkö kuva?",
          "Miten kirjaan rahan, jonka maksan itselleni?",
          "Miten kirjaan tipit, lahjakortit ja ennakkomaksut?",
          "Paljonko minun kannattaa laittaa erilleen viikossa?",
        ] },
        { p: "Kirjoita vastaukset ja päivämäärä muistiin. Kysy samat asiat uudestaan ensi vuonna." },
      ],
    },
  ],
  howTo: {
    title: "Aloita tänä iltana: kuitit yhteen paikkaan",
    id: "aloita-tana-iltana",
    after: "kysy-oikealta",
    steps: [
      { name: "Kerää paperit", text: "Laatikot, laukut, auto, sähköposti. Laita kaikki ensin yhteen laatikkoon." },
      { name: "Kuvaa ja lajittele", text: "Aloita tästä kuusta. Ota sitten yksi vanhempi kuukausi illassa." },
      { name: "Aloita kirjaukset", text: "Neljä saraketta, tästä päivästä alkaen. Älä odota, että vanhat ovat valmiit." },
      { name: "Tee veroille automaattinen siirto", text: "Pieni summa omalle tilille samana päivänä joka viikko." },
      { name: "Varaa tapaaminen", text: "Kysy kuusi kysymystä ja merkitse määräpäivät kalenteriin." },
    ],
  },
  faq: [
    { q: "Mitä veroja kynsisalonki maksaa?", a: "Se riippuu yritysmuodosta ja toiminnasta. Katso ohjeet osoitteesta vero.fi tai kysy kirjanpitäjältä. Kerro samalla, missä muodossa salonki on rekisteröity." },
    { q: "Mitä teen, jos kuitti on kadonnut?", a: "Pyydä myyjältä kopio ja säilytä tiliote, jossa ostos näkyy. Kysy kirjanpitäjältä, riittääkö tiliote yksinään." },
    { q: "Tarvitseeko pieni salonki kirjanpitäjän?", a: "Se riippuu yritysmuodosta ja siitä, mitä haluat tehdä itse. Kuitit kuvaat joka tapauksessa, sillä kirjanpitäjä voi käyttää vain sitä, mitä hänelle lähetät." },
    { q: "Paljonko verorahaa laitetaan erilleen viikossa?", a: "Lähtökohta on viime vuoden summa jaettuna 52:lla. Esimerkissä 5 200 euroa on 100 euroa viikossa. Uuden salongin kannattaa pyytää arvio kirjanpitäjältä." },
  ],
  related: ["tach-tien-tiem-tien-nha", "thang-dong-thang-vang", "doanh-thu-nhan-vien", "loi-nhuan-mot-bo-mong"],
};

export default article;
