import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chu-tiem-giao-viec/${name}.webp`;
const shot = (name: string) => `/wiki/chu-tiem-giao-viec/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salonkiyrittajan-tyot-mita-delegoida",
  lesson: "chu-tiem-giao-viec",
  category: "salon",
  title: "Salonkiyrittäjän työt: mitä annat muille ensin ja mitä pidät itselläsi",
  metaTitle: "Salonkiyrittäjän työt: mitä kannattaa delegoida ensin?",
  metaDescription:
    "Salonkiyrittäjän työt kasautuvat helposti yhdelle. Kaksi kysymystä kertoo, mitä voit delegoida, mitkä kolme työtä annat ensin ja mitkä pidät itselläsi.",
  keyword: "salonkiyrittäjän työt",
  keywords: ["töiden jakaminen salongissa", "salonkiyrittäjän jaksaminen", "kynsisalongin siivouslista", "työohje salonkiin", "mitä yrittäjän kannattaa delegoida"],
  excerpt: "Kello on kymmenen illalla, ja olet vielä syömättä, koska teet kaiken itse. Kaksi kysymystä paljastaa, minkä työn voit antaa muille jo huomenna.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-chu-tiem-giao-viec"),
    alt: "Piirroskuva salonkiyrittäjästä: vasemmalla hän istuu yöllä paperien täyttämän pöydän ääressä, oikealla hän rentoutuu nojatuolissa",
  },
  takeaways: [
    "Kirjoita kaikki työt paperille ja kysy jokaisesta: toistuuko se, ja voiko virheen korjata?",
    "Kaksi kyllä-vastausta tarkoittaa, että työn voi antaa muille. Aloita näistä: **aikojen vahvistus, varasto ja tilaukset, siivous ja pöytien valmistelu**.",
    "Pidä itselläsi **hinnat, rekrytointi ja rahat**.",
    "Kirjoita jokaisesta työstä viiden rivin ohje ja näytä työ kerran.",
    "Videon esimerkki: 1,5 tuntia vähemmän päivässä on 22 työpäivässä **33 tuntia kuukaudessa**.",
  ],
  intro: [
    "Salonkiyrittäjän työt eivät lopu viimeiseen asiakkaaseen, ja silti moni miettii pitkään, mitä niistä voisi delegoida. Kynnet, viestit, ostokset, siivous ja kirjanpito jäävät omille harteille, koska neuvominen vie kauemmin kuin itse tekeminen. Niin se viekin, mutta vain ensimmäisellä kerralla.",
    "Tämä artikkeli kuuluu videoon ”Mitä salonkiyrittäjän kannattaa delegoida ensin?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja, ja tuntimäärät ovat esimerkkejä. Kolme valmista työohjetta on lisätty tähän, jotta voit muokata niistä omasi.",
  ],
  sections: [
    {
      id: "kaksi-kysymysta",
      title: "Kaksi kysymystä jokaisesta työstä",
      blocks: [
        { p: "Kello on 22, eikä Hanna ole vielä syönyt. Lina sanoo: ”Anna meille osa töistä.” Hanna haluaisi, mutta ei tiedä, mistä aloittaa. Hän kirjoittaa kaikki työt paperille ja kysyy jokaisesta kaksi asiaa." },
        { ol: ["**Toistuuko tämä työ joka päivä?** Toistuvan työn neuvot kerran, ja hyödyt siitä joka kerta. Myös säännöllinen viikoittainen työ kelpaa.", "**Jos joku tekee virheen, voiko sen korjata?** Puuttuvan lakan voi hakea kaupasta. Väärä hinnasto vie katetta jokaisen asiakkaan kohdalla."] },
        { p: "Jos molempiin vastaus on kyllä, anna työ muille. Jos toiseen on ei, pidä se toistaiseksi itselläsi. Paperi voisi näyttää tältä:" },
        {
          table: {
            head: ["Työ", "Toistuuko?", "Voiko korjata?", "Päätös"],
            rows: [
              ["Aikojen vahvistus", "Kyllä, joka aamu", "Kyllä, soita asiakkaalle", "Anna muille"],
              ["Varasto ja tilaukset", "Kyllä, joka viikko", "Kyllä, tilaa lisää", "Anna muille"],
              ["Siivous, pöydät valmiiksi", "Kyllä, joka päivä", "Kyllä, tee uudelleen", "Anna muille"],
              ["Hinnoittelu", "Ei", "Vaikeasti, virhe vie katteen", "Pidä itselläsi"],
              ["Rekrytointi", "Ei", "Vaikeasti, vaikuttaa kaikkiin", "Pidä itselläsi"],
              ["Rahat ja kirjanpito", "Kyllä", "Vaikeasti, omistajan pitää tietää", "Pidä itselläsi"],
            ],
          },
        },
      ],
    },
    {
      id: "anna-ensin",
      title: "Kolme työtä, jotka annat muille ensin",
      blocks: [
        { img: { src: shot("ba-viec-giao-truoc"), w: 900, h: 980, alt: "Videon kuva ”Anna ensin nämä 3”: aikojen vahvistus joka aamu, varasto ja tilaukset joka viikko, siivous ja pöydät valmiiksi joka päivä", caption: "Kolme ensimmäistä työtä ja se, kuinka usein ne tehdään." } },
        { p: "**Aikojen vahvistus, joka aamu.** Yksi ihminen avaa kalenterin, katsoo tämän päivän ja huomisen ja laittaa viestin niille, jotka sen tarvitsevat. [VaraaAin ajanvarauskalenterista](lesson:lich-hen) vahvistus ja muistutus lähtevät sähköpostilla asiakkaille, joiden osoite on tallessa. Viestejä jää siis vähemmän." },
        { p: "**Varasto ja tilaukset, joka viikko.** Laske tuotteet listan mukaan ja kirjaa ne, jotka ovat alle minimin. Voit silti hyväksyä tilauksen itse ennen maksamista. Lista voi olla paperilla tai [varastosivulla](lesson:kho-hang)." },
        { p: "**Siivous ja pöytien valmistelu, joka päivä.** Puhdas pöytä, desinfioidut välineet, uusi pyyhe ja toimiva lamppu. Kierrätä vuoroa, muuten työ jää aina sille, joka ei osaa sanoa ei." },
        { note: "Kirjoita jokaisen työn viereen **yksi nimi**. Jos kaikkia pyydetään ”pitämään varastoa silmällä”, jokainen olettaa, että joku muu laski tuotteet.", kind: "tip", title: "Yksi työ, yksi nimi" },
      ],
    },
    {
      id: "pida-itsellasi",
      title: "Kolme työtä, jotka pidät itselläsi",
      blocks: [
        { img: { src: shot("ba-viec-giu-lai"), w: 900, h: 980, alt: "Videon kuva ”Pidä itselläsi nämä 3”: hinnat, virhe vie katteen; rekrytointi, vaikuttaa koko salonkiin; raha, omistajan pitää tietää", caption: "Nämä jäävät omistajalle, ja tässä on syy." } },
        { ul: ["**Hinnat.** Tekijät tietävät, mitkä kynnet vievät eniten aikaa, joten kysy heiltä. Päätös on silti sinun, koska sinä tunnet kulut.", "**Rekrytointi.** Lina voi arvioida hakijan työnjälkeä. Sinä päätät, kenet palkkaat.", "**Rahat.** Kirjanpitäjä voi hoitaa kirjanpidon, mutta sinun pitää tietää, paljonko tuli, paljonko meni ja paljonko jäi."] },
        { p: "Näitä ei tarvitse salata. Kun tekijä ymmärtää hinnan, hän osaa myös perustella sen asiakkaalle. VaraaAissa voit lisäksi valita, [mitä kukin työntekijä näkee](lesson:nhan-vien): tekijä näkee oman kalenterinsa, ja hallinta pysyy sinulla." },
      ],
    },
    {
      id: "viiden-rivin-ohje",
      title: "Viiden rivin ohje: kolme valmista mallia",
      blocks: [
        { p: "Puhutun ohjeen jokainen muistaa omalla tavallaan. Siksi Hanna kirjoittaa jokaisesta työstä viisi riviä ja näyttää työn kerran. Viisi riviä on niin lyhyt ohje, että sen voi teipata suoraan työpisteen viereen." },
        { img: { src: shot("nam-dong-huong-dan"), w: 900, h: 980, alt: "Videon kuva, jossa on kaksi riviä tekstiä: ”5 rivin ohje” ja ”Näytä kerran”", caption: "Kirjoita viisi riviä ja näytä kerran." } },
        { h3: "Aikojen vahvistus" },
        { ol: ["Avaa klo 9 tämän päivän ja huomisen kalenteri.", "Laita viesti niille, jotka eivät ole vahvistaneet: ”Hei! Muistutus huomisesta kynsiajastasi klo 14.”", "Jos asiakas haluaa toisen ajan, etsi se ja siirrä varaus heti.", "Jos vastausta ei tule iltapäivään mennessä, soita kerran.", "Poikkeavat asiat, kuten käsirahan palautus, hoitaa Hanna."] },
        { h3: "Varasto ja tilaukset" },
        { ol: ["Laske tuotteet maanantai-iltapäivänä kaapin listan mukaan.", "Kirjaa kaikki, mikä on alle minimin.", "Lisää sävyt, joita asiakkaat ovat kyselleet.", "Lähetä tilaus Hannan hyväksyttäväksi klo 17 mennessä.", "Kun paketti tulee, tarkista sisältö ja laita tuotteet paikoilleen."] },
        { h3: "Siivous ja pöydät valmiiksi" },
        { ol: ["Pyyhi pöytä ja käsinoja jokaisen asiakkaan jälkeen.", "Vie käytetyt välineet pesuun ja desinfiointiin.", "Laita esiin uusi pyyhe ja uudet kertakäyttötuotteet.", "Tarkista lamppu, pora ja roskis.", "Kuittaa siivouslista, kun suljet."] },
        { p: "Kellonajat ovat esimerkkejä. Tärkeintä on, että ohjeessa on aika, selvät vaiheet ja yksi rivi siitä, milloin kysytään omistajalta." },
      ],
    },
    {
      id: "ensimmainen-viikko",
      title: "Ensimmäisen viikon virheet ja 33 tuntia takaisin",
      blocks: [
        { p: "Ensimmäisellä viikolla Linan tilauksesta puuttuu yksi lakka. Hanna ei ota työtä takaisin. Ensi kerralla on lista. Jos otat työn itsellesi heti ensimmäisen virheen jälkeen, tekijät oppivat, ettei vastuuta kannata ottaa. Kysy mieluummin: ”Mikä rivi ohjeesta puuttui?” Korjaa sitten ohje." },
        { p: "Laske myös, mitä saat takaisin. Esimerkissä Hannalta jää pois puolitoista tuntia päivässä. Kun kuukaudessa on 22 työpäivää, 1,5 × 22 = 33 tuntia. Se on noin neljä kahdeksan tunnin työpäivää." },
        { img: { src: shot("so-gio-tiet-kiem-moi-thang"), w: 900, h: 980, alt: "Videon kuva laskusta 1,5 h × 22 päivää = 33 tuntia joka kuukausi, merkitty esimerkiksi", caption: "Esimerkki: 1,5 tuntia päivässä on 33 tuntia kuukaudessa." } },
        { p: "Mittaa omat työsi viikon ajan, niin saat oman lukusi. Tunnit eivät katoa, vaan joku muu tekee työn. Varaa siihen työaikaa, älä jätä sitä palkattomaksi iltatyöksi. Työaikaa ja palkkaa koskevat säännöt vaihtelevat maittain. Jos olet epävarma, kysy kirjanpitäjältä tai viranomaiselta." },
      ],
    },
  ],
  howTo: {
    title: "Anna ensimmäinen työ muille jo huomenna",
    id: "ensimmainen-tyo",
    after: "ensimmainen-viikko",
    lead: "Valitse vain yksi työ. Anna seuraava vasta, kun ensimmäinen sujuu ilman sinua.",
    steps: [
      { name: "Kirjoita lista tänä iltana", text: "Kirjaa kaikki, mitä teit tänään, myös viiden minuutin työt." },
      { name: "Kysy kaksi kysymystä", text: "Merkitse työt, jotka toistuvat ja joissa virheen voi korjata. Valitse niistä yksi." },
      { name: "Kirjoita viisi riviä", text: "Milloin työ tehdään, missä järjestyksessä ja milloin kysytään sinulta." },
      { name: "Näytä kerran", text: "Ensin sinä teet ja tekijä katsoo. Seuraavana päivänä hän tekee ja sinä olet vieressä." },
      { name: "Käy läpi viikon päästä", text: "Kysy, mikä jäi epäselväksi, korjaa ohje ja anna tekijän hoitaa työ itse." },
    ],
  },
  faq: [
    { q: "Mitä salonkiyrittäjän kannattaa delegoida ensin?", a: "Työt, jotka toistuvat ja joissa virheen voi korjata: aikojen vahvistus joka aamu, varaston tarkistus ja tilaukset joka viikko sekä siivous ja pöytien valmistelu joka päivä." },
    { q: "Mitä töitä ei kannata antaa muille?", a: "Videossa omistaja pitää itsellään hinnat, rekrytoinnin ja rahat. Muut voivat auttaa esimerkiksi keräämällä lukuja, mutta virhe näissä vie katetta tai vaikuttaa koko salonkiin." },
    { q: "Mitä teen, jos tekijä tekee virheen?", a: "Jos virhe on pieni, jätä työ hänelle ja lisää ohjeeseen puuttuva rivi. Jos sama virhe toistuu selvästä ohjeesta huolimatta, mieti, sopisiko työ paremmin jollekin toiselle." },
    { q: "Entä jos tekijät eivät halua lisätöitä?", a: "Kysy ensin syytä. Usein pelätään palkatonta työtä tai moitteita. Sijoita työ työaikaan, kierrätä vuoroja ja kirjaa, kuka vastaa mistäkin. Mahdollisesta lisäkorvauksesta sovitaan ennen aloittamista." },
  ],
  related: ["tho-gioi-muon-nghi", "nghi-mot-tuan-tiem-van-chay", "nhan-vien", "lich-hen"],
};

export default article;
