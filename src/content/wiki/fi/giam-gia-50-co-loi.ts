import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giam-gia-50-co-loi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kannattaako-alennus-salongissa",
  lesson: "giam-gia-50-co-loi",
  category: "marketing",
  title: "Kannattaako 50 prosentin alennus salongissa? Lasku ja kolme parempaa tarjousta",
  metaTitle: "Kannattaako alennus salongissa? Laske ennen tarjousta",
  metaDescription:
    "Kannattaako alennus salongissa? 40 euron kynsistä jää 17 euroa, puoleen hintaan tappiota tulee 3 euroa. Katso lasku, taulukko ja kolme parempaa tarjousta.",
  keyword: "alennus salongissa",
  keywords: ["kynsihoitolan tarjoukset", "kannattaako alennus", "salongin hiljaiset ajat", "kampanja kauneushoitolalle", "asiakas palaa toisen kerran", "kriittinen hinta salonki"],
  excerpt: "Puoleen hintaan 40 euron kynsistä tulee esimerkissä 3 euroa tappiota, ja täysi kalenteri vain kasvattaa sitä. Tässä on lasku ja kolme muuta keinoa.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/giam-gia-50-co-loi/minh-hoa-giam-gia-50-co-loi.webp",
    alt: "Piirroskuva: vasemmalla salongin omistaja laskin kädessä, oikealla neljä väsynyttä tekijää istuu jakkaroilla",
  },
  takeaways: [
    "Alennus pienentää hintaa. **Materiaalit ja palkka maksavat saman kuin ennenkin.**",
    "Esimerkissä 40 euron kynsistä jää 17 euroa. Puoleen hintaan tulee **3 euroa tappiota**.",
    "Kymmenen asiakasta puoleen hintaan on 30 euroa miinusta, vaikka kaikki viisi tuolia olisivat täynnä.",
    "Kokeile pientä alennusta hiljaisina tunteina, pientä lisäpalvelua tai etua toisesta käynnistä.",
    "Laske ennen alennusta: paljonko jää, kun kulut on maksettu?",
  ],
  intro: [
    "Kannattaako iso alennus salongissa, jos naapurikin antaa sellaisen? Videolla vastapäisen salongin ikkunassa lukee 50 prosenttia, ja Hannaa hermostuttaa: ”Pitäisikö meidänkin?” Lina ojentaa laskimen: ”Laske ensin.”",
    "Artikkeli kuuluu videoon ”Kannattaako 50 %:n alennus salongissa? Laske ensin”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hahmot ovat kuvitteellisia ja luvut esimerkkejä. Tee sama lasku omilla hinnoillasi ennen kuin päätät mitään.",
  ],
  sections: [
    {
      id: "puolen-hinnan-lasku",
      title: "Mitä 40 euron kynsistä jää puoleen hintaan",
      blocks: [
        { p: "Normaalihinta ilman arvonlisäveroa on 40 euroa. Materiaaleihin menee 3 euroa, palkkaan ja sivukuluihin 20. Jäljelle jää 17 euroa, ja siitä maksetaan vuokra, sähkö ja omistajan osuus. Jos et ole ennen purkanut hintaa osiin, aloita artikkelista [paljonko yksistä kynsistä jää käteen](lesson:loi-nhuan-mot-bo-mong)." },
        { p: "Puoleen hintaan saat 20 euroa. Geeli maksaa yhä saman, ja tekijä tekee saman työn, joten kulut ovat edelleen 23 euroa. Tappiota tulee 3 euroa jo ennen vuokraa." },
        { img: { src: img("giam-50-con-lai"), alt: "Pylväs 50 prosentin alennuksella: hinta ilman alv:a on 20 euroa, palkka 20 ja aineet 3 ylittävät hinnan", w: 900, h: 980, caption: "Pelkkä palkka vie koko hinnan." } },
        { p: "Täysi kalenteri ei korjaa asiaa. Kymmenen asiakasta tuo 30 euroa miinusta. Normaalihinnalla samoista kymmenestä olisi jäänyt 170 euroa, joten eroa on 200 euroa." },
        { img: { src: img("so-khach-phai-lam"), alt: "Kymmenen asiakasta puoleen hintaan: 10 kertaa -3 euroa on -30 euroa", w: 900, h: 980 } },
      ],
    },
    {
      id: "alennustaulukko",
      title: "Kuinka suuren alennuksen salonki kestää?",
      blocks: [
        { p: "Taulukossa ovat samat 40 euron kynnet ja 23 euron kulut. Viimeinen sarake kertoo, montako asiakasta tarvitset, jotta saat saman 170 euroa kuin kymmenestä normaalihintaisesta käynnistä." },
        {
          table: {
            head: ["Alennus", "Hinta ilman alv:a", "Jää yhdestä käynnistä", "Asiakkaita 170 euroon"],
            rows: [
              ["Ei alennusta", "40 €", "17 €", "10"],
              ["10 %", "36 €", "13 €", "14"],
              ["20 %", "32 €", "9 €", "19"],
              ["30 %", "28 €", "5 €", "34"],
              ["40 %", "24 €", "1 €", "170"],
              ["50 %", "20 €", "-3 €", "Ei onnistu"],
            ],
          },
        },
        { p: "Raja kulkee 23 eurossa eli 42,5 prosentin alennuksessa. Sen alapuolella jokainen uusi varaus kasvattaa tappiota. Jo 30 prosentin alennuksella asiakkaita tarvitaan yli kolminkertainen määrä." },
        { note: "Käytä laskussa verottomia hintoja, sillä arvonlisävero ei ole salongin rahaa. Yleinen verokanta on Suomessa 25,5 % vuonna 2026 (vero.fi), joten 40 euron veroton hinta on hinnastossa 50,20 euroa.", kind: "info", title: "Vero pois ensin" },
      ],
    },
    {
      id: "kolme-muuta-keinoa",
      title: "Kolme tarjousta, joista jää rahaa",
      blocks: [
        { img: { src: img("ba-cach-khac"), alt: "Kolme muuta keinoa: pieni alennus hiljaisena aikana, pieni lisäpalvelu samalla hinnalla ja etu toisesta käynnistä", w: 900, h: 980 } },
        { h3: "1. Pieni alennus hiljaisina tunteina" },
        { p: "Hanna antaa tiistaiaamuisin 10 prosenttia alennusta. Hinta on 36 euroa, kulut 23, ja 13 euroa jää. Tuoli olisi muuten tyhjä, joten jokainen asiakas auttaa." },
        { img: { src: img("giam-10-sang-thu-ba"), alt: "Pylväs tiistaiaamun 10 prosentin alennuksella: hinta ilman alv:a 36 euroa, palkka 20, aineet 3 ja jäljelle 13", w: 900, h: 980 } },
        { p: "Jos maksat tuntipalkkaa, hiljaisella tiistailla on toinenkin puoli. Palkka juoksee, tuli asiakas tai ei. Yksi 36 euron käynti, johon kuluu 3 euron materiaalit, tuo silloin 33 euroa, jotka olisivat muuten jääneet saamatta. Tämä pätee vain, jos tunti olisi oikeasti ollut tyhjä. Jos lauantain asiakas siirtyy tiistaille halvemman hinnan perässä, annoit hänelle vain alennuksen." },
        { h3: "2. Pieni lisäpalvelu, sama hinta" },
        { p: "Anna jotain nopeaa, johon kuluu vähän tuotetta: käsivoide ja lyhyt hieronta, kaksi pientä kiveä tai yhden kynnen korjaus. Jos lisä maksaa sinulle euron eikä vie juuri aikaa, 40 euron kynsistä jää yhä 16 euroa. Hinnasto pysyy ennallaan, eikä hintaa tarvitse myöhemmin nostaa takaisin." },
        { h3: "3. Etu toisesta käynnistä" },
        { p: "Kun etu tulee seuraavasta käynnistä, sen saa asiakas, joka palaa. [Digitaalinen leimakortti](lesson:the-khach-quen) laskee käynnit puolestasi, ja se on VaraaAissa maksuton. Myös merkintä asiakkaan seuraavaan varaukseen riittää." },
      ],
    },
    {
      id: "mita-sanot",
      title: "Mitä sanot, kun asiakas mainitsee halvemman salongin",
      blocks: [
        { p: "Vastaa ystävällisesti äläkä arvostele naapuria. Tarjoa sitten jotain, mistä voit oikeasti pitää kiinni." },
        {
          ul: [
            "Tiskillä: ”Joo, näin kyltin. Me pidämme hinnan ennallaan, jotta ehdimme tehdä työn kunnolla. Jos tiistaiaamu sopii, saat 10 prosenttia alennusta.”",
            "Viesti vakioasiakkaalle: ”Hei Anna! Tiistaiaamuna on kaksi vapaata aikaa, ja saat niistä 10 % alennusta. Valitse aika tästä: [varauslinkki].”",
            "Asiakkaan lähtiessä: ”Jos tulet uudestaan neljän viikon sisällä, saat käsihoidon kaupan päälle. Varataanko aika saman tien?”",
          ],
        },
        { p: "Hiljaiset tunnit löydät [ajanvarauskalenterista](lesson:lich-hen): katso neljä viime viikkoa ja laske tyhjät tuolit aamu- ja iltapäiviltä. Rajaa tarjous niihin tunteihin ja kirjoita näkyviin, milloin se päättyy." },
        { note: "Alennusten mainonnasta on omat säännöt, ja ne vaihtelevat maittain. Tarkista ne kuluttajaviranomaiselta ennen kampanjaa. Älä koskaan nosta vanhaa hintaa vain siksi, että voisit laskea sitä.", kind: "warn" },
      ],
    },
  ],
  howTo: {
    title: "Tarkista alennus ennen kuin kerrot siitä",
    id: "tarkista-alennus",
    after: "alennustaulukko",
    lead: "Tarvitset laskimen ja kymmenen minuuttia yhtä palvelua kohti.",
    steps: [
      { name: "Kirjoita veroton hinta", text: "Valitse palvelu, josta aiot antaa alennusta." },
      { name: "Laske yhden käynnin kulut", text: "Materiaalit sekä palkka sivukuluineen. Esimerkissä 3 + 20 = 23 euroa." },
      { name: "Vähennä kulut uudesta hinnasta", text: "Jos tulos on lähellä nollaa tai miinuksella, lopeta tähän." },
      { name: "Laske tarvittavat asiakkaat", text: "Jaa nykyinen tuotto sillä, mitä uudesta hinnasta jää. Vertaa tulosta tuoleihin ja tunteihin." },
      { name: "Kokeile neljä viikkoa", text: "Valitse yksi hiljainen aamu, päätä loppupäivä ja merkitse muistiin, moniko uusi asiakas palasi." },
    ],
  },
  faq: [
    { q: "Voiko 50 prosentin alennus olla kannattava?", a: "Vain jos yhden käynnin kulut ovat alle puolet hinnasta. Esimerkissä kulut ovat 23 euroa ja hinta 40, joten puoleen hintaan tulee joka kerta 3 euroa tappiota. Laske omilla palkoillasi ja materiaaleillasi." },
    { q: "Kuinka suuren alennuksen kynsihoitola voi antaa?", a: "Se riippuu siitä, mitä kulujen jälkeen jää. Esimerkissä 10 prosentin alennuksella jää 13 euroa 17:n sijaan, ja tarvitset 14 asiakasta kymmenen sijaan. 30 prosentilla tarvitsisit 34." },
    { q: "Mitä teen, kun naapurisalonki laskee hintojaan?", a: "Tee ensin oma laskusi. Kokeile sitten pientä alennusta hiljaisina tunteina, pientä lisäpalvelua tai etua toisesta käynnistä. Viesti ensin omille asiakkaillesi." },
    { q: "Onko lisäpalvelu parempi kuin alennus?", a: "Usein se on halvempi, jos se on nopea. 20 minuuttia pidempi käynti maksaa palkkaa, joten mittaa aika ennen kuin lupaat mitään." },
    { q: "Miten saan tarjouksella tulleen asiakkaan palaamaan?", a: "Anna etu vasta toisesta käynnistä ja varaa seuraava aika ennen kuin asiakas lähtee. Silloin ensimmäinen käynti maksaa omat kulunsa." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "khach-moi-khong-quay-lai", "thang-dong-thang-vang", "tang-gia-lam-nail"],
};

export default article;
