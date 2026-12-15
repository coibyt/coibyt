import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xep-cho-lam-trong-tiem/${name}.webp`;
const shot = (name: string) => `/wiki/xep-cho-lam-trong-tiem/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-tyopisteet-ja-pohjapiirros",
  lesson: "xep-cho-lam-trong-tiem",
  category: "salon",
  title: "Salongin työpisteet: kynnet, hiukset ja ripset samaan tilaan ilman turhia askelia",
  metaTitle: "Salongin työpisteet: vähemmän askelia ja odotusta",
  metaDescription:
    "Näin suunnittelet salongin työpisteet kynsille, hiuksille ja ripsille: tavarat lähelle, ripsipaikka rauhaan, imuri pöytään ja teippikoe ennen poraamista.",
  keyword: "salongin työpisteet",
  keywords: ["kynsisalongin pohjapiirros", "kauneushoitolan sisustus", "ripsipaikan sijoittaminen", "kynsipölyimuri pöytään", "kampaamon työpiste"],
  excerpt: "Lina nousee hakemaan tavaroita 30 kertaa päivässä, ja siihen kuluu tunti. Hanna piirtää uuden salongin paperille, teippaa lattian ja antaa tiimin kokeilla ennen kuin kukaan poraa.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-xep-cho-lam-trong-tiem"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä piirtää pohjapiirrosta pöydän ääressä, oikealla hän tekee asiakkaan kynsiä",
  },
  takeaways: [
    "Laske, montako kertaa tekijä nousee. 30 kertaa × 2 minuuttia on **tunti päivässä**.",
    "Jokaisella asiakkaalla käytettävät tavarat pidetään **käden ulottuvilla**, muut voivat olla kauempana.",
    "Ripsipaikka tarvitsee rauhaa: **kauas kuivaajista ja ovesta**, eikä valo saa osua asiakkaan silmiin.",
    "Poista kynsipöly ja geelin haju jo pöydän ääressä valmistajan ohjeiden mukaan.",
    "Teippaa paikat lattiaan ja **kokeile päivä** ennen kuin poraat.",
  ],
  intro: [
    "Salongin työpisteet ratkaisevat, montako askelta tekijät ottavat päivässä. Hannan vanhassa salongissa Lina nousi hakemaan tavaroita kolmekymmentä kertaa päivässä, kaksi minuuttia kerrallaan. Siitä tulee tunti, saman verran kuin yksiin kynsiin menee. Uudessa salongissa on kolme aluetta, kynnet, hiukset ja ripset, joten Hanna piirtää paikat ensin paperille.",
    "Tämä artikkeli kuuluu videoon ”Työpisteiden paikat: vähemmän askelia ja odotusta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Tavarataulukko ja koepäivän lista on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "tunti-paivassa",
      title: "Tunti päivässä tavaroiden hakemiseen",
      blocks: [
        { img: { src: shot("ba-muoi-lan-hai-phut"), w: 900, h: 980, alt: "Videon kuva: ”30 × 2 minuuttia = 1 tunti hukassa”, merkitty esimerkiksi", caption: "Kaksi minuuttia ei tunnu missään. Kolmekymmentä kertaa tekee tunnin." } },
        { p: "Kukaan ei huomaa kahta minuuttia. Pyyhe, väri, nopea käynti tiskillä. Asiakas istuu sillä aikaa yksin toinen käsi kesken, ja tekijän on muistettava, mihin hän jäi. Viiden päivän työviikossa se näyttää tältä:" },
        {
          table: {
            head: ["Nousukerrat", "Päivässä", "Viiden päivän viikossa"],
            rows: [
              ["30 × 2 minuuttia", "60 minuuttia", "5 tuntia"],
              ["20 × 2 minuuttia", "40 minuuttia", "3 tuntia 20 minuuttia"],
              ["10 × 2 minuuttia", "20 minuuttia", "1 tunti 40 minuuttia"],
            ],
          },
        },
        { p: "Jos 30 kertaa vähenee kymmeneen, Lina saa päivään 40 minuuttia lisää. Se ei ehkä riitä uuteen asiakkaaseen, mutta kunnon lounaaseen kyllä. Myös seuraava asiakas pääsee ajallaan tuoliin. Ja tässä on laskettu vasta yksi tekijä." },
      ],
    },
    {
      id: "kaden-ulottuvilla",
      title: "Sääntö 1: usein käytetyt tavarat käden ulottuville",
      blocks: [
        { p: "Laskemalla näet, mitä lähelle kannattaa tuoda. Laita jokaiseen pöytään paperi, johon kirjataan, mitä lähdettiin hakemaan. Kahden päivän jälkeen listan kärjessä on kolme tai neljä tavaraa. Ne ovat usein edullisia, joten osta jokaiseen pöytään omat." },
        {
          table: {
            head: ["Alue", "Työpisteessä", "Muutaman askeleen päässä", "Varastossa"],
            rows: [
              ["Kynnet", "Viilat, laput, puhdistusaine, alus- ja päällysgeeli, pyyhkeet", "Yhteinen värikaappi", "Täydennykset ja harvoin käytetyt mallit"],
              ["Hiukset", "Kammat, pinnit, kuivaaja, kaavut", "Shampoot ja pyyhkeet pesupaikalla", "Avaamattomat hiusvärit"],
              ["Ripset", "Pinsetit, silmälaput, liima, peili", "Tyynyt ja puhtaat peitot", "Ripsien varapakkaukset"],
            ],
          },
        },
        { p: "Värit ovat hankalampia, koska kaikki eivät mahdu yhteenkään pöytään. Anna jokaiselle pöydälle tarjotin, jolla ovat suosituimmat sävyt. Loput pidetään yhteisessä kaapissa, jonka järjestämisestä kerrotaan artikkelissa [80 värin lakkakaappi](lesson:tu-son-80-mau). Säilytä kemikaalit merkityissä pakkauksissaan valmistajan ohjeen mukaan ja lasten ulottumattomissa." },
      ],
    },
    {
      id: "rauhaa-ripsille",
      title: "Sääntö 2: ripsipaikka tarvitsee rauhaa",
      blocks: [
        { img: { src: shot("khu-noi-mi-can-yen"), w: 900, h: 980, alt: "Videon kuva toisesta säännöstä: ”Ripsipaikalle rauhaa. Kauas kuivaajasta ja ovesta”", caption: "Silmät kiinni jokainen ääni kuuluu kovempaa." } },
        { p: "Ripsiasiakas makaa pitkään paikallaan silmät kiinni. Hiustenkuivaaja, paukahtava ovi tai ohi kävelevä ihminen voi säikäyttää hänet juuri, kun tekijällä on pinsetit silmän vieressä. Veto myös puhaltaa ripset paikoiltaan. Hanna sijoittaa sängyn salongin perimmäiseen nurkkaan." },
        { p: "Sitten Lina käy makuulle ja sanoo: ”Hanna, kattovalo häikäisee!” Seisaaltaan sitä ei huomaa. Usein riittää, että sänky käännetään, yksi lamppu sammutetaan tai tekijä saa oman säädettävän valon. Jos ripset ovat teille uusi palvelu, lue myös, [mitä ennen ripsienpidennyksiä kannattaa tarkistaa](lesson:truoc-khi-noi-mi)." },
      ],
    },
    {
      id: "poly-ja-hajut",
      title: "Sääntö 3: pöly ja hajut pois jo pöydän ääressä",
      blocks: [
        { img: { src: shot("may-hut-tai-ban"), w: 900, h: 980, alt: "Videon kuva kolmannesta säännöstä: ”Pöly ja hajut. Imuri joka pöytään”", caption: "Pöly kiinni ennen kuin se ehtii seuraavaan tuoliin." } },
        { p: "Kynsiasiakas on tottunut hajuun, mutta hiustenleikkaukseen tullut ei ole. Eniten altistuvat tekijät, jotka istuvat pöydän ääressä koko päivän. Viilauskohdan vieressä oleva imuri ottaa pölyn kiinni ennen kuin se leviää." },
        { p: "Pöytäimuri ja huoneen ilmanvaihto ovat eri asioita. Pölysuodatin ei välttämättä auta höyryihin. Lue jokaisen geelin, jauheen ja liiman käyttöturvallisuustiedote, sillä siinä kerrotaan, millaista ilmanvaihtoa tuote vaatii. Työpaikkojen säännöt riippuvat maasta, joten tarkista ne työsuojeluviranomaiselta. Vaihda suodattimet laitteen ohjeen mukaan." },
        { note: "Kerro sähkömiehelle, että jokaisessa kynsipöydässä käytetään yhtä aikaa imuria, lamppua ja poraa. Varaa pistorasioita tarpeeksi heti alussa, jottei kaikki roiku yhdessä jatkojohdossa.", kind: "warn", title: "Ennen sähkötöitä" },
      ],
    },
    {
      id: "odotuspaikka",
      title: "Sääntö 4: odottava asiakas näkee tiskin, ja kulkureitti on vapaa",
      blocks: [
        { p: "Jos asiakas ei näe ketään, hän jää ovelle seisomaan ja kävelee sitten työtä tekevän luo. Odotustuolista pitää nähdä tiskille ja tiskiltä tuolille. Yksi nyökkäys riittää, ja asiakas istuu rauhassa." },
        { p: "Reitin pitää pysyä vapaana silloinkin, kun tuolit on vedetty ulos ja laukut ovat lattialla. Kävele ovelta pesupaikalle pyyhepino sylissä. Kokeile samaa lastenvaunujen kanssa ja ajattele myös pyörätuolia. Hätäpoistumistietä ei saa koskaan tukkia. Tarkista paikalliset säännöt kulkureittien leveydestä." },
        { p: "Odotustuoleja tarvitaan vähemmän, kun kaikki eivät saavu samaan aikaan. VaraaAissa näet [kalenterin tekijöittäin](lesson:lich-hen). Jos kaikilla kolmella alueella alkaa aika tasalta, siirrä yhtä vartilla." },
      ],
    },
    {
      id: "kokeile-yksi-paiva",
      title: "Teippaa lattia, kokeile päivä ja poraa vasta sitten",
      blocks: [
        { img: { src: shot("di-thu-mot-ngay"), w: 900, h: 980, alt: "Videon kuva: ”Kokeile yksi päivä. Poraa vasta sitten”", caption: "Teippiä on helpompi siirtää kuin reikää seinässä." } },
        { p: "Paperilla kaikki mahtuu. Siksi Hanna teippaa pöydät, sängyn ja pesupaikan lattiaan oikeassa koossa, ja tiimi esittää tavallisen työpäivän. Kun joku törmää tai jää jumiin, kohtaan teipataan rasti." },
        { ul: [
          "Kävele ovelta tiskille, odotustuoliin ja jokaiselle alueelle. Pitääkö jonkun ohi pujotella?",
          "Istu kynsipöydän ääreen ja ota kaikki, mitä yksi asiakas tarvitsee. Jouduitko nousemaan?",
          "Makaa ripsisängyssä, kun joku käyttää hiustenkuivaajaa. Onko melu kova, osuuko valo silmiin?",
          "Kahden tekijän tuolit työnnetään taakse yhtä aikaa. Osuvatko ne yhteen?",
          "Avaa kaikki laatikot ja kaapinovet. Pääseekö reitillä yhä kulkemaan?",
        ] },
        { p: "Teipin siirtäminen vie minuutin. Pistorasian siirtäminen maalatussa seinässä tarkoittaa uutta käyntiä ja uutta laskua, kuten artikkelissa [salongin remontti kallistuu](lesson:sua-tiem-doi-gia). Päätä paikat, ota niistä kuvat ja anna piirros vasta sitten sähkömiehelle ja putkimiehelle." },
      ],
    },
  ],
  howTo: {
    title: "Kokeile nykyisessä salongissasi viikon ajan",
    id: "kokeile-talla-viikolla",
    after: "kokeile-yksi-paiva",
    lead: "Uutta salonkia ei tarvita.",
    supplies: ["Ruutupaperia ja lyijykynä", "Rullamitta", "Maalarinteippiä", "Paperi jokaiseen pöytään viivojen vetämistä varten"],
    steps: [
      { name: "Laske kaksi päivää", text: "Jokainen tekijä vetää viivan, kun hän nousee, ja kirjoittaa, mitä haki." },
      { name: "Muuta minuuteiksi", text: "Ota aikaa muutamasta hakukerrasta ja kerro tulos viivojen määrällä." },
      { name: "Piirrä uudestaan", text: "Mittaa huone, piirrä se mittakaavassa ja tuo kolme haetuinta tavaraa lähemmäs." },
      { name: "Teippaa ja kokeile", text: "Työskennelkää päivä uusilla paikoilla ja kirjatkaa, mikä on tiellä." },
      { name: "Laske uudestaan", text: "Vielä kaksi päivää. Pidä muutos, jos viivoja on vähemmän." },
    ],
  },
  faq: [
    { q: "Miten pienen kynsisalongin työpisteet kannattaa sijoittaa?", a: "Pidä reitti ovelta tiskille vapaana, sijoita pöydät lähelle sähköä ja käytä säilytykseen seiniä. Teippaa pöydän koko lattiaan ennen ostamista, sillä kaupassa pöytä näyttää pienemmältä." },
    { q: "Mihin ripsisänky kannattaa laittaa?", a: "Rauhallisimpaan nurkkaan, kauas ovesta, hiustenkuivaajista ja kynsien viilauksesta. Käy itse makuulle ja tarkista, osuuko kattovalo silmiin." },
    { q: "Riittääkö pöytäimuri vai tarvitaanko myös ilmanvaihtoa?", a: "Älä korvaa toista toisella. Noudata tuotteiden käyttöturvallisuustiedotteita ja työpaikkojen sääntöjä, ja kysy omasta tilastasi ilmanvaihdon ammattilaiselta." },
    { q: "Missä pesupaikan pitäisi olla?", a: "Valmiiden putkien ja viemärin lähellä se tulee yleensä halvemmaksi. Kysy putkimieheltä ennen kuin päätät, sillä vesipistettä on vaikein siirtää jälkikäteen." },
  ],
  related: ["sua-tiem-doi-gia", "tu-son-80-mau", "chon-mat-bang-mo-tiem", "them-dich-vu-moi"],
};

export default article;
