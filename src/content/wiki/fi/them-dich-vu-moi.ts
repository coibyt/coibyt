import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/them-dich-vu-moi/${name}.webp`;
const shot = (name: string) => `/wiki/them-dich-vu-moi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "uusi-palvelu-salonkiin",
  lesson: "them-dich-vu-moi",
  category: "salon",
  title: "Uusi palvelu salonkiin: neljä kysymystä ennen kuin ostat välineitä",
  metaTitle: "Uusi palvelu salonkiin: näin valitset oikean",
  metaDescription:
    "Uusi palvelu salonkiin, ripset, kulmat vai jotain muuta? Laske, mitä asiakkaat kysyvät ja milloin rahat tulevat takaisin. Mukana esimerkkilaskelma.",
  keyword: "uusi palvelu salonkiin",
  keywords: ["mitä palveluja kynsistudioon", "ripsienpidennykset kynsisalonkiin", "hoitopalvelun kannattavuus", "palveluvalikoiman laajentaminen", "kauneushoitolan uudet palvelut"],
  excerpt: "Kolmella tekijällä on kolme ideaa: ripset, kulmat ja hiustenpesu. Hanna kysyy jokaisesta samat neljä asiaa, laskee kaksi viikkoa ja valitsee vasta sitten.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-them-dich-vu-moi"),
    alt: "Piirroskuva kynsisalongista: vasemmalla kaksi tekijää nauraa yhdessä, oikealla uusi tekijä tekee asiakkaan kynsiä",
  },
  takeaways: [
    "Kysy jokaisesta ideasta **samat neljä asiaa**: kysytäänkö sitä, kuka osaa, mitä se maksaa, onko tilaa?",
    "**Laske kahden viikon ajan**, moniko asiakas kysyy palvelua itse.",
    "Jaa aloituskulut sillä, mitä yhdestä asiakkaasta jää. Tulos kertoo, **milloin rahat ovat takaisin**.",
    "Ensin kurssi, sitten ostokset. Tarkista, tarvitaanko todistus tai lupa.",
    "Aloita kahdella asiakkaalla päivässä ja kutsu vakioasiakkaita.",
  ],
  intro: [
    "Uusi palvelu salonkiin kiinnostaa koko tiimiä, ja jokaisella on oma suosikkinsa. Mia haluaa tehdä ripsiä, Ella kulmia, ja Lina ehdottaa hiustenpesua. Hannasta kaikki kuulostaa hyvältä, mutta rahaa on rajallisesti. Jos valitaan se, josta puhutaan eniten, hoitosänky voi jäädä tyhjäksi nurkkaan.",
    "Tämä artikkeli kuuluu videoon ”Uusi palvelu salonkiin: minkä valitset?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä ja luvut esimerkkejä. Kannattavuuslaskelma, laskentalappu ja valmiit lauseet on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "samat-nelja-kysymysta",
      title: "Jokaisella oma idea, kaikille samat kysymykset",
      blocks: [
        { img: { src: shot("moi-nguoi-mot-y"), w: 900, h: 980, alt: "Videon kuva ”Jokaisella oma idea”: Mia haluaa tehdä ripsien pidennyksiä, Ella kulmia, Lina ehdottaa hiustenpesua", caption: "Kolme ideaa, yksi budjetti." } },
        { p: "Hanna ei sano, kuka on oikeassa. Hän piirtää paperille kolme saraketta ja kysyy jokaisesta palvelusta saman. Tapa on reilu, ja myös se, jonka idea jää odottamaan, ymmärtää syyn." },
        {
          table: {
            head: ["Kysymys", "Mistä vastaus löytyy"],
            rows: [
              ["Kysyvätkö asiakkaat sitä?", "Kahden viikon laskennasta tiskillä"],
              ["Kuka osaa? Tarvitaanko kurssi tai todistus?", "Tiimiltä, kouluttajalta ja oman kunnan viranomaisilta"],
              ["Mitä se maksaa, ja monenko asiakkaan jälkeen rahat ovat takaisin?", "Oikeista tarjouksista, kurssi mukaan lukien"],
              ["Onko sille tilaa?", "Kalenterista: mikä tuoli on vapaana ja milloin"],
            ],
          },
        },
      ],
    },
    {
      id: "laske-kaksi-viikkoa",
      title: "Kysytäänkö sitä? Laske kahden viikon ajan",
      blocks: [
        { p: "Jätä tiskille paperi. Kun asiakas kysyy palvelua, jota teillä ei ole, sen kuullut tekijä vetää viivan. Laske vain ne, jotka ottavat asian itse puheeksi. Jos kysyt ”haluaisitko ripset meiltä?”, moni vastaa kyllä kohteliaisuudesta eikä varaa aikaa." },
        { img: { src: shot("khach-hoi-gi-hai-tuan"), w: 900, h: 980, alt: "Videon kuva ”Mitä kysyttiin?” kahdessa viikossa: ripset 14, kulmat 6, hiustenpesu 3, merkitty esimerkiksi", caption: "Kahden viikon viivat paperilla." } },
        { p: "Hannan salongissa 14 asiakasta kysyy ripsiä, 6 kulmia ja 3 hiustenpesua. Kysymys ei ole vielä varaus, joten jatka keskustelua:" },
        { note: "”Mietimme juuri ripsiä. Mitkä päivät sopisivat sinulle, ja saanko laittaa viestin, kun aloitamme?”", kind: "tip", title: "Näin kysyt takaisin" },
        { p: "Myöntävästi vastanneista saat kokeilun ensimmäiset asiakkaat. VaraaAissa voit kirjata asian [asiakkaan muistiinpanoihin](lesson:khach-hang)." },
      ],
    },
    {
      id: "milloin-rahat-takaisin",
      title: "Paljonko se maksaa, ja milloin rahat ovat takaisin?",
      blocks: [
        { img: { src: shot("von-bao-nhieu"), w: 900, h: 980, alt: "Videon kuva kolmannesta kysymyksestä: ”Paljonko se maksaa? Milloin rahat takaisin?”", caption: "Tähän kysymykseen tarvitaan laskin." } },
        { p: "Videossa ei kerrota summia. Seuraavat luvut on keksitty, jotta näet laskutavan. Omat kurssi- ja välinehintasi ovat toiset." },
        {
          table: {
            head: ["Esimerkki: ripset", "Summa"],
            rows: [
              ["Kurssi yhdelle tekijälle", "500 €"],
              ["Hoitosänky, valo, ripset, liima, pinsetit", "300 €"],
              ["Aloituskulut yhteensä", "800 €"],
              ["Ripsien hinta ilman veroa", "60 €"],
              ["Vähennä materiaalit 5 € ja palkkakulut 30 €", "Jää 25 € asiakkaalta"],
              ["Asiakkaita, jotta rahat ovat takaisin: 800 / 25", "32"],
            ],
          },
        },
        { p: "Kauanko 32 asiakkaaseen menee? Oletetaan, että puolet kysyneistä varaa ajan eli seitsemän kahdessa viikossa. 32 jaettuna seitsemällä on noin neljä ja puoli, eli aikaa kuluu noin yhdeksän viikkoa. Jos joka työpäivä olisi kaksi asiakasta, 16 päivää riittäisi. Käytä suunnittelussa hitaampaa arviota." },
        { p: "Kokeile samaa hiustenpesuun. Vain kolme kysyi, ja tarvittaisiin pesupaikka ja putkitöitä. Vähän asiakkaita ja isot kulut tarkoittavat pitkää odotusta. Jos jokin laite näyttää epäilyttävän halvalta, lue ensin artikkeli [halvasta laitteesta](lesson:mua-may-gia-re)." },
      ],
    },
    {
      id: "tekija-ja-tila",
      title: "Kuka tekee ja missä?",
      blocks: [
        { p: "Ripset, kulmat ja ihonhoito eroavat kynsistä. Liima on lähellä silmiä, ja väriaineet koskettavat ihoa. Joissakin maissa tarvitaan todistus tai lupa, joskus myös oma huone tai vesipiste. Säännöt vaihtelevat, joten kysy niistä viranomaiselta ennen kuin maksat kurssin. Tarkista myös, kattaako salongin vakuutus uuden palvelun." },
        { note: "Tee herkkyystesti tuotteen valmistajan ohjeen mukaan. Jos asiakas on saanut aiemmin reaktion tai hänen silmänsä ovat punaiset tai kipeät, älä tee hoitoa. Kehota häntä kysymään lääkäriltä. Lisää artikkelissa [ennen ripsienpidennyksiä](lesson:truoc-khi-noi-mi).", kind: "warn", title: "Silmien ja ihon lähellä ei kiirehditä" },
        { p: "Entä tila? Älä vie tuolia, jossa riittää asiakkaita. Esimerkissämme kynsistä jää 17 euroa 90 minuutissa ja ripsistä 25 euroa kahdessa tunnissa. Tunnissa se on noin 11 euroa ja 12,50 euroa. Jos korvaat täyden kynsitunnin ripsillä, hyöty on lähes olematon. Tyhjälle tunnille sijoitettuna koko 25 euroa on lisää. Vapaat tunnit löydät, kun katsot kalenterista kaksi viime viikkoa." },
      ],
    },
    {
      id: "kokeile-pienesti",
      title: "Valitse yksi, opettele ensin ja kokeile pienesti",
      blocks: [
        { p: "Hanna valitsee ripset. Mia käy ensin kurssin, ja vasta sitten ostetaan välineet. Jos Mia huomaakin, ettei työ sovi hänelle, sänkyä ei tarvitse myydä. Sopikaa kirjallisesti, kuka maksaa kurssin ja onko kurssiaika palkallista. Työsuhteen säännöt vaihtelevat maittain, joten tarkista ne ennen kuin sitoudutte mihinkään." },
        { img: { src: shot("thu-hai-khach-moi-ngay"), w: 900, h: 980, alt: "Videon kuva: ”Kokeilu: 2 asiakasta päivässä. Hitaasti, varmasti”", caption: "Aluksi vähän asiakkaita ja aikaa tehdä hyvin." } },
        { p: "Ensimmäisessä kuussa otetaan vain kaksi asiakasta päivässä, ja kaikki ovat vakioasiakkaita. Kerro heille suoraan: ”Mia on juuri käynyt kurssin, ja otamme vain muutaman asiakkaan, jotta ehdimme tehdä huolella. Haluaisitko olla ensimmäisten joukossa?”" },
        { p: "VaraaAissa lisäät uuden hoidon [palveluihin](lesson:dich-vu) ja annat sille reilusti aikaa. [Henkilöstön](lesson:nhan-vien) puolella liität sen vain kurssin käyneelle tekijälle, jolloin ripsiasiakas näkee vain Mian vapaat ajat. Katso kuukauden päästä, moniko kävi, moniko varasi uudestaan ja kärsivätkö kynsivaraukset. Lisää sitten aikoja, korjaa jotain tai lopeta, kun kulut ovat vielä pienet." },
        { p: "Muista muutkin. Kulmia kysyi kuusi asiakasta, joten sano Ellalle: ”Jos ripset onnistuvat, kulmat ovat seuraavana. Jatkatko laskemista?” Kun palvelu on valmis, voit kertoa siitä tutuille asiakkaille [lisäpalvelun tarjoamisen](lesson:moi-them-dich-vu) vinkeillä." },
      ],
    },
  ],
  howTo: {
    title: "Ideasta ensimmäiseen asiakkaaseen",
    id: "ideasta-asiakkaaseen",
    after: "kokeile-pienesti",
    lead: "Siirry eteenpäin vasta, kun edellinen vaihe on valmis. Näin rahaa kuluu vähitellen.",
    steps: [
      { name: "Kerää ideat", text: "Jokainen tekijä ehdottaa yhtä palvelua. Kirjaa kaikki arvostelematta." },
      { name: "Laske kaksi viikkoa", text: "Yksi viiva jokaisesta, joka kysyy itse. Merkitse, kuka haluaa kuulla lisää." },
      { name: "Tarkista säännöt", text: "Selvitä suosituimman idean todistukset, luvat, vakuutus ja tilavaatimukset." },
      { name: "Laske, milloin rahat palaavat", text: "Laske kurssi ja välineet yhteen ja jaa summa sillä, mitä yhdestä asiakkaasta jää." },
      { name: "Kurssi ennen ostoksia", text: "Tekijä käy kurssin ja harjoittelee. Vasta sitten tilataan välineet." },
      { name: "Avaa kaksi aikaa päivässä", text: "Kutsu listalla olevat. Päätä kuukauden päästä, laajennatko, muutatko vai lopetatko." },
    ],
  },
  faq: [
    { q: "Mitä palveluja kynsistudioon kannattaa lisätä?", a: "Sellainen, jota omat asiakkaasi kysyvät. Videossa se on ripset, joita 14 asiakasta kysyi kahdessa viikossa. Sinun salongissasi tulos voi olla toinen." },
    { q: "Miten lasken, kannattaako uusi palvelu?", a: "Laske kurssi ja välineet yhteen. Jaa summa sillä, mitä yhdestä asiakkaasta jää materiaalien ja palkan jälkeen. Esimerkissä 800 jaettuna 25:llä on 32 asiakasta." },
    { q: "Ostanko välineet ennen kurssia?", a: "Kurssi ensin. Sen jälkeen tekijä tietää, mitä oikeasti tarvitaan, eikä salonki ole ostanut turhaa." },
    { q: "Tarvitaanko ripsienpidennyksiin lupa?", a: "Se riippuu maasta ja joskus kunnasta. Kysy viranomaiselta todistuksista, hygieniasta ja tilasta ennen kuin sijoitat rahaa." },
  ],
  related: ["moi-them-dich-vu", "mua-may-gia-re", "dich-vu", "nhan-vien"],
};

export default article;
