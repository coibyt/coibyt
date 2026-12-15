import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gia-tiem-moi/${name}.webp`;
const shot = (name: string) => `/wiki/gia-tiem-moi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-hinnoittelu-uusi-toimipiste",
  lesson: "gia-tiem-moi",
  category: "salon",
  title: "Salongin hinnoittelu, kun avaat toisen toimipisteen: samat palvelut samaan hintaan, uudet lasketaan alusta",
  metaTitle: "Salongin hinnoittelu: uuden salongin hinnat",
  metaDescription:
    "Salongin hinnoittelu toisessa toimipisteessä: sama palvelu samaan hintaan ja uudelle oma laskelma. Esimerkkinä pesu ja föönaus, veroton ja verollinen hinta.",
  keyword: "salongin hinnoittelu",
  keywords: ["kampaamon hinnoittelu", "pesun ja föönauksen hinta", "palvelun hinnan laskeminen", "avajaistarjous salonkiin", "verollinen hinta hinnastossa"],
  excerpt: "Mia nostaisi kaikki hinnat, Ella laskisi ne. Hanna pitää samat palvelut samassa hinnassa, laskee uusille oman hinnan ja antaa avajaisissa lahjan.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-gia-tiem-moi"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjällä on kädessään tyhjä kyltti, oikealla tyytyväinen asiakas katsoo puhelintaan",
  },
  takeaways: [
    "Samat kynnet maksavat **molemmissa salongeissa saman verran**, joten asiakkaan ei tarvitse ihmetellä.",
    "Laske uudelle palvelulle **aineet, työ ja vuokra** ennen kuin mietit voittoa.",
    "Esimerkin pesu ja föönaus maksaa salongille 28 euroa. Kun veroton hinta on 40 euroa, yli jää 12.",
    "Anna avajaisissa **lahja, jolla on päättymispäivä**. Laskettu hinta pitäisi nostaa takaisin.",
    "Julkaise molempien salonkien hinnat netissä kestoineen.",
  ],
  intro: [
    "Salongin hinnoittelu tuntuu valmiilta, kunnes avaat toisen salongin ja vakioasiakas kysyy: ”Onko uusi salonki kalliimpi?” Mia nostaisi kaikki hinnat. Ella laskisi ne, jotta asiakkaat tulisivat. Hanna kuuntelee molempia ja ottaa paperin esiin.",
    "Tämä artikkeli kuuluu videoon ”Uuden salongin hinnat: samat vai eri?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja luvut ovat esimerkkejä. Verollisen hinnan laskelma, lahjan ja alennuksen vertailu sekä vastaus asiakkaalle on lisätty tähän artikkeliin. Verosäännöt riippuvat maasta, joten varmista omasi kirjanpitäjältä.",
  ],
  sections: [
    {
      id: "sama-palvelu-sama-hinta",
      title: "Tapa 1: sama palvelu, sama hinta",
      blocks: [
        { img: { src: shot("mon-giong-nhau-cung-gia"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä tavasta: ”Sama palvelu. Sama hinta”", caption: "Yhdet kynnet, kaksi salonkia, yksi hinta." } },
        { p: "Asiakkaat juttelevat keskenään ja katsovat hintoja netistä. Jos samat kynnet maksavat toisessa salongissa enemmän, sen asiakkaat kokevat maksavansa liikaa. Halvemmassa salongissa taas mietitään, mikä siellä on huonommin." },
        { p: "Entä jos uuden tilan vuokra on korkeampi? Jaa ero ensin käynneille. Jos vuokra on esimerkiksi 400 euroa enemmän kuussa ja käyntejä on 200, yhden käynnin osuus on 2 euroa. Jos kynsien hinta kestää sen, anna hinnan olla. Jos ei, laske uusi hinta ja vaihda se molempiin salonkeihin samana päivänä. Ohjeet ovat artikkelissa [hinnankorotus kynsisalongissa](lesson:tang-gia-lam-nail)." },
        { p: "Eri hinta kuuluu eri palvelulle: työ kestää pidempään, aine on toinen tai tekijä on kokeneempi. Anna sille hinnastossa oma rivi, niin asiakas ymmärtää eron." },
      ],
    },
    {
      id: "uusi-palvelu-oma-hinta",
      title: "Tapa 2: uudelle palvelulle lasketaan oma hinta",
      blocks: [
        { img: { src: shot("bang-tinh-goi-va-say"), w: 900, h: 980, alt: "Videon kuva ”Pesu ja föönaus, 45 min”: aineet 3 €, kampaajan työ 18 €, vuokra ja sähkö ajan mukaan 7 €, yhteensä ilman voittoa 28 €, merkitty esimerkiksi", caption: "Yksi pesu ja föönaus maksaa salongille 28 euroa." } },
        { p: "Vanhassa salongissa ei tehdä hiuksia, joten Hannalla ei ole valmista hintaa. Naapurin hinnan voisi kopioida nopeasti, mutta hänen vuokraansa ja palkkojaan et tiedä. Hanna laskee omat kulunsa 45 minuutille:" },
        {
          table: {
            head: ["Kulu", "Mitä siihen kuuluu", "Summa"],
            rows: [
              ["Aineet", "Shampoo, hoitoaine, pyyhe", "3 €"],
              ["Työ", "Kampaaja, 45 minuuttia", "18 €"],
              ["Vuokra ja sähkö", "Ajan mukaan", "7 €"],
              ["Yhteensä", "Ilman voittoa", "28 €"],
            ],
          },
        },
        { p: "Vuokra unohtuu useimmin. Ota kuukauden vuokra ja sähkö, jaa ne tunneilla, joina tuoleissa on oikeasti asiakkaita, ja kerro tulos palvelun kestolla. Älä käytä aukiolotunteja, sillä myös tyhjien tuntien vuokra on maksettava." },
        { p: "Kynsien kulut on eritelty artikkelissa [mitä kynsistä jää omistajalle](lesson:loi-nhuan-mot-bo-mong). Ripsien hinta lasketaan samalla tavalla. Työ kestää pidempään, joten palkan ja vuokran osuus kasvaa." },
      ],
    },
    {
      id: "paljonko-jaa",
      title: "Veroton hinta on 40 euroa. Paljonko jää?",
      blocks: [
        { img: { src: shot("gia-ban-con-lai"), w: 900, h: 980, alt: "Videon kuva: ”Veroton hinta 40 €, yli jää 12 €”, merkitty esimerkiksi", caption: "40 miinus 28 on 12. Vero lisätään vielä päälle." } },
        { p: "Hannan veroton hinta on 40 euroa. Kun siitä vähennetään 28 euroa, yli jää 12 euroa. Sekään ei ole vielä Hannan omaa rahaa, koska siitä katetaan myös hiljaiset tunnit, korjaukset ja markkinointi." },
        { p: "Suomessa kuluttajalle näytettävän hinnan pitää sisältää arvonlisävero, jonka yleinen verokanta on 25,5 prosenttia vuonna 2026. Hinnastoon tulisi siis 40 × 1,255 = 50,20 euroa. Jos Hanna haluaa tasahinnan 50 euroa, veroton hinta on noin 39,84 euroa ja yli jää noin 11,84 euroa." },
        { p: "Palveluja on helpointa vertailla tuntia kohti. 12 euroa 45 minuutissa on 16 euroa tunnissa. Katso sitten, mitä hinta kestää:" },
        {
          table: {
            head: ["Jos", "Kulut", "40 eurosta jää"],
            rows: [
              ["Kaikki menee suunnitellusti", "28 €", "12 €"],
              ["Aineet maksavat 5 €", "30 €", "10 €"],
              ["Työ kestää 60 minuuttia eikä 45", "3 + 24 + noin 9,30 = noin 36,30 €", "Noin 3,70 €"],
              ["Annat 20 % alennusta", "28 €", "32 − 28 = 4 €"],
            ],
          },
        },
        { p: "Katso kolmatta riviä. Viisitoista lisäminuuttia vie suurimman osan siitä, mitä olisi jäänyt. Ota siis aikaa kymmenestä ensimmäisestä föönauksesta ennen kuin lukitset hinnan ja keston kalenteriin." },
      ],
    },
    {
      id: "lahja-ei-alennusta",
      title: "Tapa 3: avajaisiin lahja, ei alennusta",
      blocks: [
        { img: { src: shot("qua-khai-truong"), w: 900, h: 980, alt: "Videon kuva kolmannesta tavasta: ”Lahja, ei alennusta. Käsihoito, 2 viikkoa”", caption: "Lahja päättyy kahden viikon jälkeen, hinta pysyy samana." } },
        { p: "Avajaisalennus jää asiakkaan mieleen. Kun tavallinen hinta palaa, se tuntuu korotukselta. Lahja ei muuta hintaa. Hanna antaa käsihoidon kaupan päälle kahden viikon ajan." },
        { p: "Tältä kulut näyttävät 30 asiakkaalla. Voiteen ja pyyhkeen 3 euroa on oma esimerkkimme:" },
        {
          table: {
            head: ["Tarjous", "Kulu asiakasta kohti", "Kulu 30 asiakkaalla"],
            rows: [
              ["20 % alennus 40 euron palvelusta", "8 €", "240 €"],
              ["Käsihoito lahjaksi", "3 €", "90 €"],
            ],
          },
        },
        { p: "Muista myös aika. Tee käsihoito esimerkiksi hiusnaamion vaikuttaessa, jottei seuraava asiakas joudu odottamaan. Suuremmista alennuksista voit lukea artikkelista [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi)." },
      ],
    },
    {
      id: "hinnat-nettiin",
      title: "Hinnat nettiin, niin kenenkään ei tarvitse kysyä",
      blocks: [
        { p: "Moni ei halua kysyä hintaa. Hän jättää vain varaamatta. Hanna julkaisee molempien salonkien hinnastot samassa muodossa: palvelu, kesto, hinta. Palvelut, joita saa vain uudesta salongista, on merkitty." },
        { p: "VaraaAissa jokaisella toimipisteellä on omat [palvelut ja hinnat](lesson:dich-vu). Kun muutat hintaa yhdessä, muuta se myös toisessa. Tulostettavan hinnaston saat ilmaisella [hinnastotyökalulla](lesson:bang-gia)." },
        { p: "Joku kysyy silti. Sopikaa tiimin kanssa yhteinen vastaus:" },
        { note: "”Ei ole, kynnet maksavat molemmissa saman verran. Uudessa tehdään myös hiuksia ja ripsiä, ja kaikki hinnat ovat netissä. Jos tulet kahden ensimmäisen viikon aikana, saat käsihoidon kaupan päälle.”", kind: "tip", title: "”Onko uusi salonki kalliimpi?”" },
      ],
    },
  ],
  howTo: {
    title: "Laske uuden palvelun hinta vartissa",
    id: "laske-uusi-hinta",
    after: "hinnat-nettiin",
    lead: "Ota yksi palvelu kerrallaan ja kirjoita luvut paperille.",
    steps: [
      { name: "Ota aika", text: "Aloita siitä, kun asiakas istuu, ja lopeta siihen, kun tuoli on valmis seuraavalle." },
      { name: "Lisää aineet", text: "Jaa pullon hinta käyttökerroilla ja lisää pyyhkeiden pesu." },
      { name: "Lisää työ", text: "Tunnin työkustannus × minuutit / 60. Laske mukaan myös työnantajan sivukulut." },
      { name: "Lisää vuokra ja sähkö", text: "Kuukauden lasku jaettuna asiakastunneilla, kerrottuna palvelun kestolla." },
      { name: "Aseta hinta ja tarkista", text: "Lisää summa, jonka haluat jäävän yli, ja sitten vero. Vertaa kuukauden päästä todellisiin lukuihin." },
    ],
  },
  faq: [
    { q: "Pitääkö saman omistajan salongeissa olla samat hinnat?", a: "Samasta palvelusta kannattaa pyytää sama hinta, niin asiakkaan ei tarvitse ihmetellä. Eri hinta on perusteltu, kun kesto, aine tai tekijän kokemus on eri ja se lukee hinnastossa." },
    { q: "Entä jos uusi salonki on kalliimmalla alueella?", a: "Jaa vuokran ero käyntien määrällä, niin näet yhden käynnin osuuden. Jos hinta ei kestä sitä, muuta hintaa molemmissa salongeissa samana päivänä tai harkitse sijaintia uudestaan ennen sopimusta." },
    { q: "Paljonko pesusta ja föönauksesta pitäisi pyytää?", a: "Laske omat aineesi, työsi ja vuokrasi. Esimerkissä kulut ovat 28 euroa ja veroton hinta 40 euroa, mutta omat lukusi ovat toiset." },
    { q: "Pitääkö hinnastossa olla verollinen hinta?", a: "Suomessa kuluttajalle näytettävän hinnan pitää sisältää arvonlisävero. Muissa maissa säännöt voivat olla erilaiset, joten tarkista asia viranomaiselta tai kirjanpitäjältä." },
    { q: "Kannattaako avajaisissa antaa alennusta?", a: "Alennus voi tuoda väkeä, mutta hinta on myöhemmin nostettava takaisin. Hanna antaa pienen lahjan, jolla on päättymispäivä. Laske molemmat omilla luvuillasi ja vertaa." },
  ],
  related: ["giam-gia-50-co-loi", "loi-nhuan-mot-bo-mong", "ngay-khai-truong", "bang-gia"],
};

export default article;
