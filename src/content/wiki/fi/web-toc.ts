import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-toc/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "kampaamon-ja-parturin-verkkosivut",
  lesson: "web-toc",
  category: "website",
  title: "Kampaamon ja parturin verkkosivut: hiustenleikkuun ja värjäyksen hinnasto, paketit, tekijän valinta ja ajanvaraus",
  metaTitle: "Kampaamon ja parturin verkkosivut ajanvarauksella",
  metaDescription:
    "Näin teet kampaamon ja parturin verkkosivut valmiista pohjasta: leikkuun, värjäyksen ja permanentin hinnasto, leikkuu ja parta -paketit, tekijät ja ajanvaraus.",
  keyword: "kampaamon verkkosivut",
  keywords: [
    "parturin verkkosivut",
    "hiustenleikkuun hinnasto verkossa",
    "hiustenleikkuun ajanvaraus verkossa",
    "kampaamon kotisivupohja",
    "kampaamon verkkosivut tekijän valinnalla",
    "leikkuu ja parranajo paketti",
  ],
  excerpt: "Kaksi pohjaa hiusalalle: Velvet Hair Atelier kampaamoille ja Iron & Oak Barbers partureille. Näin järjestät hinnaston, merkitset värjäyksen keston, teet paketit ja esittelet tekijät, jotta asiakas varaa oikean ihmisen.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-salon-toc-velvet-hair-atelier", 1200, 675),
    alt: "Velvet Hair Atelier -kampaamon verkkosivujen etusivu tietokoneella: tumma tausta, kultainen teksti ja kuva kampaajasta työssään",
  },
  takeaways: [
    "Hiusalalle on kaksi pohjaa: **Velvet Hair Atelier** (kampaamo, värjäys, suoristus, meikki) ja **Iron & Oak Barbers** (miesten leikkuu, parta, parranajo).",
    "Hiuspalveluiden kestot vaihtelevat paljon, 20 minuutin otsahiusten leikkuusta 180 minuutin balayageen. **Merkitse oikea kesto**, niin varaukset eivät mene päällekkäin.",
    "Tee **paketteja**, kuten leikkuu ja partatrimmaus tai isä ja poika, jotta asiakas varaa koko kokonaisuuden kerralla.",
    "Hiusasiakas pysyy yleensä **saman tekijän** asiakkaana. Esittelysivu ja tekijöiden kuvat auttavat varaamaan oikean ihmisen.",
    "Värjäyksen ja suoristuksen hinta riippuu hiusten pituudesta: merkitse **alkaen-hinta** ja kerro asia kuvauksessa, ettei asiakas ylläty.",
  ],
  intro: [
    "Kun asiakas etsii kampaamoa verkosta, hän kysyy yleensä kolmea asiaa: osataanko siellä tehdä haluamani malli, paljonko se maksaa ja onko hyvällä tekijällä vapaata silloin, kun pääsen. Hyvät kampaamon verkkosivut näyttävät ammattitaidon kuvina, kertovat hinnat selvästi ja antavat asiakkaan valita itse tekijän ja ajan. Yrittäjä säästyy suurelta osalta hinta- ja aikakyselyistä.",
    "Tässä artikkelissa käytämme kahta pohjaa VaraaAin [mallisivustojen](/website) kirjastosta: Da Nangissa toimivaa Velvet Hair Atelieria kampaamoille ja Hanoissa toimivaa Iron & Oak Barbersia partureille. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-toc",
      title: "Valitse pohja: kampaamo vai parturi",
      blocks: [
        { p: "Pohjat eroavat toisistaan sekä tunnelmaltaan että palveluvalikoimaltaan. Valitse se, joka on lähimpänä omia asiakkaitasi, niin muokattavaa jää vähemmän." },
        {
          table: {
            head: ["", "Velvet Hair Atelier", "Iron & Oak Barbers"],
            rows: [
              ["Sopii", "Naisten kampaamo, kampaamo jossa tehdään myös kulmat, ripset ja meikit", "Miesten kampaamo, parturi"],
              ["Värit", "Tumma tausta, kultainen teksti, tyylikäs", "Tumma tausta, punaoranssi, voimakas"],
              ["Palveluryhmät", "Leikkuu & muotoilu; Suoristus, värjäys & meikki; Kulmat & ripset", "Leikkuu; Parta & parranajo; Paketit"],
              ["Pääpainike", "Varaa aika", "Varaa tuoli"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-salon-toc"), alt: "Velvet Hair Atelier -kampaamon etusivu puhelimessa: iso otsikko kauniista hiuksista ja kultainen ajanvarauspainike", caption: "Velvet Hair Atelier -pohja kampaamoille. Kuvassa vietnaminkielinen näkymä." } },
        { img: { ...img("trang-chu-website-barbershop"), alt: "Iron & Oak Barbers -parturin etusivu: otsikko siististä ja suoraviivaisesta leikkuusta ja punaoranssi varauspainike", caption: "Iron & Oak Barbers -pohja miesten parturille." } },
        { p: "Värit ja fontit voi vaihtaa myöhemmin kohdassa **Verkkosivujen suunnittelu**, joten älä valitse pohjaa pelkän värin perusteella. Valitse palveluryhmien mukaan." },
      ],
    },
    {
      id: "bang-gia-toc",
      title: "Leikkuun, värjäyksen ja permanentin hinnasto: oikeat hinnat ja kestot",
      blocks: [
        { p: "Velvet-pohjassa naisten leikkuu ja muotoilu maksaa 250 000 VND ja kestää 60 minuuttia, otsahiusten leikkuu ja nopea siistiminen 80 000 VND ja 20 minuuttia, muotiväri 750 000 VND ja 120 minuuttia sekä balayage ja raidat 1 600 000 VND ja 180 minuuttia. Vaihda luvut studiosi hintoihin hallintapaneelin kohdassa **Palvelut**." },
        { img: { ...img("bang-gia-cat-nhuom-toc"), alt: "Kampaamon hinnasto verkkosivuilla: naisten leikkuu ja muotoilu 250 000 VND, miesten leikkuu 150 000 VND ja otsahiukset 80 000 VND, kestot ja Varaa-painikkeet", caption: "Velvet-pohjan Leikkuu & muotoilu -ryhmän hinnasto." } },
        {
          ul: [
            "**Kesto**: merkitse koko aika siitä, kun asiakas istuu tuoliin, siihen, kun hän nousee, mukaan lukien pesu, aineen vaikutusaika ja föönaus. Sivusto käyttää tätä lukua tuolin varaamiseen tekijälle.",
            "**Hinta riippuu hiuksista**: merkitse alin hinta ja kirjoita kuvaukseen ”Hinta olkapäille ulottuville hiuksille, pidemmistä hinta-arvio paikan päällä”.",
            "**Lyhyt kuvaus**: kerro, sisältyvätkö pesu, föönaus ja tehohoito hintaan.",
            "**Ennen ja jälkeen -kuvat**: värjäyksissä ja suoristuksissa ennen ja jälkeen -kuvat vakuuttavat paremmin kuin mikään esittelyteksti.",
          ],
        },
        { note: "Pitkät palvelut, kuten balayage tai volyymisuoristus, varaavat tuolin koko puoliksi päiväksi. Voit ottaa niille käyttöön erillisen **käsirahan**, jotta tekijän puoli päivää ei mene hukkaan, jos asiakas jää tulematta.", kind: "tip", title: "Käsiraha pitkiin palveluihin" },
      ],
    },
    {
      id: "combo-barber",
      title: "Paketit parturille: leikkuu, parta, isä ja poika",
      blocks: [
        { p: "Miesasiakkaat varaavat mielellään koko paketin kerralla. Iron & Oak -pohjassa on oma **Paketit**-ryhmä: leikkuu ja parta 260 000 VND ja 75 minuuttia, herrasmiehen kokonaispaketti 350 000 VND ja 90 minuuttia sekä isä ja poika 240 000 VND ja 60 minuuttia." },
        { img: { ...img("combo-cat-toc-cao-rau"), alt: "Parturin verkkosivujen palveluryhmä 03, Paketit: leikkuu ja parta 260 000 VND, kesto 75 minuuttia, ja Varaa-painike", caption: "Paketit-ryhmä auttaa asiakasta varaamaan kaiken kerralla." } },
        { p: "Paketti on tavallinen palvelu, jonka kesto on osien kestojen summa. Paketin hinnan kannattaa olla hieman pienempi kuin erillisten palveluiden yhteishinta, jotta asiakas näkee hyödyn. Pakettien lisäksi asiakas voi edelleen valita useita yksittäisiä palveluita samalla varauksella, samaan tapaan kuin artikkelissa [kynsistudion verkkosivut](lesson:web-nail)." },
        { p: "Parturiin tulee usein asiakkaita ilman varausta. Verkkosivut eivät korvaa heitä, mutta etukäteen varanneen asiakkaan ei tarvitse jonottaa, ja sinä tiedät etukäteen, mitkä vuorot ovat ruuhkaisia, ja voit järjestää tekijät sen mukaan." },
      ],
    },
    {
      id: "gioi-thieu-tho",
      title: "Esittele tekijät, jotta asiakas varaa oikean ihmisen",
      blocks: [
        { p: "Hiusalalla asiakas seuraa tekijää useammin kuin liikettä. Pohjan **Esittely**-sivulla on liikkeen tarina, kuvia tiloista ja tekijät. Jokaisella tekijällä on kuva, nimi ja erikoisala, esimerkiksi ”erikoisalana balayage” tai ”erikoisalana fade”." },
        { img: { ...img("doi-ngu-tho-toc-tren-website"), alt: "Velvet-kampaamon esittelysivu: kuva leikkuutuoleista ja liikkeen tarina hiusstudiosta, joka ei ole liukuhihna", caption: "Esittelysivu: tarina, tilat ja tekijät." } },
        { p: "Varatessaan asiakas valitsee tutun tekijän kuvan tai valinnan **”Kuka tahansa vapaana oleva”**. Liitä jokaiselle tekijälle oikeat palvelut: jos tekijä leikkaa vain miesten hiuksia, hän ei näy, kun asiakas valitsee balayagen. Tekijän lisääminen, palveluiden liittäminen ja vuorojen syöttäminen neuvotaan artikkelissa [työntekijät](lesson:nhan-vien)." },
        { p: "Jos kokeneen tekijän hinta on korkeampi kuin uuden tekijän, tee kaksi erillistä palvelua, esimerkiksi ”Leikkuu ja muotoilu, kokenut kampaaja” ja ”Leikkuu ja muotoilu”, ja liitä ne oikeille ihmisille." },
      ],
    },
    {
      id: "giu-khach-toc",
      title: "Saa asiakkaat palaamaan",
      blocks: [
        { p: "Miesten leikkuuasiakas palaa 3–5 viikon välein ja värjäysasiakas 2–3 kuukauden välein. Verkkosivuilla ja hallintapaneelissa on valmiina työkalut, joiden avulla asiakas muistaa liikkeesi:" },
        {
          ul: [
            "**Kanta-asiakaskortti**: esimerkiksi kuusi leikkuuta ja seitsemäs lahjaksi. Lue artikkeli [kanta-asiakaskortti](lesson:the-tich-diem).",
            "**Arvostelut**: leikkuussa käynyt asiakas saa kutsun jättää arvostelun, joka näkyy etusivulla. Lue artikkeli [Google-arvostelut](lesson:danh-gia-google).",
            "**Kauppa**: muotoiluvahat, shampoot ja partaöljyt. Asiakas tilaa etukäteen ja noutaa tuotteen leikkuuajan yhteydessä.",
            "**Tarjoukset**: alennus hiljaisiin aikoihin, esimerkiksi tiistaiaamuihin.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Näin teet kampaamon verkkosivut valmiista pohjasta",
    lead: "Aikaa kuluu puhelimella noin 30 minuuttia.",
    supplies: ["Nykyinen hinnasto", "Ennen ja jälkeen -kuvat asiakkailta, jotka ovat antaneet luvan", "Jokaisen tekijän kuva ja erikoisala"],
    steps: [
      { name: "Valitse pohja", text: "Kampaamo valitsee Velvet Hair Atelierin ja miesten parturi Iron & Oak Barbersin. Paina sitten ”Käytä tätä pohjaa”." },
      { name: "Muokkaa hinnastoa", text: "Vaihda jokaisen palvelun hinta ja kesto, poista palvelut, joita et tee, ja merkitse värjäyksille ja suoristuksille alkaen-hinta." },
      { name: "Luo paketit", text: "Lisää liikkeesi suosituimmat paketit niin, että kesto on osien kestojen summa." },
      { name: "Lisää tekijät", text: "Lisää jokaiselle tekijälle kuva, nimi, erikoisala, palvelut ja vuorot." },
      { name: "Vaihda kuvat", text: "Vaihda värjäys- ja suoristuspalveluiden kuvat liikkeesi omiin ennen ja jälkeen -kuviin." },
      { name: "Tee testivaraus", text: "Varaa toisella puhelimella aika tietylle tekijälle ja tarkista, että varaus näkyy hallintapaneelissa." },
    ],
  },
  faq: [
    { q: "Ovatko kampaamon verkkosivut ilmaiset?", a: "Ovat. Sivut, ajanvaraus ja varausten hallinta ovat ilmaisia. Uudet sivut saavat 30 päivän Pro-kokeilun." },
    { q: "Miten merkitsen värjäyksen hinnan, kun se riippuu hiusten pituudesta?", a: "Merkitse alin hinta ja kerro kuvauksessa, että pidemmistä hiuksista annetaan hinta-arvio paikan päällä." },
    { q: "Voiko asiakas valita tekijän?", a: "Voi. Asiakas valitsee tutun tekijän tai valinnan ”Kuka tahansa vapaana oleva”." },
    { q: "Voiko parturi käyttää kampaamon pohjaa?", a: "Voi, mutta Iron & Oak Barbers -pohjassa on valmiina parta- ja parranajoryhmä sekä paketit, joten muokattavaa on vähemmän." },
    { q: "Entä jos liikkeessä tehdään sekä hiuksia että ripsiä ja kulmia?", a: "Velvet-pohjassa on valmiina Kulmat & ripset -ryhmä. Pidä se ja vaihda hinnat omiksesi." },
    { q: "Näkyvätkö aukioloajat sivuilla?", a: "Näkyvät. Aukioloajat ovat etusivulla ja Yhteystiedot-sivulla, ja niissä kerrotaan, onko liike nyt auki vai kiinni." },
  ],
  related: ["web-chon-mau", "web-nail", "nhan-vien"],
};

export default article;
