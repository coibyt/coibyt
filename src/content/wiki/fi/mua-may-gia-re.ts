import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mua-may-gia-re/${name}.webp`;
const shot = (name: string) => `/wiki/mua-may-gia-re/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsipora-salonkiin-mita-kysya-ennen-ostoa",
  lesson: "mua-may-gia-re",
  category: "salon",
  title: "Kynsipora salonkiin: neljä kysymystä ennen kuin ostat halvan",
  metaTitle: "Kynsipora salonkiin: kannattaako ostaa halpa?",
  metaDescription:
    "Kynsipora puoleen hintaan netistä? Kaksi halpaa voi maksaa saman kuin yksi hyvä. Kysy neljä asiaa ennen ostoa ja varmista, että lamppu sopii geeliisi.",
  keyword: "kynsipora",
  keywords: ["halpa kynsipora", "kynsipora kuumenee", "kynsiporan takuu", "paras kynsipora salonkiin", "geelilamppu ja geeli yhteensopivuus"],
  excerpt: "Puolet halvempi pora toimii viikon, mutta kolmannella viikolla se kuumenee ja tärisee. Toinenkin hajoaa. Neljä kysymystä auttaa valitsemaan paremmin.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mua-may-gia-re"),
    alt: "Piirroskuva: vasemmalla salongin omistaja katsoo pakettiin, jossa on kynsipora, oikealla hän miettii ostosta",
  },
  takeaways: [
    "Kaksi hajonnutta halpaa poraa voi **maksaa saman kuin yksi hyvä**, jossa on takuu. Siirretyt ajat tulevat vielä päälle.",
    "Kysy ennen ostoa neljä asiaa: **turvallisuus, korjaus, varaosat ja muut käyttäjät**.",
    "Jos pora kuumenee tai tärisee, **sammuta se ja irrota pistoke**. Älä tee kynsiä sillä loppuun.",
    "Lampun pitää **sopia käyttämääsi geeliin**. Muuten geeli ei kovetu kunnolla.",
    "Tallenna kuitti, tuotesivu ja viestit heti ensimmäisenä päivänä.",
  ],
  intro: [
    "Kynsipora puoleen hintaan netistä houkuttelee, varsinkin kun vanha hajoaa kesken kiireisen viikon. Näin käy Linan poralle, ja Hanna tilaa halvan. Ensimmäinen viikko menee hyvin. Kolmannella viikolla pora kuumenee ja tärisee. Hanna kirjoittaa myyjälle: ”Laite kuumenee. Voinko vaihtaa sen?” Kukaan ei vastaa.",
    "Tämä artikkeli kuuluu videoon ”Halpa kynsipora netistä: säästö vai tappio? 4 kysymystä ensin” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja, hinnat ovat esimerkkejä eikä teksti tarkoita mitään tiettyä merkkiä. Viesti myyjälle ja muistilista paketin tulopäivälle on lisätty tähän.",
  ],
  sections: [
    {
      id: "ensimmainen-viikko",
      title: "Hyvä ensimmäinen viikko ei vielä kerro paljon",
      blocks: [
        { img: { src: shot("tuan-mot-va-tuan-ba"), w: 900, h: 980, alt: "Videon kuva: viikko 1 toimii, viikko 3 kuuma ja tärisee", caption: "Viat tulevat esiin vasta oikeassa käytössä." } },
        { p: "Salongissa pora joutuu koville. Se voi pyöriä koko päivän ja siirtyä tekijältä toiselle. Arvio ”tuli tänään, toimii hienosti” ei kerro kolmannesta viikosta mitään." },
        { p: "Kun pora kuumenee tai tärisee, työ keskeytetään. Tärisevää terää on vaikea hallita, ja se voi vahingoittaa omaa kynttä tai ihoa. Jos pora kuumenee oudosti, haisee palaneelta tai pitää uutta ääntä, sammuta se, irrota pistoke ja laita päälle lappu ”rikki”, ettei kukaan ota sitä vahingossa." },
        { note: "”Porassani on jotain vikaa, enkä halua käyttää sitä käteesi. Voin viilata loput käsin, siinä menee vähän kauemmin. Tai varataanko sinulle aika huomiseksi?”", kind: "tip", title: "Jos asiakas istuu jo tuolissa" },
      ],
    },
    {
      id: "halvan-poran-hinta",
      title: "Paljonko halpa pora oikeasti maksoi?",
      blocks: [
        { p: "Hanna ostaa toisen, ja sekin hajoaa. Yhteensä ne maksoivat 220 euroa. Samalla rahalla olisi saanut yhden hyvän, jossa on vuoden takuu." },
        { img: { src: shot("gia-that-may-re"), w: 900, h: 980, alt: "Videon kuva ”Laitteen hinta”: halpa 2 kertaa, ei takuuta, 220 €; hyvä 1 kerta, takuu 1 vuosi, 220 €", caption: "Sama 220 euroa, mutta vain toiseen saa apua." } },
        { p: "Jaa hinta vielä käyttöviikoille. Taulukossa oletetaan, että toinenkin pora kesti noin kolme viikkoa:" },
        {
          table: {
            head: ["", "Halpa, kaksi kertaa", "Hyvä, yhden kerran"],
            rows: [
              ["Yhteensä", "2 × 110 € = 220 €", "220 €"],
              ["Käyttöviikkoja", "Noin 6", "Vähintään 52, jos takuu pitää"],
              ["Hinta viikossa", "Noin 37 €", "Noin 4 €"],
              ["Kun se hajoaa", "Ostetaan uusi", "Otetaan yhteyttä takuuhuoltoon"],
            ],
          },
        },
        { p: "Laskusta puuttuvat vielä asiakkaat. Jos jokainen hajoaminen siirtää yhden 60 euron ajan, 120 euroa myöhästyy tai jää kokonaan saamatta. Lisäksi yksi ilta kuluu viesteihin, joihin kukaan ei vastaa." },
        { p: "Halpa ei aina ole huono, eikä kallis auta, jos huoltoa ei ole. Siksi Hanna ei enää aloita hinnasta. Hän kysyy neljä asiaa ja vertaa sitten niitä laitteita, joista sai kunnon vastaukset." },
      ],
    },
    {
      id: "nelja-kysymysta",
      title: "Neljä kysymystä ennen ostoa",
      blocks: [
        { h3: "1. Onko laitteella turvallisuustodistus?" },
        { p: "Pyydä kuva laitteen tarrasta ja siihen kuuluva asiakirja. Niissä pitää olla valmistajan nimi ja sama mallinumero. EU:ssa myytävissä sähkölaitteissa pitää olla CE-merkintä. Merkintä ei kuitenkaan yksin todista laatua, joten kysy eteenpäin. Tarkista myös pistoke ja jännite." },
        { h3: "2. Kuka korjaa sen, ja kuinka nopeasti?" },
        { img: { src: shot("hu-thi-ai-sua"), w: 900, h: 980, alt: "Videon kuva toisesta kysymyksestä ”Kuka korjaa?”: takuu, missä?", caption: "Vuoden takuu tarvitsee myös osoitteen." } },
        { p: "Minne laite lähetetään? Kuka maksaa postin? Montako päivää korjaus kestää, ja saako lainalaitteen? Kysy ennen maksamista. Jos vastaukset ovat nyt hitaita ja epämääräisiä, ne tuskin paranevat myöhemmin." },
        { h3: "3. Onko teriä ja lamppuja helppo ostaa lisää?" },
        { p: "Selvitä, sopivatko poraan tavalliset terät vai vain valmistajan omat. Lampuista kysy, voiko polttimot ylipäätään vaihtaa. Etsi varaosat kahdesta eri kaupasta ennen kuin päätät." },
        { h3: "4. Käyttääkö joku salonki jo tätä?" },
        { p: "Kysy joltakulta, joka on käyttänyt laitetta vähintään puoli vuotta. Paras kysymys on: ”Ostaisitko saman uudestaan?” Jos et tunne ketään, kysy kynsiteknikkojen ryhmässä. Kysy samalla, onko kukaan tarvinnut takuuta." },
        { note: "”Hei, etsin poraa kynsisalongin päivittäiseen käyttöön. Voitteko lähettää kuvan laitteen tarrasta ja turvallisuustodistuksen? Kauanko takuu kestää, minne laite lähetetään ja montako päivää korjaus vie? Minkä kokoiset terät siihen sopivat? Onko salonkia, joka käyttää tätä ja jolta voisin kysyä?”", kind: "tip", title: "Viesti myyjälle" },
      ],
    },
    {
      id: "lamppu-ja-geeli",
      title: "Lampun pitää sopia geeliin",
      blocks: [
        { img: { src: shot("den-phai-hop-gel"), w: 900, h: 980, alt: "Videon kuva ”Lamppu sopii geeliin”: kysy geelin valmistajalta", caption: "Geelin valmistaja tietää tämän parhaiten." } },
        { p: "Rikkinäisen poran huomaa heti. Väärää lamppua on vaikeampi huomata, koska pinta voi tuntua kovalta, vaikka alempi kerros on jäänyt vajaaksi. Tällainen geeli irtoaa helpommin ja voi iholla aiheuttaa [allergian](lesson:di-ung-hoa-chat) asiakkaalle tai tekijälle." },
        { p: "Suuri wattimäärä laatikossa ei ratkaise asiaa. Kirjoita geelin valmistajalle: ”Käytämme teidän aluslakkaanne, väriänne ja päällyslakkaanne. Mikä lamppu niille sopii, ja kauanko jokaista kerrosta kovetetaan?” Tulosta vastaus pöydän viereen. Jos vaihdat geeliä, kysy uudestaan." },
        { p: "Vanhakin lamppu vaatii huoltoa. Katso käyttöohjeesta, miten se puhdistetaan ja milloin polttimot vaihdetaan. Kovetusaikaa ei lyhennetä millään lampulla." },
      ],
    },
    {
      id: "kun-paketti-tulee",
      title: "Mitä teet, kun paketti tulee?",
      blocks: [
        { ul: [
          "Kuvaa paketin avaaminen videolle ja ota kuva tarrasta ja sarjanumerosta.",
          "Tallenna kuitti, tuotesivu takuuehtoineen ja viestit myyjän kanssa.",
          "Pyöritä poraa ensin tyhjänä ja sitten mallikynnellä, vasta sen jälkeen asiakkaalla.",
          "Merkitse viimeinen palautuspäivä kalenteriin ja muistutus viikkoa ennen.",
          "Jos jokin on vialla, kirjoita heti. Liitä mukaan video ja tilausnumero.",
        ] },
        { p: "Palautusoikeus vaihtelee maittain, ja yrityksen ostoksiin voi päteä eri säännöt kuin yksityisen. Tarkista asia, jos olet epävarma. Säilytä kuitti [salongin kirjanpidossa](lesson:thue-tiem-nail-chuan-bi)." },
        { p: "Hanna osti kiireessä, koska poraa tarvittiin jo seuraavana päivänä. Pieni laiterahasto auttaa: 20 euroa kuussa on vuodessa 240 euroa, ja sillä saa tämän esimerkin hyvän poran. Miten rahat jaetaan, selviää artikkelista [salongin rahat ja omat rahat](lesson:tach-tien-tiem-tien-nha). Pidä kaapissa myös yksi toimiva varapora." },
      ],
    },
  ],
  howTo: {
    title: "Valitse seuraava laite viidessä vaiheessa",
    id: "valitse-seuraava-laite",
    after: "kun-paketti-tulee",
    steps: [
      { name: "Kirjaa tarve", text: "Montako tekijää käyttää laitetta, montako tuntia päivässä ja millaisiin kynsiin." },
      { name: "Valitse kolme mallia", text: "Pysy budjetissa äläkä katso vain tarjouksessa olevaa." },
      { name: "Lähetä neljä kysymystä", text: "Sama viesti kaikille kolmelle myyjälle. Merkitse, kuka vastaa selvästi." },
      { name: "Karsi vastaamattomat", text: "Jos turvallisuustodistus tai huollon osoite puuttuu, jätä laite ostamatta, vaikka se olisi halpa." },
      { name: "Vertaa koko hintaa", text: "Laske mukaan toimitus, terät ja polttimot. Valitse vasta sitten." },
    ],
  },
  faq: [
    { q: "Riittääkö halpa kynsipora salonkiin?", a: "Joskus riittää, joskus ei, eikä hinta kerro sitä. Kysy turvallisuudesta, korjauksesta, varaosista ja muista käyttäjistä. Jos halvasta laitteesta saa hyvät vastaukset kaikkiin, sitä kannattaa harkita." },
    { q: "Miksi kynsipora kuumenee?", a: "Syy voi olla pöly, pitkä käyttö ilman taukoa tai vika. Lopeta, irrota pistoke ja katso käyttöohje. Kysy myyjältä tai huollosta ennen kuin käytät poraa taas asiakkaalla." },
    { q: "Onko CE-merkitty pora hyvä pora?", a: "Ei välttämättä. EU:ssa myytävä sähkölaite tarvitsee CE-merkinnän, mutta se ei kerro, kauanko pora kestää tai kuka sen korjaa. Katso myös valmistajan nimi, mallinumero ja asiakirjat." },
    { q: "Voiko samalla lampulla kovettaa kaikki geelit?", a: "Vain jos geelin valmistaja vahvistaa sen. Kysy, mitä lamppua he suosittelevat ja mikä on jokaisen kerroksen kovetusaika." },
  ],
  related: ["tu-son-80-mau", "tach-tien-tiem-tien-nha", "loi-nhuan-mot-bo-mong", "di-ung-hoa-chat"],
};

export default article;
