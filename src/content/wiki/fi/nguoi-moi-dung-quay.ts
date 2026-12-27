import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nguoi-moi-dung-quay/${name}.webp`;
const shot = (name: string) => `/wiki/nguoi-moi-dung-quay/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-vastaanottovirkailija-puhelimessa",
  lesson: "nguoi-moi-dung-quay",
  category: "salon",
  title: "Salongin vastaanottovirkailija aloittaa: viisi lausetta ja kymmenen minuutin harjoitus",
  metaTitle: "Salongin vastaanottovirkailija: 5 tärkeää lausetta",
  metaDescription:
    "Uusi salongin vastaanottovirkailija pärjää viidellä lauseella: puhelu, hinta, täysi päivä, odotus ja ”en tiedä”. Mukana valmis kortti ja harjoitusohjelma.",
  keyword: "salongin vastaanottovirkailija",
  keywords: ["puhelimeen vastaaminen salongissa", "vastaanoton perehdytys", "hinnan kertominen puhelimessa", "hankala asiakas puhelimessa", "kampaamon vastaanotto"],
  excerpt: "Ensimmäisenä päivänä Emma jännittää, kun asiakas kysyy hintaa. Hanna kirjoittaa viisi lausetta kortille, Lina esittää hankalaa asiakasta ja iltapäivällä jännitys on poissa.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-nguoi-moi-dung-quay"),
    alt: "Piirroskuva: vasemmalla vaaleanruskeatukkainen vastaanottovirkailija puhuu puhelimessa valkoisen tiskin takana, oikealla asiakas",
  },
  takeaways: [
    "Kirjoita **viisi lausetta** pienelle kortille ja pidä se puhelimen vieressä.",
    "Kerro hinta heti ja **lähetä sitten hinnasto**.",
    "Kun päivä on täynnä, tarjoa **kahta tarkkaa aikaa**.",
    "Aina ei tarvitse tietää. Sano, milloin soitat, ja **soita ajoissa takaisin**.",
    "Harjoitelkaa kymmenen minuuttia niin, että joku esittää hankalaa asiakasta.",
  ],
  intro: [
    "Salongin vastaanottovirkailija on usein ensimmäinen ääni, jonka asiakas kuulee. Emmalla on ensimmäinen työpäivä. Puhelin soi, ja asiakas kysyy, paljonko jalkahoito maksaa. Emma jännittää: ”Öö… en tiedä.”",
    "Tämä artikkeli kuuluu videoon ”Uusi vastaanotossa: viisi lausetta ulkoa” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja hinnat ovat esimerkkejä. Vastaukset hankalille asiakkaille, soittolista ja viiden päivän ohjelma on lisätty tähän artikkeliin. Voit kopioida ne omaan salonkiisi.",
  ],
  sections: [
    {
      id: "miksi-puhelin-jannittaa",
      title: "Miksi puhelin jännittää?",
      blocks: [
        { p: "Uudella kynsiteknikolla on joku viereisessä pöydässä. Vastaanotossa ollaan yksin puhelimen kanssa, eikä kukaan tiedä, mitä seuraavaksi kysytään. Emma ei ole huono työssään. Häneltä puuttuu vain ensimmäinen lause." },
        { p: "Kolmisivuisen hinnaston opettelu ulkoa ei auta paljon. Hanna kirjoittaa viisi lausetta pienelle kortille ja jättää sen puhelimen viereen. Valmiin lauseen osaa lukea ääneen, vaikka jännittäisi." },
      ],
    },
    {
      id: "viisi-lausetta",
      title: "Viisi lausetta kortille",
      blocks: [
        {
          table: {
            head: ["Tilanne", "Sano näin", "Miksi se toimii"],
            rows: [
              ["1. Vastaat puhelimeen", "”Hannan luona, Emma puhelimessa.”", "Asiakas tietää, minne soitti ja kenen kanssa puhuu"],
              ["2. Asiakas kysyy hintaa", "”Jalkahoito on 60 euroa. Lähetän sinulle hinnaston.”", "Hinta heti, yksityiskohdat perässä"],
              ["3. Tänään on täyttä", "”Huomenna kymmeneltä tai kahdelta. Kumpi sopii?”", "Kahdesta on helppo valita"],
              ["4. Asiakas odottaa", "”Vielä noin kymmenen minuuttia. Maistuisiko tee?”", "Odotus tuntuu lyhyemmältä, kun tietää sen keston"],
              ["5. Et tiedä", "”Selvitän asian ja soitan ennen viittä.”", "Selvä lupaus ja selvä aika"],
            ],
          },
        },
        { p: "Vaihda tilalle oman salonkisi nimi, hinnat ja ajat, ja tulosta kortti isolla tekstillä. Jos jokin lause kuulostaa Emman suussa jäykältä, hän saa sanoa sen omalla tavallaan." },
      ],
    },
    {
      id: "hinta-ja-taysi-paiva",
      title: "Hinta ja täysi päivä: lauseet, joista syntyy varauksia",
      blocks: [
        { img: { src: shot("khach-hoi-gia"), w: 900, h: 980, alt: "Videon kuva ”Asiakas kysyy hintaa”: Emman viesti ”60 €. Lähetän sinulle hinnaston.”", caption: "Ensin hinta, sitten hinnasto." } },
        { p: "”Se riippuu” ei ole vastaus. Jos palvelulla on yksi hinta, sano se. Jos hintoja on useita, kerro alkuhinta ja se, mikä sitä muuttaa: ”Pidennykset alkavat 70 eurosta. Lisäpituus maksaa enemmän, ja kerromme hinnan ennen kuin aloitamme.” 70 euroa on esimerkki, joten käytä omia hintojasi." },
        { p: "Kysy sitten: ”Haluaisitko tulla tänään vai huomenna?” Moni hintaa kysyvä on jo valmis varaamaan. Kun [hinnasto](lesson:bang-gia) on tehty valmiiksi, sen lähettää hetkessä." },
        { img: { src: shot("hom-nay-het-cho"), w: 900, h: 980, alt: "Videon kuva ”Tänään on täyttä”: Emman viesti ”Huomenna klo 10 tai 14, kumpi sopii?”", caption: "Yksi aika aamupäivällä, toinen iltapäivällä." } },
        { p: "Jotta Emma voi tarjota kahta aikaa, hänen pitää nähdä vapaat ajat. VaraaAissa hän avaa [ajanvarauskalenterin](lesson:lich-hen), näkee jokaisen tekijän oman sarakkeen ja lisää varauksen puhelun aikana. Jos kumpikaan aika ei sovi, hän lähettää varauslinkin." },
        { p: "Ennen puhelun loppua Emma kertaa tiedot: nimi, puhelinnumero, palvelu, päivä ja kellonaika sekä tekijä, jos asiakas toivoi tiettyä. Se riittää varaukseen. Älä kysy syntymäaikaa tai kotiosoitetta, jos käynti ei niitä vaadi." },
      ],
    },
    {
      id: "asiakas-odottaa",
      title: "Kun asiakas odottaa, kerro oikea aika",
      blocks: [
        { img: { src: shot("khach-phai-cho"), w: 900, h: 980, alt: "Videon kuva ”Asiakas odottaa”: Emman viesti ”Vielä noin 10 minuuttia. Maistuisiko tee?”", caption: "Minuutit ja kuppi teetä." } },
        { p: "”Ihan pieni hetki” voi tarkoittaa mitä tahansa. Emma kysyy ensin tekijältä ja kertoo ajan vasta sitten. Jos olet epävarma, sano 15 minuuttia ja ole valmis kymmenessä. Toisin päin asiakas pettyy." },
        { p: "Jos aika kuluu umpeen eikä tekijä ole vielä valmis, käy kertomassa se. Kiireinen asiakas saa itse valita: odottaako hän, vaihtaako hän tekijää vai ottaako hän toisen ajan." },
      ],
    },
    {
      id: "kun-et-tieda",
      title: "Viides lause on tärkein",
      blocks: [
        { img: { src: shot("khi-khong-biet"), w: 900, h: 980, alt: "Videon kuva ”Kun et tiedä”: Emman viesti ”Selvitän ja soitan ennen klo 17.”", caption: "Kun annat kellonajan, asiakas voi odottaa rauhassa." } },
        { p: "Uusi työntekijä arvaa helposti, koska ei halua vaikuttaa tyhmältä. Väärä hinta tai aika, jota ei ole, on paljon hankalampi korjata kuin rehellinen ”selvitän asian”. Hanna sanoo Emmalle, että aina ei tarvitse tietää, kunhan soittaa takaisin." },
        { p: "Kiireessä luvatut puhelut unohtuvat, joten kirjoita ne paperille. Jos viimeinen ruutu on tyhjä, joku odottaa vielä soittoasi:" },
        {
          table: {
            head: ["Nimi ja numero", "Mitä kysyi", "Keneltä selvität", "Soita ennen", "Soitettu"],
            rows: [
              ["Sari, 04…", "Hiukset morsiamelle ja kolmelle ystävälle", "Leo", "klo 17", "✓ 16.40"],
              ["Julia, 04…", "Oman ja tyttären ajan siirto", "Lina", "klo 12", ""],
            ],
          },
        },
        { p: "Eikö vastausta ole vielä viideltä? Soita silti: ”Emma täällä. En ole vielä tavoittanut Leoa. Soitan sinulle huomenna kymmeneltä.”" },
        { p: "Osa puheluista siirretään suoraan omistajalle tai esihenkilölle: kutina, turvotus tai kipu käynnin jälkeen, hyvitys tai toive halvemmasta hinnasta. Terveyteen liittyvissä kysymyksissä älä suosittele lääkkeitä äläkä sano, että kyllä se menee ohi. Lue myös, mitä tehdä, kun [silmiä kutittaa ripsien laiton jälkeen](lesson:noi-mi-bi-ngua-mat)." },
      ],
    },
    {
      id: "kymmenen-minuutin-harjoitus",
      title: "Kymmenen minuuttia hankalan asiakkaan kanssa",
      blocks: [
        { p: "Lina esittää asiakasta, ja Emmalla on kädessään oikea puhelin. He käyvät kaikki viisi lausetta läpi. Lopuksi Lina kertoo yhden asian, joka meni hyvin, ja yhden, jota voi vielä parantaa. Iltapäivällä jännitys on poissa. Asiakkaan esittäjä voi käyttää näitä:" },
        {
          table: {
            head: ["Asiakas sanoo", "Vastaanotto voi vastata"],
            rows: [
              ["”Onpa kallista. Toisessa paikassa on halvempaa.”", "”Meillä hinta on 60 euroa. Lähetän sinulle tiedon siitä, mitä siihen kuuluu.”"],
              ["”Minun on päästävä tänään viideltä.”", "”Viideltä on jo varattu. Vapaata on tänään seitsemältä tai huomenna kymmeneltä.”"],
              ["”Olen odottanut jo ikuisuuden.”", "”Olen pahoillani. Kysyn heti ja tulen kertomaan, montako minuuttia menee.”"],
              ["”Miten et voi tietää tuota?”", "”Olen uusi täällä. Selvitän asian ja soitan ennen viittä.”"],
            ],
          },
        },
        { note: "Älä ota puhelinta toisen kädestä kesken puhelun. Odota, että asiakas on lopettanut, ja juttele asiasta vasta sitten.", kind: "tip", title: "Omistajalle" },
        { p: "Kysy viikon lopussa Emmalta, mitä asiakkaat kysyvät useimmin. Kun sama kysymys toistuu kolme kertaa, kirjoita vastaus kortin kääntöpuolelle. Myös uusi tekijä tarvitsee tukea: katso [uuden tekijän ensimmäinen viikko](lesson:tuan-dau-cua-tho-moi)." },
      ],
    },
  ],
  howTo: {
    title: "Viiden päivän harjoitusohjelma vastaanottoon",
    id: "viiden-paivan-ohjelma",
    after: "kymmenen-minuutin-harjoitus",
    lead: "Kymmenen minuuttia päivässä ennen ovien avaamista.",
    steps: [
      { name: "Päivä 1: viisi lausetta", text: "Lue lauseet ääneen ja harjoitelkaa yksi kierros. Joku on lähellä, kun oikea puhelin soi." },
      { name: "Päivä 2: hinnat", text: "Kysele viiden suosituimman palvelun hinnat. Hinnastosta saa katsoa." },
      { name: "Päivä 3: kalenteri", text: "Lisää, siirrä ja peru yksi kokeiluvaraus. Harjoittele kahden ajan tarjoamista." },
      { name: "Päivä 4: hankalat asiakkaat", text: "Käykää läpi taulukon neljä tilannetta ja vaihtakaa sitten rooleja." },
      { name: "Päivä 5: itsenäisesti", text: "Tukihenkilö istuu kauempana. Illalla jokaisessa Soitettu-sarakkeen ruudussa pitäisi olla merkki." },
    ],
  },
  faq: [
    { q: "Mitä vastaanottovirkailijan pitää osata ensimmäisenä päivänä?", a: "Vastata puhelimeen, kertoa tärkeimpien palvelujen hinnat, tarjota vapaata aikaa, kertoa odotuksesta ja sanoa, että selvittää asian. Muun ehtii oppia viikon aikana." },
    { q: "Kannattaako hinta kertoa puhelimessa?", a: "Kannattaa. Kerro hinta, lähetä hinnasto ja kysy, mikä päivä sopii. Jos hinta vaihtelee, kerro alkuhinta ja se, mikä hintaan vaikuttaa." },
    { q: "Mitä sanotaan, kun salonki on täynnä?", a: "Tarjoa kahta lähintä vapaata aikaa, esimerkiksi huomenna kymmeneltä tai kahdelta. Jos kumpikaan ei sovi, lähetä varauslinkki, josta asiakas näkee vapaat ajat itse." },
    { q: "Entä jos vastaanotto kertoi väärän hinnan?", a: "Soita asiakkaalle pian, pyydä anteeksi ja kerro oikea hinta ennen käyntiä. Katso sitten hinnastoa. Jos sitä on vaikea lukea, korjaa se." },
  ],
  related: ["tuan-dau-cua-tho-moi", "lich-hen", "mat-khach-vi-dat-lich-tin-nhan", "quy-trinh-mot-trang"],
};

export default article;
