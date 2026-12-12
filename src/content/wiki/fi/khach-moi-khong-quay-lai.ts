import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-moi-khong-quay-lai/${name}.webp`;
const shot = (name: string) => `/wiki/khach-moi-khong-quay-lai/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "uusi-asiakas-ei-palaa-salonkiin",
  lesson: "khach-moi-khong-quay-lai",
  category: "marketing",
  title: "Miten saan uuden asiakkaan palaamaan salonkiin? Kolme tapaa, jotka opit kuukaudessa",
  metaTitle: "Miten saan asiakkaan palaamaan salonkiin? 3 tapaa",
  metaDescription:
    "Miten saan asiakkaan palaamaan salonkiin? Varaa uusi aika kassalla, kirjaa toiveet ja kysy kuulumisia kolmen päivän päästä. Mukana valmiit lauseet ja laskut.",
  keyword: "asiakkaan palaaminen salonkiin",
  keywords: ["uudet asiakkaat eivät palaa", "asiakaspysyvyys kauneusalalla", "uuden ajan varaaminen kassalla", "viesti asiakkaalle käynnin jälkeen", "kanta-asiakkaat kynsisalonkiin"],
  excerpt: "Asiakas kehui kynsiä, maksoi eikä enää palannut. Useimmiten hän vain unohti. Kolme pientä tapaa pitää salonkisi hänen kalenterissaan.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-khach-moi-khong-quay-lai"),
    alt: "Piirroskuva: vasemmalla salongin omistaja viininpunaisessa paidassa ja kullanvärisessä esiliinassa laskin kädessä, oikealla asiakas",
  },
  takeaways: [
    "Laske, montako uutta asiakasta kävi viime kuussa ja moniko palasi. Esimerkissä **40 uudesta palasi 10**.",
    "Kukaan ei moittinut. Heillä oli kiire, ja he menivät sinne, minne oli helppo mennä.",
    "Kolme tapaa: **uusi aika jo kassalla, toiveet muistiin ja kuulumisten kysyminen kolmen päivän päästä**.",
    "Älä myy mitään kuulumisviestissä äläkä painosta varaamaan.",
    "Esimerkissä 8 palaavaa asiakasta lisää × 50 € on **400 €**.",
  ],
  intro: [
    "Asiakkaan palaaminen salonkiin ratkeaa usein kassalla ja muutaman päivän sisällä käynnistä. Uusi asiakas kehuu kynsiään, maksaa ja lähtee, etkä näe häntä enää. Jäät miettimään, mikä meni pieleen. Usein mikään ei mennyt.",
    "Tämä artikkeli kuuluu videoon ”Miksi tyytyväinen uusi asiakas ei palaa?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja asiakas Laura ovat keksittyjä hahmoja, ja luvut ovat esimerkkejä. Valmiit lauseet, viestit ja lisälaskut on kirjoitettu tähän sinun käyttöösi.",
  ],
  sections: [
    {
      id: "laske-palaavat",
      title: "Laske ensin, moniko palasi",
      blocks: [
        { p: "Hanna avaa kirjansa. Viime kuussa oli 40 uutta asiakasta, ja vain 10 heistä palasi. Se on 10 ÷ 40 eli 25 prosenttia, ja 30 ihmistä jäi tulematta. Ennen laskemista salonki oli tuntunut vilkkaalta, koska joka päivä ovesta tuli joku uusi." },
        { img: { src: shot("khach-moi-quay-lai-truoc"), w: 900, h: 980, alt: "Videon kaavio: 40 uutta asiakasta, 10 palasi, 30 ei palannut, merkitty esimerkiksi", caption: "Ennen: 40 uudesta asiakkaasta palasi 10." } },
        { p: "Anna asiakkaille aikaa. Loppukuusta käynyt tarvitsee uudet kynnet ehkä vasta kolmen viikon päästä. Ota siis yhden kuukauden uudet asiakkaat ja laske palanneet seuraavan kuun lopussa. Laske joka kerta samalla tavalla." },
        { p: "VaraaAissa [asiakaskirja](lesson:khach-hang) syntyy varauksista itsestään. Siitä näet uudet asiakkaat 30 päivän ajalta, palaavien osuuden ja ryhmän, jossa ovat pitkään poissa olleet asiakkaat." },
      ],
    },
    {
      id: "he-unohtivat",
      title: "He eivät moittineet, he unohtivat",
      blocks: [
        { p: "Hanna kysyy asiaa muutamalta. ”Kynnet olivat hienot. Minä vain unohdin.” Asiakkailla oli kiire, ja kun vanhat kynnet piti uusia, he menivät sinne, minne oli helppo mennä." },
        { p: "Kysy myös omilta asiakkailtasi, sillä syy voi olla toinen. Pitkää odotusta, epäselviä hintoja tai hankalaa ajanvarausta ei korjata ystävällisellä viestillä. Tee vastaamisesta helppoa:" },
        { note: "”Hei, Hanna täällä kynsisalongista. Emme ole nähneet hetkeen, ja haluaisin kehittää toimintaamme. Jäikö viime kerralla jokin harmittamaan?” Kiitä jokaisesta vastauksesta äläkä ala väitellä.", kind: "tip", title: "Viesti entiselle asiakkaalle" },
        { p: "Jos moni mainitsee saman ongelman, korjaa se ensin. Jos he vain unohtivat, seuraavat kolme tapaa auttavat." },
      ],
    },
    {
      id: "kolme-tapaa",
      title: "Kolme tapaa, joilla asiakas palaa",
      blocks: [
        { h3: "1. Varaa uusi aika jo kassalla" },
        { p: "Asiakas katselee kynsiään ja hymyilee. Hanna kysyy: ”Kolmen viikon päästä, varataanko sama aika?” Kysymyksessä on valmiina päivä ja kellonaika, joten asiakas voi vastata kyllä tai ehdottaa muutosta. ”Nähdään taas” tuo hymyn mutta ei varausta." },
        { img: { src: shot("hen-lan-sau-luc-tinh-tien"), w: 900, h: 980, alt: "Videon kuva ”Uusi aika jo kassalla” ja Hannan lause: ”3 viikon päästä, sama aika?”", caption: "Ehdota päivää ja kellonaikaa." } },
        { h3: "2. Kirjaa toiveet muistiin" },
        { p: "Hannan muistiinpano Laurasta on yksi rivi: maitoinen roosa, lyhyet, perjantaisin. Seuraavalla kerralla kenenkään ei tarvitse kysyä kaikkea alusta, ja sopiva päiväkin on tiedossa." },
        { img: { src: shot("ghi-lai-so-thich-khach"), w: 900, h: 980, alt: "Videon kuva ”Kirjaa toiveet muistiin”: asiakas Laura, maitoinen roosa, lyhyet, perjantaisin", caption: "Yksi rivi asiakasta kohden riittää." } },
        { h3: "3. Kysy kuulumisia kolmen päivän päästä" },
        { p: "”Ovatko kynnet pysyneet hyvinä?” Kolmessa päivässä asiakas on käyttänyt käsiään tavalliseen tapaan ja tietää, jos jokin kohta nousee tai tarttuu kiinni. Jos on ongelma, kuulet siitä ensimmäisenä. Jos ei ole, hän muisti salonkisi taas kerran." },
        { note: "Kysy vain, miten kynnet voivat. Ei tarjouksia eikä hinnastoa. Laita viesti asiakkaille, jotka ovat antaneet siihen luvan, ja tarkista suoramarkkinointia ja henkilötietoja koskevat säännöt omassa maassasi.", kind: "warn", title: "Älä myy tässä viestissä" },
      ],
    },
    {
      id: "valmiit-lauseet",
      title: "Mitä sanot kassalla",
      blocks: [
        {
          table: {
            head: ["Asiakas sanoo", "Sinä sanot"],
            rows: [
              ["”Joo, varataan se”", "”Hienoa, aika on nyt sinun. Jos tulee muutoksia, ilmoita edellisenä päivänä.”"],
              ["”En tiedä vielä aikataulujani”", "”Ei haittaa. Laitan sinulle linkin, niin voit valita ajan silloin, kun sinulle sopii.”"],
              ["”Soittelen myöhemmin”", "”Kiva. Nämä näyttävät hyviltä noin kolme viikkoa, pidä se mielessä.”"],
              ["”Asun aika kaukana”", "”Laita viestiä, kun olet taas täälläpäin, niin etsin sinulle ajan.”"],
            ],
          },
        },
        { p: "Kysy vain kerran. Toinen kehotus tekee mukavasta käynnistä kiusallisen. Anna mieluummin [varauslinkki](lesson:chia-se-link), niin asiakas voi varata vaikka iltakymmeneltä, kun hän viimein muistaa asian." },
        { p: "[Kanta-asiakaskortti](lesson:the-khach-quen) on pieni lisäsyy palata, varsinkin jos ensimmäinen leima on jo valmiina. Se täydentää kolmea tapaa mutta ei korvaa niitä." },
      ],
    },
    {
      id: "seuraava-kuukausi",
      title: "Seuraavassa kuussa 18 palasi: 400 euroa lisää",
      blocks: [
        { p: "Seuraavassa kuussa uusia asiakkaita on taas 40, ja heistä 18 palaa. Osuus nousee 25 prosentista 45 prosenttiin, vaikka uusia asiakkaita on yhtä paljon kuin ennen. Mainontaan ei mennyt lisää rahaa." },
        { img: { src: shot("khach-moi-quay-lai-sau"), w: 900, h: 980, alt: "Videon kaavio: 40 uutta asiakasta, 18 palasi, 22 ei palannut, merkitty esimerkiksi", caption: "Jälkeen: 40 uudesta asiakkaasta palasi 18." } },
        { p: "Kahdeksan asiakasta lisää, 50 euroa jokaiselta, on 400 euroa. Taulukossa on vain toisen käynnin myynti, kun uusia asiakkaita on 40 ja käynti maksaa 50 euroa. Viimeinen rivi on lisätty esimerkiksi, eikä se ole videossa." },
        {
          table: {
            head: ["Palasi", "Osuus", "Toisen käynnin myynti"],
            rows: [
              ["10/40", "25 %", "500 €"],
              ["18/40", "45 %", "900 €"],
              ["24/40", "60 %", "1 200 €"],
            ],
          },
        },
        { p: "Luvut ovat myyntiä, eivät voittoa. Niistä maksetaan vielä arvonlisävero (Suomessa yleinen verokanta on 25,5 % vuonna 2026), tarvikkeet, palkat ja vuokra. Oma muutoksesi voi olla pienempi tai hitaampi, ja siksi kannattaa laskea." },
      ],
    },
  ],
  howTo: {
    title: "Opettele tavat neljässä viikossa",
    id: "neljan-viikon-suunnitelma",
    after: "seuraava-kuukausi",
    lead: "Lisää yksi asia viikossa, niin koko tiimi pysyy mukana.",
    steps: [
      { name: "Viikko 1: laske", text: "Kirjaa viime kuun uudet asiakkaat ja se, moniko heistä on palannut." },
      { name: "Viikko 2: varaa kassalla", text: "Teippaa kassan viereen lause ”Kolmen viikon päästä, varataanko sama aika?” Maksun vastaanottaja kysyy sen." },
      { name: "Viikko 3: kirjaa toiveet", text: "Jokaisesta asiakkaasta yksi rivi: sävy, pituus ja mieluisin päivä." },
      { name: "Viikko 4: kysy kuulumisia", text: "Katso joka aamu, ketkä uudet asiakkaat kävivät kolme päivää sitten, ja laita heille lyhyt viesti." },
      { name: "Seuraavan kuun loppu: laske uudelleen", text: "Laske samalla tavalla kuin ennen ja vertaa lukuja." },
    ],
  },
  faq: [
    { q: "Miksi uusi asiakas ei palaa salonkiin?", a: "Tässä tarinassa asiakkaat pitivät kynsistään ja vain unohtivat. Sinun asiakkaillasi voi olla muita syitä, joten kysy muutamalta. Jos moni mainitsee saman asian, esimerkiksi odottamisen, korjaa se ensin." },
    { q: "Miten ehdotan uutta aikaa painostamatta?", a: "Ehdota kerran tarkkaa päivää ja kellonaikaa, kun asiakas maksaa: ”Kolmen viikon päästä, varataanko sama aika?” Jos hän ei halua varata vielä, anna varauslinkki ja jätä asia siihen." },
    { q: "Moniko uusi asiakas palaa yleensä?", a: "Kaikille sopivaa lukua ei ole. Keskustan salonki ja lähiön salonki ovat eri tilanteessa. Vertaa omia kuukausiasi keskenään ja laske aina samalla tavalla." },
    { q: "Kannattaako toisesta käynnistä antaa alennus?", a: "Jos asiakas vain unohti, kokeile ensin muistuttamista ja valmista aikaa. Alennuksen saavat nekin, jotka olisivat palanneet muutenkin. Leimakorttia on helpompi hallita, koska päätät itse leimojen määrän ja palkinnon." },
    { q: "Mitä kirjoitan asiakkaalle käynnin jälkeen?", a: "Yksi kysymys riittää: ”Ovatko kynnet pysyneet hyvinä?” Lähetä viesti noin kolmen päivän päästä ilman mitään tarjousta." },
  ],
  related: ["khach-noi-lam-tu-nhien", "tra-loi-danh-gia-1-sao", "khach-hang", "the-khach-quen"],
};

export default article;
