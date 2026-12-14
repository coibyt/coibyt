import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/quang-cao-500-nghin/${name}.webp`;
const shot = (name: string) => `/wiki/quang-cao-500-nghin/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsisalongin-mainonta",
  lesson: "quang-cao-500-nghin",
  category: "marketing",
  title: "Kynsisalongin mainonta 60 eurolla: kolme virhettä ja yhden uuden asiakkaan hinta",
  metaTitle: "Kynsisalongin mainonta: mitä uusi asiakas maksaa?",
  metaDescription:
    "Kynsisalongin mainonta voi tuoda 200 tykkäystä eikä yhtään varausta. Korjaa kolme virhettä, käytä valmista mainostekstiä ja laske uuden asiakkaan hinta.",
  keyword: "kynsisalongin mainonta",
  keywords: ["Facebook-mainonta kauneushoitolalle", "uuden asiakkaan hankintahinta", "mainos ei tuo asiakkaita", "paikallinen mainonta salongille", "mainosteksti kynsisalongille"],
  excerpt: "Ensimmäiset 60 euroa toivat 200 tykkäystä mutta eivät yhtään asiakasta. Rajaa alue, mainosta yhtä palvelua, näytä vapaat ajat ja jaa mainosraha tulleilla asiakkailla.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-quang-cao-500-nghin"),
    alt: "Piirroskuva kynsisalongin omistajasta: vasemmalla hän on järkyttynyt, oikealla hän katsoo mainostaan puhelimesta",
  },
  takeaways: [
    "Laske **salonkiin tulleet asiakkaat**, älä tykkäyksiä.",
    "Mainosta **lähellä salonkia**. Videon esimerkki on viisi kilometriä.",
    "Yhdessä mainoksessa on **yksi palvelu ja yksi hinta**.",
    "Yhdellä painalluksella näkyvät **vapaat ajat**.",
    "Jaa mainosraha tulleilla asiakkailla. Esimerkki: 60 € jaettuna kuudella on **10 € asiakkaalta**.",
  ],
  intro: [
    "Kynsisalongin mainonta voi näyttää onnistuneelta, vaikka kassaan ei tule mitään. Hanna käyttää ensimmäiseen mainokseensa 60 euroa. Kolmen päivän päästä hänellä on 200 tykkäystä. Kalenterissa ei ole yhtään uutta varausta, eikä tykkäyksillä makseta vuokraa.",
    "Tämä artikkeli kuuluu videoon ”60 euroa mainontaan: montako asiakasta sillä saa?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna on keksitty hahmo, ja kaikki luvut ovat laskuesimerkkejä. Ne eivät lupaa mitään sinun tuloksistasi. Mainosteksti ja tarkistuslista on lisätty tähän.",
  ],
  sections: [
    {
      id: "tykkayksia-ilman-varauksia",
      title: "200 tykkäystä, 0 varausta",
      blocks: [
        { img: { src: shot("200-luot-thich-0-lich-hen"), w: 900, h: 980, alt: "Videon kuva: 200 tykkäystä, 0 varausta, merkitty esimerkiksi", caption: "Iso luku ei ole vielä asiakas." } },
        { p: "Kuvasta tykätään, koska se on kaunis. Tykkääjä voi asua kahden tunnin päässä tai olla itsekin kynsiteknikko. Mainos ei pyytänyt ketään käymään." },
        { p: "Päätä ennen maksamista, millä luvulla arvioit mainosta: **montako uutta asiakasta tuli salonkiin sen ansiosta**. Kysy jokaiselta uudelta, mistä hän löysi teidät, ja kirjaa vastaus. Paperi tiskillä riittää." },
      ],
    },
    {
      id: "kolme-virhetta",
      title: "Kolme virhettä ja korjaukset",
      blocks: [
        { h3: "Liian laaja alue" },
        { p: "Tunnin matkan päästä ei tulla kynsien takia, vaikka kuva olisi kuinka hieno. Hanna rajaa alueen viiteen kilometriin salongista." },
        { img: { src: shot("quanh-tiem-5km"), w: 900, h: 980, alt: "Videon kuva ”Liian laaja alue”, korjattu viiteen kilometriin salongista", caption: "Rajaa alue salongin ympärille." } },
        { p: "Viisi kilometriä on esimerkki. Kaupungin keskustassa voi riittää kaksi, maaseudulla viisitoistakin on lyhyt matka. Katso, missä kymmenen vakioasiakastasi asuu, ja rajaa alue sen mukaan." },
        { h3: "Liikaa asioita kerralla" },
        { p: "Geeliä, pidennyksiä, jalkahoitoja, ripsiä ja tiistain alennus samassa kuvassa: sitä kukaan ei ehdi lukea. Valitse yksi palvelu ja yksi hinta. Sen pitää olla työ, jonka osaatte hyvin, johon on vapaita aikoja ja josta jää jotain. Jos mietit isoa alennusta, lue ensin [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi)." },
        { h3: "Ei paikkaa, mistä painaa" },
        { p: "Jos ainoa tapa varata on viesti, asiakas odottaa vastausta, kun sinulla on kädet kiinni työssä. Sillä välin hän varaa muualta. Ohjaa mainos sivulle, jossa vapaat ajat näkyvät. VaraaAista saat ilmaisen [varauslinkin](lesson:chia-se-link), jonka voit laittaa mainoksen kohteeksi. Se ottaa varauksia myös yhdeltätoista illalla." },
        {
          table: {
            head: ["", "Ensimmäinen mainos", "Toinen mainos"],
            rows: [
              ["Alue", "Aivan liian laaja", "5 km salongista"],
              ["Sisältö", "Monta palvelua", "Yksi palvelu, yksi hinta"],
              ["Painalluksen jälkeen", "Ei mitään varattavaa", "Vapaat ajat, varaus heti"],
              ["Esimerkkitulos", "200 tykkäystä, 0 varausta", "20 kyselyä, 8 varausta, 6 asiakasta"],
            ],
          },
        },
      ],
    },
    {
      id: "uuden-asiakkaan-hinta",
      title: "Laske, mitä yksi uusi asiakas maksaa",
      blocks: [
        { p: "Hanna käyttää toiset 60 euroa viiden päivän aikana. Kaksikymmentä kysyy, kahdeksan varaa ja kuusi tulee." },
        { img: { src: shot("chay-lai-500-nghin"), w: 900, h: 980, alt: "Videon kuva ”Uudestaan 60 eurolla”: mainosraha 60 € viidessä päivässä, 20 kysyi, 8 varasi, 6 tuli ja maksoi, esimerkki", caption: "Kahdestakymmenestä kyselystä kuuteen asiakkaaseen." } },
        {
          ul: [
            "**20 kysyi, 8 varasi.** Kaksitoista jäi pois. Vastasitteko hitaasti, oliko hinta epäselvä vai puuttuiko sopiva aika?",
            "**8 varasi, 6 tuli.** Kaksi jätti tulematta. Muistuta päivää ennen. Jos tätä tapahtuu usein, lue artikkeli [ennakkomaksusta](lesson:dat-coc-giu-lich).",
          ],
        },
        { img: { src: shot("83-nghin-mot-khach"), w: 900, h: 980, alt: "Videon kuva: 60 € jaettuna 6 asiakkaalla on 10 € asiakkaalta, esimerkki", caption: "60 euroa jaettuna kuudella." } },
        { p: "Kun 60 euroa jaetaan kuudella, yksi uusi asiakas maksaa 10 euroa. Jos lasket mukaan epäonnistuneen ensimmäisen mainoksen, 120 euroa jaettuna kuudella on 20 euroa. Kirjaa sekin." },
        { p: "Onko 10 euroa paljon? Vertaa sitä siihen, mitä sinulle jää. Osassa [paljonko omistajalle jää yksistä kynsistä](lesson:loi-nhuan-mot-bo-mong) 60 euron kynsistä jäi esimerkissä 5 euroa." },
        {
          table: {
            head: ["Asiakkaan käynnit", "Omistajalle jää yhteensä", "Kun mainos (10 €) vähennetään"],
            rows: [
              ["1", "5 €", "5 € miinuksella"],
              ["2", "10 €", "Nollassa"],
              ["3", "15 €", "5 € plussalla"],
            ],
          },
        },
        { note: "Esimerkin 5 eurossa on jo huomioitu pieni osuus ohjelmista ja mainonnasta, joten taulukko on tarkoituksella tiukka. Laita tilalle omat lukusi. Laskutapa on sama.", kind: "info", title: "Käytä omia lukujasi" },
      ],
    },
    {
      id: "tulevatko-uudestaan",
      title: "Tärkeintä on, tulevatko nuo kuusi uudestaan",
      blocks: [
        { p: "Taulukosta näkee, että yhden kerran käyvä asiakas jää tappiolle. Kolmannella käynnillä mainos on jo maksettu, eikä toisesta tai kolmannesta käynnistä tarvinnut maksaa mainosrahaa. Pidä siis ensin huolta näistä kuudesta." },
        { p: "Tarjoa seuraavaa aikaa maksun yhteydessä, kirjaa toiveet ja kysy kuulumisia kolmen päivän päästä. Nämä tavat ovat osasta [miksi uusi asiakas ei palaa](lesson:khach-moi-khong-quay-lai). VaraaAin [asiakasluettelossa](lesson:khach-hang) voit kirjoittaa sisäiseen muistiinpanoon ”löysi meidät joulukuun mainoksesta” ja katsoa kahden kuukauden päästä, kuka käy yhä." },
        { p: "Jos uudet asiakkaat eivät palaa, mainonnan voi hyvin keskeyttää hetkeksi. [Arvostelujen pyytäminen](lesson:xin-khach-danh-gia) ja [kiitos ystävän suosittelusta](lesson:khach-gioi-thieu-ban) maksavat paljon vähemmän." },
      ],
    },
    {
      id: "mainosteksti",
      title: "Lyhyt mainosteksti, jota voit muokata",
      blocks: [
        { p: "Valitse yksi aito kuva omasta työstäsi. Älä peitä sitä tekstillä. Kirjoita alle:" },
        { note: "”Yksivärinen geelilakkaus, (hintasi). Noin 60 minuuttia, osoitteessa (katusi). Tällä viikolla on vielä muutama vapaa iltapäiväaika. Katso ajat ja varaa tästä.”", kind: "tip", title: "Teksti, jonka voit kopioida" },
        { p: "Mainoksen hinnan pitää olla sama kuin kassalla. Kerro siis lisämaksut, kuten vanhan geelin poisto tai kuviot. Jätä ”kaupungin paras” pois, ellet pysty osoittamaan sitä." },
      ],
    },
  ],
  howTo: {
    title: "Ennen kuin julkaiset mainoksen",
    id: "ennen-julkaisua",
    after: "mainosteksti",
    steps: [
      { name: "Päätä summa, jonka voit menettää", text: "Ensimmäinen mainos on harjoitus. Aseta kokonaisbudjetti ja päättymispäivä, ettei mainos jää pyörimään." },
      { name: "Rajaa alue", text: "Katso, missä vakioasiakkaasi asuvat. Videossa alue on 5 kilometriä." },
      { name: "Valitse yksi palvelu ja yksi hinta", text: "Ota työ, jonka osaatte hyvin ja johon on tällä viikolla vapaita aikoja." },
      { name: "Kokeile linkkiä", text: "Avaa se omalla puhelimellasi ja etene kuin asiakas viimeiseen vaiheeseen asti." },
      { name: "Kirjaa neljä lukua", text: "Käytetty raha, kysyneet, varanneet ja tulleet. Jaa lopuksi raha tulleiden määrällä." },
    ],
  },
  faq: [
    { q: "Paljonko ensimmäiseen mainokseen kannattaa käyttää?", a: "Yhtä oikeaa summaa ei ole. Videossa se on 60 euroa. Valitse summa, jonka menettäminen ei haittaa, pidä mainos päällä muutama päivä ja katso tulos ennen jatkoa." },
    { q: "Miksi mainos saa tykkäyksiä mutta ei varauksia?", a: "Tarkista ensin videon kolme virhettä: alue on liian laaja, mainoksessa on liikaa asioita tai siitä ei pääse varaamaan aikaa." },
    { q: "Mitä uusi asiakas saa maksaa?", a: "Se riippuu siitä, paljonko sinulle jää yhdestä käynnistä ja kuinka usein asiakas palaa. Esimerkissä asiakas maksaa 10 euroa ja käynnistä jää 5 euroa, joten mainos on kuitattu kahdella käynnillä." },
    { q: "Saanko minäkin 60 eurolla kuusi asiakasta?", a: "Et välttämättä. Kuusi on videon esimerkki. Tulokseen vaikuttavat alue, hinta, kuva, vuodenaika ja vapaat ajat. Siksi omat luvut kannattaa kirjata." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "khach-moi-khong-quay-lai", "chia-se-link", "khach-gioi-thieu-ban"],
};

export default article;
