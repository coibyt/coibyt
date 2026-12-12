import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tang-gia-lam-nail/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "hinnankorotus-kynsisalongissa-ja-viesti-asiakkaille",
  lesson: "tang-gia-lam-nail",
  category: "salon",
  title: "Hinnankorotus kynsisalongissa: laskelma, viesti asiakkaille ja vanha hinta vakioille",
  metaTitle: "Hinnankorotus kynsisalongissa: laskelma ja valmis viesti",
  metaDescription:
    "Hinnankorotus kynsisalongissa pelottaa? Laske, montako asiakasta riittää samaan myyntiin, kopioi valmis viesti ja anna vakioasiakkaille siirtymäaika.",
  keyword: "hinnankorotus kynsisalongissa",
  keywords: ["hinnankorotus viesti asiakkaille", "kynsien hinnat salongissa", "geelilakkauksen hinta", "lähtevätkö asiakkaat hinnankorotuksen takia", "kynsisalongin hinnoittelu", "alennus vai hinnankorotus"],
  excerpt: "Kun hinta nousee 50 eurosta 55 euroon, 91 käyntiä tuo saman myynnin kuin ennen 100. Laskelma, kolme vaihetta ja valmiit viestit vakioasiakkaille.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/tang-gia-lam-nail/minh-hoa-tang-gia-lam-nail.webp",
    alt: "Piirros: viininpunaiseen paitaan pukeutunut omistaja laskin kädessä vasemmalla, tyytyväinen asiakas katsoo puhelintaan oikealla",
  },
  takeaways: [
    "Kun hinta nousee 10 prosenttia, käyntejä voi olla noin 9 prosenttia vähemmän **samalla myynnillä**.",
    "20 prosentin alennus vaatii **neljänneksen lisää asiakkaita** ja tuo mukanaan myös lisää työtä.",
    "**Kerro kuukautta ennen** kolmessa paikassa: tiskillä, viestillä vakioasiakkaille ja varaussivulla.",
    "**Kerro oikea syy**, esimerkiksi parempi geeli ja seitsemän päivän korjauslupaus.",
    "**Anna vakioasiakkaille vanha hinta vielä kahdeksi kuukaudeksi.** He tuntevat itsensä arvostetuiksi.",
  ],
  intro: [
    "Hinnankorotus kynsisalongissa lykkääntyy helposti vuodella ja sitten toisella. Hannan geelilakkaus on maksanut 50 euroa kolme vuotta. Vuokra nousee, geelit kallistuvat ja palkat nousevat. Vain hinta pysyy paikallaan.",
    "Artikkeli liittyy videoon ”Hinnan nosto pelottaa? 3 vaihetta”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hanna on keksitty hahmo, ja luvut ovat esimerkkejä. Taulukkoa ja viestejä voit käyttää omilla luvuillasi.",
  ],
  sections: [
    {
      id: "paikallaan-pysyva-hinta",
      title: "Paikallaan pysyvä hinta maksaa sinulle jo nyt",
      blocks: [
        { p: "Kun kulut nousevat eikä hinta nouse, erotus on pois omistajan osuudesta. Siitä ei tule erillistä ilmoitusta. Sen huomaa vasta kuun lopussa." },
        { img: { src: img("chi-phi-tang-gia-dung-yen"), alt: "Kolme riviä, joissa kaikissa lukee Nousee: vuokra nousee joka vuosi, geelien ja välineiden ostohinnat kallistuvat, hyvät tekijät on pidettävä. Alla: hinta ennallaan", caption: "Kolme kulua nousee, yksi luku pysyy paikallaan.", w: 900, h: 980 } },
        { p: "Vertaa kolmen vuoden takaista laskua tämän kuun laskuun. Oletetaan, että vuokra, tarvikkeet ja palkat ovat nousseet yhteensä 3 € asiakasta kohti (esimerkki). Kun käyntejä on 100 kuussa, saat samasta työstä 300 € vähemmän. Omat kulusi asiakasta kohti lasket artikkelin [mitä yksistä kynsistä jää omistajalle](lesson:loi-nhuan-mot-bo-mong) avulla." },
      ],
    },
    {
      id: "laske-ensin",
      title: "Laske ensin: montako asiakasta voi lähteä",
      blocks: [
        { p: "Hannaa pelottaa: ”Entä jos vakioasiakkaat lähtevät?” Siksi hän laskee. 100 käyntiä hintaan 50 € on 5 000 €. Kun hinta on 55 €, samaan myyntiin riittää 91 käyntiä. Se on yhdeksän käyntiä vähemmän työtä." },
        { img: { src: img("so-sanh-300k-va-330k"), alt: "Pylväskaavio: 50 € ja 100 käyntiä on 5 000 €, 55 € ja vain 91 käyntiä on 5 005 €, 9 käyntiä vähemmän, merkitty esimerkiksi", caption: "Sama myynti yhdeksällä käynnillä vähemmän.", w: 900, h: 980 } },
        { p: "Kaava on yksinkertainen: jaa nykyinen myynti uudella hinnalla. Taulukon lähtökohta on 100 käyntiä hintaan 50 €, ja luvut on pyöristetty ylöspäin." },
        {
          table: {
            head: ["Muutos", "Uusi hinta", "Käyntejä 5 000 €:n myyntiin", "Verrattuna sataan"],
            rows: [
              ["+5 %", "52,50 €", "96", "4 vähemmän"],
              ["+10 %", "55 €", "91", "9 vähemmän"],
              ["+15 %", "57,50 €", "87", "13 vähemmän"],
              ["+20 %", "60 €", "84", "16 vähemmän"],
              ["−10 %", "45 €", "112", "12 enemmän"],
              ["−20 %", "40 €", "125", "25 enemmän"],
            ],
          },
        },
        { p: "Kaksi viimeistä riviä näyttävät, miksi alennukset väsyttävät. 20 prosentin alennuksella tarvitset neljänneksen lisää asiakkaita vain pysyäksesi paikallasi. Samalla kuluu enemmän geeliä ja työtunteja. Vakioasiakas oppii odottamaan seuraavaa alennusta. Aiheesta on oma artikkelinsa: [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi)." },
        { note: "Taulukossa on vain myynti. Kuluttajahinta sisältää arvonlisäveron, joten osa korotuksesta menee veroon. Suomen yleisellä 25,5 prosentin verokannalla (2026) viiden euron korotuksesta jää noin 3,98 € ennen muita kuluja. Tarkista oma tilanteesi kirjanpitäjältä.", kind: "info", title: "Muista arvonlisävero" },
      ],
    },
    {
      id: "kuukausi-etukateen",
      title: "Vaihe 1: kerro kuukautta ennen kolmessa paikassa",
      blocks: [
        { p: "Huonoin hetki kuulla uudesta hinnasta on kassalla. Kun kerrot kuukautta ennen, moni vakioasiakas ehtii käydä vielä kerran vanhalla hinnalla ja miettiä rauhassa." },
        { img: { src: img("bao-truoc-mot-thang-ba-cho"), alt: "Kerro kuukautta ennen: tiskille lappu uudesta hinnasta ja alkamispäivästä, viesti vakioasiakkaille WhatsAppissa tai Messengerissä ja tieto varaussivulle ennen varausta", caption: "Kolme paikkaa, kaikissa sama alkamispäivä.", w: 900, h: 980 } },
        {
          ul: [
            "**Tiskillä:** uusi hinta ja alkamispäivä. Tulostettavan listan teet VaraaAin maksuttomalla [hinnastotyökalulla](lesson:bang-gia).",
            "**Viestillä:** vakioasiakkaan on mukavampi kuulla asiasta sinulta kuin lapusta.",
            "**Varaussivulla:** lisää rivi palvelun kuvaukseen ja vaihda hinta alkamispäivänä kohdassa [palvelut ja hinnat](lesson:dich-vu).",
          ],
        },
        { note: "”Moi! Geelilakkauksemme hinta on 1.2. alkaen 55 €. Vaihdoimme parempaan geeliin, ja korjaamme mahdolliset viat ilmaiseksi 7 päivän ajan. Sinulle vakioasiakkaana vanha 50 €:n hinta on voimassa maaliskuun loppuun. Kiitos, että käyt meillä!”", kind: "tip", title: "Viesti hinnankorotuksesta vakioasiakkaalle" },
      ],
    },
    {
      id: "syy-ja-vanha-hinta",
      title: "Vaiheet 2 ja 3: oikea syy ja kiitos vakioasiakkaille",
      blocks: [
        { p: "Hannan syy on lyhyt ja helppo tarkistaa: parempi geeli ja seitsemän päivän korjauslupaus. Kerro vain se, mikä on totta. Jos palvelu ei ole muuttunut, sano suoraan, että vuokra ja tarvikkeet ovat kallistuneet kolme vuotta. Pitkä anteeksipyytely tekee asiakkaankin epävarmaksi. Jos korjauslupausta ei vielä ole, [kirjoita se ensin](lesson:mong-bong-loi-tai-ai)." },
        { img: { src: img("gia-cu-cho-khach-quen"), alt: "Vanha hinta vakioille: vakioasiakkaalla vanha hinta 50 € vielä 2 kuukautta, uudella asiakkaalla uusi hinta 55 €", caption: "Vakioasiakkaille kaksi kuukautta lisää, uusille uusi hinta.", w: 900, h: 980 } },
        { p: "Mitä kiitos maksaa? Jos sadasta käynnistä 60 on vakioasiakkaiden, kuukausi näyttää tältä: 60 × 50 € + 40 × 55 € = 5 200 €. Se on silti enemmän kuin entinen 5 000 €." },
        { p: "Lähteekö joku? Videossa muutama lähtee, mutta useimmat jäävät. Jos joku pyytää alennusta, vastaa ystävällisesti ja selvästi:" },
        {
          ul: [
            "”Uusi hinta on kaikille sama, ja sinulla vanha hinta on voimassa maaliskuun loppuun.”",
            "”Jos haluat edullisemman vaihtoehdon, voimme tehdä yksivärisen lakkauksen ilman koristeita. Kerron hinnan.”",
            "”Ymmärrän hyvin. Olet aina tervetullut takaisin.”",
          ],
        },
        { p: "Kerro asiasta tekijöille ennen asiakkaita. He saavat suurimman osan kysymyksistä ja haluavat tietää, muuttuuko oma palkka. Hinnalla salonki kertoo myös, minkä arvoista tekijän osaaminen on." },
      ],
    },
  ],
  howTo: {
    title: "Hinnankorotuksen aikataulu kolmelle kuukaudelle",
    id: "hinnankorotuksen-aikataulu",
    after: "syy-ja-vanha-hinta",
    lead: "Päätä alkamispäivä ja laske siitä taaksepäin.",
    steps: [
      { name: "Viisi viikkoa ennen: laske", text: "Selvitä kulut asiakasta kohti, valitse uusi hinta ja jaa nykyinen myynti sillä. Näet, montako käyntiä riittää." },
      { name: "Neljä viikkoa ennen: ensin tiimi, sitten asiakkaat", text: "Kerro tekijöille. Laita sitten lappu tiskille, lähetä viesti vakioasiakkaille ja päivitä varaussivu." },
      { name: "Alkamispäivä: vaihda hinta", text: "Muuta hinta palveluihin, vaihda tulostettu hinnasto ja poista vanhat hintakuvat somesta." },
      { name: "Kaksi ensimmäistä kuukautta: vanha hinta vakioille", text: "Merkitse, kenellä vanha hinta on ja mihin asti, jotta jokainen tekijä laskuttaa oikein." },
      { name: "Kahden kuukauden jälkeen: katso luvut", text: "Vertaa käyntejä ja myyntiä aiempaan. Merkitse kalenteriin hintojen tarkistus kerran vuodessa." },
    ],
  },
  faq: [
    { q: "Paljonko kynsien hintaa kannattaa nostaa?", a: "Videossa hinta nousee 50 eurosta 55 euroon eli 10 prosenttia. Lähde omista kuluistasi ja alueesi hinnoista. Pieni, säännöllinen korotus on yleensä helpompi selittää kuin yksi iso monen vuoden jälkeen." },
    { q: "Lähtevätkö asiakkaat, jos nostan hintoja?", a: "Muutama voi lähteä. Esimerkissä 91 käyntiä hintaan 55 € tuo saman myynnin kuin 100 käyntiä hintaan 50 €. Laske ensin oma lukusi ja vertaa sitä siihen, mitä oikeasti tapahtuu." },
    { q: "Kuinka ajoissa hinnankorotuksesta pitää kertoa?", a: "Hanna kertoo kuukautta ennen. Silloin neljän viikon välein käyvä asiakas kuulee asiasta ennen muutosta. Merkitse alkamispäivä lappuun, viestiin ja varaussivulle." },
    { q: "Mitä hintaa käytän, jos aika on varattu ennen korotusta?", a: "Yksinkertaisinta on pitää se hinta, jonka asiakas näki varatessaan. Hintojen ilmoittamista koskevat säännöt vaihtelevat maittain, joten tarkista omasi." },
    { q: "Olisiko kampanja parempi kuin hinnankorotus?", a: "Vertaa lukuja. 20 prosentin alennuksella tarvitset 125 käyntiä sadan sijasta samaan myyntiin. Jos tekijöiden kalenterit ovat jo täynnä, 25 lisäasiakkaalle ei ole tilaa." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "giam-gia-50-co-loi", "vi-sao-bo-mong-gia-khac-nhau", "bang-gia"],
};

export default article;
