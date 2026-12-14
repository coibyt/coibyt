import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mot-nam-cua-chi-thu/${name}.webp`;
const shot = (name: string) => `/wiki/mot-nam-cua-chi-thu/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "vinkkeja-salonkiyrittajalle",
  lesson: "mot-nam-cua-chi-thu",
  category: "salon",
  title: "Vinkkejä salonkiyrittäjälle: neljä riviä Hannan vuodesta",
  metaTitle: "Vinkkejä salonkiyrittäjälle: neljä riviä vuodesta",
  metaDescription:
    "Vinkkejä salonkiyrittäjälle neljällä rivillä: laske ensin, puhu suoraan, kirjoita paperille ja pidä huolta itsestäsi. Mukana harjoitukset ja lukulista.",
  keyword: "vinkkejä salonkiyrittäjälle",
  keywords: ["kynsistudion pyörittäminen", "salonkiyrittäjän jaksaminen", "uuden salonkiyrittäjän muistilista", "salonkiyrittäjän muistikirja", "kauneusalan yrittäjä"],
  excerpt: "Vuosi sitten Hanna teki 12 tunnin päiviä eikä tiennyt, mihin rahat menivät. Viimeinen osa katsoo taaksepäin: kolme pelkoa, neljä riviä ja kahdeksan asiaa, joista aloittaa.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mot-nam-cua-chi-thu"),
    alt: "Piirroskuva: vasemmalla salongin nelihenkinen tiimi riemuitsee yhdessä, oikealla yrittäjä lepää rantatuolissa",
  },
  takeaways: [
    "**Ongelmia tulee yhä.** Erona on se, että tiedät, mistä aloittaa.",
    "**Laske ensin, päätä sitten**, oli kyse hinnasta, alennuksesta tai toisesta salongista.",
    "**Puhu suoraan, mutta ystävällisesti** tekijöille, asiakkaille ja yhden tähden antajalle.",
    "**Kirjoita paperille.** Hinnat, säännöt ja työnjako eivät saa olla vain sinun päässäsi.",
    "**Pidä huolta myös itsestäsi.** Kun omistaja on väsynyt, koko salonki on väsynyt.",
  ],
  intro: [
    "Vinkkejä salonkiyrittäjälle löytyy paljon, mutta moni niistä opitaan kantapään kautta. Ensin osaat tehdä kynsiä, sitten avaat salongin ja huomaat, että yrittäjän työ on aivan eri taito. Näin kävi Hannallekin. Tänään salonki suljetaan aikaisin, tiimi syö yhdessä, ja Hanna avaa muistikirjan, jota hän on pitänyt koko vuoden.",
    "Tämä artikkeli kuuluu videoon ”Hannan vuosi: neljä riviä, jotka kannattaa muistaa”. Se on VaraaAi Academyn kurssin ”Salonkiyrittäjän muistikirja” viimeinen osa. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Harjoitukset, lukulista ja ensimmäisen sivun malli on lisätty tähän, jotta voit aloittaa oman muistikirjasi.",
  ],
  sections: [
    {
      id: "vuosi-sitten",
      title: "Vuosi sitten: pitkiä päiviä eikä tietoa rahoista",
      blocks: [
        { img: { src: shot("muoi-hai-tieng-moi-ngay"), w: 900, h: 980, alt: "Videon kuva: ”Vuosi sitten, 12 tuntia päivässä”", caption: "Kaksitoista tuntia, päivästä toiseen." } },
        { p: "Kaksitoista tuntia viitenä päivänä viikossa on 60 tuntia. Silti Hanna ei osannut sanoa, paljonko salonki tuottaa. Useampi työtunti ei olisi auttanut, koska häneltä puuttuivat luvut." },
        { p: "Helpotusta toi töiden jakaminen. Artikkelissa [mitä kannattaa delegoida ensin](lesson:chu-tiem-giao-viec) Hanna säästää puolitoista tuntia päivässä, kun muut vahvistavat varaukset, tekevät tilaukset ja valmistelevat pöydät. Viidessä päivässä se on seitsemän ja puoli tuntia. Siinä ajassa ehtii laskea ja syödä päivällisenkin." },
      ],
    },
    {
      id: "kolme-pelkoa",
      title: "Kolme pelkoa ja se, mistä nyt aloitetaan",
      blocks: [
        { img: { src: shot("hoi-do-chi-so"), w: 900, h: 980, alt: "Videon kuva ”Silloin Hanna pelkäsi”: hintojen nosto, asiakkaat lähtevät; tekijä lähtee, kuka tekee työt; huono arvostelu, uneton yö", caption: "Kolme asiaa, jotka valvottivat." } },
        { p: "Hintoja pitää yhä välillä nostaa. Joku tekijä miettii lähtöä, ja huomenna voi tulla yhden tähden arvostelu. Nyt Hanna tietää, mitä tehdä ensin." },
        {
          table: {
            head: ["Pelko", "Ensimmäinen askel", "Sitten"],
            rows: [
              ["Jos nostan hintoja, asiakkaat lähtevät", "Laske, monellako asiakkaalla myynti pysyy samana", "Kerro kuukautta ennen ja anna oikea syy"],
              ["Jos tekijä lähtee, kuka tekee työt?", "Kysy, mikä häntä väsyttää, ennen kuin hän irtisanoutuu", "Lupaa se, minkä voit pitää, ja kirjoita se paperille"],
              ["Huono arvostelu", "Odota tunti ja rauhoitu", "Vastaa kolmella lauseella: anteeksi, tämän muutimme, jutellaan kahden kesken"],
            ],
          },
        },
        { p: "Ensimmäiset askeleet ovat pieniä ja ilmaisia, ja ne voi ottaa jo tänään. Pelko tuntuu kevyemmältä, kun siitä tulee tehtävä." },
      ],
    },
    {
      id: "nelja-rivia",
      title: "Neljä riviä ja jokaiseen pieni harjoitus",
      blocks: [
        { img: { src: shot("bon-dong-cuoi-so"), w: 900, h: 980, alt: "Videon kuva: Hanna avaa muistikirjansa, ”4 riviä viimeisellä sivulla”", caption: "Muistikirjan viimeinen sivu." } },
        { h3: "1. Laske ensin, päätä sitten" },
        { p: "Ennen kuin Hanna laittoi ikkunaan 50 prosentin alennusta, hän laski, että 40 euron kynsistä tulisi 3 euroa tappiota. Siihen meni kolme minuuttia. Harjoitus: valitse yksi päätös, jonka aiot tehdä tunteella, ja kirjoita sen viereen kolme asiaa. Mitä se maksaa, mitä se tuo, ja milloin tiedät tuloksen?" },
        { h3: "2. Puhu suoraan, mutta ystävällisesti" },
        { p: "Myöhästyvä asiakas, hidas tekijä, kaksi riitelevää työkaveria: kaikki nämä vaikeutuvat odottaessa. Suoraan puhuminen tarkoittaa, että sanot juuri sen asian. Ystävällisyys tarkoittaa, että puhut kahden kesken etkä kaiva esiin vanhoja. Harjoitus: kirjoita keskustelu, jota välttelet, muotoon ”Olen huomannut… Tarvitsen… Mitä sinä ajattelet?” Esimerkiksi: ”Olen huomannut, että myöhästyit tällä viikolla kolme kertaa. Tarvitsen sinut paikalle yhdeksältä. Onko jokin vaikeuttanut sitä?”" },
        { h3: "3. Kirjoita paperille" },
        { p: "Jos asia on vain sinun päässäsi, kaikkien pitää kysyä sinulta. Harjoitus: kirjaa kolmen päivän ajan jokainen kysymys, joka sinulle esitetään. Kun sama tulee toisen kerran, kirjoita myös vastaus ja kiinnitä se tiskin taakse. Hintojen, kestojen ja varausten pitää näkyä myös asiakkaille, esimerkiksi VaraaAin [hinnastossa](lesson:bang-gia) ja [kalenterissa](lesson:lich-hen)." },
        { h3: "4. Pidä huolta myös itsestäsi" },
        { p: "Lepokin on työtä. Väsynyt omistaja tiuskii tiimille, lupaa liikaa ja allekirjoittaa papereita lukematta niitä. Harjoitus: merkitse kalenteriin yksi vapaa iltapäivä kahden seuraavan viikon aikana ja kerro tiimille, keneltä silloin kysytään. Jos väsymys tai huono uni on jatkunut pitkään, puhu läheiselle ja ota yhteyttä terveysasemalle tai työterveyteen. Sitä muistikirja ei korjaa." },
      ],
    },
    {
      id: "mista-aloittaa",
      title: "Mikä takkuaa? Kahdeksan osaa, joista aloittaa",
      blocks: [
        { p: "Viisikymmentä osaa on paljon. Etsi rivi, joka kuulostaa sinun salongiltasi, tee keskimmäisen sarakkeen asia tällä viikolla ja lue sitten artikkeli." },
        {
          table: {
            head: ["Tilanne", "Tee tämä ensin", "Lue"],
            rows: [
              ["Kaikki haluavat vain sinut", "Kirjoita jokaisen tekijän nimi ja vahvuus", "[Kaikki haluavat omistajan tuoliin](lesson:khach-chi-chon-chu-tiem)"],
              ["Kiire, mutta mitään ei jää", "Vähennä yksistä kynsistä kaikki kulut", "[Paljonko jää omistajalle](lesson:loi-nhuan-mot-bo-mong)"],
              ["Samat hinnat vuodesta toiseen", "Laske, monellako käynnillä myynti pysyy samana", "[Hinnan nosto](lesson:tang-gia-lam-nail)"],
              ["Varaukset hukkuvat viesteihin", "Laske viikon ajan menetetyt asiakkaat", "[Ajanvaraus viesteillä](lesson:mat-khach-vi-dat-lich-tin-nhan)"],
              ["Uudet asiakkaat eivät palaa", "Ehdota seuraavaa aikaa maksun yhteydessä", "[Miksi uusi asiakas ei palaa](lesson:khach-moi-khong-quay-lai)"],
              ["Hyvä tekijä haluaa lähteä", "Kysy, mikä häntä väsyttää eniten", "[Hyvän tekijän pitäminen](lesson:tho-gioi-muon-nghi)"],
              ["Hiljainen kuukausi pelottaa", "Laske yhden kuukauden kiinteät kulut", "[Vilkas ja hiljainen kuukausi](lesson:thang-dong-thang-vang)"],
              ["Et tiedä, miten salongilla menee", "Kirjaa maanantaina viisi lukua", "[Viisi lukua joka viikko](lesson:nam-con-so-moi-tuan)"],
            ],
          },
        },
        { p: "Valitse yksi asia kuukaudessa. Jos muutat kahdeksan asiaa kerralla, et tiedä, mikä niistä auttoi, ja tiimikin uupuu." },
      ],
    },
    {
      id: "ensimmainen-sivu",
      title: "”Lasketaan ensin” ja sinun ensimmäinen sivusi",
      blocks: [
        { img: { src: shot("de-chi-tinh-da"), w: 900, h: 980, alt: "Videon kuva: Lina sanoo ”Ensi vuonna toinen salonki!” ja Hanna vastaa ”Lasketaan ensin.”", caption: "Vastaus, jonka oppimiseen meni vuosi." } },
        { p: "Lina nostaa maljan toiselle salongille. Hanna nauraa: ”Lasketaan ensin.” Vuosi sitten hän olisi ehkä suostunut innoissaan tai kieltäytynyt pelosta. Nyt hänellä on [neljä kysymystä toisesta salongista](lesson:mo-tiem-thu-hai) ja suunnitelma." },
        { p: "Entä sinun muistikirjasi? Mikä tahansa vihko kelpaa. Pidä ensimmäinen sivu lyhyenä:" },
        { ul: ["Päivä: …", "Salongissani toimii hyvin: …", "Tämä valvottaa minua: …", "Luku, jota en vielä tiedä: …", "Ensimmäinen asia, jonka teen tällä viikolla: …", "Seuraava vapaapäiväni: …"] },
        { p: "Avaa sama sivu vuoden päästä. Osa asioista on paremmin, osa ennallaan, ja vanha huoli on voinut jo unohtua. Kiitos, että olit Hannan mukana viisikymmentä osaa." },
      ],
    },
  ],
  howTo: {
    title: "Katso omaa vuottasi taaksepäin yhdessä illassa",
    id: "katso-taaksepain",
    after: "ensimmainen-sivu",
    lead: "Tee tämä ensin yksin ja sitten tiimin kanssa. Ruoka auttaa.",
    steps: [
      { name: "Kirjoita viime vuoden kolme pelkoa", text: "Mitkä ovat poissa, mitkä vielä mukana? Merkitse, mikä auttoi." },
      { name: "Katso viittä lukua", text: "Käynnit, myynti, seuraavat varaukset, tyhjät tunnit ja peruutukset. Jos jokin puuttuu, ala laskea sitä." },
      { name: "Kysy tiimiltä kaksi asiaa", text: "Mikä väsytti eniten tänä vuonna? Mitä haluat oppia ensi vuonna? Kuuntele ja kirjaa vastaukset." },
      { name: "Valitse yksi asia ensi kuulle", text: "Vain yksi. Kuka tekee, mihin mennessä, ja mistä tiedätte, että se on valmis?" },
      { name: "Varaa omat vapaasi", text: "Merkitse ne kalenteriin ennen kuin se täyttyy. Kirjoita viereen, kuka silloin vastaa salongista." },
    ],
  },
  faq: [
    { q: "Mitä uuden salonkiyrittäjän kannattaa opetella ensin?", a: "Laskemaan, paljonko yksistä kynsistä jää kaikkien kulujen jälkeen. Hinnat, palkat ja alennukset perustuvat siihen. Sen jälkeen kannattaa koota varaukset yhteen paikkaan." },
    { q: "Miten salonkiyrittäjä jaksaa?", a: "Listaa päivän työt ja anna muille ne, jotka toistuvat ja joissa virheen voi korjata. Merkitse vapaat kalenteriin ajoissa. Jos uupumus ei mene ohi, ota yhteyttä terveydenhuoltoon." },
    { q: "Mistä osasta kurssi kannattaa aloittaa?", a: "Ensimmäisestä, jos sinulla on aikaa. Jos jokin asia on kiireinen, valitse tämän artikkelin taulukosta rivi, joka muistuttaa omaa tilannettasi." },
    { q: "Onko Hanna oikea henkilö?", a: "Ei ole. Hanna, Lina, Mia ja Ella ovat keksittyjä hahmoja ja summat esimerkkejä. Käytä omia lukujasi ennen kuin päätät mitään." },
  ],
  related: ["nam-con-so-moi-tuan", "chu-tiem-giao-viec", "nghi-mot-tuan-tiem-van-chay", "tach-tien-tiem-tien-nha"],
};

export default article;
