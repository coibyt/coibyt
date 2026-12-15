import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mo-tiem-can-bao-nhieu-tien/${name}.webp`;
const shot = (name: string) => `/wiki/mo-tiem-can-bao-nhieu-tien/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "paljonko-salongin-perustaminen-maksaa",
  lesson: "mo-tiem-can-bao-nhieu-tien",
  category: "salon",
  title: "Paljonko salongin perustaminen maksaa? Laske kolme osaa ja hiljaiset kuukaudet",
  metaTitle: "Paljonko salongin perustaminen maksaa? 3 osaa",
  metaDescription:
    "Salongin perustaminen maksaa muutakin kuin remontin. Laske kertakulut, vuokravakuus ja ensimmäiset hiljaiset kuukaudet. Mukana esimerkki ja muistilista.",
  keyword: "salongin perustaminen",
  keywords: ["salongin perustamiskustannukset", "kynsistudion perustaminen hinta", "kampaamon alkupääoma", "liiketilan vuokravakuus", "paljonko rahaa salongin avaamiseen"],
  excerpt: "Hannalla on 30 000 euroa, ja remonttiin ja vakuuteen menee 24 000. Näyttää riittävän. Kun kolme hiljaista kuukautta lasketaan mukaan, puuttuu 2 000 euroa.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-mo-tiem-can-bao-nhieu-tien"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä laskimen kanssa, oikealla sama yrittäjä katsoo ylös salongin julkisivua",
  },
  takeaways: [
    "Kuluissa on kolme osaa: **kertakulut, vuokravakuus ja alun arkikulut**, kun asiakkaita on vielä vähän.",
    "Kolmas osa unohtuu useimmin. Vähennä jokaisen alkukuukauden kuluista myynti ja laske erotukset yhteen.",
    "Esimerkissä 18 000 + 6 000 + 8 000 = **32 000 euroa**. Hannalla on 30 000.",
    "Laske myös versio, jossa asiakkaat tulevat myöhemmin, ennen kuin allekirjoitat mitään.",
    "Älä laske mukaan perheen säästöjä tai vanhan salongin puskuria.",
  ],
  intro: [
    "Kun salongin perustaminen tulee puheeksi, useimmat laskevat remontin ja tuolit ja lopettavat siihen. Niin aloitti Hannakin. Hän oli säästänyt 30 000 euroa, laski yhteen remontin ja vakuuden, ja yli jäi 6 000. Linan mielestä se riitti. Sitten Hanna kirjoitti paperille vielä yhden osan.",
    "Tämä artikkeli kuuluu videoon ”Paljonko salongin avaaminen maksaa? 3 osaa” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja, ja kaikki summat ovat esimerkkejä laskutavasta. Teksti on yleistä tietoa eikä taloudellista neuvontaa. Vuokrat, remontit ja luvat maksavat eri paikoissa eri verran.",
  ],
  sections: [
    {
      id: "kertakulut",
      title: "Osa 1: kertakulut",
      blocks: [
        { p: "Näillä rahoilla saat ovet auki: remontti, tuolit ja kyltti. Videossa niihin menee 18 000 euroa. Summan voi jakaa esimerkiksi näin: remontti 8 000, tuolit, pöydät ja laitteet 8 000 ja kyltti 2 000 euroa." },
        { img: { src: shot("tien-tra-mot-lan"), w: 900, h: 980, alt: "Videon kuva: ”Kertakulut 18 000 €”, merkitty esimerkiksi", caption: "Remontti, tuolit ja kyltti." } },
        { p: "Isot ostokset kyllä muistaa. Pienet unohtuvat helpommin. Käy lista läpi ja merkitse, mitä sinä tarvitset:" },
        {
          ul: [
            "Luvat, rekisteröinti ja vakuutukset.",
            "Ensimmäisen kuukauden aineet: lakat, geelit, desinfiointiaineet, pyyhkeet ja kertakäyttötuotteet.",
            "Lamput, pölynpoisto, vedenlämmitin ja lisäpistorasiat.",
            "Netti, maksupääte ja salongin puhelin.",
            "Vuokra niiltä viikoilta, kun remontti on kesken eikä asiakkaita voi ottaa.",
            "Palkka tekijöille, jotka harjoittelevat ennen avajaisia.",
          ],
        },
        { p: "Kirjoita jokaisen viereen oikea hinta, jonka olet kysynyt kaupasta tai remontin tekijältä. Jos et ole vielä kysynyt, kirjoita viereen ”arvaus”. Niin kauan kuin arvauksia on paljon, myös loppusumma on arvaus." },
      ],
    },
    {
      id: "vuokravakuus",
      title: "Osa 2: liiketilan vuokravakuus",
      blocks: [
        { p: "Hannan vakuus on 6 000 euroa. Remontista poiketen tämän rahan voi saada takaisin, kun lähtee tilasta, jos sopimuksessa lukee niin. Siihen asti raha on kuitenkin poissa käytöstä. Sillä ei makseta palkkoja eikä osteta geeliä, joten se kuuluu laskelmaan." },
        { p: "Kysy ennen maksamista, milloin vakuus palautetaan ja mitä siitä voidaan vähentää. Valmiit kysymykset löydät artikkelista [liiketilan vuokrasopimus](lesson:hop-dong-thue-mat-bang)." },
        { p: "Kaksi ensimmäistä osaa ovat yhteensä 18 000 + 6 000 = 24 000 euroa. Säästöistä jää 6 000, ja moni allekirjoittaa sopimuksen juuri tässä kohdassa." },
      ],
    },
    {
      id: "alun-arkikulut",
      title: "Osa 3: alun arkikulut, kun asiakkaita on vähän",
      blocks: [
        { p: "Vuokra, palkat ja aineet alkavat maksaa ensimmäisestä päivästä. Asiakkaat tulevat vähitellen. Väliin jäävä osa maksetaan säästöistä." },
        { img: { src: shot("thang-dau-tiem-moi"), w: 900, h: 980, alt: "Taulukko ensimmäisestä kuukaudesta: kulut eli vuokra, palkat ja aineet 7 000 €; myynti, kun asiakkaita on vielä vähän, 3 000 €; puuttuu 4 000 €, joka otetaan säästöistä; esimerkki", caption: "7 000 miinus 3 000: ensimmäisenä kuukautena puuttuu 4 000 euroa." } },
        { p: "Kun kulut ovat 7 000 euroa kuussa, Hannan kolme ensimmäistä kuukautta näyttävät tältä:" },
        {
          table: {
            head: ["Kuukausi", "Kulut", "Myynti", "Puuttuu", "Yhteensä tähän asti"],
            rows: [
              ["1", "7 000 €", "3 000 €", "4 000 €", "4 000 €"],
              ["2", "7 000 €", "4 500 €", "2 500 €", "6 500 €"],
              ["3", "7 000 €", "5 500 €", "1 500 €", "8 000 €"],
            ],
          },
        },
        { img: { src: shot("thieu-ba-thang-dau"), w: 900, h: 980, alt: "Taulukko kolmesta ensimmäisestä kuusta: kuukausi 1, salonki on vielä tuntematon, 4 000 €; kuukausi 2, ensimmäiset vakioasiakkaat, 2 500 €; kuukausi 3, 1 500 €; yhteensä 8 000 €; esimerkki", caption: "Puuttuva summa pienenee, mutta se on silti maksettava." } },
        { p: "Huomaa, että kolmantenakin kuukautena puuttuu vielä 1 500 euroa. Neljännestä ei kukaan tiedä. Kolme kuukautta on siis tässä tarinassa vähimmäismäärä. Artikkelissa [toisen salongin avaaminen](lesson:mo-tiem-thu-hai) Hanna mietti kuutta kuukautta. Valitse itse määrä, jonka kanssa nukut yösi hyvin, ja laske sen mukaan." },
        { note: "Taulukossa ei ole palkkaa sinulle. Jos perheesi elää sinun tuloillasi, lisää oma palkkasi kuukauden kuluihin.", kind: "warn", title: "Muista itsesi" },
      ],
    },
    {
      id: "yhteensa",
      title: "Loppusumma ja huonompi vaihtoehto",
      blocks: [
        { img: { src: shot("tong-tien-can"), w: 900, h: 980, alt: "Videon kuva: ”Tarve 32 000 €, säästössä 30 000 €”, merkitty esimerkiksi", caption: "2 000 euroa puuttuu, eikä yllätyksiä ole vielä laskettu." } },
        { p: "18 000 + 6 000 + 8 000 = 32 000 euroa. Hannalla on 30 000. Laske samalle paperille vielä kaksi versiota, niin näet, paljonko huonoa onnea kestät:" },
        {
          table: {
            head: ["Versio", "Lasku", "Tarve", "Kun säästössä on 30 000 €"],
            rows: [
              ["Kuten videossa", "18 000 + 6 000 + 8 000", "32 000 €", "puuttuu 2 000 €"],
              ["Kertakulut nousevat 10 %", "18 000 + 1 800 + 6 000 + 8 000", "33 800 €", "puuttuu 3 800 €"],
              ["Asiakkaat tulevat kuukautta myöhemmin", "18 000 + 6 000 + (4 000 + 4 000 + 2 500 + 1 500)", "36 000 €", "puuttuu 6 000 €"],
            ],
          },
        },
        { p: "Kolmannessa versiossa toinen kuukausi on yhtä hiljainen kuin ensimmäinen, ja vasta sitten vilkastuu. Yksi kuukausi lisää maksaa 4 000 euroa. Kymmenen prosenttia ja kuukauden viive ovat esimerkkejä. Vaihda tilalle omat lukusi." },
      ],
    },
    {
      id: "jos-rahat-eivat-riita",
      title: "Mitä teet, jos rahat eivät riitä?",
      blocks: [
        { p: "Paperilla huomattu vaje ei ole vielä maksanut mitään. Vaihtoehtoja on neljä, ja usein niistä yhdistetään pari:" },
        {
          ul: [
            "**Odota.** Jos puuttuu 2 000 euroa ja säästät 400 euroa kuussa, siihen menee viisi kuukautta.",
            "**Aloita pienemmin.** Avaa ensin muutamalla työpisteellä ja osta koristeet myöhemmin. Katso myös, miten [remontin hinta pysyy kurissa](lesson:sua-tiem-doi-gia).",
            "**Etsi edullisempi tila.** Pienempi vuokra auttaa joka kuukausi. Lue [liiketilan valinnasta](lesson:chon-mat-bang-mo-tiem).",
            "**Hanki lisää rahaa.** Ota [laina, jonka jaksat maksaa](lesson:vay-tien-mo-tiem), tai [yhtiökumppani](lesson:hun-von-voi-ban), ja kirjoita ehdot paperille.",
          ],
        },
        { p: "Jätä vanhan salongin puskuri ja perheen säästöt rauhaan. Jos uusi salonki käynnistyy huonosti, molemmat olisivat pulassa yhtä aikaa. Jos salongin ja kodin rahat ovat vielä samalla tilillä, [erota ne](lesson:tach-tien-tiem-tien-nha) ennen kuin suunnittelet muuta." },
        { p: "Alku voi olla helpompi, jos asiakkaat tuntevat salongin jo ennen avajaisia. VaraaAissa voit tehdä etukäteen maksuttoman salonkisivun, jossa on kuvat, hinnasto ja nettiajanvaraus, ja lähettää linkin vakioasiakkaille. Ohje on artikkelissa [salongin profiili](lesson:ho-so-salon). Älä kuitenkaan merkitse näitä asiakkaita laskelmaan ennen kuin he ovat varanneet ajan." },
      ],
    },
  ],
  howTo: {
    title: "Tee laskelma yhdelle paperille",
    id: "tee-laskelma",
    after: "yhteensa",
    lead: "Varaa yksi ilta ja seuraavaksi päiväksi muutama puhelu hintojen kysymiseen.",
    steps: [
      { name: "Luettele kertakulut", text: "Kirjoita jokainen hankinta ja sen hinta. Merkitse tarkistamattomat hinnat sanalla ”arvaus”." },
      { name: "Lisää vuokravakuus", text: "Kysy vuokranantajalta summa, palautuspäivä ja mahdolliset vähennykset." },
      { name: "Laske kuukauden kulut", text: "Vuokra, palkat, aineet, sähkö, vesi, netti ja tarvittaessa oma palkkasi." },
      { name: "Arvioi myynti kuukausi kerrallaan", text: "Asiakkaat päivässä kertaa keskihinta kertaa aukiolopäivät. Arvioi ensimmäinen kuukausi alakanttiin." },
      { name: "Vähennä ja laske osat yhteen", text: "Vähennä kuluista myynti jokaiselta kuukaudelta. Lisää erotukset kahteen ensimmäiseen osaan ja vertaa summaa säästöihisi." },
    ],
  },
  faq: [
    { q: "Paljonko pienen salongin avaaminen maksaa?", a: "Yhtä summaa ei ole, koska vuokrat ja remontit ovat niin erilaisia. Laske yhteen kertakulut, vakuus ja alkukuukausien vaje. Tämän artikkelin esimerkissä tulos on 32 000 euroa." },
    { q: "Monelleko hiljaiselle kuukaudelle pitäisi säästää?", a: "Hanna varautuu kolmeen kuukauteen ja tietää, että kolmaskin jää vajaaksi. Jos katu on hiljainen tai vakioasiakkaita ei vielä ole, varaudu useampaan." },
    { q: "Onko vuokravakuus kulu?", a: "Se on rahaa, joka sinulla pitää olla valmiina, koska et voi käyttää sitä vuokra-aikana. Pidä se omalla rivillään, sillä voit saada sen takaisin sopimuksen mukaan." },
    { q: "Miten arvioin ensimmäisen kuukauden myynnin?", a: "Ota luku, josta olet melko varma. Esimerkiksi 3 asiakasta päivässä × 50 € × 20 päivää = 3 000 €. Varovainen arvio on turvallisempi kuin toiveikas." },
  ],
  related: ["vay-tien-mo-tiem", "chon-mat-bang-mo-tiem", "mo-tiem-thu-hai", "tach-tien-tiem-tien-nha"],
};

export default article;
