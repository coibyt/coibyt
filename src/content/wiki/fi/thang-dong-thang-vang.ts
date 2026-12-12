import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thang-dong-thang-vang/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-hiljainen-kausi-paljonko-saastaa",
  lesson: "thang-dong-thang-vang",
  category: "salon",
  title: "Salongin hiljainen kausi: paljonko vilkkaasta kuusta pitää säästää?",
  metaTitle: "Salongin hiljainen kausi: paljonko pitää säästää?",
  metaDescription:
    "Salongin hiljainen kausi ei yllätä, kun jaat vilkkaan kuun rahat neljään purkkiin. Näin lasket kolmen kuukauden puskurin ja käytät tyhjät tunnit hyödyksi.",
  keyword: "salongin hiljainen kausi",
  keywords: ["salongin kassavirta", "yrityksen puskurirahasto", "kiinteät kulut kauneushoitola", "hiljainen tammikuu salongissa", "yrittäjän oma palkka", "mitä tehdä kun asiakkaita on vähän"],
  excerpt: "Joulukuun myynti on 28 000 euroa, tammikuun 12 000, ja kiinteät kulut ovat yhä 15 000. Neljä purkkia auttaa Hannaa varautumaan.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/thang-dong-thang-vang/minh-hoa-thang-dong-thang-vang.webp",
    alt: "Piirroskuva: vasemmalla salongin omistaja tekee kynsiä pöydän ääressä, oikealla hän istuu laskujen peittämän työpöydän takana",
  },
  takeaways: [
    "Vilkkaan kuun myynnistä osa on jo varattu: siinä on ensi kuun vuokraa ja palkkoja.",
    "Jaa rahat **neljään purkkiin**: kiinteät kulut, materiaalit ja verot, säästö, oma palkka.",
    "Tavoite on **kolmen kuukauden kiinteät kulut**. Jos ne ovat 15 000 euroa kuussa, puskuri on 45 000 euroa.",
    "Kun säästät 5 000 euroa vilkkaassa kuussa, yhdeksän kertaa riittää.",
    "Käytä hiljaiset viikot viesteihin vanhoille asiakkaille, huoltoon ja harjoitteluun.",
  ],
  intro: [
    "Salongin hiljainen kausi tulee joka vuosi, ja silti se yllättää monen kassan. Ennen joulua Hannan kalenteri on täynnä ja myynti on 28 000 euroa. Hän ilahtuu, ostaa uuden tuolin ja vaihtaa puhelimenkin. Tammikuussa myynti on 12 000 euroa.",
    "Artikkeli kuuluu videoon ”Vilkas vai hiljainen kuukausi: paljonko salongin pitää säästää?”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat kuvitteellisia hahmoja. Kaikki luvut ovat esimerkkejä ilman arvonlisäveroa.",
  ],
  sections: [
    {
      id: "miksi-rahat-loppuvat",
      title: "Miksi rahat loppuvat ennätyskuun jälkeen?",
      blocks: [
        { p: "Myynti voi pudota nopeasti, mutta vuokra, palkat ja sähkö pysyvät ennallaan. Hannan kiinteät kulut ovat 15 000 euroa, olivatpa tuolit täynnä tai tyhjinä. Tammikuun 12 000 eurosta jää siis puuttumaan 3 000, eikä geelejä ole vielä ostettu." },
        { img: { src: img("truoc-va-sau-tet"), alt: "Kaksi pylvästä: joulukuun myynti 28 000 euroa ja tammikuun myynti joulun jälkeen 12 000 euroa, merkitty esimerkiksi", w: 900, h: 980, caption: "Myynti laskee 16 000 euroa. Kiinteät kulut pysyvät." } },
        { p: "Lina kysyy: ”Mutta viime kuussahan myimme 28 000 eurolla?” Niin myytiinkin. Kahden kuukauden myynti on yhteensä 40 000 euroa ja kiinteät kulut 30 000. Materiaaleihin, veroihin ja Hannan palkkaan jää 10 000 euroa. Salongilla menee ihan hyvin. Raha vain käytettiin ennen kuin hiljainen kuukausi ehti alkaa." },
      ],
    },
    {
      id: "nelja-purkkia",
      title: "Jaa vilkkaan kuun rahat neljään purkkiin",
      blocks: [
        { p: "Siitä lähtien Hanna jakaa rahat ensin ja ostaa vasta sitten." },
        {
          table: {
            head: ["Purkki", "Mihin", "Esimerkki", "Osuus 28 000 eurosta"],
            rows: [
              ["1. Kiinteät kulut", "Vuokra, palkat, sähkö", "15 000 €", "noin 54 %"],
              ["2. Materiaalit ja verot", "Ostot ja verot", "5 000 €", "noin 18 %"],
              ["3. Säästö", "Hiljaiset kuukaudet", "5 000 €", "noin 18 %"],
              ["4. Omistajan palkka", "Mitä jää jäljelle", "3 000 €", "noin 11 %"],
            ],
          },
        },
        { img: { src: img("chia-tien-bon-hu"), alt: "Neljä purkkia: kiinteät kulut 15 000 euroa, materiaalit ja verot 5 000, säästöön 5 000, omistajan palkka 3 000", w: 900, h: 980 } },
        { p: "Säästö on tarkoituksella ennen omaa palkkaa. Jos säästöön menee vain se, mitä kuun lopussa sattuu jäämään, purkki pysyy yleensä tyhjänä. Oma palkka kuuluu silti listalle. Jos salonki maksaa kaikille muille mutta ei sinulle, hinnat kannattaa laskea uudelleen." },
        { p: "Purkit voivat olla tavallisia pankkitilejä. Yksi lisätili purkeille kaksi ja kolme riittää. Siirrä rahat samana päivänä, kun suljet kuukauden kirjanpidon." },
        { note: "Asiakkaalta peritty arvonlisävero ei ole salongin tuloa. Yleinen verokanta on 25,5 % vuonna 2026 (vero.fi), joten 28 000 euron verottomaan myyntiin tulee veroa 7 140 euroa ennen ostojen vähennyksiä. Pidä se erillään neljästä purkista. Kysy kirjanpitäjältä, paljonko sinun kannattaa varata veroihin.", kind: "warn", title: "Pidä arvonlisävero erillään" },
      ],
    },
    {
      id: "paljonko-riittaa",
      title: "Paljonko säästöä riittää?",
      blocks: [
        { p: "Tavoite on kolmen kuukauden kiinteät kulut. Hannalla se on 3 × 15 000 = 45 000 euroa. Summa kuulostaa isolta, mutta sitä ei tarvitse kerätä kerralla. Kun säästät jokaisessa vilkkaassa kuussa 5 000 euroa, yhdeksän kertaa riittää." },
        { img: { src: img("quy-ba-thang-chi-phi"), alt: "Lasku kolmen kuukauden kiinteistä kuluista: 3 kertaa 15 000 on 45 000 euroa, merkitty esimerkiksi", w: 900, h: 980 } },
        { p: "Mihin puskuri riittää? Jos salonki olisi kokonaan kiinni eikä rahaa tulisi lainkaan, 45 000 eurolla maksaa kiinteät kulut kolmen kuukauden ajan. Jos kuukaudet ovat Hannan tammikuun kaltaisia ja vajetta tulee 3 000 euroa kerrallaan, puskuri kattaa niitä viisitoista." },
        { p: "Pienempi esimerkki: kahden tuolin salongissa kiinteät kulut ovat 5 000 euroa kuussa, joten tavoite on 15 000 euroa. Jos vilkkaasta kuusta jää säästöön 1 000 euroa, tarvitaan viisitoista vilkasta kuukautta. Aseta silloin lähempiä välitavoitteita: ensin yhden kuukauden kulut, sitten kahden, sitten kolmen." },
      ],
    },
    {
      id: "mita-tehda-hiljaisena-aikana",
      title: "Mitä tehdä, kun salongissa on hiljaista?",
      blocks: [
        { img: { src: img("viec-nen-lam-thang-vang"), alt: "Hiljaisen ajan lista: viesti vanhoille asiakkaille ja kutsu takaisin, huolla ja harjoittele, koska kiireessä siihen ei ole aikaa", w: 900, h: 980 } },
        {
          ul: [
            "**Viesti vanhoille asiakkaille.** VaraaAin [asiakasrekisteristä](lesson:khach-hang) näet, ketkä eivät ole käyneet pitkään aikaan. Kirjoita nimellä ja mainitse edelliset kynnet.",
            "**Huolla ja siivoa.** Lamput, porat, tuolit ja pölynsuodattimet. Laske varasto ja poista vanhentuneet tuotteet.",
            "**Harjoitelkaa.** Yksi tekniikka viikossa, ja kokenein opettaa muita. Ota tuloksista kuvia salongin sivulle.",
            "**Sovi lomista.** Tammikuun loma rasittaa salonkia vähemmän kuin joulukuun. Sovi ajat tiimin kanssa ja tarkista, mitä laki ja työehtosopimus lomista sanovat.",
          ],
        },
        { p: "Valmis viesti: ”Hei Maria, täällä Lina salongilta. Miten maitoisen vaaleanpunaiset kynnet kestivät? Meillä on vapaata keskiviikkoaamuna ja torstai-iltapäivällä, jos haluat uudet.” Alennusta siinä ei ole, eikä sitä tarvita. Jos suunnittelet kampanjaa, laske ensin, [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi)." },
      ],
    },
    {
      id: "suunnittele-vuosi",
      title: "Merkitse hiljaiset kuukaudet etukäteen",
      blocks: [
        { p: "Ota esiin viimeisten 12 kuukauden myynti ja merkitse vilkkaat ja hiljaiset kuut. Koulun lähellä heinäkuu voi olla tyhjä, rannan lähellä täynnä. Jos salonkisi on uusi, aloita lukujen kirjaaminen nyt. VaraaAin [yleisnäkymä](lesson:tong-quan) auttaa seuraamaan varauksia ja myyntiä." },
        { p: "Kun vuoden rytmi on paperilla, isoille ostoksille löytyy luonteva hetki: purkkien täyttämisen jälkeen. Hanna voi yhä ostaa uuden tuolin. Kuinka paljon yhdet kynnet tuovat kiinteisiin kuluihin, selviää artikkelista [paljonko yksistä kynsistä jää käteen](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
  ],
  howTo: {
    title: "Näin keräät puskurin hiljaista kautta varten",
    id: "keraa-puskuri",
    after: "paljonko-riittaa",
    lead: "Aloita päivänä, jona suljet vilkkaan kuukauden kirjanpidon.",
    steps: [
      { name: "Laske kiinteät kulut yhteen", text: "Vuokra, palkat sivukuluineen, sähkö, vakuutukset ja ohjelmistot. Käytä kolmen kuukauden keskiarvoa." },
      { name: "Kerro kolmella", text: "Se on tavoitteesi. Kirjoita luku paikkaan, jossa teet laskut." },
      { name: "Avaa erillinen tili", text: "Pidä puskuri erossa tilistä, jolta maksat arjen laskut." },
      { name: "Siirrä rahat ensin", text: "Täytä purkit ennen ostoksia, ja säästö ennen omaa palkkaa." },
      { name: "Tarkista neljännesvuosittain", text: "Jaa säästöt yhden kuukauden kiinteillä kuluilla. Tulos kertoo, montako kuukautta salonki pärjäisi." },
    ],
  },
  faq: [
    { q: "Kuinka paljon salongilla pitäisi olla säästössä?", a: "Videon tavoite on kolmen kuukauden kiinteät kulut. Jos ne ovat 15 000 euroa kuussa, summa on 45 000 euroa. Jos aloitat nollasta, ota ensimmäiseksi tavoitteeksi yksi kuukausi." },
    { q: "Mitkä ovat salongin kiinteitä kuluja?", a: "Kulut, jotka maksat, vaikka yksikään asiakas ei tulisi: vuokra, sovitut palkat, sähkö, vakuutukset ja ohjelmistot. Geelien ja muiden materiaalien määrä vaihtelee varausten mukaan, joten ne kuuluvat toiseen purkkiin." },
    { q: "Miksi tammikuu on salongissa hiljainen?", a: "Esimerkissä asiakkaat laitattavat kynnet ennen joulua ja käyvät sen jälkeen harvemmin. Oma kalenterisi kertoo enemmän kuin mikään yleissääntö, joten vertaa samoja kuukausia eri vuosilta." },
    { q: "Paljonko omistajan pitäisi maksaa itselleen palkkaa?", a: "Esimerkissä kolmen ensimmäisen purkin jälkeen jää 3 000 euroa. Sinulla summa on toinen. Valitse taso, jonka salonki kestää myös hiljaisena kuukautena, ja kysy kirjanpitäjältä, miten nostat sen omassa yhtiömuodossasi." },
    { q: "Kannattaako hiljaisena kautena antaa alennusta?", a: "Pieni alennus muuten tyhjiin tunteihin voi toimia. Laske ensin, mitä palkan ja materiaalien jälkeen jää, ja viesti vanhoille asiakkaille ennen kuin maksat mainoksista." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "giam-gia-50-co-loi", "khach-hang", "nghi-mot-tuan-tiem-van-chay"],
};

export default article;
