import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thoi-trang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "muodin-morsiuspukujen-ja-raatalin-verkkosivut",
  lesson: "web-thoi-trang",
  category: "website",
  title: "Koru- ja asustekaupan, morsiuspukuliikkeen ja räätälin verkkosivut: verkkokauppa, sovitusajat ja mittausajat",
  metaTitle: "Muotiliikkeen, morsiuspukujen ja räätälin verkkosivut",
  metaDescription:
    "Näin teet muotiliikkeen verkkosivut ilmaisesta pohjasta: verkkokauppa koruille ja asusteille, morsiuspukujen sovitusajat ja räätälin mittausajat verkosta.",
  keyword: "muotiliikkeen verkkosivut",
  keywords: [
    "korukaupan verkkosivut",
    "asusteiden verkkokauppa",
    "morsiuspukuliikkeen verkkosivut",
    "hääpuvun sovitusaika verkosta",
    "räätälin verkkosivut",
    "tilaa verkosta ja nouda liikkeestä",
  ],
  excerpt: "Kolme pohjaa muotialalle: Aurum Accessories (korut ja hiusasusteet), Maison Blanche Bridal (morsiuspuvut ja puvut) ja Thread & Needle Tailors (mittatilaus). Näin rakennat verkkokaupan, otat tilauksia vastaan ja avaat sovitusajat.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-ao-cuoi-maison-blanche", 1200, 675),
    alt: "Maison Blanche Bridal -sivujen etusivu tietokoneella: iso otsikko, kuva kattokruunulla valaistusta sovitushuoneesta ja sovitusajan varauspainike",
  },
  takeaways: [
    "Pohjia on **koru- ja asustekaupoille**, **morsiuspukuliikkeille** ja **räätäleille**. Kaikissa on verkkokauppa ja ajanvaraus.",
    "**Kauppa**-valikko näkyy vasta, kun olet lisännyt tuotteita kohdassa **Tuotteet**.",
    "Asiakas tilaa ja noutaa liikkeestä. Maksutavat ovat **Maksu salongilla**, **Tilisiirto** ja **Sovi salongin kanssa**. Sivusto ei veloita korttimaksuja verkossa.",
    "Kun täytät kohdan **Normaalihinta (tarjouksen aikana)**, asiakas näkee vanhan hinnan yliviivattuna ja alennusprosentin.",
    "Puvun sovitus ja mittaus ovat tavallisia ajanvarauksia: asiakas valitsee henkilön, päivän ja kellonajan.",
  ],
  intro: [
    "Korua ostava, hääpukua valitseva tai pukua teettävä asiakas haluaa katsoa tarkkaan ennen päätöstä. Hyvät muotiliikkeen verkkosivut näyttävät selkeät kuvat ja hinnat ja tekevät seuraavasta askeleesta helpon: tuote koriin tai sovitusaika kalenteriin. Sinä saat tilaukset ja varaukset puhelimeesi etkä vastaa samoihin hintakysymyksiin viesti kerrallaan.",
    "Tässä artikkelissa käytämme kolmea VaraaAin [mallisivustojen](/website) kirjaston pohjaa: Da Nangissa toimivaa Aurum Accessoriesia, Hanoissa toimivaa Maison Blanche Bridalia ja Hoi Anissa toimivaa Thread & Needle Tailorsia. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-thoi-trang",
      title: "Valitse pohja myyntitapasi mukaan",
      blocks: [
        { p: "Pohjat eroavat siinä, mitä asiakas tekee ensin. Asustekauppa myy ennen kaikkea tuotteita, ja palvelut ovat sivussa. Morsiuspukuliikkeessä ja räätälillä asia on toisin päin: asiakkaan on tultava sovitukseen, ja tuotteet ovat lisämyyntiä." },
        {
          table: {
            head: ["Pohja", "Sopii", "Valmiina"],
            rows: [
              ["Aurum Accessories", "Korut, hiusasusteet, laukut, lahjat", "12 tuotetta, korvanlävistys, sormuksen koon muutos, korjaukset"],
              ["Maison Blanche Bridal", "Morsiuspuvut ja hääpuvut", "Puvun sovitus, suunnittelukonsultaatio, puvun mittaus, 6 häätarviketta"],
              ["Thread & Needle Tailors", "Räätälit ja muutostyöt", "Puvun mittaus, paidat, mekot ja ao dai, muutostyöt, 6 asustetta"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-phu-kien-trang-suc"), alt: "Aurum Accessories -sivujen etusivu puhelimessa: otsikko pienistä yksityiskohdista ja isosta tyylistä, kaupan painike ja korvanlävistyksen varauspainike", caption: "Aurum Accessories: ensimmäinen painike vie kauppaan." } },
        { p: "Aurumin etusivulla pääpainike vie kauppaan ja toinen varaa korvanlävistyksen. Muuta etusivun tekstit sen mukaan, mitä asiakkaasi kysyvät eniten." },
      ],
    },
    {
      id: "cua-hang-online",
      title: "Asustekauppa: rakenna verkkokauppa",
      blocks: [
        { p: "Avaa hallinnasta **Tuotteet** ja napauta **Lisää tuote**. Jokaisella tuotteella on:" },
        {
          ul: [
            "**Kuvat**: enintään 8, ja ensimmäinen on kansikuva. Kuvaa vaalealla taustalla hyvässä valossa ja lisää yksi kuva korusta käytössä, jotta koko hahmottuu.",
            "**Tuotteen nimi**, **Merkki** ja **Kuvaus**: materiaali, koko ja hoito. Kerro koruista, onko ne kullattu vai kultaa ja ovatko ne nikkelittömiä.",
            "**Ryhmä**: jokainen ryhmä on oma osionsa kaupassa. Aurumissa ryhmät ovat korut, hiusasusteet sekä laukut ja lahjat.",
            "**Hinta** ja **Normaalihinta (tarjouksen aikana)**. Normaalihinta näkyy yliviivattuna alennusmerkin vieressä.",
            "**Suositeltu**: nostaa tuotteen **Asiakkaiden suosikit** -osioon kaupan alkuun.",
            "**Loppuunmyyty** (näkyy, mutta sitä ei voi tilata) ja **Piilota kaupasta** (näkyy vain sinulle).",
          ],
        },
        { img: { ...img("cua-hang-online-phu-kien-trang-suc"), alt: "Aurum Accessories -verkkokauppa puhelimessa: hakukenttä, suodattimet kaikille tuotteille, tarjouksille ja koruille sekä rivi suositeltuja tuotteita", caption: "Haku, ryhmäsuodattimet ja suositellut tuotteet." } },
        { p: "Asiakas suodattaa ryhmän mukaan, katsoo tarjoukset tai järjestää hinnan mukaan. Mallissa monikerroksinen kaulakoru maksaa 750 000 VND normaalin 890 000 sijaan ja Aurumin lahjasetti 990 000 normaalin 1 130 000 sijaan, joten molemmissa näkyy alennusmerkki jo tuotekortissa." },
        { img: { ...img("trang-san-pham-day-chuyen-giam-gia"), alt: "Monikerroksisen kaulakorun tuotesivu: hinta 750 000 dongia, vanha hinta yliviivattuna, säästömerkki ja koriin lisäämisen painike", caption: "Tuotesivulla näkyvät hinta, säästö, määrä ja koriin lisääminen." } },
        { note: "Lahjamyynti on vilkkainta ystävänpäivänä, naistenpäivänä ja jouluna. Tee lahjaryhmä etukäteen ja nosta muutama lahjasetti suositelluksi pari viikkoa ennen.", kind: "tip", title: "Lahjasesonki" },
      ],
    },
    {
      id: "khach-dat-hang",
      title: "Näin asiakas tilaa ja maksaa",
      blocks: [
        { p: "Tätä kauppiaat kysyvät eniten, joten tässä on tarkalleen, mitä sivusto tekee:" },
        {
          ol: [
            "Asiakas napauttaa **Lisää koriin** tai **Osta nyt** ja avaa ostoskorin.",
            "Korissa lukee, että tilaus noudetaan liikkeestäsi. Asiakas napauttaa **Siirry kassalle**. Jos hän ei ole kirjautunut, hän näkee painikkeen **Kirjaudu tilataksesi**.",
            "Hän valitsee maksutavan: **Maksu salongilla** (käteisellä tai kortilla noudettaessa), **Tilisiirto** tai **Sovi salongin kanssa** (sovitaan viestillä).",
            "Hän voi kirjoittaa **Viesti salongille**, esimerkiksi milloin tulee noutamaan, ja napauttaa **Vahvista tilaus**.",
          ],
        },
        { img: { ...img("gio-hang-nhan-tai-tiem"), alt: "Ostoskori Aurum Accessories -sivuilla: yksi kaulakoru 750 000 dongia, kassan kolme vaihetta ja painike kirjautumiseen ennen tilausta", caption: "Korissa on kolme vaihetta, ja asiakas kirjautuu ennen tilausta." } },
        {
          ul: [
            "Sivusto **ei veloita kortteja verkossa**. Rahat tulevat, kun asiakas maksaa liikkeessä tai tilisiirrolla, ja tarkistat maksun itse.",
            "Tilisiirtoja varten avaa **Asetukset** ja täytä kortti **Vastaanota maksuja tilisiirrolla**. Asiakas näkee tilitiedot heti tilauksen jälkeen. Ilman niitä tilisiirtoa ei voi valita.",
            "Oletuksena tilaus noudetaan liikkeestä, eikä toimitusosoitteelle ole kenttää. Jos toimitat kotiin, kerro se tuotekuvauksessa ja pyydä asiakasta kirjoittamaan osoite viestiin tai sopikaa asiasta chatissa.",
            "Tilaukset näkyvät kohdassa **Tuotetilaukset**. Chatissa sovittavat tilaukset menevät välilehdelle **Vahvistettavana**, liikkeessä maksettavat ja tilisiirrot välilehdelle **Vahvistettu**. Merkitse ne **Valmis**, kun ne on noudettu.",
          ],
        },
        { note: "Osa kassan teksteistä puhuu salongista, kuten Maksu salongilla. Asiakas ymmärtää sen silti maksuksi sinun liikkeessäsi.", kind: "info" },
        { note: "Mallisivut ovat vain katseltavaksi, eivätkä ne ota vastaan oikeita tilauksia. Mallissa tilausyritys näyttää ilmoituksen mallista. Oikeat tilaukset alkavat tulla, kun otat pohjan käyttöön omalle liikkeellesi.", kind: "warn" },
      ],
    },
    {
      id: "tiem-ao-cuoi",
      title: "Morsiuspukuliike: oma sovitusaika",
      blocks: [
        { img: { ...img("trang-chu-website-ao-cuoi"), alt: "Maison Blanche Bridal -sivujen etusivu puhelimessa: rivi hääpuvuista Hanoissa, iso otsikko ja sovitusajan varauspainike", caption: "Maison Blanche Bridal -pohja." } },
        { p: "Morsian tulee usein äidin, siskon tai ystävän kanssa ja haluaa rauhallisen ajan vain itselleen, joten sovituspainike on heti sivun alussa. Palvelut on jaettu morsiamelle ja sulhaselle:" },
        {
          table: {
            head: ["Palvelu", "Hinta", "Kesto"],
            rows: [
              ["Hääpuvun sovitus", "0", "90 min"],
              ["Oman puvun suunnittelukonsultaatio", "1 000 000", "60 min"],
              ["Sovitus ja muutokset", "500 000", "60 min"],
              ["Asusteiden valinta", "300 000", "45 min"],
              ["Puvun mittaus (sulhanen)", "0", "60 min"],
              ["Puvun sovitus (sulhanen)", "400 000", "45 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-hen-thu-vay-cuoi"), alt: "Maison Blanche Bridal -hinnasto, jossa ryhmät morsiamelle ja sulhaselle, hääpuvun sovitus 0 dongia 90 minuuttia ja suunnittelukonsultaatio 1 000 000 dongia", caption: "Ilmaisen sovituksen hinta on 0. Kerro kuvauksessa, että se on maksuton." } },
        { p: "Ensimmäinen sovitus on usein maksuton, joten aseta hinnaksi 0 ja kerro kuvauksessa, mitä siihen kuuluu, esimerkiksi oma huone, kuohuviini ja enintään viisi pukua. Varaa riittävästi aikaa, 90 minuuttia toimii, jotta seuraava morsian ei joudu odottamaan." },
        { p: "Morsian valitsee palvelun, napauttaa **Jatka** ja valitsee kohdassa **Valitse työntekijä** suunnittelijan, stylistin tai **Kuka tahansa vapaana oleva**. Sitten hän valitsee päivän ja ajan ja napauttaa **Vahvista varaus**." },
        { img: { ...img("chon-stylist-hen-thu-vay"), alt: "Työntekijän valinta hääpuvun sovitusta varattaessa: kuka tahansa vapaana oleva, suunnittelija ja stylisti sekä joulukuun kalenteri alla", caption: "Morsian valitsee haluamansa suunnittelijan tai stylistin." } },
        { p: "Myy hunnut, tiarat ja kengät kaupassa. Mallissa on pitkä huntu 3 500 000, kristallitiara 2 200 000 ja satiinikengät 1 600 000. Morsian selaa kotona ja tulee sovitukseen jo tietäen, mistä pitää." },
      ],
    },
    {
      id: "tiem-may-do",
      title: "Räätäli: mittaus- ja sovitusajat",
      blocks: [
        { img: { ...img("trang-chu-website-tiem-may-do"), alt: "Thread & Needle Tailors -sivujen etusivu: iso nimi, rivi yhdelle ihmiselle tehdyistä vaatteista ja mittausajan varauspainike", caption: "Thread & Needle Tailors -pohja Hoi Anissa." } },
        { p: "Räätäli tarvitsee asiakkaan paikalle ajallaan mittaukseen ja myöhemmin sovitukseen. Pohjassa on kaksi ryhmää, mittatilaus ja muutostyöt:" },
        {
          table: {
            head: ["Palvelu", "Hinta", "Kesto"],
            rows: [
              ["Puvun konsultaatio ja mittaus", "0", "60 min"],
              ["Puvun sovitus", "0", "45 min"],
              ["Mittatilauspaita", "450 000", "30 min"],
              ["Mekko tai ao dai", "1 200 000", "60 min"],
              ["Housujen lyhennys", "80 000", "20 min"],
              ["Pikkutakin muutos", "250 000", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-may-do-sua-do"), alt: "Thread & Needle Tailors -hinnasto: puvun mittaus ja puvun sovitus 0 dongia sekä mittatilauspaita 450 000 dongia", caption: "Mittatilaus- ja muutostöiden hinnat kuvan ja keston kanssa." } },
        {
          ul: [
            "Puvun hinta riippuu kankaasta, joten pidä mittaus hinnassa 0 ja kirjoita kuvaukseen, että hinta määräytyy kankaan mukaan.",
            "Kesto on aika, jonka asiakas viettää liikkeessä, ei ompeluaika. Kerro ompeluaika etusivulla tai kuvauksessa, esimerkiksi valmis 48 tunnissa.",
            "Lisää räätälit kohtaan **Henkilökunta**: pääräätäli, naisten vaatteiden ompelija ja sovitusavustaja.",
            "Hoi Anin matkailijat viipyvät vain muutaman päivän. Sivun yläreunassa on kielivalinta, ja englanninkielinen nimi palvelun kuvauksessa auttaa heitä varaamaan mittauksen heti ensimmäisenä päivänä.",
          ],
        },
        { p: "Pienet muutokset, kuten housujen lyhennys, vievät 20 minuuttia ja ne voi varata mittauksen yhteyteen. Solmioiden ja taskuliinojen myynti kaupassa toimii samoin kuin asustekaupalla yllä." },
      ],
    },
    {
      id: "giu-khach-thoi-trang",
      title: "Saa asiakkaat palaamaan",
      blocks: [
        {
          ul: [
            "Lahjakortit palveluun, kuten suunnittelukonsultaatioon tai mittatilauspaitaan. QR-koodi tarkistetaan liikkeessä.",
            "Alennuskoodit ja tarjoukset laskurilla hääsesonkiin tai lahjasesonkiin.",
            "Kanta-asiakaskortti muutostöiden vakioasiakkaille.",
            "Muistutusviestit 24 tuntia ja 2 tuntia ennen sovitusta, jotta kukaan ei unohda.",
            "Kirjautunut asiakas voi napauttaa tuotesivulla **Kirjoita arvio**. Oikeat arviot auttavat uusia asiakkaita luottamaan korujen verkkokauppaan.",
          ],
        },
        { p: "Näiden käyttöönotto on kerrottu artikkelissa [mallisivujen ominaisuudet](lesson:web-tinh-nang). Jos kuvaat myös häitä tai pidät tyylityöpajoja, lue [valokuvastudion ja työpajan verkkosivuista](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa verkkokauppa ja sovitusajat muotiliikkeelle",
    lead: "Noin 45 minuuttia, jos tuotekuvat ovat valmiina.",
    supplies: ["Tuotekuvat vaalealla taustalla", "Sovitusten, mittausten ja muutostöiden hinnat", "Pankkitilisi tiedot"],
    steps: [
      { name: "Luo sivut pohjasta", text: "Valitse Aurum, Maison Blanche tai Thread & Needle ja napauta Käytä tätä pohjaa." },
      { name: "Lisää tuotteet", text: "Tee kohdassa Tuotteet ryhmät ja lisää kuvat, hinnat ja kuvaukset. Merkitse muutama suositelluksi." },
      { name: "Lisää tilitiedot", text: "Täytä Asetuksissa Vastaanota maksuja tilisiirrolla, jotta asiakas voi maksaa tilisiirrolla." },
      { name: "Muokkaa palvelut", text: "Anna sovituksille ja mittauksille tarpeeksi aikaa. Aseta maksuttomille hinnaksi 0 ja kerro se kuvauksessa." },
      { name: "Lisää henkilökunta", text: "Lisää suunnittelija, stylistit ja räätälit kuvineen ja työvuoroineen." },
      { name: "Testaa", text: "Tee toisella puhelimella testitilaus ja varaa sovitus, ja katso ne Tuotetilauksista ja kalenterista." },
    ],
  },
  faq: [
    { q: "Ovatko muotiliikkeen verkkosivut ilmaiset?", a: "Ovat. Sivut, verkkokauppa ja ajanvaraus ovat ilmaisia. Uusilla sivuilla on 30 päivän Pro-kokeilu." },
    { q: "Voiko asiakas maksaa kortilla verkossa?", a: "Ei. Asiakas maksaa liikkeessä noutaessaan, tilisiirrolla antamallesi tilille tai sopii maksusta kanssasi chatissa." },
    { q: "Voinko toimittaa tilaukset kotiin?", a: "Oletuksena tilaus noudetaan liikkeestä, eikä osoitekenttää ole. Jos toimitat, asiakas kirjoittaa osoitteen viestiin tai sopii siitä kanssasi chatissa." },
    { q: "Mitä tapahtuu, kun tuote loppuu?", a: "Merkitse se loppuunmyydyksi. Tuote näkyy edelleen, mutta sitä ei voi tilata, ja asiakas näkee painikkeen yhteydenottoon." },
    { q: "Miten näytän maksuttoman sovituksen?", a: "Aseta hinnaksi 0 ja kirjoita kuvaukseen, että sovitus on maksuton ja mitä siihen kuuluu." },
    { q: "Teen vain mittatilaustöitä enkä myy tuotteita. Käykö se?", a: "Käy. Jätä tuotteet lisäämättä. Kauppa-valikko näkyy vain, kun sinulla on tuotteita." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-studio"],
};

export default article;
