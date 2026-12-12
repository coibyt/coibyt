import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/luong-an-chia-thue-ghe/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsiteknikon-palkka-provisio-vai-vuokratuoli",
  lesson: "luong-an-chia-thue-ghe",
  category: "salon",
  title: "Kynsiteknikon palkka: kuukausipalkka, provisio vai vuokratuoli?",
  metaTitle: "Kynsiteknikon palkka: provisio vai vuokratuoli?",
  metaDescription:
    "Kynsiteknikon palkka salongin omistajan silmin: kuukausipalkka, 40 %:n provisio ja vuokratuoli vertailussa vilkkaana ja hiljaisena kuukautena, laskut mukana.",
  keyword: "kynsiteknikon palkka",
  keywords: ["provisiopalkka kauneusala", "vuokratuoli kynsistudio", "tuolivuokra kauneushoitola", "pohjapalkka ja provisio", "työntekijän palkkaaminen kynsistudioon", "vuokratuoliyrittäjä"],
  excerpt: "Sama tekijä, kaksi kuukautta ja kaksi aivan eri palkkaa. Laske jokainen malli läpi ennen kuin valitset, mikä sopii omaan salonkiisi.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-luong-an-chia-thue-ghe"),
    alt: "Piirroskuva: vasemmalla viininpunaiseen paitaan ja kullanväriseen esiliinaan pukeutunut omistaja miettii, oikealla neljä tekijää istuu jakkaroilla",
  },
  takeaways: [
    "**Kuukausipalkka:** tekijällä on turvallinen olo, mutta hiljainen kuukausi jää omistajan maksettavaksi.",
    "**Provisio:** vilkas kuukausi palkitsee, hiljainen huolettaa.",
    "**Vuokratuoli:** omistaja saa tasaista tuloa, mutta yhtenäinen laatu on vaikeampi pitää.",
    "**Pohjapalkka ja provisio:** hiljaisen ajan riski jaetaan.",
    "Laske vilkkain ja hiljaisin kuukautesi, tarkista työehtosopimus ja tee sopimus kirjallisesti.",
  ],
  intro: [
    "Kynsiteknikon palkka on yksi ensimmäisistä isoista päätöksistä, kun salongin ovet on avattu. Vaihtoehtoja on kolme: kuukausipalkka, provisio tai vuokratuoli. Väärä valinta vie rahaa, ja pahimmillaan se vie myös hyvät tekijät.",
    "Artikkeli liittyy videotuntiin ”Kuukausipalkka, provisio vai vuokratuoli?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Omistaja Hanna ja tekijä Lina ovat kuvitteellisia hahmoja, ja luvut ovat esimerkkejä. Vaihda tilalle omat lukusi ennen kuin päätät.",
  ],
  sections: [
    {
      id: "kolme-mallia",
      title: "Kuka kantaa hiljaisen kuukauden?",
      blocks: [
        { p: "Tämä kysymys erottaa mallit toisistaan parhaiten. Kuukausipalkassa riskin kantaa omistaja. Provisiossa molempien tulot laskevat, mutta tekijä huomaa sen omassa vuokranmaksussaan. Vuokratuolissa riski on lähes kokonaan tekijällä, joka vuokraa tuolin, koska vuokra maksetaan, vaikka asiakkaita olisi vähän." },
        {
          table: {
            head: ["Malli", "Mitä tekijä saa", "Hyvää", "Hankalaa"],
            rows: [
              ["Kuukausipalkka", "Esimerkiksi 2 100 € kuussa", "Turvallinen ja helppo ennakoida", "Sama kulu myös hiljaisena aikana"],
              ["Provisio", "Esimerkiksi 40 % verottomasta hinnasta", "Ahkeruus näkyy palkassa", "Palkka laskee, kun varauksia on vähän"],
              ["Vuokratuoli", "Omat asiakastulonsa, joista hän maksaa vuokran ja kulut", "Tasainen vuokratulo omistajalle", "Jokainen tekee omalla tavallaan"],
              ["Pohjapalkka + provisio", "Varma osa ja osuus jokaisesta asiakkaasta", "Riski jaetaan", "Enemmän laskettavaa"],
            ],
          },
        },
      ],
    },
    {
      id: "vilkas-ja-hiljainen",
      title: "Provisiopalkka vilkkaana ja hiljaisena kuukautena",
      blocks: [
        { p: "Videossa käynnin hinta on 48 euroa ilman arvonlisäveroa, ja Lina saa siitä 40 prosenttia eli noin 19 euroa. Suomessa yleinen arvonlisäverokanta on 25,5 prosenttia vuonna 2026, joten asiakkaan maksama hinta on noin 60 euroa." },
        { p: "Vilkkaana kuukautena Linalla käy 130 asiakasta: 130 × 19 € = 2 470 €. Se on 370 euroa enemmän kuin 2 100 euron kuukausipalkka." },
        { img: { src: img("fi/thang-dong-80-bo"), alt: "Kaavio vilkkaasta kuukaudesta, 130 asiakasta: kuukausipalkka 2 100 €, provisio 40 % 2 470 €, merkitty esimerkiksi", caption: "Vilkkaana kuukautena provisio on tekijälle parempi.", w: 900, h: 980 } },
        { p: "Hiljaisena kuukautena asiakkaita on 80: 80 × 19 € = 1 520 €. Sama tekijä, sama taito, mutta 950 euroa vähemmän kuin vilkkaana kuukautena. Silloin moni alkaa katsella muita paikkoja." },
        { img: { src: img("fi/thang-vang-40-bo"), alt: "Kaavio hiljaisesta kuukaudesta, 80 asiakasta: kuukausipalkka 2 100 €, provisio 40 % vain 1 520 €, merkitty esimerkiksi", caption: "Hiljaisena kuukautena provisio jää 580 euroa kuukausipalkasta.", w: 900, h: 980 } },
        { h3: "Missä kohdassa mallit ovat tasoissa?" },
        { p: "Jaa kuukausipalkka yhden asiakkaan provisiolla: 2 100 € ÷ 19 € on noin 110,5. Kun asiakkaita on kuussa vähintään 111, provisio tuottaa Linalle enemmän. Jos tekijäsi jäävät yleensä selvästi alle tämän, pelkkä provisio kuulostaa heistä palkan alennukselta." },
        { h3: "Sama laskelma omistajan puolelta" },
        { p: "130 asiakasta tuo 6 240 euroa ilman alv:a, ja 2 100 euron palkka on siitä noin 34 prosenttia. Kun asiakkaita on 80, tulot ovat 3 840 euroa ja sama palkka vie niistä noin 55 prosenttia. Päälle tulevat työnantajan sivukulut, vuokra ja tarvikkeet. Niiden laskemiseen on oma artikkeli: [paljonko yhdestä kynsisetistä jää](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "vuokratuoli",
      title: "Vuokratuoli: tasaista tuloa, vähemmän päätösvaltaa",
      blocks: [
        { p: "Vuokratuolissa tekijä on yrittäjä. Hän maksaa tuolista kiinteää kuukausivuokraa ja hoitaa asiakkaat ja hinnat itse. Omistajan ei tarvitse täyttää hänen kalenteriaan." },
        { img: { src: img("fi/cho-thue-ghe"), alt: "Vuokratuoli: tekijä maksaa kiinteän vuokran kuussa, asiakkaat ja hinnat tekijä hoitaa itse", caption: "Vuokra on kiinteä. Asiakkaat ja hinnat ovat tekijän omia.", w: 900, h: 980 } },
        { p: "Vastapainona jokainen tekee omalla tavallaan. Yksi korjaa irronneen kynnen ilmaiseksi, toinen laskuttaa siitä. Asiakas muistaa kuitenkin ikkunassa lukevan nimen ja moittii koko salonkia. Sopikaa siis etukäteen välineiden puhdistuksesta, aukioloajoista, tarvikkeista ja siitä, kuka vastaa reklamaatioihin." },
        { note: "Suomessa Verohallinto arvioi kokonaisuuden perusteella, onko tuolia vuokraava tekijä työntekijä vai yrittäjä. Pelkkä otsikko sopimuksessa ei ratkaise asiaa. Säännöt vaihtelevat maittain, joten kysy kirjanpitäjältä tai Verohallinnosta ennen allekirjoitusta.", kind: "warn", title: "Tarkista ennen sopimusta" },
      ],
    },
    {
      id: "pohjapalkka-ja-provisio",
      title: "Välimalli: pohjapalkka ja provisio päälle",
      blocks: [
        { p: "Moni salonki päätyy tähän. Tekijällä on varma osuus, omistaja ei kanna hiljaista kuukautta yksin, ja ahkeruus näkyy palkassa." },
        { img: { src: img("fi/luong-co-ban-cong-phan-tram"), alt: "Välimalli: pohjapalkka on varma osuus, ja provisio tulee päälle, enemmän töitä ja enemmän palkkaa", caption: "Varma osuus ja osuus, joka kasvaa työn mukana.", w: 900, h: 980 } },
        { p: "Videossa ei anneta tälle mallille lukuja. Otetaan siis oma esimerkki ja puolitetaan molemmat: pohjapalkka 1 050 euroa ja 20 prosentin provisio eli 9,50 euroa asiakkaalta." },
        {
          table: {
            head: ["Kuukausi", "Kuukausipalkka", "Provisio 40 %", "1 050 € + 20 %"],
            rows: [
              ["Vilkas, 130 asiakasta", "2 100 €", "2 470 €", "2 285 €"],
              ["Hiljainen, 80 asiakasta", "2 100 €", "1 520 €", "1 810 €"],
            ],
          },
        },
        { p: "Hiljaisena kuukautena Lina jää kuukausipalkasta 290 euroa eikä 580 euroa. Ero siis puolittuu." },
        { note: "Suomessa ei ole laissa säädettyä minimipalkkaa, vaan vähimmäispalkat tulevat työehtosopimuksista. Tarkista alasi sopimus, ennen kuin lupaat yhtään lukua. Tämän artikkelin esimerkit näyttävät vain laskutavan.", kind: "info", title: "Vähimmäispalkka" },
      ],
    },
    {
      id: "kirjallinen-sopimus",
      title: "Mitä sopimukseen kirjataan ennen ensimmäistä palkkapäivää",
      blocks: [
        { p: "Palkkariita alkaa harvoin prosentista. Useammin se alkaa asiasta, josta kukaan ei puhunut. Vastatkaa näihin paperilla:" },
        {
          ul: [
            "Lasketaanko provisio hinnaston hinnasta, alennetusta hinnasta vai verottomasta hinnasta?",
            "Kuka maksaa geelit, tipit ja viilat?",
            "Jos kynsi irtoaa ja asiakas palaa, kuka vastaa korjaukseen kuluvasta ajasta?",
            "Saako tekijä tipit kokonaan itselleen?",
            "Milloin palkka maksetaan, ja mistä tekijä näkee omat lukunsa?",
            "Kuinka ajoissa muutoksista ilmoitetaan?",
          ],
        },
        { note: "”Laskin sinulle vilkkaan ja hiljaisen kuukauden. Tässä näet, mitä saisit kummassakin. Kysy, jos jokin jäi epäselväksi, niin kirjataan sitten yhdessä ylös.”", kind: "tip", title: "Näin voit aloittaa keskustelun" },
        { p: "Reilu provisio vaatii luotettavat luvut. Maksuttomassa VaraaAissa jokainen tekijä saa oman kalenterin, kun [lisäät työntekijän](lesson:nhan-vien). [Tulot työntekijöittäin](lesson:doanh-thu-nhan-vien) kertoo, paljonko kukin otti vastaan valitulla jaksolla, ja tipit ovat erikseen. Palkan lasket silti itse oman sopimuksenne mukaan." },
      ],
    },
  ],
  howTo: {
    title: "Valitse palkkamalli viidessä vaiheessa",
    id: "valinnan-vaiheet",
    after: "pohjapalkka-ja-provisio",
    lead: "Tarvitset viime kuukausien varaukset, laskimen ja rauhallisen tunnin.",
    steps: [
      { name: "Etsi vilkkain ja hiljaisin kuukausi", text: "Laske, montako asiakasta kullakin tekijällä oli. Älä arvaa, sillä kaikki muu perustuu näihin kahteen lukuun." },
      { name: "Laske jokainen malli molemmille kuukausille", text: "Kirjoita kuukausipalkka, provisio ja välimalli rinnakkain. Lisää sarake sille, mitä salongille jää." },
      { name: "Merkitse tasapiste", text: "Jaa kuukausipalkka yhden asiakkaan provisiolla ja vertaa tulosta todellisiin asiakasmääriin." },
      { name: "Kysy kirjanpitäjältä ja tekijöiltä", text: "Kirjanpitäjä tuntee työehtosopimuksen ja sivukulut. Tekijä kertoo, onko hänelle tärkeämpää varmuus vai mahdollisuus ansaita enemmän." },
      { name: "Kirjaa ja sovi tarkistuspäivä", text: "Allekirjoittakaa sopimus ja palatkaa siihen noin kolmen kuukauden päästä oikeiden lukujen kanssa." },
    ],
  },
  faq: [
    { q: "Kuinka suuri provisio kynsiteknikolle maksetaan?", a: "Yhtä oikeaa lukua ei ole. Videossa esimerkkinä on 40 prosenttia verottomasta hinnasta. Vähennä ensin vuokra, tarvikkeet ja sivukulut ja katso, mitä salongille jää. Varmista myös, että palkka täyttää alan työehtosopimuksen." },
    { q: "Mikä palkkamalli sopii uudelle tekijälle?", a: "Uudella tekijällä on aluksi vähän asiakkaita, joten pelkkä provisio jää helposti pieneksi. Pohjapalkka antaa aikaa oppia ja kerätä asiakkaita. Kun kalenteri täyttyy, jaosta voi sopia uudelleen." },
    { q: "Onko vuokratuolissa työskentelevä yrittäjä vai työntekijä?", a: "Tarkoitus on yleensä yrittäjyys, mutta Suomessa asia arvioidaan kokonaisuuden perusteella. Merkitystä voi olla esimerkiksi sillä, kuka päättää hinnoista ja työajoista. Kysy neuvoa Verohallinnosta tai kirjanpitäjältä." },
    { q: "Miten lasken, kumpi on parempi, palkka vai provisio?", a: "Jaa kuukausipalkka yhden asiakkaan provisiolla. Esimerkissä 2 100 euroa jaettuna 19 eurolla on noin 110,5. Vähintään 111 asiakkaalla kuussa provisio on tekijälle parempi." },
    { q: "Voinko vaihtaa kuukausipalkan provisioon?", a: "Älä tee muutosta yksin tai kuukaudesta toiseen. Näytä tekijälle laskelma vilkkaasta ja hiljaisesta kuukaudesta, tarkista nykyinen sopimus ja työehtosopimus ja kysy kirjanpitäjältä, miten muutos tehdään oikein." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "tho-gioi-muon-nghi", "chia-khach-cho-tho", "doanh-thu-nhan-vien"],
};

export default article;
