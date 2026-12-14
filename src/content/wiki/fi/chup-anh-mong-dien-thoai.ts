import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chup-anh-mong-dien-thoai/${name}.webp`;
const shot = (name: string) => `/wiki/chup-anh-mong-dien-thoai/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsikuvat-puhelimella",
  lesson: "chup-anh-mong-dien-thoai",
  category: "marketing",
  title: "Kynsikuvat puhelimella: neljä korjausta, joilla kuva on valoisa, tarkka ja aito",
  metaTitle: "Kynsikuvat puhelimella: 4 korjausta parempaan kuvaan",
  metaDescription:
    "Hyvät kynsikuvat puhelimella syntyvät ikkunan valossa, rauhallisella taustalla ja puhtaalla linssillä. Mukana vikataulukko ja lauseet, joilla kysyt luvan.",
  keyword: "kynsikuvat puhelimella",
  keywords: ["miten kuvata kynnet", "kynsikuvien ottaminen", "kynsikuva on liian pimeä", "kuvia kynsisalongin someen", "lupa asiakkaan kuvan julkaisuun"],
  excerpt: "Upeat kynnet, pimeä kuva, ja asiakas selaa ohi. Korjaa valo, tausta, linssi ja kuvakulma. Kameraa ei tarvita, ja yhdet kynnet päivässä riittää.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-chup-anh-mong-dien-thoai"),
    alt: "Piirroskuva kynsisalongista: vasemmalla poninhäntäinen tekijä kuvaa asiakkaan kynsiä puhelimella, oikealla hän näyttää peukkua",
  },
  takeaways: [
    "Siirrä asiakkaan käsi **ikkunan viereen** ja sammuta keltainen lamppu.",
    "Levitä alle **yksi beige pyyhe** ja siirrä pullot pois kuvasta.",
    "**Pyyhi linssi** ja ota kolme kuvaa: koko käsi, läheltä ja vinosti.",
    "Kysy lupa ennen julkaisua, hyväksy myös kielteinen vastaus ja kirjaa se muistiin.",
    "Yhdet kynnet päivässä tekee 26 työpäivässä **26 oikeaa työtä** näytettäväksi.",
  ],
  intro: [
    "Kynsikuvat otetaan salongissa melkein aina puhelimella, ja usein tulos näyttää huonommalta kuin itse kynnet. Tarinassa Lina tekee upeat kynnet, mutta kuva on aivan pimeä. Asiakas avaa salongin sivun, näkee epätarkan kuvan ja selaa ohi.",
    "Tämä artikkeli kuuluu videoon ”Kynsikuvat puhelimella: 4 korjausta, joilla kuva onnistuu” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Vikataulukko ja lupalauseet on lisätty tähän omaa salonkiasi varten.",
  ],
  sections: [
    {
      id: "valo-ja-tausta",
      title: "Korjaukset 1 ja 2: valo ja tausta",
      blocks: [
        { p: "Sivulta tuleva päivänvalo tuo esiin kynnen kiillon ja muodon. Keltainen lamppu värjää kaiken, myös ihon. Maitoinen roosa näyttää silloin kellastuneelta." },
        { img: { src: shot("anh-sang-cua-so"), w: 900, h: 980, alt: "Videon kuva, jossa lukee ”Ikkunan valo, sammuta keltainen valo”", caption: "Ikkunan valo riittää. Keltainen lamppu pois." } },
        {
          ul: [
            "Pidä ikkuna käden **sivulla**. Jos ikkuna on käden takana, sormet jäävät pimeiksi. Jos se on sinun takanasi, varjosi osuu kynsiin.",
            "Suora aurinko polttaa kiiltävään geeliin valkoisen läikän. Vedä ohut verho eteen tai siirry askel sisemmäs.",
            "Käytä vain yhtä valoa kerrallaan. Sammuta siis myös pöytälamppu.",
            "Älä käytä salamaa. Se jättää jokaiseen kynteen valkoisen pisteen.",
          ],
        },
        { p: "Sitten tausta. Aamupäivän jälkeen pöydällä on pölyä, pyyhkeitä ja pulloja, ja katse osuu ensin niihin. Yksi yksivärinen beige pyyhe riittää. Pidä laatikossa puhdas pyyhe, jota käytetään vain kuvissa." },
        { note: "Talvella on pimeää, eikä joka salongissa ole ikkunaa. Käytä silloin yhtä valkoista valaisinta käden sivulla ja samaa valaisinta joka kuvassa. Näin kuvat sopivat yhteen.", kind: "tip", title: "Kun päivänvaloa ei ole" },
      ],
    },
    {
      id: "linssi-ja-kolme-kuvaa",
      title: "Korjaukset 3 ja 4: linssi ja kolme kuvaa",
      blocks: [
        { p: "Puhelin on koko päivän käsissä, joissa on kynsinauhaöljyä ja voidetta. Rasvainen linssi tekee kuvasta sumuisen, eikä muokkaus auta. Pyyhi linssi pehmeällä ja kuivalla liinalla ennen joka kuvausta." },
        { p: "Ota sitten kaikista kynsistä samat kolme kuvaa samassa järjestyksessä:" },
        { img: { src: shot("chup-ba-tam"), w: 900, h: 980, alt: "Videon kuva ”Ota 3 kuvaa”: kaukaa, läheltä ja vinosti", caption: "Kaukaa, läheltä ja vinosti." } },
        {
          table: {
            head: ["Kuva", "Näin otat sen", "Mitä asiakas näkee"],
            rows: [
              ["Koko käsi", "Sormet rentoina ja lähes yhdessä pyyhkeen päällä", "Sopivatko muoto ja pituus käteen"],
              ["Läheltä", "Kahdesta neljään kynttä, tarkenna koskettamalla kynttä näytöllä", "Värin, kuvion ja siistit kynsinauhat"],
              ["Vinosti", "Laske puhelin alemmas ja kuvaa sivulta", "Kiillon ja paksuuden"],
            ],
          },
        },
        { p: "Vie puhelin lähemmäs ja rajaa kuva jälkikäteen. Näytöltä zoomaaminen heikentää kuvaa. Jos puhelin ei tarkenna, olet liian lähellä. Pisara kynsinauhaöljyä siistii kuivan ihon, mutta taputtele ylimääräinen pois." },
      ],
    },
    {
      id: "kysy-lupa",
      title: "Kysy asiakkaalta lupa ennen julkaisua",
      blocks: [
        { p: "Käsi on asiakkaan. Lina kysyy silloin, kun asiakas vielä ihailee kynsiään: ”Saanko julkaista tämän kuvan?” Näytä kuva samalla." },
        { img: { src: shot("xin-phep-khach"), w: 900, h: 980, alt: "Videon kuva, jossa lukee ”Kysy lupa ja julkaise vasta sitten”", caption: "Ensin lupa, sitten julkaisu." } },
        {
          ul: [
            "”Kuvassa näkyy vain käsi, ei kasvoja. Saanko laittaa sen salongin sivulle?”",
            "”Olet itsekin tässä kuvassa. Julkaisenko tämän, vai rajaanko niin, että vain kynnet näkyvät?”",
            "Jos asiakas ei halua: ”Ei haittaa. Lähetän kuvan sinulle muistoksi.”",
            "Jos hän muuttaa mielensä: ”Poistin kuvan. Kiitos, että kerroit.”",
          ],
        },
        { p: "Kirjaa vastaus muistiin, jotta työkaveri ei julkaise kuvaa vahingossa. VaraaAissa voit kirjoittaa sen [asiakasluettelon](lesson:khach-hang) sisäiseen muistiinpanoon, esimerkiksi ”käsikuvat ok, ei kasvoja, 14.12.”. Vain salonki näkee sen. Tarkista, mitä tietosuojasäännöt vaativat omassa maassasi. Lapsen kuvaan lupa kysytään vanhemmalta." },
      ],
    },
    {
      id: "nayta-oikeat-kynnet",
      title: "Muokkaa vähän, niin kynnet vastaavat kuvaa",
      blocks: [
        { p: "Voit vähän vaalentaa pimeää kuvaa ja suoristaa vinon. Lopeta siihen. Jos roosa muuttuu liilaksi tai iho sileäksi kuin muovi, kuva lupaa jotain, mitä tekijä ei pysty tekemään. Pidä puhelinta oikean käden vieressä. Jos värit näyttävät samalta, kuva on valmis." },
        { p: "Älä myöskään esittele netistä otettua kuvaa omana työnäsi. Toisesta näkökulmasta asiaa käsittelee artikkeli [asiakkaan tuomasta mallikuvasta](lesson:khach-dua-hinh-mau)." },
        {
          table: {
            head: ["Vika", "Tavallinen syy", "Kokeile tätä"],
            rows: [
              ["Pimeä ja harmaa", "Ikkuna on kaukana tai käden takana", "Käänny niin, että valo tulee sivulta"],
              ["Keltainen", "Lämminsävyinen lamppu on päällä", "Sammuta se ja ota uusi kuva"],
              ["Sumuinen", "Linssissä on rasvaa", "Pyyhi linssi"],
              ["Pyyhe on tarkka, kynnet eivät", "Puhelin tarkensi väärään kohtaan", "Kosketa kynttä näytöllä"],
              ["Valkoinen juova kynnessä", "Salama tai suora aurinko", "Salama pois, ohut verho eteen"],
              ["Sekava", "Pulloja ja pyyhkeitä kuvassa", "Yksivärinen pyyhe alle, pöytä tyhjäksi"],
            ],
          },
        },
      ],
    },
    {
      id: "yhdet-paivassa",
      title: "Yhdet kynnet päivässä, 26 kuukaudessa",
      blocks: [
        { p: "Jos jokainen asiakas pitää kuvata, into loppuu nopeasti. Hanna pyytää koko salongilta yhdet kynnet päivässä. Kun työpäiviä on 26, kuukaudessa kertyy 26 työtä. Kolme kuvaa jokaisesta tekee 78 kuvaa, enemmän kuin ehdit julkaista." },
        { img: { src: shot("moi-ngay-mot-bo"), w: 900, h: 980, alt: "Videon kuva ”1 kuva päivässä”: kuukaudessa 26 kuvaa", caption: "Yksi päivässä, 26 kuukaudessa." } },
        { p: "Valitse erilaisia töitä: yksivärinen lakkaus, lyhyet kynnet, ranskalaiset ja koristellut, eri-ikäisiä käsiä ja eri ihonsävyjä. Uusi asiakas haluaa nähdä, että tavallisetkin kynnet ovat siistit." },
        { p: "Lisää parhaat kuvat [salongin profiiliin](lesson:ho-so-salon) ja jaa loput viikolle [7 päivän julkaisulistan](lesson:lich-dang-bai-7-ngay) mukaan. Laita mukaan myös [varauslinkki](lesson:chia-se-link). Silloin kuvasta innostunut voi valita ajan saman tien." },
      ],
    },
  ],
  howTo: {
    title: "Kuvaa kynnet muutamassa minuutissa",
    id: "kuvausvaiheet",
    after: "linssi-ja-kolme-kuvaa",
    supplies: ["Puhelin", "Puhdas, yksivärinen beige pyyhe", "Pehmeä ja kuiva liina linssille", "Kynsinauhaöljyä"],
    steps: [
      { name: "Kysy", text: "Varmista, että kuvaaminen ja julkaiseminen sopivat asiakkaalle. Jos eivät, ota kuva vain hänelle itselleen, jos hän haluaa." },
      { name: "Siirry ikkunan viereen", text: "Laske käsi pyyhkeelle niin, että ikkuna on sivulla. Keltainen lamppu ja salama pois." },
      { name: "Pyyhi linssi", text: "Käytä kuivaa liinaa ja katso näytöltä, katosiko sumu." },
      { name: "Ota kolme kuvaa", text: "Koko käsi, läheltä ja sivulta. Tarkenna joka kerta kynteen." },
      { name: "Vertaa", text: "Pidä puhelinta käden vieressä, vaalenna tarvittaessa vähän ja tallenna kuva salongin yhteiseen kansioon." },
    ],
  },
  faq: [
    { q: "Tarvitsenko kynsikuviin kameran tai rengasvalon?", a: "Et. Videossa riittävät puhelin, ikkuna, pyyhe ja puhdas linssi. Valkoisesta valaisimesta on apua iltaisin ja ikkunattomassa tilassa." },
    { q: "Miksi kynsikuvat näyttävät keltaisilta?", a: "Yleensä jokin lämminsävyinen lamppu on päällä, tai päivänvalo ja lampun valo sekoittuvat. Sammuta lamput, mene ikkunan viereen ja kuvaa uudestaan." },
    { q: "Tarvitaanko lupa, jos kuvassa näkyy vain käsi?", a: "Kysy silti. Ihmisen voi tunnistaa sormuksesta, tatuoinnista tai arvesta. Kysymiseen menee muutama sekunti. Kirjaa vastaus muistiin." },
    { q: "Voiko kuvissa käyttää suodatinta?", a: "Pieni vaalennus on hyvä. Vältä suodattimia, jotka muuttavat lakan väriä. Asiakas valitsee värin kuvasta ja pettyy, jos se onkin toinen." },
  ],
  related: ["lich-dang-bai-7-ngay", "khach-dua-hinh-mau", "ho-so-salon", "chia-se-link"],
};

export default article;
