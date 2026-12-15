import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chon-mat-bang-mo-tiem/${name}.webp`;
const shot = (name: string) => `/wiki/chon-mat-bang-mo-tiem/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "liiketilan-valinta-salongille",
  lesson: "chon-mat-bang-mo-tiem",
  category: "salon",
  title: "Liiketilan valinta salongille: ota jakkara ja laske ohikulkijat ennen kuin vuokraat",
  metaTitle: "Liiketilan valinta salongille: laske ohikulkijat",
  metaDescription:
    "Liiketilan valinta salongille: ison tien kulma vai pieni katu? Näin lasket jalankulkijat, vertaat vuokria ja kysyt vuokranantajalta oikeat asiat ajoissa.",
  keyword: "liiketilan valinta",
  keywords: ["liiketila kampaamolle", "liiketila kynsistudiolle", "salongin sijainti", "ohikulkijoiden laskeminen", "liiketilan vuokra salongille"],
  excerpt: "Ison tien kulma maksaa 3 000 euroa, ja autoja riittää. Pieni katu ruokakaupan vieressä maksaa 1 800. Hanna istuu kummassakin tunnin, ja tulos yllättää.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-chon-mat-bang-mo-tiem"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä istuu pienellä sinisellä jakkaralla muistikirja kädessä, oikealla asiakas",
  },
  takeaways: [
    "Paljon autoja ei vielä tarkoita paljon asiakkaita. **Laske jalankulkijat.**",
    "Laske kolme kertaa päivässä: **aamulla, päivällä ja alkuillasta**. Toista sama eri päivinä.",
    "Katso, keitä ohikulkijat ovat. Ovatko he **samanlaisia kuin nykyiset asiakkaasi**?",
    "1 200 euroa kuussa on 14 400 euroa vuodessa. Laske, montako käyntiä ero vaatii.",
    "Kysy vuokranantajalta pysäköinnistä, kyltistä, vedestä ja ilmanvaihdosta ennen kuin puhutte vakuudesta.",
  ],
  intro: [
    "Liiketilan valinta alkaa usein siitä, että vilkas tie vie katseen. Hannalla on kaksi vaihtoehtoa: ison tien kulma, 3 000 euroa kuussa, ja pieni katu ruokakaupan vieressä, 1 800 euroa. Mia valitsee heti: ”Ison tien kulma! Siellä on hirveästi autoja!” Hanna ei vastaa vielä. Iltapäivällä hän ottaa pienen jakkaran, istuu ulos ja alkaa laskea.",
    "Tämä artikkeli kuuluu videoon ”Liiketilan valinta salongille: laske ohikulkijat” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä ja luvut esimerkkejä. Laskeminen auttaa vertaamaan kahta paikkaa. Se ei kerro, moniko astuu sisään ja varaa ajan.",
  ],
  sections: [
    {
      id: "kaksi-tilaa",
      title: "Kaksi tilaa, kaksi erilaista vilinää",
      blocks: [
        { img: { src: shot("hai-cho-trong"), w: 900, h: 980, alt: "Taulukko kahdesta vapaasta tilasta: ison tien kulma, paljon autoja, 3 000 €; pieni katu ruokakaupan vieressä, 1 800 €; esimerkki", caption: "Vuokrien ero on 1 200 euroa kuussa." } },
        { p: "Autoilija katsoo risteyksessä liikennevaloja ja edellä ajavaa. Kun hän huomaa kylttisi, hän on jo mennyt ohi. Ruokakassin kanssa kotiin kävelevä kulkee hitaammin, tulee ohi joka päivä ja voi pysähtyä lukemaan hinnastoa." },
        { p: "Iso tie voi silti olla jollekin oikea paikka. Jos asiakkaasi varaavat ajan etukäteen ja tulevat autolla, pysäköinti on tärkeämpi kuin jalkakäytävä. Aloita siis omista asiakkaistasi. Kysy tällä viikolla kahdeltakymmeneltä, miten he tulivat." },
      ],
    },
    {
      id: "nain-lasket",
      title: "Näin lasket ohikulkijat",
      blocks: [
        { img: { src: shot("dem-ba-lan-mot-ngay"), w: 900, h: 980, alt: "Videon kuva: ”Kolme kertaa päivässä: aamu, päivä, alkuilta”", caption: "Sama katu voi näyttää aamulla ja illalla aivan erilaiselta." } },
        { p: "Istu aivan tilan oven luona tunti kerrallaan. Laske vain ne, jotka kävelevät oven ohi. Merkitse tähti, jos ohikulkija näyttää sinun asiakkaaltasi. Tässä on valmis pohja. Alkuillan luvut ovat videosta, muut on keksitty malliksi:" },
        {
          table: {
            head: ["Tunti", "Ison tien kulma", "Pieni katu", "Huomioita"],
            rows: [
              ["Aamu, klo 9–10", "10", "30", "Kaupan asiakkaita, vanhempia"],
              ["Päivä, klo 12–13", "15", "25", "Toimistoväkeä lounaalla"],
              ["Alkuilta, klo 17–18", "20", "65", "Ruokaostoksilla töiden jälkeen"],
              ["Kolme tuntia yhteensä", "45", "120", "Ohikulkijoita, ei vielä asiakkaita"],
            ],
          },
        },
        { img: { src: shot("dem-nguoi-mot-gio"), w: 900, h: 980, alt: "Pylväskuva jalankulkijoista tunnissa: ison tien kulma 20, pieni katu 65; esimerkki", caption: "Sama alkuillan tunti kummassakin paikassa." } },
        { p: "Yksi päivä kertoo vähän, ja sadekuuro muuttaa kaiken. Laske arkena, lauantaina ja huonolla säällä. Talvella katu on erilainen kuin kesällä, ja koulun lähellä loma-ajat näkyvät heti. Vertaa paikkoja vain samaan kellonaikaan ja samanlaisina päivinä." },
      ],
    },
    {
      id: "keita-he-ovat",
      title: "Keitä he ovat?",
      blocks: [
        { p: "Kuusikymmentäviisi treeneihin kiirehtivää nuorta on eri joukko kuin kuusikymmentäviisi töistä palaavaa aikuista. Katso istuessasi myös näitä:" },
        {
          ul: [
            "Kävelevätkö he rauhassa vai juoksevatko bussiin?",
            "Onko heillä laitetut kynnet? Hauska yksityiskohta, josta on oikeasti hyötyä.",
            "Mihin liikkeisiin he menevät? Vilkas apteekki, leipomo tai kahvila vieressä on hyvä merkki.",
            "Montako kynsi-, hius- tai ripsisalonkia lähellä jo on, ja näyttävätkö ne täysiltä?",
          ],
        },
        { p: "Toinen salonki lähellä ei ole syy luovuttaa, mutta mieti, miten sinä erotut siitä. Samaa asiaa käsittelee artikkeli [kilpaileva salonki avautuu viereen](lesson:tiem-moi-mo-ben-canh). Osta sitten kahvi ja kysy tiskin takaa: ”Mikä päivä täällä on hiljaisin?” Myyjä on katsellut katua koko vuoden." },
      ],
    },
    {
      id: "vertaa-vuokria",
      title: "Vertaa vuokria: montako käyntiä on 1 200 euroa?",
      blocks: [
        { p: "Pienen kadun vuokra on 1 200 euroa pienempi kuussa, eli 12 × 1 200 = 14 400 euroa vuodessa. Kun muutat eron työksi, näet, kannattaako kulma." },
        { p: "Oletetaan, että yksistä kynsistä jää 17 euroa materiaalien ja palkan jälkeen, kuten artikkelissa [mitä yksistä kynsistä jää](lesson:loi-nhuan-mot-bo-mong). 1 200 jaettuna 17:llä on noin 71 käyntiä. Jos salonki on auki 22 päivää kuussa, tarvitset joka päivä vähän yli kolme asiakasta lisää pelkästään korkeamman vuokran takia. Toisiko kulma heidät? Kun jalankulkijoita on 20 tunnissa, Hanna epäilee sitä." },
        { p: "Hän valitsee pienen kadun. Pienempi vuokra helpottaa myös [avaamisen rahoitusta](lesson:mo-tiem-can-bao-nhieu-tien), sillä jokaisena hiljaisena kuukautena puuttuu vähän vähemmän." },
        { note: "Halpa vuokra ei pysy halpana, jos se nousee joka vuosi reilusti. Kysy suurin mahdollinen korotus ja lue [vuokrasopimus](lesson:hop-dong-thue-mat-bang) ennen vertailua.", kind: "warn", title: "Katso ensimmäistä vuotta pidemmälle" },
      ],
    },
    {
      id: "kysy-vuokranantajalta",
      title: "Kolme kysymystä vuokranantajalle",
      blocks: [
        { img: { src: shot("hoi-them-ba-dieu"), w: 900, h: 980, alt: "Taulukko kolmesta lisäkysymyksestä: pysäköinti, montako paikkaa; kyltti, mihin sen saa laittaa; vesi ja ilmanvaihto, riittävätkö hiuspaikoille", caption: "Näistä on helpompi puhua ennen kuin vakuus on maksettu." } },
        {
          ul: [
            "**Pysäköinti.** Montako paikkaa, kuinka pitkäksi aikaa ja maksaako se? Mihin tekijät jättävät autonsa?",
            "**Kyltti.** Mihin sen saa kiinnittää, minkä kokoinen se saa olla ja saako siinä olla valot? Tarvitaanko vielä jonkun muun lupa?",
            "**Vesi ja ilmanvaihto.** Riittävätkö vesipisteet pesupaikoille ja jalkahoitoon? Mihin geelien haju ja kynsipöly poistuvat?",
          ],
        },
        { p: "Hannan uudessa salongissa tehdään kynsien lisäksi hiuksia ja ripsiä, joten vesi ja ilmanvaihto ratkaisevat paljon. Uudet putket ja kanavat maksavat, niihin tarvitaan ammattilainen ja usein myös vuokranantajan suostumus. Kysy samalla, saako tilassa ylipäätään pitää kauneussalonkia. Pyydä tärkeimmät vastaukset sopimukseen." },
        { p: "Jos tila tuntuu hyvältä, mittaa se ja [piirrä työpisteet paperille](lesson:xep-cho-lam-trong-tiem). Moni huone näyttää isolta, kunnes tuolit ovat paikoillaan. Kun avaat, lisää osoite ja pysäköintiohje [VaraaAin salonkisivullesi](lesson:ho-so-salon), niin uusi asiakas löytää perille heti." },
      ],
    },
  ],
  howTo: {
    title: "Vertaa kahta tilaa viikossa",
    id: "viikko-aikaa",
    after: "kysy-vuokranantajalta",
    lead: "Ota mukaan jakkara, muistikirja, kynä ja lämmin takki.",
    steps: [
      { name: "Kysy nykyisiltä asiakkailta", text: "Kysy kahdeltakymmeneltä: ”Miten tulit tänään tänne?” Merkitse jalan, autolla tai bussilla." },
      { name: "Laske arkipäivänä", text: "Tunti aamulla, päivällä ja alkuillasta. Pyydä ystävää laskemaan toisessa paikassa samaan aikaan." },
      { name: "Laske lauantaina", text: "Tee täsmälleen sama uudestaan. Merkitse tähdellä ne, jotka näyttävät sinun asiakkailtasi." },
      { name: "Juttele naapureiden kanssa", text: "Kysy hiljaisista päivistä ja siitä, miksi edellinen vuokralainen lähti." },
      { name: "Tapaa vuokranantaja", text: "Esitä kolme kysymystä ja kysy lisäksi vakuudesta ja korotuksista. Ota paperit kotiin luettavaksi." },
    ],
  },
  faq: [
    { q: "Onko salongille parempi vilkas tie vai pieni katu?", a: "Se riippuu siitä, miten asiakkaasi kulkevat. Jos moni poikkeaa sisään ohi kävellessään, katu kaupan vieressä on hyvä. Jos he varaavat ajan ja tulevat autolla, tarvitset pysäköintipaikkoja. Kysy ja laske ensin." },
    { q: "Monenako päivänä ohikulkijat pitää laskea?", a: "Hanna laskee kolme kertaa päivässä. Tee se usempana päivänä ja myös lauantaina, sillä yksittäinen tunti voi olla poikkeuksellisen vilkas tai hiljainen." },
    { q: "Moniko ohikulkija tulee asiakkaaksi?", a: "Sitä ei voi tietää etukäteen. Käytä lukuja vain paikkojen vertailuun. Loppu riippuu hinnoista, kyltistä, työn jäljestä ja maineesta." },
    { q: "Paljonko vuokraa salonki kestää?", a: "Jaa vuokra summalla, joka yksistä kynsistä jää. Tulos kertoo, monetko kynnet menevät pelkkään vuokraan. Jos luku huolestuttaa, tila on sinulle vielä liian kallis." },
  ],
  related: ["hop-dong-thue-mat-bang", "mo-tiem-can-bao-nhieu-tien", "sang-lai-tiem-cu", "tiem-moi-mo-ben-canh"],
};

export default article;
