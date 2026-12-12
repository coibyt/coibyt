import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-noi-lam-tu-nhien/${name}.webp`;
const shot = (name: string) => `/wiki/khach-noi-lam-tu-nhien/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsiasiakkaan-toiveiden-kartoitus",
  lesson: "khach-noi-lam-tu-nhien",
  category: "salon",
  title: "Kynsiasiakkaan toiveet selville: kolme kysymystä, kun asiakas haluaa ”jotain luonnollista”",
  metaTitle: "Kynsiasiakkaan toiveet selville: 3 kysymystä ennen työtä",
  metaDescription:
    "Kynsiasiakkaan toiveet selviävät alle minuutissa: kolme kysymystä, yksi kertaus ja taulukko siitä, mitä asiakas voi tarkoittaa sanalla ”luonnollinen”.",
  keyword: "kynsiasiakkaan toiveet",
  keywords: ["asiakaskonsultaatio kynsisalongissa", "luonnolliset kynnet asiakkaan toive", "kynsiteknikon kysymykset asiakkaalle", "asiakas ei pidä kynsistään", "kynsien malli ja toiveet"],
  excerpt: "”Jotain luonnollista, ei mitään erikoista” voi tarkoittaa vaaleaa sävyä, pientä kimallusta tai vain nopeaa käyntiä. Kolme lyhyttä kysymystä kertoo, mistä on kyse.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-khach-noi-lam-tu-nhien"),
    alt: "Piirroskuva: vasemmalla asiakas sinisessä villapaidassa, oikealla salongin omistaja ja tekijä juttelevat pöydän ääressä",
  },
  takeaways: [
    "”Luonnollinen” tarkoittaa eri ihmisille eri asioita: vaaleaa sävyä, vähän kimallusta tai nopeaa käyntiä.",
    "Kysy kolme asiaa: **onko sinulla mallikuvaa, mitä teet arjessa käsilläsi ja onko jotain, mistä et pidä?**",
    "**Kertaa kerran** sävy, pituus ja koristeet. Aloita, kun asiakas nyökkää.",
    "Minuutti kysymyksiä voi säästää tunnin korjaamista.",
    "Kirjaa vastaukset, niin ensi kerralla ei tarvitse aloittaa alusta.",
  ],
  intro: [
    "Kynsiasiakkaan toiveet jäävät helpoimmin kysymättä silloin, kun asiakas vaikuttaa kaikkein helpoimmalta. Hän istuu, hymyilee ja sanoo: ”Jotain luonnollista, ei mitään erikoista.” Tekijä aloittaa heti, ja tunnin päästä huomataan, että mielessä oli kaksi aivan erilaista lopputulosta.",
    "Tämä artikkeli kuuluu videoon ”Asiakas haluaa ”jotain luonnollista”: mitä kysyt?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja asiakas ovat keksittyjä hahmoja. Lausetaulukko ja valmis käsikirjoitus on lisätty tähän, jotta voitte harjoitella niitä salongissa.",
  ],
  sections: [
    {
      id: "mita-luonnollinen-tarkoittaa",
      title: "Mitä ”luonnollinen” tarkoittaa?",
      blocks: [
        { p: "Lina tekee vaaleanpunaiset, lyhyet kynnet ilman koristeita. Tunnin päästä asiakas katsoo käsiään: ”Ai, näin yksinkertaiset?” Linan työnjäljessä ei ollut vikaa, eikä asiakas muuttanut mieltään. He vain kuvittelivat saman sanan eri tavalla." },
        { img: { src: shot("tu-nhien-la-gi"), w: 900, h: 980, alt: "Videon kuva ”Luonnollinen on…”: asiakas A haluaa vaalean sävyn, asiakas B vähän kimallusta ja asiakas C nopeasti valmista", caption: "Yksi sana, kolme asiakasta, kolme toivetta." } },
        { p: "Sama koskee lauseita ”ihan miten vain” ja ”sinä saat päättää”. Asiakas voi ujostella, hän ei ehkä tiedä, millä nimellä toivettaan kutsuisi, tai hän luottaa sinuun. Yksi ystävällinen lisäkysymys riittää. Taulukko antaa ideoita, mutta vain asiakas itse tietää, mitä hän tarkoittaa." },
        {
          table: {
            head: ["Asiakas sanoo", "Hän voi toivoa", "Kysy näin"],
            rows: [
              ["”Jotain luonnollista”", "Vaaleaa sävyä, pientä kimallusta tai nopeaa käyntiä", "”Aivan yksiväriset vai yksi pieni kimaltava yksityiskohta?”"],
              ["”Sinä saat päättää”", "Ehdotuksia", "”Tässä on kaksi mallia. Kumpi on lähempänä?”"],
              ["”Ei kovin pitkät”", "Pituutta, jota hän ei osaa kuvata", "”Sormenpään tasalle vai vähän yli?”"],
              ["”Samanlaiset kuin viimeksi”", "Samaa fiilistä, ehkä ei kaikkia yksityiskohtia", "”Ne olivat maitoisen roosat ja lyhyet, eikö niin?”"],
              ["”Minulla on vähän kiire”", "Päästä lähtemään ajoissa", "”Mihin mennessä sinun pitää lähteä? Ehdotan sopivaa mallia.”"],
            ],
          },
        },
      ],
    },
    {
      id: "kolme-kysymysta",
      title: "Kolme kysymystä",
      blocks: [
        { h3: "1. ”Onko sinulla mallikuvaa?”" },
        { p: "Yksi kuva kertoo enemmän kuin kymmenen lausetta. Jos kuvaa ei ole, näytä kaksi tai kolme omaa työtäsi. Viidestäkymmenestä vaihtoehdosta asiakas sanoo taas, että sinä saat päättää. Kysy myös, mikä kuvassa miellyttää. Se voi olla kynsien muoto eikä sävy." },
        { img: { src: shot("cau-hoi-hinh-mau"), w: 900, h: 980, alt: "Videon kuva, jossa kysytään ”Onko mallikuvaa?” ja sen alla lukee ”1 kuva > 10 lausetta”", caption: "Ensimmäinen kysymys: pyydä kuvaa." } },
        { h3: "2. ”Mitä teet arjessa käsilläsi?”" },
        { p: "Vastaus ratkaisee pituuden ja kestävyyden. Jos asiakas tiskaa paljon, kynsiä ei kannata jättää pitkiksi. Näppäimistötyö, vauvan nostelu ja ruoanlaitto vaativat nekin kynsiä, jotka eivät ole tiellä. Kysy tämä jutustelun lomassa, niin vastaus tulee helposti." },
        { img: { src: shot("cau-hoi-cong-viec-hang-ngay"), w: 900, h: 980, alt: "Videon kuva, jossa kysytään ”Mitä teet käsilläsi?” ja vinkkinä on ”Paljon tiskiä: lyhyet kynnet”", caption: "Toinen kysymys: mitä kädet tekevät koko päivän." } },
        { h3: "3. ”Onko jotain, mistä et pidä?”" },
        { p: "Tämä unohtuu monelta. Omaa toivetta voi olla vaikea kuvailla, mutta inhokit ihminen tietää heti: ”Ei teräviä kärkiä” tai ”Ei ainakaan glitteriä”. Yksi vastaus voi rajata puolet malleista pois." },
        { note: "Kysy yksi asia, odota vastaus ja kysy vasta sitten seuraava. Kolme kysymystä peräkkäin tuntuu lomakkeen täyttämiseltä.", kind: "tip", title: "Juttele, älä haastattele" },
      ],
    },
    {
      id: "kertaa-kerran",
      title: "Kertaa kerran ja odota nyökkäystä",
      blocks: [
        { p: "Toista, mitä ymmärsit: ”Eli maitoinen roosa, lyhyet kynnet ja yksi pieni kivi, niinkö?” Aloita vasta, kun asiakas nyökkää. Jos hän epäröi, löysit väärinkäsityksen silloin, kun sen korjaaminen ei maksa vielä mitään." },
        { img: { src: shot("nhac-lai-truoc-khi-lam"), w: 900, h: 980, alt: "Videon kuva ”Kertaa kerran”: maitoinen roosa, lyhyet, 1 pieni kivi", caption: "Kertaa sävy, pituus ja koristeet." } },
        { p: "Videossa kerrataan sävy, pituus ja koriste. Lisää mukaan hinta ja aika, koska kivi tai maalattu viiva voi muuttaa kumpaakin: ”Maitoinen roosa, lyhyet ja pyöreät, yksi kivi nimettömään, noin tunti, hinta hinnaston mukaan. Aloitetaanko?” Kun [hinnastossa näkyvät myös lisät](lesson:bang-gia), voit näyttää oikean rivin." },
        { p: "Voit myös lakata ensin yhden kynnen. Sävy näyttää kädessä erilaiselta kuin pullossa. Anna asiakkaan katsoa sitä lampun valossa ennen kuin teet loput yhdeksän." },
      ],
    },
    {
      id: "minuutti-vai-tunti",
      title: "Minuutti kysymyksiä vai tunti korjaamista",
      blocks: [
        { p: "Videon mukaan minuutti kysymyksiä säästää tunnin korjaamista. Lasketaan esimerkki viikosta. Jos tekijällä on viisi asiakasta päivässä, kysymyksiin menee viisi minuuttia päivässä ja 25 minuuttia viiden päivän viikossa. Jos yksikin tunnin korjaus jää pois, hän on voitolla 35 minuuttia, eikä seuraava asiakas joudu odottamaan." },
        { p: "Voit seurata tätä omassa salongissasi. Kirjaa ylös jokainen korjaus, jossa oli kyse mausta eikä tekniikasta. Muutaman viikon päästä näet, syntyykö väärinkäsityksiä eniten sävystä, pituudesta vai koristeista. Kysy juuri siitä tarkemmin." },
        { p: "Entä jos kynnet ovat jo valmiit ja asiakas näyttää pettyneeltä? Älä selittele pitkään, vaan kysy: ”Mitä haluaisit lisätä?” Joskus pieni yksityiskohta yhdessä tai kahdessa kynnessä riittää." },
      ],
    },
    {
      id: "kirjaa-muistiin",
      title: "Kirjaa vastaukset muistiin",
      blocks: [
        { p: "Älä anna vastausten kadota, kun asiakas lähtee. [VaraaAin asiakaskirjassa](lesson:khach-hang) on sisäiset muistiinpanot, jotka näkyvät vain salongille. Yksi rivi riittää: ”Maitoinen roosa, lyhyet ja pyöreät, yksi kivi, ei glitteriä, tiskaa paljon.” Ensi kerralla kuka tahansa tekijä voi aloittaa näin: ”Taas maitoinen roosa ja lyhyet, vai muutetaanko jotain?”" },
        { p: "Netissä varaava asiakas näkee töitäsi jo ennen käyntiä. Muutama selkeä kuva [salongin sivulla](lesson:ho-so-salon) vastaa osaan ensimmäisestä kysymyksestä, koska asiakas voi näyttää kuvaa, josta pitää." },
      ],
    },
  ],
  howTo: {
    title: "Minuutin käsikirjoitus",
    id: "minuutin-kasikirjoitus",
    after: "kertaa-kerran",
    lead: "Tulosta tämä pöydän viereen, kunnes koko tiimi osaa sen ulkoa.",
    steps: [
      { name: "Pyydä kuvaa", text: "”Onko sinulla mallikuvaa, vai näytänkö pari vaihtoehtoa?”" },
      { name: "Kysy arjesta", text: "”Mitä teet arjessa käsilläsi? Tuleeko tiskattua tai kirjoitettua koneella paljon?”" },
      { name: "Kysy inhokeista", text: "”Onko jotain, mistä et pidä, vaikka jokin sävy tai muoto?”" },
      { name: "Kertaa", text: "”Eli maitoinen roosa, lyhyet kynnet ja yksi pieni kivi, niinkö?”" },
      { name: "Odota nyökkäystä", text: "Kun asiakas nyökkää, aloita. Jos hän epäröi, kysy: ”Mikä kohta mietityttää?”" },
    ],
  },
  faq: [
    { q: "Mitä kynsiasiakkaalta kannattaa kysyä?", a: "Kysy, onko hänellä mallikuvaa, mitä hän tekee arjessa käsillään ja onko jotain, mistä hän ei pidä. Kertaa sitten sävy, pituus ja koristeet ennen kuin aloitat." },
    { q: "Mitä asiakas tarkoittaa luonnollisilla kynsillä?", a: "Se vaihtelee. Yksi haluaa vaalean sävyn, toinen vähän kimallusta, ja kolmas haluaa vain päästä nopeasti. Näytä kaksi mallia ja kysy, kumpi on lähempänä." },
    { q: "Mitä teen, jos asiakas ei tiedä, mitä haluaa?", a: "Näytä kaksi tai kolme selvästi erilaista mallia, esimerkiksi yksiväriset, yksi pieni kivi ja maalattu viiva. Kun asiakas valitsee yhden, kysy, mikä siinä miellyttää." },
    { q: "Asiakkaan mielestä valmiit kynnet ovat liian yksinkertaiset. Miten toimin?", a: "Kysy, mitä hän haluaisi lisätä. Kerro, kauanko se kestää ja maksaako se erikseen. Jos kysymykset jäivät alussa kysymättä, voit halutessasi lisätä pienen yksityiskohdan veloituksetta. Sen päätät sinä omistajana." },
  ],
  related: ["khach-moi-khong-quay-lai", "mong-bong-loi-tai-ai", "khach-hang", "bang-gia"],
};

export default article;
