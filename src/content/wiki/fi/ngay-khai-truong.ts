import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ngay-khai-truong/${name}.webp`;
const shot = (name: string) => `/wiki/ngay-khai-truong/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-avajaiset-ilman-kaaosta",
  lesson: "ngay-khai-truong",
  category: "salon",
  title: "Salongin avajaiset: 120 kutsuttua, viisi tuolia ja suunnitelma, joka pitää",
  metaTitle: "Salongin avajaiset: paljon väkeä ilman kaaosta",
  metaDescription:
    "Salongin avajaiset ilman kaaosta: laske tuolit ennen kutsuja, pyydä vieraat vain käymään, jaa varaukset kahdelle viikolle ja harjoittele. Kutsuteksti mukana.",
  keyword: "salongin avajaiset",
  keywords: ["avajaiset muistilista", "avajaiskutsu salonkiin", "kynsisalongin avajaiset", "kampaamon avajaiset ideoita", "uuden salongin avaaminen"],
  excerpt: "Hanna kutsuu 120 ihmistä, mutta viidellä tuolilla ehtii palvella 30 asiakasta päivässä. Hän muuttaa neljää asiaa: vieraat vain käyvät, palveluihin varataan aika, jokaisella on yksi tehtävä ja kaikki harjoitellaan.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-ngay-khai-truong"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä leikkaa kultaisen nauhan uuden salongin edessä, oikealla asiakas näyttää kynsiään ystävälleen",
  },
  takeaways: [
    "Kerro **tuolit ja yhden tuolin asiakkaat** keskenään ennen kutsuja. 5 × 6 on 30 asiakasta päivässä.",
    "Ensimmäisenä päivänä **tullaan vain käymään**: kakkua, kierros salongissa ja tekijät tutuiksi.",
    "Palveluun **varataan aika heti paikalla**, ja ajat jaetaan kahdelle viikolle.",
    "Anna jokaiselle **yksi tehtävä**: ovi, juomat ja esittely tai varaukset.",
    "Harjoitelkaa edellisenä päivänä kymmenen tutun kanssa ja korjatkaa se, mikä ei toimi.",
  ],
  intro: [
    "Salongin avajaiset saavat olla täynnä väkeä, ja Hanna on kutsunut satakaksikymmentä ihmistä. Edellisenä iltana hän laskee: viisi tuolia, kuusi asiakasta tuolia kohti, siis kolmekymmentä asiakasta koko päivässä. Lina kysyy silmät pyöreinä: ”Missä ne muut yhdeksänkymmentä sitten seisovat?”",
    "Tämä artikkeli kuuluu videoon ”Avajaispäivä: paljon väkeä ilman kaaosta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja luvut ovat esimerkkejä. Kutsuteksti, vierailuajat, harjoituksen muistilista ja seuraavan päivän tehtävät on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "laske-ennen-kutsuja",
      title: "Laske tämä ennen kuin lähetät kutsut",
      blocks: [
        { img: { src: shot("nam-ghe-ba-muoi-khach"), w: 900, h: 980, alt: "Videon kuva: ”5 tuolia × 6 asiakasta = 30 asiakasta”, merkitty esimerkiksi", caption: "Kutsuttuja on 120 ja aikoja 30. Muille 90:lle tarvitaan toinen suunnitelma." } },
        { p: "120 kutsussa ei ole mitään väärää. Hankaluudet alkavat, jos kaikki odottavat saavansa kynnet samana päivänä. Yhdeksänkymmentä ihmistä odottaisi, ja uudesta salongista jäisi mieleen jono. Tekijät taas kiirehtisivät juuri niitä ensimmäisiä töitä, joita kaikki katsovat." },
        { p: "Samalla laskulla näet, paljonko kahteen viikkoon mahtuu. Viiden päivän työviikolla:" },
        {
          table: {
            head: ["Aika", "Lasku", "Asiakkaita mahtuu"],
            rows: [
              ["Yksi päivä", "5 tuolia × 6 asiakasta", "30"],
              ["Yksi viikko", "30 × 5 päivää", "150"],
              ["Kaksi viikkoa", "30 × 10 päivää", "300"],
            ],
          },
        },
        { p: "Yhteen päivään 120 on aivan liikaa, mutta kahteen viikkoon he mahtuvat helposti. Laske omilla luvuillasi ja jätä pois tuolit, joilla ei ole vielä tekijää." },
      ],
    },
    {
      id: "avajaisiin-vain-kaymaan",
      title: "Muutos 1: ensimmäisenä päivänä tullaan vain käymään",
      blocks: [
        { p: "Hanna kirjoittaa kutsun uudestaan. Tule syömään kakkua, katsomaan salonkia ja tapaamaan tiimi. Palveluja ei vielä tehdä. Vieraan ei tarvitse vahtia kelloa, ja tekijät ehtivät jutella, mihin tavallisena päivänä harvoin jää aikaa." },
        { p: "Anna vieraille myös vierailuaika, muuten kaikki tulevat kahdelta. Kolme aikaa ja neljäkymmentä ihmistä kuhunkin tekee 120." },
        { note: "”Hei! Uusi salonkimme avataan lauantaina. Tervetuloa käymään kello 14 ja 16 välillä. Tarjolla on kakkua, ja voit katsella paikkoja ja tavata tiimin. Sinä päivänä emme vielä tee palveluja, mutta etsimme sinulle hyvän ajan seuraavilta kahdelta viikolta. Saat silloin käsihoidon kaupan päälle.”", kind: "tip", title: "Kutsu viestinä" },
        { p: "Henkilökohtaiset viestit vievät enemmän aikaa kuin yksi julkaisu, mutta niistä tiedät, ketkä ovat tulossa. Pyydä vieraita ottamaan ystävä mukaan. Vinkkejä siihen on artikkelissa [kiitos suosittelusta](lesson:khach-gioi-thieu-ban)." },
      ],
    },
    {
      id: "ajat-kahdelle-viikolle",
      title: "Muutos 2: palveluun varataan aika",
      blocks: [
        { img: { src: shot("dat-gio-hai-tuan"), w: 900, h: 980, alt: "Videon kuva toisesta muutoksesta: ”Palveluun varataan aika. Ajat 2 viikolle”", caption: "Ajan varaaminen on helpointa silloin, kun vieras seisoo tiskin vieressä." } },
        { p: "Vieraalla on kakkupala kädessä, ja hän ihailee peiliä. Nyt on oikea hetki kysyä, mikä päivä hänelle sopisi. Lina seisoo tiskin vieressä kalenteri auki. Vieressä on QR-koodi niille, jotka valitsevat ajan mieluummin itse." },
        { p: "Varaussivun on siis oltava valmis: palvelut, hinnat, tekijät ja [aukioloajat](lesson:gio-mo-cua). VaraaAissa toinen salonki on [toimipiste](lesson:chi-nhanh), jolla on oma kalenteri. Linkin ja QR-koodin löydät kohdasta [linkin jakaminen](lesson:chia-se-link). Tee itse yksi koevaraus ja peru se." },
        { p: "Älä täytä kaikkia 30 aikaa kahden ensimmäisen viikon aikana, sillä tiimi vasta opettelee, missä mikäkin on. Jos jokaiselta tuolilta jätetään yksi aika tyhjäksi, päivään jää 25 aikaa. Se riittää hyvin avajaisissa tehtyihin varauksiin." },
      ],
    },
    {
      id: "jokaisella-yksi-tehtava",
      title: "Muutos 3: jokaisella on yksi tehtävä",
      blocks: [
        { img: { src: shot("moi-nguoi-mot-viec"), w: 900, h: 980, alt: "Videon kuva ”Jokaisella yksi tehtävä”: Mia, vastaanotto ovella; Ella, juomat ja esittely; Lina, varaukset", caption: "Kun kysyt tehtävää, jokainen osaa vastata heti." } },
        { p: "Jos kaikki tekevät kaikkea, kukaan ei ole ovella. Hanna antaa jokaiselle yhden tehtävän. Myös valmis lause auttaa:" },
        {
          table: {
            head: ["Kuka", "Tehtävä", "Mitä sanoa"],
            rows: [
              ["Mia", "Ottaa vieraat vastaan ovella", "”Tervetuloa! Tule sisään, Ella näyttää sinulle paikat.”"],
              ["Ella", "Juomat ja esittely", "”Tässä tehdään kynnet, ja rauhallinen nurkka on ripsille.”"],
              ["Lina", "Hoitaa varaukset", "”Mikä päivä sopisi sinulle seuraavan kahden viikon aikana?”"],
              ["Hanna", "Juttelee vieraiden kanssa eikä tee muuta", "”Ihanaa, että tulit.”"],
            ],
          },
        },
        { p: "Hannan rivi on meidän lisäyksemme, ja siitä on vaikein pitää kiinni. Yrittäjä päätyy helposti tiskaamaan kuppeja. Pyydä sukulaista huolehtimaan kakusta ja astioista. Suunnittele myös tauot ja muista, että avajaispäivä on tiimille palkallista työaikaa." },
      ],
    },
    {
      id: "harjoitus",
      title: "Muutos 4: harjoitus kymmenen tutun kanssa",
      blocks: [
        { p: "Edellisenä päivänä kymmenen tuttua tulee esittämään vieraita. Sano heille suoraan, että haluat kuulla, mikä ei toimi. Tutut ovat mielellään kohteliaita, joten kysy tarkasti: missä kohdassa et tiennyt, mihin mennä?" },
        { ul: [
          "Etsi osoite puhelimella. Löytyykö ovi helposti pysäköintipaikalta tai pysäkiltä?",
          "Kymmenen ihmistä tulee yhtä aikaa. Mihin takit ja laukut laitetaan?",
          "Riittävätkö kupit, lautasliinat, vessapaperi ja roska-astiat?",
          "Skannaa QR-koodi ja varaa aika. Avautuuko juuri uuden salongin sivu?",
          "Toimivatko maksupääte, netti, musiikki ja valot?",
          "Näkeekö allergikko, mitä kakussa on?",
        ] },
        { p: "Harjoittele päivää tai paria aikaisemmin kuin Hanna, jos voit. Kuppeja ehtii ostaa illallakin, mutta puuttuva pistorasia vie enemmän aikaa." },
        { note: "Kysy jokaiselta vieraalta lupa ennen kuvaamista ja kirjaa, kuka suostui. Ovessa oleva lappu ei korvaa kysymystä. Lasten kohdalla kysy vanhemmilta.", kind: "warn", title: "Kysy ennen kuin kuvaat" },
      ],
    },
    {
      id: "paivan-paatteeksi",
      title: "Päivän päätteeksi: 85 kävijää ja 42 varausta",
      blocks: [
        { img: { src: shot("het-ngay-khai-truong"), w: 900, h: 980, alt: "Videon kuva ”Avajaisten jälkeen”: kävijöitä 85, kutsuttuja oli 120; varauksia 42 seuraaville 2 viikolle; merkitty esimerkiksi", caption: "Nämä ovat tarinan luvut. Sinun lukusi ovat toiset." } },
        { p: "Kutsutuista 120:stä tuli 85, ja heistä 42 varasi ajan. Se on melkein puolet. Luvut ovat esimerkki, eivät tavoite. Tärkeämpää on, mitä teet muilla luvuilla:" },
        { ul: [
          "42 varausta kymmenelle työpäivälle on noin 4 päivässä. Aikoja on 30, joten tyhjiä jää vielä paljon.",
          "85 miinus 42 on 43 ihmistä, jotka kävivät mutta eivät varanneet. He osaavat jo perille ja tuntevat tiimin.",
          "120 miinus 85 on 35 ihmistä, jotka eivät päässeet. Lähetä heille ystävällinen viesti.",
        ] },
        { p: "Vilkas avajaispäivä ei vielä tarkoita täyttä salonkia. Hanna jättää vararahat rauhaan ja katsoo uuden salongin [viisi lukua joka maanantai](lesson:nam-con-so-moi-tuan) erikseen." },
        { note: "”Oli ihana nähdä sinut eilen! Käsihoitolahjasi odottaa seuraavat kaksi viikkoa. Kerro, mikä päivä sopii, tai valitse aika tästä.”", kind: "tip", title: "Viesti niille, jotka kävivät mutta eivät varanneet" },
        { p: "Kirjoita vain niille, jotka ovat antaneet luvan viesteihin. Yksi viesti riittää." },
      ],
    },
  ],
  howTo: {
    title: "Kahdesta viikosta ennen avajaisia seuraavaan päivään",
    id: "avajaisten-aikataulu",
    after: "paivan-paatteeksi",
    lead: "Siirrä päiviä oman tilanteesi mukaan.",
    steps: [
      { name: "Kaksi viikkoa ennen: laske", text: "Tuolit, joilla on tekijä, × asiakkaat tuolia kohti. Kirjoita tulos vieraslistan ylälaitaan." },
      { name: "Kymmenen päivää ennen: kutsu", text: "Kolme vierailuaikaa ja selvä maininta, ettei palveluja tehdä sinä päivänä." },
      { name: "Viikkoa ennen: avaa varaussivu", text: "Palvelut, hinnat, tekijät ja aukioloajat. Tee yksi koevaraus." },
      { name: "Päivää ennen: harjoittele", text: "Kymmenen tuttua, yksi lista ongelmista ja jokaiselle ongelmalle korjaaja." },
      { name: "Seuraavana päivänä: kiitä", text: "Aloita tiimistä. Kirjoita sitten niille, jotka kävivät, ja niille, jotka eivät päässeet." },
    ],
  },
  faq: [
    { q: "Mitä salongin avajaisiin tarvitaan?", a: "Toimiva varaussivu, kutsut vierailuaikoineen, pientä syötävää ja juotavaa, yksi tehtävä jokaiselle ja harjoitus. Luvat ja ilmoitukset on hoidettava ennen avaamista. Ne riippuvat paikasta, joten kysy viranomaiselta." },
    { q: "Montako ihmistä avajaisiin kannattaa kutsua?", a: "Jos vieraat vain käyvät, mieti, moniko mahtuu sisään yhtä aikaa, ja jaa vierailuajat. Jos teette palveluja samana päivänä, älä kutsu enempää kuin tuoleilla ehditään palvella." },
    { q: "Kannattaako avajaispäivänä tehdä kynsiä?", a: "Hanna ei tee, jotta kukaan ei joudu odottamaan ja tiimi ehtii jutella. Pienissä avajaisissa voi tehdä molempia, kunhan palveluihin on varattu aika." },
    { q: "Mitä vieraille voi antaa lahjaksi?", a: "Jotain pientä, jonka saa seuraavalla käynnillä, kuten käsihoidon kahden viikon aikana. Artikkelissa [uuden salongin hinnat](lesson:gia-tiem-moi) lahjaa verrataan alennukseen." },
    { q: "Entä jos vain muutama tulee?", a: "Juttele heidän kanssaan kunnolla, kiitä jokaista ja kutsu muut toisena iltapäivänä. Seuraavien viikkojen asiakkaat ovat tärkeämpiä kuin yksi päivä." },
  ],
  related: ["gia-tiem-moi", "dat-ten-tiem", "khach-moi-khong-quay-lai", "chia-se-link"],
};

export default article;
