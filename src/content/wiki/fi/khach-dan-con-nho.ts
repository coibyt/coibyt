import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dan-con-nho/${name}.webp`;
const shot = (name: string) => `/wiki/khach-dan-con-nho/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "lapsi-mukana-kynsisalongissa",
  lesson: "khach-dan-con-nho",
  category: "salon",
  title: "Lapsi mukana kynsisalongissa: näin käynti on turvallinen kaikille",
  metaTitle: "Lapsi mukana kynsisalongissa: turvallisuus ensin",
  metaDescription:
    "Lapsi mukana kynsisalongissa vilkkaana lauantaina? Järjestä oma nurkka, tee käsi kerrallaan, puhu vanhemmalle suoraan ja tarjoa varatessa rauhallista aikaa.",
  keyword: "lapsi mukana kynsisalongissa",
  keywords: ["voiko lapsen ottaa mukaan kynsihoitoon", "lasten nurkka salonkiin", "kynsisalongin turvallisuus", "salongin säännöt lapsille", "äiti ja lapsi kynsisalongissa"],
  excerpt: "Lauantai on täynnä, ja kolmevuotias kurottaa lakkapulloa. Kolme asiaa, jotka voit tehdä heti, ja yksi rivi varaussivulle seuraavaa kertaa varten.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-dan-con-nho"),
    alt: "Piirroskuva kynsisalongista: vasemmalla äiti ja vilkas pieni poika, oikealla omistaja näyttää kahta sormea",
  },
  takeaways: [
    "Mieti ensin **turvallisuutta** ja vasta sitten melua. Salongissa on teräviä välineitä, kemikaaleja, kuumia lamppuja ja johtoja.",
    "Kolme asiaa heti: **oma nurkka** kaukana työpöydistä, **käsi kerrallaan** ja **suora sana vanhemmalle**.",
    "Tekijä, jolla on sakset kädessä, ei voi vahtia lasta. **Vanhempi huolehtii lapsesta.**",
    "Lisää varaussivulle: jos lapsi tulee mukaan, kerro etukäteen, niin etsimme rauhallisen ajan.",
    "Pidä kemikaalit ja terävät välineet aina lapsen ulottumattomissa, myös silloin, kun lapsia ei ole tulossa.",
  ],
  intro: [
    "Kun asiakkaalla on lapsi mukana kynsisalongissa, hoitajaa ei yleensä ole löytynyt, ja äiti on jo ovella valmis pyytämään anteeksi. Tässä tarinassa on lauantai ja kaikki tuolit ovat täynnä. Kolmevuotias juoksee ympäri salonkia ja kurottaa lakkapulloa. Viereinen asiakas kurtistaa kulmiaan, ja äiti aikoo jo lähteä.",
    "Tämä artikkeli kuuluu videoon ”Asiakkaalla on lapsi mukana ja salonki täynnä: mitä teet?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, äiti ja lapsi ovat keksittyjä hahmoja. Turvallisuustaulukko ja valmiit lauseet on lisätty tähän.",
  ],
  sections: [
    {
      id: "turvallisuus-ensin",
      title: "Turvallisuus ensin",
      blocks: [
        { p: "Huolia on monta: viereinen asiakas häiriintyy, äitiä nolottaa, eikä tekijä pysty keskittymään. Hanna miettii silti eniten turvallisuutta. Kynsisalonki on tehty aikuisille, jotka istuvat paikallaan. Kolmevuotias on suunnilleen pöydän korkuinen, joten pihdit ovat juuri hänen silmiensä tasolla." },
        { img: { src: shot("khong-phai-cho-chay-choi"), w: 900, h: 980, alt: "Videon kuva ”Ei juoksupaikka”: sakset ja viilakone ovat teräviä, poistoaine ja liima kemikaaleja, lamput ja johdot kuumia ja niihin voi kompastua", caption: "Kolme asiaa, joita kannattaa varoa." } },
        { p: "Kyykisty ja katso salonkiasi lapsen korkeudelta. Siihen, mihin sinä yllät, lapsikin yltää:" },
        {
          table: {
            head: ["Salongissa on", "Miksi se on riski", "Missä säilytät"],
            rows: [
              ["Sakset, pihdit, viilakone ja terät", "Terävä väline viiltää hetkessä", "Laatikossa tai kannellisessa rasiassa, ei pöydän reunalla"],
              ["Geelinpoistoaine, liima, desinfiointiaine", "Ei saa niellä, eikä ainetta saa joutua iholle tai silmiin", "Ylähyllyllä tai lukitussa kaapissa, korkki kiinni heti käytön jälkeen"],
              ["Lamput ja johdot", "Kuumia, ja johtoon voi kompastua tai lampun vetää alas", "Johdot seinän vieressä ja sidottuina pöydän alle"],
              ["Kivet ja pienet koristeet", "Pieni lapsi laittaa tavaroita suuhunsa", "Suljetuissa rasioissa, lattia lakaistaan joka työn jälkeen"],
              ["Ulko-ovi", "Lapsi on kadulla hetkessä", "Ovikello oveen ja lapsen nurkka salongin perälle"],
            ],
          },
        },
        { note: "Jos lapsi nielee kemikaalia tai sitä joutuu silmiin, soita heti Myrkytystietokeskukseen tai hätänumeroon 112 ja pidä pullo kädessäsi. Kirjoita numerot valmiiksi tiskin viereen.", kind: "warn", title: "Hätänumerot tiskille" },
      ],
    },
    {
      id: "kolme-asiaa-heti",
      title: "Kolme asiaa heti, myös täytenä päivänä",
      blocks: [
        { h3: "1. Lapselle oma nurkka, kaukana työpöydistä" },
        { p: "Pieni tuoli, paperia ja kyniä riittää. Valitse paikka, jonka äiti näkee omalta tuoliltaan. Sen pitää olla kaukana kemikaaleista ja viilauspölystä, eikä se saa olla tekijöiden kulkureitillä. Lelujen pitää olla isoja ja helppoja pyyhkiä, eikä niissä saa olla irto-osia." },
        { img: { src: shot("goc-rieng-cho-be"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä asiasta ”Lapselle oma nurkka”: kaukana työpöydistä, pieni tuoli, paperia ja kyniä", caption: "1: pieni nurkka, kaukana työpöydistä." } },
        { h3: "2. Käsi kerrallaan" },
        { p: "Usein tekijä vuorottelee: toinen käsi on lampussa ja toista lakataan. Kun lapsi on mukana, tee ensin toinen käsi valmiiksi. Silloin äidillä on koko ajan yksi käsi vapaana lapselle, vesipullolle ja lattialle pudonneelle kynälle." },
        { img: { src: shot("lam-tung-tay-mot"), w: 900, h: 980, alt: "Videon kuva toisesta asiasta ”Käsi kerrallaan”: äidillä yksi käsi vapaana", caption: "2: äidillä on aina yksi käsi vapaana." } },
        { p: "Tähän voi mennä vähän enemmän aikaa. Kun tiedät lapsesta etukäteen, varaa esimerkiksi 15 minuuttia lisää ja korjaa lukua kokemuksen mukaan. Jos päivässä ei ole väljyyttä, ehdota yksinkertaisempia kynsiä. Kovetusaikaa ei lyhennetä koskaan." },
        { h3: "3. Kerro äidille suoraan" },
        { p: "Hanna sanoo: ”Pöydällä on teräviä välineitä. Voisiko hän istua tässä nurkassa?” Lauseessa on syy ja paikka, eikä se moiti lasta. Tekijällä on sakset kädessä, joten hän ei voi vahtia lasta. Se on äidin tehtävä. Sano tämä ennen aloitusta. Kun pullo on jo kaatunut, sama lause kuulostaa moitteelta." },
      ],
    },
    {
      id: "mita-sanot",
      title: "Mitä sanot äidille, lapselle ja muille asiakkaille",
      blocks: [
        {
          table: {
            head: ["Tilanne", "Voit sanoa"],
            rows: [
              ["Äiti: ”Tullaan ehkä toisella kertaa…”", "”Ei mitään hätää. Hän voi piirtää tuossa, ja tehdään käsi kerrallaan.”"],
              ["Lapsi tulee takaisin pöydän viereen", "”Pidän pienen tauon. Veisitkö hänet takaisin nurkkaan? Tässä on sakset.”"],
              ["Viereinen asiakas häiriintyy", "”Pahoittelut melusta. Haluaisitko siirtyä rauhallisempaan pöytään?”"],
              ["Lapselle", "”Piirtäisitkö minulle kukan? Laitetaan se seinälle.”"],
              ["Lapsi on väsynyt eikä jaksa enää", "”Tehdään tämä käsi valmiiksi ja varataan toiselle kädelle aika tiistaiaamuksi. Silloin on rauhallisempaa.”"],
            ],
          },
        },
        { p: "Kerro tekijöille, että he saavat keskeyttää työn aina, kun lapsi tulee lähelle. Kenenkään ei myöskään pidä luvata vahtia lasta, ei edes hiljaisena hetkenä. Kun seuraava asiakas tulee, kukaan ei enää katso lapsen perään, mutta äiti luulee, että joku katsoo." },
      ],
    },
    {
      id: "varaussivulle",
      title: "Lisää tieto varaussivulle ja tarjoa rauhallista aikaa",
      blocks: [
        { p: "Noilla kolmella asialla selviää lauantaista. Seuraavaa kertaa varten Hanna lisää varaussivulle: jos lapsi tulee mukaan, kerro etukäteen. Etsimme rauhallisen ajan." },
        { img: { src: shot("ghi-tren-trang-dat-lich"), w: 900, h: 980, alt: "Videon kuva ”Varaussivu”: lapsi mukana, kerro meille etukäteen; tiistaiaamu on rauhallinen ja tilaa on hyvin", caption: "Asiakas tietää etukäteen, ja salonki ehtii valmistautua." } },
        { note: "”Tuleeko lapsi mukaan? Kerro siitä meille etukäteen, niin etsimme rauhallisen ajan ja järjestämme lapselle paikan. Käytämme teräviä välineitä ja kemikaaleja, joten pyydämme sinua huolehtimaan lapsesta käynnin aikana.”", kind: "tip", title: "Teksti, jonka voit kopioida" },
        { p: "VaraaAissa voit kirjoittaa tämän [salongin sivun](lesson:ho-so-salon) esittelyyn tai palvelun kuvaukseen. Rauhalliset tunnit löydät, kun katsot [ajanvarauskalenterista](lesson:lich-hen) muutaman viime viikon. Perhe saa rauhallisen käynnin, ja sinä täytät ajan, joka jää usein tyhjäksi. Lisää aiheesta on artikkelissa [vilkkaista ja hiljaisista kuukausista](lesson:thang-dong-thang-vang)." },
        { p: "Tarinassa äiti varaa tiistaiaamun. Salongissa on rauhallista, ja lapsi värittää. Teillä voi olla niin ahdasta, ettei nurkalle löydy paikkaa. Kerro se silloin varaussivulla ystävällisesti ja ehdota, että asiakas tulee yksin. Se on mukavampi lukea kotona kuin kuulla ovella." },
      ],
    },
  ],
  howTo: {
    title: "Valmistele salonki yhdessä iltapäivässä",
    id: "valmistele-salonki",
    after: "varaussivulle",
    steps: [
      { name: "Katso lapsen korkeudelta", text: "Kyykisty ovella, työpöytien luona ja tiskillä. Siirrä pois kaikki terävä, kuuma ja kemikaalit, joihin yllät." },
      { name: "Tee nurkka", text: "Pieni tuoli, paperia ja kyniä paikkaan, jonka vanhempi näkee tuoliltaan." },
      { name: "Sovi tekijöiden kanssa", text: "Käsi kerrallaan, tauko, kun lapsi tulee lähelle, eikä kukaan lupaa vahtia lasta." },
      { name: "Kirjoita rivi varaussivulle", text: "Kerro etukäteen, etsimme rauhallisen ajan, ja vanhempi huolehtii lapsesta." },
      { name: "Laita hätänumerot esille", text: "Hätänumero 112 ja Myrkytystietokeskuksen numero puhelimen viereen." },
    ],
  },
  faq: [
    { q: "Voiko lapsen ottaa mukaan kynsisalonkiin?", a: "Se riippuu salongin tiloista. Jos lapselle on paikka kaukana työpöydistä ja vanhempi huolehtii hänestä, rauhallinen aika sopii usein hyvin. Jos paikkaa ei ole, kerro se varaussivulla." },
    { q: "Kuka vastaa lapsesta salongissa?", a: "Vanhempi huolehtii lapsesta. Salongin tehtävä on pitää terävät välineet ja kemikaalit lapsen ulottumattomissa. Kysy vakuutusyhtiöltäsi, mitä vakuutuksesi korvaa, jos jotain sattuu." },
    { q: "Mitä lasten nurkkaan tarvitaan?", a: "Pieni tuoli, paperia ja kyniä. Nurkan pitää olla kaukana työpöydistä ja vanhemman näkyvissä. Jätä pois kaikki, minkä lapsi voisi niellä, ja pyyhi paikka käytön jälkeen." },
    { q: "Entä jos muut asiakkaat valittavat?", a: "Pyydä anteeksi, tarjoa rauhallisempaa pöytää, jos sellainen on vapaana, ja pyydä vanhempaa viemään lapsi takaisin nurkkaan. Varaa ensi kerralla hiljaisempi aika." },
  ],
  related: ["lich-hen", "ho-so-salon", "thang-dong-thang-vang", "di-ung-hoa-chat"],
};

export default article;
