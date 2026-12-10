import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-spa/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "kylpylan-ja-hierontapaikan-verkkosivut",
  lesson: "web-spa",
  category: "website",
  title: "Kylpylän, hierontapaikan ja head span verkkosivut: hoitojen hinnasto, kosmetiikka, tarjoukset ja ajanvaraus verkossa",
  metaTitle: "Kylpylän ja hierontapaikan verkkosivut ajanvarauksella",
  metaDescription:
    "Näin teet kylpylän ja hierontapaikan verkkosivut Lumiere Spa- ja Kumo Head Spa -pohjista: hoitojen hinnasto, ihonhoito, kosmetiikka, lahjakortit ja ajanvaraus.",
  keyword: "kylpylän verkkosivut",
  keywords: [
    "hierontapaikan verkkosivut",
    "head spa verkkosivut",
    "kylpylän hinnasto verkossa",
    "kylpylän ajanvaraus verkossa",
    "kosmetiikan myynti kylpylän verkkosivuilla",
    "kylpylän lahjakortti",
  ],
  excerpt: "Kolme pohjaa kylpylöille: Lumiere Spa (hieronta, ihonhoito, meikki), Kumo Head Spa (rentouttava hiustenpesu ja päänahan hoito) ja Sen Vang (thai- ja vietnamilainen hieronta). Näin kirjoitat hoitojen hinnaston ja myyt kosmetiikkaa, lahjakortteja ja tarjouksia hiljaisiin aikoihin.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-spa-lumiere-ha-noi", 1200, 675),
    alt: "Lumiere Spa & Skin Hanoi -kylpylän verkkosivujen etusivu tietokoneella: vaaleanpunainen sävy, kuva rentoutuvasta asiakkaasta ja varauspainike",
  },
  takeaways: [
    "Kylpylöille on kolme pohjaa: **Lumiere Spa & Skin** (hieronta, ihonhoito, meikki), **Kumo Head Spa** (rentouttava hiustenpesu ja päänahan hoito) ja **Sen Vang Massage** (thai- ja vietnamilainen hieronta).",
    "Kylpyläasiakas ostaa **rentoutumisen tunteen**. Kuvat tiloista, hoidon vaiheittainen kuvaus ja selkeä kesto ovat tärkeämpiä kuin mainoslauseet.",
    "Merkitse hoidon **todellinen kesto** ja lisää siihen huoneen siivousaika, jotta huonetta ja hoitajaa ei varata päällekkäin.",
    "**Kosmetiikkakauppa** ja **lahjakortit** ovat valmiina pohjassa, ja ne sopivat kylpylälle erinomaisesti.",
    "**Tarjoukset lähtölaskennalla** auttavat täyttämään hiljaiset päiväajat.",
  ],
  intro: [
    "Kylpylää etsivä ihminen on usein väsynyt ja haluaa, että hänestä pidetään huolta. Hän valitsee paikan, jossa tilat ovat miellyttävät, hoidot on kuvattu selvästi ja ajan saa varattua heti ilman, että pitää lähettää viesti ja odottaa vastausta. Hyvät kylpylän verkkosivut antavat asiakkaalle tämän tunteen jo ensimmäiseltä sivulta ja antavat hänen valita itse hoidon, hoitajan ja ajan.",
    "Tässä artikkelissa käytämme VaraaAin [mallisivustojen](/website) kirjaston kylpyläpohjia, pääasiassa Hanoissa toimivaa Lumiere Spa & Skinia ja Da Nangissa toimivaa Kumo Head Spaa. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-spa",
      title: "Valitse kylpylällesi sopiva pohja",
      blocks: [
        {
          table: {
            head: ["Pohja", "Sopii", "Palveluryhmät"],
            rows: [
              ["Lumiere Spa & Skin", "Kylpylä, ihonhoitola, kylpylä jossa tehdään myös meikkejä", "Spa & hieronta; Kasvohoidot; Meikki"],
              ["Kumo Head Spa", "Head spa, rentouttava hiustenpesu, päänahan hoito", "Head spa -pesut; Päänahan hoito; Kehon rentoutus"],
              ["Sen Vang Massage", "Thaihieronta, vietnamilainen hieronta, akupainanta", "Thaihieronta; Vietnamilainen hieronta; Jalat & parihieronta"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa"), alt: "Lumiere-kylpylän etusivu puhelimessa: otsikko tunnista vain itsellesi ja kevyestä hehkusta sekä ajanvarauspainike", caption: "Lumiere Spa & Skin -pohja: kevyt ja ilmava. Kuvassa vietnaminkielinen näkymä." } },
        { img: { ...img("trang-chu-website-goi-dau-duong-sinh"), alt: "Kumo Head Spa -sivujen etusivu: iso kuva asiakkaasta makaamassa hiustenpesussa veden valuessa, vihreä värimaailma", caption: "Kumo Head Spa -pohja head spa -paikalle." } },
        { p: "Paikka, jossa tehdään sekä head spa -hoitoja että hierontaa, voi käyttää Kumo-pohjaa ja lisätä siihen hierontaryhmän, tai Lumiere-pohjaa ja lisätä siihen head spa -ryhmän. Valitse pohja, jossa on pääpalvelusi, ja lisää loput myöhemmin." },
      ],
    },
    {
      id: "bang-gia-lieu-trinh",
      title: "Hoitojen hinnasto: nimi, kesto, hinta ja vaiheittainen kuvaus",
      blocks: [
        { p: "Lumiere-pohjassa koko kehon rentouttava hieronta maksaa 450 000 VND ja kestää 60 minuuttia, aromaterapiahieronta 500 000 VND, kuumakivihieronta 750 000 VND ja 75 minuuttia sekä kosteuttava kasvohoito 550 000 VND ja 60 minuuttia. Kumo-pohjassa tunnusomainen head spa -pesu maksaa 199 000 VND ja kestää 60 minuuttia, ja vesiputouspesu 259 000 VND ja 75 minuuttia. Vaihda luvut omiin hintoihisi kohdassa **Palvelut**." },
        { img: { ...img("bang-gia-massage-cham-soc-da"), alt: "Kylpylän hinnasto verkkosivuilla: koko kehon rentouttava hieronta 450 000 VND, aromaterapiahieronta 500 000 VND, kuumakivihieronta 750 000 VND ja Varaa-painike", caption: "Lumiere-pohjan Spa & hieronta -ryhmä." } },
        { p: "Hoidon kuvaus on se, mikä erottaa kylpylän toisesta. Kirjoita se lyhyesti siinä järjestyksessä, jossa asiakas kokee hoidon:" },
        {
          ol: [
            "Yrttijalkakylpy ja tervetuliaistee.",
            "Selän, hartioiden ja niskan hieronta sitruunaruohoöljyllä.",
            "Jalkojen ja käsien hieronta.",
            "Lämmin pyyhe ja 10 minuutin lepo inkivääriteen kanssa.",
          ],
        },
        { p: "Kuvauksen luettuaan asiakas osaa kuvitella hoitokerran ja ymmärtää, miksi hoito kestää niin kauan." },
        { note: "Huone pitää siivota ja pyyhkeet vaihtaa asiakkaiden välillä. Aseta **tauko palvelun jälkeen**, noin 10–15 minuuttia, niin sivusto jättää tämän ajan vapaaksi itsestään. Ohje on artikkelissa [palveluiden hallinta](lesson:dich-vu).", kind: "warn", title: "Muista huoneen siivousaika" },
        { p: "Kahden hengen hoidoissa, kuten parihieronnassa, kerro kuvauksessa selvästi, että hinta on kahdelle asiakkaalle ja hoitoon tarvitaan kaksi hoitajaa samaan aikaan. Pitkissä tai kalliissa hoidoissa ota käyttöön **käsiraha**, niin varaus pitää paremmin." },
      ],
    },
    {
      id: "my-pham-spa",
      title: "Myy kosmetiikkaa ja kotihoitotuotteita",
      blocks: [
        { p: "Ihonhoidon juuri saanut asiakas haluaa usein ostaa tuotteita, joita kylpylässä käytettiin. Lumiere-pohjan **Kauppa**-sivulla on valmiina hierontaöljyä, C-vitamiiniseerumia, huulipunaa ja lahjarasioita. Tuotteet on jaettu ryhmiin, ja sivulla on haku, **Tarjouksessa**-merkintä ja ostoskori." },
        { img: { ...img("cua-hang-my-pham-spa"), alt: "Lumiere-kylpylän kauppasivu: hoitajien suosikit, kuten hierontaöljy 420 000 VND ja C-vitamiiniseerumi 650 000 VND", caption: "Kosmetiikkakauppa: asiakas tilaa verkossa ja noutaa kylpylästä tai saa tuotteen kotiin." } },
        { p: "Laita esille vain tuotteet, joita oikeasti myyt, oikeilla kuvilla ja oikeilla hinnoilla. Kuvauksessa kannattaa kertoa, mille ihotyypille tuote sopii ja miten sitä käytetään. Uudet tilaukset näkyvät hallintapaneelissa, ja niiden käsittely neuvotaan artikkelissa [tuotteet ja tilaukset](lesson:san-pham-don-hang)." },
      ],
    },
    {
      id: "qua-tang-uu-dai",
      title: "Lahjakortit ja tarjoukset hiljaisiin aikoihin",
      blocks: [
        { p: "Kylpyläkäynti on yksi suosituimmista lahjoista syntymäpäivinä, naistenpäivänä, äitienpäivänä ja jouluna. **Lahjakortti** liitetään tiettyyn hoitoon, ja siihen voi asettaa prosenttialennuksen, voimassaoloajan päivinä ja käyttökertojen määrän. Kortti on kuva, jossa on QR-koodi ja joka lähetetään sähköpostilla, ja kylpylä tarkistaa koodin asiakkaan saapuessa. Kortin käyttöönotto ja myynti neuvotaan artikkelissa [lahjakortit salongille](lesson:the-qua-tang-salon)." },
        { p: "Kylpylässä on yleensä hiljaista arkiaamuisin ja ruuhkaa viikonloppuisin. **Tarjoukset**-sivu auttaa täyttämään hiljaiset ajat: jokaisessa tarjouksessa on kuva, alennusprosentti, yliviivattu vanha hinta, uusi hinta ja lähtölaskenta." },
        { img: { ...img("uu-dai-spa-co-dong-ho-dem-nguoc"), alt: "Tarjouskortti aromaterapiahieronnasta 20 prosentin alennuksella: 400 000 VND aiemman 500 000 VND:n sijaan ja lähtölaskenta jäljellä olevasta ajasta", caption: "Tarjouksessa näkyvät uusi hinta, vanha hinta ja jäljellä oleva aika." } },
        { p: "Jokaisella tarjouksella on oma linkki, jonka voit lähettää WhatsAppissa, Facebookissa tai käyttää mainoksessa. Kun tarjous päättyy, se piiloutuu sivuilta itsestään." },
      ],
    },
    {
      id: "chuyen-vien-va-dat-lich",
      title: "Hoitajat, työajat ja näin asiakas varaa ajan",
      blocks: [
        { p: "Kylpylän ajanvaraus toimii samoin kuin muillakin aloilla: asiakas valitsee yhden tai useamman hoidon, valitsee hoitajan tai valinnan **”Kuka tahansa vapaana oleva”**, valitsee päivän ja ajan, antaa nimensä ja puhelinnumeronsa ja painaa **”Vahvista varaus”**. Vaiheet kuvakaappauksineen löydät artikkelista [kynsistudion verkkosivut](lesson:web-nail)." },
        {
          ul: [
            "Liitä jokaiselle hoitajalle oikeat hoidot. Jos hoitaja tekee vain hierontoja, hän ei näy, kun asiakas valitsee kasvohoidon.",
            "Syötä jokaisen hoitajan vuorot ja vapaapäivät, niin sivusto avaa aikoja vain silloin, kun joku on töissä. Lue artikkeli [työntekijät](lesson:nhan-vien).",
            "Asiakkaan viesti, esimerkiksi kipeät hartiat tai raskaus, näkyy varauksessa, joten hoitaja voi valmistautua etukäteen.",
            "Asiakas saa vahvistusviestin ja muistutuksen ennen varattua aikaa.",
          ],
        },
        { note: "Kirjoita raskaushieronnan, syvän akupainannan tai epäpuhtauksien poiston sisältävän kasvohoidon kuvaukseen, missä tilanteissa asiakkaan kannattaa ensin kysyä lääkäriltä. Kun asiakas näkee, että paikassa ollaan huolellisia, hän luottaa siihen enemmän.", kind: "info", title: "Kerro terveyteen liittyvistä huomioista" },
      ],
    },
  ],
  howTo: {
    title: "Näin teet kylpylän verkkosivut valmiista pohjasta",
    lead: "Aikaa kuluu noin 30–45 minuuttia.",
    supplies: ["Luettelo hoidoista, hinnoista ja kestoista", "Kuvia kylpylän tiloista", "Luettelo myytävästä kosmetiikasta"],
    steps: [
      { name: "Valitse pohja", text: "Valitse pääpalvelusi mukaan Lumiere Spa & Skin, Kumo Head Spa tai Sen Vang Massage ja paina ”Käytä tätä pohjaa”." },
      { name: "Muokkaa hoitoja", text: "Vaihda jokaisen hoidon nimi, hinta ja kesto ja kirjoita hoidolle vaiheittainen kuvaus." },
      { name: "Aseta siivousaika", text: "Lisää hoidoille 10–15 minuutin tauko palvelun jälkeen." },
      { name: "Vaihda kuvat", text: "Vaihda yläosan kuva ja hoitojen kuvat oikeisiin kuviin kylpylän huoneista." },
      { name: "Lisää tuotteet ja lahjakortit", text: "Lisää myymäsi kosmetiikka Kauppaan ja ota lahjakortit käyttöön." },
      { name: "Luo tarjous", text: "Luo tarjous hiljaisille ajoille ja lähetä linkki entisille asiakkaille." },
    ],
  },
  faq: [
    { q: "Ovatko kylpylän verkkosivut ilmaiset?", a: "Ovat. Sivut, ajanvaraus, kauppa ja lahjakortit ovat ilmaisia. Uudet sivut saavat 30 päivän Pro-kokeilun." },
    { q: "Mitä pohjaa head spa -paikan kannattaa käyttää?", a: "Kumo Head Spa -pohjaa. Siinä on valmiina head spa -pesut, päänahan hoito ja kehon rentoutus." },
    { q: "Miten estän, ettei samaa huonetta varata kahdelle asiakkaalle?", a: "Merkitse hoidon oikea kesto, aseta huoneen siivousaika ja liitä hoidot oikeille hoitajille heidän vuorojensa mukaan." },
    { q: "Voiko kylpylä myydä usean kerran hoitosarjoja?", a: "Voi. Luo hoidolle lahjakortti, jossa on käyttökertojen määrä, esimerkiksi 5 kertaa 90 päivän aikana. Joka käynnillä kylpylä tarkistaa kortin koodin." },
    { q: "Voivatko ulkomaiset asiakkaat varata?", a: "Voivat. Sivut ovat myös englanniksi ja suomeksi, ja asiakas vaihtaa kielen ylhäällä olevasta kielipainikkeesta." },
    { q: "Pitääkö päättynyt tarjous sulkea itse?", a: "Ei. Tarjous piiloutuu sivuilta itsestään, kun sen aika loppuu." },
  ],
  related: ["web-chon-mau", "web-nail", "the-qua-tang-salon"],
};

export default article;
