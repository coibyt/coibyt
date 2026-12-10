import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-sua-xe/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "autokorjaamon-ja-autopesulan-verkkosivut",
  lesson: "web-sua-xe",
  category: "website",
  title: "Verkkosivut autopesulalle, autokorjaamolle ja puhelinkorjaamolle: selkeät hinnat ja ajanvaraus netissä",
  metaTitle: "Autokorjaamon, autopesulan ja puhelinkorjaamon verkkosivut",
  metaDescription:
    "Näin teet autokorjaamon, autopesulan tai puhelinkorjaamon verkkosivut valmiista pohjasta: hinnat työittäin, tarkastusaika ennen tarjousta ja osat verkkokaupassa.",
  keyword: "autokorjaamon verkkosivut",
  keywords: [
    "autopesulan verkkosivut",
    "autopesun ajanvaraus netissä",
    "auton huolto ajanvaraus",
    "puhelinkorjaamon verkkosivut",
    "autokorjaamon ohjelma",
  ],
  excerpt: "Kolme pohjaa autonhoitoon ja korjauksiin: Gloss Garage Auto Detailing ja Torque Auto Service Da Nangissa sekä FixPoint Phone & Laptop Ho Chi Minh Cityssa. Näin hinnoittelet työt ja autokoot, tarjoat tarkastuksen ennen hinta-arviota, jaat varaukset asentajien mukaan ja myyt osia sivuilla.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-rua-xe-gloss-garage", 1200, 675),
    alt: "Gloss Garage Auto Detailingin etusivu kannettavalla, tumma tausta, urheiluauton kuva ja oranssi varauspainike",
  },
  takeaways: [
    "Pohjat löytyvät **autopesulle ja detailingille** (Gloss Garage), **huoltokorjaamolle** (Torque Auto Service) sekä **puhelin- ja läppärikorjaamolle** (FixPoint).",
    "Kirjaa jokaiselle työlle oikea hinta ja kesto. Jos iso auto vie enemmän aikaa, tee palvelu autokoon mukaan painikkeella **Monista**.",
    "Kun hinta selviää vasta katsomalla, tarjoa ensin edullinen tai ilmainen **tarkastus**. Asiakas varaa ajan, sinä katsot ja annat hinnan.",
    "Yksi asentaja ottaa yhden varauksen kerrallaan. Lisää tiimi kohtaan **Henkilökunta**, anna jokaiselle omat työt, ja **Kuka tahansa vapaana oleva** estää päällekkäiset varaukset.",
    "Kun lisäät tuotteita, sivuille tulee **Kauppa**-valikko: moottoriöljyt, pyyhkijänsulat, panssarilasit, laturit, autonhoitotuotteet.",
  ],
  intro: [
    "Kun asiakas tuo auton tai puhelimen korjattavaksi, häntä mietityttää kaksi asiaa: paljonko se maksaa ja kauanko se kestää. Autokorjaamon verkkosivut, autopesulan sivu tai puhelinkorjaamon sivusto, jossa on selkeät hinnat, työajat ja varauspainike, vastaa molempiin. Asiakas tulee sovittuun aikaan, sinä tiedät etukäteen montako nostinta ja asentajaa tänään tarvitaan, ja hintoja kysyviä puheluita tulee vähemmän.",
    "Tämä opas käyttää kolmea pohjaa VaraaAin [verkkosivupohjien](/website) kirjastosta: Gloss Garage Auto Detailing ja Torque Auto Service Da Nangissa sekä FixPoint Phone & Laptop Ho Chi Minh Cityssa. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin opas [ilmaisen verkkosivupohjan valintaan](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-sua-xe",
      title: "Valitse pohja liikkeesi mukaan",
      blocks: [
        {
          table: {
            head: ["Pohja", "Sopii", "Valmiit palveluryhmät"],
            rows: [
              ["Gloss Garage Auto Detailing", "Autopesu, detailing, ikkunakalvot", "Pesu ja sisätilat, Maalipinnan suojaus, Lasit ja valot"],
              ["Torque Auto Service", "Huoltokorjaamo, renkaat, jarrut", "Huolto ja öljynvaihto, Renkaat ja vanteet"],
              ["FixPoint Phone & Laptop", "Puhelin-, tabletti- ja läppärikorjaus", "Puhelimet ja tabletit, Läppärit"],
            ],
          },
        },
        { p: "Jokaisessa pohjassa on kolme esimerkkityöntekijää, kuusi kauppatuotetta ja tavallinen varauskulku: asiakas valitsee palvelun, tekijän ja ajan. Vaihdat vain nimen, kuvat, hinnat ja aukioloajat." },
        { img: { ...img("trang-chu-website-rua-xe-detailing"), alt: "Gloss Garagen etusivu puhelimessa, iso otsikko uuden auton kiillosta ja oranssi varauspainike", caption: "Gloss Garage -pohja autopesulalle ja detailingille." } },
        { img: { ...img("trang-chu-website-garage-sua-xe"), alt: "Torque Auto Servicen etusivu, otsikko rehellisistä korjauksista ja selkeistä hinnoista sekä kullanvärinen varauspainike", caption: "Torque Auto Service -pohja autokorjaamolle." } },
        { img: { ...img("trang-chu-website-sua-dien-thoai"), alt: "FixPoint Phone & Laptopin etusivu, otsikko näytön korjauksesta samana päivänä ja kuva korjaajasta", caption: "FixPoint-pohja puhelin- ja läppärikorjaamolle." } },
      ],
    },
    {
      id: "bang-gia-rua-xe",
      title: "Autopesun ja detailingin hinnat: työn ja autokoon mukaan",
      blocks: [
        { p: "Gloss Garagen palvelut on jaettu kolmeen ryhmään. Esimerkiksi käsinpesu maksaa 250 000 VND (60 min), sisätilojen syväpuhdistus 1 200 000 VND (150 min), keraaminen pinnoite 8 000 000 VND ja PPF-suojakalvo keulaan 12 000 000 VND (molemmat 480 min)." },
        { img: { ...img("bang-gia-rua-xe-phu-ceramic"), alt: "Gloss Garagen hinnasto puhelimessa: käsinpesu, sisätilojen syväpuhdistus ja moottoritilan pesu", caption: "Jokaisella palvelulla on kuva, lyhyt kuvaus, hinta ja kesto." } },
        {
          ul: [
            "Pohjassa on yksi hinta palvelua kohden. Jos maasturi vie enemmän aikaa kuin pieni auto, paina **Monista** ja muokkaa kopiota, esimerkiksi “Käsinpesu, pieni auto” ja “Käsinpesu, maasturi”.",
            "Kirjaa kesto sen mukaan, kauanko työ oikeasti vie. 480 minuutin pinnoitustyö varaa tekijän koko päiväksi.",
            "Jokaisen varauksen perään voi lisätä siivousajan, jotta paikka on valmis seuraavalle autolle.",
            "Pienet lisät, kuten renkaiden kiilto, kuuluvat kohtaan **Lisäpalvelut**, jolloin asiakas lisää ne pesuun.",
            "Isoihin töihin, kuten pinnoitukseen tai suojakalvoon, voi pyytää ennakkomaksun.",
          ],
        },
      ],
    },
    {
      id: "garage-bao-duong",
      title: "Autokorjaamo: varaukset asentajien ja nostimien mukaan",
      blocks: [
        { p: "Torque Auto Servicessa öljyn- ja suodattimenvaihto maksaa 650 000 VND (45 min), määräaikaishuolto 1 800 000 VND (120 min), vikakoodien luku 300 000 VND (30 min) ja jarrupalojen vaihto 900 000 VND. Rengasryhmässä on renkaanvaihto, aurauskulmien säätö ja akun tarkastus." },
        { img: { ...img("bang-gia-bao-duong-thay-dau"), alt: "Torque Auto Servicen hinnasto: öljyn- ja suodattimenvaihto, määräaikaishuolto ja vikakoodien luku", caption: "Huoltohinnat Torque-pohjassa." } },
        { p: "Korjaamo ei vuokraa nostimia tunneittain, joten kaikki kolme pohjaa käyttävät tavallista varausta tekijän mukaan, ei kenttiä ja tiloja. Helpoin tapa:" },
        {
          ol: [
            "Laske jokainen asentaja tai nostin yhdeksi henkilöksi kohdassa **Henkilökunta**. Kolme nostinta tarkoittaa kolmea varauksia ottavaa henkilöä.",
            "Anna jokaiselle vain hänen omat työnsä. Rengasmies ottaa renkaat ja säädöt, huoltoneuvoja ei ota korjausvarauksia.",
            "Kirjaa jokaisen työajat. Kun ajat ovat täynnä, asiakkaat eivät voi varata enempää autoja kuin ehdit tehdä.",
          ],
        },
        { p: "Asiakas voi valita kerralla useamman palvelun, esimerkiksi öljynvaihdon ja renkaiden kierron, ja painaa **Jatka**. Kohdassa **Valitse työntekijä** hän valitsee tutun asentajan tai **Kuka tahansa vapaana oleva**, valitsee ajan ja painaa **Vahvista varaus**. Kenttään **Viesti salongille (valinnainen)** asiakas kirjoittaa automallin, vuosimallin, rekisterinumeron ja oudon äänen." },
        { note: "Autosta voi löytyä lisää korjattavaa, kun se avataan. Kirjoita kuvaukseen, että hinta koskee työtä ja lisäosista annetaan hinta ennen työn aloittamista.", kind: "warn", title: "Kerro lisätöistä etukäteen" },
      ],
    },
    {
      id: "sua-dien-thoai",
      title: "Puhelin- ja läppärikorjaus: ensin ilmainen tarkastus, sitten hinta",
      blocks: [
        { p: "Kaksi puhelinta, jotka eivät käynnisty, voivat tarvita joko puhdistetun latausliittimen tai uuden emolevyn. Kun hinta ei ole varma, älä pakota asiakasta varaamaan kallista työtä. FixPointissa on ilmainen tarkastus: 0 VND, 15 minuuttia, jossa vika etsitään ja hinta kerrotaan ennen korjausta." },
        { img: { ...img("dat-lich-kiem-tra-mien-phi-chon-ky-thuat-vien"), alt: "Varausvaihe ilmaiselle 15 minuutin tarkastukselle, jossa työntekijän valinta, vapaana olevan ruutu ja korjaaja", caption: "Asiakas varaa tarkastusajan ja valitsee korjaajan tai kenet tahansa vapaana olevan." } },
        { img: { ...img("bang-gia-sua-dien-thoai-laptop"), alt: "FixPointin hinnasto: näytön vaihto, akun vaihto ja latausliittimen korjaus varauspainikkeineen", caption: "Näytön vaihto 1 200 000 VND, akku 600 000 VND, latausliitin 400 000 VND." } },
        {
          ul: [
            "Kiinteähintaiset työt, kuten akun vaihto, voi varata suoraan.",
            "Näytön hinta riippuu mallista. Näytä alin hinta ja kirjoita kuvaukseen “mallin mukaan”, tai tee oma palvelu suosituimmille malleille.",
            "Palvelun kesto on aika, jonka asiakas odottaa. Jos laite jää yöksi, kerro se kuvauksessa.",
          ],
        },
      ],
    },
    {
      id: "ban-phu-tung-giu-khach",
      title: "Myy osia ja tarvikkeita ja tuo asiakkaat takaisin",
      blocks: [
        { p: "Kun lisäät tuotteita, sivuille ilmestyy **Kauppa**-valikko. Torque myy 5 litran synteettistä moottoriöljyä, pyyhkijänsulkia, jäähdytinnestettä ja hätäpakkauksen. Gloss Garage myy pikapinnoitesuihketta ja mikrokuituliinoja. FixPoint myy panssarilaseja, pikalatureita, kaapeleita, varavirtalähteitä ja kuulokkeita." },
        { img: { ...img("cua-hang-phu-tung-garage"), alt: "Torque Auto Servicen kauppa: 5 litran moottoriöljy, pyyhkijänsulat ja 14 prosentin alennuksessa oleva hätäpakkaus", caption: "Kaupassa on haku, suodattimet ja alennustuotteet." } },
        {
          ul: [
            "Muistutussähköpostit 24 tuntia ja 2 tuntia ennen aikaa auttavat asiakasta muistamaan.",
            "**Kanta-asiakaskortit**: ilmainen pesu tietyn pesumäärän jälkeen sopii viikoittaisille asiakkaille.",
            "**Lahjakortit** yhteen palveluun, esimerkiksi sisäpuhdistukseen, voimassaoloajalla ja QR-koodilla, jonka tarkistat paikan päällä.",
            "Tarjoukset lähtölaskennalla ja alennuskoodit sadekaudelle tai lomille.",
            "**Jono**: täysinä päivinä asiakas voi jäädä odottamaan vapautuvaa aikaa.",
          ],
        },
        { p: "Toimintojen käyttöönotto on oppaassa [pohjasivujen toiminnoista](lesson:web-tinh-nang). Jos teet töitä myös asiakkaan luona, esimerkiksi pesuja kotipihalla, lue opas [kotipalvelun verkkosivuista](lesson:web-tai-nha). Se otetaan käyttöön kohdassa **Asetukset**, **Varaukset ja ehdot**, **Lisätoiminnot**." },
      ],
    },
  ],
  howTo: {
    title: "Avaa ajanvaraus netissä korjaamolle tai pesulalle",
    lead: "Vie noin 30 minuuttia.",
    supplies: ["Hinnat töittäin ja autokoon mukaan", "Tiimisi ja työajat", "Oikeita kuvia korjaamosta ja valmiista autoista"],
    steps: [
      { name: "Luo sivut pohjasta", text: "Valitse Gloss Garage, Torque Auto Service tai FixPoint ja paina Käytä tätä pohjaa." },
      { name: "Muokkaa hinnastoa", text: "Kirjaa oikeat hinnat ja kestot. Jaa palvelut autokoon tai puhelinmallin mukaan Monista-painikkeella." },
      { name: "Lisää tarkastus", text: "Tee edullinen tai ilmainen tarkastus tai vianmääritys töille, joita et voi hinnoitella etukäteen." },
      { name: "Lisää tiimi", text: "Jokainen asentaja tai nostin on yksi henkilö Henkilökunta-kohdassa omine töineen ja työaikoineen." },
      { name: "Lisää tuotteet", text: "Lisää osia ja tarvikkeita, niin Kauppa-valikko tulee näkyviin." },
      { name: "Testaa", text: "Varaa toisella puhelimella öljynvaihto ja renkaiden kierto ja tarkista ajat." },
    ],
  },
  faq: [
    { q: "Ovatko autokorjaamon verkkosivut ilmaiset?", a: "Kyllä. Sivut, ajanvaraus ja kauppa ovat ilmaisia. Uudet sivut saavat Pro-paketin 30 päivän kokeilun." },
    { q: "Miten hinnoittelen pesun autokoon mukaan?", a: "Tee oma palvelu kullekin koolle, esimerkiksi pieni auto ja maasturi. Paina Monista ja muuta nimi, hinta ja kesto." },
    { q: "Mitä asiakas varaa, kun hintaa ei vielä tiedetä?", a: "Tarkastuksen tai vianmäärityksen. Katsot auton tai puhelimen ja kerrot hinnan ennen korjausta, kuten FixPoint-pohjan ilmaisessa tarkastuksessa." },
    { q: "Voiko korjaamo saada liikaa varauksia?", a: "Jokainen henkilö ottaa yhden varauksen kerrallaan. Kun varauksia ottavia on yhtä monta kuin nostimia, autoja ei tule enempää kuin ehdit tehdä." },
    { q: "Voiko asiakas varata monta työtä kerralla?", a: "Voi. Hän valitsee useamman palvelun, esimerkiksi öljynvaihdon ja renkaiden kierron, ja painaa Jatka valitakseen tekijän ja ajan." },
    { q: "Voinko myydä osia ja tarvikkeita sivuilla?", a: "Voit. Lisää tuotteet, niin Kauppa-valikko tulee näkyviin hakuineen, suodattimineen ja alennustuotteineen." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-tai-nha"],
};

export default article;
