import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/combo-van-co-loi/${name}.webp`;
const shot = (name: string) => `/wiki/combo-van-co-loi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-palvelupaketti-hinta-ja-kate",
  lesson: "combo-van-co-loi",
  category: "marketing",
  title: "Salongin palvelupaketti, josta jää rahaa: paljonko hinnasta voi antaa pois?",
  metaTitle: "Salongin palvelupaketti: paljonko voi antaa pois?",
  metaDescription:
    "Salongin palvelupaketti laskettuna: 20 prosentin alennuksen jälkeen 27 eurosta jää 10, viiden euron alennuksen jälkeen 22. Mukana kaava ja kuukausitarkistus.",
  keyword: "salongin palvelupaketti",
  keywords: ["palvelupaketin hinnoittelu", "föönaus ja geelilakkaus yhdessä", "kampaamon tarjous", "hiljaisten aikojen tarjous", "alennuksen laskeminen salongissa"],
  excerpt: "Mia antaisi föönauksesta ja geelilakkauksesta 20 prosentin alennuksen. Hanna laskee ensin ja tekee paketin, josta hyötyvät asiakas ja salonki.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-combo-van-co-loi"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä laskee laskimella, oikealla kaksi tekijää nauraa yhdessä maitoteen äärellä",
  },
  takeaways: [
    "Esimerkissä 20 prosentin alennus vie **yli puolet siitä, mitä salongille jää**: 27 eurosta tulee 10.",
    "Laske alennus **siitä, mitä jää yli**, älä prosentteina hinnasta.",
    "Yhdistä palvelut, jotka kaksi tekijää voi tehdä **samaan aikaan**.",
    "Myy pakettia vain **hiljaisina aikoina**.",
    "Laske uudelleen joka kuukausi. Jos paketista ei jää mitään, lopeta se.",
  ],
  intro: [
    "Salongin palvelupaketti syntyy usein niin, että kaksi hintaa lasketaan yhteen ja summasta otetaan kaksikymmentä prosenttia pois. Miallakin on tämä mielessä: ”Föönaus ja geelilakka yhdessä, kaksikymmentä prosenttia halvemmalla!” Hanna pitää ideasta. Hän haluaa vain laskea ensin.",
    "Tämä artikkeli kuuluu videoon ”Föönaus ja geelilakkaus yhdessä: paljonko voi alentaa?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja luvut ovat verottomia esimerkkejä. Kaava, tuolitunnin laskelma, verolliset hinnat ja kuukausitarkistus on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "erikseen-myytyna",
      title: "Paljonko salongille jää normaalihinnoilla?",
      blocks: [
        { img: { src: shot("bang-gia-tung-mon"), w: 900, h: 980, alt: "Videon kuva ”Erikseen myytynä”: pesu ja föönaus 45 min 40 €, geelilakkaus 40 min 45 €, yhteensä 85 € ilman arvonlisäveroa, merkitty esimerkiksi", caption: "Aloita normaalihinnoista, joista ei ole vielä vähennetty mitään." } },
        { p: "Pesu ja föönaus maksaa 40 euroa ja geelilakkaus 45 euroa, yhteensä 85 euroa. Palvelujen kulut ovat yhteensä 58 euroa: aineet, työ ja osuus vuokrasta. Salongille jää siis 27 euroa." },
        { p: "Vain näistä 27 eurosta voit antaa jotain pois. 58 euroa on maksettava joka tapauksessa, maksoi asiakas mitä tahansa. Jos et vielä tiedä omia kulujasi, laske ne ensin. Ohjeet ovat artikkeleissa [uuden salongin hinnat](lesson:gia-tiem-moi) ja [mitä kynsistä jää omistajalle](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "kaksikymmenta-prosenttia",
      title: "20 prosenttia pois: asiakas säästää viidesosan, salonki menettää yli puolet",
      blocks: [
        { img: { src: shot("tiem-con-lai-so-sanh"), w: 900, h: 980, alt: "Videon kuva ”Salongille jää”: erikseen myytynä 27 €, 20 prosentin alennuksella vain 10 €, merkitty esimerkiksi", caption: "Työ on sama, mutta salongin osuus kutistuu." } },
        { p: "Kaksikymmentä prosenttia 85 eurosta on 17 euroa. Asiakas maksaa 68 euroa, kulut ovat edelleen 58 euroa ja yli jää 10 euroa. Koko 17 euron alennus otettiin salongin 27 eurosta." },
        { p: "Tässä kolme vaihtoehtoa rinnakkain. Viimeinen sarake kertoo, montako kertaa paketti pitää myydä, jotta jäisi 270 euroa eli saman verran kuin kymmenestä normaalihintaisesta käynnistä:" },
        {
          table: {
            head: ["Tarjous", "Asiakas maksaa", "Salongille jää", "Myyntejä 270 euroon"],
            rows: [
              ["Erikseen myytynä", "85 €", "27 €", "10"],
              ["Paketti, 5 € pois", "80 €", "22 €", "13"],
              ["Paketti, 20 % pois", "68 €", "10 €", "27"],
            ],
          },
        },
        { p: "Seitsemäntoista asiakasta lisää, ja rahaa jää saman verran. Jos mielessäsi on vielä suurempi alennus, lue ensin [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi)." },
      ],
    },
    {
      id: "alennus-siita-mita-jaa",
      title: "1. Anna alennus siitä, mitä jää yli",
      blocks: [
        { img: { src: shot("combo-bot-tu-phan-con-lai"), w: 900, h: 980, alt: "Videon kuva ”Alennus siitä, mitä jää”: yhdessä 80 €, salongille jää 22 €", caption: "Viisi euroa pois, ja hinta on tasaluku." } },
        { p: "Hanna katsoo 27 euroa ja miettii, paljonko siitä pitää vähintään jäädä. Hän antaa viisi euroa pois. Paketti maksaa 80 euroa, ja salongille jää 22 euroa." },
        { p: "Sama onnistuu yhdellä laskulla: **suurin mahdollinen alennus = hinnat − kulut − summa, jonka haluat pitää**. Jos haluat pitää vähintään 20 euroa, lasku on 85 − 58 − 20 = 7 euroa. Enempää ei kannata antaa." },
        { p: "Suomessa kuluttajalle näytettävän hinnan pitää sisältää arvonlisävero, jonka yleinen verokanta on 25,5 prosenttia vuonna 2026. Esimerkin hinnat olisivat silloin hinnastossa:" },
        {
          table: {
            head: ["", "Veroton hinta", "Verollinen hinta"],
            rows: [
              ["Erikseen myytynä", "85 €", "85 × 1,255 = noin 106,68 €"],
              ["Paketti", "80 €", "80 × 1,255 = 100,40 €"],
              ["Asiakas säästää", "5 €", "Noin 6,28 €"],
            ],
          },
        },
        { p: "Mainosta euroja, älä prosentteja. ”Föönaus ja geelilakkaus yhdessä 100 euroa” on helppo muistaa. Tasahinnasta 100 euroa veroton osuus on noin 79,68 euroa, joten salongille jää noin 21,68 euroa." },
      ],
    },
    {
      id: "samaan-aikaan",
      title: "2. Yhdistä palvelut, jotka voi tehdä samaan aikaan",
      blocks: [
        { p: "Peräkkäin tehtyinä palvelut kestävät 45 + 40 = 85 minuuttia. Kun kampaaja hoitaa hiukset ja kynsiteknikko kädet yhtä aikaa, tuoli vapautuu aiemmin. Oletetaan, että teiltä menee yhdessä 50 minuuttia:" },
        {
          table: {
            head: ["Tapa", "Aika", "Salongille jää", "Tuolituntia kohti"],
            rows: [
              ["Peräkkäin", "85 min", "27 €", "Noin 19 €"],
              ["Paketti, yhtä aikaa", "50 min", "22 €", "Noin 26 €"],
            ],
          },
        },
        { p: "Paketti on halvempi, mutta tuolitunnista jää silti enemmän, jos tuoliin tulee heti seuraava asiakas. Palkkakulut eivät pienene, koska kaksi ihmistä tekee edelleen oman työnsä." },
        { p: "Sopikaa järjestyksestä. Hiustenkuivaaja voi puhaltaa hiuksia ja pölyä kovettumattomaan geeliin. Aiheesta on lisää artikkelissa [hiukset ja kynnet samalla käynnillä](lesson:lam-toc-va-mong-cung-buoi). Jos sama tekijä tekee molemmat palvelut, aikaa ei juuri säästy. Anna silloin pienempi alennus." },
      ],
    },
    {
      id: "hiljaiset-ajat",
      title: "3. ja 4. Hiljaiset ajat ja tarkistus joka kuukausi",
      blocks: [
        { img: { src: shot("ban-vao-gio-vang"), w: 900, h: 980, alt: "Videon kuva ”Vain hiljaisina aikoina”: tiistaista torstaihin ennen kello 15", caption: "Täysi lauantai ei tarvitse pakettia." } },
        { p: "Tyhjänä keskiviikkoaamuna 22 euroa on parempi kuin ei mitään. Lauantai-iltapäivänä samasta tuolista olisi maksettu täysi hinta, joten paketti maksaisi sinulle 5 euroa. Hanna myy sitä tiistaista torstaihin ennen kello kolmea. Katso omasta kalenteristasi, mitkä ajat jäävät teillä tyhjiksi." },
        { p: "VaraaAissa voit lisätä paketin omaksi rivikseen [palveluihin](lesson:dich-vu) ja antaa sille oman hinnan ja keston. Kirjoita aika nimeen: ”Föönaus + geelilakkaus, ti–to ennen klo 15”." },
        { p: "Käy kuun lopussa läpi neljä kysymystä. Oletetaan, että paketteja myytiin 20:" },
        {
          table: {
            head: ["Kysymys", "Esimerkki", "Mitä teet"],
            rows: [
              ["Paljonko paketeista jäi?", "20 × 22 = 440 €", "Kirjaa luku seuraavaa kuuta varten"],
              ["Kuka olisi ostanut molemmat muutenkin?", "8 asiakasta, eli 8 × 5 = 40 € annettiin turhaan pois", "Jos heitä on suurin osa, paketista ei ole hyötyä"],
              ["Ovatko kulut nousseet?", "Aineet 2 € kalliimpia, jää 20 €", "Muuta hintaa tai yhdistelmää"],
              ["Myytiinkö sitä vilkkaina aikoina?", "5 pakettia lauantai-iltapäivänä", "Muistuta tiimiä ajoista"],
            ],
          },
        },
        { note: "”Huomiselle olisi tarjolla paketti: föönaus ja geelilakkaus yhteensä satasella. Ne tehdään yhtä aikaa, joten selviät nopeammin. Sopiiko kello kymmenen vai yksi?”", kind: "tip", title: "Näin vastaanotto voi tarjota pakettia" },
        { p: "Jos asiakas haluaa vain toisen palvelun, se on ihan yhtä hyvä. Lue myös, miten [lisäpalvelua tarjotaan painostamatta](lesson:moi-them-dich-vu)." },
      ],
    },
  ],
  howTo: {
    title: "Tee kannattava paketti 20 minuutissa",
    id: "tee-paketti",
    after: "hiljaiset-ajat",
    lead: "Tarvitset paperia, laskimen ja hinnastosi.",
    steps: [
      { name: "Valitse kaksi palvelua", text: "Ota kaksi, jotka asiakkaat haluavat usein yhdessä ja jotka kaksi tekijää voi tehdä yhtä aikaa." },
      { name: "Laske hinnat ja kulut yhteen", text: "Vähennä kulut hinnoista. Esimerkissä 85 miinus 58 on 27 euroa." },
      { name: "Päätä, mitä pidät", text: "Kirjoita, paljonko salongille pitää vähintään jäädä. Vain loput voit antaa asiakkaalle." },
      { name: "Valitse ajat", text: "Katso kalenterista neljä viime viikkoa ja etsi ajat, jotka jäävät tyhjiksi." },
      { name: "Sovi tarkistuspäivä", text: "Merkitse kalenteriin yksi päivä kuun loppuun. Silloin jatkat, muutat tai lopetat." },
    ],
  },
  faq: [
    { q: "Kuinka suuri alennus paketissa kannattaa antaa?", a: "Laske euroissa. Vähennä hinnoista kulut ja summa, jonka haluat pitää. Esimerkissä Hanna antaa 5 euroa pois 85 eurosta eli noin 6 prosenttia." },
    { q: "Miksi 20 prosentin alennus vie yli puolet salongin osuudesta?", a: "Kulut eivät pienene hinnan mukana. Asiakas säästää 17 euroa, ja koko summa otetaan niistä 27 eurosta, jotka olisivat jääneet salongille." },
    { q: "Mitkä palvelut sopivat samaan pakettiin?", a: "Palvelut, jotka kaksi tekijää voi tehdä yhtä aikaa, esimerkiksi föönaus ja käsien geelilakkaus. Asiakas istuu lyhyemmän ajan ja tuoli vapautuu aiemmin." },
    { q: "Kannattaako pakettia myydä viikonloppuna?", a: "Vain jos viikonloput ovat teillä hiljaisia. Paketin tehtävä on täyttää tyhjiä tuoleja. Täysinä päivinä annat alennusta niille, jotka tulisivat muutenkin." },
  ],
  related: ["giam-gia-50-co-loi", "moi-them-dich-vu", "gia-tiem-moi", "lam-toc-va-mong-cung-buoi"],
};

export default article;
